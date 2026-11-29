import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { hash, readJson } from './dataset.mjs';

const prior = 'research/datasets/ds-01-v1';
const output = 'research/datasets/ds-01-v2';
const corpus = 'research/corpus/data-01-v3';
const baseVersion = 'kotobahub-n5n4-data01-20261129-v3';
const rubricVersion = 'uc-02-rubric-v3';
const lines = async (path) => (await readFile(path, 'utf8')).trim().split('\n').map(JSON.parse);
const write = async (name, value) =>
  writeFile(`${output}/${name}.json`, JSON.stringify(value, null, 2) + '\n');

try {
  const current = await readJson(`${output}/manifest.json`);

  assert.equal(current.experiment_frozen, false, 'Frozen datasets require a new output version');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const oldInventory = await lines('research/corpus/data-01-v2/source-inventory.jsonl');
const inventory = new Map(
  (await lines(`${corpus}/source-inventory.jsonl`)).map((row) => [row.source_id, row]),
);

// Retaining judgments is allowed only for identical sources. A changed source needs adjudication.
for (const old of oldInventory) {
  assert.equal(inventory.get(old.source_id)?.content_checksum, old.content_checksum, old.source_id);
}

const original = await readJson(`${prior}/pilot.json`);
const pilot = structuredClone(original);
pilot.dataset_version = 'ds-01-pilot-v2';

for (const item of pilot.cases) {
  for (const child of item.runtime_input.operations) {
    child.corpus_version = child.operation === 'evaluate' ? rubricVersion : baseVersion;
  }
}

const schema = await readJson(`${prior}/dataset.schema.json`);
schema.properties.dataset_version.enum = [pilot.dataset_version];
const evidence = await readJson(`${prior}/evidence-map.json`);
evidence.universe_source = `${corpus}/source-inventory.jsonl`;
evidence.chunks = [];
evidence.official_guidance_chunks = [];
evidence.projection_status =
  'PINNED_CURRENT_PREPARATIONS; provisional judgments require researcher review for expanded universe';

for (const path of [
  'artifacts/data-02/preparation-20261129-v3/chunks.jsonl',
  'artifacts/uc-02/preparation-v3/chunks.jsonl',
]) {
  for (const chunk of await lines(path)) {
    const row = {
      chunk_id: chunk.chunkId,
      source_ids: chunk.sourceIds,
      corpus_version: chunk.corpusVersion,
      content_checksum: chunk.contentChecksum,
    };
    (chunk.jlptLevel === null ? evidence.official_guidance_chunks : evidence.chunks).push(row);
  }
}

await mkdir(output, { recursive: true });
await write('pilot', pilot);
await write('dataset.schema', schema);
await write('evidence-map', evidence);

for (const name of ['profiles', 'rubric', 'review']) {
  await writeFile(`${output}/${name}.json`, await readFile(`${prior}/${name}.json`));
}

const manifest = await readJson(`${prior}/manifest.json`);
manifest.dataset_version = pilot.dataset_version;
manifest.created_date = '2026-11-29';
manifest.supersedes = '../ds-01-v1/manifest.json';
manifest.corpus_bindings = { syllabus: baseVersion, evaluation: rubricVersion };
manifest.quota_decision.rationale =
  'Kuota kandidat DS-01 v1 dipertahankan: 18 N5/6 N4 dan 12 EN/12 ID. Corpus baru 36 N5/40 N4 tidak dipakai untuk mengubah desain kasus otomatis. Persetujuan kuota dan representativitas pada corpus yang lebih luas tetap menunggu peneliti.';
manifest.refresh = {
  date: '2026-11-29',
  prior_manifest_sha256: hash(await readFile(`${prior}/manifest.json`)),
  scope:
    'Corpus binding, source universe dan mapping chunk diperbarui. ID, payload domain, profil, family, reference, route, outcome dan provisional qrels dipertahankan.',
  unchanged_prior_sources: oldInventory.length,
  source_universe: inventory.size,
  corpus_content_approval_is_not_dataset_signoff: true,
  final_qrels_require_expanded_universe_review: true,
};
delete manifest.toolingBindingRefresh;

const replacements = [
  [prior, output],
  ['research/corpus/data-01-v2', corpus],
  ['research/chunking/data-02-v1', 'research/chunking/data-02-v2'],
  ['research/rubrics/uc-02-v2', 'research/rubrics/uc-02-v3'],
];
const files = Object.keys(manifest.files).map((path) =>
  replacements.reduce((value, [a, b]) => value.replace(a, b), path),
);
files.push(
  'research/chunking/data-02-v2/rubric-preparation-manifest.json',
  'tools/ds-01/refresh.mjs',
);
manifest.files = {};

for (const path of [...new Set(files)].sort()) {
  manifest.files[path] = hash(await readFile(path));
}

await write('manifest', manifest);
console.log(
  JSON.stringify({
    dataset: pilot.dataset_version,
    cases: pilot.cases.length,
    sources: inventory.size,
    syllabusMappings: evidence.chunks.length,
    guidanceMappings: evidence.official_guidance_chunks.length,
  }),
);
