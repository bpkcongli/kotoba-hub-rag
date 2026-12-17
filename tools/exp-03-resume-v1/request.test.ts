import assert from 'node:assert/strict';
import { test } from 'node:test';
import Fastify from 'fastify';
import {
  clock,
  outputFor,
  providerResponse,
  requestFor,
  setup,
} from '@tests/__fixtures__/generation-fixture';
import { readConfig } from '@/bootstrap/config';
import { RagServiceImpl } from '@/modules/rag/application/services/impl/rag.service.impl';
import { createContractValidators } from '@/modules/rag/application/validation';
import { createHttpContractValidators } from '@/modules/rag/interface/primary/rest/http-contract';
import { registerOperationRoutes } from '@/modules/rag/interface/primary/rest/routes';
import type { MainSlot } from '../exp-02/prepare.ts';
import { makeMainRequest } from '../exp-03/runtime.ts';
import type { MainRuntimePlan } from '../exp-03/runtime.ts';
import { executionSlot } from './request.ts';
import { retryRequestId } from './state.ts';

await test('retry request reaches real HTTP admission and domain validation with matching new metadata ID', async (context) => {
  const input = requestFor('generate');
  const original: MainSlot = {
    parentId: 'main-fixture:LLM_ONLY:1',
    caseId: 'main-fixture',
    mode: 'LLM_ONLY',
    repetition: 1,
    operation: 'generate',
    corpusVersion: input.corpus_version,
    requestId: input.request_id,
    payload: input.payload,
  };
  const originalSnapshot = structuredClone(original);
  const plan: MainRuntimePlan = {
    schemaVersion: 'exp-02-main-plan-v1',
    options: {
      runId: 'synthetic-resume-fixture',
      seed: 'offline-fixture',
      createdAt: clock.now().toISOString(),
      timeoutMs: 30_000,
    },
    datasetSha256: 'a'.repeat(64),
    effectiveConfigSha256: 'b'.repeat(64),
    parentCount: 1800,
    slots: [original],
  };
  const retryId = retryRequestId(original.requestId);
  const retrySlot = executionSlot(original, retryId);
  const { request, httpBody } = makeMainRequest(plan, retrySlot, clock.now());

  let fixtureCalls = 0;
  const state = await setup(context, () => {
    fixtureCalls++;

    return Promise.resolve(providerResponse(outputFor('generate')));
  });
  const server = Fastify({ logger: false });
  const token = 'offline-resume-fixture-token';
  const contracts = createContractValidators();
  const httpContracts = createHttpContractValidators();

  registerOperationRoutes(server, {
    config: readConfig({
      API_SERVICE_TOKEN: token,
      API_CORPUS_VERSION: original.corpusVersion,
      API_ALLOWED_MODES: 'LLM_ONLY',
    }).api,
    clock,
    contracts,
    operations: new RagServiceImpl({
      LLM_ONLY: state.baseline,
      SINGLE_STAGE: null,
      ADAPTIVE: null,
    }),
    registry: state.observations,
    availableModes: ['LLM_ONLY'],
  });
  context.after(() => server.close());
  const post = (payload: unknown) =>
    server.inject({
      method: 'POST',
      url: '/v1/practice/generate',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      payload: JSON.stringify(payload),
    });

  assert.equal(request.request_id, retryId);
  assert.equal(request.payload.metadata.requestId, retryId);
  assert.equal(httpBody.requestId, retryId);
  assert.equal(httpBody.payload.metadata.requestId, retryId);
  assert.equal(request.payload.metadata.userId, original.payload.metadata.userId);
  assert.deepEqual(original, originalSnapshot);
  assert.notEqual(retrySlot.payload, original.payload);
  assert.notEqual(retrySlot.payload.context, original.payload.context);

  // Schema validation alone accepts the old metadata ID; HTTP correlation must reject it.
  const stale = makeMainRequest(plan, { ...original, requestId: retryId }, clock.now());
  const rejected = await post(stale.httpBody);

  assert.equal(rejected.statusCode, 400, rejected.body);
  assert.equal(fixtureCalls, 0);
  assert.equal((await state.observations.inspect()).length, 0);

  const response = await post(httpBody);
  const body: unknown = response.json();

  assert.equal(response.statusCode, 200, response.body);
  assert.ok(httpContracts.responses.generate(body));
  assert.equal(body.requestId, retryId);
  assert.equal(body.mode, 'LLM_ONLY');
  assert.deepEqual(body.data, outputFor('generate'));
  assert.equal(fixtureCalls, 1);
  assert.equal(state.attempts.length, 1);

  const rows = await state.observations.inspect();

  assert.equal(rows.length, 1);
  assert.equal(rows[0]?.correlation.requestId, retryId);
  assert.equal(rows[0]?.state, 'TERMINAL');
  assert.equal(rows[0]?.responseIntegrity, 'VALID');

  const replay = await post(httpBody);

  assert.equal(replay.statusCode, 200);
  assert.equal(replay.body, response.body);
  assert.equal(fixtureCalls, 1);
  assert.deepEqual(await state.observations.inspect(), rows);
  assert.deepEqual(original, originalSnapshot);
});
