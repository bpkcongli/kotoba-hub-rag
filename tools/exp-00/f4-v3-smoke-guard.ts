import assert from 'node:assert/strict';
import { HF_IDENTITY } from '@/modules/knowledge/application/inference-identity';
import { OPENAI_MODELS } from '@/modules/rag/application/models/generation-models';
import { OPENAI_ENDPOINT } from '@/modules/rag/infrastructure/config/openai-config';

export interface SmokeLimits {
  readonly maxDispatches: number;
  readonly maxEmbeddingCalls: number;
  readonly maxRerankCalls: number;
  readonly maxOpenAiCalls: number;
  readonly maxOpenAiTariffReservationUsd: number;
}

export const smokeLimits: SmokeLimits = Object.freeze({
  maxDispatches: 4,
  maxEmbeddingCalls: 8,
  maxRerankCalls: 20,
  maxOpenAiCalls: 4,
  maxOpenAiTariffReservationUsd: 0.5,
});

export const evaluateRecoveryLimits: SmokeLimits = Object.freeze({
  maxDispatches: 1,
  maxEmbeddingCalls: 2,
  maxRerankCalls: 5,
  maxOpenAiCalls: 1,
  maxOpenAiTariffReservationUsd: 0.3,
});

// Limits apply before each actual send; HF billing remains unknown and call-bounded.
export function createSmokeGuard(qdrantUrl: string, limits: SmokeLimits = smokeLimits) {
  const counts = { embedding: 0, rerank: 0, openAi: 0, reservedOpenAiUsd: 0 };

  function reserve(endpoint: string, method: string, body: unknown) {
    if (
      [HF_IDENTITY.embeddingEndpoint, HF_IDENTITY.rerankerEndpoint, OPENAI_ENDPOINT].includes(
        endpoint,
      )
    ) {
      assert.equal(method, 'POST');
      assert.equal(typeof body, 'string');

      if (endpoint === OPENAI_ENDPOINT) {
        const raw: unknown = JSON.parse(String(body));

        assert.ok(raw && typeof raw === 'object' && 'model' in raw && 'max_output_tokens' in raw);
        assert.ok(
          raw.model === OPENAI_MODELS.generation || raw.model === OPENAI_MODELS.normalization,
        );
        assert.equal(raw.max_output_tokens, 4096);

        const normalization = raw.model === OPENAI_MODELS.normalization;
        const reservation =
          ((Buffer.byteLength(String(body)) + 4096) * (normalization ? 0.25 : 2.5) +
            4096 * (normalization ? 1.2 : 12)) /
          1e6;

        assert.ok(counts.openAi < limits.maxOpenAiCalls, 'OpenAI call cap reached');
        assert.ok(
          counts.reservedOpenAiUsd + reservation <= limits.maxOpenAiTariffReservationUsd,
          'OpenAI tariff reservation cap reached',
        );

        counts.openAi++;
        counts.reservedOpenAiUsd += reservation;
        return 'openAi';
      }

      const kind = endpoint === HF_IDENTITY.embeddingEndpoint ? 'embedding' : 'rerank';

      assert.ok(
        counts[kind] < (kind === 'embedding' ? limits.maxEmbeddingCalls : limits.maxRerankCalls),
        `${kind} call cap reached`,
      );

      counts[kind]++;
      return kind;
    }

    const url = new URL(endpoint);

    assert.equal(url.origin, new URL(qdrantUrl).origin, 'Unapproved destination');
    assert.ok(
      method === 'GET' ||
        (method === 'POST' && /\/points\/(count|query(?:\/batch)?|search)$/.test(url.pathname)),
      'Qdrant writes forbidden',
    );

    return null;
  }

  return { counts, reserve };
}
