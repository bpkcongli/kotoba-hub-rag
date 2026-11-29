// Probe kompatibilitas opt-in: source aplikasi dibaca, provider dan log diganti mock.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const app = resolve(process.env.KOTOBA_APP ?? join(root, '../kotoba-hub'));
const requireApp = createRequire(join(app, 'package.json'));
const manifest = JSON.parse(
  await readFile(
    process.env.KOTOBA_SOURCE_MANIFEST ?? join(root, 'contracts/v1/source-manifest.json'),
    'utf8',
  ),
);
const status = () =>
  execFileSync('git', ['--no-optional-locks', '-C', app, 'status', '--porcelain=v1'], {
    encoding: 'utf8',
  });
const before = status();

async function checkSources() {
  for (const [name, expected] of Object.entries(manifest.files)) {
    const hash = createHash('sha256')
      .update(await readFile(join(app, name)))
      .digest('hex');

    assert.equal(
      hash,
      expected,
      `Source KotobaHub berubah: ${name}; audit ulang sebelum verifikasi.`,
    );
  }
}

await checkSources();

for (const [name, version] of Object.entries({ zod: '4.6.5', esbuild: '0.25.12' })) {
  assert.equal(requireApp(`${name}/package.json`).version, version, `Dependency audit: ${name}`);
}

const { onboardingScenarios } = await import(
  pathToFileURL(join(root, 'tests/__fixtures__/onboarding-fixture.ts')).href
);
const { validateOutput } = await import(
  pathToFileURL(join(root, 'src/modules/rag/application/generation/schema.ts')).href
);
const scratch = await mkdtemp(join(tmpdir(), 'kotoba-uc03-'));

try {
  const entry = join(scratch, 'app-probe.mjs');

  await requireApp('esbuild').build({
    stdin: {
      contents: `
        import { AiServiceImpl } from ${JSON.stringify(join(app, 'src/backend/shared/application/services/impl/ai.service.impl.ts'))};
        import { readAiEnv } from ${JSON.stringify(join(app, 'src/backend/shared/infrastructure/config/ai-env.ts'))};

        export async function probe(operation, payload, output) {
          let calls = 0;
          const completions = [];
          const provider = {
            name: 'UC03_MOCK',
            async generate() {
              calls++;
              return { outputText: JSON.stringify(output), providerRequestId: null, usage: null };
            },
          };
          const logs = {
            async start() {},
            async recordAttempt() {},
            async complete(_id, completion) { completions.push(completion.requestStatus); },
          };
          const config = { ...readAiEnv({}), maxRetries: 0, retryDelayMs: 0, maxInputChars: 100000 };
          const service = new AiServiceImpl(provider, logs, config, async () => {});

          try {
            const data = await service[operation === 'normalize' ? 'summarizePlacement' : 'generateStudyRecommendation'](payload);
            return { accepted: true, data, calls, completions };
          } catch (error) {
            return { accepted: false, code: error.code, calls, completions };
          }
        }
      `,
      resolveDir: app,
      sourcefile: 'uc03-app-probe.mjs',
      loader: 'js',
    },
    outfile: entry,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node24',
    tsconfig: join(app, 'tsconfig.json'),
    nodePaths: [join(app, 'node_modules')],
    banner: {
      js: 'import { createRequire as uc03CreateRequire } from "node:module"; const require = uc03CreateRequire(import.meta.url);',
    },
    logLevel: 'silent',
  });

  const { probe } = await import(pathToFileURL(entry).href);
  const checks = [];

  for (const scenario of onboardingScenarios()) {
    const expected = scenario.expected === null;
    const original = JSON.stringify({ request: scenario.request, output: scenario.output });
    const failure = validateOutput(scenario.operation, scenario.request, scenario.output);
    const result = await probe(scenario.operation, scenario.request.payload, scenario.output);

    assert.equal(failure, scenario.expected, `${scenario.name}: hasil validator RAG`);
    assert.equal(result.accepted, expected, `${scenario.name}: hasil validator KotobaHub`);
    assert.equal(result.calls, 1, `${scenario.name}: tanpa retry aplikasi`);
    assert.deepEqual(result.completions, [expected ? 'SUCCEEDED' : 'FAILED'], scenario.name);

    if (expected) {
      assert.deepEqual(result.data, scenario.output, `${scenario.name}: output tidak dimutasi`);
    } else {
      assert.equal(result.code, 'INVALID_OUTPUT', scenario.name);
      assert.equal(Object.hasOwn(result, 'data'), false, scenario.name);
    }

    assert.equal(
      JSON.stringify({ request: scenario.request, output: scenario.output }),
      original,
      `${scenario.name}: fixture tidak dimutasi`,
    );

    checks.push({ name: scenario.name, accepted: expected, ragFailure: failure });
  }

  await checkSources();

  assert.equal(status(), before, 'Working tree KotobaHub berubah selama probe.');

  console.log(
    JSON.stringify(
      {
        task: 'UC-03',
        verifiedAtUtc: new Date().toISOString(),
        node: process.version,
        auditedSourceCommit: manifest.commit,
        currentSourceCommit: execFileSync(
          'git',
          ['--no-optional-locks', '-C', app, 'rev-parse', 'HEAD'],
          {
            encoding: 'utf8',
          },
        ).trim(),
        sourceFilesMatched: Object.keys(manifest.files).length,
        appWorkingTreeUnchanged: true,
        passed: checks.length,
        failed: 0,
        accepted: checks.filter((check) => check.accepted).length,
        rejected: checks.filter((check) => !check.accepted).length,
        networkCalls: 0,
        paidCalls: 0,
        databaseWrites: 0,
        checks,
        limitations: [
          'AiServiceImpl aktual dipanggil dengan mock provider/log; bukan adapter HTTP KotobaHub INT-01.',
          'Fixture sintetis membuktikan invariant struktural; kualitas klaim dan rekomendasi belum dinilai manusia.',
          'Konfirmasi klaim dan policy rekomendasi deterministik tetap milik KotobaHub; probe tidak menulis profil/mastery.',
        ],
      },
      null,
      2,
    ),
  );
} finally {
  await rm(scratch, { recursive: true, force: true });
}
