import assert from 'node:assert/strict';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { publishJson } from '@/shared/files';
import { loadBatchBudget } from '../exp-03/batch-budget.ts';
import { withoutProviderNetwork } from '../exp-03/network.ts';
import { loadPrepared, mainDirectory } from '../exp-03/preparation.ts';
import { digest, jsonHash } from '../exp-03/provenance.ts';
import { readMainProgress } from '../exp-03/runtime.ts';
import { readJournal } from '../exp-03-resume-v1/journal.ts';
import { budgetAfter, nextTask } from '../exp-03-resume-v1/state.ts';
import { loadTimeoutConfiguration } from './live.ts';

const directory = 'research/experiments/exp-03-main-v1/timeout-60s-amendment-20261218';
const priorDirectory = 'artifacts/exp-03/exp-03-main-v1-financial-retry-v1';
const priorArchive = 'research/experiments/exp-03-main-v1/batch-03-amendment-20261218';
const decision = {
  schemaVersion: 'exp-03-timeout-amendment-v2',
  authority: 'PROJECT_RESEARCHER_USER',
  authorizedDate: '2026-12-18',
  instructionVerbatim: 'Tolong amandemen kembali, tingkatkan timeout ke 60 detik',
  amendmentId: 'exp-03-main-v1-timeout-60s-v2',
  change: { parameter: 'OPENAI_TIMEOUT_MS', before: 30000, after: 60000 },
  appliesTo: 'ALL_MODES_AND_OPENAI_OPERATIONS_IN_REMAINING_BATCH_3_POSITIONS_230_TO_300',
  operationDeadlineMs: 120000,
  retryAllowanceReset: false,
  historicalUnknownChargeExceptionExtended: false,
  existingFinancialAndRetryPoliciesRetained: true,
  additionalPaidDispatchByThisCommand: false,
};

function object(value: unknown): Record<string, unknown> {
  assert.ok(value && typeof value === 'object' && !Array.isArray(value));

  return value as Record<string, unknown>;
}

async function bindings(path: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};

  for (const entry of (await readdir(path, { withFileTypes: true })).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const child = resolve(path, entry.name);

    if (entry.isDirectory()) Object.assign(result, await bindings(child));
    else {
      assert.ok(entry.isFile());

      result[child] = digest(await readFile(child));
    }
  }

  return result;
}

async function verifyBindings(raw: unknown): Promise<void> {
  for (const [path, hash] of Object.entries(object(raw))) {
    assert.equal(typeof hash, 'string');
    assert.equal(digest(await readFile(path)), hash, `Previous binding drift: ${path}`);
  }
}

async function build() {
  const original = await loadPrepared();
  const config = await loadTimeoutConfiguration();
  const progress = await readMainProgress(resolve(mainDirectory, 'consumer'));

  assert.equal(progress.completed, 229);
  assert.equal(progress.uncertainInFlight, false);

  const prior: unknown = JSON.parse(
    await readFile(resolve(priorDirectory, 'manifest.json'), 'utf8'),
  );
  const manifest = object(prior);

  await verifyBindings(manifest.sourceBindings);
  await verifyBindings(manifest.originalMainBindings);

  const mainBindings = await bindings(mainDirectory);

  assert.deepEqual(mainBindings, manifest.originalMainBindings, 'Original main inventory changed');

  const journal = await readJournal(resolve(priorDirectory, 'journal'), jsonHash(prior));

  assert.equal(journal.length, 2, 'Unexpected additional retry or partial execution');

  const begin = journal[0]?.entry;
  const terminal = journal[1]?.entry;

  assert.ok(begin?.kind === 'BEGIN' && terminal?.kind === 'TERMINAL');
  assert.deepEqual(begin.task, terminal.task);
  assert.equal(begin.task.position, 229);
  assert.equal(begin.task.retryIndex, 1);
  assert.equal(begin.reservationMicroUsd, 81617);
  assert.equal(terminal.result.outcome, 'TIMEOUT');
  assert.equal(terminal.result.charges.openai, null);

  const starting = object(manifest.startingBudget);

  assert.deepEqual(starting, {
    knownBatchMicroUsd: 94516,
    knownCohortMicroUsd: 950865,
    heldBatchMicroUsd: 81617,
    heldCohortMicroUsd: 81617,
  });

  const attempt = {
    ...begin.task,
    reservationMicroUsd: begin.reservationMicroUsd,
    result: terminal.result,
  };
  const budget = budgetAfter(
    {
      knownBatchMicroUsd: 94516,
      knownCohortMicroUsd: 950865,
      heldBatchMicroUsd: 81617,
      heldCohortMicroUsd: 81617,
    },
    attempt,
  );
  const priorState = nextTask([attempt]);
  const grant = await loadBatchBudget(resolve(mainDirectory, 'budget-approvals'), original.plan, 3);

  assert.deepEqual(priorState, { kind: 'HOLD', reason: 'NEW_UNKNOWN_OPENAI_CHARGE' });
  assert.equal(grant.limitMicroUsd, 5000000);
  assert.equal(grant.cohortLimitMicroUsd, 20000000);
  assert.equal(config.snapshot.openAi.timeoutMs, 60000);
  assert.equal(original.live.snapshot.openAi.timeoutMs, 30000);

  return {
    schemaVersion: 'exp-03-timeout-configuration-preparation-v2',
    status: 'CONFIGURATION_PREPARED_FINANCIAL_HOLD',
    decision,
    planSha256: jsonHash(original.plan),
    priorManifestSha256: jsonHash(prior),
    sourceBindings: await bindings('tools/exp-03-timeout-v2'),
    protectedMainBindings: mainBindings,
    protectedPriorSegmentBindings: await bindings(priorDirectory),
    protectedPriorArchiveBindings: await bindings(priorArchive),
    protectedPriorSourceBindings: await bindings('tools/exp-03-resume-v1'),
    runtimeConfiguration: config.snapshot,
    originalEffectiveConfigSha256: original.live.effectiveConfigSha256,
    amendedEffectiveConfigSha256: config.effectiveConfigSha256,
    allowedConfigurationDifferences: ['app.observationDirectory', 'openAi.timeoutMs'],
    frozenVerification: original.evidence,
    progress,
    remainingBatchPositions: { first: 230, last: 300, count: 71 },
    usedRetryPosition229: { used: 1, allowed: 1, remaining: 0 },
    financial: {
      budget,
      batchCapMicroUsd: grant.limitMicroUsd,
      cohortCapMicroUsd: grant.cohortLimitMicroUsd,
      budgetApprovalSha256: grant.sha256,
      unknownMainOpenaiAttempts: 2,
      actualOpenaiTotalUsd: null,
      priorState,
    },
    paidDispatchReady: false,
    providerCalls: 0,
    liveIndexChecked: false,
  };
}

const [action, ...extra] = process.argv.slice(2);

assert.ok(
  (action === 'prepare' || action === 'verify') && extra.length === 0,
  'Use prepare | verify; this configuration amendment does not dispatch inference',
);

await withoutProviderNetwork(async () => {
  const prepared = await build();

  if (action === 'prepare') {
    await mkdir(directory, { recursive: false, mode: 0o700 });
    await publishJson(resolve(directory, 'decision.json'), decision);
    await publishJson(resolve(directory, 'server-config.json'), prepared.runtimeConfiguration);
    await publishJson(resolve(directory, 'manifest.json'), prepared);
  } else {
    const saved: unknown = JSON.parse(await readFile(resolve(directory, 'manifest.json'), 'utf8'));

    assert.deepEqual(saved, prepared, 'Amendment config, source or checkpoint changed');
  }

  console.log(
    JSON.stringify(
      {
        status: prepared.status,
        providerTimeoutMs: 60000,
        effectiveConfigSha256: prepared.amendedEffectiveConfigSha256,
        operationDeadlineMs: 120000,
        paidDispatchReady: false,
        retainedReservationMicroUsd: prepared.financial.budget.heldCohortMicroUsd,
        originalMainFileCount: Object.keys(prepared.protectedMainBindings).length,
        frozenBindingsVerified: prepared.frozenVerification.authoritativeContentBindingsVerified,
        providerCalls: 0,
        directory,
      },
      null,
      2,
    ),
  );
});
