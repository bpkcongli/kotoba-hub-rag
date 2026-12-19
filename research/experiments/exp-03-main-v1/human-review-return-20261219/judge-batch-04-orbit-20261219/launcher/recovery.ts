import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { hash, readJson } from '@eval02/package';

import { object } from '../exp-03-human-review/sources.ts';
import { attemptSuffixes } from './attempts.ts';
import { auditEvents } from './session-audit.ts';
import { manualRetryScope, orbitExecution } from './provider.ts';

export async function verifyRecovery(scoringDirectory: string, exportManifestSha256: string) {
  const path = resolve(scoringDirectory, 'recovery.json');
  let bytes: Buffer;

  try {
    bytes = await readFile(path);
  } catch (error) {
    if (object(error).code === 'ENOENT') return null;
    throw error;
  }

  const metadata = object(JSON.parse(bytes.toString('utf8')));
  assert.equal(metadata.schemaVersion, 'exp-03-judge-recovery-workspace-v1');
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
  assert.equal(authority.operatorRetries, 3);
  assert.equal(authority.batch, 3);

  const originalDirectory = resolve(String(metadata.originalSessionDirectory));
  const sessionDirectory = resolve(scoringDirectory, 'sessions');
  assert.notEqual(originalDirectory, sessionDirectory);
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

  const retries = new Map<string, { path: string; sha256: string; sessionReference: string }>();
  const originalResults = new Map<string, Record<string, unknown>>();

  for (const name of originalNames.filter((name) => name.endsWith('.result.json'))) {
    const id = name.slice(0, -'.result.json'.length);
    const result = object(await readJson(resolve(originalDirectory, name)));
    assert.equal(result.taskId, id);
    originalResults.set(id, result);

    if (!(id in retry.originals)) continue;

    assert.equal(originalFiles[name], retry.originals[id]);
    assert.equal(result.status, 'FAILED');
    assert.equal(result.exitCode, 1);
    assert.equal(result.timedOut, false);
    const audit = await auditEvents(resolve(originalDirectory, `${id}.events.jsonl`));
    assert.equal(audit.threadCount, 1);
    assert.ok(audit.sessionReference);
    assert.equal(audit.completedTurns, 0);
    assert.equal(audit.externalToolEvents, 0);
    assert.equal(audit.errorEvents, 2);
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

    for (const event of events.filter((row) =>
      ['error', 'turn.failed'].includes(String(row.type)),
    )) {
      const payload = event.type === 'error' ? event : object(event.error);
      assert.equal(
        payload.message,
        'stream disconnected before completion: Transport error: timeout',
      );
    }

    retries.set(id, {
      path: resolve(originalDirectory, name),
      sha256: String(originalFiles[name]),
      sessionReference: audit.sessionReference,
    });
  }

  assert.equal(retries.size, 3);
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
  };
}

export type Recovery = NonNullable<Awaited<ReturnType<typeof verifyRecovery>>>;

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

  return {
    originalTerminalAttempts: recovery.originalResults.size,
    newTerminalAttempts,
    actualTerminalAttempts: recovery.originalResults.size + newTerminalAttempts,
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
    assert.equal(plan.retry, false);
    assert.equal(plan.recoveryCohortId, undefined);
    return;
  }

  for (const [key, expected] of Object.entries(recoveryPlanMetadata(id, recovery))) {
    assert.deepEqual(plan[key], expected, `Recovery plan mismatch: ${key}`);
  }
  assert.equal(plan.retry, recovery.retries.has(id));
}
