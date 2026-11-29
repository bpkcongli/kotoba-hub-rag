import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, copyFile, writeFile, chmod } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const command = process.argv[2];
const directory = resolve(process.argv[3] ?? 'artifacts/ops-01/package');
const assets = [
  'bundle.json',
  'policy.json',
  'guidance-en.json',
  'guidance-id.json',
  'index-manifest.json',
];
const bindings = [
  'compose.production.yaml',
  'infra/qdrant/config.yaml',
  'scripts/deployment/ops.py',
  ...assets.map((name) => `runtime/${name}`),
  'source/research/corpus/current.json',
  'source/research/corpus/data-01-v3/manifest.json',
];

if (command === 'package') {
  await mkdir(join(directory, 'runtime'), { recursive: true });

  for (const name of assets) {
    await copyFile(join(root, 'research/rubrics/uc-02-v3', name), join(directory, 'runtime', name));
  }

  for (const name of bindings.filter((name) => !name.startsWith('runtime/'))) {
    await mkdir(resolve(directory, name, '..'), { recursive: true });
    await copyFile(join(root, name.replace(/^source\//, '')), join(directory, name));
  }

  for (const name of bindings) {
    await chmod(join(directory, name), 0o644);

    let parent = resolve(directory, name, '..');

    while (parent !== directory) {
      await chmod(parent, 0o755);

      parent = resolve(parent, '..');
    }
  }

  process.stdout.write(
    'Package operasi siap; tanpa secret, dataset evaluasi atau corpus mentah.\n',
  );
} else if (command === 'source') {
  // Local-only handoff. Never invoke in a publish workflow or upload this tree as a public artifact.
  const pointer = JSON.parse(await readFile(join(root, 'research/corpus/current.json'), 'utf8'));

  assert.equal(pointer.manifest, 'data-01-v3/manifest.json');
  assert.equal(pointer.public_redistribution_authorized, false);

  const manifestPath = join(root, 'research/corpus', pointer.manifest);
  const manifestBytes = await readFile(manifestPath);

  assert.equal(createHash('sha256').update(manifestBytes).digest('hex'), pointer.manifest_sha256);

  const manifest = JSON.parse(manifestBytes);
  const sourceRoot = join(directory, 'source');
  const copy = async (path, checksum) => {
    assert.ok(!path.startsWith('/') && !path.split('/').includes('..'));

    const bytes = await readFile(join(root, path));

    if (checksum) assert.equal(createHash('sha256').update(bytes).digest('hex'), checksum);

    await mkdir(resolve(sourceRoot, path, '..'), { recursive: true });
    await writeFile(join(sourceRoot, path), bytes, { mode: 0o644 });
    await chmod(join(sourceRoot, path), 0o644);
  };

  await copy('research/corpus/current.json');
  await copy('research/corpus/data-01-v3/manifest.json', pointer.manifest_sha256);

  for (const [name, entry] of Object.entries(manifest.artifacts)) {
    await copy(`research/corpus/data-01-v3/${name}`, entry.sha256);
  }

  for (const [name, entry] of Object.entries(manifest.immutable_snapshot_files)) {
    await copy(`${manifest.snapshot_directory}/${name}`, entry.sha256);
  }

  // Directory search permission is needed by container UID 1000 even when operator UID differs.
  const { readdir } = await import('node:fs/promises');
  const directories = [sourceRoot];

  for (const path of directories) {
    await chmod(path, 0o755);

    for (const entry of await readdir(path, { withFileTypes: true })) {
      if (entry.isDirectory()) directories.push(join(path, entry.name));
    }
  }

  process.stdout.write(
    'Source internal terverifikasi disalin lokal; transfer privat, jangan publish.\n',
  );
} else if (command === 'write') {
  const repository = process.env.IMAGE_REPOSITORY;
  const digest = process.env.IMAGE_DIGEST;
  const commit = process.env.GITHUB_SHA;

  assert.match(repository ?? '', /^docker\.io\/[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/);
  assert.match(digest ?? '', /^sha256:[a-f0-9]{64}$/);
  assert.match(commit ?? '', /^[a-f0-9]{40}$/);

  const hashes = {};

  for (const name of bindings) {
    hashes[name] = createHash('sha256')
      .update(await readFile(join(directory, name)))
      .digest('hex');
  }

  await writeFile(
    join(directory, 'release.json'),
    JSON.stringify(
      {
        schemaVersion: 'ops-01-v1',
        commit,
        image: `${repository}@${digest}`,
        bindings: hashes,
      },
      null,
      2,
    ) + '\n',
  );
} else if (command === 'verify') {
  // Only a successful push-main run of this repository's CI workflow may select a release.
  const runId = process.env.PUBLISH_RUN_ID;
  const repository = process.env.GITHUB_REPOSITORY;

  assert.match(runId ?? '', /^[1-9][0-9]*$/);
  assert.match(repository ?? '', /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/);

  const response = await fetch(`https://api.github.com/repos/${repository}/actions/runs/${runId}`, {
    headers: {
      authorization: `Bearer ${process.env.GH_TOKEN}`,
      accept: 'application/vnd.github+json',
    },
    signal: AbortSignal.timeout(15000),
  });

  assert.equal(response.status, 200);

  const run = await response.json();

  assert.equal(run.repository.full_name, repository);
  assert.equal(run.head_repository.full_name, repository);
  assert.equal(run.path, '.github/workflows/ci.yml');
  assert.equal(run.event, 'push');
  assert.equal(run.head_branch, 'main');
  assert.equal(run.status, 'completed');
  assert.equal(run.conclusion, 'success');

  const release = JSON.parse(await readFile(join(directory, 'release.json'), 'utf8'));

  assert.equal(release.schemaVersion, 'ops-01-v1');
  assert.equal(release.commit, run.head_sha);
  assert.match(
    release.image,
    new RegExp(
      `^${process.env.IMAGE_REPOSITORY?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}@sha256:[a-f0-9]{64}$`,
    ),
  );

  assert.deepEqual(Object.keys(release.bindings).sort(), [...bindings].sort());

  for (const name of bindings) {
    assert.equal(
      createHash('sha256')
        .update(await readFile(join(directory, name)))
        .digest('hex'),
      release.bindings[name],
    );
  }

  process.stdout.write(`Verified release ${release.commit}\n`);
} else {
  throw new Error('Gunakan package|write|verify <directory>');
}
