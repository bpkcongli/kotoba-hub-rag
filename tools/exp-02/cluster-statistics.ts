export const CLUSTER_CI_SEED = 'exp-02-v1-main-cluster-ci-20261214';

export type NumericResult =
  | { status: 'EVALUABLE'; value: number; reason: null }
  | { status: 'NOT_EVALUABLE'; value: null; reason: string };

export interface CaseDelta {
  caseId: string;
  delta: number | null;
}

export interface ClusterInput {
  // Supply the frozen labels from ALL cases; never rebuild labels on this subset.
  fullDatasetComponents: Readonly<Record<string, string>>;
  eligibleCaseIds: readonly string[];
  // Each delta is already a difference of complete five-repetition case means.
  deltas: readonly CaseDelta[];
}

export interface Coverage {
  eligible: number;
  complete: number;
  missing: number;
  nonfinite: number;
  completeComponents: number;
}

interface Prepared {
  coverage: Coverage;
  groups: number[][];
  values: number[];
}

function ne(reason: string): NumericResult {
  return { status: 'NOT_EVALUABLE', value: null, reason };
}

function measured(value: number): NumericResult {
  return Number.isFinite(value)
    ? { status: 'EVALUABLE', value, reason: null }
    : ne('NONFINITE_STATISTIC');
}

function prepare(input: ClusterInput): Prepared {
  const eligible = new Set(input.eligibleCaseIds);

  if (eligible.size !== input.eligibleCaseIds.length) {
    throw new Error('DUPLICATE_ELIGIBLE_CASE');
  }

  const rows = new Map<string, number | null>();

  for (const row of input.deltas) {
    if (!eligible.has(row.caseId) || rows.has(row.caseId)) {
      throw new Error('UNEXPECTED_OR_DUPLICATE_CASE_DELTA');
    }

    rows.set(row.caseId, row.delta);
  }

  const byComponent = new Map<string, number[]>();
  const coverage: Coverage = {
    eligible: eligible.size,
    complete: 0,
    missing: 0,
    nonfinite: 0,
    completeComponents: 0,
  };

  for (const caseId of [...eligible].sort()) {
    const component = Object.hasOwn(input.fullDatasetComponents, caseId)
      ? input.fullDatasetComponents[caseId]
      : undefined;

    if (typeof component !== 'string' || component.length === 0) {
      throw new Error('MISSING_FROZEN_COMPONENT_LABEL');
    }

    const delta = rows.get(caseId);

    if (delta === null || delta === undefined) {
      coverage.missing++;
      continue;
    }

    if (!Number.isFinite(delta)) {
      coverage.nonfinite++;
      continue;
    }

    const group = byComponent.get(component) ?? [];
    group.push(delta);
    byComponent.set(component, group);
    coverage.complete++;
  }

  const groups = [...byComponent.entries()]
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([, values]) => values);
  coverage.completeComponents = groups.length;

  return { coverage, groups, values: groups.flat() };
}

function inputFailure(coverage: Coverage): string | null {
  if (coverage.eligible === 0) {
    return 'NO_ELIGIBLE_CASES';
  }

  if (coverage.missing > 0 || coverage.nonfinite > 0) {
    return 'MISSING_OR_NONFINITE_REQUIRED_INPUT';
  }

  return null;
}

function mean(values: readonly number[]): NumericResult {
  if (values.length === 0) {
    return ne('NO_COMPLETE_CASES');
  }

  return measured(values.reduce((total, value) => total + value / values.length, 0));
}

export function pairedDz(values: readonly (number | null)[]): NumericResult {
  if (values.some((value) => value === null || !Number.isFinite(value))) {
    return ne('MISSING_OR_NONFINITE_REQUIRED_INPUT');
  }

  if (values.length < 2) {
    return ne('INSUFFICIENT_CASES_FOR_SAMPLE_SD');
  }

  const finite = values.filter((value): value is number => value !== null);

  if (finite.every((value) => value === finite[0])) {
    return ne('ZERO_VARIANCE');
  }

  const average = mean(finite);

  if (average.value === null) {
    return average;
  }

  const center = average.value;
  const variance =
    finite.reduce((total, value) => total + (value - center) ** 2, 0) / (finite.length - 1);

  if (variance === 0) {
    return ne('ZERO_VARIANCE');
  }

  if (!Number.isFinite(variance)) {
    return ne('NONFINITE_STATISTIC');
  }

  return measured(center / Math.sqrt(variance));
}

export function componentSignFlip(
  input: ClusterInput,
  options: { assumptionsVerified: boolean },
): {
  coverage: Coverage;
  meanDelta: NumericResult;
  dz: NumericResult;
  pValue: NumericResult;
  confirmatory: 'EVALUABLE' | 'NOT_EVALUABLE';
  enumerations: number;
  extremeOrEqual: number | null;
  comparisonTolerance: number | null;
} {
  const { coverage, groups, values } = prepare(input);
  const meanDelta = mean(values);
  const requiredFailure = inputFailure(coverage);
  const dz = requiredFailure === null ? pairedDz(values) : ne(requiredFailure);
  const failure =
    requiredFailure ??
    (options.assumptionsVerified === true ? null : 'COMPONENT_ASSUMPTIONS_NOT_VERIFIED');
  const common = { coverage, meanDelta, dz };

  if (failure !== null) {
    return {
      ...common,
      pValue: ne(failure),
      confirmatory: 'NOT_EVALUABLE',
      enumerations: 0,
      extremeOrEqual: null,
      comparisonTolerance: null,
    };
  }

  // This exact implementation is bounded; it never falls back to Monte Carlo/case tests.
  if (groups.length > 20) {
    return {
      ...common,
      pValue: ne('EXACT_ENUMERATION_COMPONENT_LIMIT_20'),
      confirmatory: 'NOT_EVALUABLE',
      enumerations: 0,
      extremeOrEqual: null,
      comparisonTolerance: null,
    };
  }

  const sums = groups.map((group) => group.reduce((sum, value) => sum + value, 0));
  const observed = Math.abs(sums.reduce((sum, value) => sum + value, 0));
  const scale = sums.reduce((sum, value) => sum + Math.abs(value), 0);

  if (!Number.isFinite(observed) || !Number.isFinite(scale)) {
    return {
      ...common,
      pValue: ne('NONFINITE_STATISTIC'),
      confirmatory: 'NOT_EVALUABLE',
      enumerations: 0,
      extremeOrEqual: null,
      comparisonTolerance: null,
    };
  }

  // Bound floating-point summation error so mathematically tied sign sums remain ties.
  const comparisonTolerance = 8 * Number.EPSILON * groups.length * scale;
  const enumerations = 2 ** groups.length;
  let extremeOrEqual = 0;

  for (let mask = 0; mask < enumerations; mask++) {
    const signedSum = sums.reduce(
      (sum, value, index) => sum + (((mask >>> index) & 1) === 0 ? value : -value),
      0,
    );

    if (Math.abs(signedSum) + comparisonTolerance >= observed) {
      extremeOrEqual++;
    }
  }

  return {
    ...common,
    pValue: measured(extremeOrEqual / enumerations),
    confirmatory: 'EVALUABLE',
    enumerations,
    extremeOrEqual,
    comparisonTolerance,
  };
}

export const Q4_COMPARISONS = [
  'ADAPTIVE-SINGLE_STAGE',
  'ADAPTIVE-LLM_ONLY',
  'SINGLE_STAGE-LLM_ONLY',
] as const;

export type Q4Comparison = (typeof Q4_COMPARISONS)[number];

export function holmThreeComparisons(
  pValues: Readonly<Record<Q4Comparison, number | null>>,
  alpha = 0.05,
): {
  status: 'EVALUABLE' | 'NOT_EVALUABLE';
  familySize: 3;
  alpha: number;
  comparisons: {
    comparison: Q4Comparison;
    rawP: NumericResult;
    adjustedP: NumericResult;
    reject: boolean | null;
  }[];
} {
  if (!Number.isFinite(alpha) || alpha <= 0 || alpha >= 1) {
    throw new Error('INVALID_ALPHA');
  }

  const rows = Q4_COMPARISONS.map((comparison) => {
    const p = pValues[comparison];

    return {
      comparison,
      rawP:
        typeof p === 'number' && Number.isFinite(p) && p >= 0 && p <= 1
          ? measured(p)
          : ne('MISSING_OR_INVALID_P_VALUE'),
      adjustedP: ne('INCOMPLETE_THREE_HYPOTHESIS_FAMILY'),
      reject: null as boolean | null,
    };
  });

  if (rows.some((row) => row.rawP.value === null)) {
    return { status: 'NOT_EVALUABLE', familySize: 3, alpha, comparisons: rows };
  }

  const ordered = [...rows].sort((a, b) => (a.rawP.value ?? 0) - (b.rawP.value ?? 0));
  let previous = 0;

  for (const [rank, row] of ordered.entries()) {
    const adjusted = Math.min(1, Math.max(previous, (3 - rank) * (row.rawP.value ?? 0)));
    previous = adjusted;
    row.adjustedP = measured(adjusted);
    row.reject = adjusted < alpha;
  }

  return { status: 'EVALUABLE', familySize: 3, alpha, comparisons: rows };
}

export function percentileType7(values: readonly number[], probability: number): NumericResult {
  if (!Number.isFinite(probability) || probability < 0 || probability > 1) {
    throw new Error('INVALID_QUANTILE_PROBABILITY');
  }

  if (values.length === 0 || values.some((value) => !Number.isFinite(value))) {
    return ne('EMPTY_OR_NONFINITE_QUANTILE_INPUT');
  }

  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * probability;
  const index = Math.floor(position);
  const lower = sorted[index];
  const upper = sorted[Math.min(index + 1, sorted.length - 1)];

  if (lower === undefined || upper === undefined) {
    return ne('EMPTY_OR_NONFINITE_QUANTILE_INPUT');
  }

  return measured(lower + (position - index) * (upper - lower));
}

function seededRandom(seed: string): () => number {
  // FNV-1a UTF-16 code units followed by Mulberry32; algorithm is part of reproducibility.
  let state = 2166136261;

  for (let index = 0; index < seed.length; index++) {
    state = Math.imul(state ^ seed.charCodeAt(index), 16777619) >>> 0;
  }

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export interface BootstrapInterval {
  status: 'EVALUABLE' | 'NOT_EVALUABLE';
  interval: [number, number] | null;
  reason: string | null;
  validReplicates: number;
  undefinedReplicates: number;
}

export function clusterBootstrapIntervals(
  input: ClusterInput,
  options: {
    assumptionsVerified: boolean;
    replicates?: number;
    seed?: string;
    confidence?: number;
  },
): {
  coverage: Coverage;
  seed: string;
  randomAlgorithm: 'FNV1A_UTF16_MULBERRY32';
  confidence: number;
  requestedReplicates: number;
  attemptedReplicates: number;
  meanDelta: BootstrapInterval;
  dz: BootstrapInterval;
} {
  const replicates = options.replicates ?? 10000;
  const seed = options.seed ?? CLUSTER_CI_SEED;
  const confidence = options.confidence ?? 0.95;

  if (
    !Number.isInteger(replicates) ||
    replicates < 1 ||
    replicates > 1000000 ||
    seed.length === 0 ||
    !Number.isFinite(confidence) ||
    confidence <= 0 ||
    confidence >= 1
  ) {
    throw new Error('INVALID_BOOTSTRAP_OPTIONS');
  }

  const { coverage, groups } = prepare(input);
  const failure =
    inputFailure(coverage) ??
    (options.assumptionsVerified === true ? null : 'COMPONENT_ASSUMPTIONS_NOT_VERIFIED');
  const metadata = {
    coverage,
    seed,
    randomAlgorithm: 'FNV1A_UTF16_MULBERRY32' as const,
    confidence,
    requestedReplicates: replicates,
  };

  if (failure !== null) {
    const absent: BootstrapInterval = {
      status: 'NOT_EVALUABLE',
      interval: null,
      reason: failure,
      validReplicates: 0,
      undefinedReplicates: 0,
    };

    return {
      ...metadata,
      attemptedReplicates: 0,
      meanDelta: { ...absent },
      dz: { ...absent },
    };
  }

  const random = seededRandom(seed);
  const means: number[] = [];
  const effects: number[] = [];

  for (let replicate = 0; replicate < replicates; replicate++) {
    const sampled: number[] = [];

    for (let draw = 0; draw < groups.length; draw++) {
      const group = groups[Math.floor(random() * groups.length)];

      if (group !== undefined) {
        sampled.push(...group);
      }
    }

    const average = mean(sampled);
    const effect = pairedDz(sampled);

    if (average.value !== null) {
      means.push(average.value);
    }

    if (effect.value !== null) {
      effects.push(effect.value);
    }
  }

  function interval(values: number[]): BootstrapInterval {
    const undefinedReplicates = replicates - values.length;

    if (undefinedReplicates > 0) {
      return {
        status: 'NOT_EVALUABLE',
        interval: null,
        reason: 'UNDEFINED_BOOTSTRAP_REPLICATES',
        validReplicates: values.length,
        undefinedReplicates,
      };
    }

    const lower = percentileType7(values, (1 - confidence) / 2).value;
    const upper = percentileType7(values, 1 - (1 - confidence) / 2).value;

    return lower === null || upper === null
      ? {
          status: 'NOT_EVALUABLE',
          interval: null,
          reason: 'NONFINITE_QUANTILE',
          validReplicates: values.length,
          undefinedReplicates,
        }
      : {
          status: 'EVALUABLE',
          interval: [lower, upper],
          reason: null,
          validReplicates: values.length,
          undefinedReplicates,
        };
  }

  return {
    ...metadata,
    attemptedReplicates: replicates,
    meanDelta: interval(means),
    dz: interval(effects),
  };
}
