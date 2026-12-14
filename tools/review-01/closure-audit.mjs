import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { selectReview } from '@eval02/sampling';

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const json = async (path) => JSON.parse(await readFile(path, 'utf8'));
const closurePath = 'research/evaluation/eval-02-closure-20261213/closure.json';
const acceptancePath = 'research/evaluation/eval-02-v2/acceptance-20261213/decision.json';
const reportPath = 'docs/research/EVAL-02-closure.md';
const auditRoot = 'research/evaluation/review-01-consumer-v1';
const closure = await json(closurePath);
const acceptance = await json(acceptancePath);
const consumer = await json(`${auditRoot}/manifest.json`);
const current = await json('research/evaluation/eval-02-v2/current.json');
const results = await json(closure.calibration.source);
const replay = await json(
  'docs/verification/evidence/review-01-fixes-20261214/v2-full-replay-closure.json',
);
const output = process.argv[2];

assert.ok(output && process.argv.length === 3, 'Gunakan path bukti baru, tanpa overwrite');
assert.equal(closure.status, 'DONE');
assert.equal(acceptance.status, 'DONE');
assert.equal(current.status, 'DONE');
assert.equal(acceptance.finalCalibrationApproved, true);
assert.equal(closure.mainExperimentAuthorized, false);
assert.equal(current.mainFreezeReady, false);
assert.deepEqual(closure.calibration.parentQ, acceptance.parentQ);
assert.equal(results.parentQ.point.value, acceptance.parentQ.icc);
assert.deepEqual(results.parentQ.bootstrap.interval, acceptance.parentQ.ci95);
assert.equal(results.parentQ.completePairs, acceptance.parentQ.completePairs);
assert.deepEqual(results.componentThresholdCounts, closure.calibration.componentThresholdCounts);
assert.equal(replay.status, 'PASS_COHORT_SPECIFIC_FULL_CHAIN_REPLAY');
assert.equal(replay.parentQ.point.value, acceptance.parentQ.icc);
assert.deepEqual(replay.parentQ.bootstrap.interval, acceptance.parentQ.ci95);

const closureBindings = [];

for (const [path, expected] of Object.entries(closure.sourceBindings)) {
  const actual = sha(await readFile(path));
  let resolution = 'IDENTICAL_TO_CLOSURE';

  if (actual !== expected) {
    assert.equal(path, 'tools/eval-02/v2-workflow.ts');
    assert.equal(sha(await readFile(`${auditRoot}/baseline/${path}`)), expected);
    assert.equal(consumer.consumerFiles[path], actual);
    resolution = 'VERSIONED_CONSUMER_WITH_BASELINE_AND_FULL_COHORT_REPLAY';
  }

  closureBindings.push({ path, expected, actual, resolution });
}

for (const [path, expected] of Object.entries(acceptance.bindings)) {
  assert.equal(sha(await readFile(path)), expected, path);
}

const mainPath = 'research/datasets/ds-02-v2/main.json';
const schedulePath = 'research/datasets/ds-02-v2/human-review-plan.json';
const dataset = await json(mainPath);
const schedule = await json(schedulePath);
const selection = selectReview(
  dataset.cases.map((row) => ({
    caseId: row.case_id,
    split: row.split,
    useCase: row.evaluation.use_case,
    complexity: row.evaluation.complexity,
    operations: row.evaluation.required_operations,
  })),
  'main',
  schedule.seed,
);

assert.equal(schedule.dataset_sha256, sha(await readFile(mainPath)));
assert.deepEqual(selection, schedule.units);
assert.equal(selection.length, 360);
assert.equal(
  selection.reduce((sum, row) => sum + row.operations.length, 0),
  480,
);
assert.equal(new Set(selection.map((row) => row.caseId)).size, 120);
assert.equal(schedule.selected_failures_replaced, false);

const strata = new Map();

for (const row of selection) {
  const key = `${row.mode}/${row.useCase}/${row.complexity}`;
  const cases = strata.get(key) ?? new Set();
  cases.add(row.caseId);
  strata.set(key, cases);
}

assert.equal(strata.size, 36);
assert.ok([...strata.values()].every((cases) => cases.size === 10));

const report = await readFile(reportPath, 'utf8');
const links = [];

for (const match of report.matchAll(/\[[^\]]+\]\(([^)]+)\)/gu)) {
  const target = match[1];

  if (/^https?:/u.test(target)) {
    continue;
  }

  const path = resolve(dirname(reportPath), target.split('#')[0]);

  if (path === resolve(output)) {
    links.push({ target, status: 'THIS_NEW_AUDIT_WRITTEN_EXCLUSIVELY_AFTER_ALL_ASSERTIONS' });
  } else {
    await readFile(path);
    links.push({ target, status: 'EXISTS' });
  }
}

const unitPath = 'docs/verification/evidence/review-01-fixes-20261214/unit-closure.log';
const unit = await readFile(unitPath, 'utf8');
const count = (name) => Number(unit.match(new RegExp(`^ℹ ${name} (\\d+)$`, 'mu'))?.[1]);

assert.ok(count('tests') >= 1051);
assert.equal(count('pass'), count('tests'));
assert.equal(count('fail'), 0);
assert.equal(count('cancelled'), 0);
assert.equal(count('skipped'), 0);

const evidence = {
  schemaVersion: 'eval-02-closure-audit-v1',
  auditedAt: new Date().toISOString(),
  auditDate: '2026-12-14',
  timezone: 'Asia/Jakarta',
  node: process.version,
  status: 'PASS_NEW_AUDIT_NOT_RECOVERED_HISTORICAL_EVIDENCE',
  scope: 'R01-03_CLOSURE_STATUS_BINDINGS_RESULTS_LINKS_SAMPLING_AND_CURRENT_TECHNICAL_TESTS',
  missingHistoricalEvidenceRecovered: false,
  closureBindings,
  acceptanceBindingsVerified: Object.keys(acceptance.bindings).length,
  results: {
    parentQ: acceptance.parentQ,
    componentThresholdCounts: results.componentThresholdCounts,
    invalidAssessments: results.execution.invalidAssessments,
  },
  sampling: {
    actualDataset: mainPath,
    schedule: schedulePath,
    parents: selection.length,
    childSlots: 480,
    cases: 120,
    strata: strata.size,
    selectedFailuresReplaced: false,
  },
  links,
  technicalEvidence: {
    fullReplay: 'docs/verification/evidence/review-01-fixes-20261214/v2-full-replay-closure.json',
    unitSuite: unitPath,
    tests: count('tests'),
    passed: count('pass'),
    failed: count('fail'),
  },
  bindings: Object.fromEntries(
    await Promise.all(
      [
        closurePath,
        acceptancePath,
        reportPath,
        mainPath,
        schedulePath,
        unitPath,
        'tools/review-01/closure-audit.mjs',
        `${auditRoot}/manifest.json`,
        'docs/verification/evidence/review-01-fixes-20261214/v2-full-replay-closure.json',
      ].map(async (path) => [path, sha(await readFile(path))]),
    ),
  ),
  paidProviderCalls: 0,
  databaseWrites: 0,
  independentHumanValidation: false,
  mainFreezeReady: false,
};

await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(evidence, null, 2) + '\n', { flag: 'wx' });
console.log(
  JSON.stringify(
    {
      status: evidence.status,
      closureBindings: closureBindings.length,
      acceptanceBindings: evidence.acceptanceBindingsVerified,
      sampling: evidence.sampling,
      tests: count('tests'),
    },
    null,
    2,
  ),
);
