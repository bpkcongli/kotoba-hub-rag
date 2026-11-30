import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApplication } from '@/app';
import { readConfig } from '@/bootstrap/config';
import type { InferenceHealthResponse } from '@/contracts/v1.generated';
import { readHfConfig } from '@/modules/rag/infrastructure/config/hf-config';
import type { Clock } from '@/shared/clock';

await test('OPS-01 production composition readiness checks index without inference and detects outage before requests', async (t) => {
  const { info } = await import('@tests/__fixtures__/retrieval-fixture');
  const { readOpenAiConfig } = await import('@/modules/rag/infrastructure/config/openai-config');
  const { readQdrantConfig } = await import('@/modules/knowledge/application/connection-settings');
  const { readRetrievalConfig } = await import('@/modules/rag/infrastructure/config/retrieval');
  const settings = await readRetrievalConfig({
    RETRIEVAL_ENABLED: 'true',
    RETRIEVAL_INDEX_MANIFEST: 'research/rubrics/uc-02-v3/index-manifest.json',
  });

  assert.ok(settings);

  const index = settings.index;
  const directory = await mkdtemp(join(tmpdir(), 'ops01-ready-'));
  let unavailable = false;
  const urls: string[] = [];
  t.mock.method(globalThis, 'fetch', (url: string) => {
    urls.push(url);
    if (unavailable) {
      return Promise.reject(new Error('private-outage-body'));
    }

    return Promise.resolve(
      Response.json({
        result: url.endsWith('/points/count') ? { count: index.expectedPointCount } : info(index),
      }),
    );
  });
  const app = createApplication(
    readConfig({
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      OBSERVATION_DIRECTORY: directory,
      API_SERVICE_TOKEN: 'ops01-fixture-service-token',
      API_CORPUS_VERSION: index.corpusVersion,
    }),
    undefined,
    readHfConfig({ HF_INFERENCE_ENABLED: 'true', HF_TOKEN: 'fixture-hf-token' }),
    readQdrantConfig({ QDRANT_ENABLED: 'true', QDRANT_URL: 'http://qdrant:6333' }),
    undefined,
    readOpenAiConfig({ OPENAI_ENABLED: 'true', OPENAI_API_KEY: 'fixture-openai-key' }),
    settings,
  );
  t.after(async () => {
    await app.server.close();
    await rm(directory, { recursive: true, force: true });
  });
  const headers = { authorization: 'Bearer ops01-fixture-service-token' };

  assert.equal(urls.length, 0);
  assert.equal((await app.server.inject({ url: '/health/ready', headers })).statusCode, 200);
  assert.equal(urls.length, 2);
  assert.ok(urls.every((url) => url.startsWith('http://qdrant:6333/collections/')));
  assert.ok(
    (await app.server.inject({ url: '/health/inference', headers }))
      .json<InferenceHealthResponse>()
      .modes.every((mode) => mode.status === 'UNOBSERVED'),
  );
  assert.deepEqual(await app.observations.inspect(), []);

  unavailable = true;

  assert.equal((await app.server.inject({ url: '/health/ready', headers })).statusCode, 503);
  assert.ok(
    (await app.server.inject({ url: '/health/inference', headers }))
      .json<InferenceHealthResponse>()
      .modes.every((mode) => mode.status === 'UNOBSERVED'),
  );
});

await test('composition root menerima clock; probes tidak memanggil jaringan/provider', async (t) => {
  const clock: Clock = {
    now: () => new Date('2026-11-23T12:00:00Z'),
    monotonicMs: () => 42,
  };

  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;

  globalThis.fetch = () => {
    fetchCalls++;
    throw new Error('Network dilarang pada bootstrap');
  };

  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const directory = await mkdtemp(join(tmpdir(), 'api-app-'));

  const app = createApplication(
    readConfig({
      OBSERVATION_DIRECTORY: directory,
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      API_SERVICE_TOKEN: 'api-fixture-token-123',
    }),
    clock,
  );

  t.after(async () => {
    await app.server.close();
    await rm(directory, { recursive: true, force: true });
  });

  assert.equal(app.clock.monotonicMs(), 42);

  for (let probe = 0; probe < 3; probe++) {
    const live = await app.server.inject({
      method: 'GET',
      url: '/health/live',
      headers: { authorization: 'Bearer api-fixture-token-123' },
    });
    const ready = await app.server.inject({
      method: 'GET',
      url: '/health/ready',
      headers: { authorization: 'Bearer api-fixture-token-123' },
    });

    assert.equal(live.statusCode, 200);
    assert.deepEqual(live.json<unknown>(), { status: 'live' });
    assert.ok(app.contracts.health(live.json<unknown>()));

    assert.equal(ready.statusCode, 503);
    assert.deepEqual(ready.json<unknown>(), { status: 'not_ready' });
    assert.ok(app.contracts.health(ready.json<unknown>()));
  }

  assert.equal(fetchCalls, 0);

  assert.equal(
    (
      await app.server.inject({
        method: 'POST',
        url: '/v1/practice/generate',
        payload: {},
      })
    ).statusCode,
    401,
  );
});

await test('HF enabled dirangkai tanpa inference pada startup, capability dan probe health', async (t) => {
  const originalFetch = globalThis.fetch;
  let calls = 0;

  globalThis.fetch = () => {
    calls++;

    return Promise.reject(new Error('Network dilarang pada health'));
  };

  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const app = createApplication(
    readConfig({
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      API_SERVICE_TOKEN: 'api-fixture-token-123',
    }),
    undefined,
    readHfConfig({ HF_INFERENCE_ENABLED: 'true', HF_TOKEN: 'fixture-token' }),
  );

  t.after(async () => {
    await app.server.close();
  });

  for (let i = 0; i < 3; i++) {
    assert.equal(app.inference?.capabilities().capable, true);
    assert.equal(app.inference?.capabilities().lastAttempt, null);
    assert.equal(
      (
        await app.server.inject({
          url: '/health/live',
          headers: { authorization: 'Bearer api-fixture-token-123' },
        })
      ).statusCode,
      200,
    );
    assert.equal(
      (
        await app.server.inject({
          url: '/health/ready',
          headers: { authorization: 'Bearer api-fixture-token-123' },
        })
      ).statusCode,
      503,
    );
  }

  assert.equal(calls, 0);

  await app.server.close();

  assert.ok(app.inference);
  await assert.rejects(
    app.inference.embedding.embed(['日本語'], 'query', {
      executionId: 'closed-app',
      signal: new AbortController().signal,
      deadlineAt: new Date(Date.now() + 1000).toISOString(),
    }),
    { code: 'CANCELLED' },
  );

  assert.equal(calls, 0);
});

await test('OpenAI enabled dirangkai tanpa call pada startup/probe dan memerlukan admission aktif', async (t) => {
  const { readOpenAiConfig } = await import('@/modules/rag/infrastructure/config/openai-config');
  const originalFetch = globalThis.fetch;

  let calls = 0;
  globalThis.fetch = () => {
    calls++;
    return Promise.reject(new Error('Network dilarang pada health'));
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
  });
  const app = createApplication(
    readConfig({
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      API_SERVICE_TOKEN: 'api-fixture-token-123',
    }),
    undefined,
    null,
    null,
    undefined,
    readOpenAiConfig({ OPENAI_ENABLED: 'true', OPENAI_API_KEY: 'fixture-token' }),
  );
  t.after(() => app.server.close());

  assert.ok(app.generator);
  assert.ok(app.baseline);
  assert.ok(app.contextBuilder);

  await app.server.inject({
    url: '/health/live',
    headers: { authorization: 'Bearer api-fixture-token-123' },
  });

  assert.equal(
    (
      await app.server.inject({
        url: '/health/ready',
        headers: { authorization: 'Bearer api-fixture-token-123' },
      })
    ).statusCode,
    503,
  );
  await assert.rejects(
    async () =>
      app.generator?.generate(
        {
          operation: 'evaluate',
          model: 'gpt-5.6-terra',
          instructions: 'fixture',
          input: '{}',
          schemaName: 'fixture',
          jsonSchema: {},
        },
        {
          executionId: 'not-admitted',
          signal: new AbortController().signal,
          deadlineAt: new Date(Date.now() + 10000).toISOString(),
        },
      ),
    { code: 'EXECUTION_NOT_ACTIVE' },
  );

  assert.equal(calls, 0);
});

await test('retrieval enabled tetap tanpa I/O jaringan pada startup/health dan menolak non-admitted calls', async (t) => {
  const { readOpenAiConfig } = await import('@/modules/rag/infrastructure/config/openai-config');
  const { readFile } = await import('node:fs/promises');
  const { retrievalConfig } = await import('@/modules/rag/infrastructure/config/retrieval');
  const index: unknown = JSON.parse(
    await readFile('research/indexing/data-03-v1/index-manifest.json', 'utf8'),
  );
  const original = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = () => {
    calls++;
    return Promise.reject(new Error('No network'));
  };
  t.after(() => {
    globalThis.fetch = original;
  });
  const { readQdrantConfig } = await import('@/modules/knowledge/application/connection-settings');
  const app = createApplication(
    readConfig({
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      API_SERVICE_TOKEN: 'api-fixture-token-123',
    }),
    undefined,
    readHfConfig({ HF_INFERENCE_ENABLED: 'true', HF_TOKEN: 'fixture-key' }),
    readQdrantConfig({ QDRANT_ENABLED: 'true' }),
    undefined,
    readOpenAiConfig({ OPENAI_ENABLED: 'true', OPENAI_API_KEY: 'fixture-key' }),
    retrievalConfig(index),
  );
  t.after(() => app.server.close());

  assert.ok(app.retriever);
  assert.ok(app.retrievalStage);
  assert.ok(app.singleStage);

  await app.server.inject({
    url: '/health/live',
    headers: { authorization: 'Bearer api-fixture-token-123' },
  });

  assert.equal(
    (
      await app.server.inject({
        url: '/health/ready',
        headers: { authorization: 'Bearer api-fixture-token-123' },
      })
    ).statusCode,
    503,
  );
  await assert.rejects(
    async () =>
      app.retriever?.retrieve(
        { dense: [] },
        { published: true, corpusVersion: 'x', targetLevel: 'JLPT_N5', skillCodes: ['x'] },
        5,
        {
          executionId: 'unrecorded',
          signal: new AbortController().signal,
          deadlineAt: new Date(Date.now() + 1000).toISOString(),
        },
      ),
    { code: 'EXECUTION_NOT_ACTIVE' },
  );

  assert.equal(calls, 0);
});
