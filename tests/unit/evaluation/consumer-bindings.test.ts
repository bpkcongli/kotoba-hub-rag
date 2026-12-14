import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  amendedBindings,
  consumerRoot,
  requiredFreezeBindings,
  verifyConsumerBindings,
} from '@eval02/consumer-bindings';

const sha = (value: string) => createHash('sha256').update(value).digest('hex');

await test('versioned amendments bind both historical and current bytes and reject other versions/paths', () => {
  const historical = { 'source.ts': sha('old'), 'rubric.json': sha('rubric') };
  const amendment = { historicalSha256: sha('old'), consumerSha256: sha('new') };

  const expected = amendedBindings(historical, { 'source.ts': amendment });

  assert.deepEqual(expected, { 'source.ts': sha('new'), 'rubric.json': sha('rubric') });
  assert.equal(historical['source.ts'], sha('old'));
  assert.throws(() => amendedBindings(historical, { 'missing.ts': amendment }), /salah versi/);
  assert.throws(
    () => amendedBindings({ 'source.ts': sha('other') }, { 'source.ts': amendment }),
    /salah versi/,
  );
  assert.throws(() =>
    amendedBindings(historical, { 'source.ts': { ...amendment, consumerSha256: 'bad' } }),
  );
});

await test('consumer verifies unchanged data and exact source lock, rejecting additional drift and edited manifests', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'review01-bindings-'));
  const cwd = process.cwd();
  const manifestPath = 'historical.json';
  const historical = JSON.stringify({
    files: { 'source.ts': sha('old'), 'rubric.json': sha('rubric') },
  });
  const lock = {
    schemaVersion: 'review-01-consumer-bindings-v1',
    mainFreezeReady: false,
    consumerFiles: { 'consumer.ts': sha('consumer') },
    manifests: {
      [manifestPath]: {
        sha256: sha(historical),
        amendments: { 'source.ts': { historicalSha256: sha('old'), consumerSha256: sha('new') } },
      },
    },
  };

  try {
    await mkdir(join(directory, consumerRoot), { recursive: true });
    await writeFile(join(directory, consumerRoot, 'manifest.json'), JSON.stringify(lock));
    await writeFile(join(directory, manifestPath), historical);
    await writeFile(join(directory, 'source.ts'), 'new');
    await writeFile(join(directory, 'consumer.ts'), 'consumer');
    await writeFile(join(directory, 'rubric.json'), 'rubric');
    process.chdir(directory);

    await verifyConsumerBindings(manifestPath);

    await writeFile('source.ts', 'new unaudited change');

    await assert.rejects(verifyConsumerBindings(manifestPath), /Binding consumer berubah/);

    await writeFile('source.ts', 'new');
    await writeFile('rubric.json', 'modified rubric');

    await assert.rejects(verifyConsumerBindings(manifestPath), /Binding consumer berubah/);

    await writeFile('rubric.json', 'rubric');
    await writeFile('consumer.ts', 'edited guard');

    await assert.rejects(verifyConsumerBindings(manifestPath), /Source consumer berubah/);

    await writeFile('consumer.ts', 'consumer');
    await writeFile(manifestPath, historical + '\n');

    await assert.rejects(verifyConsumerBindings(manifestPath), /Manifest historis berubah/);

    for (const path of requiredFreezeBindings) {
      if (path !== `${consumerRoot}/manifest.json`) {
        await mkdir(join(path, '..'), { recursive: true });
        await writeFile(path, 'fixture');
      }
    }

    const files = Object.fromEntries(
      await Promise.all(
        requiredFreezeBindings.map(
          async (path) => [path, sha(await readFile(path, 'utf8'))] as const,
        ),
      ),
    );
    const fresh = JSON.stringify({
      schemaVersion: 'eval-02b-human-freeze-v2',
      files: { ...files, 'rubric.json': sha('rubric') },
    });
    await writeFile('fresh-freeze.json', fresh);

    await assert.rejects(verifyConsumerBindings('fresh-freeze.json'));

    await verifyConsumerBindings('fresh-freeze.json', { allowNewFreeze: true });
    await writeFile('rubric.json', 'modified rubric');

    await assert.rejects(
      verifyConsumerBindings('fresh-freeze.json', { allowNewFreeze: true }),
      /Binding frozen berubah/,
    );

    const missing = { ...files };
    delete missing['tools/eval-02/icc.ts'];
    await writeFile(
      'missing-freeze.json',
      JSON.stringify({ schemaVersion: 'eval-02b-human-freeze-v2', files: missing }),
    );

    await assert.rejects(
      verifyConsumerBindings('missing-freeze.json', { allowNewFreeze: true }),
      /wajib hilang/,
    );
  } finally {
    process.chdir(cwd);
    await rm(directory, { recursive: true, force: true });
  }
});
