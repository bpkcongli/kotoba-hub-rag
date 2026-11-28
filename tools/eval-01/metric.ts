export type Mode = 'LLM_ONLY' | 'SINGLE_STAGE' | 'ADAPTIVE';
export type Operation = 'generate' | 'evaluate' | 'normalize' | 'recommend';
export type Outcome =
  'DOMAIN_VALID_SUCCESS' | 'EXPECTED_REJECTION' | 'FAILED' | 'TIMEOUT' | 'UNKNOWN' | 'NOT_EXECUTED';

export interface Metric {
  readonly status: 'OK' | 'NOT_APPLICABLE' | 'NOT_EVALUABLE';
  readonly value: number | null;
  readonly numerator: number | null;
  readonly denominator: number | null;
  readonly reason: string | null;
}

export function absent(
  reason: string,
  status: 'NOT_APPLICABLE' | 'NOT_EVALUABLE' = 'NOT_EVALUABLE',
  numerator: number | null = null,
  denominator: number | null = null,
): Metric {
  return { status, value: null, numerator, denominator, reason };
}

export function measured(
  value: number,
  numerator: number | null = null,
  denominator: number | null = null,
): Metric {
  if (!Number.isFinite(value)) {
    throw new Error('Nilai metrik harus finite');
  }

  return { status: 'OK', value, numerator, denominator, reason: null };
}

export function ratio(numerator: number, denominator: number): Metric {
  if (
    !Number.isFinite(numerator) ||
    !Number.isFinite(denominator) ||
    numerator < 0 ||
    denominator < 0
  ) {
    throw new Error('Numerator/denominator tidak valid');
  }

  return denominator === 0
    ? absent('ZERO_DENOMINATOR', 'NOT_EVALUABLE', numerator, denominator)
    : measured(numerator / denominator, numerator, denominator);
}

export function nonnegative(value: number, name: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} harus finite dan nonnegatif`);
  }
}

export function unique(values: readonly string[], name: string): void {
  if (new Set(values).size !== values.length) {
    throw new Error(`${name} duplikat`);
  }
}

export function mean(values: readonly number[]): number {
  if (!values.length || values.some((value) => !Number.isFinite(value))) {
    throw new Error('Mean memerlukan nilai finite dan tidak kosong');
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

// Hyndman-Fan type 7; identical interpolation for all modes and outcomes.
export function quantile(values: readonly number[], p: number): number {
  if (
    p < 0 ||
    p > 1 ||
    !Number.isFinite(p) ||
    !values.length ||
    values.some((value) => !Number.isFinite(value))
  ) {
    throw new Error('Input quantile tidak valid');
  }

  const ordered = [...values].sort((a, b) => a - b);
  const position = (ordered.length - 1) * p;
  const low = Math.floor(position);
  const left = ordered[low];
  const right = ordered[Math.min(low + 1, ordered.length - 1)];

  if (left === undefined || right === undefined) {
    throw new Error('Quantile kosong');
  }

  return left + (right - left) * (position - low);
}

export interface Distribution {
  readonly scheduled: number;
  readonly observed: number;
  readonly missing: number;
  readonly mean: Metric;
  readonly p50: Metric;
  readonly p95: Metric;
}

export function distribution(values: readonly (number | null)[]): Distribution {
  const observed = values.filter((value): value is number => value !== null);
  observed.forEach((value) => nonnegative(value, 'Observasi'));
  const missing = values.length - observed.length;
  const empty = absent('NO_OBSERVATIONS');

  return {
    scheduled: values.length,
    observed: observed.length,
    missing,
    mean: observed.length ? measured(mean(observed)) : empty,
    p50: observed.length ? measured(quantile(observed, 0.5)) : empty,
    p95: observed.length ? measured(quantile(observed, 0.95)) : empty,
  };
}

export function completeRatio(
  numerator: Distribution,
  denominator: Distribution,
  statistic: 'mean' | 'p95',
): Metric {
  if (
    numerator.missing ||
    denominator.missing ||
    numerator.scheduled === 0 ||
    numerator.scheduled !== denominator.scheduled
  ) {
    return absent('INCOMPLETE_OR_UNPAIRED_COVERAGE');
  }

  const a = numerator[statistic].value;
  const b = denominator[statistic].value;

  return a === null || b === null ? absent('MISSING_STATISTIC') : ratio(a, b);
}
