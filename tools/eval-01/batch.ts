import inputSchema from '@eval/input.schema.json' with { type: 'json' };
import {
  absent,
  mean,
  measured,
  unique,
  type Metric,
  type Mode,
  type Operation,
} from '@eval/metric';
import { evaluateOperations, type OperationalParent } from '@eval/operational';
import {
  evaluateQualityParent,
  pairedCaseMetric,
  type QualityParentInput,
  type ScheduledCase,
} from '@eval/quality';
import { evaluateRetrieval, type ChunkMapping, type RetrievalInput } from '@eval/retrieval';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { Ajv } from 'ajv';

export interface EvaluationCase extends ScheduledCase {
  readonly complexity: 'SIMPLE' | 'COMPLEX' | 'AMBIGUOUS' | 'EXTREME';
  readonly requiredOperations: readonly Operation[];
  readonly retrievalApplicable: boolean;
}

export interface EvaluationBatch {
  readonly schemaVersion: 'eval-01-input-v1';
  readonly metricPolicyId: 'eval-01-v1';
  readonly datasetVersion: string;
  readonly datasetSha256: string;
  readonly repetitions: number;
  readonly kSource: number;
  readonly cases: readonly EvaluationCase[];
  readonly mapping: readonly ChunkMapping[];
  readonly retrieval: readonly {
    readonly caseId: string;
    readonly repetition: number;
    readonly operation: Operation;
    readonly input: Omit<RetrievalInput, 'mapping' | 'k'>;
  }[];
  readonly quality: readonly {
    readonly caseId: string;
    readonly repetition: number;
    readonly input: QualityParentInput;
  }[];
  readonly routing: readonly { readonly mode: Mode; readonly units: readonly RouteObservation[] }[];
  readonly operations: readonly OperationalParent[];
  readonly accountingInput: unknown;
}

const validate = new Ajv({
  strict: true,
  allErrors: true,
  coerceTypes: false,
  useDefaults: false,
  removeAdditional: false,
}).compile<EvaluationBatch>(inputSchema);

export function parseEvaluationBatch(raw: unknown): EvaluationBatch {
  if (!validate(raw)) {
    throw new Error(`Evaluation batch tidak valid: ${JSON.stringify(validate.errors)}`);
  }

  return raw;
}

export function evaluateBatch(raw: unknown) {
  const batch = parseEvaluationBatch(raw);
  unique(
    batch.cases.map((row) => row.caseId),
    'Case',
  );

  for (const item of batch.cases) {
    unique(item.requiredOperations, 'Scheduled required operation');
    if (item.requiredOperations.length === 0) {
      throw new Error('Kasus tanpa required operation');
    }
  }

  unique(
    batch.retrieval.map(
      (row) => `${row.caseId}/${row.input.mode}/${row.repetition}/${row.operation}`,
    ),
    'Retrieval unit',
  );
  unique(
    batch.quality.map((row) => `${row.caseId}/${row.input.mode}/${row.repetition}`),
    'Quality unit',
  );
  unique(
    batch.routing.map((row) => row.mode),
    'Routing mode',
  );

  const checkUnit = (
    caseId: string,
    repetition: number,
    operations: readonly Operation[],
  ): EvaluationCase => {
    const item = batch.cases.find((row) => row.caseId === caseId);

    if (
      !item ||
      repetition > batch.repetitions ||
      operations.some((operation) => !item.requiredOperations.includes(operation))
    ) {
      throw new Error('Observasi tidak cocok dengan jadwal kasus');
    }

    return item;
  };
  const retrieval = batch.retrieval.map((row) => {
    const item = checkUnit(row.caseId, row.repetition, [row.operation]);

    if (row.input.applicable !== item.retrievalApplicable) {
      throw new Error('Retrieval applicability berbeda dari rencana kasus');
    }

    return {
      caseId: row.caseId,
      repetition: row.repetition,
      operation: row.operation,
      mode: row.input.mode,
      metrics: evaluateRetrieval({ ...row.input, k: batch.kSource, mapping: batch.mapping }),
    };
  });
  const quality = batch.quality.map((row) => {
    const item = checkUnit(row.caseId, row.repetition, row.input.requiredOperations);

    if (
      item.eligible !== row.input.eligible ||
      JSON.stringify(item.requiredOperations) !== JSON.stringify(row.input.requiredOperations)
    ) {
      throw new Error('Quality plan berbeda dari kasus yang dijadwalkan');
    }

    return {
      caseId: row.caseId,
      repetition: row.repetition,
      mode: row.input.mode,
      ...evaluateQualityParent(row.input),
    };
  });

  batch.operations.forEach((row) => {
    const item = checkUnit(row.caseId, row.repetition, row.requiredOperations);

    if (JSON.stringify(item.requiredOperations) !== JSON.stringify(row.requiredOperations)) {
      throw new Error('Required operations operasional berbeda dari jadwal');
    }
  });

  const hardCases = batch.cases.map((item) => ({
    ...item,
    eligible: item.complexity !== 'SIMPLE' && item.retrievalApplicable,
  }));
  const hardObservations: { caseId: string; repetition: number; mode: Mode; composite: Metric }[] =
    [];

  for (const item of hardCases.filter((row) => row.eligible)) {
    for (const mode of ['SINGLE_STAGE', 'ADAPTIVE'] as const) {
      for (let repetition = 1; repetition <= batch.repetitions; repetition++) {
        const scores = item.requiredOperations.map(
          (operation) =>
            retrieval.find(
              (row) =>
                row.caseId === item.caseId &&
                row.mode === mode &&
                row.repetition === repetition &&
                row.operation === operation,
            )?.metrics.selected.ndcg ?? absent('REQUIRED_CHILD_RETRIEVAL_MISSING'),
        );
        const composite = scores.every((score) => score.status === 'OK')
          ? measured(mean(scores.map((score) => score.value ?? 0)))
          : absent('REQUIRED_CHILD_RETRIEVAL_UNSCORABLE');
        hardObservations.push({ caseId: item.caseId, repetition, mode, composite });
      }
    }
  }

  return {
    schemaVersion: 'eval-01-report-v1' as const,
    metricPolicyId: batch.metricPolicyId,
    datasetVersion: batch.datasetVersion,
    datasetSha256: batch.datasetSha256,
    repetitions: batch.repetitions,
    kSource: batch.kSource,
    retrieval,
    quality,
    pairedQuality: pairedCaseMetric(
      batch.cases,
      quality.map((row) => ({
        caseId: row.caseId,
        repetition: row.repetition,
        mode: row.mode,
        composite: row.composite,
      })),
      batch.repetitions,
    ),
    hardRetrieval: {
      endpoint: 'SELECTED_SOURCE_NDCG_AT_K' as const,
      subset: ['COMPLEX', 'AMBIGUOUS', 'EXTREME'],
      childAggregation: 'EQUAL_MEAN_ALL_REQUIRED_SCOREABLE',
      pairedRag: pairedCaseMetric(hardCases, hardObservations, batch.repetitions).pairs[0],
    },
    routing: batch.routing.map((row) => ({
      mode: row.mode,
      ...evaluateRouting(row.mode, row.units),
    })),
    operational: evaluateOperations(batch.operations, batch.accountingInput),
    limitations: [
      'OFFLINE_METRICS_NOT_JUDGE_OR_MAIN_RUN',
      'HUMAN_QRELS_AND_RUBRIC_VALIDATION_REQUIRED',
      'Q_ONBOARDING_NULL_WITHOUT_REWEIGHT',
      'NO_SIGNIFICANCE_OR_OVERALL_EFFECTIVENESS_CLAIM',
    ],
  };
}
