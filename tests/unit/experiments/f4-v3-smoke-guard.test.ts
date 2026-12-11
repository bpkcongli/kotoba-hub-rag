import assert from 'node:assert/strict';
import test from 'node:test';
import { createSmokeGuard, smokeLimits, evaluateRecoveryLimits } from '@exp/f4-v3-smoke-guard';
import { HF_IDENTITY } from '@/modules/knowledge/application/inference-identity';
import { OPENAI_MODELS } from '@/modules/rag/application/models/generation-models';
import { OPENAI_ENDPOINT } from '@/modules/rag/infrastructure/config/openai-config';

await test('smoke rejects extra provider calls, destinations and Qdrant writes before send', () => {
  const guard = createSmokeGuard('http://127.0.0.1:6333');

  for (let index = 0; index < smokeLimits.maxEmbeddingCalls; index++) {
    guard.reserve(HF_IDENTITY.embeddingEndpoint, 'POST', '{}');
  }
  for (let index = 0; index < smokeLimits.maxRerankCalls; index++) {
    guard.reserve(HF_IDENTITY.rerankerEndpoint, 'POST', '{}');
  }

  assert.throws(() => guard.reserve(HF_IDENTITY.embeddingEndpoint, 'POST', '{}'), /cap reached/);
  assert.throws(() => guard.reserve(HF_IDENTITY.rerankerEndpoint, 'POST', '{}'), /cap reached/);
  assert.throws(() => guard.reserve('https://example.com/', 'GET', null), /destination/);
  assert.throws(
    () => guard.reserve('http://127.0.0.1:6333/collections/x/points', 'PUT', '{}'),
    /writes forbidden/,
  );
  assert.equal(
    guard.reserve('http://127.0.0.1:6333/collections/x/points/query', 'POST', '{}'),
    null,
  );
  assert.equal(
    guard.reserve('http://127.0.0.1:6333/collections/x/points/query/batch', 'POST', '{}'),
    null,
  );
  assert.throws(
    () => guard.reserve('http://127.0.0.1:6333/collections/x/points/batch', 'POST', '{}'),
    /writes forbidden/,
  );
  assert.throws(
    () => guard.reserve('http://127.0.0.1:6333/collections/x/points/delete', 'POST', '{}'),
    /writes forbidden/,
  );
});

await test('evaluate recovery has its own lower call cap without resetting prior-run evidence', () => {
  const guard = createSmokeGuard('http://127.0.0.1:6333', evaluateRecoveryLimits);

  guard.reserve(HF_IDENTITY.embeddingEndpoint, 'POST', '{}');
  guard.reserve(HF_IDENTITY.embeddingEndpoint, 'POST', '{}');

  assert.throws(() => guard.reserve(HF_IDENTITY.embeddingEndpoint, 'POST', '{}'), /cap reached/);
  assert.equal(evaluateRecoveryLimits.maxDispatches, 1);
});

await test('smoke reserves tariff before OpenAI send and rejects over-budget/model substitutions', () => {
  const guard = createSmokeGuard('http://127.0.0.1:6333');
  const payload = { model: OPENAI_MODELS.generation, max_output_tokens: 4096, input: 'sample' };

  guard.reserve(OPENAI_ENDPOINT, 'POST', JSON.stringify(payload));

  assert.ok(guard.counts.reservedOpenAiUsd > 0);
  assert.throws(
    () =>
      guard.reserve(
        OPENAI_ENDPOINT,
        'POST',
        JSON.stringify({ ...payload, input: 'x'.repeat(250000) }),
      ),
    /reservation cap/,
  );
  assert.throws(() =>
    guard.reserve(OPENAI_ENDPOINT, 'POST', JSON.stringify({ ...payload, model: 'other' })),
  );
  assert.equal(guard.counts.openAi, 1);

  for (let index = 1; index < smokeLimits.maxOpenAiCalls; index++) {
    guard.reserve(OPENAI_ENDPOINT, 'POST', JSON.stringify(payload));
  }

  assert.throws(() => guard.reserve(OPENAI_ENDPOINT, 'POST', JSON.stringify(payload)), /call cap/);
  assert.equal(guard.counts.openAi, smokeLimits.maxOpenAiCalls);
});
