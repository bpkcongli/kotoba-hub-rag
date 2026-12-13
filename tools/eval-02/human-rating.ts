import { isDeepStrictEqual } from 'node:util';
import type { Operation } from '@eval/metric';
import { evaluateQualityChild, type Ratings } from '@eval/quality';
import type { JudgeAssessment } from '@eval02/assessment';
import { hexSchema, validateCodexResponse } from '@eval02/judge';
import assessmentSchema from '@eval02/judge-response.schema.json' with { type: 'json' };
import type { loadJudgeBundle } from '@eval02/judge-run';
import { packetSchema, strictObject, type ReviewPacket } from '@eval02/packets';
import { Ajv } from 'ajv';

interface HumanChild extends JudgeAssessment {
  readonly operation: Operation;
  readonly packetStatus: 'READY_FOR_RATING' | 'OUTPUT_UNAVAILABLE';
  readonly packet: ReviewPacket | null;
  readonly notes: string;
}

export interface HumanSheet {
  readonly schemaVersion: 'eval-02-human-review-v1';
  readonly provenance: 'OBSERVED_OUTPUTS' | 'SYNTHETIC_TEST';
  readonly humanRaterId: string | null;
  readonly frozenAt: string | null;
  readonly reviews: readonly {
    readonly reviewId: string;
    readonly children: readonly HumanChild[];
  }[];
}

type Bundle = Awaited<ReturnType<typeof loadJudgeBundle>>;

const nullableText = { type: ['string', 'null'] };
const schema = strictObject({
  schemaVersion: { const: 'eval-02-human-review-v1' },
  provenance: { enum: ['OBSERVED_OUTPUTS', 'SYNTHETIC_TEST'] },
  humanRaterId: nullableText,
  frozenAt: nullableText,
  reviews: {
    type: 'array',
    minItems: 72,
    maxItems: 72,
    items: strictObject({
      reviewId: hexSchema,
      children: {
        type: 'array',
        minItems: 1,
        maxItems: 2,
        items: strictObject({
          operation: { enum: ['generate', 'evaluate', 'normalize', 'recommend'] },
          packetStatus: { enum: ['READY_FOR_RATING', 'OUTPUT_UNAVAILABLE'] },
          packet: { anyOf: [packetSchema, { type: 'null' }] },
          ratings: assessmentSchema.properties.ratings,
          claims: assessmentSchema.properties.claims,
          // Empty rationale is allowed only for unavailable outputs; successful
          // assessments are subsequently checked by the shared strict validator.
          rationale: strictObject(
            Object.fromEntries(
              Object.keys(assessmentSchema.properties.rationale.properties).map((name) => [
                name,
                { type: 'string' },
              ]),
            ),
          ),
          notes: { type: 'string' },
        }),
      },
    }),
  },
});
const validate = new Ajv({ strict: true, allErrors: true }).compile<HumanSheet>(schema);

export function parseHumanSheet(raw: unknown): HumanSheet {
  if (!validate(raw)) {
    throw new Error('Lembar manusia tidak sesuai schema strict');
  }

  return raw;
}

export function validateHumanRatings(
  raw: unknown,
  baseline: unknown,
  bundle: Pick<Bundle, 'summary' | 'identity' | 'requests'>,
  requireFrozen = true,
) {
  const sheet = parseHumanSheet(raw);
  const template = parseHumanSheet(baseline);

  if (
    sheet.provenance !== template.provenance ||
    sheet.provenance !== bundle.summary.provenance ||
    (requireFrozen &&
      (!sheet.humanRaterId?.trim() ||
        !sheet.frozenAt ||
        !Number.isFinite(Date.parse(sheet.frozenAt)))) ||
    !isDeepStrictEqual(
      sheet.reviews.map((review) => [
        review.reviewId,
        review.children.map((child) => [child.operation, child.packetStatus, child.packet]),
      ]),
      template.reviews.map((review) => [
        review.reviewId,
        review.children.map((child) => [child.operation, child.packetStatus, child.packet]),
      ]),
    ) ||
    new Set(sheet.reviews.map((review) => review.reviewId)).size !== 72
  ) {
    throw new Error('Metadata frozen, provenance, urutan atau isi paket manusia berubah');
  }

  const children = sheet.reviews.flatMap((review) =>
    review.children.map((child) => ({ reviewId: review.reviewId, ...child })),
  );
  const keys = children.map((child) => `${child.reviewId}-${child.operation}`);

  if (keys.length !== 96 || new Set(keys).size !== 96 || bundle.identity.length !== 96) {
    throw new Error('Lembar manusia harus mempertahankan seluruh 96 slot tanpa duplikat');
  }

  const results = bundle.identity.map((identity) => {
    const child = children.find(
      (child) => child.reviewId === identity.reviewId && child.operation === identity.operation,
    );
    const original = template.reviews
      .find((review) => review.reviewId === identity.reviewId)
      ?.children.find((child) => child.operation === identity.operation);

    if (!child || !original) {
      throw new Error('Slot manusia hilang dari mapping terikat');
    }

    if (identity.outcome !== 'DOMAIN_VALID_SUCCESS') {
      if (
        child.packetStatus !== 'OUTPUT_UNAVAILABLE' ||
        child.packet !== null ||
        !isDeepStrictEqual(child.ratings, original.ratings) ||
        !isDeepStrictEqual(child.claims, original.claims) ||
        !isDeepStrictEqual(child.rationale, original.rationale)
      ) {
        throw new Error('Output unavailable harus tetap tanpa rating semantik');
      }

      const quality = evaluateQualityChild({
        ...identity,
        evidenceBasis:
          identity.mode === 'LLM_ONLY' ? 'SUPPLIED_CONTEXT' : 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
        ratings: child.ratings,
      });

      return { ...identity, ratings: quality.components, assessment: null, notes: child.notes };
    }

    const request = bundle.requests.find(
      (request) => request.taskId === `${identity.reviewId}-${identity.operation}`,
    );

    if (!request || child.packetStatus !== 'READY_FOR_RATING') {
      throw new Error('Rating manusia tidak mempunyai request/output aktual');
    }

    const assessment: JudgeAssessment = {
      claims: child.claims,
      ratings: child.ratings,
      rationale: child.rationale,
    };
    const quality = validateCodexResponse(
      { taskId: request.taskId, requestSha256: request.requestSha256, assessment },
      request,
      identity,
    );
    const supported = child.claims.filter((claim) => claim.verdict === 'SUPPORTED').length;
    const assessable = child.claims.filter((claim) => claim.verdict !== 'UNASSESSABLE').length;

    if (
      child.ratings.faithfulness.numerator !== supported ||
      child.ratings.faithfulness.denominator !== assessable
    ) {
      throw new Error('Numerator/denominator manusia tidak cocok dengan inventaris klaim');
    }

    return { ...identity, ratings: quality.components, assessment, notes: child.notes };
  });

  return {
    sheet,
    results,
    observedAssessments: results.filter((result) => result.assessment !== null).length,
    scheduledSlots: results.length,
    structuralValidationOnly: true,
    finalCalibrationApproved: false,
  };
}

export type HumanRatings = ReturnType<typeof validateHumanRatings>;
export type ValidatedHumanRating = HumanRatings['results'][number];

export function ratingCount(ratings: readonly { readonly ratings: Ratings }[]) {
  return ratings.reduce(
    (sum, row) =>
      sum + Object.values(row.ratings).filter((metric) => metric.status === 'OK').length,
    0,
  );
}
