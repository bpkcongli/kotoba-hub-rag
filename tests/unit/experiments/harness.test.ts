import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile, unlink, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { evaluateOperations } from '@eval/operational';
import { hash } from '@eval02/package';
import { buildReviewPackets } from '@eval02/packets';
import { exportExperiment, writeExport } from '@exp/export';
import { createPilotPlan, writePlan, loadPlan, planHash, type PlanOptions } from '@exp/plan';
import { runExperiment, makeRequest, httpTransport, type Approval, type Transport } from '@exp/run';
import { config, providerResponse } from '@tests/__fixtures__/generation-fixture';
import Fastify from 'fastify';
import { readConfig } from '@/bootstrap/config';
import { ObservationStore } from '@/bootstrap/observation-store';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { createBaselineRunner } from '@/modules/rag/application/generation/baseline';
import { createOperationGenerator } from '@/modules/rag/application/generation/generator';
import type { RagService } from '@/modules/rag/application/services/rag.service';
import { createContractValidators } from '@/modules/rag/application/validation';
import { registerOperationRoutes } from '@/modules/rag/interface/primary/rest/routes';
import { createOpenAiGenerator } from '@/modules/rag/interface/secondary/inference/openai-responses';
import { GenerationError } from '@/shared/errors/generation-error';

const options: PlanOptions = {
  runId: 'exp00-test',
  createdAt: '2026-12-09T00:00:00Z',
  baseUrl: 'http://127.0.0.1',
  serviceId: 'kotobahub',
  timeoutMs: 30000,
  serverConfigSha256: null,
};
const approve = (plan: Awaited<ReturnType<typeof createPilotPlan>>, limit = 96): Approval => ({
  version: 'exp-00-approval-v1',
  planSha256: planHash(plan),
  approvedBy: 'SYNTHETIC_TEST_ONLY',
  approvedAt: '2026-12-09T00:00:00Z',
  maxDispatches: limit,
  scope: 'PILOT_24_CASES_3_MODES_1_REPETITION',
  unknownCostAccepted: true,
  financialCeilingUsd: null,
  provenance: 'SYNTHETIC_TEST',
});

function consumeAccounting(exported: Awaited<ReturnType<typeof exportExperiment>>) {
  const accounting = aggregateAccounting(exported.accounting);
  const operational = evaluateOperations(exported.parents, exported.accounting);

  assert.deepEqual(
    Object.keys(accounting.parents).sort(),
    exported.parents.map((p) => p.parentId).sort(),
  );
  assert.equal(accounting.run.phases.ONLINE.callCount, exported.accounting.calls.length);
  assert.equal(accounting.runTotal.totalUsd, null);
  assert.deepEqual(
    operational.modes.map((mode) => mode.scheduled),
    [24, 24, 24],
  );

  return { accounting, operational };
}

await test('EXP-00 planner covers 72 parents/96 slots, six balanced orders, stable IDs and isolated runtime payloads', async () => {
  const plan = await createPilotPlan(options);
  const duplicate = await createPilotPlan(options);

  assert.deepEqual(plan, duplicate);
  assert.equal(plan.slots.length, 96);
  assert.equal(plan.datasetVersion, 'ds-01-pilot-v3');
  assert.ok(plan.slots.every((s) => s.corpusVersion === 'uc-02-rubric-v3'));
  assert.equal(new Set(plan.slots.map((s) => s.requestId)).size, 96);
  assert.equal(new Set(plan.slots.map((s) => s.parentId)).size, 72);
  assert.ok(plan.slots.every((s) => s.payload.metadata.requestId === s.requestId));
  assert.doesNotMatch(
    JSON.stringify(plan.slots),
    /expected_route|complexity|qrels|referenceAnswerPolicy|evaluation|rubric_id/,
  );

  const cases = new Map<string, string[]>();

  for (const slot of plan.slots) {
    const modes = cases.get(slot.caseId) ?? [];

    if (!modes.includes(slot.mode)) {
      modes.push(slot.mode);
    }

    cases.set(slot.caseId, modes);
  }

  for (const mode of ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE']) {
    for (const position of [0, 1, 2]) {
      assert.equal([...cases.values()].filter((row) => row[position] === mode).length, 8);
    }
  }

  const next = await createPilotPlan({ ...options, runId: 'another-run' });

  assert.ok(next.slots.every((s) => !plan.slots.some((old) => old.requestId === s.requestId)));
  await assert.rejects(createPilotPlan({ ...options, baseUrl: 'http://example.org' }));
});

await test('Immutable plan rejects overwrite, options, schedule and binding tampering', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'exp00-plan-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const directory = join(root, 'nested', 'run');
  const plan = await createPilotPlan(options);
  await writePlan(directory, plan);

  assert.deepEqual(await loadPlan(directory), plan);
  await assert.rejects(writePlan(directory, plan));

  const changed = { ...plan, slots: [...plan.slots, plan.slots[0]] };
  await writeFile(join(directory, 'plan.json'), JSON.stringify(changed));
  await writeFile(
    join(directory, 'manifest.json'),
    JSON.stringify({ version: 'exp-00-manifest-v1', planSha256: hash(JSON.stringify(changed)) }),
  );

  await assert.rejects(loadPlan(directory), /Plan\/binding berubah/);
});

await test('Full offline HTTP schedule retains outcomes, transcripts and all EVAL-02 slots; resume dispatches zero', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'exp00-http-'));
  const registry = new ObservationStore(join(root, 'ledger'));
  const provider = createOpenAiGenerator(config(), {
    fetch: () =>
      Promise.resolve(
        providerResponse({ suggestedKnownSkillClaims: [] }, { model: config().normalizationModel }),
      ),
    onDispatch: (value) => registry.storeGeneratorTranscript(value),
    onAttempt: (attempt) => registry.recordGenerationAttempt(attempt),
  });
  const baseline = createBaselineRunner(createOperationGenerator(provider, config()), registry);
  let entries = 0;
  const service: RagService = {
    execute: (mode, operation, request, id, signal) => {
      entries++;

      if (mode === 'LLM_ONLY' && operation === 'normalize') {
        return baseline(operation, request, id, signal);
      }

      throw new GenerationError(operation === 'recommend' ? 'TIMEOUT' : 'PROVIDER_FAILED');
    },
  };
  const server = Fastify({ logger: false });
  const candidate = await createPilotPlan(options);
  const corpus = candidate.slots[0]?.corpusVersion;

  assert.ok(corpus);

  const api = readConfig({
    API_SERVICE_TOKEN: 'synthetic-api-token-12345',
    API_CORPUS_VERSION: corpus,
  }).api;
  registerOperationRoutes(server, {
    config: api,
    contracts: createContractValidators(),
    clock: { now: () => new Date(), monotonicMs: () => performance.now() },
    operations: service,
    registry,
    availableModes: ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'],
  });
  t.after(async () => {
    await server.close();
    provider.close();
    await registry.close();
    await rm(root, { recursive: true, force: true });
  });

  // The corpus value is read from DS-01 rather than changing the dataset fixture.
  const plan = await createPilotPlan(options);
  const directory = join(root, 'run');
  await writePlan(directory, plan);
  const approval = approve(plan);
  const transport = httpTransport(plan, 'synthetic-api-token-12345', async (url, init) => {
    assert.equal(init?.redirect, 'error');
    assert.equal(typeof init?.body, 'string');

    const response = await server.inject({
      method: 'POST',
      url: (url instanceof URL ? url : new URL(typeof url === 'string' ? url : url.url)).pathname,
      headers: {
        authorization: 'Bearer synthetic-api-token-12345',
        'content-type': 'application/json',
      },
      payload: typeof init?.body === 'string' ? init.body : '',
    });

    return new Response(response.body, { status: response.statusCode });
  });

  const result = await runExperiment(directory, approval, transport);
  const attempts = (await registry.exportAccounting()).input.calls.length;
  const exported = await exportExperiment(directory, registry);
  const bundle = await buildReviewPackets(exported.packetInput);

  assert.equal(result.dispatched, 96);
  assert.ok(
    exported.parents.every((p) => p.children.every((c) => c.errorCode !== 'SNAPSHOT_MISMATCH')),
  );
  assert.equal(exported.parents.length, 72);
  assert.equal(exported.packetInput.observations.length, 96);
  assert.equal(exported.provenance, 'SYNTHETIC_TEST');
  assert.equal(exported.reconciliation.counts.EXPECTED_REJECTION, 9);
  assert.ok((exported.reconciliation.counts.FAILED ?? 0) > 0);
  assert.ok((exported.reconciliation.counts.TIMEOUT ?? 0) > 0);
  assert.ok(
    bundle.packets.length > 0,
    JSON.stringify({
      reconciliation: exported.reconciliation,
      errors: exported.parents.filter(
        (p) => p.mode === 'LLM_ONLY' && p.requiredOperations.includes('evaluate'),
      ),
    }),
  );
  assert.equal(bundle.summary.childSlots, 96);
  assert.equal(attempts, bundle.packets.length);
  assert.ok(exported.accounting.calls.every((c) => c.accounting.phase === 'ONLINE'));
  assert.ok(
    exported.packetInput.observations
      .filter((o) => o.outcome !== 'DOMAIN_VALID_SUCCESS')
      .every((o) => o.transcript === null && o.domainOutput === null),
  );
  assert.ok(
    exported.transcripts.every((tr) =>
      exported.events.some(
        (e) => e.data.kind === 'model_attempt' && e.data.attemptId === tr.attemptId,
      ),
    ),
  );
  assert.ok(exported.accounting.parents.filter((p) => p.noCallEvidenceHash !== null).length > 0);

  const consumed = consumeAccounting(exported);

  assert.ok(exported.parents.some((p) => p.requiredOperations.length === 2));
  assert.ok(
    consumed.operational.modes.some((mode) => (mode.terminalCounts.EXPECTED_REJECTION ?? 0) > 0),
  );
  assert.ok(consumed.operational.modes.some((mode) => (mode.terminalCounts.FAILED ?? 0) > 0));
  assert.ok(consumed.operational.modes.some((mode) => (mode.terminalCounts.TIMEOUT ?? 0) > 0));

  const successful = plan.slots.find((s) =>
    exported.packetInput.observations.some(
      (o) =>
        o.caseId === s.caseId &&
        o.mode === s.mode &&
        o.operation === s.operation &&
        o.outcome === 'DOMAIN_VALID_SUCCESS',
    ),
  );
  assert.ok(successful);

  await unlink(join(directory, 'completed', `${successful.requestId}.json`));
  const recovered = await exportExperiment(directory, registry);

  assert.deepEqual(recovered.packetInput, exported.packetInput);

  const previous = entries;
  const resumed = await runExperiment(directory, approval, transport);

  assert.equal(resumed.dispatched, 0);
  assert.equal(entries, previous);
  assert.equal((await registry.exportAccounting()).input.calls.length, attempts);

  const output = join(root, 'export');
  await writeExport(directory, output, registry);
  const saved: unknown = JSON.parse(await readFile(join(output, 'eval02-input.json'), 'utf8'));

  assert.deepEqual(saved, exported.packetInput);
  await assert.rejects(writeExport(directory, output, registry));

  // Select by the successful slot's archived transcript rather than inventing messages.
  const identity = exported.parents
    .find((p) => p.parentId === successful.parentId)
    ?.children.find((c) => c.operation === successful.operation)?.executionId;
  const original = exported.transcripts.find((tr) => tr.executionId === identity);

  assert.ok(original);

  await unlink(
    join(root, 'ledger', 'generator-inputs', original.executionId, `${original.attemptId}.json`),
  );
  const unavailable = await exportExperiment(directory, registry);

  assert.equal(
    unavailable.reconciliation.counts.DOMAIN_VALID_SUCCESS,
    exported.reconciliation.counts.DOMAIN_VALID_SUCCESS,
  );
  assert.equal(unavailable.reconciliation.packetCounts.UNKNOWN, 1);
  assert.ok(
    unavailable.reconciliation.problems.some(
      (p) => p.reason === 'SUCCESS_WITHOUT_BOUND_ACTUAL_TRANSCRIPT',
    ),
  );
});

await test('Crash/transport uncertainty never resends started slots and remains UNKNOWN instead of NOT_EXECUTED', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'exp00-crash-'));
  const registry = new ObservationStore(join(root, 'ledger'));
  t.after(async () => {
    await registry.close();
    await rm(root, { recursive: true, force: true });
  });
  const plan = await createPilotPlan({ ...options, runId: 'crash-test' });
  const directory = join(root, 'run');
  await writePlan(directory, plan);
  let calls = 0;
  const transport: Transport = () => {
    calls++;
    throw new Error('Disconnect after remote dispatch');
  };
  const approval = approve(plan, 2);

  await runExperiment(directory, approval, transport);
  const first = plan.slots[0];

  assert.ok(first);

  // Simulate process death before completion publication.
  await unlink(join(directory, 'completed', `${first.requestId}.json`));
  const before = await exportExperiment(directory, registry);
  const consumed = consumeAccounting(before);

  assert.equal(before.reconciliation.counts.UNKNOWN, 1);
  assert.equal(before.reconciliation.counts.NOT_EXECUTED, 95);
  assert.ok(consumed.operational.modes.some((mode) => mode.openParentIds.includes(first.parentId)));
  assert.equal(consumed.accounting.parents[first.parentId]?.phases.ONLINE.cost.totalUsd, null);

  const resumed = await runExperiment(directory, approval, transport);

  assert.equal(resumed.dispatched, 1);
  assert.equal(calls, 2);
  assert.equal((await exportExperiment(directory, registry)).reconciliation.counts.UNKNOWN, 2);
  await assert.rejects(
    runExperiment(directory, { ...approval, maxDispatches: 3 }, transport),
    /Approval immutable/,
  );

  await writeFile(
    join(directory, 'runner.lock'),
    JSON.stringify({ pid: process.pid, host: 'test-host' }),
  );

  await assert.rejects(runExperiment(directory, approval, transport), { code: 'EEXIST' });
  assert.equal(calls, 2);
});

await test('Missing runner completion with admitted in-flight execution remains UNKNOWN and retains its identity', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'exp00-ledger-'));
  const registry = new ObservationStore(join(root, 'ledger'));
  t.after(async () => {
    await registry.close();
    await rm(root, { recursive: true, force: true });
  });
  const plan = await createPilotPlan({ ...options, runId: 'admission-crash' });
  const directory = join(root, 'run');
  await writePlan(directory, plan);
  const slot = plan.slots[0];

  assert.ok(slot);

  const request = makeRequest(plan, slot, new Date());
  await mkdir(join(directory, 'started'));
  await writeFile(
    join(directory, 'started', `${slot.requestId}.json`),
    JSON.stringify({
      version: 'exp-00-started-v1',
      slotId: slot.slotId,
      planSha256: planHash(plan),
      request,
    }),
  );
  const admitted = await registry.admit({
    serviceId: options.serviceId,
    requestId: slot.requestId,
    mode: slot.mode,
    operation: slot.operation,
    request,
    experiment: {
      experimentId: plan.options.runId,
      caseId: slot.caseId,
      repetition: 1,
    },
  });

  assert.ok(admitted.correlation.executionId);

  const exported = await exportExperiment(directory, registry);
  const consumed = consumeAccounting(exported);

  assert.equal(exported.reconciliation.counts.UNKNOWN, 1);
  assert.equal(
    consumed.accounting.parents[slot.parentId]?.phases.ONLINE.llmTokens.totalTokens.total,
    null,
  );
  assert.equal(
    exported.accounting.parents.filter((p) =>
      p.executionIds.includes(admitted.correlation.executionId ?? ''),
    ).length,
    1,
  );
  assert.equal(exported.accounting.resourceInventoryComplete, false);
});

await test('Explicit targets bind each corpus independently, and an unconfigured observed run is rejected before dispatch', async (t) => {
  const { targetFor } = await import('@exp/plan');
  const root = await mkdtemp(join(tmpdir(), 'exp00-targets-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const plan = await createPilotPlan({ ...options, runId: 'targets' });
  const directory = join(root, 'run');
  await writePlan(directory, plan);
  let dispatched = 0;
  const transport: Transport = () => {
    dispatched++;
    throw new Error('Must not dispatch');
  };

  await assert.rejects(
    runExperiment(directory, { ...approve(plan), provenance: 'OBSERVED_OUTPUTS' }, transport),
    /target\/config hash eksplisit/,
  );

  assert.equal(dispatched, 0);

  const corpus = [...new Set(plan.slots.map((s) => s.corpusVersion))];

  assert.deepEqual(corpus, ['uc-02-rubric-v3']);

  const corpusTargets = Object.fromEntries(
    corpus.map((c, i) => [
      c,
      {
        baseUrl: `http://127.0.0.1:${3000 + i}`,
        serviceId: 'kotobahub',
        serverConfigSha256: 'a'.repeat(64),
      },
    ]),
  );
  const configured = await createPilotPlan({ ...options, corpusTargets });

  assert.equal(
    targetFor(configured, 'uc-02-rubric-v3').baseUrl,
    corpusTargets['uc-02-rubric-v3']?.baseUrl,
  );
  assert.notEqual(planHash(configured), planHash(plan));

  const single = await createPilotPlan({
    ...options,
    runId: 'single-corpus-configured',
    serverConfigSha256: 'b'.repeat(64),
  });
  const singleDirectory = join(root, 'single');
  await writePlan(singleDirectory, single);
  const accepted = await runExperiment(
    singleDirectory,
    { ...approve(single, 1), provenance: 'OBSERVED_OUTPUTS' },
    transport,
  );

  assert.equal(accepted.dispatched, 1);
  assert.equal(dispatched, 1);
});

await test('Multi-ledger export deduplicates no calls and rejects duplicate ledger handles', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'exp00-multi-ledger-'));
  const left = new ObservationStore(join(root, 'left'));
  const right = new ObservationStore(join(root, 'right'));
  t.after(async () => {
    await left.close();
    await right.close();
    await rm(root, { recursive: true, force: true });
  });
  const plan = await createPilotPlan({ ...options, runId: 'multi-ledger' });
  const directory = join(root, 'run');
  await writePlan(directory, plan);

  const { errorResponse } = await import('@/modules/rag/interface/primary/rest/errors');
  await mkdir(join(directory, 'started'));
  const selected = [plan.slots[0], plan.slots.find((s) => s.parentId !== plan.slots[0]?.parentId)];

  for (const [index, slot] of selected.entries()) {
    assert.ok(slot);

    const registry = index === 0 ? left : right;
    const request = makeRequest(plan, slot, new Date());
    await writeFile(
      join(directory, 'started', `${slot.requestId}.json`),
      JSON.stringify({
        version: 'exp-00-started-v1',
        slotId: slot.slotId,
        planSha256: planHash(plan),
        request,
      }),
    );
    const admission = await registry.admit({
      serviceId: plan.options.serviceId,
      requestId: slot.requestId,
      operation: slot.operation,
      mode: slot.mode,
      request,
      experiment: { experimentId: plan.options.runId, caseId: slot.caseId, repetition: 1 },
    });
    const id = admission.correlation.executionId;

    assert.ok(id);

    await registry.finish(id, 'FAILED', 'PROVIDER_FAILED');
    await registry.storeResponse(id, errorResponse('PROVIDER_FAILED', admission.correlation));
  }

  const result = await exportExperiment(directory, [left, right]);

  assert.equal(result.packetInput.observations.length, 96);
  assert.equal(result.accounting.calls.length, 0);
  assert.equal(result.accounting.executions.length, 2);
  assert.equal(result.reconciliation.counts.FAILED, 2);
  assert.equal(result.accounting.priceSnapshots.length, 1);
  await assert.rejects(exportExperiment(directory, [left, left]), /duplikat/);
});
