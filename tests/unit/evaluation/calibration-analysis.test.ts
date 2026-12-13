import assert from 'node:assert/strict';
import { test } from 'node:test';
import { absent, measured, type Metric } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import {
  analyzeCalibration,
  unavailableJudgeRatings,
  type CalibrationUnit,
} from '@eval02/calibration-analysis';

const options = { seed: 'synthetic-cluster-test', bootstrapReplicates: 100 };
const ratings = (value: number): Ratings =>
  Object.fromEntries(qualityComponents.map((metric) => [metric, measured(value)])) as Ratings;

function units(): CalibrationUnit[] {
  return [0, 1].flatMap((index) =>
    (['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const).map((mode) => ({
      reviewId: `review-${index}-${mode}`,
      caseId: `synthetic-${index}`,
      mode,
      repetition: 1,
      operation: 'generate' as const,
      outcome: 'DOMAIN_VALID_SUCCESS' as const,
      stratum: 'PRACTICE_GENERATION/SIMPLE',
      locale: index === 0 ? 'en' : 'id',
      level: index === 0 ? 'N5' : 'N4',
      human: ratings(index),
      judge: ratings(index),
    })),
  );
}

await test('Calibration separates operation/component groups and parent Q without inflating targets', () => {
  const result = analyzeCalibration(units(), options);
  const correctness = result.groups.find(
    (group) => group.operation === 'generate' && group.metric === 'answer_correctness',
  );

  assert.equal(result.groups.length, 28);
  assert.equal(correctness?.agreement.completePairs, 6);
  assert.equal(correctness?.agreement.point.value, 1);
  assert.equal(result.parentQ.agreement.completePairs, 6);
  assert.equal(result.parentQ.agreement.point.value, 1);
  assert.equal(result.disagreementSummary.scheduledComponentPairs, 42);
  assert.equal(result.disagreementSummary.differingComponentPairs, 0);
  assert.equal(result.cases, 2);
  assert.equal(result.noPooledComponentICC, true);
  assert.equal(result.finalCalibrationApproved, false);
});

await test('Onboarding preserves normalize difficulty N/A and parent Q null without reweight', () => {
  const onboarding = units().flatMap((unit) =>
    (['normalize', 'recommend'] as const).map((operation) => ({
      ...unit,
      operation,
      stratum: 'ONBOARDING/SIMPLE',
    })),
  );

  const result = analyzeCalibration(onboarding, options);
  const difficulty = result.groups.find(
    (group) => group.operation === 'normalize' && group.metric === 'difficulty_fit',
  );

  assert.equal(result.scheduledChildren, 12);
  assert.equal(result.scheduledParents, 6);
  assert.equal(difficulty?.agreement.completePairs, 0);
  assert.equal(difficulty?.agreement.missing.notApplicable, 6);
  assert.equal(result.parentQ.agreement.completePairs, 0);
  assert.ok(result.parentQ.rows.every((row) => row.human.status === 'NOT_APPLICABLE'));
});

await test('Expected rejection is N/A, failed/missing ratings are NE, all scheduled rows retained', () => {
  const original = units();
  const modified = original.map((unit, index) => ({
    ...unit,
    outcome:
      index === 0
        ? ('EXPECTED_REJECTION' as const)
        : index === 1
          ? ('FAILED' as const)
          : unit.outcome,
    judge: index === 2 ? unavailableJudgeRatings() : unit.judge,
  }));

  const result = analyzeCalibration(modified, options);
  const group = result.groups.find(
    (group) => group.operation === 'generate' && group.metric === 'answer_correctness',
  );

  assert.equal(group?.agreement.scheduledUnits, 6);
  assert.equal(group?.agreement.completePairs, 3);
  assert.equal(group?.agreement.missing.notApplicable, 1);
  assert.equal(group?.agreement.missing.notEvaluable, 2);
  assert.equal(result.scheduledParents, 6);
  assert.equal(result.differences.filter((row) => row.absoluteDifference === null).length, 21);
});

await test('Disagreement signs and subgroup denominators use complete pairs only', () => {
  const modified = units().map((unit, index) => ({
    ...unit,
    human: ratings(index < 3 ? 0 : 0.5),
    judge: ratings(index < 3 ? 0.5 : 1),
  }));

  const result = analyzeCalibration(modified, options);
  const group = result.groups.find(
    (group) => group.operation === 'generate' && group.metric === 'answer_correctness',
  );
  const subgroup = result.subgroups.find(
    (row) =>
      row.operation === 'generate' &&
      row.metric === 'answer_correctness' &&
      row.dimension === 'locale' &&
      row.value === 'en',
  );

  assert.equal(group?.agreement.meanJudgeMinusHuman, 0.5);
  assert.equal(group?.agreement.meanAbsoluteDifference, 0.5);
  assert.equal(subgroup?.scheduledUnits, 3);
  assert.equal(subgroup?.completePairs, 3);
  assert.equal(subgroup?.meanJudgeMinusHuman, 0.5);
  assert.equal(subgroup?.confidenceInterval, null);
  assert.equal(result.disagreementSummary.differingComponentPairs, 42);
});

await test('Missing required onboarding child keeps parent Q NE; duplicate and conflicting identities fail', () => {
  const original = units();
  const incomplete = original.map((unit) => ({
    ...unit,
    operation: 'normalize' as const,
    stratum: 'ONBOARDING/SIMPLE',
  }));

  const result = analyzeCalibration(incomplete, options);

  assert.equal(result.parentQ.rows.length, 6);
  assert.ok(result.parentQ.rows.every((row) => row.human.status === 'NOT_EVALUABLE'));
  assert.throws(() => analyzeCalibration([...original, ...original], options), /duplikat/);
  assert.throws(
    () =>
      analyzeCalibration(
        original.map((unit, index) => (index === 1 ? { ...unit, level: 'N3' } : unit)),
        options,
      ),
    /Metadata/,
  );
});

await test('Case-cluster bootstrap is reproducible; empty/constant groups never gain acceptance', () => {
  const original = units();
  const constant = original.map((unit) => ({ ...unit, human: ratings(1), judge: ratings(1) }));

  assert.deepEqual(analyzeCalibration(original, options), analyzeCalibration(original, options));

  const result = analyzeCalibration(constant, options);
  const group = result.groups.find(
    (group) => group.operation === 'generate' && group.metric === 'faithfulness',
  );

  assert.equal(group?.agreement.point.value, null);
  assert.equal(group?.agreement.bootstrap.interval, null);
  assert.equal(group?.agreement.pointMeetsThreshold, null);
  assert.equal(result.judgeDecision, 'PENDING_RESEARCHER');
});

await test('A single missing metric does not remove the unit from other component populations', () => {
  const missing: Metric = absent('SYNTHETIC_MISSING');
  const original = units();
  const modified = original.map((unit, index) =>
    index === 0 ? { ...unit, judge: { ...unit.judge, answer_correctness: missing } } : unit,
  );

  const result = analyzeCalibration(modified, options);
  const correctness = result.groups.find(
    (group) => group.operation === 'generate' && group.metric === 'answer_correctness',
  );
  const faithfulness = result.groups.find(
    (group) => group.operation === 'generate' && group.metric === 'faithfulness',
  );

  assert.equal(correctness?.agreement.scheduledUnits, 6);
  assert.equal(correctness?.agreement.completePairs, 5);
  assert.equal(faithfulness?.agreement.completePairs, 6);
  assert.equal(result.parentQ.agreement.scheduledUnits, 6);
  assert.equal(result.parentQ.agreement.completePairs, 5);
});
