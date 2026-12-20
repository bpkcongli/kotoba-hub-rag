import assert from 'node:assert/strict';

import {
  clusterBootstrapIntervals,
  componentSignFlip,
  holmThreeComparisons,
  pairedDz,
  percentileType7,
  type ClusterInput,
  type Q4Comparison,
} from '../exp-02/cluster-statistics.ts';

export const modes = ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const;
export type Mode = (typeof modes)[number];
export type Endpoint = 'Q4' | 'Q3_ONBOARDING';
export interface CaseInfo {
  caseId: string;
  endpoint: Endpoint;
  useCase: string;
  complexity: string;
  component: string;
  level: string;
  locale: string;
}
export interface ParentScore {
  parentId: string;
  caseId: string;
  mode: Mode;
  repetition: number;
  endpoint: Endpoint;
  value: number | null;
  reason: string | null;
}

export function average(values: readonly number[]): number | null {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
}

export function caseMeans(cases: readonly CaseInfo[], parents: readonly ParentScore[]) {
  assert.equal(new Set(cases.map((row) => row.caseId)).size, cases.length);
  const scheduled = new Map(cases.map((row) => [row.caseId, row]));
  const byId = new Map<string, ParentScore>();

  for (const row of parents) {
    const item = scheduled.get(row.caseId);
    assert.ok(item && item.endpoint === row.endpoint, 'Unexpected case/endpoint');
    assert.ok(modes.includes(row.mode));
    assert.ok(Number.isInteger(row.repetition) && row.repetition >= 1 && row.repetition <= 5);
    assert.equal(row.parentId, `${row.caseId}:${row.mode}:${row.repetition}`);
    assert.ok(!byId.has(row.parentId), 'Duplicate parent score');
    assert.ok(
      row.value === null || (Number.isFinite(row.value) && row.value >= 0 && row.value <= 1),
    );
    byId.set(row.parentId, row);
  }

  assert.equal(parents.length, cases.length * 15, 'Incomplete parent schedule');

  return cases.flatMap((item) =>
    modes.map((mode) => {
      const values = Array.from({ length: 5 }, (_, index) => {
        const parent = byId.get(`${item.caseId}:${mode}:${index + 1}`);
        assert.ok(parent, 'Missing scheduled repetition');

        return parent.value;
      });
      const known = values.filter((value): value is number => value !== null);
      const observedSum = known.reduce((sum, value) => sum + value, 0);

      return {
        ...item,
        mode,
        scoreableRepetitions: known.length,
        missingRepetitions: 5 - known.length,
        mean: known.length === 5 ? average(known) : null,
        // Bounds use every scheduled slot; endpoints are assumptions, never imputed observations.
        lowerBound: observedSum / 5,
        upperBound: (observedSum + 5 - known.length) / 5,
      };
    }),
  );
}

export type CaseMean = ReturnType<typeof caseMeans>[number];
const pairs = [
  ['ADAPTIVE', 'SINGLE_STAGE'],
  ['ADAPTIVE', 'LLM_ONLY'],
  ['SINGLE_STAGE', 'LLM_ONLY'],
] as const;

function seededRandom(seed: string) {
  let state = 2166136261;
  for (let index = 0; index < seed.length; index++) {
    state = Math.imul(state ^ seed.charCodeAt(index), 16777619) >>> 0;
  }

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function caseBootstrap(rows: readonly { delta: number; stratum: string }[]) {
  const seed = 'exp-02-v1-main-case-ci-20261214';
  const random = seededRandom(seed);
  const strata = [...new Set(rows.map((row) => row.stratum))]
    .sort()
    .map((key) => rows.filter((row) => row.stratum === key));
  const means: number[] = [];
  const effects: number[] = [];

  if (rows.length === 0) return { seed, interval: null, dzInterval: null, undefinedDz: 10000 };

  for (let iteration = 0; iteration < 10000; iteration++) {
    const sampled = strata.flatMap((group) =>
      group.map(() => {
        const row = group[Math.floor(random() * group.length)];
        assert.ok(row);

        return row.delta;
      }),
    );
    const value = average(sampled);
    assert.ok(value !== null);
    means.push(value);
    const effect = pairedDz(sampled).value;
    if (effect !== null) effects.push(effect);
  }

  return {
    seed,
    replicates: 10000,
    interval: [percentileType7(means, 0.025).value, percentileType7(means, 0.975).value],
    dzInterval:
      effects.length === 10000
        ? [percentileType7(effects, 0.025).value, percentileType7(effects, 0.975).value]
        : null,
    undefinedDz: 10000 - effects.length,
    interpretation: 'SENSITIVITY_ONLY_DOES_NOT_RESOLVE_LESSON_DEPENDENCE',
  };
}

export function compareQuality(
  cases: readonly CaseInfo[],
  means: readonly CaseMean[],
  endpoint: Endpoint,
) {
  const eligible = cases.filter((item) => item.endpoint === endpoint);
  const labels = Object.fromEntries(cases.map((item) => [item.caseId, item.component]));
  const index = new Map(means.map((row) => [`${row.caseId}:${row.mode}`, row]));
  const comparisons = pairs.map(([left, right]) => {
    const deltas = eligible.map((item) => {
      const a = index.get(`${item.caseId}:${left}`);
      const b = index.get(`${item.caseId}:${right}`);
      assert.ok(a && b);

      return {
        caseId: item.caseId,
        stratum: `${item.useCase}:${item.complexity}`,
        delta: a.mean === null || b.mean === null ? null : a.mean - b.mean,
        left: a.mean,
        right: b.mean,
        lowerBound: a.lowerBound - b.upperBound,
        upperBound: a.upperBound - b.lowerBound,
      };
    });
    const complete = deltas.filter(
      (row): row is typeof row & { delta: number } => row.delta !== null,
    );
    const input: ClusterInput = {
      fullDatasetComponents: labels,
      eligibleCaseIds: eligible.map((row) => row.caseId),
      deltas,
    };
    const subset: ClusterInput = {
      ...input,
      eligibleCaseIds: complete.map((row) => row.caseId),
      deltas: complete,
    };
    const actual = componentSignFlip(input, { assumptionsVerified: false });
    const conditional = componentSignFlip(subset, { assumptionsVerified: true });
    const leftValues = complete
      .map((row) => row.left)
      .filter((value): value is number => value !== null);
    const rightValues = complete
      .map((row) => row.right)
      .filter((value): value is number => value !== null);

    return {
      comparison: `${left}-${right}` as Q4Comparison,
      eligibleCases: eligible.length,
      completeCases: complete.length,
      missingCases: eligible.length - complete.length,
      pairedLeftMean: average(leftValues),
      pairedRightMean: average(rightValues),
      meanDelta: average(complete.map((row) => row.delta)),
      dz: pairedDz(complete.map((row) => row.delta)),
      actualInference:
        endpoint === 'Q4'
          ? actual
          : { status: 'NOT_APPLICABLE', reason: 'Q3_DESCRIPTIVE_ONLY', pValue: null },
      actualCI: clusterBootstrapIntervals(input, { assumptionsVerified: false }),
      conditionalCompletePairSensitivity: {
        interpretation:
          'HYPOTHETICAL_COMPONENT_ASSUMPTIONS_TRUE_COMPLETE_PAIR_SUBSET_ONLY_NOT_CONFIRMATORY',
        signFlip: endpoint === 'Q4' ? conditional : null,
        ci: clusterBootstrapIntervals(subset, { assumptionsVerified: true }),
        caseBootstrap: caseBootstrap(complete),
      },
      allScheduledMissingBounds: {
        lower: average(deltas.map((row) => row.lowerBound)),
        upper: average(deltas.map((row) => row.upperBound)),
        reason: 'ASSUMED_MISSING_SCORES_IN_0_1_NOT_OBSERVATIONS',
      },
      deltas,
    };
  });
  const pValues = Object.fromEntries(comparisons.map((row) => [row.comparison, null])) as Record<
    Q4Comparison,
    null
  >;
  const conditionalPValues = Object.fromEntries(
    comparisons.map((row) => [
      row.comparison,
      row.conditionalCompletePairSensitivity.signFlip?.pValue.value ?? null,
    ]),
  ) as Record<Q4Comparison, number | null>;

  return {
    endpoint,
    eligibleCases: eligible.length,
    commonCompleteCases: eligible.filter((item) =>
      modes.every((mode) => index.get(`${item.caseId}:${mode}`)?.mean !== null),
    ).length,
    byMode: modes.map((mode) => {
      const rows = means.filter((row) => row.endpoint === endpoint && row.mode === mode);
      const values = rows.flatMap((row) => (row.mean === null ? [] : [row.mean]));

      return {
        mode,
        eligibleCases: rows.length,
        completeCases: values.length,
        meanOnCompleteCases: average(values),
        scoreableParents: rows.reduce((sum, row) => sum + row.scoreableRepetitions, 0),
      };
    }),
    comparisons,
    holm: endpoint === 'Q4' ? holmThreeComparisons(pValues) : null,
    hypotheticalHolmSensitivity:
      endpoint === 'Q4' ? holmThreeComparisons(conditionalPValues) : null,
    confirmatoryClaim:
      endpoint === 'Q4'
        ? 'NOT_EVALUABLE_MISSING_AND_UNVERIFIED_COMPONENT_ASSUMPTIONS'
        : 'NOT_APPLICABLE_DESCRIPTIVE_ENDPOINT',
  };
}
