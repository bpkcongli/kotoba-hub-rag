import assert from 'node:assert/strict';
import { test } from 'node:test';
import { providerResponse, outputFor } from '@tests/__fixtures__/generation-fixture';
import { dense } from '@tests/__fixtures__/retrieval-fixture';
import {
  assertTerminalFailure,
  httpContracts,
  durableText,
  freshRequest,
  securityFixture,
  securityHeaders,
} from '@tests/__fixtures__/security-fixture';
import type { InferenceHealthResponse } from '@/contracts/v1.generated';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';

for (const mode of ['SINGLE_STAGE', 'ADAPTIVE'] as const) {
  await test(`TEST-02 empty evidence melalui HTTP ${mode}: terminal 422 tanpa generator atau fallback`, async (t) => {
    const state = await securityFixture(t, { points: [] });
    state.request.mode = mode;

    const response = await state.send(state.request);
    const { calls } = await assertTerminalFailure(state, response, 'INSUFFICIENT_EVIDENCE');
    const replay = await state.send(state.request);

    assert.equal(response.statusCode, 422);
    assert.equal(response.body, replay.body);
    assert.equal(state.requests.generation.length, 0);
    assert.equal(calls.length, mode === 'ADAPTIVE' ? 2 : 1);
    assert.ok(calls.every((call) => call.accounting.purpose === 'query'));
  });
}

for (const dependency of ['embedding', 'qdrant', 'reranker', 'generator'] as const) {
  await test(`TEST-02 outage ${dependency}: bounded attempt, redaction, replay dan rekonsiliasi HTTP`, async (t) => {
    let transportCalls = 0;
    const state = await securityFixture(t, {
      fast: dependency !== 'reranker',
      ...(dependency === 'embedding' || dependency === 'reranker'
        ? {
            hfFetch: (url) => {
              const rerank = typeof url === 'string' && url.includes('bge-reranker');
              if (dependency === 'embedding' || rerank) {
                transportCalls++;

                return Promise.resolve(
                  new Response('private-dependency-body token=private-provider-secret', {
                    status: 503,
                  }),
                );
              }

              return Promise.resolve(Response.json([dense()]));
            },
          }
        : {}),
      ...(dependency === 'qdrant'
        ? {
            qdrantFetch: () => {
              transportCalls++;

              return Promise.reject(new Error('private-network-url?token=private-provider-secret'));
            },
          }
        : {}),
      ...(dependency === 'generator'
        ? {
            generatorFetch: () => {
              transportCalls++;

              return Promise.resolve(new Response('private-dependency-body', { status: 503 }));
            },
          }
        : {}),
    });
    state.request.mode = dependency === 'reranker' ? 'ADAPTIVE' : 'SINGLE_STAGE';

    const response = await state.send(state.request);
    const expected =
      dependency === 'qdrant'
        ? 'RETRIEVAL_FAILED'
        : dependency === 'generator'
          ? 'PROVIDER_FAILED'
          : 'INFERENCE_FAILED';
    const { events, calls } = await assertTerminalFailure(state, response, expected);
    const attemptsBeforeReplay = state.requests.embedding.length + state.requests.generation.length;
    const replay = await state.send(state.request);

    assert.equal(response.statusCode, 502);
    assert.equal(transportCalls, 1);
    assert.equal(replay.body, response.body);
    assert.equal(
      state.requests.embedding.length + state.requests.generation.length,
      attemptsBeforeReplay,
    );
    assert.equal(events.filter((event) => event.data.kind === 'retry_scheduled').length, 0);
    assert.equal(
      calls.length,
      dependency === 'embedding' || dependency === 'qdrant' ? 1 : dependency === 'reranker' ? 3 : 2,
    );
    assert.equal(state.requests.generation.length, dependency === 'generator' ? 1 : 0);
    assert.doesNotMatch(
      response.body + (await durableText(state.directory)),
      /private-dependency-body|private-provider-secret|private-network-url|fixture-hf-secret|secret-fixture-token/,
    );
    assert.equal(
      (await state.server.inject({ url: '/health/ready', headers: securityHeaders })).statusCode,
      200,
    );

    const observed = await state.server.inject({
      url: '/health/inference',
      headers: securityHeaders,
    });

    assert.ok(httpContracts.inferenceHealth(observed.json()), observed.body);
    assert.equal(
      observed
        .json<InferenceHealthResponse>()
        .modes.find((row: { mode: string }) => row.mode === state.request.mode)?.status,
      'FAILED',
    );
  });
}

await test('TEST-02 429 berulang melalui HTTP berhenti pada budget global tanpa nested retry', async (t) => {
  const state = await securityFixture(t, {
    executionPolicy: readExecutionPolicy({
      PIPELINE_MAX_PROVIDER_RETRIES: '3',
      PIPELINE_MAX_TOTAL_RETRIES: '2',
      PIPELINE_BACKOFF_BASE_MS: '0',
      PIPELINE_BACKOFF_MAX_MS: '0',
    }),
    hfFetch: () => Promise.resolve(Response.json({}, { status: 429 })),
  });

  const response = await state.send(state.request);
  const { calls, events } = await assertTerminalFailure(state, response, 'INFERENCE_FAILED');

  assert.equal(calls.length, 3);
  assert.equal(events.filter((event) => event.data.kind === 'retry_scheduled').length, 2);
  assert.deepEqual(
    calls.map((call) => call.accounting.retryKind),
    ['INITIAL', 'PROVIDER_RETRY', 'PROVIDER_RETRY'],
  );
  assert.equal(state.requests.search.length + state.requests.generation.length, 0);
  assert.equal((await state.send(state.request)).body, response.body);
  assert.equal(state.requests.embedding.length, 3);
});

await test('TEST-02 transport yang mengabaikan abort tetap TIMEOUT; late completion tidak mengulang inference', async (t) => {
  let release: (response: Response) => void = () => {
    throw new Error('Transport belum dimulai');
  };
  const pending = new Promise<Response>((resolve) => {
    release = resolve;
  });
  const state = await securityFixture(t, {
    api: { maxDeadlineMs: 100 },
    generatorFetch: () => pending,
  });
  state.request.mode = 'LLM_ONLY';
  t.after(() => release(providerResponse(outputFor('generate'))));

  const response = await state.send(state.request);
  const { calls } = await assertTerminalFailure(state, response, 'TIMEOUT');
  const before = await state.observations.inspect();
  const blocked = await state.send(freshRequest(state.request));

  assert.equal(response.statusCode, 504);
  assert.equal(calls.length, 1);
  assert.equal((await state.send(state.request)).body, response.body);
  assert.equal(blocked.statusCode, 429);
  assert.equal(state.requests.generation.length, 1);

  release(providerResponse(outputFor('generate')));
  await new Promise<void>((resolve) => setImmediate(resolve));
  const after = (await state.observations.inspect()).find(
    (entry) => entry.correlation.executionId === before[0]?.correlation.executionId,
  );

  assert.deepEqual(after, before[0]);
  assert.equal(state.requests.generation.length, 1);
  assert.equal((await state.send(state.request)).body, response.body);
});
