import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm, readdir, copyFile } from 'node:fs/promises';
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
  preservedRecoveryAttempts,
  assertAuthorizedRetryOriginal,
  verifyRecovery,
} from './recovery.ts';
import { inspectEvents } from './session-audit.ts';
import { assertReconciledFailure } from './attempts.ts';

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

async function nestedFixture() {
  const prior = await fixture();
  const previous = await verifyRecovery(prior.workspace, 'a'.repeat(64));
  assert.ok(previous);

  for (const id of ids.slice(0, 3)) {
    const plan = { taskId: id, retry: true, ...recoveryPlanMetadata(id, previous) };

    for (const suffix of [
      'plan.json',
      'result.json',
      'events.jsonl',
      'stderr.log',
      'response.json',
    ]) {
      await writeFile(join(prior.workspace, 'sessions', `${id}.${suffix}`), JSON.stringify(plan));
    }
  }

  const retryIds = ['a', 'b', 'c'].map((letter) => `${letter.repeat(64)}-generate`);
  const newIds = Array.from(
    { length: 56 },
    (_, index) => `${String(index + 1000).padStart(64, '0')}-evaluate`,
  );
  const originalResults: Record<string, string> = {};

  for (const [index, id] of retryIds.entries()) {
    const message =
      index === 2
        ? 'request timed out'
        : 'stream disconnected before completion: Transport error: timeout';
    const events = [
      { type: 'thread.started', thread_id: `new-synthetic-${index}` },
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

    for (const [suffix, contents] of Object.entries({
      'plan.json': '{}',
      'result.json': JSON.stringify(result),
      'events.jsonl': events,
      'stderr.log': '',
      'response.json': '',
    })) {
      await writeFile(join(prior.workspace, 'sessions', `${id}.${suffix}`), contents);
    }
    originalResults[id] = hash(JSON.stringify(result));
  }

  const original = join(prior.workspace, 'sessions');
  const workspace = join(prior.root, 'nested');
  await mkdir(join(workspace, 'sessions'), { recursive: true });
  const originalFiles: Record<string, string> = {};
  const baselineFiles: Record<string, string> = {};

  for (const name of await readdir(original)) {
    originalFiles[name] = hash(await readFile(join(original, name)));
    if (!retryIds.some((id) => name.startsWith(`${id}.`))) {
      baselineFiles[name] = originalFiles[name]!;
      await copyFile(join(original, name), join(workspace, 'sessions', name));
    }
  }

  const auditPath = join(prior.root, 'nested-prior-audit.json');
  const audit = JSON.stringify({
    bindings: {
      sessionFiles: Object.fromEntries(
        Object.entries(originalFiles).map(([name, digest]) => [join(original, name), digest]),
      ),
    },
  });
  await writeFile(auditPath, audit);
  const receiptPath = join(prior.root, 'nested-prior-receipt.json');
  const receipt = JSON.stringify({ auditPath, auditSha256: hash(audit) });
  await writeFile(receiptPath, receipt);
  const authority = {
    ...prior.authority,
    batch: 5,
    maximumNewSessions: 59,
    authorizedTaskIds: [...retryIds, ...newIds],
    priorReceiptPath: receiptPath,
    priorReceiptSha256: hash(receipt),
    manualRetry: {
      ...prior.authority.manualRetry,
      recoveryCohortId: 'exp-03-judge-orbit-batch05-recovery-v1',
      originalResults,
    },
  };
  const authorityPath = join(prior.root, 'nested-authorization.json');
  const contents = JSON.stringify(authority);
  await writeFile(authorityPath, contents);
  const metadata = {
    schemaVersion: 'exp-03-judge-recovery-workspace-v2',
    exportManifestSha256: 'a'.repeat(64),
    authorizationPath: authorityPath,
    authorizationSha256: hash(contents),
    originalSessionDirectory: original,
    originalFiles,
    baselineFiles,
    previousScoringDirectory: prior.workspace,
    previousRecoverySha256: hash(await readFile(join(prior.workspace, 'recovery.json'))),
  };
  await writeFile(join(workspace, 'recovery.json'), JSON.stringify(metadata));

  return { prior, previous, workspace, authority, metadata, retryIds, newIds };
}

await test('Batch05 recovery preserves both generations of failed attempts and counts only actual calls', async () => {
  const data = await nestedFixture();

  try {
    const recovery = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(recovery);
    const execution = orbitExecution(data.authority);
    const second: Record<string, unknown> = {
      taskId: data.retryIds[0],
      retry: true,
      ...recoveryPlanMetadata(data.retryIds[0]!, recovery),
    };
    const first: Record<string, unknown> = {
      taskId: data.newIds[0],
      retry: false,
      ...recoveryPlanMetadata(data.newIds[0]!, recovery),
    };
    const historical = {
      taskId: ids[0],
      retry: true,
      ...recoveryPlanMetadata(ids[0]!, data.previous),
    };

    assertRecoveryDispatch(execution, recovery, recovery.authoritySha256);
    assertRecoveryPlan(second, recovery);
    assertRecoveryPlan(first, recovery);
    assertRecoveryPlan(historical, recovery);
    assert.equal(second.attemptNumber, 2);
    assert.equal(first.attemptNumber, 1);
    assert.equal(preservedRecoveryAttempts(recovery).length, 6);
    assert.throws(() => assertRecoveryPlan({ ...second, attemptNumber: 3 }, recovery));
    assert.throws(() =>
      assertRecoveryPlan({ ...historical, priorResultSha256: 'e'.repeat(64) }, recovery),
    );
    assert.throws(() => assertRecoveryDispatch(execution, recovery, data.previous.authoritySha256));

    const names = new Set(Object.keys(data.metadata.baselineFiles));
    assert.deepEqual(recoveryAttemptCounts(recovery, names), {
      originalTerminalAttempts: 7,
      newTerminalAttempts: 0,
      additionalHistoricalAttempts: 3,
      actualTerminalAttempts: 10,
    });
    for (const id of [...data.retryIds, data.newIds[0]!]) names.add(`${id}.result.json`);

    assert.deepEqual(recoveryAttemptCounts(recovery, names), {
      originalTerminalAttempts: 7,
      newTerminalAttempts: 4,
      additionalHistoricalAttempts: 3,
      actualTerminalAttempts: 14,
    });
  } finally {
    await rm(data.prior.root, { recursive: true, force: true });
  }
});

await test('Batch05 recovery rejects mismatched batch, missing lineage, and changed inherited authority', async () => {
  const data = await nestedFixture();

  try {
    assert.throws(() => orbitExecution({ ...data.authority, batch: 3 }));
    assert.throws(() =>
      orbitExecution({
        ...data.authority,
        manualRetry: {
          ...data.authority.manualRetry,
          recoveryCohortId: 'exp-03-judge-orbit-batch06-recovery-v1',
        },
      }),
    );
    const path = join(data.workspace, 'recovery.json');
    await writeFile(
      path,
      JSON.stringify({ ...data.metadata, previousRecoverySha256: 'f'.repeat(64) }),
    );

    await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));

    await writeFile(path, JSON.stringify(data.metadata));
    const inherited = await readFile(data.prior.authorityPath);
    await writeFile(data.prior.authorityPath, Buffer.concat([inherited, Buffer.from(' ')]));

    await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));
  } finally {
    await rm(data.prior.root, { recursive: true, force: true });
  }
});

await test('The second batch05 recovery accepts only its bound first-attempt validation/network failures', () => {
  const cohort = 'exp-03-judge-orbit-batch05-recovery-v2';
  const audit = inspectEvents(
    [{ type: 'thread.started', thread_id: 'schema-failure' }, { type: 'turn.completed' }]
      .map((value) => JSON.stringify(value))
      .join('\n'),
  );
  const schema = {
    ...audit,
    status: 'FAILED',
    retry: false,
    attemptNumber: 1,
    timedOut: false,
    exitCode: 0,
    strictImportError: 'Response Codex tidak sesuai schema strict',
    responseSha256: 'c'.repeat(64),
  };
  const message = 'stream disconnected before completion: error sending request';
  const waiting = 'Reconnecting... waiting for network (Connection failed: error sending request)';

  assertAuthorizedRetryOriginal(schema, audit, [], cohort);
  for (const changed of [
    { retry: true },
    { attemptNumber: 2 },
    { status: 'UNKNOWN' },
    { timedOut: true },
    { strictImportError: 'other' },
  ]) {
    assert.throws(() =>
      assertAuthorizedRetryOriginal({ ...schema, ...changed }, audit, [], cohort),
    );
  }
  assert.throws(() =>
    assertAuthorizedRetryOriginal(schema, audit, [], 'exp-03-judge-orbit-batch05-recovery-v1'),
  );

  for (const messages of [
    [message, message],
    [waiting, message, message],
  ]) {
    const networkAudit = inspectEvents(
      [
        { type: 'thread.started', thread_id: 'network-failure' },
        ...messages.map((value) => ({ type: 'error', message: value })),
      ]
        .map((value) => JSON.stringify(value))
        .join('\n'),
    );
    const result = { ...schema, ...networkAudit, exitCode: 1, strictImportError: null };

    assertAuthorizedRetryOriginal(result, networkAudit, messages, cohort);
    assert.throws(() =>
      assertAuthorizedRetryOriginal(
        result,
        networkAudit,
        messages.map(() => 'unrecognized error'),
        cohort,
      ),
    );
  }
});

await test('Three recovery generations preserve nine original failures without counting copied baseline again', async () => {
  const data = await nestedFixture();

  try {
    const recovery = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(recovery);
    const fresh = data.newIds.slice(3, 26);
    const newRetryIds = data.newIds.slice(0, 3);
    const originals = new Map(
      [...newRetryIds, ...Array.from({ length: 7 }, (_, index) => `old-${index}`)].map((id) => [
        id,
        {},
      ]),
    );
    const third = {
      ...recovery,
      previousRecovery: recovery,
      originalResults: originals,
      retries: new Map(
        newRetryIds.map((id, index) => [
          id,
          { path: `third-${index}`, sha256: 'a'.repeat(64), sessionReference: `third-${index}` },
        ]),
      ),
    };
    const names = new Set(
      [...originals.keys(), ...newRetryIds, ...fresh].map((id) => `${id}.result.json`),
    );

    assert.equal(preservedRecoveryAttempts(third).length, 9);
    assert.deepEqual(recoveryAttemptCounts(third, names), {
      originalTerminalAttempts: 10,
      newTerminalAttempts: 26,
      additionalHistoricalAttempts: 6,
      actualTerminalAttempts: 42,
    });
    const authority = {
      ...data.authority,
      maximumNewSessions: 26,
      authorizedTaskIds: data.authority.authorizedTaskIds.slice(0, 26),
      manualRetry: {
        ...data.authority.manualRetry,
        recoveryCohortId: 'exp-03-judge-orbit-batch05-recovery-v2',
      },
    };

    assert.equal(orbitExecution(authority).taskIds.length, 26);
    assert.throws(() => orbitExecution({ ...authority, batch: 3 }));
  } finally {
    await rm(data.prior.root, { recursive: true, force: true });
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

async function fourthLayerFixture() {
  const data = await nestedFixture();
  let previousWorkspace = data.workspace;
  let previousAuthority = data.authority;
  const retryIds = ['d', 'e'].map((letter) => `${letter.repeat(64)}-evaluate`);
  const freshIds = Array.from(
    { length: 49 },
    (_, index) => `${String(index + 2000).padStart(64, '0')}-normalize`,
  );

  for (const layer of [3, 4]) {
    const layerRetryIds = layer === 3 ? data.newIds.slice(0, 3) : retryIds;
    const newIds = layer === 3 ? data.newIds.slice(3, 26) : freshIds;
    const originalResults: Record<string, string> = {};

    for (const [index, id] of layerRetryIds.entries()) {
      const network = layer === 4 && index === 1;
      const events = [
        { type: 'thread.started', thread_id: `layer-${layer}-${index}` },
        ...(network
          ? [
              {
                type: 'error',
                message:
                  'Reconnecting... waiting for network (Connection failed: error sending request)',
              },
            ]
          : []),
        { type: 'turn.completed' },
      ]
        .map((event) => JSON.stringify(event))
        .join('\n');
      const result = {
        taskId: id,
        status: 'FAILED',
        exitCode: 0,
        retry: false,
        ...(layer === 3 ? { attemptNumber: 1 } : {}),
        timedOut: false,
        ...inspectEvents(events),
        strictImportError: network ? null : 'Response Codex tidak sesuai schema strict',
        eventsSha256: hash(events),
        stderrSha256: hash(''),
        responseSha256: hash('{}'),
      };

      for (const [suffix, contents] of Object.entries({
        'plan.json': '{}',
        'result.json': JSON.stringify(result),
        'events.jsonl': events,
        'stderr.log': '',
        'response.json': '{}',
      })) {
        await writeFile(join(previousWorkspace, 'sessions', `${id}.${suffix}`), contents);
      }

      originalResults[id] = hash(JSON.stringify(result));
    }

    const original = join(previousWorkspace, 'sessions');
    const workspace = join(data.prior.root, `layer-${layer}`);
    await mkdir(join(workspace, 'sessions'), { recursive: true });
    const originalFiles: Record<string, string> = {};
    const baselineFiles: Record<string, string> = {};

    for (const name of await readdir(original)) {
      originalFiles[name] = hash(await readFile(join(original, name)));
      if (!layerRetryIds.some((id) => name.startsWith(`${id}.`))) {
        baselineFiles[name] = originalFiles[name]!;
        await copyFile(join(original, name), join(workspace, 'sessions', name));
      }
    }

    const auditPath = join(data.prior.root, `layer-${layer}-prior-audit.json`);
    const audit = JSON.stringify({
      bindings: {
        sessionFiles: Object.fromEntries(
          Object.entries(originalFiles).map(([name, digest]) => [join(original, name), digest]),
        ),
      },
    });
    await writeFile(auditPath, audit);
    const receiptPath = join(data.prior.root, `layer-${layer}-prior-receipt.json`);
    const receipt = JSON.stringify({ auditPath, auditSha256: hash(audit) });
    await writeFile(receiptPath, receipt);
    const authority = {
      ...previousAuthority,
      batch: layer === 4 ? 7 : 5,
      operatorRetries: layerRetryIds.length,
      maximumNewSessions: layerRetryIds.length + newIds.length,
      authorizedTaskIds: [...layerRetryIds, ...newIds],
      priorReceiptPath: receiptPath,
      priorReceiptSha256: hash(receipt),
      manualRetry: {
        ...previousAuthority.manualRetry,
        recoveryCohortId:
          layer === 4
            ? 'exp-03-judge-orbit-batch07-recovery-v1'
            : 'exp-03-judge-orbit-batch05-recovery-v2',
        originalResults,
      },
    };
    const authorityPath = join(data.prior.root, `layer-${layer}-authority.json`);
    const authorityBytes = JSON.stringify(authority);
    await writeFile(authorityPath, authorityBytes);
    const metadata = {
      schemaVersion: `exp-03-judge-recovery-workspace-v${layer}`,
      exportManifestSha256: 'a'.repeat(64),
      authorizationPath: authorityPath,
      authorizationSha256: hash(authorityBytes),
      originalSessionDirectory: original,
      originalFiles,
      baselineFiles,
      previousScoringDirectory: previousWorkspace,
      previousRecoverySha256: hash(await readFile(join(previousWorkspace, 'recovery.json'))),
    };
    await writeFile(join(workspace, 'recovery.json'), JSON.stringify(metadata));
    previousWorkspace = workspace;
    previousAuthority = authority;
  }

  return {
    ...data,
    workspace: previousWorkspace,
    authority: previousAuthority,
    retryIds,
    freshIds,
  };
}

await test('Batch07 fourth recovery layer preserves eleven failures and accounts for 711 actual attempts', async () => {
  const data = await fourthLayerFixture();

  try {
    const recovery = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(recovery);
    const authority = orbitExecution(data.authority);
    const retryId = data.retryIds[0]!;
    const retryPlan: Record<string, unknown> = {
      taskId: retryId,
      retry: true,
      ...recoveryPlanMetadata(retryId, recovery),
    };
    const freshId = data.freshIds[0]!;
    const freshPlan: Record<string, unknown> = {
      taskId: freshId,
      retry: false,
      ...recoveryPlanMetadata(freshId, recovery),
    };
    const originalResults = new Map([
      ...Array.from(
        { length: 649 },
        (_, index) => [`${String(index).padStart(64, '0')}-generate`, {}] as const,
      ),
      ...data.retryIds.map((id) => [id, {}] as const),
    ]);
    const selected = new Set(
      [...originalResults.keys(), ...data.freshIds].map((id) => `${id}.result.json`),
    );

    assertRecoveryDispatch(authority, recovery, recovery.authoritySha256);
    assertRecoveryPlan(retryPlan, recovery);
    assertRecoveryPlan(freshPlan, recovery);

    assert.equal(recovery.retries.size, 2);
    assert.equal(retryPlan.attemptNumber, 2);
    assert.equal(freshPlan.attemptNumber, 1);
    assert.equal(preservedRecoveryAttempts(recovery).length, 11);
    assert.equal(selected.size, 700);
    assert.deepEqual(recoveryAttemptCounts({ ...recovery, originalResults }, selected), {
      originalTerminalAttempts: 651,
      newTerminalAttempts: 51,
      additionalHistoricalAttempts: 9,
      actualTerminalAttempts: 711,
    });
    assert.throws(() => assertRecoveryPlan({ ...retryPlan, attemptNumber: 3 }, recovery));
    assert.throws(() => assertRecoveryDispatch(authority, recovery, 'b'.repeat(64)));
    assert.throws(() =>
      assertRecoveryDispatch(
        { ...authority, manualRetry: null },
        recovery,
        recovery.authoritySha256,
      ),
    );

    const before = await readFile(recovery.retries.get(retryId)!.path);
    await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.deepEqual(await readFile(recovery.retries.get(retryId)!.path), before);

    const path = join(data.workspace, 'recovery.json');
    const metadata = JSON.parse(await readFile(path, 'utf8')) as Record<string, unknown>;
    await writeFile(
      path,
      JSON.stringify({ ...metadata, previousScoringDirectory: data.workspace }),
    );
    await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)), /Cyclic recovery/);
    await writeFile(path, JSON.stringify(metadata));
    await assert.rejects(
      () =>
        verifyRecovery(
          data.workspace,
          'a'.repeat(64),
          new Set(['one', 'two', 'three', 'four', 'five', 'six']),
        ),
      /six authorized/,
    );

    await writeFile(recovery.retries.get(retryId)!.path, Buffer.concat([before, Buffer.from(' ')]));
    await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));
  } finally {
    await rm(data.prior.root, { recursive: true, force: true });
  }
});

await test('Batch07 retry classification stays specific and does not relax ordinary continuation', () => {
  const cohort = 'exp-03-judge-orbit-batch07-recovery-v1';
  const message = 'Reconnecting... waiting for network (Connection failed: error sending request)';
  const audit = inspectEvents(
    [
      { type: 'thread.started', thread_id: 'network-completed' },
      { type: 'error', message },
      { type: 'turn.completed' },
    ]
      .map((event) => JSON.stringify(event))
      .join('\n'),
  );
  const result = {
    ...audit,
    status: 'FAILED',
    retry: false,
    timedOut: false,
    exitCode: 0,
    strictImportError: null,
    responseSha256: 'a'.repeat(64),
  };

  assertAuthorizedRetryOriginal(result, audit, [message], cohort);
  assert.throws(() => assertReconciledFailure(result, 'bound', 'bound', audit, undefined));

  for (const changed of [
    { retry: true },
    { attemptNumber: 2 },
    { status: 'UNKNOWN' },
    { timedOut: true },
    { exitCode: 1 },
    { strictImportError: 'other' },
  ]) {
    assert.throws(() =>
      assertAuthorizedRetryOriginal({ ...result, ...changed }, audit, [message], cohort),
    );
  }
  assert.throws(() => assertAuthorizedRetryOriginal(result, audit, ['other error'], cohort));
  assert.throws(() =>
    assertAuthorizedRetryOriginal(
      result,
      audit,
      [message],
      'exp-03-judge-orbit-batch05-recovery-v2',
    ),
  );
});

const batch18Message =
  'stream disconnected before completion: Transport error: network error: error decoding response body';

async function fifthLayerFixture() {
  const prior = await fourthLayerFixture();
  const retryId = `${'9'.repeat(64)}-generate`;
  const freshIds = Array.from(
    { length: 6 },
    (_, index) => `${String(index + 3000).padStart(64, '0')}-recommend`,
  );
  const events = [
    { type: 'thread.started', thread_id: 'batch18-failed-original' },
    { type: 'error', message: batch18Message },
    { type: 'turn.failed', error: { message: batch18Message } },
  ]
    .map((event) => JSON.stringify(event))
    .join('\n');
  const result = {
    taskId: retryId,
    status: 'FAILED',
    retry: false,
    exitCode: 1,
    timedOut: false,
    strictImportError: null,
    ...inspectEvents(events),
    eventsSha256: hash(events),
    stderrSha256: hash(''),
    responseSha256: hash(''),
  };
  const original = join(prior.workspace, 'sessions');

  for (const [suffix, contents] of Object.entries({
    'plan.json': '{}',
    'result.json': JSON.stringify(result),
    'events.jsonl': events,
    'stderr.log': '',
    'response.json': '',
  })) {
    await writeFile(join(original, `${retryId}.${suffix}`), contents);
  }

  const workspace = join(prior.prior.root, 'layer-5');
  await mkdir(join(workspace, 'sessions'), { recursive: true });
  const originalFiles: Record<string, string> = {};
  const baselineFiles: Record<string, string> = {};

  for (const name of await readdir(original)) {
    originalFiles[name] = hash(await readFile(join(original, name)));
    if (!name.startsWith(`${retryId}.`)) {
      baselineFiles[name] = originalFiles[name]!;
      await copyFile(join(original, name), join(workspace, 'sessions', name));
    }
  }

  const auditPath = join(prior.prior.root, 'layer-5-prior-audit.json');
  const audit = JSON.stringify({
    bindings: {
      sessionFiles: Object.fromEntries(
        Object.entries(originalFiles).map(([name, digest]) => [join(original, name), digest]),
      ),
    },
  });
  await writeFile(auditPath, audit);
  const receiptPath = join(prior.prior.root, 'layer-5-prior-receipt.json');
  const receipt = JSON.stringify({ auditPath, auditSha256: hash(audit) });
  await writeFile(receiptPath, receipt);
  const authority = {
    ...prior.authority,
    batch: 18,
    operatorRetries: 1,
    maximumNewSessions: 7,
    authorizedTaskIds: [retryId, ...freshIds],
    priorReceiptPath: receiptPath,
    priorReceiptSha256: hash(receipt),
    manualRetry: {
      ...prior.authority.manualRetry,
      recoveryCohortId: 'exp-03-judge-orbit-batch18-recovery-v1',
      originalResults: { [retryId]: hash(JSON.stringify(result)) },
    },
  };
  const authorityPath = join(prior.prior.root, 'layer-5-authority.json');
  const authorityBytes = JSON.stringify(authority);
  await writeFile(authorityPath, authorityBytes);
  const metadata = {
    schemaVersion: 'exp-03-judge-recovery-workspace-v5',
    exportManifestSha256: 'a'.repeat(64),
    authorizationPath: authorityPath,
    authorizationSha256: hash(authorityBytes),
    originalSessionDirectory: original,
    originalFiles,
    baselineFiles,
    previousScoringDirectory: prior.workspace,
    previousRecoverySha256: hash(await readFile(join(prior.workspace, 'recovery.json'))),
  };
  await writeFile(join(workspace, 'recovery.json'), JSON.stringify(metadata));

  return { prior, workspace, authority, authorityPath, metadata, retryId, freshIds, result };
}

await test('Batch18 fifth recovery layer binds seven tasks, preserves twelve failures, and rejects tampering', async () => {
  const data = await fifthLayerFixture();

  try {
    const recovery = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(recovery);
    const execution = orbitExecution(data.authority);
    const retried: Record<string, unknown> = {
      taskId: data.retryId,
      retry: true,
      ...recoveryPlanMetadata(data.retryId, recovery),
    };
    const fresh: Record<string, unknown> = {
      taskId: data.freshIds[0],
      retry: false,
      ...recoveryPlanMetadata(data.freshIds[0]!, recovery),
    };

    assertRecoveryDispatch(execution, recovery, recovery.authoritySha256);
    assertRecoveryPlan(retried, recovery);
    assertRecoveryPlan(fresh, recovery);

    assert.equal(execution.taskIds.length, 7);
    assert.equal(recovery.retries.size, 1);
    assert.equal(retried.attemptNumber, 2);
    assert.equal(fresh.attemptNumber, 1);
    assert.equal(preservedRecoveryAttempts(recovery).length, 12);
    assert.throws(() => assertRecoveryPlan({ ...retried, attemptNumber: 3 }, recovery));
    assert.throws(() => assertRecoveryDispatch(execution, recovery, 'f'.repeat(64)));
    assert.throws(() =>
      assertRecoveryDispatch(
        { ...execution, manualRetry: null },
        recovery,
        recovery.authoritySha256,
      ),
    );

    const originalResults = new Map(
      [data.retryId, ...Array.from({ length: 1793 }, (_, index) => `baseline-${index}`)].map(
        (id) => [id, {}] as const,
      ),
    );
    const names = new Set(
      [...originalResults.keys()]
        .filter((id) => id !== data.retryId)
        .map((id) => `${id}.result.json`),
    );

    assert.equal(
      recoveryAttemptCounts({ ...recovery, originalResults }, names).actualTerminalAttempts,
      1805,
    );

    for (const id of execution.taskIds) names.add(`${id}.result.json`);

    assert.equal(names.size, 1800);
    assert.deepEqual(recoveryAttemptCounts({ ...recovery, originalResults }, names), {
      originalTerminalAttempts: 1794,
      newTerminalAttempts: 7,
      additionalHistoricalAttempts: 11,
      actualTerminalAttempts: 1812,
    });

    const path = join(data.workspace, 'recovery.json');
    for (const changed of [
      { previousRecoverySha256: 'f'.repeat(64) },
      { previousScoringDirectory: data.workspace },
      { schemaVersion: 'exp-03-judge-recovery-workspace-v6' },
    ]) {
      await writeFile(path, JSON.stringify({ ...data.metadata, ...changed }));

      await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));
    }
    await writeFile(path, JSON.stringify(data.metadata));

    await assert.rejects(
      () => verifyRecovery(data.workspace, 'a'.repeat(64), new Set(['1', '2', '3', '4', '5', '6'])),
      /six authorized/,
    );

    const originalPath = recovery.retries.get(data.retryId)!.path;
    const originalBytes = await readFile(originalPath);
    await writeFile(originalPath, Buffer.concat([originalBytes, Buffer.from(' ')]));

    await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));

    await writeFile(originalPath, originalBytes);
    const baselineName = Object.keys(data.metadata.baselineFiles)[0]!;
    const baselinePath = join(data.workspace, 'sessions', baselineName);
    await writeFile(baselinePath, Buffer.concat([await readFile(baselinePath), Buffer.from(' ')]));

    await assert.rejects(() => verifyRecovery(data.workspace, 'a'.repeat(64)));
  } finally {
    await rm(data.prior.prior.root, { recursive: true, force: true });
  }
});

await test('Batch18 accepts only the authorized response-body transport failure and preserves the ordinary guard', () => {
  const cohort = 'exp-03-judge-orbit-batch18-recovery-v1';
  const audit = inspectEvents(
    [
      { type: 'thread.started', thread_id: 'batch18-transport' },
      { type: 'error', message: batch18Message },
      { type: 'turn.failed', error: { message: batch18Message } },
    ]
      .map((event) => JSON.stringify(event))
      .join('\n'),
  );
  const result = {
    ...audit,
    status: 'FAILED',
    retry: false,
    exitCode: 1,
    timedOut: false,
    strictImportError: null,
  };

  assertAuthorizedRetryOriginal(result, audit, [batch18Message, batch18Message], cohort);

  assert.throws(() =>
    assertReconciledFailure(result, 'bound', 'bound', audit, 'CODEX_USAGE_LIMIT'),
  );
  for (const changed of [
    { retry: true },
    { attemptNumber: 1 },
    { attemptNumber: 2 },
    { status: 'UNKNOWN' },
    { timedOut: true },
    { exitCode: 0 },
    { strictImportError: 'other' },
  ]) {
    assert.throws(() =>
      assertAuthorizedRetryOriginal(
        { ...result, ...changed },
        audit,
        [batch18Message, batch18Message],
        cohort,
      ),
    );
  }
  assert.throws(() =>
    assertAuthorizedRetryOriginal(result, audit, [batch18Message, 'other error'], cohort),
  );
  assert.throws(() =>
    assertAuthorizedRetryOriginal(
      result,
      audit,
      [batch18Message, batch18Message],
      'exp-03-judge-orbit-batch07-recovery-v1',
    ),
  );
});

await test('Batch18 sixth layer binds one first-attempt failure, preserves thirteen originals, and rejects attempt three', async () => {
  const data = await fifthLayerFixture();

  try {
    const previous = await verifyRecovery(data.workspace, 'a'.repeat(64));
    assert.ok(previous);
    const retryId = data.freshIds[0]!;
    const result = {
      ...data.result,
      taskId: retryId,
      ...recoveryPlanMetadata(retryId, previous),
    };
    const original = join(data.workspace, 'sessions');

    for (const [suffix, contents] of Object.entries({
      'plan.json': '{}',
      'result.json': JSON.stringify(result),
      'events.jsonl': await readFile(
        join(previous.originalDirectory, `${data.retryId}.events.jsonl`),
        'utf8',
      ),
      'stderr.log': '',
      'response.json': '',
    })) {
      await writeFile(join(original, `${retryId}.${suffix}`), contents);
    }

    const workspace = join(data.prior.prior.root, 'layer-6');
    await mkdir(join(workspace, 'sessions'), { recursive: true });
    const originalFiles: Record<string, string> = {};
    const baselineFiles: Record<string, string> = {};

    for (const name of await readdir(original)) {
      originalFiles[name] = hash(await readFile(join(original, name)));
      if (!name.startsWith(`${retryId}.`)) {
        baselineFiles[name] = originalFiles[name]!;
        await copyFile(join(original, name), join(workspace, 'sessions', name));
      }
    }

    const auditPath = join(workspace, 'prior-audit.json');
    const audit = JSON.stringify({
      bindings: {
        sessionFiles: Object.fromEntries(
          Object.entries(originalFiles).map(([name, digest]) => [join(original, name), digest]),
        ),
      },
    });
    await writeFile(auditPath, audit);
    const receiptPath = join(workspace, 'prior-receipt.json');
    const receipt = JSON.stringify({ auditPath, auditSha256: hash(audit) });
    await writeFile(receiptPath, receipt);
    const authority = {
      ...data.authority,
      maximumNewSessions: 1,
      authorizedTaskIds: [retryId],
      priorReceiptPath: receiptPath,
      priorReceiptSha256: hash(receipt),
      manualRetry: {
        ...data.authority.manualRetry,
        recoveryCohortId: 'exp-03-judge-orbit-batch18-recovery-v2',
        originalResults: { [retryId]: hash(JSON.stringify(result)) },
      },
    };
    const authorityPath = join(workspace, 'authority.json');
    await writeFile(authorityPath, JSON.stringify(authority));
    const metadata = {
      ...data.metadata,
      schemaVersion: 'exp-03-judge-recovery-workspace-v6',
      authorizationPath: authorityPath,
      authorizationSha256: hash(JSON.stringify(authority)),
      originalSessionDirectory: original,
      originalFiles,
      baselineFiles,
      previousScoringDirectory: data.workspace,
      previousRecoverySha256: previous.sha256,
    };
    const metadataPath = join(workspace, 'recovery.json');
    await writeFile(metadataPath, JSON.stringify(metadata));

    const recovery = await verifyRecovery(workspace, 'a'.repeat(64));
    assert.ok(recovery);
    const execution = orbitExecution(authority);
    const plan: Record<string, unknown> = {
      taskId: retryId,
      retry: true,
      ...recoveryPlanMetadata(retryId, recovery),
    };

    assertRecoveryDispatch(execution, recovery, recovery.authoritySha256);
    assertRecoveryPlan(plan, recovery);
    assert.equal(plan.attemptNumber, 2);
    assert.equal(preservedRecoveryAttempts(recovery).length, 13);
    assert.equal(recovery.retries.size, 1);
    assert.throws(() => assertRecoveryPlan({ ...plan, attemptNumber: 3 }, recovery));
    assert.throws(() => assertRecoveryDispatch(execution, recovery, 'f'.repeat(64)));
    assert.throws(() =>
      assertRecoveryDispatch(
        { ...execution, manualRetry: null },
        recovery,
        recovery.authoritySha256,
      ),
    );

    const originals = new Map(
      Array.from(
        { length: 1800 },
        (_, index) => [index === 0 ? retryId : `baseline-${index}`, {}] as const,
      ),
    );
    const names = new Set([...originals.keys()].map((id) => `${id}.result.json`));

    assert.equal(
      recoveryAttemptCounts({ ...recovery, originalResults: originals }, names)
        .actualTerminalAttempts,
      1813,
    );

    const eventAudit = inspectEvents(
      await readFile(join(original, `${retryId}.events.jsonl`), 'utf8'),
    );
    for (const changed of [
      { retry: true },
      { attemptNumber: 2 },
      { attemptNumber: undefined },
      { recoveryCohortId: 'other' },
      { status: 'UNKNOWN' },
    ]) {
      assert.throws(() =>
        assertAuthorizedRetryOriginal(
          { ...result, ...changed },
          eventAudit,
          [batch18Message, batch18Message],
          recovery.cohortId,
        ),
      );
    }
    assert.throws(() =>
      assertReconciledFailure(result, 'bound', 'bound', eventAudit, 'CODEX_USAGE_LIMIT'),
    );

    await writeFile(
      metadataPath,
      JSON.stringify({ ...metadata, previousScoringDirectory: workspace }),
    );
    await assert.rejects(() => verifyRecovery(workspace, 'a'.repeat(64)), /Cyclic recovery/);
    await writeFile(
      metadataPath,
      JSON.stringify({ ...metadata, previousRecoverySha256: 'f'.repeat(64) }),
    );
    await assert.rejects(() => verifyRecovery(workspace, 'a'.repeat(64)));
    await writeFile(metadataPath, JSON.stringify(metadata));
    await writeFile(
      join(original, `${retryId}.result.json`),
      JSON.stringify({ ...result, retry: true }),
    );
    await assert.rejects(() => verifyRecovery(workspace, 'a'.repeat(64)));
  } finally {
    await rm(data.prior.prior.root, { recursive: true, force: true });
  }
});
