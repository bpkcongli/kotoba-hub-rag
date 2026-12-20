import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { measured } from '@eval/metric';
import {
  assertPooledScope,
  cohortIds,
  parseUnits,
  poolingDecision,
  resolveGroups,
  runPooledAudit,
} from './pooled-audit.ts';

const decisionPath =
  'research/experiments/exp-03-main-v1/closure-20261221/provider-assumption-decision.json';

await test('Pooling requires the recorded researcher assumption and preserves its uncertainty', async () => {
  const raw: unknown = JSON.parse(await readFile(decisionPath, 'utf8'));
  const accepted = poolingDecision(raw);

  assert.equal(accepted.empiricalProviderEquivalenceVerified, false);
  assert.equal(accepted.postMainAnalysisAmendment, true);

  for (const change of [
    { accepted: false },
    { empiricalProviderEquivalenceVerified: true },
    { model: 'different-model' },
    { reasoningEffort: 'high' },
    { judgeCohortIds: [...cohortIds, 'unapproved-provider'] },
    { threshold: 0.7 },
    { bootstrapReplicates: 1000 },
    { preserveFrozenManualAllOrNe: false },
  ]) {
    assert.throws(() => poolingDecision({ ...accepted, ...change }));
  }
});

await test('The provider assumption cannot make unfinished or foreign-cohort data ready', () => {
  const ready = {
    sampleTerminalComplete: true,
    sampledChildren: 480,
    sampleTerminalChildren: 480,
    judgeCohorts: Object.fromEntries(cohortIds.map((id) => [id, 1])),
    statuses: { SCORED: 2325, FAILED: 8, OUTPUT_UNAVAILABLE: 67 },
    sampleStatusCounts: { SCORED: 464, OUTPUT_UNAVAILABLE: 13, FAILED: 3 },
  };

  assertPooledScope(ready);

  assert.throws(() => assertPooledScope({ ...ready, sampleTerminalComplete: false }));
  assert.throws(() => assertPooledScope({ ...ready, judgeCohorts: { other: 2333 } }));
  assert.throws(() => assertPooledScope({ ...ready, sampleTerminalChildren: 479 }));
});

await test('A favorable pooled ICC never promotes a frozen manual group or changes N/A', () => {
  const groups = [
    {
      operation: 'generate',
      component: 'difficulty_fit',
      source: 'MANUAL_ALL_OR_NE',
      fullManualCoverage: { required: 572, covered: 114 },
    },
    {
      operation: 'normalize',
      component: 'difficulty_fit',
      source: 'NOT_APPLICABLE',
      fullManualCoverage: { required: 600, covered: 120 },
    },
  ];

  const result = resolveGroups(
    groups,
    new Map([
      ['generate/difficulty_fit', 1],
      ['normalize/difficulty_fit', null],
    ]),
  );

  assert.equal(result[0]?.decision.source, 'NOT_EVALUABLE');
  assert.equal(result[1]?.decision.source, 'NOT_APPLICABLE');
});

await test('The original threshold and undefined-ICC fallback remain effective after pooling', () => {
  const group = {
    operation: 'generate',
    component: 'faithfulness',
    source: 'JUDGE_V2_WITH_MAIN_AUDIT',
    fullManualCoverage: { required: 572, covered: 114 },
  };

  for (const [value, expected] of [
    [null, 'NOT_EVALUABLE'],
    [0.749999, 'NOT_EVALUABLE'],
    [0.75, 'JUDGE_V2'],
  ] as const) {
    const result = resolveGroups([group], new Map([['generate/faithfulness', value]]));

    assert.equal(result[0]?.decision.source, expected);
  }

  assert.throws(() => resolveGroups([group], new Map()), /Missing main ICC/);
});

await test('Paired-unit parsing rejects unknown metric status and nonnumeric rating values', () => {
  const ratings = {
    faithfulness: measured(0.5),
    answer_correctness: measured(1),
    target_skill_adherence: measured(1),
    difficulty_fit: measured(1),
    response_relevancy: measured(1),
    profile_alignment: measured(1),
    syllabus_compliance: measured(1),
  };
  const unit = {
    reviewId: 'review',
    caseId: 'case',
    mode: 'LLM_ONLY',
    repetition: 1,
    operation: 'generate',
    outcome: 'DOMAIN_VALID_SUCCESS',
    stratum: 'PRACTICE_GENERATION/SIMPLE',
    locale: 'ID',
    level: 'N5',
    human: ratings,
    judge: ratings,
  };

  assert.equal(parseUnits([unit]).length, 1);

  assert.throws(() =>
    parseUnits([
      {
        ...unit,
        judge: { ...ratings, faithfulness: { ...ratings.faithfulness, status: 'UNKNOWN' } },
      },
    ]),
  );
  assert.throws(() =>
    parseUnits([
      { ...unit, judge: { ...ratings, faithfulness: { ...ratings.faithfulness, value: '0.5' } } },
    ]),
  );
});

await test('Changed bound input is rejected before any numerical audit output is created', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-pooled-input-test-'));
  const raw = poolingDecision(JSON.parse(await readFile(decisionPath, 'utf8')));
  const input = 'research/experiments/exp-03-main-v1/reconciliation-20261221/reconciliation.json';
  const decision = { ...raw, inputs: { [input]: '0'.repeat(64) } };
  const changed = join(directory, 'decision.json');
  const output = join(directory, 'output');

  try {
    await writeFile(changed, JSON.stringify(decision));

    await assert.rejects(() => runPooledAudit(changed, output), /Decision input changed/);
    await assert.rejects(() => stat(output), { code: 'ENOENT' });
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
