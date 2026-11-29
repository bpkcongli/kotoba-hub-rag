import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

const script = resolve(import.meta.dirname, 'release.mjs');
const repository = 'example/kotoba-hub-rag';
const commit = 'a'.repeat(40);
const base = {
  repository: { full_name: repository },
  head_repository: { full_name: repository },
  path: '.github/workflows/ci.yml',
  event: 'push',
  head_branch: 'main',
  status: 'completed',
  conclusion: 'success',
  head_sha: commit,
};

await test('OPS-01 release: accept only a matching successful push-main artifact', async (t) => {
  const temporary = await mkdtemp(join(tmpdir(), 'ops01-release-'));
  const directory = join(temporary, 'package');
  const preload = join(temporary, 'github-fixture.mjs');
  const env = {
    ...process.env,
    IMAGE_REPOSITORY: 'docker.io/example/kotoba-hub-rag',
    IMAGE_DIGEST: `sha256:${'b'.repeat(64)}`,
    GITHUB_SHA: commit,
    GITHUB_REPOSITORY: repository,
    PUBLISH_RUN_ID: '123',
    GH_TOKEN: 'synthetic-token',
  };

  await writeFile(
    preload,
    `globalThis.fetch = async () => ({status:200,json:async()=>JSON.parse(process.env.OPS01_GITHUB_FIXTURE)});`,
  );

  const run = (command, extra = {}, mock = false) =>
    spawnSync(
      process.execPath,
      [...(mock ? ['--import', preload] : []), script, command, directory],
      { env: { ...env, ...extra }, encoding: 'utf8' },
    );

  try {
    assert.equal(run('package').status, 0);
    assert.equal(run('write').status, 0);

    const original = await readFile(join(directory, 'release.json'));

    await t.test('valid artifact succeeds without a live GitHub request', () => {
      assert.equal(run('verify', { OPS01_GITHUB_FIXTURE: JSON.stringify(base) }, true).status, 0);
    });

    for (const [name, changed] of [
      ['fork source', { head_repository: { full_name: 'attacker/fork' } }],
      ['wrong workflow', { path: '.github/workflows/untrusted.yml' }],
      ['pull request', { event: 'pull_request' }],
      ['wrong branch', { head_branch: 'feature' }],
      ['unfinished run', { status: 'in_progress' }],
      ['failed run', { conclusion: 'failure' }],
      ['wrong commit', { head_sha: 'c'.repeat(40) }],
    ]) {
      await t.test(`reject ${name}`, () => {
        const result = run(
          'verify',
          { OPS01_GITHUB_FIXTURE: JSON.stringify({ ...base, ...changed }) },
          true,
        );

        assert.notEqual(result.status, 0);
      });
    }

    await t.test('reject tampered artifact binding', async () => {
      await writeFile(join(directory, 'runtime/bundle.json'), '{}');

      assert.notEqual(
        run('verify', { OPS01_GITHUB_FIXTURE: JSON.stringify(base) }, true).status,
        0,
      );
      assert.deepEqual(await readFile(join(directory, 'release.json')), original);
    });
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});
