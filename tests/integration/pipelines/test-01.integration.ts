import assert from 'node:assert/strict';
import { test } from 'node:test';
import { retrievalFromTrace } from '@eval/trace';
import { QdrantClient } from '@qdrant/js-client-rest';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import { admit, clock, signal } from '@tests/__fixtures__/generation-fixture';
import { dense, payload } from '@tests/__fixtures__/retrieval-fixture';
import { skill, trace } from '@tests/__fixtures__/single-stage-fixture';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { QdrantIndexStore } from '@/modules/knowledge/interface/secondary/qdrant/qdrant-index';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { createAdaptiveRunner } from '@/modules/rag/application/pipelines/adaptive';
import { createQueryRewriter } from '@/modules/rag/application/pipelines/rewrite';
import { readRouterPolicy } from '@/modules/rag/application/pipelines/router';

const url = process.env.RAG01_QDRANT_URL;

assert.ok(url, 'Gunakan npm run test:test01:integration untuk Qdrant sementara');
assert.equal(new URL(url).hostname, '127.0.0.1');

for (const scenario of ['recovered', 'rate-limit', 'malformed'] as const) {
  await test(`TEST-01 Qdrant → batched rerank → trace/accounting: ${scenario}`, async (t) => {
    const batches: string[] = [];
    const policy = readExecutionPolicy({
      PIPELINE_MAX_PROVIDER_RETRIES: '1',
      PIPELINE_MAX_TOTAL_RETRIES: scenario === 'rate-limit' ? '0' : '1',
      PIPELINE_BACKOFF_BASE_MS: '0',
      PIPELINE_BACKOFF_MAX_MS: '0',
    });
    const state = await setupAdaptive(t, {
      qdrantFetch: (input, init) => {
        assert.ok(typeof input === 'string');

        const original = new URL(input);

        return fetch(new URL(original.pathname + original.search, url), init);
      },
      executionPolicy: policy,
      hfFetch: (endpoint, init) => {
        if (typeof endpoint === 'string' && endpoint.includes('bge-reranker')) {
          assert.ok(typeof init?.body === 'string');

          batches.push(init.body);

          if (batches.length === 2) {
            return Promise.resolve(
              scenario === 'malformed' ? Response.json([]) : Response.json({}, { status: 429 }),
            );
          }

          return Promise.resolve(
            Response.json(
              batches.length === 1
                ? [[{ label: 'LABEL_0', score: -2 }], [{ label: 'LABEL_0', score: 3 }]]
                : [[{ label: 'LABEL_0', score: 1 }]],
            ),
          );
        }

        return Promise.resolve(Response.json([dense()]));
      },
    });
    const store = new QdrantIndexStore({ url, timeoutMs: 5000 });
    const client = new QdrantClient({ url, timeout: 5000, checkCompatibility: false });
    await store.prepare(state.index);
    t.after(() => store.remove(state.index));

    const overrides = [
      {},
      {},
      {},
      { published: false },
      { corpus_version: 'foreign' },
      { jlpt_level: 'JLPT_N4' },
      { skill_codes: ['foreign'] },
      { embedding_config_id: 'foreign' },
    ];
    await client.upsert(state.index.physicalCollection, {
      wait: true,
      points: overrides.map((override, i) => ({
        id: i + 1,
        vector: {
          dense: [1 - i / 20, Math.sqrt(1 - (1 - i / 20) ** 2), ...Array<number>(1022).fill(0)],
        },
        payload: payload(state.index, i + 1, {
          skill_codes: [skill],
          ...override,
        }),
      })),
    });
    const run = createAdaptiveRunner(
      state.index,
      state.stage,
      state.build,
      state.generate,
      createQueryRewriter(state.generator),
      state.hf.reranker,
      state.observations,
      undefined,
      readRouterPolicy({ ADAPTIVE_MIN_UNIQUE_CANDIDATES: '4' }),
      undefined,
      clock,
      policy,
    );
    const id = await admit(state.observations, 'generate', state.request);

    if (scenario === 'recovered') {
      const response = await run('generate', state.request, id, signal);

      assert.equal(response.meta.path, 'DEEP');
      assert.equal(response.meta.counters.retrieval_stage_count, 2);
      assert.equal(response.meta.counters.model_call_count, 6);
      assert.equal(response.meta.counters.provider_retry_count, 1);
      assert.equal(response.meta.cost.total_online_usd, null);
      assert.ok(
        response.meta.sources.every((source) =>
          ['chunk-1', 'chunk-2', 'chunk-3'].includes(source.chunk_id),
        ),
      );
    } else {
      await assert.rejects(run('generate', state.request, id, signal), {
        code: 'INFERENCE_FAILED',
      });
    }

    const events = await trace(state.directory, id);
    const retrieved = events.flatMap((event) =>
      event.data.kind === 'retrieval_completed' ? [event.data] : [],
    );
    const ranking = retrievalFromTrace(events, id, 'ADAPTIVE', state.request.corpus_version);
    const exported = await state.observations.exportAccounting(true);
    const accounting = aggregateAccounting(exported.input);

    assert.equal(retrieved.length, 2);

    for (const round of retrieved) {
      assert.deepEqual(round.candidates.map((candidate) => candidate.chunkId).sort(), [
        'chunk-1',
        'chunk-2',
        'chunk-3',
      ]);
    }

    assert.deepEqual(retrieved[0]?.scope, retrieved[1]?.scope);
    assert.equal(batches.length, scenario === 'recovered' ? 3 : 2);
    assert.equal(state.requests.generation.length, scenario === 'recovered' ? 1 : 0);
    assert.equal(ranking.terminalObserved, true);
    assert.equal(ranking.traceComplete, true);
    assert.equal(ranking.retryCount, scenario === 'recovered' ? 1 : 0);
    assert.equal(exported.input.calls.length, scenario === 'recovered' ? 6 : 4);
    assert.equal(accounting.runTotal.totalUsd, null);
    assert.equal(exported.unaccountedAttemptIds.length, 0);

    const terminal = events.at(-1);

    assert.ok(terminal?.data.kind === 'terminal');
    assert.equal(terminal.data.outcome, scenario === 'recovered' ? 'SUCCESS' : 'FAILED');

    if (scenario === 'recovered') {
      assert.equal(batches[1], batches[2]);
      assert.deepEqual(
        ranking.selected?.map((candidate) => candidate.chunkId),
        ['chunk-2', 'chunk-3', 'chunk-1'],
      );
    }
  });
}
