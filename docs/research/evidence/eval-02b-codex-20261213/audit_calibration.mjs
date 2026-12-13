import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const hash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
const [analysisPath, ledgerPath] = process.argv.slice(2);
assert.ok(analysisPath && ledgerPath, 'Use analysis.json session-ledger.json');

const report = read(analysisPath);
const ledger = read(ledgerPath);
const imported = read(resolve(dirname(analysisPath), 'judge-import/report.json'));
const protocol = read('research/evaluation/eval-02-v1/protocol.json');
const dataset = read('research/datasets/ds-01-v4/pilot.json');

for (const [path, expected] of Object.entries(report.bindings)) {
  assert.equal(hash(path), expected, `Analysis binding: ${path}`);
}

assert.equal(report.provenance, 'OBSERVED_OUTPUTS');
assert.equal(report.phase, 'PILOT_CALIBRATION');
assert.equal(report.human.humanRaterId, 'ADR');
assert.equal(report.human.humanFrozenBeforeJudgeDisclosure, true);
assert.equal(report.scheduledChildren, 96);
assert.equal(report.scheduledParents, 72);
assert.equal(report.cases, 24);
assert.equal(report.groups.length, 28);
assert.equal(report.parentQ.rows.length, 72);
assert.equal(imported.results.length, 96);
assert.equal(imported.scoreableSlots, 87);
assert.equal(imported.results.filter((row) => row.outcome === 'EXPECTED_REJECTION').length, 9);
assert.equal(report.disagreementSummary.scheduledComponentPairs, 672);
assert.equal(report.differences.length, 672);
assert.equal(report.noPooledComponentICC, true);
assert.equal(report.finalCalibrationApproved, false);
assert.equal(report.mainFreezeReady, false);
assert.equal(ledger.scheduledScoreableTasks, 87);
assert.ok(ledger.actualStartedSessions <= 87);
assert.equal(ledger.inFlightTasks, 0);
assert.equal(ledger.operatorRetries, 0);
assert.equal(ledger.modelFallback, false);
assert.equal(ledger.costUsd, null);
assert.equal(new Set(ledger.sessions.flatMap((row) => row.sessionReference ?? [])).size, ledger.actualStartedSessions);
assert.ok(ledger.sessions.every((row) => (row.externalToolEvents ?? 0) === 0));

// Independent arithmetic check from paired raw ratings. This does not reuse
// the TypeScript implementation or claim a second human semantic validation.
function icc(rows) {
  const pairs = rows.filter((row) => row.human.status === 'OK' && row.judge.status === 'OK');
  if (pairs.length < 2) return null;

  const a = pairs.map((row) => row.human.value);
  const b = pairs.map((row) => row.judge.value);
  if (a.every((x) => x === a[0]) && b.every((x) => x === b[0])) return null;

  const n = pairs.length;
  const average = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const columnMeans = [average(a), average(b)];
  const grand = average(columnMeans);
  const rowMeans = a.map((value, i) => (value + b[i]) / 2);
  const msr = 2 * rowMeans.reduce((sum, value) => sum + (value - grand) ** 2, 0) / (n - 1);
  const msc = n * columnMeans.reduce((sum, value) => sum + (value - grand) ** 2, 0);
  const mse = pairs.reduce((sum, _, i) => sum + (a[i] - rowMeans[i] - columnMeans[0] + grand) ** 2 + (b[i] - rowMeans[i] - columnMeans[1] + grand) ** 2, 0) / (n - 1);
  const denominator = msr + mse + 2 * (msc - mse) / n;

  return denominator > 0 ? (msr - mse) / denominator : null;
}

let numericChecks = 0;
const allGroups = [...report.groups, report.parentQ];

for (const group of allGroups) {
  const expectedRows = group.operation === 'PARENT' ? 72 : 24;
  const agreement = group.agreement;
  const complete = group.rows.filter((row) => row.human.status === 'OK' && row.judge.status === 'OK');

  assert.equal(group.rows.length, expectedRows);
  assert.equal(new Set(group.rows.map((row) => JSON.stringify([row.caseId, row.mode, row.repetition]))).size, expectedRows);
  assert.equal(agreement.completePairs, complete.length);
  assert.equal(agreement.scheduledUnits, expectedRows);
  assert.equal(agreement.excludedUnits, expectedRows - complete.length);
  assert.equal(agreement.bootstrap.requested, protocol.icc.ci.replicates);
  assert.equal(agreement.bootstrap.seed, protocol.icc.ci.seed);
  assert.equal(agreement.bootstrap.confidence, 0.95);
  assert.equal(agreement.finalCalibrationApproved, false);

  const check = icc(group.rows);
  const point = agreement.point.value;

  if (check === null) assert.equal(point, null);
  else assert.ok(Math.abs(check - point) < 1e-12);

  assert.equal(agreement.pointMeetsThreshold, point === null ? null : point >= 0.75);

  if (point !== null) {
    assert.equal(agreement.bootstrap.valid + agreement.bootstrap.undefined, 10000);
    assert.equal(agreement.bootstrap.attempted, 10000);
    assert.equal(agreement.bootstrap.interval === null, agreement.bootstrap.undefined > 0);
  } else {
    assert.equal(agreement.bootstrap.interval, null);
    assert.equal(agreement.bootstrap.attempted, 0);
  }

  numericChecks++;
}

const onboardingIds = new Set(dataset.cases.filter((row) => row.evaluation.use_case === 'ONBOARDING').map((row) => row.case_id));

assert.ok(report.parentQ.rows.filter((row) => onboardingIds.has(row.caseId)).every((row) => row.human.value === null && row.judge.value === null));

const normalizeDifficulty = report.groups.find((row) => row.operation === 'normalize' && row.metric === 'difficulty_fit');

assert.equal(normalizeDifficulty.agreement.completePairs, 0);
assert.ok(normalizeDifficulty.rows.every((row) => row.human.status === 'NOT_APPLICABLE' && row.judge.status === 'NOT_APPLICABLE'));
assert.equal(report.differences.filter((row) => row.complete).length, report.disagreementSummary.completeComponentPairs);
assert.equal(report.differences.filter((row) => !row.complete).length, report.disagreementSummary.missingOrNotApplicablePairs);
assert.equal(report.differences.filter((row) => row.absoluteDifference !== null && row.absoluteDifference > 0).length, report.disagreementSummary.differingComponentPairs);

console.log(JSON.stringify({status:'PASS_OBSERVED_CALIBRATION_ACCOUNTING_NOT_RESEARCHER_SIGNOFF', scheduledChildren:96, scheduledParents:72, independentIccChecks:numericChecks, acceptedJudgeAssessments:imported.acceptedAssessments, invalidJudgeAssessments:imported.invalidAssessments, actualStartedSessions:ledger.actualStartedSessions, finalCalibrationApproved:false}, null, 2));
