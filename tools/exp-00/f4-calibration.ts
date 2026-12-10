import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { hash } from '@eval02/package';
import { Ajv } from 'ajv';
import {
  parseRouterFeatures,
  readRouterPolicy,
  routeInitialEvidence,
  routerConfigurationHash,
  type CandidateRouterFeatures,
  type RouterPolicy,
} from '@/modules/rag/application/pipelines/router';

export const F4_PROTOCOL_PATH = 'research/experiments/exp-01-f4-v1/protocol.json';

// A proposed grid: no label or observed feature distribution chooses these values.
export function f4Candidates(): readonly { id: string; policy: RouterPolicy }[] {
  const baseline = { id: 'baseline-v1', policy: readRouterPolicy() };
  const candidates = [1, 2].flatMap((support) =>
    [null, 0.4, 0.5].map((cosine) => ({
      id: `v2-support-${support}-cosine-${cosine ?? 'disabled'}`,
      policy: readRouterPolicy({
        ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v2',
        ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT: String(support),
        ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: cosine === null ? 'DISABLED' : String(cosine),
      }),
    })),
  );

  return [baseline, ...candidates];
}

export const f4GridHash = (): string => hash(JSON.stringify(f4Candidates()));

export interface F4DesignReview {
  readonly version: 'exp01-f4-design-review-v1';
  readonly protocolSha256: string;
  readonly gridSha256: string;
  readonly planSha256: string;
  readonly reviewedBy: string;
  readonly reviewedAt: string;
  readonly decision: 'APPROVED_FOR_PILOT_CALIBRATION';
}

const digest = { type: 'string', pattern: '^[a-f0-9]{64}$' };
const validReview = new Ajv({ strict: true }).compile<F4DesignReview>({
  type: 'object',
  additionalProperties: false,
  required: [
    'version',
    'protocolSha256',
    'gridSha256',
    'planSha256',
    'reviewedBy',
    'reviewedAt',
    'decision',
  ],
  properties: {
    version: { const: 'exp01-f4-design-review-v1' },
    protocolSha256: digest,
    gridSha256: digest,
    planSha256: digest,
    reviewedBy: { type: 'string', minLength: 1, maxLength: 200, pattern: '\\S' },
    reviewedAt: { type: 'string', minLength: 20 },
    decision: { const: 'APPROVED_FOR_PILOT_CALIBRATION' },
  },
});

export function parseF4DesignReview(
  raw: unknown,
  binding: { protocolSha256: string; planSha256: string },
): F4DesignReview {
  if (
    !validReview(raw) ||
    !Number.isFinite(Date.parse(raw.reviewedAt)) ||
    raw.protocolSha256 !== binding.protocolSha256 ||
    raw.planSha256 !== binding.planSha256 ||
    raw.gridSha256 !== f4GridHash()
  ) {
    throw new Error('Review peneliti F4 belum tersedia atau binding rancangan/plan/grid berbeda');
  }

  return Object.freeze(structuredClone(raw));
}

export interface F4ReplayRow {
  readonly unitId: string;
  readonly expected: RouteObservation['expected'];
  readonly features: CandidateRouterFeatures | null;
}

export function replayF4Candidates(rows: readonly F4ReplayRow[]) {
  const candidates = f4Candidates().map(({ id, policy }) => {
    const observations: RouteObservation[] = rows.map((row) => {
      const input = row.features === null ? null : parseRouterFeatures(row.features);

      if (input !== null && input.version !== 'exp01-f4-features-v2') {
        throw new Error('F4 memerlukan fitur v2 aktual, bukan fitur historis yang direkayasa');
      }

      const features =
        input === null || policy.version === 'exp01-f4-router-v2'
          ? input
          : {
              version: 'adp-01-features-v1' as const,
              uniqueCandidateCount: input.uniqueCandidateCount,
              selectedChunkCount: input.selectedChunkCount,
              targetSkillCount: input.targetSkillCount,
              coveredSkillCount: input.coveredSkillCount,
              skillCoverage: input.skillCoverage,
              scoreType: input.scoreType,
              topScore: input.topScore,
              topGap: input.topGap,
            };
      const initial =
        features === null ? null : routeInitialEvidence(policy, features).initialDecision;

      return {
        unitId: row.unitId,
        expected: row.expected,
        initial,
        finalPath: null,
        escalatedForInsufficientEvidence: null,
        finalEvidenceAdequate: null,
        domainValid: false,
      };
    });

    const summary = evaluateRouting('ADAPTIVE', observations);
    const confusionMatrix = Object.fromEntries(
      (['FAST', 'DEEP'] as const).map((expected) => [
        expected,
        Object.fromEntries(
          (['FAST', 'DEEP', 'MISSING'] as const).map((predicted) => [
            predicted,
            observations.filter(
              (row) => row.expected === expected && (row.initial ?? 'MISSING') === predicted,
            ).length,
          ]),
        ),
      ]),
    );

    return {
      id,
      policy,
      configurationHash: routerConfigurationHash(policy),
      observations,
      summary,
      confusionMatrix,
    };
  });

  const complexity = (policy: RouterPolicy): number =>
    policy.version === 'adp-01-router-v1'
      ? 0
      : Number(policy.minTargetSelectedSupport > 1) +
        Number(policy.minWeakestTargetCosine !== null) +
        1;
  const ranked = candidates
    .filter((row) => row.summary.macroF1.value !== null)
    .sort(
      (a, b) =>
        (b.summary.macroF1.value ?? -1) - (a.summary.macroF1.value ?? -1) ||
        complexity(a.policy) - complexity(b.policy) ||
        a.id.localeCompare(b.id, 'en'),
    );

  return {
    version: 'exp01-f4-routing-replay-v1',
    unit: 'OPERATION_DIAGNOSTIC_NOT_INDEPENDENT_ONBOARDING_CASES',
    gridSha256: f4GridHash(),
    candidates,
    proposedCandidateId: ranked[0]?.id ?? null,
    selectedPolicy: ranked[0]?.policy ?? null,
    status: 'UNCALIBRATED_REQUIRES_ACTUAL_BRANCH_VALIDATION',
    counterfactualOutcomeLatencyUsageCost: null,
  };
}
