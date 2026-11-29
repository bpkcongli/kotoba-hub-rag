import { Ajv } from 'ajv';
import {
  type IndexManifest,
  manifestFingerprint,
  StoreError,
} from '@/modules/knowledge/application/index-manifest';
import { HF_IDENTITY } from '@/modules/knowledge/application/inference-identity';

export interface PromotionAcceptance {
  readonly schemaVersion: 'index-promotion-acceptance-v1';
  readonly decisionId: string;
  readonly date: string;
  readonly authority: 'researcher_repository_owner';
  readonly researcherStatement: string;
  readonly provider: 'hf-inference';
  readonly model: 'BAAI/bge-m3';
  readonly endpoint: string;
  readonly assumedModelRevision: string;
  readonly assumedTokenizerRevision: string;
  readonly processingBasis: 'ASSUMED_PROVIDER_DEFAULTS_NORMALIZE_TRUE_TRUNCATE_FALSE';
  readonly servedRevisionsVerified: false;
  readonly promotionAuthorized: true;
  readonly experimentFreezeAuthorized: false;
  readonly targets: readonly {
    readonly alias: string;
    readonly manifestFingerprint: string;
  }[];
}

const validate = new Ajv({ strict: true, allErrors: true }).compile<PromotionAcceptance>({
  type: 'object',
  additionalProperties: false,
  required: [
    'schemaVersion',
    'decisionId',
    'date',
    'authority',
    'researcherStatement',
    'provider',
    'model',
    'endpoint',
    'assumedModelRevision',
    'assumedTokenizerRevision',
    'processingBasis',
    'servedRevisionsVerified',
    'promotionAuthorized',
    'experimentFreezeAuthorized',
    'targets',
  ],
  properties: {
    schemaVersion: { const: 'index-promotion-acceptance-v1' },
    decisionId: { type: 'string', minLength: 1, maxLength: 100 },
    date: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
    authority: { const: 'researcher_repository_owner' },
    researcherStatement: { type: 'string', minLength: 1, maxLength: 2000 },
    provider: { const: HF_IDENTITY.provider },
    model: { const: HF_IDENTITY.embeddingModel },
    endpoint: { const: HF_IDENTITY.embeddingEndpoint },
    assumedModelRevision: { type: 'string', pattern: '^[a-f0-9]{40}$' },
    assumedTokenizerRevision: { type: 'string', pattern: '^[a-f0-9]{40}$' },
    processingBasis: { const: 'ASSUMED_PROVIDER_DEFAULTS_NORMALIZE_TRUE_TRUNCATE_FALSE' },
    servedRevisionsVerified: { const: false },
    promotionAuthorized: { const: true },
    experimentFreezeAuthorized: { const: false },
    targets: {
      type: 'array',
      minItems: 1,
      maxItems: 2,
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['alias', 'manifestFingerprint'],
        properties: {
          alias: { type: 'string', pattern: '^kotoba_active_[a-z0-9_]{1,50}$' },
          manifestFingerprint: { type: 'string', pattern: '^[a-f0-9]{64}$' },
        },
      },
    },
  },
});

// This admin decision permits alias promotion only. It never attests served revisions or freeze.
export function parsePromotionAcceptance(
  value: unknown,
  manifest: IndexManifest,
  alias: string,
): PromotionAcceptance {
  if (
    !validate(value) ||
    manifest.retrievalProfile !== 'DENSE' ||
    manifest.expectedPointCount === 0 ||
    new Set(value.targets.map((target) => target.alias)).size !== value.targets.length ||
    !value.targets.some(
      (target) =>
        target.alias === alias && target.manifestFingerprint === manifestFingerprint(manifest),
    )
  ) {
    throw new StoreError('UNSAFE_LIFECYCLE');
  }

  return value;
}
