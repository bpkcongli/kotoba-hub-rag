import assert from 'node:assert/strict';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

import {
  aggregateAccounting,
  type AccountingInput,
} from '@/modules/observability/application/aggregation';
import { publishJson } from '@/shared/files';
import { loadBatchBudget } from '../exp-03/batch-budget.ts';
import { reconcileMainSlots } from '../exp-03/export.ts';
import { createObservedPolicy } from '../exp-03/finance.ts';
import { withoutProviderNetwork } from '../exp-03/network.ts';
import { loadPrepared, mainDirectory } from '../exp-03/preparation.ts';
import { digest, jsonHash } from '../exp-03/provenance.ts';
import {
  makeMainRequest,
  readMainResults,
  readMainProgress,
  verifyObservedPolicy,
  type MainTransportResult,
} from '../exp-03/runtime.ts';
import { createLiveTransport } from '../exp-03/transport.ts';
import { admit } from '../exp-03-continue-v3/state.ts';
import { append, readJournal } from '../exp-03-resume-v1/journal.ts';
import { loadTimeoutConfiguration } from './live.ts';
import { replay as replayPrevious } from '../exp-03-batch-24/state.ts';
import { combineAccounting } from '../exp-03-batch-19-resume-v1/accounting.ts';
import {
  replay,
  startingBudget,
  positions,
  retryRequestId,
  admitOriginalBatch,
  historicalBatchBudgets,
} from './state.ts';
import { executionSlot } from '../exp-03-resume-v1/request.ts';
import { projectPrimary } from './projection.ts';

export const directory = 'artifacts/exp-03/exp-03-main-v1-primary-retry-v1';
export const evidenceDirectory = 'research/experiments/exp-03-main-v1/primary-retry-v1-20261218';
const previous = 'research/experiments/exp-03-main-v1/batch-24-20261218';
const previousDirectory = 'artifacts/exp-03/exp-03-main-v1-batch-24';
const journalDirectory = resolve(directory, 'journal');
const decision = {
  schemaVersion: 'exp-03-primary-retry-v1-authorization-v1',
  authorizedDate: '2026-12-18',
  operator: 'PROJECT_RESEARCHER_USER',
  instructionVerbatim:
    'Tolong retry 6 operasi primer yang TIMEOUT, lalu CATAT sebagai hasil primer. Saya ingin yang tercatat FAILED hanya yang memang mendapatkan error POST_VALIDATION_FAILED.',
  clarificationVerbatim:
    'Retry ketiganya juga, maksimal satu kali per operasi, lalu gunakan hasil baru sebagai primer',
  additionalTechnicalFailurePositions: [201, 247, 1887],
  positions,
  maximumNewRetriesPerPosition: 1,
  maximumHttpExecutions: 9,
  selectionPolicy: 'SELECT_NEW_TERMINAL_REGARDLESS_OF_OUTCOME_NO_SUCCESS_CONDITION',
  primaryAnalysisVersion: 'exp-03-amended-primary-v1',
  originalPrimaryPreserved: true,
  originalFrozenPrimaryPolicySupersededForThisView: true,
  technicalFailureReportCategory: 'TECHNICAL_ERROR_NON_SUCCESS',
  serviceOutcomesUnchanged: true,
  providerTimeoutMs: 60000,
  operationDeadlineMs: 120000,
  providerAndSchemaRetries: 0,
  concurrency: 1,
  historicalUnknownExceptions: ['ORIGINAL_229', 'SINGLE_RETRY_229_V1', 'ORIGINAL_1887'],
  historicalReservationMicroUsd: 291746,
  newUnknownPolicy: 'HOLD_WITHOUT_REDELIVERY',
  cumulativeOpenaiLimitMicroUsd: 20000000,
  originalBatchOpenaiLimitMicroUsd: 5000000,
  additionalSegmentSafetyLimitMicroUsd: 5000000,
  furtherRetriesAuthorized: false,
};

async function readJson(path: string): Promise<unknown> {
  return JSON.parse(await readFile(path, 'utf8')) as unknown;
}

async function verifyBindings(raw: unknown, baseDirectory = '.') {
  assert.ok(raw && typeof raw === 'object' && !Array.isArray(raw));

  for (const [path, hash] of Object.entries(raw)) {
    assert.equal(typeof hash, 'string');
    assert.equal(
      digest(await readFile(resolve(baseDirectory, path))),
      hash,
      `Binding drift: ${path}`,
    );
  }
}

async function treeBindings(path: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};

  for (const entry of (await readdir(path, { withFileTypes: true })).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const child = resolve(path, entry.name);

    if (entry.isDirectory()) Object.assign(result, await treeBindings(child));
    else {
      assert.ok(entry.isFile());

      result[child] = digest(await readFile(child));
    }
  }

  return result;
}

async function context() {
  const { plan, evidence } = await loadPrepared();
  const policy = await createObservedPolicy(mainDirectory, plan);

  await verifyObservedPolicy(policy, plan);

  const previousManifest = await readJson(resolve(previous, 'evidence-manifest.json'));

  assert.ok(
    previousManifest && typeof previousManifest === 'object' && 'files' in previousManifest,
  );
  await verifyBindings(previousManifest.files, previous);

  assert.ok('externalBindings' in previousManifest);
  await verifyBindings(previousManifest.externalBindings);

  const previousRunManifest = await readJson(resolve(previousDirectory, 'manifest.json'));

  assert.ok(
    previousRunManifest &&
      typeof previousRunManifest === 'object' &&
      'protectedBindings' in previousRunManifest,
  );
  await verifyBindings(previousRunManifest.protectedBindings);

  const receipt = await readJson(resolve(previous, 'batch-receipt.json'));

  assert.ok(
    receipt &&
      typeof receipt === 'object' &&
      'budget' in receipt &&
      'primaryCompleted' in receipt &&
      'batchComplete' in receipt,
  );
  assert.equal(receipt.primaryCompleted, 2400);
  assert.equal(receipt.batchComplete, true);
  assert.deepEqual(receipt.budget, {
    ...startingBudget,
    knownBatchMicroUsd: 567017,
    heldBatchMicroUsd: 0,
  });

  const rawPrior = await readJson(resolve(previous, 'report.json'));

  assert.ok(
    rawPrior &&
      typeof rawPrior === 'object' &&
      'primary' in rawPrior &&
      'combinedAccounting' in rawPrior &&
      'retries' in rawPrior &&
      'state' in rawPrior,
  );

  // Hash-bound local exports are reconciled with the prior durable journal before use.
  const prior = rawPrior as {
    primary: ReturnType<typeof reconcileMainSlots>;
    combinedAccounting: { input: AccountingInput };
    retries: unknown[];
    state: ReturnType<typeof replayPrevious>;
  };
  const rows = await readJournal(
    resolve(previousDirectory, 'journal'),
    jsonHash(previousRunManifest),
  );
  const previousState = replayPrevious(rows);

  assert.equal(previousState.next.kind, 'COMPLETE');
  assert.equal(previousState.pending, null);
  assert.deepEqual(previousState.attempts, prior.state.attempts);
  assert.deepEqual(previousState.budget, receipt.budget);

  const earlierDirectory = 'research/experiments/exp-03-main-v1/batch-23-20261218';
  const earlierManifest = await readJson(resolve(earlierDirectory, 'evidence-manifest.json'));

  assert.ok(earlierManifest && typeof earlierManifest === 'object' && 'files' in earlierManifest);
  await verifyBindings(earlierManifest.files, earlierDirectory);

  const rawEarlier = await readJson(resolve(earlierDirectory, 'report.json'));

  assert.ok(
    rawEarlier &&
      typeof rawEarlier === 'object' &&
      'primary' in rawEarlier &&
      'retries' in rawEarlier,
  );

  const earlier = rawEarlier as {
    primary: ReturnType<typeof reconcileMainSlots>;
    retries: unknown[];
  };
  const progress = await readMainProgress(resolve(mainDirectory, 'consumer'));
  const original = await readMainResults(resolve(mainDirectory, 'consumer'));
  const base = reconcileMainSlots(plan, original);

  assert.equal(progress.completed, 229);
  assert.equal(progress.started, 229);
  assert.equal(progress.uncertainInFlight, false);
  assert.equal(prior.primary.operations.length, 2400);
  assert.equal(prior.primary.parents.length, 1800);
  assert.equal(prior.retries.length, 2);
  assert.deepEqual(prior.retries, earlier.retries);
  assert.deepEqual(
    prior.primary.operations.slice(0, 2300),
    earlier.primary.operations.slice(0, 2300),
  );
  assert.deepEqual(prior.primary.operations.slice(0, 229), base.operations.slice(0, 229));
  assert.equal(previousState.attempts.length, 100);
  assert.equal(prior.primary.operations[1886]?.status, 'FAILED');
  assert.equal(prior.primary.operations[1886]?.result?.charges.openai, null);

  for (const [index, row] of prior.primary.operations.entries()) {
    const slot = plan.slots[index];

    assert.ok(slot);
    assert.equal(row.requestId, slot.requestId);
    assert.equal(row.parentId, slot.parentId);
    assert.equal(row.caseId, slot.caseId);
    assert.equal(row.mode, slot.mode);
    assert.equal(row.operation, slot.operation);
    assert.equal(row.repetition, slot.repetition);

    if (index >= 2300 && index < 2400) {
      const attempt = previousState.attempts[index - 2300];

      assert.ok(attempt);
      assert.equal(attempt.retryIndex, 0);
      assert.equal(attempt.requestId, row.requestId);
      assert.deepEqual(row.result, attempt.result);
      assert.equal(row.status, attempt.result.outcome);
    } else if (index >= 2400) {
      assert.equal(row.status, 'NOT_EXECUTED');
      assert.equal(row.result, null);
    }
  }

  const grants = await Promise.all(
    [3, 19, 22, 23].map((batch) =>
      loadBatchBudget(resolve(mainDirectory, 'budget-approvals'), plan, batch),
    ),
  );
  const live = await loadTimeoutConfiguration();

  for (const grant of grants) {
    assert.equal(grant.limitMicroUsd, 5000000);
    assert.equal(grant.cohortLimitMicroUsd, 20000000);
  }

  for (const [batch, path] of [
    [3, 'batch-03-continuation-20261218'],
    [19, 'batch-19-resume-v1-20261218'],
    [22, 'batch-22-20261218'],
    [23, 'batch-23-20261218'],
  ] as const) {
    const raw = await readJson(
      resolve('research/experiments/exp-03-main-v1', path, 'batch-receipt.json'),
    );

    assert.ok(raw && typeof raw === 'object' && 'budget' in raw);
    assert.ok(
      raw.budget &&
        typeof raw.budget === 'object' &&
        'knownBatchMicroUsd' in raw.budget &&
        'heldBatchMicroUsd' in raw.budget,
    );
    assert.deepEqual(historicalBatchBudgets[batch], {
      known: raw.budget.knownBatchMicroUsd,
      held: raw.budget.heldBatchMicroUsd,
    });
  }

  const eligible = prior.primary.operations.flatMap((row, index) => {
    const body = row.result?.body;
    const code =
      body &&
      typeof body === 'object' &&
      'response' in body &&
      body.response &&
      typeof body.response === 'object' &&
      'error' in body.response &&
      body.response.error &&
      typeof body.response.error === 'object' &&
      'code' in body.response.error
        ? body.response.error.code
        : null;

    return row.status === 'TIMEOUT' ||
      (row.status === 'FAILED' && code !== 'POST_VALIDATION_FAILED')
      ? [index + 1]
      : [];
  });

  assert.deepEqual(
    eligible,
    [...positions],
    'Selected retry scope must match all six timeouts and three technical failures',
  );

  const stable = {
    schemaVersion: 'exp-03-primary-retry-v1-manifest-v1',
    decision,
    planSha256: jsonHash(plan),
    policySha256: jsonHash(policy),
    batchBudgetApprovalSha256: grants.map((grant) => grant.sha256),
    effectiveConfigSha256: live.effectiveConfigSha256,
    startingBudget,
    previousRunManifestSha256: jsonHash(previousRunManifest),
    previousReportSha256: digest(await readFile(resolve(previous, 'report.json'))),
    protectedBindings: {
      ...(await treeBindings(mainDirectory)),
      ...(await treeBindings('artifacts/exp-03/exp-03-main-v1-continue-v3')),
      ...(await treeBindings('artifacts/exp-03/exp-03-main-v1-financial-retry-v1')),
      ...(await treeBindings('artifacts/exp-03/exp-03-main-v1-timeout-60s-v2')),
      ...(await treeBindings(previous)),
      ...(await treeBindings(previousDirectory)),
      ...(await treeBindings('tools/exp-03-batch-04')),
      ...(await treeBindings('tools/exp-03-batch-05')),
      ...(await treeBindings('tools/exp-03-batch-06')),
      ...(await treeBindings('tools/exp-03-batch-07')),
      ...(await treeBindings('tools/exp-03-batch-08')),
      ...(await treeBindings('tools/exp-03-batch-09')),
      ...(await treeBindings('tools/exp-03-batch-10')),
      ...(await treeBindings('tools/exp-03-batch-11')),
      ...(await treeBindings('tools/exp-03-batch-12')),
      ...(await treeBindings('tools/exp-03-batch-13')),
      ...(await treeBindings('tools/exp-03-batch-14')),
      ...(await treeBindings('tools/exp-03-batch-15')),
      ...(await treeBindings('tools/exp-03-batch-16')),
      ...(await treeBindings('tools/exp-03-batch-17')),
      ...(await treeBindings('tools/exp-03-batch-18')),
      ...(await treeBindings('tools/exp-03-batch-19')),
      ...(await treeBindings('tools/exp-03-batch-19-resume-v1')),
      ...(await treeBindings('tools/exp-03-batch-20')),
      ...(await treeBindings('tools/exp-03-batch-21')),
      ...(await treeBindings('tools/exp-03-batch-22')),
      ...(await treeBindings('tools/exp-03-batch-23')),
      ...(await treeBindings('tools/exp-03-batch-24')),
      ...(await treeBindings('tools/exp-03-primary-retry-v1')),
      ...(await treeBindings('tools/exp-03-resume-v1')),
      ...(await treeBindings('tools/exp-03-continue-v3')),
    },
  };

  return { plan, policy, prior, grants, live, stable, evidence };
}

type Context = Awaited<ReturnType<typeof context>>;

async function state(ctx: Context) {
  const rows = await readJournal(journalDirectory, jsonHash(ctx.stable));

  for (const { entry } of rows) {
    const slot = ctx.plan.slots[entry.task.position - 1];

    assert.ok(slot);
    assert.equal(entry.task.requestId, retryRequestId(slot.requestId));
    if (entry.kind === 'BEGIN') {
      assert.equal(entry.reservationMicroUsd, ctx.policy.reservations[slot.requestId]?.openai);
      assert.equal(
        entry.requestSha256,
        jsonHash(
          makeMainRequest(
            ctx.plan,
            executionSlot(slot, entry.task.requestId),
            new Date(entry.startedAt),
          ).request,
        ),
      );
    }
  }

  const current = replay(rows);

  if (current.next.kind === 'DISPATCH') {
    assert.ok(current.next.position !== undefined);
    const slot = ctx.plan.slots[current.next.position - 1];
    const reservation = slot && ctx.policy.reservations[slot.requestId]?.openai;

    assert.ok(reservation !== undefined && reservation !== null);
    admit(current.budget, reservation, 5000000, 20000000);
    admitOriginalBatch(current.attempts, current.next.position, reservation);
  }

  return { rows, ...current };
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

      assert.equal(response.statusCode, 200);
      assert.ok((await app.observations.inspect()).every((row) => row.traceIntegrity === 'VALID'));

      const current = await state(ctx);

      return {
        checkedAt: new Date().toISOString(),
        providerCalls: 0,
        index,
        readinessHttpStatus: response.statusCode,
        frozenPackage: ctx.evidence,
        budget: current.budget,
        next: current.next,
      };
    } finally {
      await app.server.close();
    }
  });
}

async function execute(ctx: Context) {
  const check = await preflight(ctx);

  assert.equal(check.next.kind, 'DISPATCH');
  assert.equal((await state(ctx)).rows.length, 0, 'Batch already started');
  await publishJson(resolve(directory, 'started.json'), {
    startedAt: new Date().toISOString(),
    manifestSha256: jsonHash(ctx.stable),
  });
  await publishJson(resolve(evidenceDirectory, 'preflight-live.json'), check);

  const app = ctx.live.createApplication();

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
      const current = await state(ctx);

      if (current.next.kind !== 'DISPATCH') break;

      assert.ok(current.next.position !== undefined);
      const slot = ctx.plan.slots[current.next.position - 1];

      assert.ok(slot);

      const reservation = ctx.policy.reservations[slot.requestId]?.openai;

      assert.ok(reservation !== undefined && reservation !== null);

      const task = {
        position: current.next.position,
        retryIndex: 1,
        requestId: retryRequestId(slot.requestId),
      } as const;
      const startedAt = new Date().toISOString();
      const dispatchSlot = executionSlot(slot, task.requestId);
      const { request, httpBody } = makeMainRequest(ctx.plan, dispatchSlot, new Date(startedAt));

      await append(journalDirectory, current.rows, jsonHash(ctx.stable), {
        kind: 'BEGIN',
        task,
        reservationMicroUsd: reservation,
        startedAt,
        requestSha256: jsonHash(request),
      });

      let result: MainTransportResult;

      try {
        result = await transport.dispatch(dispatchSlot, request, httpBody);
      } catch {
        result = {
          outcome: 'UNKNOWN',
          charges: { openai: null, hf: null, judge: 0, other: null },
          body: { reason: 'TRANSPORT_OR_OBSERVATION_FAILURE_REQUIRES_RECONCILIATION' },
        };
      }

      await append(journalDirectory, current.rows, jsonHash(ctx.stable), {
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

    const final = await state(ctx);

    await publishJson(resolve(evidenceDirectory, 'batch-receipt.json'), {
      completedAt: new Date().toISOString(),
      segment: 'primary-retry-v1',
      newHttpExecutions: final.attempts.length,
      scheduledOperations: 2400,
      selectedPrimaryReplacements: final.attempts.length,
      batchComplete: final.next.kind === 'COMPLETE',
      budget: final.budget,
      next: final.next,
    });
  } finally {
    await app.server.close();
  }
}

async function report(ctx: Context) {
  return withoutProviderNetwork(async () => {
    const current = await state(ctx);
    const app = ctx.live.createApplication();

    try {
      const accounting = await app.observations.exportAccounting(false);
      const inspections = await app.observations.inspect();
      const executions = [];
      const seen = new Set<string>();

      for (const inspection of inspections) {
        const id = inspection.correlation.executionId;
        const attempt = current.attempts.find(
          (row) => row.requestId === inspection.correlation.requestId,
        );

        assert.ok(
          id && attempt && !seen.has(attempt.requestId),
          'Unexpected or duplicate execution',
        );
        if (attempt.result.outcome !== 'UNKNOWN') assert.equal(inspection.traceIntegrity, 'VALID');

        seen.add(attempt.requestId);
        executions.push({
          inspection,
          events: await app.observations.readEvents(id),
          generatorTranscripts: await app.observations.readGeneratorTranscripts(id),
          originalPosition: attempt.position,
          retryIndex: 1,
        });
      }

      const unreconciled = current.attempts.filter((row) => !seen.has(row.requestId));

      assert.ok(unreconciled.every((row) => row.result.outcome === 'UNKNOWN'));

      const priorInput = ctx.prior.combinedAccounting.input;
      const combined = combineAccounting(priorInput, accounting.input);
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
      const revised = projectPrimary(ctx.prior.primary, current.attempts, true);
      const selections = current.attempts.map((attempt) => {
        const original = ctx.prior.primary.operations[attempt.position - 1];

        assert.ok(original);

        const previousRetries = ctx.prior.retries.filter(
          (raw) =>
            raw &&
            typeof raw === 'object' &&
            'position' in raw &&
            raw.position === attempt.position,
        ).length;

        return {
          ...attempt,
          scheduledRequestId: original.requestId,
          originalParentId: original.parentId,
          absoluteOperationalAttemptOrdinal: previousRetries + 1,
          analysisRole: 'AMENDED_PRIMARY_SELECTED_REGARDLESS_OF_OUTCOME',
          originalResult: original.result,
        };
      });
      const result = {
        schemaVersion: 'exp-03-primary-retry-v1-report-v1',
        primaryAnalysisVersion: decision.primaryAnalysisVersion,
        primary: revised,
        originalPrimary: ctx.prior.primary,
        primarySelections: selections,
        historicalSecondaryRetries: ctx.prior.retries,
        state: current,
        accounting,
        combinedAccounting: { input: combined, aggregate: aggregateAccounting(combined) },
        segmentOpenai: summarize(accounting.input),
        combinedOpenai: summarize(combined),
        executions,
        unreconciled,
        providerCallsByReporter: 0,
      };

      await publishJson(resolve(evidenceDirectory, 'report.json'), result);
      console.log(
        JSON.stringify(
          {
            next: current.next,
            selectedPrimaryReplacements: selections.length,
            segmentOpenai: result.segmentOpenai,
            combinedOpenai: result.combinedOpenai,
          },
          null,
          2,
        ),
      );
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
);

const ctx = await context();

if (action === 'prepare') {
  await mkdir(directory, { recursive: false, mode: 0o700 });
  await mkdir(journalDirectory, { mode: 0o700 });
  await mkdir(evidenceDirectory, { recursive: false, mode: 0o700 });
  await publishJson(resolve(directory, 'manifest.json'), ctx.stable);
  await publishJson(resolve(evidenceDirectory, 'manifest.json'), ctx.stable);
  await publishJson(resolve(evidenceDirectory, 'decision.json'), decision);
  await publishJson(resolve(evidenceDirectory, 'server-config.json'), ctx.live.snapshot);
  console.log(JSON.stringify({ status: 'PREPARED_WITHOUT_INFERENCE', providerCalls: 0 }));
} else {
  assert.deepEqual(
    await readJson(resolve(directory, 'manifest.json')),
    ctx.stable,
    'Batch source/config/checkpoint drift',
  );

  if (action === 'preflight') console.log(JSON.stringify(await preflight(ctx), null, 2));
  else if (action === 'execute') await execute(ctx);
  else await report(ctx);
}
