import assert from 'node:assert/strict';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { ensureDirectory, publishJson } from '@/shared/files';
import { finalPaths } from '../exp-02/finalize.ts';
import { batchSpendingKind, loadBatchBudget } from './batch-budget.ts';
import { createObservedPolicy, financialTemplate } from './finance.ts';
import { loadLiveConfiguration } from './live.ts';
import { withoutProviderNetwork } from './network.ts';
import { digest, jsonHash, verifyReconciledFreeze } from './provenance.ts';
import {
  createMainRuntimePlan,
  mainRuntimePlanHash,
  readMainProgress,
  readMainResults,
  verifyObservedPolicy,
  type MainRuntimePlan,
} from './runtime.ts';

export const mainDirectory = 'artifacts/exp-03/exp-03-main-v1';
export const mainOptions = {
  runId: 'exp-03-main-v1',
  seed: 'exp-02-v1-main-schedule-20261214',
  createdAt: '2026-12-16T00:00:00.000Z',
  timeoutMs: 120000,
} as const;

export function batchManifest(plan: MainRuntimePlan) {
  assert.equal(plan.slots.length, 2400);

  return {
    schemaVersion: 'exp-03-absolute-batches-v1',
    planSha256: mainRuntimePlanHash(plan),
    unit: 'HTTP_OPERATION_NOT_UNIQUE_CASE_OR_MODEL_CALL',
    batchSize: 100,
    cohortCount: 1,
    boundaryPolicy: 'PRESERVE_FROZEN_ORDER_ONBOARDING_CHILDREN_MAY_SPAN_BATCHES_WITH_FIXED_INPUT',
    batches: Array.from({ length: 24 }, (_, index) => ({
      batch: index + 1,
      firstOperation: index * 100 + 1,
      lastOperation: (index + 1) * 100,
      requestIds: plan.slots.slice(index * 100, (index + 1) * 100).map((slot) => slot.requestId),
    })),
  };
}

async function toolingBindings() {
  const directory = 'tools/exp-03';
  const files = (await readdir(directory)).filter((name) => /\.(ts|mjs|json)$/u.test(name)).sort();

  return Object.fromEntries(
    await Promise.all(
      files.map(async (name): Promise<[string, string]> => {
        const path = `${directory}/${name}`;

        return [path, digest(await readFile(path))];
      }),
    ),
  );
}

export async function prepareMain(directory = mainDirectory) {
  const { frozen, evidence } = await verifyReconciledFreeze();
  const live = await loadLiveConfiguration();
  const plan = await createMainRuntimePlan(mainOptions, live.snapshot);

  assert.deepEqual(plan.slots, frozen.schedule.slots);

  await ensureDirectory(resolve(directory, '..'));
  await mkdir(directory, { recursive: false, mode: 0o700 });

  for (const [name, value] of Object.entries({
    plan,
    batches: batchManifest(plan),
    'server-config': live.snapshot,
    'financial-input-template': financialTemplate(plan),
    'tooling-bindings': await toolingBindings(),
    provenance: evidence,
  }))
    await publishJson(resolve(directory, `${name}.json`), value);

  return {
    status: 'PREPARED_WITHOUT_INFERENCE',
    planSha256: mainRuntimePlanHash(plan),
    batches: 24,
    operationsPerBatch: 100,
    providerCalls: 0,
  };
}

export async function loadPrepared(directory = mainDirectory) {
  const { frozen, evidence } = await verifyReconciledFreeze();
  const bindings: unknown = JSON.parse(
    await readFile(resolve(directory, 'tooling-bindings.json'), 'utf8'),
  );

  assert.deepEqual(bindings, await toolingBindings(), 'EXP-03 tooling changed after preparation');

  const live = await loadLiveConfiguration();
  const plan = await createMainRuntimePlan(mainOptions, live.snapshot);
  const stored: unknown = JSON.parse(await readFile(resolve(directory, 'plan.json'), 'utf8'));
  const batches: unknown = JSON.parse(await readFile(resolve(directory, 'batches.json'), 'utf8'));
  const config: unknown = JSON.parse(
    await readFile(resolve(directory, 'server-config.json'), 'utf8'),
  );

  assert.deepEqual(plan, stored, 'Prepared plan drift');
  assert.deepEqual(batches, batchManifest(plan), 'Prepared batch schedule drift');
  assert.deepEqual(config, live.snapshot, 'Prepared config drift');
  assert.deepEqual(plan.slots, frozen.schedule.slots, 'Frozen schedule drift');

  return { live, plan, evidence };
}

async function checkMain(directory: string, requestedBatch?: number) {
  const { live, plan, evidence } = await loadPrepared(directory);
  const progress = await readMainProgress(resolve(directory, 'consumer'));
  const batch = requestedBatch ?? progress.nextBatch ?? 24;

  assert.ok(Number.isSafeInteger(batch) && batch >= 1 && batch <= 24);

  await live.validateMountedRuntime();

  const index = await live.validateIndex();
  const app = live.createApplication();
  let readiness: { status: number; body: unknown };

  try {
    const response = await app.server.inject({
      method: 'GET',
      url: '/health/ready',
      headers: { authorization: `Bearer ${live.config.api.token ?? ''}` },
    });

    readiness = { status: response.statusCode, body: response.json<unknown>() };

    assert.equal(response.statusCode, 200, 'Live composition not ready');

    const inspections = await app.observations.inspect();

    assert.ok(
      inspections.every((entry) => entry.traceIntegrity === 'VALID'),
      'Main ledger integrity invalid',
    );
  } finally {
    await app.server.close();
  }

  let financialStatus = 'PASS';
  let financialFailure: string | null = null;
  let batchApproval: Awaited<ReturnType<typeof loadBatchBudget>> | null = null;
  let financialScope = 'ALL_INCLUSIVE';
  let financialCeilingUsd: 20 | null = 20;
  let policyLoaded = false;

  try {
    const policy = await createObservedPolicy(directory, plan);

    policyLoaded = true;
    financialCeilingUsd = policy.financialCeilingUsd;
    financialScope = policy.spendingControl ? 'OPENAI_ONLY' : 'ALL_INCLUSIVE';

    await verifyObservedPolicy(policy, plan);

    assert.ok(!progress.uncertainInFlight, 'Uncertain dispatch prevents continuation');
    assert.ok(progress.completed >= (batch - 1) * 100, 'Previous batch is incomplete');

    const first =
      plan.slots[Math.min(Math.max(progress.completed, (batch - 1) * 100), batch * 100 - 1)];

    assert.ok(first);

    const bounds = policy.reservations[first.requestId];

    assert.ok(bounds);

    if (policy.spendingControl) {
      batchApproval = await loadBatchBudget(policy.spendingControl.approvalDirectory, plan, batch);

      const records = await readMainResults(resolve(directory, 'consumer'));
      const terminals = records.flatMap((record) => (record.kind === 'TERMINAL' ? [record] : []));

      assert.ok(
        terminals.every(
          (row) =>
            row.result.outcome !== 'UNKNOWN' &&
            row.result.charges.openai !== null &&
            row.result.charges.openai <= (policy.reservations[row.requestId]?.openai ?? -1),
        ),
        'OpenAI accounting remains unresolved or exceeds its bound',
      );

      const grants = new Map<number, Awaited<ReturnType<typeof loadBatchBudget>>>();
      let begun = 0;

      for (const entry of records) {
        if (entry.kind !== 'BEGIN') continue;

        const entryBatch = Math.floor(begun / 100) + 1;
        let grant = grants.get(entryBatch);

        if (!grant) {
          grant = await loadBatchBudget(policy.spendingControl.approvalDirectory, plan, entryBatch);
          grants.set(entryBatch, grant);
        }

        assert.equal(entry.requestId, plan.slots[begun]?.requestId, 'Journal schedule drift');
        assert.equal(
          entry.budgetApprovalSha256,
          grant.sha256,
          'Budget approval changed after dispatch',
        );
        assert.deepEqual(
          entry.reservation,
          policy.reservations[entry.requestId],
          'Journal reservation drift',
        );

        begun++;
      }

      const spent = (rows: typeof terminals) =>
        rows.reduce((sum, row) => sum + (row.result.charges.openai ?? 0), 0);

      if (progress.completed < batch * 100) {
        assert.ok(bounds.openai !== null);
        assert.ok(
          spent(terminals.slice((batch - 1) * 100, batch * 100)) + bounds.openai <=
            batchApproval.limitMicroUsd,
          'Next reservation exceeds batch OpenAI ceiling',
        );
        assert.ok(
          batchApproval.cohortLimitMicroUsd === null ||
            spent(terminals) + bounds.openai <= batchApproval.cohortLimitMicroUsd,
          'Next reservation exceeds cohort OpenAI ceiling',
        );
      }
    } else {
      assert.ok(Object.values(bounds).every((value) => value !== null));

      const shared = Object.values(policy.cohortReservations ?? {}).reduce<number>(
        (sum, value) => sum + (value ?? 0),
        0,
      );

      assert.ok(
        shared + Object.values(bounds).reduce<number>((sum, value) => sum + (value ?? 0), 0) <=
          20_000_000,
        'First reservation exceeds cohort ceiling',
      );
    }
  } catch (error) {
    financialStatus = 'HOLD';
    financialFailure =
      error instanceof Error && 'code' in error && error.code === 'ENOENT'
        ? policyLoaded
          ? 'BATCH_BUDGET_NOT_APPROVED'
          : 'MISSING_EVIDENCE_SUPPORTED_FINANCIAL_CAPS'
        : 'FINANCIAL_EVIDENCE_INVALID_OR_UNAFFORDABLE';
  }

  return {
    schemaVersion: 'exp-03-preflight-v1',
    checkedAt: new Date().toISOString(),
    status:
      financialStatus === 'PASS' ? 'READY_TO_DISPATCH' : 'TECHNICALLY_VERIFIED_FINANCIAL_HOLD',
    paidDispatchReady: financialStatus === 'PASS',
    providerCalls: 0,
    frozenPackage: evidence,
    planSha256: mainRuntimePlanHash(plan),
    liveEffectiveConfigSha256: jsonHash(live.snapshot),
    liveEffectiveConfigVerified: true,
    liveIndexChecked: true,
    index,
    readiness,
    financialStatus,
    financialFailure,
    financialCeilingUsd,
    financialScope,
    requestedBatch: batch,
    batchOpenaiLimitMicroUsd: batchApproval?.limitMicroUsd ?? null,
    cohortOpenaiLimitMicroUsd: batchApproval?.cohortLimitMicroUsd ?? null,
    batches: 24,
    operationsPerBatch: 100,
    unknownActualChargesPolicy:
      financialScope === 'OPENAI_ONLY'
        ? 'HOLD_UNKNOWN_OPENAI_CHARGES_OTHER_CLASSES_REMAIN_NULL_AND_SEPARATE'
        : 'RETAIN_NULL_AND_FULL_CONSERVATIVE_RESERVATION_ONLY_WITH_VERIFIED_PROOF',
    spendingControl:
      financialScope === 'OPENAI_ONLY' ? batchSpendingKind : 'FROZEN_ALL_INCLUSIVE_V1',
    additionalCostLimitVerified: financialScope === 'ALL_INCLUSIVE' && financialStatus === 'PASS',
    frozenDirectory: finalPaths.frozen,
  };
}

export function preflightMain(directory = mainDirectory, requestedBatch?: number) {
  return withoutProviderNetwork(() => checkMain(directory, requestedBatch));
}
