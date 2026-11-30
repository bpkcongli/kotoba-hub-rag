import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { TestContext } from 'node:test';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import { clock } from '@tests/__fixtures__/generation-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import Fastify from 'fastify';
import { readConfig, type ApiConfig } from '@/bootstrap/config';
import type { Requests } from '@/contracts/types';
import { createBaselineRunner } from '@/modules/rag/application/generation/baseline';
import { RagServiceImpl } from '@/modules/rag/application/services/impl/rag.service.impl';
import { createContractValidators } from '@/modules/rag/application/validation';
import { operationPaths } from '@/modules/rag/interface/primary/rest/controller';
import {
  createHttpContractValidators,
  toHttpBody,
} from '@/modules/rag/interface/primary/rest/http-contract';
import { registerOperationRoutes } from '@/modules/rag/interface/primary/rest/routes';
import type { Operation } from '@/shared/operations';

export const securityToken = 'test02-service-secret';
export const securityHeaders = {
  authorization: `Bearer ${securityToken}`,
  'content-type': 'application/json',
};
export const httpContracts = createHttpContractValidators();

export async function securityFixture(
  t: TestContext,
  options: Parameters<typeof setupAdaptive>[1] & {
    api?: Partial<ApiConfig>;
    checkOperationalReadiness?: () => Promise<boolean>;
  } = {},
) {
  const state = await setupAdaptive(t, { fast: true, ...options });
  const timer = options.clock ?? clock;
  const baseline = createBaselineRunner(
    state.generate,
    state.observations,
    timer,
    options.executionPolicy,
  );
  const operations = new RagServiceImpl({
    LLM_ONLY: baseline,
    SINGLE_STAGE: state.run,
    ADAPTIVE: state.adaptive,
  });
  const api = {
    ...readConfig({
      API_SERVICE_TOKEN: securityToken,
      API_CORPUS_VERSION: state.index.corpusVersion,
    }).api,
    ...options.api,
  };
  const server = Fastify({ bodyLimit: 1048576, logger: false });

  registerOperationRoutes(server, {
    config: api,
    clock: timer,
    contracts: createContractValidators(),
    operations,
    registry: state.observations,
    availableModes: ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'],
    ...(options.checkOperationalReadiness
      ? { checkOperationalReadiness: options.checkOperationalReadiness }
      : {}),
  });
  t.after(() => server.close());

  const send = (
    input: Requests[Operation],
    operation: Operation = options.operation ?? 'generate',
  ) =>
    server.inject({
      method: 'POST',
      url: operationPaths[operation],
      headers: securityHeaders,
      payload: JSON.stringify(toHttpBody(input)),
    });

  return { ...state, server, send };
}

export function freshRequest<T extends Requests[Operation]>(request: T): T {
  const result = structuredClone(request);
  result.request_id = randomUUID();
  result.payload.metadata.requestId = result.request_id;

  return result;
}

export async function durableText(directory: string): Promise<string> {
  const entries = await readdir(directory, { withFileTypes: true });
  const texts = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? durableText(join(directory, entry.name))
        : readFile(join(directory, entry.name), 'utf8'),
    ),
  );

  return texts.join('\n');
}

export async function assertTerminalFailure(
  state: Awaited<ReturnType<typeof securityFixture>>,
  response: { statusCode: number; body: string; json(): unknown },
  expected: string,
) {
  const body: unknown = response.json();

  assert.ok(httpContracts.error(body), response.body);
  assert.equal(body.error.code, expected);
  assert.equal(Object.hasOwn(body, 'data'), false);
  assert.ok(body.executionId);

  const events = await trace(state.directory, body.executionId);
  const terminal = events.at(-1);
  const inventory = (await state.observations.inspect()).find(
    (entry) => entry.correlation.executionId === body.executionId,
  );

  assert.ok(terminal?.data.kind === 'terminal');
  assert.equal(terminal.data.code, expected);
  assert.equal(terminal.data.outcome, expected === 'TIMEOUT' ? 'TIMEOUT' : 'FAILED');
  assert.equal(terminal.correlation.traceId, body.meta.traceId);
  assert.equal(terminal.correlation.requestId, body.requestId);
  assert.equal(terminal.correlation.mode, body.mode);
  assert.equal(events.filter((event) => event.data.kind === 'terminal').length, 1);
  assert.equal(inventory?.state, 'TERMINAL');
  assert.equal(inventory?.traceIntegrity, 'VALID');
  assert.equal(inventory?.responseIntegrity, 'VALID');
  assert.deepEqual(await state.observations.reconcile(), []);

  const ledger = await state.observations.exportAccounting(true);
  const attempts = events.filter((event) => event.data.kind === 'model_attempt');
  const calls = ledger.input.calls.filter((call) => call.executionId === body.executionId);

  assert.equal(calls.length, attempts.length);
  assert.equal(ledger.unaccountedAttemptIds.length, 0);

  return { body, events, calls };
}
