import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import {
  auditDataset,
  auditSplit,
  datasetValidator,
  directory,
  hash,
  loadArtifacts,
} from './dataset.mjs';

const artifacts = await loadArtifacts();
const validate = await datasetValidator();

assert.ok(validate(artifacts.pilot), JSON.stringify(validate.errors));

for (const [path, expected] of Object.entries(artifacts.manifest.files)) {
  assert.equal(
    hash(await readFile(path)),
    expected,
    `Pinned file changed: ${path}; version/review dataset explicitly.`,
  );
}

const inventory = (await readFile('research/corpus/data-01-v3/source-inventory.jsonl', 'utf8'))
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line));
const audit = auditDataset(artifacts, inventory);
const split = auditSplit(artifacts.pilot, []);
const report = {
  task: 'DS-01',
  status: 'OFFLINE_CANDIDATE_VERIFIED_NOT_FROZEN',
  node: process.version,
  manifestSha256: hash(await readFile(`${directory}/manifest.json`)),
  audit,
  split,
  humanReview: artifacts.review.status,
  humanReviewRecord: `${directory}/review.json`,
  finalQrels: 'BLOCKED_PENDING_RESEARCHER_JUDGMENTS',
  mainOverlap: 'NOT_VERIFIED_MAIN_ABSENT',
  providerCalls: 0,
  databaseWrites: 0,
  runtimeSchemaChecks: audit.children * 3,
  allRequestReliability: {
    pilotExpectedRejectionFloor: audit.plannedAllRequestErrorFloor,
    pilotDomainSchemaSuccessCeiling: audit.plannedDomainSchemaSuccessCeiling,
    mainCases: 120,
    mainRepetitions: 5,
    mainMaxRejectionCasesForErrorCeiling: Math.floor(120 * 0.02),
    mainMaxRejectionCasesForDomainSchemaSuccess: Math.floor(120 * 0.01),
    caveat:
      'Batas ideal bila tidak ada failure tambahan; error-envelope JSON valid bukan domain-schema pass. Komposisi main ditentukan DS-02 sebelum freeze.',
  },
};
const encoded = JSON.stringify(report, null, 2) + '\n';

if (process.argv.includes('--write')) {
  await writeFile('docs/research/DS-01-verification-v4-active.json', encoded);
}

console.log(encoded);
