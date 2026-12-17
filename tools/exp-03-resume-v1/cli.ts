import assert from 'node:assert/strict';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { publishJson } from '@/shared/files';
import { loadBatchBudget } from '../exp-03/batch-budget.ts';
import { exportMain, reconcileMainSlots } from '../exp-03/export.ts';
import { createObservedPolicy } from '../exp-03/finance.ts';
import { withoutProviderNetwork } from '../exp-03/network.ts';
import { loadPrepared, mainDirectory } from '../exp-03/preparation.ts';
import { digest, jsonHash } from '../exp-03/provenance.ts';
import {
  makeMainRequest,
  readMainProgress,
  readMainResults,
  verifyObservedPolicy,
  type MainTransportResult,
} from '../exp-03/runtime.ts';
import { createLiveTransport } from '../exp-03/transport.ts';
import { append, readJournal, type Record as JournalRecord } from './journal.ts';
import { loadResumeConfiguration } from './live.ts';
import { executionSlot } from './request.ts';
import { admit, budgetAfter, nextTask, retryRequestId, type Attempt, type Task } from './state.ts';

export const directory = 'artifacts/exp-03/exp-03-main-v1-financial-retry-v1';
const evidenceDirectory = 'research/experiments/exp-03-main-v1/batch-03-amendment-20261218';
const journalDirectory = resolve(directory, 'journal');
const decision = {
  schemaVersion: 'exp-03-financial-timeout-retry-amendment-v1',
  authorizedDate: '2026-12-18',
  operator: 'PROJECT_RESEARCHER_USER',
  instructionVerbatim:
    'Saya menyetujui usulan amandemen finansial tersebut, namun saya ingin retry satu kali',
  scopeClarificationQuestion:
    'Satu retry yang Anda maksud berlaku untuk posisi 229 yang sudah TIMEOUT, atau untuk timeout baru saat melanjutkan posisi 230–300?',
  scopeClarificationAnswer: 'Keduanya',
  approvedUnknownExceptionPosition: 229,
  retainedOriginalReservationMicroUsd: 81617,
  retryUnit: 'FULL_HTTP_OPERATION_NEW_REQUEST_ID_LINKED_TO_ORIGINAL',
  maxRetriesPerTimeoutOperation: 1,
  retryOriginalPosition229: true,
  retryNewTimeoutsFrom: 230,
  retryNewTimeoutsThrough: 300,
  newUnknownPolicy: 'ALLOW_ONE_TIMEOUT_RETRY_THEN_HOLD_IF_NEW_UNKNOWN_REMAINS',
  retryFailurePolicy: 'HOLD',
  primaryOutcomePolicy: 'RETAIN_FIRST_OUTCOME_REPORT_POST_RETRY_SEPARATELY',
  providerTimeoutMs: 30000,
  internalProviderRetries: 0,
  batchOpenaiLimitMicroUsd: 5000000,
  cohortOpenaiLimitMicroUsd: 20000000,
  nextBatchAuthorized: false,
};

async function treeBindings(path: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};

  for (const entry of (await readdir(path, { withFileTypes: true })).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const child = resolve(path, entry.name);

    if (entry.isDirectory()) Object.assign(result, await treeBindings(child));
    else {
      assert.ok(entry.isFile(), 'Only regular files allowed in bound inventory');

      result[child] = digest(await readFile(child));
    }
  }

  return result;
}

async function context() {
  const { plan, evidence } = await loadPrepared();
  const policy = await createObservedPolicy(mainDirectory, plan);

  await verifyObservedPolicy(policy, plan);

  const progress = await readMainProgress(resolve(mainDirectory, 'consumer'));

  assert.equal(progress.completed, 229, 'Original checkpoint changed');
  assert.equal(progress.started, 229);
  assert.equal(progress.uncertainInFlight, false);

  const records = await readMainResults(resolve(mainDirectory, 'consumer'));
  const terminals = records.flatMap((row) => (row.kind === 'TERMINAL' ? [row] : []));
  const begins = records.flatMap((row) => (row.kind === 'BEGIN' ? [row] : []));
  let knownCohortMicroUsd = 0;
  let knownBatchMicroUsd = 0;

  for (const [index, row] of terminals.entries()) {
    const slot = plan.slots[index];
    const begin = begins[index];

    assert.ok(slot && begin && row.requestId === slot.requestId);
    assert.equal(begin.requestId, slot.requestId);
    assert.deepEqual(begin.reservation, policy.reservations[slot.requestId]);
    assert.notEqual(row.result.outcome, 'UNKNOWN');

    const grant = await loadBatchBudget(
      resolve(mainDirectory, 'budget-approvals'),
      plan,
      Math.floor(index / 100) + 1,
    );

    assert.equal(begin.budgetApprovalSha256, grant.sha256);

    if (index === 228) {
      assert.equal(row.result.outcome, 'TIMEOUT');
      assert.equal(row.result.charges.openai, null);
      assert.equal(begin.reservation.openai, 81617);
    } else {
      assert.ok(row.result.charges.openai !== null);
      assert.ok(row.result.charges.openai <= (begin.reservation.openai ?? -1));

      knownCohortMicroUsd += row.result.charges.openai;
      if (index >= 200) knownBatchMicroUsd += row.result.charges.openai;
    }
  }

  assert.equal(knownCohortMicroUsd, 950865);
  assert.equal(knownBatchMicroUsd, 94516);

  const grant = await loadBatchBudget(resolve(mainDirectory, 'budget-approvals'), plan, 3);
  const live = await loadResumeConfiguration();
  const stable = {
    schemaVersion: 'exp-03-continuation-manifest-v1',
    decision,
    originalRunId: plan.options.runId,
    amendedSegmentId: 'exp-03-main-v1-financial-retry-v1',
    planSha256: jsonHash(plan),
    originalPolicySha256: jsonHash(policy),
    originalJournalSha256: digest(await readFile(resolve(mainDirectory, 'consumer/journal.jsonl'))),
    sourceBindings: await treeBindings('tools/exp-03-resume-v1'),
    originalMainBindings: await treeBindings(mainDirectory),
    originalEffectiveConfigSha256: plan.effectiveConfigSha256,
    segmentEffectiveConfigSha256: live.effectiveConfigSha256,
    configDifference: 'OBSERVATION_DIRECTORY_ONLY',
    batchBudgetApprovalSha256: grant.sha256,
    batchCap: grant.limitMicroUsd,
    cohortCap: grant.cohortLimitMicroUsd,
    startingBudget: {
      knownBatchMicroUsd,
      knownCohortMicroUsd,
      heldBatchMicroUsd: 81617,
      heldCohortMicroUsd: 81617,
    },
  };

  assert.equal(stable.batchCap, decision.batchOpenaiLimitMicroUsd);
  assert.equal(stable.cohortCap, decision.cohortOpenaiLimitMicroUsd);

  return { stable, plan, policy, live, records, evidence };
}

type Context = Awaited<ReturnType<typeof context>>;

function taskFor(ctx: Context, position: number, retryIndex: 0 | 1): Task {
  const slot = ctx.plan.slots[position - 1];

  assert.ok(slot);

  return {
    position,
    retryIndex,
    requestId: retryIndex === 0 ? slot.requestId : retryRequestId(slot.requestId),
  };
}

function replay(ctx: Context, rows: readonly JournalRecord[]) {
  const attempts: Attempt[] = [];
  let pending: Extract<JournalRecord['entry'], { kind: 'BEGIN' }> | null = null;
  let budget = ctx.stable.startingBudget;

  for (const row of rows) {
    const entry = row.entry;

    if (entry.kind === 'BEGIN') {
      assert.equal(pending, null, 'Concurrent BEGIN');

      const next = nextTask(attempts);

      assert.equal(next.kind, 'DISPATCH', 'Dispatch after hold or completion');
      assert.ok(next.kind === 'DISPATCH');
      assert.deepEqual(entry.task, taskFor(ctx, next.position, next.retryIndex));

      const slot = ctx.plan.slots[entry.task.position - 1];

      assert.ok(slot);
      assert.equal(entry.reservationMicroUsd, ctx.policy.reservations[slot.requestId]?.openai);

      admit(
        budget,
        entry.reservationMicroUsd,
        ctx.stable.batchCap,
        decision.cohortOpenaiLimitMicroUsd,
      );

      const request = makeMainRequest(
        ctx.plan,
        executionSlot(slot, entry.task.requestId),
        new Date(entry.startedAt),
      );

      assert.equal(entry.requestSha256, jsonHash(request.request));

      pending = entry;
    } else {
      assert.equal(entry.kind, 'TERMINAL');
      assert.ok(pending, 'Terminal without BEGIN');
      assert.deepEqual(entry.task, pending.task);

      const attempt: Attempt = {
        ...entry.task,
        reservationMicroUsd: pending.reservationMicroUsd,
        result: entry.result,
      };

      attempts.push(attempt);
      budget = budgetAfter(budget, attempt);
      pending = null;
    }
  }

  return {
    attempts,
    budget,
    pending,
    next: pending ? ({ kind: 'HOLD', reason: 'UNCERTAIN_IN_FLIGHT' } as const) : nextTask(attempts),
  };
}

async function verifyManifest(ctx: Context) {
  const raw: unknown = JSON.parse(await readFile(resolve(directory, 'manifest.json'), 'utf8'));

  assert.deepEqual(raw, ctx.stable, 'Amendment source, policy, approval or checkpoint drift');
}

async function preflight(ctx: Context) {
  return withoutProviderNetwork(async () => {
    await ctx.live.validateMountedRuntime();

    const index = await ctx.live.validateIndex();
    const app = ctx.live.createApplication();

    try {
      const response = await app.server.inject({
        method: 'GET',
        url: '/health/ready',
        headers: { authorization: `Bearer ${ctx.live.config.api.token ?? ''}` },
      });

      assert.equal(response.statusCode, 200, 'Readiness failed');

      const state = replay(ctx, await readJournal(journalDirectory, jsonHash(ctx.stable)));
      const inspections = await app.observations.inspect();

      assert.ok(inspections.every((row) => row.traceIntegrity === 'VALID'));

      if (state.next.kind === 'DISPATCH') {
        const slot = ctx.plan.slots[state.next.position - 1];

        assert.ok(slot);

        const reservation = ctx.policy.reservations[slot.requestId]?.openai;

        assert.ok(reservation !== undefined && reservation !== null);

        admit(state.budget, reservation, ctx.stable.batchCap, decision.cohortOpenaiLimitMicroUsd);
      }

      return {
        status:
          state.next.kind === 'DISPATCH' ? 'READY_TO_DISPATCH_AMENDED_SEGMENT' : state.next.kind,
        providerCalls: 0,
        frozenPackage: ctx.evidence,
        index,
        readinessHttpStatus: response.statusCode,
        decisionSha256: jsonHash(decision),
        budget: state.budget,
        next: state.next,
      };
    } finally {
      await app.server.close();
    }
  });
}

async function execute(ctx: Context) {
  // A durable one-shot marker prevents a second process or restart from redispatching.
  await publishJson(resolve(directory, 'started.json'), {
    startedAt: new Date().toISOString(),
    manifestSha256: jsonHash(ctx.stable),
  });

  const check = await preflight(ctx);

  await publishJson(resolve(evidenceDirectory, 'preflight-live.json'), check);

  assert.equal(check.status, 'READY_TO_DISPATCH_AMENDED_SEGMENT');

  const app = ctx.live.createApplication();
  const rows = await readJournal(journalDirectory, jsonHash(ctx.stable));

  assert.equal(rows.length, 0, 'Continuation already started');

  try {
    await app.server.listen({ host: ctx.live.config.host, port: ctx.live.config.port });

    const transport = createLiveTransport({
      baseUrl: ctx.live.baseUrl,
      token: ctx.live.config.api.token ?? '',
      serviceId: ctx.live.config.api.serviceId,
      effectiveConfigSha256: ctx.live.effectiveConfigSha256,
      observations: app.observations,
    });

    for (;;) {
      const state = replay(ctx, rows);

      if (state.next.kind !== 'DISPATCH') break;

      const task = taskFor(ctx, state.next.position, state.next.retryIndex);
      const original = ctx.plan.slots[task.position - 1];

      assert.ok(original);

      const reservation = ctx.policy.reservations[original.requestId]?.openai;

      assert.ok(reservation !== undefined && reservation !== null);

      admit(state.budget, reservation, ctx.stable.batchCap, decision.cohortOpenaiLimitMicroUsd);

      const slot = executionSlot(original, task.requestId);
      const startedAt = new Date().toISOString();
      const { request, httpBody } = makeMainRequest(ctx.plan, slot, new Date(startedAt));

      await append(journalDirectory, rows, jsonHash(ctx.stable), {
        kind: 'BEGIN',
        task,
        reservationMicroUsd: reservation,
        startedAt,
        requestSha256: jsonHash(request),
      });

      let result: MainTransportResult;

      try {
        result = await transport.dispatch(slot, request, httpBody);
      } catch {
        result = {
          outcome: 'UNKNOWN',
          charges: { openai: null, hf: null, judge: 0, other: null },
          body: { reason: 'TRANSPORT_OR_OBSERVATION_FAILURE_REQUIRES_RECONCILIATION' },
        };
      }

      await append(journalDirectory, rows, jsonHash(ctx.stable), {
        kind: 'TERMINAL',
        task,
        result,
      });
      console.log(
        JSON.stringify({
          event: 'TERMINAL',
          ...task,
          outcome: result.outcome,
          openaiMicroUsd: result.charges.openai,
        }),
      );
    }

    const final = replay(ctx, rows);

    await publishJson(resolve(evidenceDirectory, 'batch-receipt.json'), {
      completedAt: new Date().toISOString(),
      batch: 3,
      newHttpExecutions: final.attempts.length,
      primaryCompleted: 229 + final.attempts.filter((row) => row.retryIndex === 0).length,
      batchComplete: final.next.kind === 'COMPLETE',
      budget: final.budget,
      next: final.next,
      originalOutcome229: 'TIMEOUT',
      originalCharge229: null,
    });
  } finally {
    await app.server.close();
  }
}

async function report(ctx: Context) {
  return withoutProviderNetwork(async () => {
    const state = replay(ctx, await readJournal(journalDirectory, jsonHash(ctx.stable)));
    const app = ctx.live.createApplication();

    try {
      const accounting = await app.observations.exportAccounting(false);
      const inspections = await app.observations.inspect();
      const executions = [];
      const executionByRequest = new Map<string, string>();

      for (const inspection of inspections) {
        const id = inspection.correlation.executionId;
        const attempt = state.attempts.find(
          (row) => row.requestId === inspection.correlation.requestId,
        );

        assert.ok(id && attempt, 'Unscheduled segment execution');

        if (attempt.result.outcome !== 'UNKNOWN') assert.equal(inspection.traceIntegrity, 'VALID');

        assert.ok(!executionByRequest.has(attempt.requestId), 'Duplicate request execution');

        executionByRequest.set(attempt.requestId, id);
        executions.push({
          inspection,
          events: await app.observations.readEvents(id),
          generatorTranscripts: await app.observations.readGeneratorTranscripts(id),
          originalPosition: attempt.position,
          retryIndex: attempt.retryIndex,
        });
      }

      const unreconciled = state.attempts.filter((row) => !executionByRequest.has(row.requestId));

      assert.ok(
        unreconciled.every((row) => row.result.outcome === 'UNKNOWN'),
        'Missing terminal ledger execution',
      );

      const baseAccountingBytes = await readFile(
        resolve(evidenceDirectory, 'base-export/accounting.json'),
      );
      const baseAccounting: unknown = JSON.parse(baseAccountingBytes.toString('utf8'));

      assert.ok(baseAccounting && typeof baseAccounting === 'object' && 'input' in baseAccounting);
      assert.ok(
        baseAccounting.input &&
          typeof baseAccounting.input === 'object' &&
          'calls' in baseAccounting.input,
      );
      assert.ok(
        'executions' in baseAccounting.input &&
          'parents' in baseAccounting.input &&
          'resources' in baseAccounting.input,
      );
      assert.ok(
        Array.isArray(baseAccounting.input.calls) && Array.isArray(baseAccounting.input.executions),
      );

      // Base export is generated by the frozen exporter and pinned in preparation.
      const typedBase = baseAccounting as typeof accounting;
      const combined = {
        ...accounting.input,
        executions: [...typedBase.input.executions, ...accounting.input.executions],
        calls: [...typedBase.input.calls, ...accounting.input.calls],
        parents: [...typedBase.input.parents, ...accounting.input.parents],
        resources: [...typedBase.input.resources, ...accounting.input.resources],
      };

      aggregateAccounting(combined);

      const summarize = (input: typeof accounting.input) =>
        aggregateAccounting({
          ...input,
          calls: input.calls.filter(
            (row) => row.accounting.provider === 'openai' && row.accounting.phase === 'ONLINE',
          ),
          parents: [],
          resources: [],
          resourceInventoryComplete: true,
        }).run.phases.ONLINE;

      const originalPrimary = reconcileMainSlots(ctx.plan, ctx.records);
      const initialResults = new Map(
        state.attempts
          .filter((row) => row.retryIndex === 0)
          .map((row) => [row.requestId, row.result]),
      );
      const operations = originalPrimary.operations.map((row) => {
        const result = initialResults.get(row.requestId);

        return result ? { ...row, status: result.outcome, result } : row;
      });
      const parents = originalPrimary.parents.map((parent) => {
        const children = operations.filter((row) => row.parentId === parent.parentId);
        const status = children.every((row) => row.status === 'DOMAIN_VALID_SUCCESS')
          ? 'DOMAIN_VALID_SUCCESS'
          : (['UNKNOWN', 'TIMEOUT', 'FAILED', 'NOT_EXECUTED'].find((value) =>
              children.some((row) => row.status === value),
            ) ?? 'EXPECTED_REJECTION');

        return { ...parent, status };
      });
      const primary = { operations, parents };
      const retries = state.attempts
        .filter((row) => row.retryIndex === 1)
        .map((row) => ({
          ...row,
          originalRequestId: ctx.plan.slots[row.position - 1]?.requestId,
          originalParentId: ctx.plan.slots[row.position - 1]?.parentId,
          executionId: executionByRequest.get(row.requestId),
          analysisRole: 'SECONDARY_POST_RETRY_NOT_PRIMARY_REPLACEMENT',
        }));

      const segmentOpenai = summarize(accounting.input);

      return {
        schemaVersion: 'exp-03-amended-segment-report-v1',
        decisionSha256: jsonHash(decision),
        primary,
        retries,
        state,
        accounting,
        executions,
        combinedOpenai: summarize(combined),
        segmentOpenai:
          unreconciled.length === 0
            ? segmentOpenai
            : { ...segmentOpenai, cost: { ...segmentOpenai.cost, totalUsd: null } },
        unreconciled,
        originalTimeoutChargeStillUnknown: true,
        primaryOutcome229Unchanged: true,
        legacyCliCheckpoint: 229,
        providerCallsByReporter: 0,
      };
    } finally {
      await app.server.close();
    }
  });
}

const [action, flag, ...extra] = process.argv.slice(2);

assert.equal(extra.length, 0);
assert.ok(
  (['prepare', 'preflight', 'report'].includes(action ?? '') && flag === undefined) ||
    (action === 'execute' && flag === '--dispatch-paid'),
  'Use prepare | preflight | execute --dispatch-paid | report',
);

const ctx = await context();

if (action === 'prepare') {
  await mkdir(directory, { recursive: false, mode: 0o700 });
  await mkdir(journalDirectory, { mode: 0o700 });
  await mkdir(evidenceDirectory, { recursive: false, mode: 0o700 });
  await publishJson(resolve(evidenceDirectory, 'decision.json'), decision);
  await exportMain(resolve(evidenceDirectory, 'base-export'));
  await publishJson(resolve(directory, 'manifest.json'), ctx.stable);
  await publishJson(resolve(evidenceDirectory, 'manifest.json'), ctx.stable);
  await publishJson(
    resolve(evidenceDirectory, 'base-export-bindings.json'),
    await treeBindings(resolve(evidenceDirectory, 'base-export')),
  );
  console.log(
    JSON.stringify({
      status: 'AMENDMENT_PREPARED_WITHOUT_INFERENCE',
      directory,
      evidenceDirectory,
      providerCalls: 0,
    }),
  );
} else {
  await verifyManifest(ctx);

  const exportBindings: unknown = JSON.parse(
    await readFile(resolve(evidenceDirectory, 'base-export-bindings.json'), 'utf8'),
  );

  assert.deepEqual(
    exportBindings,
    await treeBindings(resolve(evidenceDirectory, 'base-export')),
    'Base export drift',
  );

  if (action === 'preflight') console.log(JSON.stringify(await preflight(ctx), null, 2));
  else if (action === 'execute') await execute(ctx);
  else {
    const result = await report(ctx);

    await publishJson(resolve(evidenceDirectory, 'report.json'), result);
    console.log(
      JSON.stringify(
        {
          status: result.state.next,
          primaryCompleted: result.primary.operations.filter((row) => row.status !== 'NOT_EXECUTED')
            .length,
          retries: result.retries.length,
          combinedOpenai: result.combinedOpenai,
          segmentOpenai: result.segmentOpenai,
        },
        null,
        2,
      ),
    );
  }
}
