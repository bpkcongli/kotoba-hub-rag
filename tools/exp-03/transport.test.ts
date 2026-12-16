import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import Fastify from 'fastify';
import { config } from '@tests/__fixtures__/generation-fixture';
import { readConfig } from '@/bootstrap/config';
import { ObservationStore } from '@/bootstrap/observation-store';
import { createBaselineRunner } from '@/modules/rag/application/generation/baseline';
import { createOperationGenerator } from '@/modules/rag/application/generation/generator';
import { RagServiceImpl } from '@/modules/rag/application/services/impl/rag.service.impl';
import { createContractValidators } from '@/modules/rag/application/validation';
import { registerOperationRoutes } from '@/modules/rag/interface/primary/rest/routes';
import { createOpenAiGenerator } from '@/modules/rag/interface/secondary/inference/openai-responses';
import { createMainRuntimePlan, makeMainRequest } from './runtime.ts';
import { createLiveTransport } from './transport.ts';

void test('HTTP transport uses real admission/validation/terminal/accounting with fixture inference and no network', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-http-'));
  const registry = new ObservationStore(join(directory, 'ledger'));
  const server = Fastify({ logger: false });

  let calls = 0;
  const provider = createOpenAiGenerator(config(), {
    fetch: () => {
      calls++;

      return Promise.resolve(
        Response.json({
          model: 'gpt-5.6-luna',
          service_tier: 'default',
          status: 'completed',
          output: [
            {
              type: 'message',
              content: [
                { type: 'output_text', text: JSON.stringify({ suggestedKnownSkillClaims: [] }) },
              ],
            },
          ],
          usage: {
            input_tokens: 100,
            output_tokens: 40,
            total_tokens: 140,
            input_tokens_details: { cached_tokens: 0, cache_write_tokens: 0 },
            output_tokens_details: { reasoning_tokens: 0 },
          },
        }),
      );
    },
    onAttempt: (attempt) => registry.recordGenerationAttempt(attempt),
  });

  try {
    const plan = await createMainRuntimePlan(
      {
        runId: 'synthetic-http',
        seed: 'synthetic-http',
        createdAt: '2026-12-16T00:00:00.000Z',
        timeoutMs: 120000,
      },
      { synthetic: true },
    );
    const slot = plan.slots.find(
      (entry) => entry.mode === 'LLM_ONLY' && entry.operation === 'normalize',
    );

    assert.ok(slot);

    const api = readConfig({
      API_SERVICE_TOKEN: 'synthetic-api-token-12345',
      API_CORPUS_VERSION: slot.corpusVersion,
    }).api;
    const baseline = createBaselineRunner(createOperationGenerator(provider, config()), registry);

    registerOperationRoutes(server, {
      config: api,
      clock: { now: () => new Date(), monotonicMs: () => performance.now() },
      contracts: createContractValidators(),
      registry,
      availableModes: ['LLM_ONLY'],
      operations: new RagServiceImpl({ LLM_ONLY: baseline, SINGLE_STAGE: null, ADAPTIVE: null }),
    });

    const fetcher: typeof fetch = async (url, init) => {
      const target = url instanceof Request ? new URL(url.url) : new URL(url);

      assert.ok(typeof init?.body === 'string');

      const response = await server.inject({
        method: 'POST',
        url: target.pathname,
        headers: { authorization: `Bearer ${api.token}`, 'content-type': 'application/json' },
        payload: init.body,
      });

      return new Response(response.body, { status: response.statusCode });
    };
    const transport = createLiveTransport({
      baseUrl: 'http://127.0.0.1:3000',
      token: api.token ?? '',
      serviceId: api.serviceId,
      effectiveConfigSha256: plan.effectiveConfigSha256,
      observations: registry,
      fetcher,
    });
    const request = makeMainRequest(plan, slot, new Date());
    const result = await transport.dispatch(slot, request.request, request.httpBody);
    const replay = await transport.dispatch(slot, request.request, request.httpBody);

    assert.equal(result.outcome, 'DOMAIN_VALID_SUCCESS');
    assert.equal(result.charges.openai, 68);
    assert.equal(result.charges.hf, 0);
    assert.equal(result.charges.other, null);
    assert.deepEqual(replay, result);
    assert.equal(calls, 1);

    const forged = createLiveTransport({
      baseUrl: 'http://127.0.0.1:3000',
      token: api.token ?? '',
      serviceId: api.serviceId,
      effectiveConfigSha256: plan.effectiveConfigSha256,
      observations: registry,
      fetcher: async (url, init) => {
        const response = await fetcher(url, init);
        const body: unknown = await response.json();

        assert.ok(body && typeof body === 'object');

        return Response.json({ ...body, requestId: '00000000-0000-4000-8000-000000000099' });
      },
    });

    await assert.rejects(
      forged.dispatch(slot, request.request, request.httpBody),
      /correlation mismatch/u,
    );
  } finally {
    provider.close();
    await server.close();
    await registry.close();
    await rm(directory, { recursive: true, force: true });
  }
});
