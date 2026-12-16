import {
  absent,
  mean,
  measured,
  unique,
  type Metric,
  type Mode,
  type Operation,
} from '@eval/metric';
import {
  evaluateQualityChild,
  validateRating,
  type QualityChild,
  type Ratings,
} from '@eval/quality';

export type MainQualityUseCase = 'PRACTICE_GENERATION' | 'ANSWER_EVALUATION' | 'ONBOARDING';
export type MainQualityEndpoint = 'Q3_ONBOARDING' | 'Q4_GENERATE_EVALUATE';

export interface MainQualityScheduledCase {
  readonly caseId: string;
  readonly useCase: MainQualityUseCase;
  readonly requiredOperations: readonly Operation[];
}

export interface MainQualityObservation extends QualityChild {
  readonly caseId: string;
  readonly repetition: number;
}

export const mainQualityModes = ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const;
export const mainQualityRepetitions = 5;

const q3Components = ['faithfulness', 'answer_correctness', 'target_skill_adherence'] as const;
const requiredOperations: Readonly<Record<MainQualityUseCase, readonly Operation[]>> = {
  PRACTICE_GENERATION: ['generate'],
  ANSWER_EVALUATION: ['evaluate'],
  ONBOARDING: ['normalize', 'recommend'],
};
const outcomes = [
  'DOMAIN_VALID_SUCCESS',
  'EXPECTED_REJECTION',
  'FAILED',
  'TIMEOUT',
  'UNKNOWN',
  'NOT_EXECUTED',
] as const;

export interface MainQualityChildResult {
  readonly operation: Operation;
  readonly observed: boolean;
  readonly outcome: QualityChild['outcome'] | null;
  readonly components: Ratings | null;
  readonly quality: Metric;
  readonly legacyQ4: Metric;
}

export interface MainQualityParentResult {
  readonly caseId: string;
  readonly useCase: MainQualityUseCase;
  readonly mode: Mode;
  readonly repetition: number;
  readonly endpoint: MainQualityEndpoint;
  readonly observedChildren: number;
  readonly children: readonly MainQualityChildResult[];
  readonly quality: Metric;
}

export interface MainQualityCaseMean {
  readonly caseId: string;
  readonly useCase: MainQualityUseCase;
  readonly mode: Mode;
  readonly endpoint: MainQualityEndpoint;
  readonly scheduledRepetitions: 5;
  readonly observedRepetitions: number;
  readonly scoreableRepetitions: number;
  readonly quality: Metric;
}

function aggregate(scores: readonly Metric[], reason: string): Metric {
  scores.forEach(validateRating);

  if (scores.some((score) => score.status === 'NOT_EVALUABLE')) {
    return absent(reason);
  }

  if (scores.some((score) => score.status === 'NOT_APPLICABLE')) {
    return absent(reason, 'NOT_APPLICABLE');
  }

  return measured(
    mean(
      scores.map((score) => {
        if (score.value === null) {
          throw new Error('Required quality value missing');
        }

        return score.value;
      }),
    ),
  );
}

function identity(caseId: string, mode: Mode, repetition: number, operation?: Operation): string {
  return JSON.stringify([caseId, mode, repetition, operation ?? null]);
}

function endpoint(useCase: MainQualityUseCase): MainQualityEndpoint {
  return useCase === 'ONBOARDING' ? 'Q3_ONBOARDING' : 'Q4_GENERATE_EVALUATE';
}

/** Pure scoring adapter; callers supply ratings, never provider or judge execution. */
export function aggregateMainQuality(
  scheduledCases: readonly MainQualityScheduledCase[],
  observations: readonly MainQualityObservation[],
) {
  unique(
    scheduledCases.map((row) => row.caseId),
    'Scheduled quality case',
  );

  const schedule = new Map<string, MainQualityScheduledCase>();

  for (const item of scheduledCases) {
    if (
      typeof item.caseId !== 'string' ||
      !item.caseId.trim() ||
      !Object.hasOwn(requiredOperations, item.useCase)
    ) {
      throw new Error('Invalid scheduled quality case/use case');
    }

    const expected = requiredOperations[item.useCase];

    unique(item.requiredOperations, 'Required quality operation');

    if (
      item.requiredOperations.length !== expected.length ||
      expected.some((operation) => !item.requiredOperations.includes(operation))
    ) {
      throw new Error('Use case/required quality operations mismatch');
    }

    schedule.set(item.caseId, item);
  }

  const children = new Map<string, ReturnType<typeof evaluateQualityChild>>();
  const source = new Map<string, MainQualityObservation>();

  for (const row of observations) {
    const item = schedule.get(row.caseId);

    if (
      !item ||
      !mainQualityModes.some((mode) => mode === row.mode) ||
      !Number.isSafeInteger(row.repetition) ||
      row.repetition < 1 ||
      row.repetition > mainQualityRepetitions ||
      !requiredOperations[item.useCase].includes(row.operation) ||
      !outcomes.some((outcome) => outcome === row.outcome) ||
      !['SUPPLIED_CONTEXT', 'SUPPLIED_CONTEXT_AND_RETRIEVAL'].includes(row.evidenceBasis)
    ) {
      throw new Error('Observation does not match the fixed quality schedule');
    }

    const key = identity(row.caseId, row.mode, row.repetition, row.operation);

    if (source.has(key)) {
      throw new Error('Duplicate quality child identity');
    }

    for (const score of Object.values(row.ratings)) {
      if (!['OK', 'NOT_APPLICABLE', 'NOT_EVALUABLE'].includes(score.status)) {
        throw new Error('Invalid quality metric status');
      }
    }

    children.set(key, evaluateQualityChild(row));
    source.set(key, row);
  }

  const parents: MainQualityParentResult[] = [];
  const caseMeans: Record<MainQualityEndpoint, MainQualityCaseMean[]> = {
    Q3_ONBOARDING: [],
    Q4_GENERATE_EVALUATE: [],
  };

  for (const item of scheduledCases) {
    for (const mode of mainQualityModes) {
      const repetitions: MainQualityParentResult[] = [];

      for (let repetition = 1; repetition <= mainQualityRepetitions; repetition++) {
        const childResults = requiredOperations[item.useCase].map((operation) => {
          const key = identity(item.caseId, mode, repetition, operation);
          const evaluated = children.get(key);
          const observation = source.get(key);

          return {
            operation,
            observed: observation !== undefined,
            outcome: observation?.outcome ?? null,
            components: evaluated?.components ?? null,
            quality: evaluated
              ? item.useCase === 'ONBOARDING'
                ? aggregate(
                    q3Components.map((name) => evaluated.components[name]),
                    'Q3_REQUIRED_COMPONENT_UNAVAILABLE',
                  )
                : evaluated.composite
              : absent(`REQUIRED_CHILD_MISSING:${operation}`),
            legacyQ4: evaluated?.composite ?? absent(`REQUIRED_CHILD_MISSING:${operation}`),
          };
        });
        const parent: MainQualityParentResult = {
          caseId: item.caseId,
          useCase: item.useCase,
          mode,
          repetition,
          endpoint: endpoint(item.useCase),
          observedChildren: childResults.filter((child) => child.observed).length,
          children: childResults,
          quality: aggregate(
            childResults.map((child) => child.quality),
            'REQUIRED_PARENT_CHILD_QUALITY_UNAVAILABLE',
          ),
        };

        repetitions.push(parent);
        parents.push(parent);
      }

      caseMeans[endpoint(item.useCase)].push({
        caseId: item.caseId,
        useCase: item.useCase,
        mode,
        endpoint: endpoint(item.useCase),
        scheduledRepetitions: mainQualityRepetitions,
        observedRepetitions: repetitions.filter((row) => row.observedChildren > 0).length,
        scoreableRepetitions: repetitions.filter((row) => row.quality.status === 'OK').length,
        quality: aggregate(
          repetitions.map((row) => row.quality),
          'ALL_FIVE_REQUIRED_PARENT_REPETITIONS_NOT_SCOREABLE',
        ),
      });
    }
  }

  return {
    inferentialUnit: 'CASE' as const,
    scheduledCases: scheduledCases.length,
    scheduledParents: parents.length,
    scheduledChildren: parents.reduce((sum, parent) => sum + parent.children.length, 0),
    observedChildren: observations.length,
    parents,
    caseMeans,
  };
}
