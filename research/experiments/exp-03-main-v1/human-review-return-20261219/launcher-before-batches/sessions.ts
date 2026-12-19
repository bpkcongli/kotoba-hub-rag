import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { hash, readJson } from '@eval02/package';
import { validateCodexResponse } from '@eval02/judge';
import type { CodexRequest } from '@eval02/judge';
import type { Mode, Operation } from '@eval/metric';
import { object } from '../exp-03-human-review/sources.ts';
import { auditEvents } from './session-audit.ts';

const [action, exportPath, outputPath, limitRaw = '2333'] = process.argv.slice(2);

assert.ok(
  exportPath && outputPath && ['run', 'run-audit', 'collect', 'plan'].includes(String(action)),
);

const binary = '/tmp/exp03-codex-client-0.177.3/node_modules/.bin/codex';
const input = resolve(exportPath);
const output = resolve(outputPath);
const manifest = object(await readJson(`${input}/manifest.json`));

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
  const id = String(task.taskId);

  assert.match(id, /^[a-f0-9]{64}-(generate|evaluate|normalize|recommend)$/u);

  const checkpoint = `${output}/${id}.plan.json`;

  if (await exists(checkpoint)) {
    assert.ok(
      await exists(`${output}/${id}.result.json`),
      `Unfinished checkpoint; no retry: ${id}`,
    );

    return object(await readJson(`${output}/${id}.result.json`));
  }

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
    model_reasoning_effort: 'medium',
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
    retry: false,
    status: 'CHECKPOINT_BEFORE_DISPATCH',
  };

  assert.ok(Date.parse(plan.startedAt) > Date.parse(String(manifest.frozenAt)));

  await write(checkpoint, plan);

  const eventsPath = `${output}/${id}.events.jsonl`;
  const stderrPath = `${output}/${id}.stderr.log`;
  const events = createWriteStream(eventsPath, { flags: 'wx', mode: 0o600 });
  const stderr = createWriteStream(stderrPath, { flags: 'wx', mode: 0o600 });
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
} else if (action === 'run' || action === 'run-audit') {
  assert.ok(
    !process.env.OPENAI_API_KEY && !process.env.CODEX_API_KEY,
    'Use existing ChatGPT login only',
  );
  assert.equal(object(await readJson('/home/user/.codex/auth.json')).auth_mode, 'chatgpt');

  const clientVersionOutput = execFileSync(binary, ['--version'], { encoding: 'utf8' }).trim();
  assert.equal(clientVersionOutput, 'codex-cli 0.177.3');

  const limit = Number(limitRaw);

  assert.ok(Number.isInteger(limit) && limit >= 1 && limit <= 2333);

  await mkdir(output, { recursive: true, mode: 0o700 });

  const remaining = [];

  for (const task of tasks) {
    if (!(await exists(`${output}/${String(task.taskId)}.plan.json`))) {
      remaining.push(task);
    } else {
      assert.ok(
        await exists(`${output}/${String(task.taskId)}.result.json`),
        'Unfinished checkpoint; do not redispatch',
      );
      assert.equal(
        object(await readJson(`${output}/${String(task.taskId)}.result.json`)).status,
        'SCORED_PENDING_STRICT_IMPORT',
        'Previous failed/unknown session; continuation requires reconciliation',
      );
    }
  }

  const eligible =
    action === 'run-audit'
      ? remaining.filter((task) =>
          mapping.some((row) => row.taskId === task.taskId && row.sampledForHumanAudit),
        )
      : remaining;
  const selected = eligible.slice(0, limit);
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
} else {
  const rows = [];
  const ledger: Record<string, unknown>[] = [];

  for (const task of tasks) {
    const id = String(task.taskId);
    let status = 'NOT_EXECUTED';
    let session: Record<string, unknown> | null = null;
    let response: unknown = null;

    if (await exists(`${output}/${id}.result.json`)) {
      const result = object(await readJson(`${output}/${id}.result.json`));
      const audit = await auditEvents(`${output}/${id}.events.jsonl`);

      assert.equal(result.eventsSha256, hash(await readFile(`${output}/${id}.events.jsonl`)));
      assert.equal(result.exportManifestSha256, hash(await readFile(`${input}/manifest.json`)));
      assert.ok(Date.parse(String(result.startedAt)) > Date.parse(String(manifest.frozenAt)));

      const safe =
        result.status === 'SCORED_PENDING_STRICT_IMPORT' &&
        result.exitCode === 0 &&
        audit.threadCount === 1 &&
        audit.completedTurns === 1 &&
        audit.externalToolEvents === 0 &&
        audit.errorEvents === 0;

      if (safe) {
        assert.equal(result.responseSha256, hash(await readFile(`${output}/${id}.response.json`)));
        response = await readJson(`${output}/${id}.response.json`);
        status = 'SCORED';
        session = {
          model: 'gpt-6.1-sol',
          reasoningEffort: 'medium',
          sessionReference: audit.sessionReference,
          referenceKind: 'CLIENT_SESSION_ID',
          clientVersion: '0.177.3',
          contextIsolated: true,
          externalToolsUsed: false,
          modelSelectionEvidence:
            'Explicit CLI --model gpt-6.1-sol / medium; fresh empty cwd, repository instructions disabled; zero tool events. Standard client instructions/interfaces remain. Operator attestation, served revision unknown.',
          usage: null,
          costUsd: null,
        };
      } else {
        status = result.timedOut ? 'UNKNOWN' : 'FAILED';
      }

      ledger.push({ ...task, ...result, ...audit });
    } else {
      assert.ok(
        !(await exists(`${output}/${id}.plan.json`)),
        'In-flight checkpoint; collection withheld',
      );

      ledger.push({ ...task, status });
    }

    rows.push({ ...task, status, session, response });
  }

  await write(`${output}/submissions.json`, {
    schemaVersion: 'eval-02-codex-submissions-v1',
    provenance: 'OBSERVED_OUTPUTS',
    submissions: rows,
  });
  await write(`${output}/session-ledger.json`, ledger);
  console.log(
    JSON.stringify({
      recorded: ledger.filter((row) => row.status !== 'NOT_EXECUTED').length,
      scheduled: tasks.length,
    }),
  );
}
