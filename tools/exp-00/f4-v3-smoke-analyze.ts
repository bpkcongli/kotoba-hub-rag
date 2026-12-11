import assert from 'node:assert/strict';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { hash } from '@eval02/package';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { parseTraceEvent, type TraceEvent } from '@/modules/observability/application/events';

const [directory, output, ...extra] = process.argv.slice(2);

assert.ok(directory && output && !extra.length, 'Gunakan direktori-run path-report-baru.json');

function object(value: unknown): Record<string, unknown> {
  assert.ok(value && typeof value === 'object' && !Array.isArray(value));

  return value as Record<string, unknown>;
}

const result = object(JSON.parse(await readFile(`${directory}/result.json`, 'utf8')));
const accountingExport = object(result.accounting);

assert.deepEqual(accountingExport.unaccountedAttemptIds, []);

const accounting = aggregateAccounting(accountingExport.input);

assert.ok(Array.isArray(result.responses));
assert.ok(Array.isArray(result.inspection));

const rows = [];
const attemptIds = new Set<string>();
let eventCount = 0;

for (const entry of await readdir(`${directory}/ledger/events`)) {
  const events: TraceEvent[] = (await readFile(`${directory}/ledger/events/${entry}`, 'utf8'))
    .trim()
    .split('\n')
    .map((line) => parseTraceEvent(JSON.parse(line)));
  eventCount += events.length;
  const correlation = events[0]?.correlation;

  assert.ok(correlation?.executionId);

  const terminal = events.find((event) => event.data.kind === 'terminal')?.data;

  assert.ok(terminal?.kind === 'terminal');

  const routing = events.find((event) => event.data.kind === 'routing_decided')?.data;
  const path = events.find((event) => event.data.kind === 'adaptive_path_completed')?.data;
  const retrievals = events
    .map((event) => event.data)
    .filter((data) => data.kind === 'retrieval_completed');
  const attempts = events
    .map((event) => event.data)
    .filter((data) => data.kind === 'model_attempt');
  const rerank = events.find((event) => event.data.kind === 'deep_reranked')?.data;
  const inspection: Record<string, unknown> | undefined = result.inspection
    .map(object)
    .find((row) => object(row.correlation).executionId === correlation.executionId);

  assert.equal(inspection?.traceIntegrity, 'VALID');
  assert.equal(inspection.responseIntegrity, 'VALID');
  assert.equal(terminal.traceComplete, true);

  for (const attempt of attempts) {
    assert.ok(!attemptIds.has(attempt.attemptId));

    attemptIds.add(attempt.attemptId);
  }

  if (rerank?.kind === 'deep_reranked') {
    assert.deepEqual([...rerank.poolIds].sort(), rerank.scores.map((row) => row.chunkId).sort());
    assert.ok(attempts.some((row) => row.purpose === 'rerank' && row.httpStatus === 200));
  }

  rows.push({
    caseId: correlation.experiment?.caseId,
    operation: correlation.operation,
    executionId: correlation.executionId,
    expectedRoute: 'DEEP',
    initialDecision: routing?.kind === 'routing_decided' ? routing.initialDecision : null,
    reasons: routing?.kind === 'routing_decided' ? routing.reasons : [],
    features: routing?.kind === 'routing_decided' ? routing.features : null,
    finalPath: path?.kind === 'adaptive_path_completed' ? path.finalPath : null,
    terminal: terminal.outcome,
    code: terminal.code,
    successfulStages: retrievals.filter((row) => row.outcome === 'SUCCESS').map((row) => row.stage),
    actualRerankCalls: attempts.filter((row) => row.purpose === 'rerank').length,
    rerankPoolBijectionVerified: rerank?.kind === 'deep_reranked',
    retryEvents: events.filter((event) => event.data.kind === 'retry_scheduled').length,
    traceIntegrity: inspection.traceIntegrity,
    responseIntegrity: inspection.responseIntegrity,
  });
}

const providerDispatches = (await readdir(directory)).filter((name) =>
  /^provider-\d+-dispatch.json$/.test(name),
);

assert.equal(providerDispatches.length, attemptIds.size);

const report = {
  task: 'EXP01-F4',
  status: rows.every((row) => row.terminal === 'SUCCESS' && row.finalPath === 'DEEP')
    ? 'TARGETED_DEEP_EXECUTION_OBSERVED'
    : 'DIAGNOSTIC_COMPLETED_WITH_RETAINED_FAILURE',
  runId: result.runId,
  dataset: 'ds-01-pilot-v4',
  router: 'exp01-f4-router-v3',
  planSha256: hash(await readFile(`${directory}/plan.json`)),
  consentSha256: hash(await readFile(`${directory}/approved-scope.json`)),
  resultSha256: hash(await readFile(`${directory}/result.json`)),
  eventCount,
  uniqueAttempts: attemptIds.size,
  actualCalls: result.counts,
  rows: rows.sort((left, right) =>
    `${left.caseId}/${left.operation}`.localeCompare(`${right.caseId}/${right.operation}`),
  ),
  accounting,
  unaccountedAttemptIds: [],
  macroF1: null,
  calibrated: false,
  fullCalibrationRun: false,
  semanticOutputQualityValidated: false,
  comparisonLimit:
    'Selected DEEP cases with revised inputs; historical v2 comparison is lineage only. No FAST controls or counterfactual quality/latency/cost claims.',
};
await writeFile(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(
  JSON.stringify(
    {
      status: report.status,
      rows: report.rows,
      uniqueAttempts: report.uniqueAttempts,
      knownCost: accounting.runTotal,
    },
    null,
    2,
  ),
);
