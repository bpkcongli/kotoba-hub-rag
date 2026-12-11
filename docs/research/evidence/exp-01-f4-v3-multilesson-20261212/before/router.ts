import { createHash } from 'node:crypto';
import { Ajv } from 'ajv';
import { QUERY_POLICY_VERSION } from '@/modules/rag/application/pipelines/retrieval-plan';
import type { RouterInputSignals } from '@/modules/rag/application/pipelines/router-input';
import type { BuiltContext } from '@/modules/rag/domain/models/context';
import type { RetrievedEvidence, ScoreType } from '@/modules/rag/domain/models/retrieval';
import { ConfigError } from '@/shared/errors/config-error';
import { GenerationError } from '@/shared/errors/generation-error';

export interface LegacyRouterPolicy {
  readonly version: 'adp-01-router-v1';

  readonly calibrationStatus: 'PROVISIONAL';

  readonly minUniqueCandidates: number;

  readonly minSelectedChunks: number;

  readonly minSkillCoverage: number;
}

export interface LegacyRouterFeatures {
  readonly version: 'adp-01-features-v1';

  readonly uniqueCandidateCount: number;

  readonly selectedChunkCount: number;

  readonly targetSkillCount: number;

  readonly coveredSkillCount: number;

  readonly skillCoverage: number;

  readonly scoreType: ScoreType | null;

  readonly topScore: number | null;

  readonly topGap: number | null;
}

export interface CandidateRouterPolicy extends Omit<LegacyRouterPolicy, 'version'> {
  readonly version: 'exp01-f4-router-v2';

  readonly minTargetSelectedSupport: number;

  readonly minWeakestTargetCosine: number | null;
}

export interface CandidateRouterFeatures extends Omit<LegacyRouterFeatures, 'version'> {
  readonly version: 'exp01-f4-features-v2';

  readonly minTargetSelectedSupport: number;

  readonly weakestTargetBestSelectedCosine: number | null;
}

export interface ReasoningRouterPolicy extends Omit<CandidateRouterPolicy, 'version'> {
  readonly version: 'exp01-f4-router-v3';

  readonly minInputSignalCount: number | null;
}

export interface ReasoningRouterFeatures extends Omit<CandidateRouterFeatures, 'version'> {
  readonly version: 'exp01-f4-features-v3';

  readonly operation: 'generate' | 'evaluate' | 'normalize' | 'recommend';

  readonly multiSkillSynthesis: boolean;

  readonly conflictingLearnerSignals: boolean;

  readonly ambiguousNote: boolean;

  readonly compositionalAnswer: boolean;
}

export type RouterPolicy = LegacyRouterPolicy | CandidateRouterPolicy | ReasoningRouterPolicy;

export type RouterFeatures =
  LegacyRouterFeatures | CandidateRouterFeatures | ReasoningRouterFeatures;

export type RouteReason =
  | 'EMPTY_RETRIEVAL'
  | 'EMPTY_CONTEXT'
  | 'TOO_FEW_UNIQUE_CANDIDATES'
  | 'TOO_FEW_SELECTED_CHUNKS'
  | 'LOW_SKILL_COVERAGE'
  | 'LOW_TARGET_SELECTED_SUPPORT'
  | 'MISSING_TARGET_COSINE'
  | 'LOW_WEAKEST_TARGET_COSINE'
  | 'INPUT_MULTI_SKILL_SYNTHESIS'
  | 'INPUT_CONFLICTING_LEARNER_SIGNALS'
  | 'INPUT_AMBIGUOUS_NOTE'
  | 'INPUT_COMPOSITIONAL_ANSWER'
  | 'INITIAL_EVIDENCE_SUFFICIENT';

export interface RoutingDecision {
  readonly kind: 'routing_decided';

  readonly policy: RouterPolicy;

  readonly configurationHash: string;

  readonly retrievalConfigurationHash: string;

  readonly contextConfigurationHash: string;

  readonly queryPolicyVersion: typeof QUERY_POLICY_VERSION;

  readonly features: RouterFeatures;

  readonly initialDecision: 'FAST' | 'DEEP';
  // A decision is not an executed path. ADP-02/03 own path completion and terminal outcome.

  readonly finalPath: null;

  readonly stageCount: 1;

  readonly reasons: readonly RouteReason[];
}

const count = { type: 'integer', minimum: 0, maximum: 64 };
const object = (properties: Record<string, unknown>) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

const legacyRouterPolicySchema = object({
  version: { const: 'adp-01-router-v1' },
  calibrationStatus: { const: 'PROVISIONAL' },
  minUniqueCandidates: { ...count, minimum: 1 },
  minSelectedChunks: { ...count, minimum: 1 },
  minSkillCoverage: { type: 'number', exclusiveMinimum: 0, maximum: 1 },
});

const legacyRouterFeaturesSchema = object({
  version: { const: 'adp-01-features-v1' },
  uniqueCandidateCount: count,
  selectedChunkCount: count,
  targetSkillCount: { ...count, minimum: 1 },
  coveredSkillCount: count,
  skillCoverage: { type: 'number', minimum: 0, maximum: 1 },
  scoreType: { enum: ['cosine', 'sparse_dot', 'rrf_k60_zero_based', null] },
  topScore: { type: ['number', 'null'] },
  topGap: { anyOf: [{ type: 'number', minimum: 0 }, { type: 'null' }] },
});

const candidatePolicyProperties = {
  ...legacyRouterPolicySchema.properties,
  version: { const: 'exp01-f4-router-v2' },
  minTargetSelectedSupport: { ...count, minimum: 1 },
  minWeakestTargetCosine: {
    anyOf: [{ type: 'number', minimum: -1, maximum: 1 }, { type: 'null' }],
  },
};

const candidateFeatureProperties = {
  ...legacyRouterFeaturesSchema.properties,
  version: { const: 'exp01-f4-features-v2' },
  minTargetSelectedSupport: count,
  weakestTargetBestSelectedCosine: { type: ['number', 'null'] },
};

export const routerPolicySchema = {
  anyOf: [
    legacyRouterPolicySchema,
    object(candidatePolicyProperties),
    object({
      ...candidatePolicyProperties,
      version: { const: 'exp01-f4-router-v3' },
      minInputSignalCount: {
        anyOf: [{ type: 'integer', minimum: 1, maximum: 2 }, { type: 'null' }],
      },
    }),
  ],
};

export const routerFeaturesSchema = {
  anyOf: [
    legacyRouterFeaturesSchema,
    object(candidateFeatureProperties),
    object({
      ...candidateFeatureProperties,
      version: { const: 'exp01-f4-features-v3' },
      operation: { enum: ['generate', 'evaluate', 'normalize', 'recommend'] },
      multiSkillSynthesis: { type: 'boolean' },
      conflictingLearnerSignals: { type: 'boolean' },
      ambiguousNote: { type: 'boolean' },
      compositionalAnswer: { type: 'boolean' },
    }),
  ],
};

const ajv = new Ajv({ strict: true, coerceTypes: false, useDefaults: false });
const validPolicy = ajv.compile<RouterPolicy>(routerPolicySchema);
const validFeatures = ajv.compile<RouterFeatures>(routerFeaturesSchema);

export function parseRouterPolicy(value: unknown): RouterPolicy {
  if (!validPolicy(value)) {
    throw new ConfigError(['ADAPTIVE_ROUTER_POLICY']);
  }

  return Object.freeze(structuredClone(value));
}

export function readRouterPolicy(env: Readonly<Record<string, unknown>> = {}): RouterPolicy {
  const numeric = (key: string, fallback: string): number => {
    const raw = env[key] ?? fallback;

    if (typeof raw !== 'string' || !/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(raw)) {
      throw new ConfigError([key]);
    }

    return Number(raw);
  };

  const version = env.ADAPTIVE_ROUTER_POLICY_VERSION ?? 'adp-01-router-v1';

  if (
    typeof version !== 'string' ||
    !['adp-01-router-v1', 'exp01-f4-router-v2', 'exp01-f4-router-v3'].includes(version)
  ) {
    throw new ConfigError(['ADAPTIVE_ROUTER_POLICY_VERSION']);
  }

  const rawCosine = env.ADAPTIVE_MIN_WEAKEST_TARGET_COSINE ?? 'DISABLED';

  if (
    version !== 'adp-01-router-v1' &&
    (typeof rawCosine !== 'string' ||
      (rawCosine !== 'DISABLED' && !/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(rawCosine)))
  ) {
    throw new ConfigError(['ADAPTIVE_MIN_WEAKEST_TARGET_COSINE']);
  }

  return parseRouterPolicy({
    version,
    calibrationStatus: 'PROVISIONAL',
    minUniqueCandidates: numeric('ADAPTIVE_MIN_UNIQUE_CANDIDATES', '1'),
    minSelectedChunks: numeric('ADAPTIVE_MIN_SELECTED_CHUNKS', '1'),
    minSkillCoverage: numeric('ADAPTIVE_MIN_SKILL_COVERAGE', '1'),
    ...(version !== 'adp-01-router-v1'
      ? {
          minTargetSelectedSupport: numeric('ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT', '1'),
          minWeakestTargetCosine: rawCosine === 'DISABLED' ? null : Number(rawCosine),
          ...(version === 'exp01-f4-router-v3'
            ? {
                minInputSignalCount:
                  env.ADAPTIVE_MIN_INPUT_SIGNAL_COUNT === 'DISABLED'
                    ? null
                    : numeric('ADAPTIVE_MIN_INPUT_SIGNAL_COUNT', '1'),
              }
            : {}),
        }
      : {}),
  });
}

export function parseRouterFeatures(value: unknown): RouterFeatures {
  if (
    !validFeatures(value) ||
    value.selectedChunkCount > value.uniqueCandidateCount ||
    value.coveredSkillCount > value.targetSkillCount ||
    value.skillCoverage !== value.coveredSkillCount / value.targetSkillCount ||
    (value.selectedChunkCount === 0 && value.coveredSkillCount !== 0) ||
    (value.uniqueCandidateCount === 0
      ? value.scoreType !== null || value.topScore !== null || value.topGap !== null
      : value.scoreType === null || value.topScore === null) ||
    (value.uniqueCandidateCount < 2 ? value.topGap !== null : value.topGap === null) ||
    (value.version !== 'adp-01-features-v1' &&
      (value.minTargetSelectedSupport > value.selectedChunkCount ||
        (value.minTargetSelectedSupport === 0) !==
          (value.weakestTargetBestSelectedCosine === null) ||
        (value.minTargetSelectedSupport > 0 && value.skillCoverage !== 1) ||
        (value.scoreType !== null && value.scoreType !== 'cosine') ||
        (value.weakestTargetBestSelectedCosine !== null &&
          (value.topScore === null || value.weakestTargetBestSelectedCosine > value.topScore)))) ||
    (value.version === 'exp01-f4-features-v3' &&
      ((value.ambiguousNote && value.operation !== 'normalize') ||
        (value.compositionalAnswer && value.operation !== 'evaluate') ||
        (value.multiSkillSynthesis &&
          (!['generate', 'recommend'].includes(value.operation) || value.targetSkillCount < 2))))
  ) {
    throw new GenerationError('INVALID_INPUT');
  }

  return Object.freeze(structuredClone(value));
}

export function extractRouterFeatures(
  targetSkillCodes: readonly string[],
  candidates: readonly RetrievedEvidence[],
  built: BuiltContext,
): LegacyRouterFeatures {
  const targets = new Set(targetSkillCodes);
  const covered = new Set(built.trace.coverage.coveredSkillCodes);
  const unique = [...new Map(candidates.map((row) => [row.chunkId, row])).values()].sort(
    (left, right) => left.rank - right.rank,
  );
  const selected = new Set(built.evidence.map((row) => row.chunkId));
  const top = unique[0];
  const second = unique[1];
  const selectedCoverage = new Set(
    unique
      .filter((row) => selected.has(row.chunkId))
      .flatMap((row) => row.skillCodes.filter((code) => targets.has(code))),
  );

  if (
    targets.size !== targetSkillCodes.length ||
    targets.size !== built.trace.coverage.targetSkillCodes.length ||
    built.trace.coverage.targetSkillCodes.some((code) => !targets.has(code)) ||
    [...covered].some((code) => !targets.has(code)) ||
    selectedCoverage.size !== covered.size ||
    [...selectedCoverage].some((code) => !covered.has(code)) ||
    built.trace.status !== built.status ||
    built.status === 'INPUT_BUDGET_EXCEEDED' ||
    (built.status === 'READY') !== selected.size > 0 ||
    unique.some((row) => row.scoreType !== top?.scoreType || !Number.isFinite(row.score)) ||
    (second !== undefined && top !== undefined && top.score < second.score) ||
    built.evidence.some((row) => !unique.some((candidate) => candidate.chunkId === row.chunkId))
  ) {
    throw new GenerationError('INVALID_INPUT');
  }

  // No query text, learner profile, domain answer or evaluation field enters this boundary.
  const features = parseRouterFeatures({
    version: 'adp-01-features-v1',
    uniqueCandidateCount: unique.length,
    selectedChunkCount: selected.size,
    targetSkillCount: targets.size,
    coveredSkillCount: covered.size,
    skillCoverage: covered.size / targets.size,
    scoreType: top?.scoreType ?? null,
    topScore: top?.score ?? null,
    topGap: top && second ? top.score - second.score : null,
  });

  if (features.version !== 'adp-01-features-v1') {
    throw new GenerationError('INVALID_INPUT');
  }

  return features;
}

// Candidate features use only selected syllabus evidence; rubric guidance cannot add support.
export function extractCandidateRouterFeatures(
  targetSkillCodes: readonly string[],
  candidates: readonly RetrievedEvidence[],
  built: BuiltContext,
): CandidateRouterFeatures {
  const base = extractRouterFeatures(targetSkillCodes, candidates, built);

  if (base.scoreType !== null && base.scoreType !== 'cosine') {
    throw new GenerationError('INVALID_INPUT');
  }

  const selected = new Set(built.evidence.map((row) => row.chunkId));
  const rows = [...new Map(candidates.map((row) => [row.chunkId, row])).values()].filter(
    (row) => selected.has(row.chunkId) && row.rubric === undefined,
  );
  const supports = targetSkillCodes.map((skill) => {
    const matches = rows.filter((row) => row.skillCodes.includes(skill));

    return {
      count: new Set(matches.map((row) => row.contentChecksum)).size,
      best: matches.length ? Math.max(...matches.map((row) => row.score)) : null,
    };
  });
  const best = supports.map((row) => row.best);
  const result = parseRouterFeatures({
    ...base,
    version: 'exp01-f4-features-v2',
    minTargetSelectedSupport: Math.min(...supports.map((row) => row.count)),
    weakestTargetBestSelectedCosine: best.every((score) => score !== null)
      ? Math.min(...best)
      : null,
  });

  if (result.version !== 'exp01-f4-features-v2') {
    throw new GenerationError('INVALID_INPUT');
  }

  return result;
}

export function extractReasoningRouterFeatures(
  targetSkillCodes: readonly string[],
  candidates: readonly RetrievedEvidence[],
  built: BuiltContext,
  input: RouterInputSignals,
): ReasoningRouterFeatures {
  const evidence = extractCandidateRouterFeatures(targetSkillCodes, candidates, built);
  const result = parseRouterFeatures({
    ...evidence,
    version: 'exp01-f4-features-v3',
    operation: input.operation,
    multiSkillSynthesis: input.multiSkillSynthesis,
    conflictingLearnerSignals: input.conflictingLearnerSignals,
    ambiguousNote: input.ambiguousNote,
    compositionalAnswer: input.compositionalAnswer,
  });

  if (result.version !== 'exp01-f4-features-v3') {
    throw new GenerationError('INVALID_INPUT');
  }

  return result;
}

export function routeInitialEvidence(
  policy: RouterPolicy,
  features: RouterFeatures,
): Pick<RoutingDecision, 'initialDecision' | 'reasons'> {
  policy = parseRouterPolicy(policy);
  features = parseRouterFeatures(features);

  if (
    (policy.version === 'adp-01-router-v1' && features.version !== 'adp-01-features-v1') ||
    (policy.version === 'exp01-f4-router-v2' && features.version !== 'exp01-f4-features-v2') ||
    (policy.version === 'exp01-f4-router-v3' && features.version !== 'exp01-f4-features-v3')
  ) {
    throw new GenerationError('INVALID_INPUT');
  }

  const reasons: RouteReason[] = [];

  if (features.uniqueCandidateCount === 0) {
    reasons.push('EMPTY_RETRIEVAL');
  }

  if (features.selectedChunkCount === 0) {
    reasons.push('EMPTY_CONTEXT');
  }

  if (features.uniqueCandidateCount < policy.minUniqueCandidates) {
    reasons.push('TOO_FEW_UNIQUE_CANDIDATES');
  }

  if (features.selectedChunkCount < policy.minSelectedChunks) {
    reasons.push('TOO_FEW_SELECTED_CHUNKS');
  }

  if (features.skillCoverage < policy.minSkillCoverage) {
    reasons.push('LOW_SKILL_COVERAGE');
  }

  if (policy.version !== 'adp-01-router-v1' && features.version !== 'adp-01-features-v1') {
    if (features.minTargetSelectedSupport < policy.minTargetSelectedSupport) {
      reasons.push('LOW_TARGET_SELECTED_SUPPORT');
    }

    if (policy.minWeakestTargetCosine !== null) {
      if (features.weakestTargetBestSelectedCosine === null) {
        reasons.push('MISSING_TARGET_COSINE');
      } else if (features.weakestTargetBestSelectedCosine < policy.minWeakestTargetCosine) {
        reasons.push('LOW_WEAKEST_TARGET_COSINE');
      }
    }
  }

  if (
    policy.version === 'exp01-f4-router-v3' &&
    features.version === 'exp01-f4-features-v3' &&
    policy.minInputSignalCount !== null
  ) {
    const inputReasons: RouteReason[] = [];

    if (features.multiSkillSynthesis) {
      inputReasons.push('INPUT_MULTI_SKILL_SYNTHESIS');
    }

    if (features.conflictingLearnerSignals) {
      inputReasons.push('INPUT_CONFLICTING_LEARNER_SIGNALS');
    }

    if (features.ambiguousNote) {
      inputReasons.push('INPUT_AMBIGUOUS_NOTE');
    }

    if (features.compositionalAnswer) {
      inputReasons.push('INPUT_COMPOSITIONAL_ANSWER');
    }

    if (inputReasons.length >= policy.minInputSignalCount) {
      reasons.push(...inputReasons);
    }
  }

  return reasons.length
    ? { initialDecision: 'DEEP', reasons }
    : { initialDecision: 'FAST', reasons: ['INITIAL_EVIDENCE_SUFFICIENT'] };
}

export function routerConfigurationHash(policy: RouterPolicy): string {
  // Rebuild in canonical order; caller property order must not change config identity.
  return createHash('sha256')
    .update(
      JSON.stringify({
        version: policy.version,
        calibrationStatus: policy.calibrationStatus,
        minUniqueCandidates: policy.minUniqueCandidates,
        minSelectedChunks: policy.minSelectedChunks,
        minSkillCoverage: policy.minSkillCoverage,
        ...(policy.version !== 'adp-01-router-v1'
          ? {
              minTargetSelectedSupport: policy.minTargetSelectedSupport,
              minWeakestTargetCosine: policy.minWeakestTargetCosine,
              ...(policy.version === 'exp01-f4-router-v3'
                ? { minInputSignalCount: policy.minInputSignalCount }
                : {}),
            }
          : {}),
      }),
    )
    .digest('hex');
}
