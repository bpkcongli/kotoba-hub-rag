import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { hash, readJson } from '@eval02/package';

import { object } from '../exp-03-human-review/sources.ts';
import { attemptSuffixes } from './attempts.ts';
import { auditEvents, type inspectEvents } from './session-audit.ts';
import { manualRetryScope, orbitExecution } from './provider.ts';

interface PreservedAttempt {
  readonly path: string;
  readonly sha256: string;
  readonly sessionReference: string;
}

export interface Recovery {
  readonly path: string;
  readonly sha256: string;
  readonly authorityPath: string;
  readonly authoritySha256: string;
  readonly taskIds: string[];
  readonly cohortId: string;
  readonly originalDirectory: string;
  readonly originalResults: Map<string, Record<string, unknown>>;
  readonly retries: Map<string, PreservedAttempt>;
  readonly previousRecovery: Recovery | null;
}

export async function verifyRecovery(
  scoringDirectory: string,
  exportManifestSha256: string,
  ancestors: ReadonlySet<string> = new Set(),
): Promise<Recovery | null> {
  const directory = resolve(scoringDirectory);
  assert.ok(!ancestors.has(directory), 'Cyclic recovery lineage');
  assert.ok(ancestors.size < 6, 'Only the six authorized recovery layers are supported');
  const path = resolve(scoringDirectory, 'recovery.json');
  let bytes: Buffer;

  try {
    bytes = await readFile(path);
  } catch (error) {
    if (object(error).code === 'ENOENT') return null;
    throw error;
  }

  const metadata = object(JSON.parse(bytes.toString('utf8')));
  const batch18Second = metadata.schemaVersion === 'exp-03-judge-recovery-workspace-v6';
  const batch18 = batch18Second || metadata.schemaVersion === 'exp-03-judge-recovery-workspace-v5';
  const batch07 = metadata.schemaVersion === 'exp-03-judge-recovery-workspace-v4';
  const latest = metadata.schemaVersion === 'exp-03-judge-recovery-workspace-v3';
  const nested =
    batch18 || batch07 || latest || metadata.schemaVersion === 'exp-03-judge-recovery-workspace-v2';
  assert.ok(nested || metadata.schemaVersion === 'exp-03-judge-recovery-workspace-v1');
  assert.equal(metadata.exportManifestSha256, exportManifestSha256);
  const authorityPath = String(metadata.authorizationPath);
  const authorityBytes = await readFile(authorityPath);
  assert.equal(hash(authorityBytes), metadata.authorizationSha256);
  const authority = object(JSON.parse(authorityBytes.toString('utf8')));
  orbitExecution(authority);
  assert.equal(authority.exportManifestSha256, exportManifestSha256);
  assert.ok(Array.isArray(authority.authorizedTaskIds));
  const taskIds = authority.authorizedTaskIds.map(String);
  assert.equal(new Set(taskIds).size, taskIds.length);
  assert.equal(taskIds.length, authority.maximumNewSessions);
  const retry = manualRetryScope(authority.manualRetry, taskIds);
  assert.ok(retry);
  assert.equal(authority.operatorRetries, batch18 ? 1 : batch07 ? 2 : 3);
  assert.equal(authority.batch, batch18 ? 18 : batch07 ? 7 : nested ? 5 : 3);
  assert.equal(retry.batch, authority.batch);
  assert.equal(
    retry.cohortId,
    batch18Second
      ? 'exp-03-judge-orbit-batch18-recovery-v2'
      : batch18
        ? 'exp-03-judge-orbit-batch18-recovery-v1'
        : batch07
          ? 'exp-03-judge-orbit-batch07-recovery-v1'
          : latest
            ? 'exp-03-judge-orbit-batch05-recovery-v2'
            : nested
              ? 'exp-03-judge-orbit-batch05-recovery-v1'
              : 'exp-03-judge-orbit-batch03-recovery-v1',
  );

  const previousRecovery = nested
    ? await verifyRecovery(
        String(metadata.previousScoringDirectory),
        exportManifestSha256,
        new Set([...ancestors, directory]),
      )
    : null;
  if (nested) {
    assert.ok(previousRecovery, 'Batch05 recovery must retain batch03 recovery lineage');
    assert.equal(
      previousRecovery.cohortId,
      batch18Second
        ? 'exp-03-judge-orbit-batch18-recovery-v1'
        : batch18
          ? 'exp-03-judge-orbit-batch07-recovery-v1'
          : batch07
            ? 'exp-03-judge-orbit-batch05-recovery-v2'
            : latest
              ? 'exp-03-judge-orbit-batch05-recovery-v1'
              : 'exp-03-judge-orbit-batch03-recovery-v1',
    );
    assert.equal(previousRecovery.sha256, metadata.previousRecoverySha256);
  }

  const originalDirectory = resolve(String(metadata.originalSessionDirectory));
  const sessionDirectory = resolve(scoringDirectory, 'sessions');
  assert.notEqual(originalDirectory, sessionDirectory);
  if (nested) {
    assert.equal(originalDirectory, resolve(String(metadata.previousScoringDirectory), 'sessions'));
  }
  const originalFiles = object(metadata.originalFiles);
  const baselineFiles = object(metadata.baselineFiles);
  const priorReceiptBytes = await readFile(String(authority.priorReceiptPath));
  assert.equal(hash(priorReceiptBytes), authority.priorReceiptSha256);
  const priorReceipt = object(JSON.parse(priorReceiptBytes.toString('utf8')));
  const priorAuditBytes = await readFile(String(priorReceipt.auditPath));
  assert.equal(hash(priorAuditBytes), priorReceipt.auditSha256);
  const priorAudit = object(JSON.parse(priorAuditBytes.toString('utf8')));
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(originalFiles).map(([name, digest]) => [
        resolve(originalDirectory, name),
        digest,
      ]),
    ),
    object(object(priorAudit.bindings).sessionFiles),
  );
  const originalNames = (await readdir(originalDirectory))
    .filter((name) => attemptSuffixes.some((suffix) => name.endsWith(`.${suffix}`)))
    .sort();
  assert.deepEqual(Object.keys(originalFiles).sort(), originalNames);

  for (const [name, digest] of Object.entries(originalFiles)) {
    assert.ok(!name.includes('/') && !name.includes('\\'));
    assert.equal(hash(await readFile(resolve(originalDirectory, name))), digest);
  }

  const retries = new Map<string, PreservedAttempt>();
  const originalResults = new Map<string, Record<string, unknown>>();

  for (const name of originalNames.filter((name) => name.endsWith('.result.json'))) {
    const id = name.slice(0, -'.result.json'.length);
    const result = object(await readJson(resolve(originalDirectory, name)));
    assert.equal(result.taskId, id);
    originalResults.set(id, result);

    if (!(id in retry.originals)) continue;

    assert.equal(originalFiles[name], retry.originals[id]);
    assert.equal(result.status, 'FAILED');
    assert.equal(result.timedOut, false);
    const audit = await auditEvents(resolve(originalDirectory, `${id}.events.jsonl`));
    assert.equal(audit.threadCount, 1);
    assert.ok(audit.sessionReference);
    assert.equal(audit.externalToolEvents, 0);
    for (const key of [
      'threadCount',
      'sessionReference',
      'completedTurns',
      'externalToolEvents',
      'errorEvents',
    ] as const) {
      assert.equal(result[key], audit[key]);
    }
    for (const [suffix, key] of [
      ['events.jsonl', 'eventsSha256'],
      ['stderr.log', 'stderrSha256'],
      ['response.json', 'responseSha256'],
    ] as const) {
      assert.equal(
        hash(await readFile(resolve(originalDirectory, `${id}.${suffix}`))),
        result[key],
      );
    }
    const events = (await readFile(resolve(originalDirectory, `${id}.events.jsonl`), 'utf8'))
      .split('\n')
      .filter(Boolean)
      .map((line) => object(JSON.parse(line)));

    const messages = events
      .filter((row) => ['error', 'turn.failed'].includes(String(row.type)))
      .map((event) => String((event.type === 'error' ? event : object(event.error)).message));

    assertAuthorizedRetryOriginal(result, audit, messages, retry.cohortId);

    retries.set(id, {
      path: resolve(originalDirectory, name),
      sha256: String(originalFiles[name]),
      sessionReference: audit.sessionReference,
    });
  }

  assert.equal(retries.size, batch18 ? 1 : batch07 ? 2 : 3);
  const expectedBaseline = originalNames.filter(
    (name) => ![...retries.keys()].some((id) => name.startsWith(`${id}.`)),
  );
  assert.deepEqual(Object.keys(baselineFiles).sort(), expectedBaseline);

  for (const name of expectedBaseline) {
    assert.equal(baselineFiles[name], originalFiles[name]);
    assert.equal(hash(await readFile(resolve(sessionDirectory, name))), baselineFiles[name]);
  }

  for (const id of taskIds.filter((id) => !retries.has(id))) {
    assert.ok(
      !originalNames.some((name) => name.startsWith(`${id}.`)),
      'Task was already attempted',
    );
  }

  return {
    path,
    sha256: hash(bytes),
    authorityPath,
    authoritySha256: hash(authorityBytes),
    taskIds,
    cohortId: retry.cohortId,
    originalDirectory,
    originalResults,
    retries,
    previousRecovery,
  };
}

export function assertAuthorizedRetryOriginal(
  result: Record<string, unknown>,
  audit: ReturnType<typeof inspectEvents>,
  messages: readonly string[],
  cohortId: string,
) {
  const latest = cohortId === 'exp-03-judge-orbit-batch05-recovery-v2';
  assert.equal(result.status, 'FAILED');
  assert.equal(result.timedOut, false);
  assert.notEqual(result.retry, true, 'An already retried result cannot receive attempt three');
  assert.equal(audit.threadCount, 1);
  assert.ok(audit.sessionReference);
  assert.equal(audit.externalToolEvents, 0);
  assert.equal(messages.length, audit.errorEvents);

  if (
    cohortId === 'exp-03-judge-orbit-batch18-recovery-v1' ||
    cohortId === 'exp-03-judge-orbit-batch18-recovery-v2'
  ) {
    assert.equal(result.retry, false);
    if (cohortId === 'exp-03-judge-orbit-batch18-recovery-v2') {
      assert.equal(result.attemptNumber, 1);
      assert.equal(result.recoveryCohortId, 'exp-03-judge-orbit-batch18-recovery-v1');
    } else {
      assert.equal(result.attemptNumber, undefined);
    }
    assert.equal(result.exitCode, 1);
    assert.equal(result.strictImportError, null);
    assert.equal(audit.completedTurns, 0);
    assert.equal(audit.errorEvents, 2);
    assert.deepEqual(messages, [
      'stream disconnected before completion: Transport error: network error: error decoding response body',
      'stream disconnected before completion: Transport error: network error: error decoding response body',
    ]);

    return;
  }

  if (cohortId === 'exp-03-judge-orbit-batch07-recovery-v1') {
    assert.equal(result.retry, false);
    assert.equal(result.attemptNumber, undefined);
    assert.equal(result.exitCode, 0);
    assert.equal(audit.completedTurns, 1);
    assert.match(String(result.responseSha256), /^[a-f0-9]{64}$/u);

    if (audit.errorEvents === 0) {
      assert.equal(result.strictImportError, 'Response Codex tidak sesuai schema strict');
    } else {
      assert.equal(audit.errorEvents, 1);
      assert.equal(result.strictImportError, null);
      assert.deepEqual(messages, [
        'Reconnecting... waiting for network (Connection failed: error sending request)',
      ]);
    }

    return;
  }

  if (latest) {
    assert.equal(result.attemptNumber, 1);
    if (result.exitCode === 0) {
      assert.equal(audit.completedTurns, 1);
      assert.equal(audit.errorEvents, 0);
      assert.equal(result.strictImportError, 'Response Codex tidak sesuai schema strict');
      assert.match(String(result.responseSha256), /^[a-f0-9]{64}$/u);
      return;
    }

    assert.equal(result.exitCode, 1);
    assert.equal(audit.completedTurns, 0);
    assert.ok(audit.errorEvents === 2 || audit.errorEvents === 3);
    assert.equal(
      messages.filter(
        (message) => message === 'stream disconnected before completion: error sending request',
      ).length,
      2,
    );
    assert.ok(
      messages.every(
        (message) =>
          message === 'stream disconnected before completion: error sending request' ||
          message ===
            'Reconnecting... waiting for network (Connection failed: error sending request)',
      ),
    );
    return;
  }

  assert.equal(result.exitCode, 1);
  assert.equal(audit.completedTurns, 0);
  assert.equal(audit.errorEvents, 2);
  assert.ok(
    messages.every(
      (message) =>
        message === 'stream disconnected before completion: Transport error: timeout' ||
        (cohortId === 'exp-03-judge-orbit-batch05-recovery-v1' && message === 'request timed out'),
    ),
  );
}

export function preservedRecoveryAttempts(recovery: Recovery): PreservedAttempt[] {
  return [
    ...(recovery.previousRecovery ? preservedRecoveryAttempts(recovery.previousRecovery) : []),
    ...recovery.retries.values(),
  ];
}

export function assertRecoveryDispatch(
  execution: ReturnType<typeof orbitExecution>,
  recovery: Recovery | null,
  authoritySha256: string,
) {
  if (execution.manualRetry) {
    assert.ok(recovery, 'Manual retries require a verified recovery workspace');
    assert.equal(recovery.authoritySha256, authoritySha256);
    return;
  }

  if (!recovery) return;

  for (const id of execution.taskIds) {
    assert.ok(!recovery.taskIds.includes(id), 'Recovery tasks require their original authority');
    assert.ok(!recovery.originalResults.has(id), 'No new authority may redispatch an old task');
  }
}

export function recoveryAttemptCounts(recovery: Recovery, sessionFiles: ReadonlySet<string>) {
  const newTerminalAttempts = [...sessionFiles].filter((name) => {
    if (!name.endsWith('.result.json')) return false;

    const id = name.slice(0, -'.result.json'.length);

    return !recovery.originalResults.has(id) || recovery.retries.has(id);
  }).length;

  const additionalHistoricalAttempts = recovery.previousRecovery
    ? preservedRecoveryAttempts(recovery.previousRecovery).length
    : 0;

  return {
    originalTerminalAttempts: recovery.originalResults.size,
    newTerminalAttempts,
    ...(recovery.previousRecovery ? { additionalHistoricalAttempts } : {}),
    actualTerminalAttempts:
      recovery.originalResults.size + newTerminalAttempts + additionalHistoricalAttempts,
  };
}

export function recoveryPlanMetadata(
  id: string,
  recovery: Recovery | null,
): Record<string, unknown> {
  if (!recovery) return {};

  assert.ok(recovery.taskIds.includes(id), 'New task outside recovery authorization');
  const previous = recovery.retries.get(id);

  return {
    recoveryCohortId: recovery.cohortId,
    recoveryAuthorizationPath: recovery.authorityPath,
    recoveryAuthorizationSha256: recovery.authoritySha256,
    attemptNumber: previous ? 2 : 1,
    ...(previous ? { priorResultPath: previous.path, priorResultSha256: previous.sha256 } : {}),
  };
}

export function assertRecoveryPlan(plan: Record<string, unknown>, recovery: Recovery | null) {
  const id = String(plan.taskId);

  if (!recovery?.taskIds.includes(id)) {
    if (recovery?.previousRecovery) {
      assertRecoveryPlan(plan, recovery.previousRecovery);
      return;
    }

    assert.equal(plan.retry, false);
    assert.equal(plan.recoveryCohortId, undefined);
    return;
  }

  for (const [key, expected] of Object.entries(recoveryPlanMetadata(id, recovery))) {
    assert.deepEqual(plan[key], expected, `Recovery plan mismatch: ${key}`);
  }
  assert.equal(plan.retry, recovery.retries.has(id));
}
