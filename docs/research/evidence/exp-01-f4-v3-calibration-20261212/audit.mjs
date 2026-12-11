import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'));
const roots = ['discovery', 'validation'].map((phase) => ({
  phase,
  directory: `artifacts/exp-01-f4/v3-${phase}-20261212-01`,
}));
const phases = [];
const allAttemptIds = new Set();
const allRequestIds = new Set();
const artifactHashes = {};

for (const { phase, directory } of roots) {
  const report = await readJson(`${directory}/analysis.json`);
  const plan = await readJson(`${directory}/plan.json`);
  const events = await readJson(`${directory}/export/events.json`);
  const inspections = await readJson(`${directory}/export/operation-outcomes.json`);
  const exportManifest = await readJson(`${directory}/export/manifest.json`);
  const calls = await readJson(`${directory}/export/model-calls.json`);
  const snapshot = await readJson(`${directory}/server-config.json`);
  const reranked = events.filter((event) => event.data.kind === 'deep_reranked');
  const pathEvents = events.filter((event) => event.data.kind === 'adaptive_path_completed');
  const attempts = events.filter((event) => event.data.kind === 'model_attempt');
  const pairs = report.invariants.pairAudit.filter((row) => row.bothRetrievalObserved);

  assert.equal(report.provenance, 'OBSERVED_OUTPUTS');
  assert.equal(plan.datasetVersion, 'ds-01-pilot-v4');
  assert.equal(plan.slots.length, 96);
  assert.equal(new Set(plan.slots.map((row) => row.caseId)).size, 24);
  assert.equal(report.readiness.pilotClosed, true);
  assert.deepEqual(report.reconciliation.problems, []);
  assert.deepEqual(report.reconciliation.unaccountedAttemptIds, []);
  assert.deepEqual(report.reconciliation.preparedWithoutAttemptIds, []);
  assert.equal(pairs.length, 29);
  assert.ok(report.invariants.pairAudit.every((row) => row.retrievalEqual && row.contextEqual));
  assert.equal(report.invariants.contextBudgetsWithinCap, true);
  assert.ok(report.invariants.executionBounds.every((row) =>
    row.stage2ScopesPreserved && row.noStageAbove2 && row.rewriteCalls === 0 && row.retries === 0));
  assert.ok(pathEvents.every((event) =>
    event.data.retrievalStageCount <= 2 && event.data.rewriteCallCount === 0 &&
    event.data.providerRetryCount === 0 && event.data.schemaRetryCount === 0));
  assert.equal(events.filter((event) => event.data.kind === 'retry_scheduled').length, 0);

  for (const slot of plan.slots) {
    assert.ok(!allRequestIds.has(slot.requestId));

    allRequestIds.add(slot.requestId);
  }

  for (const event of attempts) {
    assert.ok(!allAttemptIds.has(event.data.attemptId));

    allAttemptIds.add(event.data.attemptId);
  }

  assert.deepEqual(
    calls.map((row) => row.accounting.attemptId).sort(),
    attempts.map((event) => event.data.attemptId).sort(),
  );

  for (const event of reranked) {
    const data = event.data;

    assert.deepEqual([...data.poolIds].sort(), data.scores.map((row) => row.chunkId).sort());
    assert.equal(new Set(data.poolIds).size, data.poolIds.length);
  }

  const admitted = inspections.filter((row) => row.inspection !== null);

  assert.ok(admitted.every((row) => row.inspection.traceIntegrity === 'VALID'));
  assert.ok(admitted.every((row) => row.inspection.responseIntegrity === 'VALID'));
  assert.equal(report.routing.deepEvidence.length, 17);
  assert.ok(report.routing.deepEvidence.every((row) =>
    row.stage2Succeeded && row.successfulRerankAttempts > 0 && row.rerankMapped && row.domainValid));

  for (const [name, expected] of Object.entries(exportManifest.files)) {
    const path = `${directory}/export/${name}`;

    assert.equal(sha(await readFile(path)), expected);

    artifactHashes[path] = expected;
  }

  for (const name of ['plan.json', 'manifest.json', 'server-config.json', 'environment.json',
    'researcher-review.json', 'approved-scope.json', 'analysis.json']) {
    const path = `${directory}/${name}`;
    artifactHashes[path] = sha(await readFile(path));
  }

  phases.push({
    phase,
    runId: report.runId,
    planSha256: report.planSha256,
    snapshotRouter: snapshot.router,
    initialPairsEqual: pairs.length,
    rejectedPairsWithoutRetrieval: report.invariants.pairAudit.length - pairs.length,
    admittedTraceAndResponseValid: admitted.length,
    rerankPoolBijectionsVerified: reranked.length,
    pathCountersWithinBounds: pathEvents.length,
    retries: 0,
    actualAttempts: attempts.length,
    generatorTranscripts: report.invariants.transcriptCount,
    deepExecutionsVerified: report.routing.deepEvidence.length,
    retainedFailures: inspections.filter((row) => row.outcome === 'FAILED').map((row) => ({
      slotId: row.slot.slotId,
      executionId: row.inspection?.correlation.executionId,
      validation: row.events.filter((event) => event.data.kind === 'generation_validated').map((event) => event.data),
    })),
  });
}

const selection = await readJson('research/experiments/exp-01-f4-v2/calibration-selection-20261212.json');

assert.deepEqual(phases[1].snapshotRouter, selection.policy);
assert.equal(allRequestIds.size, 192);
assert.equal(phases[0].actualAttempts + phases[1].actualAttempts, allAttemptIds.size);

const output = process.argv[2];

assert.ok(output, 'Gunakan audit.mjs output-baru.json');

await writeFile(output, JSON.stringify({
  task: 'EXP01-F4', recordedAt: new Date().toISOString(), status: 'LIVE_ARTIFACTS_VERIFIED',
  scriptSha256: sha(await readFile(import.meta.filename)), phases,
  uniqueDispatchRequestIds: allRequestIds.size, uniqueActualAttemptIds: allAttemptIds.size,
  artifactHashes, providerCallsFromAudit: 0, historicalResultsModified: false,
}, null, 2) + '\n', { flag: 'wx' });

console.log(JSON.stringify({ phases, uniqueActualAttemptIds: allAttemptIds.size }, null, 2));
