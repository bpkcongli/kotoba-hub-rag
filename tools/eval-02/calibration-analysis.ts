import { absent, mean, type Metric, type Mode, type Operation, type Outcome } from '@eval/metric';
import {
  evaluateQualityChild,
  evaluateQualityParent,
  qualityComponents,
  type Ratings,
} from '@eval/quality';
import { absoluteAgreement, agreementReport, type AgreementRow } from '@eval02/icc';

export interface CalibrationUnit {
  readonly reviewId: string;
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: number;
  readonly operation: Operation;
  readonly outcome: Outcome;
  readonly stratum: string;
  readonly locale: string;
  readonly level: string;
  readonly human: Ratings;
  readonly judge: Ratings;
}

const operations: readonly Operation[] = ['generate', 'evaluate', 'normalize', 'recommend'];
const requiredOperations: Readonly<Record<string, readonly Operation[]>> = {
  PRACTICE_GENERATION: ['generate'],
  ANSWER_EVALUATION: ['evaluate'],
  ONBOARDING: ['normalize', 'recommend'],
};

function pairRow(unit: CalibrationUnit, human: Metric, judge: Metric): AgreementRow {
  return {
    unitId: `${unit.reviewId}-${unit.operation}`,
    caseId: unit.caseId,
    mode: unit.mode,
    repetition: unit.repetition,
    stratum: unit.stratum,
    human,
    judge,
  };
}

export function analyzeCalibration(
  input: readonly CalibrationUnit[],
  options: { readonly seed: string; readonly bootstrapReplicates: number },
) {
  const keys = input.map((unit) =>
    JSON.stringify([unit.caseId, unit.mode, unit.repetition, unit.operation]),
  );
  const reviewKeys = input.map((unit) => `${unit.reviewId}-${unit.operation}`);

  if (new Set(keys).size !== keys.length || new Set(reviewKeys).size !== reviewKeys.length) {
    throw new Error('Unit kalibrasi duplikat');
  }

  const caseMetadata = new Map<string, string>();

  for (const unit of input) {
    const metadata = JSON.stringify([unit.stratum, unit.locale, unit.level]);
    const prior = caseMetadata.get(unit.caseId);
    const required = requiredOperations[unit.stratum.split('/')[0] ?? ''];

    if (
      (prior !== undefined && prior !== metadata) ||
      !required?.includes(unit.operation) ||
      !unit.reviewId.trim() ||
      unit.stratum.split('/').length !== 2 ||
      !unit.locale.trim() ||
      !unit.level.trim()
    ) {
      throw new Error('Metadata case/operasi kalibrasi tidak konsisten');
    }

    caseMetadata.set(unit.caseId, metadata);
  }

  const units = input.map((unit) => {
    const normalize = (ratings: Ratings) =>
      evaluateQualityChild({
        ...unit,
        ratings,
        evidenceBasis:
          unit.mode === 'LLM_ONLY' ? 'SUPPLIED_CONTEXT' : 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
      }).components;

    return { ...unit, human: normalize(unit.human), judge: normalize(unit.judge) };
  });
  const groups = operations.flatMap((operation) =>
    qualityComponents.map((component) => {
      const rows = units
        .filter((unit) => unit.operation === operation)
        .map((unit) => pairRow(unit, unit.human[component], unit.judge[component]));

      return { operation, metric: component, rows, agreement: agreementReport(rows, options) };
    }),
  );
  const parentKeys = [
    ...new Set(units.map((unit) => JSON.stringify([unit.caseId, unit.mode, unit.repetition]))),
  ];
  const parentRows = parentKeys.map((key) => {
    const children = units.filter(
      (unit) => JSON.stringify([unit.caseId, unit.mode, unit.repetition]) === key,
    );
    const first = children[0];

    if (!first || children.some((child) => child.reviewId !== first.reviewId)) {
      throw new Error('Parent kalibrasi harus mempunyai satu review ID konsisten');
    }

    const required = requiredOperations[first.stratum.split('/')[0] ?? ''];

    if (!required) {
      throw new Error('Required operation parent tidak dikenali');
    }

    const parentScore = (side: 'human' | 'judge') =>
      evaluateQualityParent({
        mode: first.mode,
        eligible: true,
        requiredOperations: required,
        children: children.map((child) => ({
          ...child,
          ratings: child[side],
          evidenceBasis:
            child.mode === 'LLM_ONLY'
              ? ('SUPPLIED_CONTEXT' as const)
              : ('SUPPLIED_CONTEXT_AND_RETRIEVAL' as const),
        })),
      }).composite;

    return {
      ...pairRow(first, parentScore('human'), parentScore('judge')),
      unitId: first.reviewId,
    };
  });
  const parentQ = {
    operation: 'PARENT' as const,
    metric: 'Q' as const,
    rows: parentRows,
    agreement: agreementReport(parentRows, options),
  };
  const differences = units.flatMap((unit) =>
    qualityComponents.map((metric) => {
      const human = unit.human[metric];
      const judge = unit.judge[metric];
      const complete = human.status === 'OK' && judge.status === 'OK';

      return {
        reviewId: unit.reviewId,
        caseId: unit.caseId,
        mode: unit.mode,
        repetition: unit.repetition,
        operation: unit.operation,
        stratum: unit.stratum,
        locale: unit.locale,
        level: unit.level,
        metric,
        human,
        judge,
        complete,
        judgeMinusHuman: complete ? (judge.value ?? 0) - (human.value ?? 0) : null,
        absoluteDifference: complete ? Math.abs((judge.value ?? 0) - (human.value ?? 0)) : null,
      };
    }),
  );
  const dimensions = ['mode', 'locale', 'level', 'complexity'] as const;
  const subgroups = groups.flatMap((group) =>
    dimensions.flatMap((dimension) => {
      const selected = differences.filter(
        (row) => row.operation === group.operation && row.metric === group.metric,
      );
      const label = (row: (typeof differences)[number]) =>
        dimension === 'complexity' ? (row.stratum.split('/')[1] ?? '') : row[dimension];

      return [...new Set(selected.map(label))].sort().map((value) => {
        const scheduled = selected.filter((row) => label(row) === value);
        const complete = scheduled.filter((row) => row.complete);
        const pairs = complete.map((row) => ({
          human: row.human.value ?? 0,
          judge: row.judge.value ?? 0,
        }));

        return {
          operation: group.operation,
          metric: group.metric,
          dimension,
          value,
          scheduledUnits: scheduled.length,
          completePairs: complete.length,
          excludedUnits: scheduled.length - complete.length,
          point: absoluteAgreement(pairs),
          meanJudgeMinusHuman: complete.length
            ? mean(complete.map((row) => row.judgeMinusHuman ?? 0))
            : null,
          meanAbsoluteDifference: complete.length
            ? mean(complete.map((row) => row.absoluteDifference ?? 0))
            : null,
          diagnosticOnly: true,
          confidenceInterval: null,
        };
      });
    }),
  );

  return {
    schemaVersion: 'eval-02b-calibration-analysis-v1',
    status: 'COMPUTATIONAL_REPORT_NOT_RESEARCHER_SIGNOFF',
    scheduledChildren: units.length,
    scheduledParents: parentRows.length,
    cases: caseMetadata.size,
    groups,
    parentQ,
    differences,
    subgroups,
    disagreementSummary: {
      scheduledComponentPairs: differences.length,
      completeComponentPairs: differences.filter((row) => row.complete).length,
      differingComponentPairs: differences.filter(
        (row) => row.absoluteDifference !== null && row.absoluteDifference > 0,
      ).length,
      missingOrNotApplicablePairs: differences.filter((row) => !row.complete).length,
    },
    judgeDecision: 'PENDING_RESEARCHER',
    finalCalibrationApproved: false,
    mainFreezeReady: false,
    noPooledComponentICC: true,
  };
}

export function unavailableJudgeRatings(reason = 'JUDGE_NOT_IMPORTED'): Ratings {
  return Object.fromEntries(qualityComponents.map((metric) => [metric, absent(reason)])) as Ratings;
}
