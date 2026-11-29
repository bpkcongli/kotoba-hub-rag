import { absent, type Mode, type Operation, type Outcome } from '@eval/metric';
import { evaluateQualityChild, faithfulness, qualityComponents, type Ratings } from '@eval/quality';
import schema from '@eval02/judge-response.schema.json' with { type: 'json' };
import { Ajv } from 'ajv';

export interface JudgeAssessment {
  readonly claims: readonly {
    readonly id: string;
    readonly outputPointer: string;
    readonly verdict: 'SUPPORTED' | 'UNSUPPORTED' | 'UNASSESSABLE';
    readonly suppliedEvidenceIds: readonly string[];
    readonly reason: string;
  }[];
  readonly ratings: Ratings;
  readonly rationale: Readonly<Record<(typeof qualityComponents)[number], string>>;
}

const validate = new Ajv({ strict: true, allErrors: true }).compile<JudgeAssessment>(schema);

export function deriveJudgeRatings(
  raw: unknown,
  context: {
    readonly operation: Operation;
    readonly mode: Mode;
    readonly outcome: Outcome;
    readonly suppliedEvidence: readonly {
      readonly id: string;
      readonly origin: 'DOMAIN_INPUT' | 'SELECTED_CONTEXT';
    }[];
  },
) {
  if (!validate(raw)) {
    throw new Error('Judge response tidak sesuai schema strict');
  }

  if (
    context.mode === 'LLM_ONLY' &&
    context.suppliedEvidence.some((row) => row.origin !== 'DOMAIN_INPUT')
  ) {
    throw new Error('LLM_ONLY hanya dinilai terhadap domain input yang benar-benar diberikan');
  }

  const suppliedEvidenceIds = context.suppliedEvidence.map((row) => row.id);

  if (
    new Set(raw.claims.map((claim) => claim.id)).size !== raw.claims.length ||
    raw.claims.some(
      (claim) =>
        claim.suppliedEvidenceIds.some((id) => !suppliedEvidenceIds.includes(id)) ||
        (claim.verdict === 'SUPPORTED' && claim.suppliedEvidenceIds.length === 0),
    )
  ) {
    throw new Error('Claim ID duplikat atau dukungan berasal dari luar supplied evidence');
  }

  for (const name of qualityComponents) {
    const rating = raw.ratings[name];

    if (
      name !== 'faithfulness' &&
      rating.status === 'OK' &&
      ![0, 0.5, 1].includes(rating.value ?? -1)
    ) {
      throw new Error('Rubric non-faithfulness memakai anchor 0/0.5/1');
    }
  }

  const supported = raw.claims.filter((claim) => claim.verdict === 'SUPPORTED').length;
  const assessable = raw.claims.filter((claim) => claim.verdict !== 'UNASSESSABLE').length;
  const derived = faithfulness(supported, assessable, suppliedEvidenceIds.length > 0);
  const reported = raw.ratings.faithfulness;

  if (reported.status !== derived.status || reported.value !== derived.value) {
    throw new Error('Faithfulness judge tidak cocok dengan claim inventory');
  }

  if (context.operation === 'normalize' && raw.ratings.difficulty_fit.status !== 'NOT_APPLICABLE') {
    throw new Error('Normalize difficulty harus N/A');
  }

  const ratings = { ...raw.ratings, faithfulness: derived };
  const child = evaluateQualityChild({
    ...context,
    evidenceBasis:
      context.mode === 'LLM_ONLY' ? 'SUPPLIED_CONTEXT' : 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
    ratings,
  });

  return {
    ...child,
    claims: raw.claims,
    rationale: raw.rationale,
    humanValidation: 'PENDING',
    // Schema validity and claim counts never establish semantic agreement with a human.
    calibrationApproved: false,
  };
}

export function pendingRatings(): Ratings {
  return Object.fromEntries(
    qualityComponents.map((name) => [name, absent('RATING_NOT_COLLECTED')]),
  ) as Ratings;
}
