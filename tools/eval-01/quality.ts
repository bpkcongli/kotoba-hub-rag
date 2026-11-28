import {
  absent,
  mean,
  measured,
  unique,
  type Metric,
  type Mode,
  type Operation,
  type Outcome,
} from '@eval/metric';

export const primaryComponents = [
  'faithfulness',
  'answer_correctness',
  'target_skill_adherence',
  'difficulty_fit',
] as const;

export const qualityComponents = [
  ...primaryComponents,
  'response_relevancy',
  'profile_alignment',
  'syllabus_compliance',
] as const;

export type QualityComponent = (typeof qualityComponents)[number];

export type Ratings = Readonly<Record<QualityComponent, Metric>>;

export interface QualityChild {
  readonly operation: Operation;
  readonly mode: Mode;
  readonly outcome: Outcome;
  readonly evidenceBasis: 'SUPPLIED_CONTEXT' | 'SUPPLIED_CONTEXT_AND_RETRIEVAL';
  readonly ratings: Ratings;
}

export interface QualityParentInput {
  readonly mode: Mode;
  readonly eligible: boolean;
  readonly requiredOperations: readonly Operation[];
  readonly children: readonly QualityChild[];
}

export interface QualityResult {
  readonly components: Ratings;
  readonly composite: Metric;
}

export function validateRating(metric: Metric): void {
  if (metric.status === 'OK') {
    if (
      metric.value === null ||
      !Number.isFinite(metric.value) ||
      metric.value < 0 ||
      metric.value > 1 ||
      metric.reason !== null
    ) {
      throw new Error('Rating OK harus berada pada [0,1] tanpa missing reason');
    }
  } else if (metric.value !== null || !metric.reason?.trim()) {
    throw new Error('Rating missing/N/A memerlukan null dan reason');
  }
}

export function faithfulness(
  supported: number,
  assessable: number,
  evidenceAvailable: boolean,
): Metric {
  if (
    !Number.isSafeInteger(supported) ||
    !Number.isSafeInteger(assessable) ||
    supported < 0 ||
    assessable < supported
  ) {
    throw new Error('Claim counts tidak valid');
  }

  if (assessable === 0) {
    return absent('NO_VERIFIABLE_CLAIMS', 'NOT_EVALUABLE', 0, 0);
  }

  return evidenceAvailable
    ? measured(supported / assessable, supported, assessable)
    : absent('SUPPLIED_EVIDENCE_UNAVAILABLE');
}

export function composite(components: Ratings): Metric {
  const rows = primaryComponents.map((component) => components[component]);
  rows.forEach(validateRating);

  if (rows.some((row) => row.status === 'NOT_EVALUABLE')) {
    return absent('PRIMARY_COMPONENT_MISSING');
  }

  if (rows.some((row) => row.status === 'NOT_APPLICABLE')) {
    return absent('PRIMARY_COMPONENT_NOT_APPLICABLE', 'NOT_APPLICABLE');
  }

  return measured(rows.reduce((sum, row) => sum + (row.value ?? 0), 0) / 4);
}

export function evaluateQualityChild(input: QualityChild): QualityResult {
  qualityComponents.forEach((name) => validateRating(input.ratings[name]));

  if (input.mode === 'LLM_ONLY' && input.evidenceBasis !== 'SUPPLIED_CONTEXT') {
    throw new Error('Faithfulness LLM_ONLY tidak boleh memakai retrieved/evaluator-only evidence');
  }

  const overrideAll = (reason: string, status: 'NOT_APPLICABLE' | 'NOT_EVALUABLE'): Ratings => ({
    faithfulness: absent(reason, status),
    answer_correctness: absent(reason, status),
    target_skill_adherence: absent(reason, status),
    difficulty_fit: absent(reason, status),
    response_relevancy: absent(reason, status),
    profile_alignment: absent(reason, status),
    syllabus_compliance: absent(reason, status),
  });
  const components: Ratings =
    input.outcome === 'EXPECTED_REJECTION'
      ? overrideAll('EXPECTED_REJECTION_NO_DOMAIN_OUTPUT', 'NOT_APPLICABLE')
      : input.outcome !== 'DOMAIN_VALID_SUCCESS'
        ? overrideAll(`DOMAIN_OUTPUT_UNAVAILABLE:${input.outcome}`, 'NOT_EVALUABLE')
        : input.operation === 'normalize'
          ? {
              ...input.ratings,
              difficulty_fit: absent(
                'NORMALIZE_HAS_NO_PEDAGOGICAL_DIFFICULTY_OUTPUT',
                'NOT_APPLICABLE',
              ),
            }
          : { ...input.ratings };

  return { components, composite: composite(components) };
}

export function evaluateQualityParent(input: QualityParentInput): QualityResult {
  unique(input.requiredOperations, 'Required operation');
  unique(
    input.children.map((child) => child.operation),
    'Quality child',
  );

  if (
    !input.requiredOperations.length ||
    input.children.some(
      (child) => child.mode !== input.mode || !input.requiredOperations.includes(child.operation),
    )
  ) {
    throw new Error('Rencana quality parent/child tidak cocok');
  }

  const children = input.requiredOperations.map((operation) => {
    const child = input.children.find((row) => row.operation === operation);

    return child ? evaluateQualityChild(child) : null;
  });
  const aggregate = (name: QualityComponent): Metric => {
    const rows = children.map(
      (child) => child?.components[name] ?? absent('REQUIRED_CHILD_MISSING'),
    );

    if (rows.some((row) => row.status === 'NOT_EVALUABLE')) {
      return absent(`REQUIRED_CHILD_COMPONENT_MISSING:${name}`);
    }

    if (rows.some((row) => row.status === 'NOT_APPLICABLE')) {
      return absent(`REQUIRED_CHILD_COMPONENT_NOT_APPLICABLE:${name}`, 'NOT_APPLICABLE');
    }

    return measured(mean(rows.map((row) => row.value ?? 0)));
  };
  const components: Ratings = {
    faithfulness: aggregate('faithfulness'),
    answer_correctness: aggregate('answer_correctness'),
    target_skill_adherence: aggregate('target_skill_adherence'),
    difficulty_fit: aggregate('difficulty_fit'),
    response_relevancy: aggregate('response_relevancy'),
    profile_alignment: aggregate('profile_alignment'),
    syllabus_compliance: aggregate('syllabus_compliance'),
  };

  return {
    components,
    composite: input.eligible
      ? composite(components)
      : absent('CASE_NOT_PRIMARY_ELIGIBLE', 'NOT_APPLICABLE'),
  };
}

export interface ScheduledCase {
  readonly caseId: string;
  readonly eligible: boolean;
}

export interface QualityObservation {
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: number;
  readonly composite: Metric;
}

export const modePairs = [
  ['ADAPTIVE', 'SINGLE_STAGE'],
  ['ADAPTIVE', 'LLM_ONLY'],
  ['SINGLE_STAGE', 'LLM_ONLY'],
] as const;

export function pairedCaseMetric(
  cases: readonly ScheduledCase[],
  rows: readonly QualityObservation[],
  repetitions = 5,
) {
  unique(
    cases.map((row) => row.caseId),
    'Scheduled case',
  );
  unique(
    rows.map((row) => `${row.caseId}/${row.mode}/${row.repetition}`),
    'Quality observation',
  );

  if (
    !Number.isSafeInteger(repetitions) ||
    repetitions < 1 ||
    rows.some(
      (row) =>
        !cases.some((item) => item.caseId === row.caseId) ||
        !Number.isSafeInteger(row.repetition) ||
        row.repetition < 1 ||
        row.repetition > repetitions,
    )
  ) {
    throw new Error('Jadwal/repetition quality tidak valid');
  }

  rows.forEach((row) => validateRating(row.composite));
  const candidates = cases.filter((row) => row.eligible);
  const caseMean = (caseId: string, mode: Mode): number | null => {
    const observations = rows.filter((row) => row.caseId === caseId && row.mode === mode);

    return observations.length === repetitions &&
      observations.every((row) => row.composite.status === 'OK')
      ? mean(observations.map((row) => row.composite.value ?? 0))
      : null;
  };
  const pairs = modePairs.map(([left, right]) => {
    const included: { caseId: string; left: number; right: number; delta: number }[] = [];
    const excluded: string[] = [];

    for (const item of candidates) {
      const a = caseMean(item.caseId, left);
      const b = caseMean(item.caseId, right);

      if (a === null || b === null) {
        excluded.push(item.caseId);
      } else {
        included.push({ caseId: item.caseId, left: a, right: b, delta: a - b });
      }
    }

    return {
      left,
      right,
      scheduledEligibleCases: candidates.length,
      included,
      excluded,
      conditionalMeanDelta: included.length
        ? measured(mean(included.map((row) => row.delta)))
        : absent('NO_COMPLETE_PAIRS'),
      allEligiblePairsComplete: candidates.length > 0 && excluded.length === 0,
    };
  });

  return {
    pairs,
    hypothesisFamilySize: 3,
    fullFamilyCoverageComplete: pairs.every((pair) => pair.allEligiblePairsComplete),
    inferentialUnit: 'CASE' as const,
  };
}
