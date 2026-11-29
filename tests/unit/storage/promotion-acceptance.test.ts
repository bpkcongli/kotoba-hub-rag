import assert from 'node:assert/strict';
import { test } from 'node:test';
import { promotionAcceptance } from '@tests/__fixtures__/promotion-fixture';
import {
  INDEX_SCHEMA_VERSION,
  parseIndexManifest,
} from '@/modules/knowledge/application/index-manifest';
import { parsePromotionAcceptance } from '@/modules/knowledge/application/promotion-acceptance';
import { QdrantIndexStore } from '@/modules/knowledge/interface/secondary/qdrant/qdrant-index';

const manifest = parseIndexManifest({
  schemaVersion: INDEX_SCHEMA_VERSION,
  indexRevision: 'promotion_fixture',
  physicalCollection: 'kotoba_promotion_fixture',
  corpusVersion: 'synthetic',
  retrievalProfile: 'DENSE',
  embeddingConfigId: 'synthetic',
  embeddingModelRevision: null,
  tokenizerRevision: null,
  processingRevision: null,
  sparseCapabilityVerified: false,
  sparseTokenMappingId: null,
  expectedPointCount: 1,
  contentDigest: 'a'.repeat(64),
});
const alias = 'kotoba_active_fixture';

await test('acceptance terikat alias/fingerprint tanpa mengganti unknown menjadi verified', () => {
  const acceptance = promotionAcceptance(manifest, alias);
  const before = JSON.stringify({ manifest, acceptance });

  const parsed = parsePromotionAcceptance(acceptance, manifest, alias);

  assert.equal(parsed.servedRevisionsVerified, false);
  assert.equal(parsed.experimentFreezeAuthorized, false);
  assert.equal(manifest.embeddingModelRevision, null);
  assert.equal(manifest.tokenizerRevision, null);
  assert.equal(manifest.processingRevision, null);
  assert.equal(JSON.stringify({ manifest, acceptance }), before);
});

await test('acceptance malformed, scope berbeda dan freeze palsu ditolak sebelum jaringan', async () => {
  const acceptance = promotionAcceptance(manifest, alias);
  const store = new QdrantIndexStore({ url: 'http://127.0.0.1:1', timeoutMs: 5 });
  const invalid: unknown[] = [
    null,
    {},
    { ...acceptance, bypass: true },
    { ...acceptance, provider: 'auto' },
    { ...acceptance, model: 'BAAI/bge-small-en-v1.5' },
    { ...acceptance, endpoint: 'https://other.invalid' },
    { ...acceptance, assumedModelRevision: 'main' },
    { ...acceptance, assumedTokenizerRevision: null },
    { ...acceptance, processingBasis: 'VERIFIED' },
    { ...acceptance, servedRevisionsVerified: true },
    { ...acceptance, promotionAuthorized: 'true' },
    { ...acceptance, experimentFreezeAuthorized: true },
    { ...acceptance, targets: [] },
    { ...acceptance, targets: [...acceptance.targets, ...acceptance.targets] },
    promotionAcceptance(manifest, 'kotoba_active_other'),
    promotionAcceptance({ ...manifest, contentDigest: 'b'.repeat(64) }, alias),
  ];

  for (const value of invalid) {
    await assert.rejects(store.promote(manifest, alias, value), { code: 'UNSAFE_LIFECYCLE' });
  }

  await assert.rejects(store.promote(manifest, alias), { code: 'UNSAFE_LIFECYCLE' });
  await assert.rejects(store.promote(manifest, 'unowned_alias', acceptance), {
    code: 'UNSAFE_LIFECYCLE',
  });
});

await test('acceptance tidak menghapus gate empty, HYBRID atau perubahan inventory', () => {
  const empty = { ...manifest, expectedPointCount: 0 };
  const hybrid = {
    ...manifest,
    retrievalProfile: 'HYBRID' as const,
    sparseCapabilityVerified: true,
    sparseTokenMappingId: 'synthetic',
  };

  for (const value of [empty, hybrid]) {
    assert.throws(() => parsePromotionAcceptance(promotionAcceptance(value, alias), value, alias), {
      code: 'UNSAFE_LIFECYCLE',
    });
  }

  const acceptance = promotionAcceptance(manifest, alias);

  for (const changes of [
    { expectedPointCount: 2 },
    { embeddingConfigId: 'different' },
    { corpusVersion: 'different' },
    { tokenizerRevision: 'different' },
  ]) {
    assert.throws(() => parsePromotionAcceptance(acceptance, { ...manifest, ...changes }, alias), {
      code: 'UNSAFE_LIFECYCLE',
    });
  }
});
