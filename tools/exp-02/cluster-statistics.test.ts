import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CLUSTER_CI_SEED,
  clusterBootstrapIntervals,
  componentSignFlip,
  holmThreeComparisons,
  pairedDz,
  percentileType7,
  type ClusterInput,
} from './cluster-statistics.ts';

const approved = { assumptionsVerified: true };

function fixture(groups: readonly (readonly number[])[]): ClusterInput {
  const fullDatasetComponents: Record<string, string> = {
    excluded: 'full-dataset-only',
  };
  const deltas = groups.flatMap((values, component) =>
    values.map((delta, index) => {
      const caseId = `case-${component}-${index}`;
      fullDatasetComponents[caseId] = `frozen-${component}`;

      return { caseId, delta };
    }),
  );

  return {
    fullDatasetComponents,
    eligibleCaseIds: deltas.map((row) => row.caseId),
    deltas,
  };
}

function referenceP(groups: readonly (readonly number[])[]): number {
  const observed = Math.abs(groups.flat().reduce((sum, value) => sum + value, 0));
  const totals = groups.reduce<number[]>(
    (previous, values) => {
      const sum = values.reduce((total, value) => total + value, 0);

      return previous.flatMap((value) => [value + sum, value - sum]);
    },
    [0],
  );

  return totals.filter((value) => Math.abs(value) >= observed).length / totals.length;
}

await test('exact component sign flip matches hand enumeration with unequal component sizes', () => {
  const input = fixture([[0.25, 0.25, 0.25], [-0.5], [0.25]]);

  const result = componentSignFlip(input, approved);

  assert.equal(result.enumerations, 8);
  assert.equal(result.extremeOrEqual, 6);
  assert.equal(result.pValue.value, 0.75);
  assert.ok(Math.abs((result.meanDelta.value ?? -1) - 0.1) < 1e-14);
  assert.equal(result.coverage.completeComponents, 3);
  assert.equal(result.confirmatory, 'EVALUABLE');
  // Equal component weighting would give mean=0, p=1 on these same data.
  assert.notEqual(result.pValue.value, referenceP([[0.25], [-0.5], [0.25]]));
});

await test('exact enumeration matches independent recursive reference including ties and cancellation', () => {
  for (const groups of [
    [[1, 2], [3], [-2, -1]],
    [[0], [0], [1], [-1]],
    [[-4, 1], [2], [2, 3], [-1], [0]],
    [[1], [1], [1], [1], [1], [1], [1], [1], [1], [1], [1]],
  ]) {
    const result = componentSignFlip(fixture(groups), approved);

    assert.equal(result.pValue.value, referenceP(groups));
    assert.equal(result.enumerations, 2 ** groups.length);
  }

  const decimalTie = componentSignFlip(fixture([[0.1, 0.2], [-0.3]]), approved);

  assert.equal(decimalTie.pValue.value, 1);
});

await test('all-zero differences yield p=1 and delta=0 while dz remains NE', () => {
  const result = componentSignFlip(fixture([[0, 0], [0]]), approved);

  assert.equal(result.pValue.value, 1);
  assert.equal(result.meanDelta.value, 0);
  assert.equal(result.dz.value, null);
  assert.equal(result.dz.reason, 'ZERO_VARIANCE');
  assert.equal(result.confirmatory, 'EVALUABLE');
});

await test('full-dataset labels survive filtering and case order cannot change results', () => {
  const input = fixture([[1], [-1]]);
  const first = input.eligibleCaseIds[0];
  const second = input.eligibleCaseIds[1];

  assert.ok(first && second);

  // An excluded bridge case in the full graph connects these eligible cases.
  const fixed = {
    ...input,
    fullDatasetComponents: {
      [first]: 'same',
      [second]: 'same',
      bridge: 'same',
    },
  };

  const result = componentSignFlip(fixed, approved);
  const reordered = componentSignFlip(
    {
      ...fixed,
      deltas: [...fixed.deltas].reverse(),
      eligibleCaseIds: [...fixed.eligibleCaseIds].reverse(),
    },
    approved,
  );

  assert.equal(result.coverage.completeComponents, 1);
  assert.equal(result.enumerations, 2);
  assert.equal(result.pValue.value, 1);
  assert.deepEqual(result, reordered);
  assert.throws(
    () => componentSignFlip({ ...input, fullDatasetComponents: {} }, approved),
    /MISSING_FROZEN_COMPONENT_LABEL/,
  );
});

await test('missing, omitted and nonfinite required inputs retain coverage and withhold inference', () => {
  const source = fixture([[0.2], [0.4], [0.6]]);

  for (const delta of [null, Number.NaN, Number.POSITIVE_INFINITY]) {
    const input = {
      ...source,
      deltas: source.deltas.map((row, index) => (index === 0 ? { ...row, delta } : row)),
    };

    const result = componentSignFlip(input, approved);
    const ci = clusterBootstrapIntervals(input, approved);

    assert.equal(result.coverage.eligible, 3);
    assert.equal(result.coverage.complete, 2);
    assert.equal(result.coverage.missing + result.coverage.nonfinite, 1);
    assert.equal(result.meanDelta.value, 0.5);
    assert.equal(result.pValue.value, null);
    assert.equal(result.dz.value, null);
    assert.equal(result.confirmatory, 'NOT_EVALUABLE');
    assert.equal(result.enumerations, 0);
    assert.equal(ci.attemptedReplicates, 0);
    assert.equal(ci.meanDelta.interval, null);
  }

  const omitted = componentSignFlip({ ...source, deltas: source.deltas.slice(1) }, approved);

  assert.equal(omitted.coverage.missing, 1);
  assert.equal(omitted.pValue.reason, 'MISSING_OR_NONFINITE_REQUIRED_INPUT');
});

await test('assumptions must be explicitly true; descriptive complete-case delta remains', () => {
  const input = fixture([[0.1, 0.3], [0.5]]);

  const result = componentSignFlip(input, { assumptionsVerified: false });
  const ci = clusterBootstrapIntervals(input, { assumptionsVerified: false });

  assert.ok(Math.abs((result.meanDelta.value ?? -1) - 0.3) < 1e-14);
  assert.equal(result.pValue.reason, 'COMPONENT_ASSUMPTIONS_NOT_VERIFIED');
  assert.equal(result.confirmatory, 'NOT_EVALUABLE');
  assert.equal(ci.meanDelta.reason, 'COMPONENT_ASSUMPTIONS_NOT_VERIFIED');
  assert.equal(ci.attemptedReplicates, 0);
});

await test('invalid case identities and bounded exact workload never silently change units', () => {
  const input = fixture([[1], [2]]);

  assert.throws(() =>
    componentSignFlip(
      {
        ...input,
        eligibleCaseIds: [...input.eligibleCaseIds, ...input.eligibleCaseIds],
      },
      approved,
    ),
  );
  assert.throws(() =>
    componentSignFlip({ ...input, deltas: [...input.deltas, ...input.deltas] }, approved),
  );
  assert.throws(() =>
    componentSignFlip(
      { ...input, deltas: [...input.deltas, { caseId: 'foreign', delta: 1 }] },
      approved,
    ),
  );

  const bounded = componentSignFlip(fixture(Array.from({ length: 21 }, () => [1])), approved);

  assert.equal(bounded.pValue.reason, 'EXACT_ENUMERATION_COMPONENT_LIMIT_20');
  assert.equal(bounded.confirmatory, 'NOT_EVALUABLE');
});

await test('dz uses sample SD and rejects degenerate or unavailable differences', () => {
  assert.equal(pairedDz([1, 2, 3]).value, 2);
  assert.equal(pairedDz([-1, -2, -3]).value, -2);
  assert.equal(pairedDz([0, 0]).reason, 'ZERO_VARIANCE');
  assert.equal(pairedDz([0.7, 0.7, 0.7]).reason, 'ZERO_VARIANCE');
  assert.equal(pairedDz([1]).reason, 'INSUFFICIENT_CASES_FOR_SAMPLE_SD');
  assert.equal(pairedDz([1, null]).value, null);
  assert.equal(pairedDz([1, Number.NaN]).value, null);
});

await test('Holm keeps exactly three hypotheses, applies monotone adjusted p and strict p<alpha', () => {
  const result = holmThreeComparisons({
    'ADAPTIVE-SINGLE_STAGE': 0.02,
    'ADAPTIVE-LLM_ONLY': 0.01,
    'SINGLE_STAGE-LLM_ONLY': 0.025,
  });

  assert.equal(result.status, 'EVALUABLE');
  assert.equal(result.familySize, 3);
  assert.deepEqual(
    result.comparisons.map((row) => row.adjustedP.value),
    [0.04, 0.03, 0.04],
  );
  assert.ok(result.comparisons.every((row) => row.reject === true));

  const boundary = holmThreeComparisons({
    'ADAPTIVE-SINGLE_STAGE': 0.01,
    'ADAPTIVE-LLM_ONLY': 0.025,
    'SINGLE_STAGE-LLM_ONLY': 0.5,
  });

  assert.equal(boundary.comparisons[1]?.adjustedP.value, 0.05);
  assert.equal(boundary.comparisons[1]?.reject, false);
});

await test('any NE hypothesis withholds the whole Holm family without synthetic p or reduced family', () => {
  for (const unavailable of [null, Number.NaN, -1, 2]) {
    const result = holmThreeComparisons({
      'ADAPTIVE-SINGLE_STAGE': 0.001,
      'ADAPTIVE-LLM_ONLY': unavailable,
      'SINGLE_STAGE-LLM_ONLY': 0.01,
    });

    assert.equal(result.status, 'NOT_EVALUABLE');
    assert.equal(result.familySize, 3);
    assert.equal(result.comparisons.length, 3);
    assert.equal(result.comparisons[0]?.rawP.value, 0.001);
    assert.equal(result.comparisons[1]?.rawP.value, null);
    assert.ok(
      result.comparisons.every((row) => row.adjustedP.value === null && row.reject === null),
    );
  }
});

await test('percentile type 7 matches hand interpolation and leaves input untouched', () => {
  const input = [4, 1, 3, 2];

  assert.equal(percentileType7(input, 0.25).value, 1.75);
  assert.equal(percentileType7(input, 0.975).value, 3.925);
  assert.equal(percentileType7(input, 0).value, 1);
  assert.equal(percentileType7(input, 1).value, 4);
  assert.deepEqual(input, [4, 1, 3, 2]);
  assert.equal(percentileType7([], 0.5).value, null);
  assert.equal(percentileType7([1, Number.NaN], 0.5).value, null);
  assert.throws(() => percentileType7(input, 2));
});

await test('fixed-seed 10000-draw cluster CI agrees with analytically enumerated two-cluster support', () => {
  const input = fixture([
    [0, 2],
    [4, 6],
  ]);
  const before = JSON.stringify(input);

  const result = clusterBootstrapIntervals(input, approved);
  const repeated = clusterBootstrapIntervals(input, approved);

  assert.deepEqual(result, repeated);
  assert.equal(result.seed, CLUSTER_CI_SEED);
  assert.equal(result.requestedReplicates, 10000);
  assert.equal(result.attemptedReplicates, 10000);
  assert.deepEqual(result.meanDelta.interval, [1, 5]);
  assert.equal(result.meanDelta.undefinedReplicates, 0);
  assert.equal(result.dz.undefinedReplicates, 0);
  assert.ok(Math.abs((result.dz.interval?.[0] ?? 0) - Math.sqrt(3) / 2) < 1e-14);
  assert.ok(Math.abs((result.dz.interval?.[1] ?? 0) - (5 * Math.sqrt(3)) / 2) < 1e-14);
  assert.equal(JSON.stringify(input), before);
});

await test('bootstrap samples whole components with multiplicity and case-count weighting', () => {
  const input = fixture([[0, 0, 0], [1]]);

  // This seed's first two draws select different components: mean=1/4, not 1/2.
  const one = clusterBootstrapIntervals(input, {
    ...approved,
    seed: 'mixed',
    replicates: 1,
  });

  assert.deepEqual(one.meanDelta.interval, [0.25, 0.25]);
  assert.equal(one.dz.undefinedReplicates, 0);

  const result = clusterBootstrapIntervals(input, approved);

  assert.deepEqual(result.meanDelta.interval, [0, 1]);
  assert.equal(result.meanDelta.validReplicates, 10000);
  assert.equal(result.dz.status, 'NOT_EVALUABLE');
  assert.equal(result.dz.interval, null);
  assert.equal(result.dz.undefinedReplicates, 5001);
  assert.equal(result.dz.validReplicates, 4999);
  assert.equal(result.dz.validReplicates + result.dz.undefinedReplicates, 10000);
});

await test('cluster bootstrap matches independent Python statistics and type-7 reference', () => {
  const input = fixture([
    [0, 0.25],
    [0.5, 1, 1.5],
    [-1, 2],
  ]);

  const result = clusterBootstrapIntervals(input, approved);

  // Cross-checked with Python statistics.mean/stdev and explicit type-7 quantiles.
  assert.equal(result.meanDelta.interval?.[0], 0.125);
  assert.ok(Math.abs((result.meanDelta.interval?.[1] ?? 0) - 1) < 1e-14);
  assert.ok(Math.abs((result.dz.interval?.[0] ?? 0) - 0.2564945880212885) < 1e-14);
  assert.ok(Math.abs((result.dz.interval?.[1] ?? 0) - 2.3094010767585034) < 1e-14);
  assert.equal(result.dz.undefinedReplicates, 0);

  const reordered = clusterBootstrapIntervals(
    {
      ...input,
      deltas: [...input.deltas].reverse(),
      eligibleCaseIds: [...input.eligibleCaseIds].reverse(),
    },
    approved,
  );

  assert.deepEqual(result, reordered);
});

await test('all-zero bootstrap withholds only effect CI and reports every undefined draw', () => {
  const result = clusterBootstrapIntervals(fixture([[0, 0], [0]]), approved);

  assert.deepEqual(result.meanDelta.interval, [0, 0]);
  assert.equal(result.meanDelta.undefinedReplicates, 0);
  assert.equal(result.dz.interval, null);
  assert.equal(result.dz.undefinedReplicates, 10000);
  assert.equal(result.dz.validReplicates, 0);
});

await test('empty eligible populations are NE and invalid bootstrap controls are rejected', () => {
  const empty = fixture([]);

  assert.equal(componentSignFlip(empty, approved).pValue.reason, 'NO_ELIGIBLE_CASES');
  assert.equal(clusterBootstrapIntervals(empty, approved).meanDelta.interval, null);
  assert.throws(() => clusterBootstrapIntervals(empty, { ...approved, replicates: 0 }));
  assert.throws(() => clusterBootstrapIntervals(empty, { ...approved, seed: '' }));
  assert.throws(() => clusterBootstrapIntervals(empty, { ...approved, confidence: 1 }));
});
