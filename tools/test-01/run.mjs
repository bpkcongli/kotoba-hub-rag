import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const selection = process.argv[2] ?? '--all';

assert.ok(['--all', '--offline', '--contracts', '--integration'].includes(selection));
assert.equal(process.argv.length <= 3, true, 'Pilih satu kelompok verifikasi');
assert.equal(process.versions.node.split('.')[0], '24', 'TEST-01 memerlukan Node 24');

const startedAt = new Date().toISOString();
const runId = `${startedAt.replaceAll(/[:.]/g, '-')}-${randomBytes(4).toString('hex')}`;
const output = join(root, 'artifacts/test-01', runId);
await mkdir(output, { recursive: true });

// Child suites use explicit fixtures. Never inherit paid-provider credentials or opt-ins.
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
  task: 'TEST-01',
  runId,
  selection,
  startedAt,
  node: process.version,
  pinnedNode: (await readFile(join(root, '.node-version'), 'utf8')).trim(),
  steps: [],
  app: null,
  qdrant: null,
  paidProviderCalls: 0,
  smokeExecuted: false,
};
let failed = false;

async function command(binary, args, extraEnv = {}, timeout = 120000) {
  return new Promise((resolveResult) => {
    const child = spawn(binary, args, {
      cwd: root,
      env: { ...env, ...extraEnv },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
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
      resolveResult({ exitCode: code ?? 1, signal, error, timedOut, stdout, stderr });
    });
  });
}

async function step(name, binary, args, extraEnv = {}, timeout = 120000) {
  process.stdout.write(`TEST-01: ${name}\n`);
  const result = await command(binary, args, extraEnv, timeout);
  const log = result.stdout + result.stderr;
  await writeFile(join(output, `${name}.log`), log);
  let details = null;

  if (result.exitCode === 0 && result.stdout.trim().startsWith('{')) {
    details = JSON.parse(result.stdout);
  }

  const record = {
    name,
    command: [binary === process.execPath ? 'node' : binary, ...args],
    exitCode: result.exitCode,
    signal: result.signal,
    error: result.error,
    timedOut: result.timedOut,
    log: `${name}.log`,
    logSha256: createHash('sha256').update(log).digest('hex'),
    testSummaries: [...log.matchAll(/^(?:# |ℹ )(tests|pass|fail|cancelled|skipped) (\d+)$/gm)].map(
      (match) => ({ name: match[1], count: Number(match[2]) }),
    ),
    details,
  };
  report.steps.push(record);

  if (result.exitCode !== 0) {
    failed = true;
    process.stderr.write(
      `${name} gagal (exit ${record.exitCode}, signal ${record.signal ?? 'none'}, ${record.error ?? 'tanpa spawn error'}); lihat ${join(output, record.log)}\n${log.slice(-5000)}\n`,
    );
  }

  return result;
}

async function contracts() {
  const app = resolve(env.KOTOBA_APP ?? join(root, '../kotoba-hub'));
  const status = () =>
    command('git', ['--no-optional-locks', '-C', app, 'status', '--porcelain=v1']);
  const before = await status();
  assert.equal(before.exitCode, 0, 'Checkout KotobaHub diperlukan untuk validator aktual');
  const head = await command('git', ['--no-optional-locks', '-C', app, 'rev-parse', 'HEAD']);
  const sourceManifest = join(root, 'tools/test-01/source-manifest.json');
  const manifestText = await readFile(sourceManifest, 'utf8');
  const manifest = JSON.parse(manifestText);
  const checkSources = async () => {
    for (const [name, expected] of Object.entries(manifest.files)) {
      const actual = createHash('sha256')
        .update(await readFile(join(app, name)))
        .digest('hex');
      assert.equal(actual, expected, `Source KotobaHub berubah: ${name}; audit ulang TEST-01`);
    }
  };
  report.app = {
    path: app,
    commit: head.stdout.trim(),
    auditedSourceCommit: manifest.commit,
    sourceManifestSha256: createHash('sha256').update(manifestText).digest('hex'),
    sourceFileCount: Object.keys(manifest.files).length,
    workingTreeUnchanged: false,
  };

  await checkSources();

  try {
    for (const task of ['uc-01', 'uc-02', 'uc-03', 'int-01']) {
      await step(task, process.execPath, ['--import', 'tsx', `tools/${task}/verify.mjs`], {
        KOTOBA_APP: app,
        KOTOBA_SOURCE_MANIFEST: sourceManifest,
      });
    }
  } finally {
    const after = await status();
    report.app.workingTreeUnchanged = after.exitCode === 0 && before.stdout === after.stdout;

    assert.ok(report.app.workingTreeUnchanged, 'Working tree KotobaHub berubah');

    await checkSources();
  }
}

async function integration() {
  const project = `test01-${process.pid}-${randomBytes(4).toString('hex')}`;
  const args = ['compose', '--file', join(root, 'compose.yaml'), '--project-name', project];
  const docker = async (tail) => {
    const result = await command('docker', [...args, ...tail], { QDRANT_HTTP_PORT: '0' });

    assert.equal(result.exitCode, 0, `Docker ${tail[0]} gagal: ${result.stderr || result.error}`);

    return result.stdout.trim();
  };
  report.qdrant = { project, cleanupSucceeded: false, loopbackOnly: true, server: null };

  try {
    await docker(['up', '--detach', 'qdrant']);
    const address = await docker(['port', 'qdrant', '6333']);

    assert.match(address, /^127\.0\.0\.1:\d+$/);

    const url = `http://${address}`;
    const container = await docker(['ps', '--quiet', 'qdrant']);
    let ready = false;

    for (let attempt = 0; attempt < 100; attempt++) {
      try {
        ready = (await fetch(`${url}/readyz`, { signal: AbortSignal.timeout(1000) })).ok;
      } catch {
        ready = false;
      }

      if (ready) {
        break;
      }
      await delay(100);
    }

    assert.ok(ready, 'Qdrant sementara tidak ready');

    report.qdrant.server = await (await fetch(url)).json();
    report.qdrant.image =
      'qdrant/qdrant:v1.20.2@sha256:c5e32ee251293d2e1f4dd34890ad75eeee5a4f3821a121d6d8b7e4323448b386';
    report.qdrant.clientVersion = JSON.parse(
      await readFile(join(root, 'node_modules/@qdrant/js-client-rest/package.json'), 'utf8'),
    ).version;
    const integrationEnv = {
      RAG01_QDRANT_URL: url,
      RAG01_CONTAINER_ID: container,
      STORE01_QDRANT_URL: url,
      STORE01_CONTAINER_ID: container,
      ADP03_RETRY_FIXTURE: 'false',
    };

    // Storage restart fixtures run separately from retrieval to avoid concurrent restarts.
    await step(
      'storage',
      process.execPath,
      [
        '--import',
        'tsx',
        '--test',
        '--test-reporter=tap',
        '--test-concurrency=1',
        'tests/integration/storage/store.integration.ts',
        'tests/integration/ingestion/indexing.integration.ts',
      ],
      integrationEnv,
    );

    // The persistence fixture restarts Docker; an ephemeral host port may change.
    const restartedAddress = await docker(['port', 'qdrant', '6333']);

    assert.match(restartedAddress, /^127\.0\.0\.1:\d+$/);

    integrationEnv.RAG01_QDRANT_URL = `http://${restartedAddress}`;
    integrationEnv.STORE01_QDRANT_URL = `http://${restartedAddress}`;

    await step(
      'retrieval-pipelines',
      process.execPath,
      [
        '--import',
        'tsx',
        '--test',
        '--test-reporter=tap',
        '--test-concurrency=1',
        'tests/integration/retrieval/retrieval.integration.ts',
        'tests/integration/retrieval/rubric.integration.ts',
        'tests/integration/pipelines/single-stage.integration.ts',
        'tests/integration/pipelines/adaptive.integration.ts',
        'tests/integration/pipelines/test-01.integration.ts',
      ],
      integrationEnv,
    );
    await step(
      'adaptive-retries',
      process.execPath,
      [
        '--import',
        'tsx',
        '--test',
        '--test-reporter=tap',
        'tests/integration/pipelines/adaptive.integration.ts',
      ],
      { ...integrationEnv, ADP03_RETRY_FIXTURE: 'true' },
    );
  } finally {
    // Only this invocation's unique project and disposable volumes are removed.
    await docker(['down', '--volumes', '--remove-orphans']);
    report.qdrant.cleanupSucceeded = true;
  }
}

try {
  const boundFiles = [
    'package.json',
    'eslint.config.mjs',
    'tools/test-01/run.mjs',
    'tools/test-01/source-manifest.json',
    'tools/test-01/eval-binding-audit.json',
    'tools/uc-01/verify.mjs',
    'tools/uc-02/verify.mjs',
    'tools/uc-03/verify.mjs',
    'tests/unit/evaluation/runtime-accounting.test.ts',
    'tests/integration/pipelines/test-01.integration.ts',
    'research/evaluation/eval-01-v1/manifest.json',
  ];
  report.sourceBindings = Object.fromEntries(
    await Promise.all(
      boundFiles.map(async (name) => [
        name,
        createHash('sha256')
          .update(await readFile(join(root, name)))
          .digest('hex'),
      ]),
    ),
  );
  const npmVersion = await command('npm', ['--version']);

  assert.equal(npmVersion.exitCode, 0, 'Versi npm tidak dapat dibaca');

  report.npm = npmVersion.stdout.trim();

  if (selection === '--all' || selection === '--offline') {
    await step('offline', 'npm', ['run', 'check'], {}, 300000);
  }

  if (selection === '--all' || selection === '--contracts') {
    await contracts();
  }

  if (selection === '--all' || selection === '--integration') {
    await integration();
  }
} catch (error) {
  failed = true;
  report.error = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${report.error}\n`);
} finally {
  report.completedAt = new Date().toISOString();
  report.exitCode = failed ? 1 : 0;
  report.fullAcceptanceRun = selection === '--all' && !failed;
  await writeFile(join(output, 'verification.json'), JSON.stringify(report, null, 2) + '\n');
  process.stdout.write(`Bukti TEST-01: ${join(output, 'verification.json')}\n`);
  process.exitCode = report.exitCode;
}
