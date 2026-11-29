import { createHash } from 'node:crypto';
import { mean, quantile, unique, type Metric, type Mode } from '@eval/metric';
import { validateRating } from '@eval/quality';

export interface AgreementRow {
  readonly unitId: string;
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: number;
  readonly stratum: string;
  readonly human: Metric;
  readonly judge: Metric;
}

export interface ScorePair {
  readonly human: number;
  readonly judge: number;
}

export function absoluteAgreement(pairs: readonly ScorePair[]) {
  if (
    pairs.some((row) =>
      [row.human, row.judge].some((value) => !Number.isFinite(value) || value < 0 || value > 1),
    )
  ) {
    throw new Error('ICC memerlukan rating finite pada [0,1]');
  }

  if (pairs.length < 2) {
    return { value: null, reason: 'INSUFFICIENT_PAIRS', meanSquares: null };
  }

  const n = pairs.length;
  const k = 2;
  const humanMean = mean(pairs.map((row) => row.human));
  const judgeMean = mean(pairs.map((row) => row.judge));
  const grand = (humanMean + judgeMean) / 2;
  const rowMeans = pairs.map((row) => (row.human + row.judge) / 2);
  const msRows = (k * rowMeans.reduce((sum, value) => sum + (value - grand) ** 2, 0)) / (n - 1);
  const msColumns = n * ((humanMean - grand) ** 2 + (judgeMean - grand) ** 2);
  const msError =
    pairs.reduce((sum, row, index) => {
      const rowMean = rowMeans[index] ?? 0;

      return (
        sum +
        (row.human - rowMean - humanMean + grand) ** 2 +
        (row.judge - rowMean - judgeMean + grand) ** 2
      );
    }, 0) /
    (n - 1);
  const meanSquares = { rows: msRows, columns: msColumns, error: msError };
  const denominator = msRows + (k - 1) * msError + (k / n) * (msColumns - msError);

  const constantRaters =
    pairs.every((row) => row.human === pairs[0]?.human) &&
    pairs.every((row) => row.judge === pairs[0]?.judge);

  // Two constant columns do not establish reliability. Finite negative estimates remain visible.
  if (constantRaters || denominator <= 0) {
    return { value: null, reason: 'DEGENERATE_TARGET_VARIANCE', meanSquares };
  }

  const value = (msRows - msError) / denominator;

  return Number.isFinite(value)
    ? { value, reason: null, meanSquares }
    : { value: null, reason: 'NONFINITE_ICC', meanSquares };
}

function randomSource(seed: string): () => number {
  let state = createHash('sha256').update(seed).digest().readUInt32BE(0);

  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;

    return state / 4294967296;
  };
}

export function agreementReport(
  rows: readonly AgreementRow[],
  options: { readonly seed: string; readonly bootstrapReplicates: number },
) {
  unique(
    rows.map((row) => row.unitId),
    'Agreement unit',
  );
  unique(
    rows.map((row) => JSON.stringify([row.caseId, row.mode, row.repetition])),
    'Agreement observation',
  );

  if (
    !options.seed.trim() ||
    !Number.isSafeInteger(options.bootstrapReplicates) ||
    options.bootstrapReplicates < 100 ||
    options.bootstrapReplicates > 100000 ||
    rows.some(
      (row) =>
        !row.caseId.trim() ||
        !row.unitId.trim() ||
        !row.stratum.trim() ||
        !['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'].includes(row.mode) ||
        !Number.isSafeInteger(row.repetition) ||
        row.repetition < 1 ||
        row.repetition > 5,
    )
  ) {
    throw new Error('ICC memerlukan identity, seed dan bootstrap count yang valid');
  }

  const caseStrata = new Map<string, string>();
  const missing = { human: 0, judge: 0, notApplicable: 0, notEvaluable: 0 };

  for (const row of rows) {
    validateRating(row.human);
    validateRating(row.judge);
    const prior = caseStrata.get(row.caseId);

    if (prior !== undefined && prior !== row.stratum) {
      throw new Error('Satu case tidak boleh berpindah bootstrap stratum');
    }

    caseStrata.set(row.caseId, row.stratum);

    if (row.human.status === 'OK' && row.judge.status === 'OK') {
      // A separate pair object avoids overriding Metric fields with numbers.
      continue;
    }

    missing.human += Number(row.human.status !== 'OK');
    missing.judge += Number(row.judge.status !== 'OK');
    missing.notApplicable += Number(
      row.human.status === 'NOT_APPLICABLE' || row.judge.status === 'NOT_APPLICABLE',
    );
    missing.notEvaluable += Number(
      row.human.status === 'NOT_EVALUABLE' || row.judge.status === 'NOT_EVALUABLE',
    );
  }

  const pairs = rows.flatMap((row) =>
    row.human.status === 'OK' && row.judge.status === 'OK'
      ? [
          {
            caseId: row.caseId,
            stratum: row.stratum,
            human: row.human.value ?? 0,
            judge: row.judge.value ?? 0,
          },
        ]
      : [],
  );
  const point = absoluteAgreement(pairs);
  const strata = [...new Set(rows.map((row) => row.stratum))].sort();
  const clusters = strata.map((stratum) =>
    [...caseStrata]
      .filter(([, value]) => value === stratum)
      .map(([id]) => id)
      .sort(),
  );
  const byCase = new Map(
    [...caseStrata.keys()].map((id) => [id, pairs.filter((row) => row.caseId === id)]),
  );
  const random = randomSource(options.seed);
  const estimates: number[] = [];
  let undefinedReplicates = 0;

  if (point.value !== null) {
    for (let iteration = 0; iteration < options.bootstrapReplicates; iteration++) {
      const sample = clusters.flatMap((ids) =>
        ids.flatMap(() => {
          const id = ids[Math.floor(random() * ids.length)];

          return id === undefined ? [] : (byCase.get(id) ?? []);
        }),
      );
      const value = absoluteAgreement(sample).value;

      if (value === null) {
        undefinedReplicates++;
      } else {
        estimates.push(value);
      }
    }
  }

  const ciAvailable = estimates.length === options.bootstrapReplicates;

  return {
    form: 'TWO_WAY_MIXED_ABSOLUTE_AGREEMENT_SINGLE_ICC_A1',
    point,
    scheduledUnits: rows.length,
    completePairs: pairs.length,
    excludedUnits: rows.length - pairs.length,
    cases: caseStrata.size,
    completeCases: new Set(pairs.map((row) => row.caseId)).size,
    missing,
    meanJudgeMinusHuman: pairs.length ? mean(pairs.map((row) => row.judge - row.human)) : null,
    meanAbsoluteDifference: pairs.length
      ? mean(pairs.map((row) => Math.abs(row.judge - row.human)))
      : null,
    bootstrap: {
      method: 'STRATIFIED_CASE_CLUSTER_PERCENTILE_TYPE7',
      seed: options.seed,
      requested: options.bootstrapReplicates,
      attempted: point.value === null ? 0 : options.bootstrapReplicates,
      valid: estimates.length,
      undefined: undefinedReplicates,
      confidence: 0.95,
      interval: ciAvailable ? [quantile(estimates, 0.025), quantile(estimates, 0.975)] : null,
      reason: ciAvailable ? null : 'UNDEFINED_POINT_OR_BOOTSTRAP_REPLICATES',
    },
    pointMeetsThreshold: point.value === null ? null : point.value >= 0.75,
    finalCalibrationApproved: false,
  };
}
