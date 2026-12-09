import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { evaluateOperations } from '@eval/operational';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { retrievalFromTrace } from '@eval/trace';
import { hash, loadPilot } from '@eval02/package';
import { exportExperiment } from '@exp/export';
import { loadPlan, planHash } from '@exp/plan';
import { ObservationStore } from '@/bootstrap/observation-store';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';

const [directory, output, ...extra] = process.argv.slice(2);

if (!directory || !output || extra.length) {
  throw new Error('Gunakan analyze.ts stopped-run new-report.json');
}

const plan = await loadPlan(directory);
const pilot = await loadPilot();
const registry = new ObservationStore(resolve(directory, 'ledger'));

try {
  const exported = await exportExperiment(directory, registry);
  const accounting = aggregateAccounting(exported.accounting);
  const operational = evaluateOperations(exported.parents, exported.accounting);
  const routes = plan.slots
    .filter((s) => s.mode === 'ADAPTIVE')
    .map((slot): RouteObservation => {
      const expected = pilot.cases
        .find((c) => c.case_id === slot.caseId)
        ?.evaluation.operations.find((c) => c.child_id === slot.operation);
      const child = exported.parents
        .find((p) => p.parentId === slot.parentId)
        ?.children.find((c) => c.operation === slot.operation);

      if (!expected || !child) {
        throw new Error('Routing expectation/child hilang');
      }

      const expectedRoute = 'expected_route' in expected ? expected.expected_route : null;

      if (expectedRoute !== 'FAST' && expectedRoute !== 'DEEP' && expectedRoute !== 'NONE') {
        throw new Error('Label routing evaluator tidak valid');
      }

      const events =
        child.executionId === null
          ? []
          : exported.events.filter((e) => e.correlation.executionId === child.executionId);
      const trace = retrievalFromTrace(
        events,
        child.executionId ?? '',
        'ADAPTIVE',
        slot.corpusVersion,
      );

      return {
        unitId: slot.slotId,
        expected: expectedRoute,
        initial: trace.initialRoute,
        finalPath: trace.finalPath,
        escalatedForInsufficientEvidence:
          trace.initialRoute === null ? null : trace.initialRoute === 'DEEP',
        finalEvidenceAdequate: trace.evidenceAdequate,
        domainValid: child.domainValid,
      };
    });
  const countBy = (values: readonly string[]) =>
    Object.fromEntries(
      [...new Set(values)].sort().map((value) => [value, values.filter((v) => v === value).length]),
    );
  const attempts = exported.events.flatMap((e) =>
    e.data.kind === 'model_attempt' ? [e.data] : [],
  );
  const runCalls = exported.accounting.calls;
  const routingEvents = exported.events.flatMap((e) =>
    e.data.kind === 'routing_decided'
      ? [{ slotRequestId: e.correlation.requestId, ...e.data }]
      : [],
  );
  const measuredLatency = exported.parents.flatMap((p) =>
    p.latencyMs === null ? [] : [p.latencyMs],
  );
  const latencyMs =
    measuredLatency.length === exported.parents.length
      ? measuredLatency.reduce((sum, value) => sum + value, 0)
      : null;

  assert.equal(exported.parents.length, 72);
  assert.equal(exported.packetInput.observations.length, 96);
  assert.ok(exported.parents.every((p) => p.closed));
  assert.equal(new Set(runCalls.map((c) => c.accounting.attemptId)).size, runCalls.length);
  assert.equal(attempts.length, runCalls.length);
  assert.equal(exported.reconciliation.unaccountedAttemptIds.length, 0);
  assert.equal(exported.reconciliation.preparedWithoutAttemptIds.length, 0);
  assert.equal(exported.reconciliation.problems.length, 0);

  const report = {
    schemaVersion: 'exp-01-pilot-analysis-v1',
    runId: plan.options.runId,
    recordedAt: new Date().toISOString(),
    provenance: exported.provenance,
    planSha256: planHash(plan),
    serverConfigSha256: plan.options.serverConfigSha256,
    scriptSha256: hash(await readFile('research/experiments/exp-01-v1/analyze.ts')),
    reconciliation: exported.reconciliation,
    parentOutcomes: countBy(exported.parents.map((p) => p.outcome)),
    errorsByCode: countBy(
      exported.parents.flatMap((p) =>
        p.children.flatMap((c) => (c.errorCode ? [c.errorCode] : [])),
      ),
    ),
    operational,
    accounting,
    attemptCounts: {
      total: attempts.length,
      byProviderPurposeStatus: countBy(
        attempts.map(
          (a) => `${a.provider}/${a.purpose}/${a.httpStatus ?? 'UNKNOWN'}/${a.errorCode ?? 'NONE'}`,
        ),
      ),
      byRetryKind: countBy(runCalls.map((c) => c.accounting.retryKind)),
      byPurpose: countBy(runCalls.map((c) => c.accounting.purpose)),
    },
    routing: {
      unit: 'OPERATION_DIAGNOSTIC_ONBOARDING_CHILDREN_NOT_INDEPENDENT_CASES',
      observations: routes,
      summary: evaluateRouting('ADAPTIVE', routes),
      events: routingEvents,
      finalPathCounts: countBy(routes.map((r) => r.finalPath ?? 'MISSING')),
      deepRerankBatchCount: attempts.filter((a) => a.purpose === 'rerank').length,
    },
    generatorTranscriptCount: exported.transcripts.length,
    generatorAttemptCount: attempts.filter((a) =>
      ['generate', 'evaluate', 'normalize', 'recommend'].includes(a.purpose),
    ).length,
    budgetProjection: {
      scenario: 'SAME_PILOT_CASE_MIX_25_TIMES_NO_NEW_CALLS_NOT_BILLING_CEILING',
      factor: 25,
      mainParentUnits: 1800,
      mainOperationSlots: 2400,
      projectedModelAttempts: attempts.length * 25,
      projectedSerialHttpHours: latencyMs === null ? null : (latencyMs * 25) / 3600000,
      pilotOnlineKnownSubtotalUsd: accounting.run.phases.ONLINE.cost.knownSubtotalUsd,
      projectedOnlineKnownSubtotalUsd:
        Number(accounting.run.phases.ONLINE.cost.knownSubtotalUsd) * 25,
      fullCostUsd: null,
      hostingCostUsd: null,
      uncertainty:
        'HF_BILLING_AND_HOSTING_UNKNOWN; FAILED_EVALUATE_HAS_NO_USAGE; MAIN_MIX_AND_FIXED_RUNTIME_MAY_DIFFER',
    },
    readiness: {
      pilotExecutedAndReconciled: true,
      runtimeReadyForMain: false,
      semanticQualityEvaluated: false,
      finalQrelsAvailable: false,
      judgeCalibrated: false,
      servedModelRevisionsVerified: false,
      experimentFrozen: false,
    },
  };

  await writeFile(output, `${JSON.stringify(report, null, 2)}\n`, { flag: 'wx', mode: 0o600 });
  console.log(
    JSON.stringify(
      {
        parentOutcomes: report.parentOutcomes,
        errors: report.errorsByCode,
        attempts: report.attemptCounts,
        routing: report.routing.summary,
        budgetProjection: report.budgetProjection,
      },
      null,
      2,
    ),
  );
} finally {
  await registry.close();
}
