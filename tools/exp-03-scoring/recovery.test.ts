import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { hash } from '@eval02/package';

import { manualRetryScope, orbitExecution } from './provider.ts';
import {
  assertRecoveryDispatch,
  assertRecoveryPlan,
  recoveryAttemptCounts,
  recoveryPlanMetadata,
  verifyRecovery,
} from './recovery.ts';
import { inspectEvents } from './session-audit.ts';

const ids = Array.from({ length: 71 }, (_, i) => `${String(i).padStart(64, '0')}-generate`);

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'exp03-recovery-test-'));
  const original = join(root, 'original');
  const workspace = join(root, 'workspace');
  await mkdir(original);
  await mkdir(join(workspace, 'sessions'), { recursive: true });
  const originalFiles: Record<string, string> = {};
  const baselineFiles: Record<string, string> = {};
  const originalResults: Record<string, string> = {};

  for (let index = 0; index < 4; index++) {
    const id = index === 3 ? `${'f'.repeat(64)}-generate` : ids[index]!;
    const message = 'stream disconnected before completion: Transport error: timeout';
    const events = [
      { type: 'thread.started', thread_id: `synthetic-${index}` },
      { type: 'error', message },
      { type: 'turn.failed', error: { message } },
    ]
      .map((value) => JSON.stringify(value))
      .join('\n');
    const result = {
      taskId: id,
      status: 'FAILED',
      exitCode: 1,
      timedOut: false,
      ...inspectEvents(events),
      eventsSha256: hash(events),
      stderrSha256: hash(''),
      responseSha256: hash(''),
    };
    const files = {
      'plan.json': '{}',
      'result.json': JSON.stringify(result),
      'events.jsonl': events,
      'stderr.log': '',
      'response.json': '',
    };

    for (const [suffix, contents] of Object.entries(files)) {
      const name = `${id}.${suffix}`;
      await writeFile(join(original, name), contents);
      originalFiles[name] = hash(contents);
      if (index === 3) {
        await writeFile(join(workspace, 'sessions', name), contents);
        baselineFiles[name] = hash(contents);
      }
    }
    if (index < 3) originalResults[id] = hash(JSON.stringify(result));
  }

  const manualRetry = {
    schemaVersion: 'exp-03-manual-retry-authorization-v1',
    recoveryCohortId: 'exp-03-judge-orbit-batch03-recovery-v1',
    maximumAttemptsPerRetriedTask: 2,
    preserveOriginalArtifacts: true,
    automaticRetries: 0,
    selectionPolicy: 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
    originalResults,
  };
  const priorAuditPath = join(root, 'prior-audit.json');
  const priorAudit = JSON.stringify({
    bindings: {
      sessionFiles: Object.fromEntries(
        Object.entries(originalFiles).map(([name, digest]) => [join(original, name), digest]),
      ),
    },
  });
  await writeFile(priorAuditPath, priorAudit);
  const priorReceiptPath = join(root, 'prior-receipt.json');
  const priorReceipt = JSON.stringify({ auditPath: priorAuditPath, auditSha256: hash(priorAudit) });
  await writeFile(priorReceiptPath, priorReceipt);

  const authority = {
    priorReceiptPath,
    priorReceiptSha256: hash(priorReceipt),
    schemaVersion: 'exp-03-judge-provider-amendment-v1',
    cohortId: 'exp-03-judge-orbit-v1',
    model: 'gpt-6.1-sol',
    reasoningEffort: 'medium',
    maximumConcurrentSessions: 3,
    clientRequestRetries: 0,
    clientStreamRetries: 0,
    modelFallback: false,
    purchasedCreditsAllowed: false,
    sourceConfigPath: '/home/user/.codex/config.toml',
    sourceConfigSha256: 'b'.repeat(64),
    provider: {
      id: 'orbit',
      name: 'Mampu Orbit',
      base_url: 'https://orbit.digitalcommunitylabs.com/api/v1',
      env_key: 'ORBIT_API_KEY',
      wire_api: 'responses',
    },
    batch: 3,
    operatorRetries: 3,
    maximumNewSessions: 71,
    exportManifestSha256: 'a'.repeat(64),
    authorizedTaskIds: ids,
    manualRetry,
  };
  const authorityPath = join(root, 'authorization.json');
  const contents = JSON.stringify(authority);
  await writeFile(authorityPath, contents);
  const metadata = {
    schemaVersion: 'exp-03-judge-recovery-workspace-v1',
    exportManifestSha256: 'a'.repeat(64),
    authorizationPath: authorityPath,
    authorizationSha256: hash(contents),
    originalSessionDirectory: original,
    originalFiles,
    baselineFiles,
  };
  await writeFile(join(workspace, 'recovery.json'), JSON.stringify(metadata));

  return { root, original, workspace, authority, metadata, authorityPath };
}

await test('Recovery binds three preserved failures, marks only their second attempts, and rejects other retries', async () => {
  const data = await fixture();

  try {
    const recovery = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(recovery);
    assert.equal(recovery.retries.size, 3);
    assert.equal(recovery.originalResults.size, 4);
    const retried: Record<string, unknown> = {
      taskId: ids[0],
      retry: true,
      ...recoveryPlanMetadata(ids[0]!, recovery),
    };
    const first: Record<string, unknown> = {
      taskId: ids[3],
      retry: false,
      ...recoveryPlanMetadata(ids[3]!, recovery),
    };

    assertRecoveryPlan(retried, recovery);
    assertRecoveryPlan(first, recovery);
    assert.equal(retried.attemptNumber, 2);
    assert.equal(first.attemptNumber, 1);
    assert.throws(() =>
      assertRecoveryPlan({ ...retried, priorResultSha256: 'b'.repeat(64) }, recovery),
    );
    assert.throws(() => assertRecoveryPlan({ ...first, retry: true }, recovery));
    assert.throws(() => assertRecoveryPlan(retried, null));
    assert.throws(() => recoveryPlanMetadata(`${'e'.repeat(64)}-generate`, recovery));
    assert.throws(() =>
      manualRetryScope({ ...data.authority.manualRetry, automaticRetries: 1 }, ids),
    );
    assert.throws(() => manualRetryScope(data.authority.manualRetry, ids.slice(1)));
  } finally {
    await rm(data.root, { recursive: true, force: true });
  }
});

await test('Recovery rejects mutated originals, copied baseline, and authority hash before dispatch', async () => {
  for (const target of ['original', 'baseline', 'authority']) {
    const data = await fixture();

    try {
      const baseline = Object.keys(data.metadata.baselineFiles)[0]!;
      const path =
        target === 'authority'
          ? data.authorityPath
          : target === 'original'
            ? join(data.original, `${ids[0]}.result.json`)
            : join(data.workspace, 'sessions', baseline);
      const contents = await readFile(path);
      await writeFile(path, Buffer.concat([contents, Buffer.from(' ')]));

      await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));
    } finally {
      await rm(data.root, { recursive: true, force: true });
    }
  }
});

await test('A later batch preserves recovery lineage without extending retry authority', async () => {
  const data = await fixture();

  try {
    const recovery = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(recovery);
    const laterId = `${'e'.repeat(64)}-generate`;
    const execution = orbitExecution({
      ...data.authority,
      manualRetry: undefined,
      operatorRetries: 0,
      batch: 4,
      maximumNewSessions: 1,
      authorizedTaskIds: [laterId],
    });
    const manual = orbitExecution(data.authority);

    assertRecoveryDispatch(execution, recovery, 'c'.repeat(64));
    assertRecoveryPlan({ taskId: laterId, retry: false }, recovery);
    assertRecoveryDispatch(manual, recovery, recovery.authoritySha256);

    assert.throws(() => assertRecoveryDispatch(manual, null, recovery.authoritySha256));
    assert.throws(() => assertRecoveryDispatch(manual, recovery, 'c'.repeat(64)));
    for (const oldId of [ids[0]!, ids[3]!, `${'f'.repeat(64)}-generate`]) {
      assert.throws(() =>
        assertRecoveryDispatch({ ...execution, taskIds: [oldId] }, recovery, 'c'.repeat(64)),
      );
    }
    assert.throws(() => assertRecoveryPlan({ taskId: laterId, retry: true }, recovery));
    assert.throws(() => recoveryPlanMetadata(laterId, recovery));

    const sessionFiles = new Set([
      `${'f'.repeat(64)}-generate.result.json`,
      `${ids[0]}.result.json`,
      `${ids[3]}.result.json`,
      `${laterId}.result.json`,
      `${ids[1]}.plan.json`,
    ]);
    const counts = recoveryAttemptCounts(recovery, sessionFiles);

    assert.deepEqual(counts, {
      originalTerminalAttempts: 4,
      newTerminalAttempts: 3,
      actualTerminalAttempts: 7,
    });
  } finally {
    await rm(data.root, { recursive: true, force: true });
  }
});
