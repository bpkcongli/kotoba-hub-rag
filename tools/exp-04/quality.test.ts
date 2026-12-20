import assert from 'node:assert/strict';
import { test } from 'node:test';

import { distribution, safeRatio } from './operational.ts';
import { caseMeans, compareQuality, modes, type CaseInfo, type ParentScore } from './quality.ts';

const cases: CaseInfo[] = [
  {
    caseId: 'a',
    endpoint: 'Q4',
    useCase: 'PRACTICE_GENERATION',
    complexity: 'SIMPLE',
    component: 'full-graph-shared',
    level: 'JLPT_N5',
    locale: 'en',
  },
  {
    caseId: 'b',
    endpoint: 'Q4',
    useCase: 'ANSWER_EVALUATION',
    complexity: 'COMPLEX',
    component: 'full-graph-shared',
    level: 'JLPT_N4',
    locale: 'id',
  },
  {
    caseId: 'c',
    endpoint: 'Q3_ONBOARDING',
    useCase: 'ONBOARDING',
    complexity: 'EXTREME',
    component: 'other',
    level: 'JLPT_N5',
    locale: 'id',
  },
];

function fixture(): ParentScore[] {
  return cases.flatMap((item, index) =>
    modes.flatMap((mode) =>
      Array.from({ length: 5 }, (_, repetition) => ({
        parentId: `${item.caseId}:${mode}:${repetition + 1}`,
        caseId: item.caseId,
        endpoint: item.endpoint,
        mode,
        repetition: repetition + 1,
        value: mode === 'ADAPTIVE' ? 0.8 - index * 0.1 : 0.5,
        reason: null,
      })),
    ),
  );
}

void test('one missing repetition withholds case mean and uses all five slots in bounds', () => {
  const parents = fixture();
  const row = parents.find((parent) => parent.parentId === 'a:ADAPTIVE:5');
  assert.ok(row);
  row.value = null;
  row.reason = 'FAILURE';

  const result = caseMeans(cases, parents).find(
    (parent) => parent.caseId === 'a' && parent.mode === 'ADAPTIVE',
  );

  assert.ok(result);
  assert.equal(result.mean, null);
  assert.equal(result.scoreableRepetitions, 4);
  assert.equal(result.lowerBound, 0.64);
  assert.ok(Math.abs(result.upperBound - 0.84) < 1e-12);
});

void test('duplicates, absent schedule positions, wrong endpoint and invalid scores fail closed', () => {
  const parents = fixture();
  const first = parents[0];
  assert.ok(first);

  assert.throws(() => caseMeans(cases, [...parents, first]), /Duplicate/);
  assert.throws(() => caseMeans(cases, parents.slice(1)), /Incomplete/);
  assert.throws(
    () => caseMeans(cases, [{ ...first, endpoint: 'Q3_ONBOARDING' }, ...parents.slice(1)]),
    /endpoint/,
  );
  assert.throws(() => caseMeans(cases, [{ ...first, value: Number.NaN }, ...parents.slice(1)]));
  assert.throws(() => caseMeans(cases, [{ ...first, value: 1.1 }, ...parents.slice(1)]));
});

void test('five repetitions remain one case, full graph labels retained and Q3 never enters Q4', () => {
  const parents = fixture();
  const means = caseMeans(cases, parents);

  const result = compareQuality(cases, means, 'Q4');
  const comparison = result.comparisons[0];

  assert.ok(comparison);
  assert.equal(result.eligibleCases, 2);
  assert.equal(comparison.completeCases, 2);
  assert.ok(Math.abs((comparison.meanDelta ?? 0) - 0.25) < 1e-12);
  assert.deepEqual(comparison.actualInference.pValue, {
    status: 'NOT_EVALUABLE',
    value: null,
    reason: 'COMPONENT_ASSUMPTIONS_NOT_VERIFIED',
  });
  assert.equal(result.holm?.status, 'NOT_EVALUABLE');
  assert.equal(
    comparison.conditionalCompletePairSensitivity.signFlip?.coverage.completeComponents,
    1,
  );
  assert.equal(comparison.actualCI.meanDelta.interval, null);
});

void test('paired delta compares the same complete cases, not differences of available marginal means', () => {
  const parents = fixture();
  const missing = parents.find((row) => row.parentId === 'a:SINGLE_STAGE:1');
  assert.ok(missing);
  missing.value = null;

  const result = compareQuality(cases, caseMeans(cases, parents), 'Q4');
  const comparison = result.comparisons[0];

  assert.ok(comparison);
  assert.equal(comparison.completeCases, 1);
  assert.ok(Math.abs((comparison.meanDelta ?? 0) - 0.2) < 1e-12);
  assert.deepEqual(comparison.actualInference.pValue, {
    status: 'NOT_EVALUABLE',
    value: null,
    reason: 'MISSING_OR_NONFINITE_REQUIRED_INPUT',
  });
  assert.equal(result.holm?.familySize, 3);
});

void test('Q3 has descriptive intervals but no sign-flip, Holm or significance thresholds', () => {
  const means = caseMeans(cases, fixture());

  const result = compareQuality(cases, means, 'Q3_ONBOARDING');

  assert.equal(result.eligibleCases, 1);
  assert.equal(result.holm, null);
  assert.equal(result.hypotheticalHolmSensitivity, null);
  assert.ok(
    result.comparisons.every((row) => row.conditionalCompletePairSensitivity.signFlip === null),
  );
});

void test('latency percentiles retain EVAL-01 type7 and missing ratios never become zero', () => {
  const result = distribution([1, 2, 3, 4]);

  assert.equal(result.p50, 2.5);
  assert.equal(result.p95, 3.8499999999999996);
  assert.equal(safeRatio(null, 2), null);
  assert.equal(safeRatio(1, 0), null);
});
