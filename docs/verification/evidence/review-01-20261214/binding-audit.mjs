import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const sha256 = (body) => createHash('sha256').update(body).digest('hex');
const targets = [
  ['ACTIVE_DS01', 'research/datasets/ds-01-v4/manifest.json', 'files'],
  ['ACCEPTED_DS02', 'research/datasets/ds-02-v2/manifest.json', 'files'],
  ['ACTIVE_EVAL01', 'research/evaluation/eval-01-v1/manifest.json', 'files'],
  ['ACTIVE_EVAL02_CONSUMER', 'research/evaluation/eval-02-v1/manifest.json', 'files'],
  ['HISTORICAL_V2_PREPARATION', 'research/evaluation/eval-02-v2/manifest.json', 'files'],
  [
    'HISTORICAL_V2_FROZEN',
    'artifacts/eval-02/eval02b-v2-human-frozen-final-20261213/freeze.json',
    'files',
  ],
  [
    'CURRENT_EVAL_CLOSURE',
    'research/evaluation/eval-02-closure-20261213/closure.json',
    'sourceBindings',
  ],
  [
    'CURRENT_EVAL_ACCEPTANCE',
    'research/evaluation/eval-02-v2/acceptance-20261213/decision.json',
    'bindings',
  ],
];
const rows = [];

for (const [role, manifest, field] of targets) {
  const bytes = await readFile(manifest);
  const document = JSON.parse(bytes);
  const bindings = document[field];
  if (!bindings || typeof bindings !== 'object') throw new Error(`Missing ${field}: ${manifest}`);
  const files = [];

  for (const [path, expected] of Object.entries(bindings)) {
    try {
      const actual = sha256(await readFile(path));
      files.push({ path, expected, actual, matches: expected === actual });
    } catch (error) {
      files.push({ path, expected, actual: null, matches: false, error: error.code });
    }
  }

  rows.push({
    role,
    manifest,
    manifestSha256: sha256(bytes),
    checked: files.length,
    mismatches: files.filter((row) => !row.matches),
    files,
  });
}

let missingClosureEvidence;
try {
  await readFile('research/evaluation/eval-02-closure-20261213/verification.json');
  missingClosureEvidence = false;
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  missingClosureEvidence = true;
}

console.log(
  JSON.stringify(
    {
      task: 'REVIEW-01',
      node: process.version,
      scope: 'READ_ONLY_HASH_AUDIT_NOT_BINDING_REPAIR',
      rows,
      missingClosureEvidence,
    },
    null,
    2,
  ),
);
