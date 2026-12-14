import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateRetrieval } from '../eval-01/retrieval.ts';
import { hash, materialize, readJson, reviewGate, validateSchema } from '../ds-02/dataset.mjs';
import { auditDataset } from './audit.mjs';
import { createReview, jsonBytes, renderCard } from './build.mjs';
import { reopenQrelsReview, reviseQrels } from './qrels-revision.mjs';
import {
  expandQrels,
  loadInputs,
  proposeJudgment,
  reviseCases,
  revisedSchema,
  runtimeScope,
  schedule,
} from './revision.mjs';
import { verifyDatasetAcceptance } from './verify.mjs';

const inputs = await loadInputs();
const { dataset, resolutions } = reviseCases(inputs);
const universes = expandQrels(inputs, dataset, resolutions);
const schema = revisedSchema(inputs.schema);
const quota = { levels: { JLPT_N5: 60, JLPT_N4: 60 }, locales: { en: 60, id: 60 } };
const sourceMap = new Map(inputs.sources.map((row) => [row.source_id, row]));
const findCase = (id) => dataset.cases.find((row) => row.case_id === id);
const findScope = (id, operation) =>
  universes.entries.find((row) => row.case_id === id && row.operation === operation);
const audit = (data, scopes = universes) => auditDataset(data, inputs, scopes, quota);

function acceptedFixture() {
  const review = createReview(dataset);
  const approval = {
    status: 'APPROVED',
    reviewer: 'synthetic-test-only',
    reviewed_at: '2026-12-14T00:00:00Z',
  };

  Object.assign(review, approval, {
    quota_and_extreme_design_approved: true,
    family_dependence_decision: {
      status: 'APPROVED',
      decision: 'Accept the audited dependent families for this dataset.',
      rationale: 'Synthetic fixture; no claim of independent pedagogical units.',
    },
  });

  for (const row of review.cases) {
    Object.assign(row, approval, {
      ground_truth_approved: true,
      qrels_approved: true,
      split_semantics_approved: true,
    });
  }

  const approvedQuota = {
    ...quota,
    locale_decision: { status: 'APPROVED' },
    extreme_design: { status: 'APPROVED' },
    frozen: false,
  };
  const acceptance = {
    status: 'DONE',
    reviewer: review.reviewer,
    approved_cases: 120,
    dataset_sha256: hash(jsonBytes(dataset)),
    review_sha256: hash(jsonBytes(review)),
    quota_sha256: hash(jsonBytes(approvedQuota)),
    family_dependence_decision: structuredClone(review.family_dependence_decision),
    experiment_frozen: false,
    main_execution_authorized: false,
    final_retrieval_metrics_allowed: false,
  };

  return { review, approvedQuota, acceptance };
}

test('DS-02 acceptance requires full human approval and does not authorize freeze or main', () => {
  const { review, approvedQuota, acceptance } = acceptedFixture();

  const gate = verifyDatasetAcceptance(dataset, review, approvedQuota, acceptance);

  assert.deepEqual(gate, { approvedCases: 120, pendingCases: 0, readyForTaskClosure: true });

  for (const field of [
    'experiment_frozen',
    'main_execution_authorized',
    'final_retrieval_metrics_allowed',
  ]) {
    assert.throws(() =>
      verifyDatasetAcceptance(dataset, review, approvedQuota, { ...acceptance, [field]: true }),
    );
  }
});

test('DS-02 acceptance rejects missing family, quota, case approvals and stale bindings', () => {
  for (const mutate of [
    ({ review }) => {
      review.family_dependence_decision.status = 'PENDING';
    },
    ({ review }) => {
      review.cases[0].qrels_approved = false;
    },
    ({ approvedQuota }) => {
      approvedQuota.locale_decision.status = 'PENDING';
    },
    ({ approvedQuota }) => {
      approvedQuota.extreme_design.status = 'PENDING';
    },
    ({ acceptance }) => {
      acceptance.dataset_sha256 = 'stale';
    },
    ({ acceptance }) => {
      acceptance.review_sha256 = 'stale';
    },
    ({ acceptance }) => {
      acceptance.quota_sha256 = 'stale';
    },
  ]) {
    const fixture = acceptedFixture();

    mutate(fixture);

    assert.throws(() =>
      verifyDatasetAcceptance(dataset, fixture.review, fixture.approvedQuota, fixture.acceptance),
    );
  }
});

test('all 120 revised cases preserve quotas, 6347 judgments and 2400 internal/HTTP validations', async () => {
  await validateSchema(dataset, schema);

  const report = audit(dataset);

  assert.equal(report.cases, 120);
  assert.equal(report.childOperations, 160);
  assert.equal(report.qrelsJudgments, 6347);
  assert.equal(report.offlineInputValidations, 2400);
  assert.equal(report.scheduledParents, 1800);
  assert.equal(report.primaryQualityCandidates, 80);
  assert.equal(report.primaryPopulationFrozen, false);
});

test('strict schema rejects evaluation labels injected into runtime payloads', async () => {
  for (const [name, value] of [
    ['expected_route', 'DEEP'],
    ['qrels', []],
    ['assessment', { meaning: 60 }],
  ]) {
    const changed = structuredClone(dataset);

    changed.cases[0].runtime_input.operations[0].payload[name] = value;

    await assert.rejects(validateSchema(changed, schema), /additionalProperties/);
  }
});

test('missing, duplicate and outside-universe judgments fail the audit', () => {
  for (const mutation of [
    (qrels) => qrels.pop(),
    (qrels) => qrels.push({ ...qrels[0] }),
    (qrels) => {
      qrels[0].evidence_id = 'kotobahub:skills:outside-snapshot:en';
    },
  ]) {
    const changed = structuredClone(dataset);

    mutation(changed.cases[0].evaluation.operations[0].qrels);

    assert.throws(() => audit(changed), /Duplicate judgment|Incomplete\/outside qrels/);
  }
});

test('runtime scopes include every colocated source, bilingual generation and locale-bound evaluation', () => {
  const generation = findScope('main-001', 'generate');
  const evaluation = findScope('main-053', 'evaluate');
  const evaluatedCase = findCase('main-053');

  assert.equal(generation.filter.language, undefined);
  assert.deepEqual(
    new Set(generation.universe_source_ids.map((id) => sourceMap.get(id).locale)),
    new Set(['EN', 'ID']),
  );
  assert.deepEqual(evaluation.filter.skillCodes, [
    evaluatedCase.runtime_input.operations[0].payload.question.skillCode,
  ]);
  assert.equal(evaluation.filter.language, evaluatedCase.evaluation.locale.toUpperCase());
  assert.ok(
    evaluation.universe_source_ids.every(
      (id) => sourceMap.get(id).locale === evaluation.filter.language,
    ),
  );
  assert.ok(
    evaluation.universe_source_ids.some(
      (id) => !sourceMap.get(id).skill_codes.includes(evaluation.filter.skillCodes[0]),
    ),
  );

  for (const scope of universes.entries) {
    const chunks = inputs.chunks.filter((row) => scope.eligible_chunk_ids.includes(row.chunkId));

    assert.deepEqual(
      scope.universe_source_ids,
      [...new Set(chunks.flatMap((row) => row.sourceIds))].sort(),
    );
    assert.ok(
      scope.universe_source_ids.every((id) => !id.startsWith('kotobahub:rubric_guidance:')),
    );
  }
});

test('colocated comparison definitions remain supporting gain 1 rather than primary gain 2', () => {
  for (const [id, skill] of [
    ['main-053', 'n5_existence_aru'],
    ['main-058', 'n4_teiku'],
    ['main-075', 'n5_naka_de_ichiban'],
    ['main-079', 'n4_causative_form'],
  ]) {
    const item = findCase(id);
    const source = inputs.sources.find(
      (row) =>
        row.source_table === 'skills' &&
        row.skill_codes.includes(skill) &&
        row.locale.toLowerCase() === item.evaluation.locale,
    );
    const judgment = item.evaluation.operations[0].qrels.find(
      (row) => row.evidence_id === source.source_id,
    );

    assert.ok(findScope(id, 'evaluate').universe_source_ids.includes(source.source_id));
    assert.equal(judgment.gain, 1, `${id}/${skill}`);
    assert.match(judgment.reason, /pendamping/);
  }
});

test('gain 0 has an inspected semantic rationale and missing source topics fail closed', () => {
  const item = findCase('main-001');
  const zero = item.evaluation.operations[0].qrels.find((row) => row.gain === 0);
  const source = sourceMap.get(zero.evidence_id);
  const topic = inputs.topics.entries.find((row) => row.source_row_id === source.source_row_id);

  assert.ok(topic.rationale.length > 30);
  assert.ok(zero.reason.includes(topic.rationale));
  assert.match(zero.reason, /bukan fungsi skill/);
  assert.throws(
    () => proposeJudgment(source, undefined, item.runtime_input.operations[0]),
    /Unreviewed source owner/,
  );
  assert.throws(
    () =>
      proposeJudgment(source, undefined, item.runtime_input.operations[0], {
        gain: 0,
        reason: 'override',
      }),
    /Unreviewed source owner/,
  );
  assert.ok(
    universes.entries.every(
      (row) => row.unlisted_gain === null && row.unlisted_status === 'UNJUDGED',
    ),
  );
});

test('233 ADR additions enter qrels while 8 remain pedagogical notes outside evaluate scope', () => {
  const changes = resolutions.flatMap((row) => row.qrels_changes);
  const supplementary = resolutions.filter((row) =>
    row.qrels_changes.some((change) => change.researcher_additions_outside_runtime.length),
  );

  assert.equal(
    changes.reduce((n, row) => n + row.researcher_additions_applied, 0),
    233,
  );
  assert.equal(changes.flatMap((row) => row.researcher_additions_outside_runtime).length, 8);
  assert.deepEqual(
    supplementary.map((row) => row.case_id),
    [
      'main-051',
      'main-052',
      'main-056',
      'main-059',
      'main-060',
      'main-074',
      'main-076',
      'main-077',
    ],
  );
  assert.equal(universes.outside_runtime_decision.content_approval, false);

  for (const resolution of supplementary) {
    const item = findCase(resolution.case_id);
    const change = resolution.qrels_changes[0];

    assert.equal(change.operation, 'evaluate');

    for (const row of change.researcher_additions_outside_runtime) {
      assert.equal(row.gain, 1);
      assert.ok(sourceMap.has(row.evidence_id));
      assert.ok(
        !item.evaluation.operations[0].qrels.some((qrel) => qrel.evidence_id === row.evidence_id),
      );
      assert.ok(!findScope(item.case_id, 'evaluate').universe_source_ids.includes(row.evidence_id));
    }
  }
});

test('20 researcher-requested mastered definition downgrades are preserved only for recommend', () => {
  const downgraded = resolutions.flatMap((row) =>
    row.qrels_changes.flatMap((change) =>
      change.gains_changed.map((gain) => ({
        case_id: row.case_id,
        operation: change.operation,
        ...gain,
      })),
    ),
  );

  assert.equal(downgraded.length, 20);

  for (const row of downgraded) {
    const child = findCase(row.case_id).runtime_input.operations.find(
      (value) => value.operation === row.operation,
    );
    const source = sourceMap.get(row.evidence_id);

    assert.equal(row.operation, 'recommend');
    assert.equal(row.before, 2);
    assert.equal(row.after, 1);
    assert.equal(source.source_table, 'skills');
    assert.ok(
      source.skill_codes.some((code) => child.payload.context.masteredSkillCodes.includes(code)),
    );
  }
});

test('runtime authoring changes exactly the five unresolved-ambiguity cases', () => {
  const changed = dataset.cases.filter(
    (item, index) =>
      JSON.stringify(item.runtime_input) !==
      JSON.stringify(inputs.previous.cases[index].runtime_input),
  );

  assert.deepEqual(
    changed.map((row) => row.case_id),
    ['main-061', 'main-064', 'main-066', 'main-067', 'main-068'],
  );

  for (const item of changed) {
    const child = item.runtime_input.operations[0];

    assert.equal(
      child.payload.question.sourceSentence,
      inputs.edits.cases[item.case_id][`source_${item.evaluation.locale}`],
    );
    assert.equal(item.evaluation.references[0].reference.expected_numeric_score, 100);
    assert.equal(item.evaluation.complexity, 'AMBIGUOUS');
  }
});

test('nine assessment corrections obey UC-02 score caps, with main-053 scoring 75', () => {
  const changed = dataset.cases.filter(
    (item, index) =>
      JSON.stringify(item.evaluation.references[0].reference.assessment) !==
      JSON.stringify(inputs.previous.cases[index].evaluation.references[0].reference.assessment),
  );

  assert.deepEqual(
    changed.map((row) => row.case_id),
    [
      'main-048',
      'main-051',
      'main-053',
      'main-054',
      'main-056',
      'main-059',
      'main-075',
      'main-079',
      'main-080',
    ],
  );

  for (const item of changed) {
    const reference = item.evaluation.references[0].reference;

    assert.equal(reference.expected_numeric_score, item.case_id === 'main-053' ? 75 : 49);
    assert.equal(reference.expected_is_correct, false);
  }

  const corrupted = structuredClone(dataset);

  corrupted.cases.find(
    (row) => row.case_id === 'main-051',
  ).evaluation.references[0].reference.expected_numeric_score = 60;

  assert.throws(() => audit(corrupted));
});

test('changing evaluation metadata and review content never changes materialized requests', () => {
  for (const item of dataset.cases) {
    const poisoned = structuredClone(item);

    poisoned.evaluation = {
      expected_route: 'SECRET_ROUTE',
      references: ['SECRET_KEY'],
      qrels: ['SECRET_QREL'],
    };
    poisoned.provenance = { secret: 'SECRET_REVIEW_NOTES' };

    for (const child of item.runtime_input.operations) {
      const actual = materialize(poisoned, child.child_id, schedule);

      assert.deepEqual(actual, materialize(item, child.child_id, schedule));
      assert.ok(!JSON.stringify(actual).includes('SECRET_'));
    }
  }
});

test('recommend remains fixed without hidden normalization preferences and 084/088 allow STANDARD', () => {
  for (const item of dataset.cases.filter((row) => row.evaluation.use_case === 'ONBOARDING')) {
    const changed = structuredClone(item);

    changed.runtime_input.operations[0].payload.note = 'SECRET_CHANGED_NORMALIZATION_NOTE';

    assert.deepEqual(
      materialize(changed, 'recommend', schedule),
      materialize(item, 'recommend', schedule),
    );
    assert.equal(Object.hasOwn(materialize(changed, 'recommend', schedule), 'note'), false);
  }
  for (const id of ['main-084', 'main-088']) {
    const reference = findCase(id).evaluation.references.find(
      (row) => row.operation === 'recommend',
    ).reference;

    assert.equal(reference.difficulty_band, 'STANDARD');
    assert.deepEqual(reference.allowed_difficulty_bands, ['STANDARD', 'STRETCH']);
  }
});

test('new review requires fresh approval of all 120 hashes and cannot close DS-02', () => {
  const review = createReview(dataset);
  const gate = reviewGate(dataset, review);

  assert.equal(review.status, 'PENDING');
  assert.equal(review.reviewer, null);
  assert.equal(gate.pendingCases, 120);
  assert.equal(gate.approvedCases, 0);
  assert.equal(gate.readyForTaskClosure, false);
  assert.ok(
    review.cases.every(
      (row, index) =>
        row.case_sha256 === hash(JSON.stringify(dataset.cases[index])) &&
        !row.ground_truth_approved &&
        !row.qrels_approved &&
        !row.split_semantics_approved,
    ),
  );

  review.cases[0].case_sha256 = inputs.review.cases[0].case_sha256;

  assert.throws(() => reviewGate(dataset, review), /Stale researcher review/);
});

test('complete provisional qrels remain NOT_EVALUABLE until human validation', () => {
  const scope = findScope('main-001', 'generate');
  const item = findCase('main-001');
  const retrieval = {
    mode: 'ADAPTIVE',
    applicable: true,
    corpusVersion: scope.corpus_version,
    k: 5,
    qrels: {
      corpusVersion: scope.corpus_version,
      status: 'PROVISIONAL',
      reviewer: null,
      universe: scope.universe_source_ids,
      judgments: item.evaluation.operations[0].qrels.map((row) => ({
        evidenceId: row.evidence_id,
        gain: row.gain,
      })),
    },
    mapping: inputs.chunks
      .filter((row) => scope.eligible_chunk_ids.includes(row.chunkId))
      .map((row) => ({
        corpusVersion: row.corpusVersion,
        chunkId: row.chunkId,
        sourceIds: row.sourceIds,
        scope: 'SYLLABUS',
      })),
    initial: [{ chunkId: scope.eligible_chunk_ids[0], rank: 1 }],
    selected: [{ chunkId: scope.eligible_chunk_ids[0], rank: 1 }],
  };

  const provisional = evaluateRetrieval(retrieval);
  const validatedFixture = evaluateRetrieval({
    ...retrieval,
    qrels: { ...retrieval.qrels, status: 'VALIDATED', reviewer: 'synthetic-test-only' },
  });

  for (const stage of [provisional.initial, provisional.selected]) {
    assert.ok(
      Object.values(stage).every(
        (metric) =>
          metric.status === 'NOT_EVALUABLE' &&
          metric.value === null &&
          metric.reason === 'QRELS_PROVISIONAL_OR_INCOMPLETE',
      ),
    );
  }

  assert.equal(validatedFixture.initial.ndcg.status, 'OK');
  assert.equal(validatedFixture.selected.ndcg.status, 'OK');
});

test('universe audit detects silently narrowed filters and dropped eligible chunk sources', () => {
  const changed = structuredClone(universes);
  const item = findCase('main-001');
  const child = item.runtime_input.operations[0];
  const actual = runtimeScope(item, child, inputs.chunks, inputs.rubric);

  assert.deepEqual(actual.sourceIds, changed.entries[0].universe_source_ids);

  changed.entries[0].filter.language = 'EN';

  assert.throws(() => audit(dataset, changed), /Runtime filter drift/);

  changed.entries[0].filter = actual.filter;
  changed.entries[0].universe_source_ids.pop();

  assert.throws(() => audit(dataset, changed), /Universe drift/);
});

test('review cards expose ground truth, source judgments, prior notes and supplementary evidence separately', () => {
  const item = findCase('main-051');
  const resolution = resolutions.find((row) => row.case_id === item.case_id);
  const supplementary = resolution.qrels_changes[0].researcher_additions_outside_runtime[0];

  const card = renderCard(item, resolution, universes, sourceMap);

  assert.ok(card.includes(resolution.researcher_ground_truth_note));
  assert.ok(card.includes(resolution.prior_split_note));
  assert.ok(card.includes('### Ground truth'));
  assert.ok(card.includes('#### Evidence gain 0'));
  assert.ok(card.includes('#### Evidence pendamping di luar filter runtime'));
  assert.ok(card.includes(supplementary.evidence_id));
  assert.ok(
    card.includes(JSON.stringify(sourceMap.get(supplementary.evidence_id).content, null, 2)),
  );
  assert.ok(card.includes('PENDING review peneliti'));
});

const archivedQrelsReview = await readJson(
  'research/datasets/ds-02-v2/qrels-review-before-revision.json',
);
const qrelsRevision = await readJson('research/datasets/ds-02-v2/qrels-revision.json');
const revisionFixture = () => ({
  dataset: structuredClone(dataset),
  resolutions: structuredClone(resolutions),
  universes: structuredClone(universes),
});
const applyQrels = (fixture, review = archivedQrelsReview, extra = qrelsRevision.supplementary) =>
  reviseQrels(
    fixture.dataset,
    fixture.resolutions,
    fixture.universes,
    inputs.sources,
    review,
    extra,
  );

test('qrels rereview applies 47 requested and 28 equivalent-source corrections while retaining 103 approvals', () => {
  const fixture = revisionFixture();

  const report = applyQrels(fixture);
  const review = reopenQrelsReview(archivedQrelsReview, fixture.dataset);

  assert.equal(report.explicit_corrections, 47);
  assert.equal(report.supplementary_corrections, 28);
  assert.equal(report.cases.length, 17);
  assert.deepEqual(reviewGate(fixture.dataset, review), {
    approvedCases: 103,
    pendingCases: 17,
    readyForTaskClosure: false,
  });
  assert.deepEqual(report, qrelsRevision);

  for (const [index, original] of dataset.cases.entries()) {
    const revised = fixture.dataset.cases[index];

    assert.deepEqual(revised.runtime_input, original.runtime_input);
    assert.deepEqual(revised.evaluation.references, original.evaluation.references);

    if (archivedQrelsReview.cases[index].status === 'APPROVED') {
      assert.deepEqual(revised, original);
      assert.deepEqual(review.cases[index], archivedQrelsReview.cases[index]);
    }
  }

  const audited = audit(fixture.dataset, fixture.universes);

  assert.deepEqual(audited.gains, { 0: 3529, 1: 2400, 2: 418 });
  assert.equal(audited.qrelsJudgments, 6347);
});

test('temporal normalize corrections preserve independent recommend judgments', () => {
  const fixture = revisionFixture();

  applyQrels(fixture);

  const item = fixture.dataset.cases.find((row) => row.case_id === 'main-117');
  const original = findCase('main-117');

  assert.deepEqual(item.evaluation.operations[1], original.evaluation.operations[1]);

  for (const row of qrelsRevision.changes.filter((row) => row.case_id === 'main-117')) {
    assert.equal(row.operation, 'normalize');
    assert.equal(
      item.evaluation.operations[0].qrels.find((qrel) => qrel.evidence_id === row.evidence_id).gain,
      0,
    );
    assert.equal(
      item.evaluation.operations[1].qrels.find((qrel) => qrel.evidence_id === row.evidence_id).gain,
      1,
    );
  }
});

test('qrels revision rejects stale review bindings and corrections outside the runtime locale', () => {
  const stale = structuredClone(archivedQrelsReview);
  stale.cases[0].case_sha256 = 'stale';

  assert.throws(() => applyQrels(revisionFixture(), stale), /Stale prior qrels review/);

  const extra = structuredClone(qrelsRevision.supplementary);
  const evaluation = extra.find((row) => row.case_id === 'main-080');
  evaluation.evidence_id = evaluation.evidence_id.replace(/:id$/, ':en');

  assert.throws(
    () => applyQrels(revisionFixture(), archivedQrelsReview, extra),
    /Outside qrels universe/,
  );
});

test('qrels revision rejects conflicting or duplicate gain edits and edits to approved cases', () => {
  const wrongGain = structuredClone(qrelsRevision.supplementary);
  wrongGain[0].before = 2;

  assert.throws(
    () => applyQrels(revisionFixture(), archivedQrelsReview, wrongGain),
    /Prior gain mismatch/,
  );
  assert.throws(
    () =>
      applyQrels(revisionFixture(), archivedQrelsReview, [
        ...qrelsRevision.supplementary,
        qrelsRevision.supplementary[0],
      ]),
    /Duplicate qrels correction/,
  );
  assert.throws(
    () =>
      applyQrels(revisionFixture(), archivedQrelsReview, [
        { ...qrelsRevision.supplementary[0], case_id: 'main-002' },
      ]),
    /Supplementary correction targets an unchanged case/,
  );
});
