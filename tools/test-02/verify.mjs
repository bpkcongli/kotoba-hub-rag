import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const selection = process.argv[2] ?? '--all';

assert.ok(['--all', '--unit', '--integration'].includes(selection) && process.argv.length <= 3);
assert.equal(process.versions.node.split('.')[0], '24', 'TEST-02 memerlukan Node 24');

const startedAt = new Date().toISOString();
const runId = `${startedAt.replaceAll(/[:.]/g, '-')}-${randomBytes(4).toString('hex')}`;
const directory = join(root, 'artifacts/test-02', runId);
await mkdir(directory, { recursive: true });

const env = { ...process.env, HF_INFERENCE_ENABLED: 'false', OPENAI_ENABLED: 'false' };
for (const key of [
  'HF_TOKEN',
  'HF_API_TOKEN',
  'HUGGING_FACE_HUB_TOKEN',
  'OPENAI_API_KEY',
  'QDRANT_API_KEY',
]) {
  delete env[key];
}

const report = {
  task: 'TEST-02',
  selection,
  runId,
  startedAt,
  node: process.version,
  steps: [],
  paidProviderCalls: 0,
  smokeExecuted: false,
};
let failed = false;

async function step(name, executable, args, timeout = 300000) {
  process.stdout.write(`TEST-02: ${name}\n`);
  const result = await new Promise((resolveResult) => {
    const child = spawn(executable, args, { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    let error = null;
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGTERM');
    }, timeout);
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', (value) => {
      error = value.message;
    });
    child.on('close', (code, signal) => {
      clearTimeout(timer);
      resolveResult({ stdout, stderr, exitCode: code ?? 1, signal, error, timedOut });
    });
  });
  const log = result.stdout + result.stderr;
  await writeFile(join(directory, `${name}.log`), log);
  const entry = {
    name,
    command: [executable === process.execPath ? 'node' : executable, ...args],
    exitCode: result.exitCode,
    signal: result.signal,
    error: result.error,
    timedOut: result.timedOut,
    log: `${name}.log`,
    logSha256: createHash('sha256').update(log).digest('hex'),
    testSummaries: [...log.matchAll(/^(?:# |ℹ )(tests|pass|fail|cancelled|skipped) (\d+)$/gm)].map(
      (match) => ({ name: match[1], count: Number(match[2]) }),
    ),
  };
  report.steps.push(entry);

  if (result.exitCode !== 0) {
    failed = true;
    process.stderr.write(
      `${name} gagal: exit=${result.exitCode}, signal=${result.signal ?? 'none'}, error=${result.error ?? 'none'}\n${log.slice(-5000)}\n`,
    );
  }

  if (name === 'contracts' || name === 'qdrant-regression') {
    const match = /Bukti TEST-01: (.+verification\.json)/.exec(log);
    assert.ok(match, 'Bukti child TEST-01 tidak ditemukan');
    const content = await readFile(match[1], 'utf8');
    entry.childArtifact = match[1];
    entry.childArtifactSha256 = createHash('sha256').update(content).digest('hex');
    entry.childReport = JSON.parse(content);
  }

  if (name === 'qdrant-security') {
    const content = await readFile(join(root, 'artifacts/test-02-qdrant/integration.json'), 'utf8');
    const evidence = JSON.parse(content);

    // A successful child process must also have removed its disposable resources.
    assert.equal(evidence.exitCode, result.exitCode);
    assert.equal(evidence.task, 'TEST-02');

    if (result.exitCode === 0) {
      assert.equal(evidence.cleanupSucceeded, true);
    }

    entry.integration = evidence;
    await writeFile(join(directory, 'qdrant-security.json'), content);
  }
}

try {
  const bindings = [
    'package.json',
    'eslint.config.mjs',
    'tools/test-02/verify.mjs',
    'tools/rag-01/run-integration.mjs',
    'tests/__fixtures__/security-fixture.ts',
    'tests/__fixtures__/single-stage-fixture.ts',
    'tests/unit/security/http-boundaries.test.ts',
    'tests/unit/security/failures.test.ts',
    'tests/unit/security/injection-isolation.test.ts',
    'tests/unit/evaluation/runtime-accounting.test.ts',
    'tests/integration/security/dependency-outage.integration.ts',
    'src/modules/rag/interface/primary/rest/controller.ts',
    'src/modules/rag/application/generation/prompt.ts',
  ];
  report.sourceBindings = Object.fromEntries(
    await Promise.all(
      bindings.map(async (name) => [
        name,
        createHash('sha256')
          .update(await readFile(join(root, name)))
          .digest('hex'),
      ]),
    ),
  );
  report.pinnedNode = (await readFile(join(root, '.node-version'), 'utf8')).trim();

  if (selection === '--unit') {
    await step('security-unit', process.execPath, [
      '--import',
      'tsx',
      '--test',
      '--test-reporter=tap',
      'tests/unit/security/*.test.ts',
    ]);
  }

  if (selection === '--all') {
    await step('check', 'npm', ['run', 'check']);
    await step('contracts', process.execPath, ['tools/test-01/run.mjs', '--contracts']);
    await step('qdrant-regression', process.execPath, ['tools/test-01/run.mjs', '--integration']);
  }

  if (selection === '--all' || selection === '--integration') {
    await step('qdrant-security', process.execPath, [
      'tools/rag-01/run-integration.mjs',
      '--security',
    ]);
  }
} catch (error) {
  failed = true;
  report.error = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${report.error}\n`);
} finally {
  report.exitCode = failed ? 1 : 0;
  report.fullAcceptanceRun = selection === '--all' && !failed;
  report.completedAt = new Date().toISOString();
  await writeFile(join(directory, 'verification.json'), JSON.stringify(report, null, 2) + '\n');
  process.stdout.write(`Bukti TEST-02: ${join(directory, 'verification.json')}\n`);
  process.exitCode = report.exitCode;
}
