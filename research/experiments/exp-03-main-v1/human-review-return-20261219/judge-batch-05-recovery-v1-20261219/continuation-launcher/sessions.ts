import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { mkdir, mkdtemp, open, readFile, readdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, resolve } from 'node:path';
import { hash, readJson } from '@eval02/package';
import { validateCodexResponse } from '@eval02/judge';
import type { CodexRequest } from '@eval02/judge';
import type { Mode, Operation } from '@eval/metric';
import { object } from '../exp-03-human-review/sources.ts';
import { auditEvents } from './session-audit.ts';
import { assertOrbitPlan, orbitExecution } from './provider.ts';
import {
  assertRecoveryDispatch,
  assertRecoveryPlan,
  recoveryPlanMetadata,
  recoveryContinuationScope,
  assertRecoveryContinuationFailure,
  verifyRecovery,
} from './recovery.ts';
import {
  assertPlanBinding,
  assertReconciledFailure,
  attemptState,
  selectUndispatched,
  validateAttemptInventory,
} from './attempts.ts';

const [action, exportPath, outputPath, batchPath, reconciliationPath, providerPath, ...extra] =
  process.argv.slice(2);

assert.ok(
  exportPath && outputPath && extra.length === 0 && ['run-batch', 'plan'].includes(String(action)),
);

const binary = '/tmp/exp03-codex-client-0.177.3/node_modules/.bin/codex';
const input = resolve(exportPath);
const output = resolve(outputPath);
const manifest = object(await readJson(`${input}/manifest.json`));
const execution = providerPath ? orbitExecution(await readJson(providerPath)) : null;
const recovery = await verifyRecovery(
  dirname(output),
  hash(await readFile(`${input}/manifest.json`)),
);

if (action === 'run-batch') {
  assert.ok(execution && providerPath, 'An explicit Orbit provider amendment is required');
  assert.equal(hash(await readFile(execution.sourceConfigPath)), execution.sourceConfigSha256);
  assert.equal(hash(await readFile(`${input}/manifest.json`)), execution.exportManifestSha256);
  assert.ok(process.env.ORBIT_API_KEY, 'ORBIT_API_KEY must be available; no ChatGPT fallback');
  assertRecoveryDispatch(execution, recovery, hash(await readFile(providerPath)));
}

assert.equal(manifest.schemaVersion, 'exp-03-codex-export-v1');
assert.equal(manifest.maximumSessions, 2333);
assert.equal(manifest.model, 'gpt-6.1-sol');
assert.equal(manifest.reasoningEffort, 'medium');
assert.equal(manifest.operatorRetries, 0);
assert.equal(manifest.judgeIncludedProOnly, true);
assert.equal(manifest.purchasedJudgeCreditsAllowed, false);
assert.equal(manifest.maximumConcurrentSessions, 3);
assert.equal(manifest.modelFallback, false);
assert.equal(hash(await readFile(String(manifest.humanFreezePath))), manifest.humanFreezeSha256);
assert.ok(Array.isArray(manifest.tasks));

const privatePath = resolve(input, '../private/identity-key.json');
assert.equal(hash(await readFile(privatePath)), manifest.privateMappingSha256);
const identity = object(await readJson(privatePath));
assert.ok(Array.isArray(identity.mapping));
const mapping = identity.mapping.map((raw: unknown) => object(raw));

const tasks = manifest.tasks.map((raw: unknown) => object(raw));

assert.equal(tasks.length, 2333);
assert.equal(new Set(tasks.map((row) => row.taskId)).size, 2333);

for (const [path, expected] of Object.entries(object(manifest.files))) {
  assert.ok(!path.startsWith('/') && !path.split('/').includes('..'));
  assert.equal(hash(await readFile(`${input}/${path}`)), expected);
}

async function write(path: string, value: unknown) {
  await writeFile(path, JSON.stringify(value, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
}

async function exists(path: string) {
  try {
    await readFile(path);

    return true;
  } catch (error) {
    if (object(error).code === 'ENOENT') {
      return false;
    }

    throw error;
  }
}

async function runTask(task: Record<string, unknown>) {
  assert.ok(execution && providerPath);
  const id = String(task.taskId);

  assert.match(id, /^[a-f0-9]{64}-(generate|evaluate|normalize|recommend)$/u);

  const checkpoint = `${output}/${id}.plan.json`;

  assert.equal(
    attemptState(new Set(await readdir(output)), id),
    'NOT_EXECUTED',
    `No redispatch: ${id}`,
  );

  const cwd = await mkdtemp(`${tmpdir()}/exp03-v1-judge-`);
  const responsePath = `${output}/${id}.response.json`;
  const arguments_ = [
    'exec',
    '--ignore-user-config',
    '--ignore-rules',
    '--ephemeral',
    '--skip-git-repo-check',
    '--sandbox',
    'read-only',
    '--model',
    'gpt-6.1-sol',
    '--cd',
    cwd,
    '--json',
    '--output-last-message',
    responsePath,
  ];
  const settings = {
    ...execution.settings,
    project_doc_max_bytes: 0,
    'skills.include_instructions': false,
    'skills.bundled.enabled': false,
    'features.shell_tool': false,
    'features.unified_exec': false,
    'features.multi_agent': false,
    'agents.enabled': false,
    'features.plugins': false,
    'features.memories': false,
    'memories.use_memories': false,
    'memories.generate_memories': false,
    'features.apps': false,
    'features.hooks': false,
    web_search: 'disabled',
    log_dir: `${cwd}/logs`,
    sqlite_home: `${cwd}/state`,
  };

  for (const [key, value] of Object.entries(settings)) {
    arguments_.push('-c', `${key}=${JSON.stringify(value)}`);
  }
  arguments_.push('-');

  const plan = {
    ...task,
    startedAt: new Date().toISOString(),
    binary,
    binarySha256: hash(await readFile(binary)),
    clientVersion: '0.177.3',
    arguments: arguments_,
    cwd,
    inputSha256: hash(await readFile(`${input}/${id}/prompt.txt`)),
    exportManifestSha256: hash(await readFile(`${input}/manifest.json`)),
    launcherSha256: hash(await readFile('tools/exp-03-scoring/sessions.ts')),
    judgeProvider: 'orbit',
    judgeEndpoint: execution.endpoint,
    judgeCohortId: execution.cohortId,
    providerAmendmentSha256: hash(await readFile(providerPath)),
    ...recoveryPlanMetadata(id, recovery?.taskIds.includes(id) ? recovery : null),
    retry: Boolean(recovery?.retries.has(id)),
    status: 'CHECKPOINT_BEFORE_DISPATCH',
  };

  assert.ok(Date.parse(plan.startedAt) > Date.parse(String(manifest.frozenAt)));
  assertOrbitPlan(plan);
  assertRecoveryPlan(plan, recovery);

  await write(checkpoint, plan);

  const eventsPath = `${output}/${id}.events.jsonl`;
  const stderrPath = `${output}/${id}.stderr.log`;
  const eventsHandle = await open(eventsPath, 'wx', 0o600);
  const stderrHandle = await open(stderrPath, 'wx', 0o600).catch(async (error: unknown) => {
    await eventsHandle.close();
    throw error;
  });
  const events = eventsHandle.createWriteStream();
  const stderr = stderrHandle.createWriteStream();
  const process_ = spawn(binary, arguments_, { cwd, stdio: ['pipe', 'pipe', 'pipe'] });
  process_.stdout.pipe(events);
  process_.stderr.pipe(stderr);
  process_.stdin.end(await readFile(`${input}/${id}/prompt.txt`));

  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    process_.kill('SIGTERM');
  }, 900_000);
  const killTimer = setTimeout(() => process_.kill('SIGKILL'), 910_000);
  const exitCode = await new Promise<number | null>((accept, reject) => {
    process_.once('error', reject);
    process_.once('close', accept);
  }).finally(() => {
    clearTimeout(timer);
    clearTimeout(killTimer);
  });
  await Promise.all(
    [events, stderr].map(
      (stream) =>
        new Promise<void>((accept, reject) => {
          if (stream.writableFinished) {
            accept();
          } else {
            stream.once('finish', accept);
            stream.once('error', reject);
          }
        }),
    ),
  );

  const audit = await auditEvents(eventsPath);
  let responseObject = false;

  if (await exists(responsePath)) {
    try {
      object(await readJson(responsePath));
      responseObject = true;
    } catch {
      /* Retain invalid raw response. */
    }
  }

  const safe =
    exitCode === 0 &&
    !timedOut &&
    audit.threadCount === 1 &&
    Boolean(audit.sessionReference) &&
    audit.completedTurns === 1 &&
    audit.externalToolEvents === 0 &&
    audit.errorEvents === 0 &&
    responseObject;
  let strictImportError: string | null = null;

  if (safe) {
    try {
      const source = mapping.find((row) => row.taskId === id);
      assert.ok(source);
      validateCodexResponse(
        await readJson(responsePath),
        (await readJson(`${input}/${id}/request.json`)) as CodexRequest,
        {
          mode: String(source.mode) as Mode,
          operation: String(source.operation) as Operation,
          outcome: 'DOMAIN_VALID_SUCCESS',
        },
      );
    } catch (error) {
      strictImportError = error instanceof Error ? error.message : String(error);
    }
  }

  const result = {
    ...plan,
    ...audit,
    exitCode,
    timedOut,
    finishedAt: new Date().toISOString(),
    status:
      safe && !strictImportError ? 'SCORED_PENDING_STRICT_IMPORT' : timedOut ? 'UNKNOWN' : 'FAILED',
    strictImportError,
    responseSha256: (await exists(responsePath)) ? hash(await readFile(responsePath)) : null,
    eventsSha256: hash(await readFile(eventsPath)),
    stderrSha256: hash(await readFile(stderrPath)),
    usage: null,
    costUsd: null,
    servedModelRevision: null,
  };
  await write(`${output}/${id}.result.json`, result);
  console.log(JSON.stringify({ taskId: id, status: result.status, finishedAt: result.finishedAt }));

  return result;
}

if (action === 'plan') {
  console.log(
    JSON.stringify({
      maximumSessions: 2333,
      maximumConcurrentSessions: 3,
      operatorRetries: 0,
      tasks: tasks.length,
      toolingProviderCalls: 0,
    }),
  );
} else if (action === 'run-batch') {
  assert.ok(batchPath, 'An explicit immutable batch file (at most 100 tasks) is required');
  assert.ok(
    !process.env.OPENAI_API_KEY && !process.env.CODEX_API_KEY,
    'Use the explicitly configured ORBIT_API_KEY only',
  );
  assert.equal(
    execFileSync(binary, ['--version'], { encoding: 'utf8' }).trim(),
    'codex-cli 0.177.3',
  );

  const batch = object(await readJson(batchPath));
  const queue = object(await readJson(resolve(dirname(batchPath), 'manifest.json')));
  assert.equal(hash(await readFile(batchPath)), object(queue.files)[basename(batchPath)]);
  assert.equal(batch.schemaVersion, 'exp-03-judge-batch-v1');
  assert.equal(batch.batch, execution?.batch, 'Batch must match the Orbit authorization');
  assert.equal(batch.exportManifestSha256, hash(await readFile(`${input}/manifest.json`)));
  assert.equal(batch.humanFreezeSha256, manifest.humanFreezeSha256);
  assert.equal(batch.executionTrigger, 'EXPLICIT_USER_CONTINUE_REQUEST');
  assert.equal(batch.maximumConcurrentSessions, 3);
  assert.equal(batch.operatorRetries, 0);
  assert.ok(Array.isArray(batch.tasks));
  const batchTasks = batch.tasks.map((raw: unknown) => object(raw));
  assert.equal(batch.sessions, batchTasks.length);
  for (const task of batchTasks) {
    assert.deepEqual(
      task,
      tasks.find((row) => row.taskId === task.taskId),
    );
  }

  await mkdir(output, { recursive: true, mode: 0o700 });
  const names = new Set(await readdir(output));
  validateAttemptInventory(names, new Set(tasks.map((task) => String(task.taskId))));
  const reconciliation = reconciliationPath ? object(await readJson(reconciliationPath)) : null;
  const failures = reconciliation ? object(reconciliation.terminalFailures) : {};
  const classifications = reconciliation?.failureClassifications
    ? object(reconciliation.failureClassifications)
    : {};
  if (reconciliation) {
    assert.equal(reconciliation.schemaVersion, 'exp-03-judge-failure-reconciliation-v1');
    assert.equal(
      reconciliation.exportManifestSha256,
      hash(await readFile(`${input}/manifest.json`)),
    );
    assert.equal(reconciliation.retryAuthorized, false);
    assert.equal(reconciliation.continueUnattemptedOnly, true);
  }
  assert.ok(execution && providerPath);
  const continuation = reconciliation?.recoveryContinuation
    ? recoveryContinuationScope(
        reconciliation.recoveryContinuation,
        execution,
        recovery,
        hash(await readFile(providerPath)),
      )
    : null;

  for (const task of tasks) {
    const id = String(task.taskId);
    const state = attemptState(names, id);
    assert.ok(
      !['ORPHAN_ARTIFACTS', 'UNRESOLVED_CHECKPOINT'].includes(state),
      `${state}: ${id}; hold`,
    );
    if (state === 'NOT_EXECUTED') continue;

    const resultPath = `${output}/${id}.result.json`;
    const result = object(await readJson(resultPath));
    assertRecoveryPlan(result, recovery);
    assertPlanBinding(object(await readJson(`${output}/${id}.plan.json`)), result, {
      taskId: id,
      requestSha256: String(task.requestSha256),
      exportManifestSha256: hash(await readFile(`${input}/manifest.json`)),
      inputSha256: hash(await readFile(`${input}/${id}/prompt.txt`)),
    });
    if (result.status !== 'SCORED_PENDING_STRICT_IMPORT') {
      assert.equal(result.eventsSha256, hash(await readFile(`${output}/${id}.events.jsonl`)));
      assert.equal(result.stderrSha256, hash(await readFile(`${output}/${id}.stderr.log`)));
      if (result.responseSha256 !== null) {
        assert.equal(result.responseSha256, hash(await readFile(`${output}/${id}.response.json`)));
      }

      if (continuation && id in continuation.failures) {
        const audit = await auditEvents(`${output}/${id}.events.jsonl`);
        const events = (await readFile(`${output}/${id}.events.jsonl`, 'utf8'))
          .split('\n')
          .filter(Boolean)
          .map((line) => object(JSON.parse(line)));
        const messages = events
          .filter((event) => ['error', 'turn.failed'].includes(String(event.type)))
          .map((event) =>
            String(event.type === 'error' ? event.message : object(event.error).message),
          );

        assertRecoveryContinuationFailure(
          result,
          hash(await readFile(resultPath)),
          continuation,
          audit,
          messages,
        );
      } else {
        assertReconciledFailure(
          result,
          failures[id],
          hash(await readFile(resultPath)),
          await auditEvents(`${output}/${id}.events.jsonl`),
          classifications[id],
        );
      }
    }
  }

  const ids = selectUndispatched(
    batchTasks.map((task) => String(task.taskId)),
    names,
  );
  assert.ok(execution);
  if (continuation) {
    assert.ok(ids.length <= continuation.taskIds.length);
    assert.ok(
      ids.every((id) => continuation.taskIds.includes(id)),
      'Only the 23 unattempted task IDs may continue',
    );
  }
  assert.ok(ids.length <= execution.taskIds.length);
  assert.ok(
    ids.every((id) => execution.taskIds.includes(id)),
    'Task outside the Orbit amendment',
  );
  const selected = batchTasks.filter((task) => ids.includes(String(task.taskId)));
  let cursor = 0;
  let stopped = false;
  await Promise.all(
    Array.from({ length: Math.min(3, selected.length) }, async () => {
      while (!stopped) {
        const task = selected[cursor++];
        if (!task) {
          return;
        }

        const result = await runTask(task);
        if (result.status !== 'SCORED_PENDING_STRICT_IMPORT') {
          stopped = true;
        }
      }
    }),
  );

  assert.ok(!stopped, 'Stopped after failed/unknown process; no automatic retry');
}
