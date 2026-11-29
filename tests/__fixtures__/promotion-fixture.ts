import {
  type IndexManifest,
  manifestFingerprint,
} from '@/modules/knowledge/application/index-manifest';
import { HF_IDENTITY } from '@/modules/knowledge/application/inference-identity';

export function promotionAcceptance(manifest: IndexManifest, alias: string) {
  return {
    schemaVersion: 'index-promotion-acceptance-v1',
    decisionId: 'synthetic-promotion-acceptance',
    date: '2026-11-30',
    authority: 'researcher_repository_owner',
    researcherStatement: 'Synthetic test fixture, not researcher sign-off.',
    provider: HF_IDENTITY.provider,
    model: HF_IDENTITY.embeddingModel,
    endpoint: HF_IDENTITY.embeddingEndpoint,
    assumedModelRevision: '5617a9f61b028005a4858fdac845db406aefb181',
    assumedTokenizerRevision: '5617a9f61b028005a4858fdac845db406aefb181',
    processingBasis: 'ASSUMED_PROVIDER_DEFAULTS_NORMALIZE_TRUE_TRUNCATE_FALSE',
    servedRevisionsVerified: false,
    promotionAuthorized: true,
    experimentFreezeAuthorized: false,
    targets: [{ alias, manifestFingerprint: manifestFingerprint(manifest) }],
  };
}
