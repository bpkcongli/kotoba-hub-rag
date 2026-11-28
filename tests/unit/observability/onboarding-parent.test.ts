import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { accountingInput, callRow, execution } from '@tests/__fixtures__/accounting-fixture';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import type { Correlation, TraceEvent } from '@/modules/observability/application/events';
import {
  type OnboardingExecution,
  type OnboardingPlan,
  projectOnboardingParent,
} from '@/modules/observability/application/onboarding-parent';

const plan: OnboardingPlan = {
  mode: 'ADAPTIVE',
  experiment: { experimentId: 'uc03-test', caseId: 'onboarding-1', repetition: 1 },
  requiredOperations: ['normalize', 'recommend'],
};

function child(
  operation: 'normalize' | 'recommend',
  outcome: 'SUCCESS' | 'FAILED' | 'TIMEOUT' | 'UNKNOWN' = 'SUCCESS',
): OnboardingExecution {
  const correlation: Correlation = {
    requestId: randomUUID(),
    executionId: randomUUID(),
    traceId: randomUUID(),
    mode: plan.mode,
    operation,
    experiment: plan.experiment,
  };
  const terminal: TraceEvent = {
    schemaVersion: 'obs-02-v1',
    eventId: randomUUID(),
    timestamp: '2026-11-28T10:00:00Z',
    durationMs: outcome === 'UNKNOWN' ? null : 1,
    correlation,
    data: {
      kind: 'terminal',
      outcome,
      code: outcome === 'SUCCESS' ? null : outcome === 'TIMEOUT' ? 'TIMEOUT' : 'PROVIDER_FAILED',
      traceComplete: outcome !== 'UNKNOWN',
    },
  };

  return {
    correlation,
    state: outcome === 'UNKNOWN' ? 'UNKNOWN' : 'TERMINAL',
    terminal,
    traceIntegrity: 'VALID',
  };
}

await test('UC-03: satu parent stabil, dua child dan replay dijumlahkan sekali', () => {
  const normalize = child('normalize');
  const recommend = child('recommend');
  const rows = [normalize, recommend];
  const before = structuredClone(rows);

  const parent = projectOnboardingParent(plan, rows);
  const replay = projectOnboardingParent(plan, [recommend, normalize, normalize]);
  const calls = parent.accounting.executionIds.map((id, index) =>
    callRow(id, { purpose: index === 0 ? 'normalize' : 'recommend' }),
  );
  const summary = aggregateAccounting(
    accountingInput({
      executions: parent.accounting.executionIds.map((id) => execution(id)),
      calls: [...calls, ...calls],
      parents: [parent.accounting],
    }),
  );

  assert.deepEqual(replay, parent);
  assert.equal(parent.outcome, 'SUCCESS');
  assert.equal(parent.traceComplete, true);
  assert.equal(parent.children.length, 2);
  assert.equal(Object.keys(summary.parents).length, 1);
  assert.equal(summary.parents[parent.parentId]?.phases.ONLINE.cost.totalUsd, '0.006');
  assert.equal(summary.runTotal.totalUsd, '0.006');
  assert.equal(summary.replayRowsIgnored, 2);
  assert.deepEqual(rows, before);
});

await test('UC-03: missing child, in-flight, unknown dan timeout tidak menjadi sukses parent', () => {
  const normalize = child('normalize');
  const recommend = child('recommend');

  const missing = projectOnboardingParent(plan, [normalize]);
  const empty = projectOnboardingParent(plan, []);
  const unknown = projectOnboardingParent(plan, [normalize, child('recommend', 'UNKNOWN')]);
  const inflight = projectOnboardingParent(plan, [
    normalize,
    { ...recommend, state: 'IN_FLIGHT', terminal: null },
  ]);
  const invalidTrace = projectOnboardingParent(plan, [
    normalize,
    { ...recommend, traceIntegrity: 'INVALID' },
  ]);
  const failed = projectOnboardingParent(plan, [normalize, child('recommend', 'FAILED')]);
  const timeout = projectOnboardingParent(plan, [
    child('normalize', 'FAILED'),
    child('recommend', 'TIMEOUT'),
  ]);
  const unknownFirst = projectOnboardingParent(plan, [
    child('normalize', 'UNKNOWN'),
    child('recommend', 'TIMEOUT'),
  ]);
  const id = normalize.correlation.executionId;

  assert.ok(id);
  assert.equal(missing.outcome, 'FAILED');
  assert.equal(missing.traceComplete, false);
  assert.equal(missing.children[1]?.outcome, 'NOT_EXECUTED');
  assert.equal(missing.accounting.missingOperationCount, 1);
  assert.equal(empty.outcome, 'NOT_EXECUTED');
  assert.equal(empty.accounting.noCallEvidenceHash, null);
  assert.equal(unknown.outcome, 'UNKNOWN');
  assert.equal(inflight.outcome, 'UNKNOWN');
  assert.equal(invalidTrace.outcome, 'UNKNOWN');
  assert.equal(failed.outcome, 'FAILED');
  assert.equal(timeout.outcome, 'TIMEOUT');
  assert.equal(unknownFirst.outcome, 'UNKNOWN');

  const summary = aggregateAccounting(
    accountingInput({
      executions: [execution(id)],
      calls: [callRow(id, { purpose: 'normalize' })],
      parents: [missing.accounting],
    }),
  );

  assert.equal(summary.parents[missing.parentId]?.phases.ONLINE.cost.totalUsd, null);
  assert.equal(summary.parents[missing.parentId]?.phases.ONLINE.cost.knownSubtotalUsd, '0.003');
});

await test('UC-03: korelasi lintas case/mode/repetition, re-execution dan terminal salah ditolak', () => {
  const normalize = child('normalize');
  const recommend = child('recommend');

  for (const correlation of [
    { ...recommend.correlation, mode: 'LLM_ONLY' as const },
    { ...recommend.correlation, experiment: { ...plan.experiment, caseId: 'other' } },
    { ...recommend.correlation, experiment: { ...plan.experiment, repetition: 2 } },
    { ...recommend.correlation, experiment: { ...plan.experiment, experimentId: 'other' } },
    { ...recommend.correlation, experiment: null },
    { ...recommend.correlation, requestId: normalize.correlation.requestId },
    { ...recommend.correlation, executionId: normalize.correlation.executionId },
    { ...recommend.correlation, traceId: normalize.correlation.traceId },
  ]) {
    assert.throws(() => projectOnboardingParent(plan, [normalize, { ...recommend, correlation }]));
  }

  assert.throws(() => projectOnboardingParent(plan, [normalize, child('normalize')]));
  assert.throws(() =>
    projectOnboardingParent(plan, [{ ...normalize, terminal: recommend.terminal }]),
  );
  assert.throws(() => projectOnboardingParent({ ...plan, requiredOperations: [] }, []));
  assert.throws(() =>
    projectOnboardingParent({ ...plan, requiredOperations: ['normalize', 'normalize'] }, []),
  );
});

await test('UC-03: required operations eksplisit; subset dan identitas parent tidak berubah menurut hasil', () => {
  const normalize = child('normalize');

  const single = projectOnboardingParent({ ...plan, requiredOperations: ['normalize'] }, [
    normalize,
  ]);
  const missing = projectOnboardingParent(plan, [normalize]);
  const other = projectOnboardingParent(
    { ...plan, experiment: { ...plan.experiment, repetition: 2 } },
    [],
  );

  assert.equal(single.outcome, 'SUCCESS');
  assert.equal(single.parentId, missing.parentId);
  assert.notEqual(single.parentId, other.parentId);
  assert.throws(() =>
    projectOnboardingParent({ ...plan, requiredOperations: ['normalize'] }, [
      normalize,
      child('recommend'),
    ]),
  );
});
