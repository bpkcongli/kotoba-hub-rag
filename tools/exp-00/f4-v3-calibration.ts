import { readFileSync } from 'node:fs';
import { ratio } from '@eval/metric';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { hash } from '@eval02/package';
import { Ajv } from 'ajv';
import {
  parseRouterFeatures,
  parseRouterPolicy,
  readRouterPolicy,
  routeInitialEvidence,
  routerConfigurationHash,
  type ReasoningRouterFeatures,
  type RouterPolicy,
} from '@/modules/rag/application/pipelines/router';

export const F4_V3_DIRECTORY = 'research/experiments/exp-01-f4-v2';
export const F4_V3_PROTOCOL_PATH = `${F4_V3_DIRECTORY}/protocol.json`;
export const F4_V3_GRID_PATH = `${F4_V3_DIRECTORY}/grid.json`;

export function f4V3Candidates(): readonly { id: string; policy: RouterPolicy }[] {
  const baseline = readRouterPolicy();
  const evidence = {
    ...baseline,
    version: 'exp01-f4-router-v2',
    minTargetSelectedSupport: 2,
    minWeakestTargetCosine: null,
  };
  const candidates = [1, 2].flatMap((support) =>
    [null, 1, 2].map((signals) => ({
      id: `v3-support-${support}-signals-${signals ?? 'disabled'}`,
      policy: parseRouterPolicy({
        ...evidence,
        version: 'exp01-f4-router-v3',
        minTargetSelectedSupport: support,
        minInputSignalCount: signals,
      }),
    })),
  );

  return [
    { id: 'baseline-v1', policy: baseline },
    { id: 'baseline-v2-support-2-cosine-disabled', policy: parseRouterPolicy(evidence) },
    ...candidates,
  ];
}

export function f4V3GridHash(): string {
  const bytes = readFileSync(F4_V3_GRID_PATH, 'utf8');
  const grid: unknown = JSON.parse(bytes);

  if (
    JSON.stringify(grid) !==
    JSON.stringify({ version: 'exp01-f4-grid-v2', candidates: f4V3Candidates() })
  ) {
    throw new Error('Grid F4 v3 berbeda dari kandidat yang diimplementasikan');
  }

  return hash(bytes);
}

export interface F4V3Binding {
  readonly protocolSha256: string;
  readonly gridSha256: string;
  readonly sourceSha256: string;
}

export function f4V3Binding(): F4V3Binding {
  const sources = [
    'src/modules/rag/application/pipelines/router.ts',
    'src/modules/rag/application/pipelines/router-input.ts',
    'src/modules/rag/application/pipelines/adaptive-initial.ts',
    'src/modules/observability/application/event-contracts/routing-v1.ts',
    'src/modules/observability/application/routing-event.ts',
    'src/modules/observability/application/events.ts',
    'tools/exp-00/f4-v3-calibration.ts',
    'tools/exp-00/f4-v3-local.ts',
    'tools/exp-00/f4-v3-analyze.ts',
    'tools/exp-00/f4-v3-live-metrics.ts',
    'tools/eval-01/routing.ts',
    'tools/eval-01/metric.ts',
  ].map((path) => ({ path, sha256: hash(readFileSync(path, 'utf8')) }));

  return {
    protocolSha256: hash(readFileSync(F4_V3_PROTOCOL_PATH, 'utf8')),
    gridSha256: f4V3GridHash(),
    sourceSha256: hash(JSON.stringify(sources)),
  };
}

export interface F4V3DesignReview extends F4V3Binding {
  readonly version: 'exp01-f4-design-review-v2';
  readonly reviewedBy: string;
  readonly reviewedAt: string;
  readonly decision: 'APPROVED_FOR_OFFLINE_PILOT_REPLAY';
}

const digest = { type: 'string', pattern: '^[a-f0-9]{64}$' };
const ajv = new Ajv({ strict: true });
const validReview = ajv.compile<F4V3DesignReview>({
  type: 'object',
  additionalProperties: false,
  required: [
    'version',
    'protocolSha256',
    'gridSha256',
    'sourceSha256',
    'reviewedBy',
    'reviewedAt',
    'decision',
  ],
  properties: {
    version: { const: 'exp01-f4-design-review-v2' },
    protocolSha256: digest,
    gridSha256: digest,
    sourceSha256: digest,
    reviewedBy: { type: 'string', minLength: 1, maxLength: 200, pattern: '\\S' },
    reviewedAt: {
      type: 'string',
      pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$',
    },
    decision: { const: 'APPROVED_FOR_OFFLINE_PILOT_REPLAY' },
  },
});

export function parseF4V3DesignReview(raw: unknown, binding: F4V3Binding): F4V3DesignReview {
  if (!validReview(raw)) {
    throw new Error('Review peneliti F4 v3 belum tersedia atau tidak valid');
  }

  const at = Date.parse(raw.reviewedAt);

  if (
    !Number.isFinite(at) ||
    new Date(at).toISOString() !== raw.reviewedAt ||
    at > Date.now() ||
    raw.protocolSha256 !== binding.protocolSha256 ||
    raw.gridSha256 !== binding.gridSha256 ||
    raw.sourceSha256 !== binding.sourceSha256
  ) {
    throw new Error('Review F4 v3 berbeda dari protocol/grid/source atau timestamp tidak valid');
  }

  return Object.freeze(structuredClone(raw));
}

export interface F4V3ReplayRow {
  readonly unitId: string;
  readonly expected: RouteObservation['expected'];
  readonly features: ReasoningRouterFeatures | null;
}

const validRows = ajv.compile<F4V3ReplayRow[]>({
  type: 'array',
  items: {
    type: 'object',
    additionalProperties: false,
    required: ['unitId', 'expected', 'features'],
    properties: {
      unitId: { type: 'string', minLength: 1, pattern: '\\S' },
      expected: { enum: ['FAST', 'DEEP', 'NONE'] },
      features: { type: ['object', 'null'] },
    },
  },
});

function featuresForPolicy(input: ReasoningRouterFeatures, policy: RouterPolicy) {
  if (policy.version === 'exp01-f4-router-v3') {
    return input;
  }

  const base = {
    uniqueCandidateCount: input.uniqueCandidateCount,
    selectedChunkCount: input.selectedChunkCount,
    targetSkillCount: input.targetSkillCount,
    coveredSkillCount: input.coveredSkillCount,
    skillCoverage: input.skillCoverage,
    scoreType: input.scoreType,
    topScore: input.topScore,
    topGap: input.topGap,
  };

  return policy.version === 'adp-01-router-v1'
    ? { version: 'adp-01-features-v1' as const, ...base }
    : {
        version: 'exp01-f4-features-v2' as const,
        ...base,
        minTargetSelectedSupport: input.minTargetSelectedSupport,
        weakestTargetBestSelectedCosine: input.weakestTargetBestSelectedCosine,
      };
}

function policyComplexity(policy: RouterPolicy): number {
  if (policy.version === 'adp-01-router-v1') {
    return 0;
  }

  return (
    1 +
    Number(policy.minTargetSelectedSupport > 1) +
    Number(policy.minWeakestTargetCosine !== null) +
    Number(policy.version === 'exp01-f4-router-v3' && policy.minInputSignalCount !== null)
  );
}

// Only reviewer-bound replay is exposed. This function neither schedules nor calls a provider.
export function replayF4V3Candidates(rawRows: unknown, rawReview: unknown) {
  const binding = f4V3Binding();
  const review = parseF4V3DesignReview(rawReview, binding);

  if (!validRows(rawRows)) {
    throw new Error('Rows F4 v3 tidak valid');
  }

  const rows = rawRows.map((row) => {
    const features = row.features === null ? null : parseRouterFeatures(row.features);

    if (features !== null && features.version !== 'exp01-f4-features-v3') {
      throw new Error('Replay v3 memerlukan fitur v3 aktual; fitur historis tidak direkayasa');
    }

    return { ...row, features };
  });
  const candidates = f4V3Candidates().map(({ id, policy }) => {
    const observations: RouteObservation[] = rows.map((row) => ({
      unitId: row.unitId,
      expected: row.expected,
      initial:
        row.features === null
          ? null
          : routeInitialEvidence(policy, featuresForPolicy(row.features, policy)).initialDecision,
      finalPath: null,
      escalatedForInsufficientEvidence: null,
      finalEvidenceAdequate: null,
      domainValid: false,
    }));
    const summary = evaluateRouting('ADAPTIVE', observations);
    const confusionMatrix = Object.fromEntries(
      (['FAST', 'DEEP'] as const).map((expected) => [
        expected,
        Object.fromEntries(
          (['FAST', 'DEEP', 'MISSING'] as const).map((initial) => [
            initial,
            observations.filter(
              (row) => row.expected === expected && (row.initial ?? 'MISSING') === initial,
            ).length,
          ]),
        ),
      ]),
    );
    const fastFalseEscalation = ratio(
      observations.filter((row) => row.expected === 'FAST' && row.initial === 'DEEP').length,
      summary.classes?.FAST.support ?? 0,
    );

    return {
      id,
      policy,
      configurationHash: routerConfigurationHash(policy),
      observations,
      summary,
      confusionMatrix,
      deepRecall: summary.classes?.DEEP.recall ?? ratio(0, 0),
      fastFalseEscalation,
      complexity: policyComplexity(policy),
    };
  });
  const ranked = candidates
    .filter((row) => row.summary.macroF1.value !== null)
    .sort(
      (a, b) =>
        (b.summary.macroF1.value ?? -1) - (a.summary.macroF1.value ?? -1) ||
        (a.fastFalseEscalation.value ?? Infinity) - (b.fastFalseEscalation.value ?? Infinity) ||
        a.complexity - b.complexity ||
        a.id.localeCompare(b.id, 'en'),
    );

  return {
    version: 'exp01-f4-routing-replay-v2',
    unit: 'OPERATION_DIAGNOSTIC_NOT_INDEPENDENT_ONBOARDING_CASES',
    binding,
    review,
    candidates,
    proposedCandidateId: ranked[0]?.id ?? null,
    selectedPolicy: ranked[0]?.policy ?? null,
    status: 'UNCALIBRATED_REQUIRES_ACTUAL_BRANCH_VALIDATION',
    counterfactualOutcomeLatencyUsageCost: null,
    paidCallsAuthorized: false,
  };
}
