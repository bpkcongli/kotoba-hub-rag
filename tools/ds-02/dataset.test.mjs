import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { selectReview } from '../eval-02/sampling.ts';
import { createDataset, mainSchema, reviewSeed } from './build.mjs';
import {
  auditDataset,
  auditFamilies,
  auditSplit,
  auditTextOverlap,
  hash,
  loadSources,
  materialize,
  pilotPaths,
  readJson,
  reviewGate,
  validateSchema,
  verifyBindings,
} from './dataset.mjs';
import { auditSampling } from './verify.mjs';

const sources = await loadSources();
const seeds = await Promise.all(
  ['practice', 'evaluation', 'onboarding'].map((name) =>
    readJson(`tools/ds-02/${name}-seeds.json`),
  ),
);
const evidence = await readJson('research/datasets/ds-01-v4/evidence-map.json');
const { dataset } = createDataset(seeds, sources, evidence);
const schema = mainSchema(await readJson('research/datasets/ds-01-v4/dataset.schema.json'));
const quota = { levels: { JLPT_N5: 60, JLPT_N4: 60 }, locales: { en: 60, id: 60 } };
const pilots = await Promise.all(pilotPaths.map(readJson));
const schedule = {
  requestId: '92000000-0000-4000-8000-000000000001',
  experimentId: 'ds02-test',
  repetition: 1,
  mode: 'ADAPTIVE',
  nowMs: Date.parse('2026-12-13T00:00:00Z'),
};
const audit = (data) => auditDataset(data, sources, evidence, quota);

test('actual 120 authored cases preserve every quota and 2400 internal/HTTP validations', async () => {
  await validateSchema(dataset, schema);

  const report = audit(dataset);

  assert.equal(report.childOperations, 160);
  assert.equal(report.offlineInputValidations, 2400);
  assert.equal(report.primaryQualityCandidates, 80);
  assert.equal(auditSplit(dataset.cases, pilots).crossSplitLessonOverlap, 0);
});

test('schema rejects evaluator poison fields, duplicate case identity and child reordering', async () => {
  const poisoned = structuredClone(dataset);
  const duplicate = structuredClone(dataset);
  const reordered = structuredClone(dataset);

  poisoned.cases[0].runtime_input.operations[0].payload.expected_route = 'DEEP';
  duplicate.cases[1].case_id = duplicate.cases[0].case_id;
  reordered.cases[80].runtime_input.operations.reverse();

  await assert.rejects(validateSchema(poisoned, schema));
  assert.throws(() => audit(duplicate), /Duplicate case ID/);
  assert.throws(() => audit(reordered));
});

test('qrels reject unknown sources, unmapped IDs and wrong locale/skill hard filters', () => {
  const original = dataset.cases[0].evaluation.operations[0].qrels[0];
  const targets = [
    'unknown-source',
    sources.find(
      (row) => row.locale === 'ID' && row.skill_codes.includes('n5_i_adjective_predicate'),
    ).source_id,
    sources.find(
      (row) =>
        row.locale === 'EN' &&
        row.source_table === 'skills' &&
        row.skill_codes.includes('n4_te_miru'),
    ).source_id,
  ];

  for (const evidence_id of targets) {
    const changed = structuredClone(dataset);

    changed.cases[0].evaluation.operations[0].qrels = [{ ...original, evidence_id }];

    assert.throws(() => audit(changed));
  }

  const changedMap = structuredClone(evidence);

  changedMap.chunks = changedMap.chunks.filter(
    (chunk) => !chunk.source_ids.includes(original.evidence_id),
  );

  assert.throws(() => auditDataset(dataset, sources, changedMap, quota), /Unmapped/);
});

test('pilot topic reuse is caught even after IDs/family/signatures have been renamed', () => {
  const disguised = structuredClone(pilots[3].cases[0]);

  disguised.case_id = 'main-999';
  disguised.family_id = 'renamed-family';
  disguised.semantic_signature = 'different-signature';
  disguised.runtime_input.operations[0].payload.context.recentMistakes = [
    {
      skillCode: disguised.runtime_input.operations[0].payload.context.catalog[0].skillCode,
      summary: 'Renamed input',
    },
  ];

  assert.throws(() => auditSplit([disguised], pilots), /pilot lesson reused/);
});

test('labels and evaluator references never change materialized runtime requests', () => {
  for (const item of dataset.cases) {
    const poisoned = structuredClone(item);

    poisoned.evaluation = {
      expected_route: 'SECRET_ROUTE',
      references: ['SECRET_KEY'],
      qrels: ['SECRET_QREL'],
    };
    poisoned.provenance = { secret: 'SECRET_PROVENANCE' };

    for (const child of item.runtime_input.operations) {
      const actual = materialize(poisoned, child.child_id, schedule);

      assert.deepEqual(actual, materialize(item, child.child_id, schedule));
      assert.ok(!JSON.stringify(actual).includes('SECRET_'));
    }
  }
});

test('onboarding recommendation remains fixed when normalization note changes', () => {
  for (const item of dataset.cases.filter((row) => row.evaluation.use_case === 'ONBOARDING')) {
    const changed = structuredClone(item);

    changed.runtime_input.operations[0].payload.note =
      'Different claim must not change fixed recommend input';

    assert.deepEqual(
      materialize(changed, 'recommend', schedule),
      materialize(item, 'recommend', schedule),
    );
    assert.equal(Object.hasOwn(materialize(changed, 'recommend', schedule), 'note'), false);
  }
});

test('grading applies meaning caps and rejects corrupted score labels', () => {
  const changed = structuredClone(dataset);
  const lowMeaning = changed.cases.find(
    (item) => item.evaluation.references[0].reference.assessment?.meaning === 20,
  );

  assert.equal(lowMeaning.evaluation.references[0].reference.expected_numeric_score, 49);

  lowMeaning.evaluation.references[0].reference.expected_numeric_score = 60;

  assert.throws(() => audit(changed));
});

test('360 parent output reviews cover 36 strata with mode-paired repetition; tampering rejected', () => {
  const units = selectReview(
    dataset.cases.map((item) => ({
      caseId: item.case_id,
      split: 'main',
      useCase: item.evaluation.use_case,
      complexity: item.evaluation.complexity,
      operations: item.evaluation.required_operations,
    })),
    'main',
    reviewSeed,
  );
  const plan = {
    seed: reviewSeed,
    units,
    selected_failures_replaced: false,
    scheduled_parents: 1800,
    selected_parents: 360,
    selected_child_slots: 480,
  };

  assert.equal(auditSampling(dataset, plan).strata, 36);

  plan.units[0].repetition = (plan.units[0].repetition % 5) + 1;

  assert.throws(() => auditSampling(dataset, plan));
});

test('review gate needs 120 decisions, exact content bindings, reviewer identity and design approval', () => {
  const review = {
    status: 'PENDING',
    cases: dataset.cases.map((item) => ({
      case_id: item.case_id,
      case_sha256: hash(JSON.stringify(item)),
      status: 'PENDING',
    })),
  };

  assert.equal(reviewGate(dataset, review).readyForTaskClosure, false);

  review.cases[0].case_sha256 = 'outdated';

  assert.throws(() => reviewGate(dataset, review), /Stale/);

  review.cases[0].case_sha256 = hash(JSON.stringify(dataset.cases[0]));
  review.cases.forEach((row) =>
    Object.assign(row, {
      status: 'APPROVED',
      reviewer: 'synthetic-test-reviewer',
      reviewed_at: '2026-12-13T00:00:00Z',
      ground_truth_approved: true,
      qrels_approved: true,
      split_semantics_approved: true,
    }),
  );

  assert.equal(reviewGate(dataset, review).readyForTaskClosure, false);

  Object.assign(review, {
    status: 'APPROVED',
    reviewer: 'synthetic-test-reviewer',
    reviewed_at: '2026-12-13T00:00:00Z',
    quota_and_extreme_design_approved: true,
    family_dependence_decision: {
      status: 'APPROVED',
      decision: 'TEST_ONLY',
      rationale: 'Synthetic test fixture only',
    },
  });

  assert.equal(reviewGate(dataset, review).readyForTaskClosure, true);

  review.cases[119].qrels_approved = false;

  assert.equal(reviewGate(dataset, review).readyForTaskClosure, false);
});

test('family audit exposes overlapping lesson tuples and identical child projections', () => {
  const rows = structuredClone(dataset.cases.slice(80, 82));

  rows[1].family_id = 'different-declared-family';
  rows[1].runtime_input.operations = structuredClone(rows[0].runtime_input.operations);

  const report = auditFamilies(rows);

  assert.equal(report.distinctDeclaredFamilies, 2);
  assert.equal(report.connectedLessonComponents.length, 1);
  assert.equal(report.duplicateChildSemanticGroups.length, 2);
  assert.ok(auditTextOverlap([pilots[3].cases[0]], [pilots[3]]).candidates.length > 0);
});

test('SHA verification rejects an immutable input changed after binding', async () => {
  const target = await mkdtemp(join(tmpdir(), 'ds02-binding-'));
  const path = join(target, 'input.json');

  try {
    await writeFile(path, 'original');
    const manifest = { files: { [path]: hash('original') } };

    await verifyBindings(manifest);
    await writeFile(path, 'changed');

    await assert.rejects(verifyBindings(manifest), /Stale binding/);
  } finally {
    await rm(target, { recursive: true, force: true });
  }
});
