import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { absent, measured } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import type { CalibrationUnit } from '@eval02/calibration-analysis';
import { analyzeQ3Agreement } from './q3-agreement.ts';

const options = { seed: 'q3-test', bootstrapReplicates: 100 };

function child(overrides: Partial<CalibrationUnit> = {}): CalibrationUnit {
  const ratings = Object.fromEntries(
    qualityComponents.map((name) => [name, measured(1)]),
  ) as Ratings;

  return {
    reviewId: 'review-1',
    caseId: 'pilot-1',
    mode: 'ADAPTIVE',
    repetition: 1,
    operation: 'normalize',
    outcome: 'DOMAIN_VALID_SUCCESS',
    stratum: 'ONBOARDING/SIMPLE',
    locale: 'en',
    level: 'JLPT_N5',
    human: ratings,
    judge: ratings,
    ...overrides,
  };
}

function parent() {
  return [child(), child({ operation: 'recommend' })];
}

await test('Q3 uses equal child means and ignores difficulty and secondary components', () => {
  const base = child();
  const normalize = {
    ...base.human,
    faithfulness: measured(1),
    answer_correctness: measured(0.5),
    target_skill_adherence: measured(0),
    difficulty_fit: absent('NORMALIZE', 'NOT_APPLICABLE'),
    response_relevancy: absent('UNSCORED'),
  };
  const recommend = {
    ...base.human,
    faithfulness: measured(0.6),
    answer_correctness: measured(1),
    target_skill_adherence: measured(0.5),
    difficulty_fit: measured(0),
  };

  const result = analyzeQ3Agreement(
    [
      child({ human: normalize, judge: normalize }),
      child({ operation: 'recommend', human: recommend, judge: recommend }),
    ],
    options,
  );

  assert.ok(Math.abs((result.parent.rows[0]?.human.value ?? -1) - 0.6) < 1e-12);
  assert.equal(result.parent.agreement.completePairs, 1);
  assert.equal(result.parent.agreement.point.reason, 'INSUFFICIENT_PAIRS');
});

await test('Q3 withholds parent for any required NE or N/A component without reweighting', () => {
  for (const missing of [
    absent('NO_VERIFIABLE_CLAIMS'),
    absent('INAPPLICABLE', 'NOT_APPLICABLE'),
  ]) {
    for (const component of [
      'faithfulness',
      'answer_correctness',
      'target_skill_adherence',
    ] as const) {
      const normalize = child();
      const input = [
        child({ human: { ...normalize.human, [component]: missing } }),
        child({ operation: 'recommend' }),
      ];

      const result = analyzeQ3Agreement(input, options);

      assert.equal(result.parent.rows[0]?.human.value, null);
      assert.equal(result.parent.rows[0]?.human.status, missing.status);
      assert.equal(result.parent.rows[0]?.judge.value, 1);
      assert.equal(result.parent.agreement.completePairs, 0);
      assert.equal(result.parent.agreement.excludedUnits, 1);
    }
  }
});

await test('Q3 keeps unavailable required children and outcome overrides in the denominator', () => {
  const missing = analyzeQ3Agreement([child()], options);

  assert.equal(missing.parent.agreement.scheduledUnits, 1);
  assert.equal(missing.scheduledChildSlots, 2);
  assert.equal(missing.observedChildSlots, 1);
  assert.equal(missing.parent.rows[0]?.human.status, 'NOT_EVALUABLE');

  for (const outcome of [
    'EXPECTED_REJECTION',
    'FAILED',
    'TIMEOUT',
    'UNKNOWN',
    'NOT_EXECUTED',
  ] as const) {
    const result = analyzeQ3Agreement(
      [child(), child({ operation: 'recommend', outcome })],
      options,
    );

    assert.equal(result.parent.agreement.excludedUnits, 1);
    assert.equal(result.parent.rows[0]?.judge.value, null);
    assert.equal(
      result.parent.rows[0]?.judge.status,
      outcome === 'EXPECTED_REJECTION' ? 'NOT_APPLICABLE' : 'NOT_EVALUABLE',
    );
  }
});

await test('Q3 rejects duplicate child identities, mismatched parent IDs and case metadata', () => {
  const input = parent();

  assert.throws(() => analyzeQ3Agreement([...input, child()], options));
  assert.throws(() =>
    analyzeQ3Agreement(
      [child(), child({ operation: 'recommend', reviewId: 'different-parent' })],
      options,
    ),
  );
  assert.throws(() =>
    analyzeQ3Agreement(
      [child(), child({ operation: 'recommend', stratum: 'ONBOARDING/EXTREME' })],
      options,
    ),
  );
  assert.throws(() => analyzeQ3Agreement([child(), child({ operation: 'generate' })], options));
});

await test('Q3 preserves modes/repetitions within case clusters, excludes other use cases and does not mutate sources', () => {
  const input = [0, 1].flatMap((index) =>
    (['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const).flatMap((mode) =>
      [1, 2].flatMap((repetition) =>
        parent().map((row) => ({
          ...row,
          caseId: `pilot-${index}`,
          mode,
          repetition,
          reviewId: `review-${index}-${mode}-${repetition}`,
        })),
      ),
    ),
  );
  input.push(child({ operation: 'generate', stratum: 'PRACTICE_GENERATION/SIMPLE' }));
  const before = JSON.stringify(input);

  const result = analyzeQ3Agreement(input, options);

  assert.equal(result.observedChildSlots, 24);
  assert.equal(result.parent.agreement.scheduledUnits, 12);
  assert.equal(result.parent.agreement.cases, 2);
  assert.equal(result.parent.agreement.completePairs, 12);
  assert.equal(result.parent.agreement.point.value, null);
  assert.equal(result.parent.agreement.point.reason, 'DEGENERATE_TARGET_VARIANCE');
  assert.equal(JSON.stringify(input), before);
  assert.equal(result.experimentFrozen, false);
  assert.equal(result.reliabilityAccepted, false);
});

await test('Q3 pilot regression uses immutable v2 pairs: 19/24 parents, distinct NA/NE, fixed-seed case bootstrap', async () => {
  const source = 'artifacts/eval-02/eval02b-v2-calibration-report-20261213/paired-units.json';
  const body = await readFile(source);
  const input = JSON.parse(body.toString('utf8')) as CalibrationUnit[];
  const digest = createHash('sha256').update(body).digest('hex');

  assert.equal(digest, '628190da6d94314f6149e0782321461912fc0c85a011ed1389eab5263dcc2d8d');

  const result = analyzeQ3Agreement(input);
  const agreement = result.parent.agreement;

  assert.equal(agreement.scheduledUnits, 24);
  assert.equal(agreement.completePairs, 19);
  assert.equal(agreement.excludedUnits, 5);
  assert.equal(agreement.cases, 8);
  assert.equal(agreement.completeCases, 7);
  assert.deepEqual(agreement.missing, { human: 4, judge: 5, notApplicable: 3, notEvaluable: 2 });
  assert.ok(Math.abs((agreement.point.value ?? -1) - 0.9435385636837951) < 1e-12);
  assert.deepEqual(agreement.bootstrap.interval, [0.6267772511848339, 0.9669642939076651]);
  assert.equal(agreement.bootstrap.valid, 10000);
  assert.equal(agreement.bootstrap.undefined, 0);
  assert.ok(Math.abs((agreement.meanJudgeMinusHuman ?? 1) + 1 / 57) < 1e-12);
  assert.equal(result.children[0]?.agreement.scheduledUnits, 24);
  assert.equal(result.children[1]?.agreement.scheduledUnits, 24);
  assert.equal(result.paidExecutionAuthorized, false);
  assert.deepEqual(await readFile(source), body);
});
