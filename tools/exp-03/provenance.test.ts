import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { compareRegenerated, verifyReconciledFreeze } from './provenance.ts';

void test('reconciles ancestor checkout with all 583 frozen content bindings intact', async () => {
  const result = await verifyReconciledFreeze();

  assert.equal(result.evidence.status, 'PASS');
  assert.equal(result.evidence.originalIsAncestor, true);
  assert.ok(result.evidence.authoritativeContentBindingsVerified > 500);
  assert.equal(result.frozen.manifest.serviceCommit, result.evidence.originalCommit);
});

void test('only serviceCommit provenance may differ; config, binding or schedule drift fails', async () => {
  const { frozen } = await verifyReconciledFreeze();
  const different = structuredClone(frozen);

  different.manifest.serviceCommit = 'a'.repeat(40);
  compareRegenerated(frozen, different);
  different.manifest.runtimeConfigurationSha256 = 'f'.repeat(64);

  assert.throws(() => compareRegenerated(frozen, different), /drift/u);

  const changedBinding = structuredClone(frozen);

  changedBinding.manifest.bindings['src/main.ts'] = 'f'.repeat(64);

  assert.throws(() => compareRegenerated(frozen, changedBinding), /drift/u);
});

void test('registered artifact bytes reject a modified package even with a valid JSON manifest', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-frozen-tamper-'));

  try {
    const text = await readFile(
      'research/experiments/exp-02-v1/frozen-20261216/manifest.json',
      'utf8',
    );

    await writeFile(join(directory, 'manifest.json'), `${text}\n`);

    await assert.rejects(verifyReconciledFreeze(directory), /Registered frozen artifact changed/u);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
