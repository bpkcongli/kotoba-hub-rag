import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  config,
  requestFor,
  providerResponse,
  admit,
  clock,
} from '@tests/__fixtures__/generation-fixture';
import { ObservationStore } from '@/bootstrap/observation-store';
import {
  parseGeneratorTranscript,
  type GeneratorTranscript,
} from '@/modules/observability/application/public';
import { generationInput } from '@/modules/rag/application/generation/input';
import { aiInstructions } from '@/modules/rag/application/generation/prompt';
import { operationSchema, SCHEMA_NAMES } from '@/modules/rag/application/generation/schema';
import {
  createOpenAiGenerator,
  type GenerationAttempt,
} from '@/modules/rag/interface/secondary/inference/openai-responses';

await test('Generator captures exact instructions/input/schema before each dispatch, with unique attempt binding and private sidecar', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'exp00-transcript-'));
  const store = new ObservationStore(directory, clock);
  const request = requestFor('evaluate');
  const executionId = await admit(store, 'evaluate', request);
  const transcripts: GeneratorTranscript[] = [];
  const attempts: GenerationAttempt[] = [];
  const body = generationInput(request, [
    {
      sourceId: 'source-ja',
      chunkId: 'chunk-ja',
      text: '図書館で勉強します。',
      score: 0.8,
      scoreType: 'fixture',
    },
  ]);
  const input = {
    operation: 'evaluate' as const,
    model: config().generationModel,
    instructions: aiInstructions('evaluate'),
    input: body,
    schemaName: SCHEMA_NAMES.evaluate,
    jsonSchema: operationSchema('evaluate'),
  };
  const provider = createOpenAiGenerator(config(), {
    clock,
    onDispatch: async (tr) => {
      transcripts.push(tr);
      await store.storeGeneratorTranscript(tr);
    },
    onAttempt: async (attempt) => {
      attempts.push(attempt);
      await store.recordGenerationAttempt(attempt);
    },
    fetch: async (_url, init) => {
      const captured = await store.readGeneratorTranscripts(executionId);

      assert.equal(typeof init?.body, 'string');

      const sent: unknown = JSON.parse(typeof init?.body === 'string' ? init.body : 'null');

      assert.ok(sent && typeof sent === 'object' && 'input' in sent && 'instructions' in sent);
      assert.equal(captured.at(-1)?.input, sent.input);
      assert.equal(captured.at(-1)?.instructions, sent.instructions);

      return providerResponse({ isCorrect: true, numericScore: 100, feedbackText: 'Synthetic' });
    },
  });
  t.after(async () => {
    provider.close();
    await store.close();
    await rm(directory, { recursive: true, force: true });
  });
  const context = {
    executionId,
    deadlineAt: request.deadline_at,
    signal: new AbortController().signal,
  };

  await provider.generate(input, context);
  await provider.generate(input, {
    ...context,
    accounting: { phase: 'ONLINE', retryKind: 'SCHEMA_RETRY' },
  });
  const saved = await store.readGeneratorTranscripts(executionId);
  const events = await store.readEvents(executionId);

  assert.equal(saved.length, 2);
  assert.notEqual(transcripts[0]?.attemptId, transcripts[1]?.attemptId);
  assert.deepEqual(
    new Set(saved.map((s) => s.attemptId)),
    new Set(attempts.map((a) => a.attemptId)),
  );
  assert.ok(saved.every((s) => s.input === body));
  assert.doesNotMatch(JSON.stringify(events), /図書館|source-ja|chunk-ja|instructions/);
  assert.throws(() => parseGeneratorTranscript({ ...saved[0], input: 'forged' }));

  const first = saved[0];

  assert.ok(first);

  await writeFile(
    join(directory, 'generator-inputs', executionId, `${first.attemptId}.json`),
    JSON.stringify({ ...first, input: 'forged' }),
  );

  await assert.rejects(store.readGeneratorTranscripts(executionId));
});

await test('Transcript persistence failure prevents HTTP dispatch, and legacy ledgers have no reconstructed messages', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'exp00-no-dispatch-'));
  const store = new ObservationStore(directory, clock);
  const request = requestFor('evaluate');
  const executionId = await admit(store, 'evaluate', request);
  let calls = 0;
  const provider = createOpenAiGenerator(config(), {
    clock,
    onDispatch: () => Promise.reject(new Error('disk full')),
    onAttempt: () => Promise.resolve(),
    fetch: () => {
      calls++;
      return Promise.resolve(providerResponse({}));
    },
  });
  t.after(async () => {
    provider.close();
    await store.close();
    await rm(directory, { recursive: true, force: true });
  });

  await assert.rejects(
    provider.generate(
      {
        operation: 'evaluate',
        model: config().generationModel,
        instructions: 'Actual instructions',
        input: '{}',
        schemaName: 'FixtureV1',
        jsonSchema: {},
      },
      { executionId, deadlineAt: request.deadline_at, signal: new AbortController().signal },
    ),
    { code: 'TRACE_WRITE_FAILED' },
  );

  assert.equal(calls, 0);
  assert.deepEqual(await store.readGeneratorTranscripts(executionId), []);
});

await test('Production composition persists experimental messages and leaves uncorrelated requests without raw-input sidecars', async (t) => {
  const { createApplication } = await import('@/app');
  const { readConfig } = await import('@/bootstrap/config');
  const { toHttpBody } = await import('@/modules/rag/interface/primary/rest/http-contract');
  const directory = await mkdtemp(join(tmpdir(), 'exp00-production-'));
  const store = new ObservationStore(directory, clock);
  const request = requestFor('normalize');
  t.mock.method(globalThis, 'fetch', () =>
    Promise.resolve(
      providerResponse({ suggestedKnownSkillClaims: [] }, { model: config().normalizationModel }),
    ),
  );

  const app = createApplication(
    readConfig({
      LOG_LEVEL: 'silent',
      OBSERVATION_DIRECTORY: directory,
      API_SERVICE_TOKEN: 'synthetic-token-12345',
      API_CORPUS_VERSION: request.corpus_version,
    }),
    clock,
    null,
    null,
    store,
    config(),
  );

  t.after(async () => {
    await app.server.close();
    await rm(directory, { recursive: true, force: true });
  });
  request.experiment = { experiment_id: 'exp00-prod-fixture', case_id: 'pilot-017', repetition: 1 };

  const response = await app.server.inject({
    method: 'POST',
    url: '/v1/onboarding/normalize',
    headers: { authorization: 'Bearer synthetic-token-12345' },
    payload: toHttpBody(request) as object,
  });
  const rows = await store.inspect();
  const id = rows[0]?.correlation.executionId;

  assert.equal(response.statusCode, 200, response.body);
  assert.ok(id);
  assert.equal((await store.readGeneratorTranscripts(id)).length, 1);

  const ordinary = requestFor('normalize');
  delete ordinary.experiment;
  const second = await app.server.inject({
    method: 'POST',
    url: '/v1/onboarding/normalize',
    headers: { authorization: 'Bearer synthetic-token-12345' },
    payload: toHttpBody(ordinary) as object,
  });
  const other = (await store.inspect()).find(
    (row) => row.correlation.requestId === ordinary.request_id,
  )?.correlation.executionId;

  assert.equal(second.statusCode, 200, second.body);
  assert.ok(other);
  assert.deepEqual(await store.readGeneratorTranscripts(other), []);
});
