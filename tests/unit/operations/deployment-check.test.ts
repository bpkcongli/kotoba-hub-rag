import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { chmod, copyFile, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { checkMountedRuntime } from '@/bootstrap/deployment-check';
import { readGradingBundle } from '@/bootstrap/grading-config';
import { ConfigError } from '@/shared/errors/config-error';

const root = process.cwd();
const bundle = resolve('research/rubrics/uc-02-v3/bundle.json');
const bundleDigest = createHash('sha256')
  .update(await readFile(bundle))
  .digest('hex');
const deploymentEnv = {
  API_SERVICE_TOKEN: 'ops01-fixture-service-token',
  API_ALLOWED_MODES: 'LLM_ONLY',
  API_CORPUS_VERSION: 'uc-02-rubric-v3',
  OPENAI_ENABLED: 'true',
  OPENAI_API_KEY: 'ops01-fixture-provider-key',
  HF_INFERENCE_ENABLED: 'false',
  QDRANT_ENABLED: 'false',
  RETRIEVAL_ENABLED: 'false',
  RETRIEVAL_INDEX_MANIFEST: resolve('research/rubrics/uc-02-v3/index-manifest.json'),
  UC02_RUBRIC_BUNDLE: bundle,
  UC02_RUBRIC_BUNDLE_SHA256: bundleDigest,
};

await test('OPS-01 deployment validator loads real approved source/rubric/manifest with disabled remote retrieval and zero paid calls', async (t) => {
  let calls = 0;
  t.mock.method(globalThis, 'fetch', () => {
    calls++;
    throw new Error('Provider calls forbidden');
  });

  await checkMountedRuntime(deploymentEnv);

  assert.equal(calls, 0);
  await assert.rejects(checkMountedRuntime({ ...deploymentEnv, API_ALLOWED_MODES: 'ADAPTIVE' }), {
    stage: 'config',
    code: 'MODE_CAPABILITY_MISSING',
  });
  await assert.rejects(
    checkMountedRuntime({ ...deploymentEnv, API_CORPUS_VERSION: 'wrong-corpus' }),
    { stage: 'retrieval-manifest', code: 'CORPUS_MISMATCH' },
  );
  await assert.rejects(
    checkMountedRuntime({ ...deploymentEnv, RETRIEVAL_ENABLED: 'true', QDRANT_ENABLED: 'true' }),
    { stage: 'retrieval-manifest', code: 'RETRIEVAL_CONFIG_MISMATCH' },
  );
  assert.equal(calls, 0);
});

await test('OPS-01 grading diagnostics distinguish missing source, missing rubric and checksum without private error bodies', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'ops01-source-missing-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(join(directory, 'research/corpus/data-01-v3'), { recursive: true });
  await copyFile(
    resolve('research/corpus/current.json'),
    join(directory, 'research/corpus/current.json'),
  );
  await copyFile(
    resolve('research/corpus/data-01-v3/manifest.json'),
    join(directory, 'research/corpus/data-01-v3/manifest.json'),
  );

  process.chdir(directory);
  try {
    await assert.rejects(readGradingBundle(deploymentEnv), (error: unknown) => {
      assert.ok(error instanceof ConfigError);
      assert.deepEqual(error.fields, ['SOURCE_CORPUS_MISSING']);
      assert.doesNotMatch(error.message, /private|source-inventory|\.jsonl/);

      return true;
    });

    await chmod(join(directory, 'research/corpus/current.json'), 0);

    await assert.rejects(readGradingBundle(deploymentEnv), {
      fields: ['SOURCE_CORPUS_PERMISSION_DENIED'],
    });
  } finally {
    process.chdir(root);
  }

  await assert.rejects(
    readGradingBundle({
      ...deploymentEnv,
      UC02_RUBRIC_BUNDLE: join(directory, 'missing-secret-body.json'),
    }),
    { fields: ['UC02_RUBRIC_BUNDLE_MISSING'] },
  );
  await assert.rejects(
    readGradingBundle({ ...deploymentEnv, UC02_RUBRIC_BUNDLE_SHA256: '0'.repeat(64) }),
    { fields: ['UC02_RUBRIC_BUNDLE_INTEGRITY_ERROR'] },
  );
});
