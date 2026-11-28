import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { evaluateOperations, parentOutcome } from '@eval/operational';
import { retrievalFromTrace } from '@eval/trace';
import { accountingInput, callRow, execution } from '@tests/__fixtures__/accounting-fixture';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import { admit, signal } from '@tests/__fixtures__/generation-fixture';
import { operationalParent } from '@tests/__fixtures__/offline-evaluation-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import type { ResourceCharge } from '@/modules/observability/domain/accounting-types';

await test('operational: expected rejection tetap error; error envelope bukan schema domain pass', () => {
  const row = operationalParent();
  const child = row.children[0];

  assert.ok(child);

  const rejected = {
    ...row,
    children: [
      {
        ...child,
        outcome: 'FAILED' as const,
        domainValid: false,
        schemaValid: null,
        errorCode: 'INVALID_INPUT',
        expectedOutcome: 'EXPECTED_REJECTION' as const,
        expectedErrorCode: 'INVALID_INPUT',
      },
    ],
  };
  const ledger = accountingInput({
    parents: [
      {
        parentId: row.parentId,
        mode: row.mode,
        executionIds: [],
        missingOperationCount: 0,
        noCallEvidenceHash: 'a'.repeat(64),
      },
    ],
  });
  const result = evaluateOperations([rejected], ledger).modes.find(
    (item) => item.mode === row.mode,
  );

  assert.ok(result);
  assert.equal(parentOutcome(rejected), 'EXPECTED_REJECTION');
  assert.equal(result.errorRate.value, 1);
  assert.equal(result.schemaParseSuccess.value, 0);
  assert.equal(result.expectedOutcomeAdherence.value, 1);
  assert.equal(result.onlineCostUsd.mean.value, 0);
});

await test('operational: schema parse sukses berbeda dari post-validation/domain validity', () => {
  const row = operationalParent();
  const child = row.children[0];

  assert.ok(child);

  const failed = {
    ...row,
    children: [
      {
        ...child,
        outcome: 'FAILED' as const,
        domainValid: false,
        errorCode: 'POST_VALIDATION_FAILED',
        outOfSyllabus: true,
      },
    ],
  };
  const result = evaluateOperations([failed], accountingInput()).modes.find(
    (item) => item.mode === row.mode,
  );

  assert.equal(result?.schemaParseSuccess.value, 1);
  assert.equal(result?.domainSuccess.value, 0);
  assert.equal(result?.errorRate.value, 1);
  assert.equal(result?.onlineCostUsd.missing, 1);
  assert.equal(result?.outOfSyllabus.conditional.value, 1);
  assert.equal(result?.outOfSyllabus.violationsPerScheduledParent.value, 1);
});

await test('operational: parent onboarding menghitung raw attempts sekali, cache subset dan judge terpisah', () => {
  const a = execution(randomUUID(), { mode: 'ADAPTIVE' });
  const b = execution(randomUUID(), { mode: 'ADAPTIVE' });
  const normalize = callRow(a.executionId, { purpose: 'normalize' });
  const recommend = callRow(b.executionId, { purpose: 'recommend', retryKind: 'PROVIDER_RETRY' });
  const judge = callRow(b.executionId, { purpose: 'judge', phase: 'JUDGE' });
  const row = operationalParent({
    mode: 'ADAPTIVE',
    latencyMs: 500,
    requiredOperations: ['normalize', 'recommend'],
    children: [
      {
        operation: 'normalize',
        executionId: a.executionId,
        outcome: 'DOMAIN_VALID_SUCCESS',
        errorCode: null,
        expectedOutcome: 'DOMAIN_VALID_SUCCESS',
        expectedErrorCode: null,
        schemaValid: true,
        domainValid: true,
        retryCount: 0,
        outOfSyllabus: false,
      },
      {
        operation: 'recommend',
        executionId: b.executionId,
        outcome: 'DOMAIN_VALID_SUCCESS',
        errorCode: null,
        expectedOutcome: 'DOMAIN_VALID_SUCCESS',
        expectedErrorCode: null,
        schemaValid: true,
        domainValid: true,
        retryCount: 1,
        outOfSyllabus: false,
      },
    ],
  });
  const input = accountingInput({
    executions: [a, b],
    calls: [normalize, recommend, recommend, judge],
    parents: [
      {
        parentId: row.parentId,
        mode: row.mode,
        executionIds: [a.executionId, b.executionId],
        missingOperationCount: 0,
        noCallEvidenceHash: null,
      },
    ],
  });
  const result = evaluateOperations([row], input);
  const mode = result.modes.find((item) => item.mode === 'ADAPTIVE');

  assert.equal(mode?.scheduled, 1);
  assert.equal(mode?.tokens.inputPlusOutput.mean.value, 2600);
  assert.equal(mode?.tokens.cachedInput.mean.value, 400);
  assert.equal(mode?.onlineCostRows[0]?.totalUsd, '0.006');
  assert.equal(mode?.retryRate.value, 1);
  assert.equal(mode?.latency.all.mean.value, 500);
  assert.equal(result.accounting.replayRowsIgnored, 1);
  assert.equal(result.accounting.phases.JUDGE.cost.totalUsd, '0.003');
  assert.equal(result.accounting.runTotal.totalUsd, '0.009');
});

await test('operational: unknown query billing tidak menjadi nol; token LLM tetap terukur', () => {
  const ex = execution();
  const row = operationalParent({ mode: 'ADAPTIVE' });
  const child = row.children[0];

  assert.ok(child);

  const observation = { ...row, children: [{ ...child, executionId: ex.executionId }] };
  const ledger = accountingInput({
    executions: [ex],
    calls: [
      callRow(ex.executionId),
      callRow(ex.executionId, {
        purpose: 'query',
        model: 'fixture-bge',
        billingProfile: 'fixture-compute',
        usage: null,
        billableUnits: [{ unit: 'COMPUTE_SECOND', quantity: null, evidenceHash: null }],
      }),
    ],
    parents: [
      {
        parentId: row.parentId,
        mode: 'ADAPTIVE',
        executionIds: [ex.executionId],
        missingOperationCount: 0,
        noCallEvidenceHash: null,
      },
    ],
  });
  const result = evaluateOperations([observation], ledger).modes.find(
    (item) => item.mode === 'ADAPTIVE',
  );

  assert.equal(result?.onlineCostRows[0]?.totalUsd, null);
  assert.equal(result?.onlineCostRows[0]?.knownSubtotalUsd, '0.003');
  assert.equal(result?.tokens.inputPlusOutput.mean.value, 1300);
});

await test('operational: dua hosted attempts pada satu resource tidak menggandakan charge', () => {
  const ex = execution();
  const chargeId = randomUUID();
  const a = callRow(ex.executionId, { hostingChargeId: chargeId });
  const b = callRow(ex.executionId, { hostingChargeId: chargeId, retryKind: 'SCHEMA_RETRY' });
  const row = operationalParent({ mode: 'ADAPTIVE' });
  const child = row.children[0];

  assert.ok(child);

  const observation = {
    ...row,
    children: [{ ...child, executionId: ex.executionId, retryCount: 1 }],
  };
  const resource: ResourceCharge = {
    chargeId,
    provider: 'fixture',
    currency: 'USD',
    source: 'PROVIDER_REPORTED',
    category: 'INFERENCE_HOSTING',
    amountUsd: '1',
    evidenceHash: 'b'.repeat(64),
    coveredAttemptIds: [a.accounting.attemptId, b.accounting.attemptId],
    allocationRuleId: 'synthetic-equal',
    allocations: [{ executionId: ex.executionId, phase: 'ONLINE', weight: 1 }],
    unallocatedWeight: 0,
  };
  const result = evaluateOperations(
    [observation],
    accountingInput({
      executions: [ex],
      calls: [a, b],
      resources: [resource],
      parents: [
        {
          parentId: row.parentId,
          mode: row.mode,
          executionIds: [ex.executionId],
          missingOperationCount: 0,
          noCallEvidenceHash: null,
        },
      ],
    }),
  );

  assert.equal(
    result.modes.find((item) => item.mode === row.mode)?.onlineCostRows[0]?.totalUsd,
    '1',
  );
  assert.equal(result.accounting.runTotal.totalUsd, '1');
});

await test('operational: missing child/retry/duration dipertahankan; parent tidak menjadi sukses parsial', () => {
  const row = operationalParent({ requiredOperations: ['generate', 'recommend'], latencyMs: null });
  const result = evaluateOperations([row], accountingInput()).modes.find(
    (item) => item.mode === row.mode,
  );

  assert.equal(parentOutcome(row), 'UNKNOWN');
  assert.equal(result?.errorRate.value, 1);
  assert.equal(result?.retryRate.status, 'NOT_EVALUABLE');
  assert.equal(result?.latency.all.missing, 1);
  assert.equal(
    result?.childOperations.find((item) => item.operation === 'recommend')?.scheduled,
    1,
  );
  assert.equal(result?.childOperations.find((item) => item.operation === 'recommend')?.observed, 0);
});

await test('operational: rasio p95 mencakup failure dan menolak missing/unpaired schedule', () => {
  const rows = [100, 200, 400].flatMap((latencyMs, index) =>
    (['SINGLE_STAGE', 'ADAPTIVE'] as const).map((mode) =>
      operationalParent({
        mode,
        caseId: `c${index}`,
        parentId: `${mode}-${index}`,
        latencyMs: mode === 'SINGLE_STAGE' ? latencyMs : latencyMs + 100,
      }),
    ),
  );
  const result = evaluateOperations(rows, accountingInput());
  const unpaired = evaluateOperations(
    rows.map((row) => (row.mode === 'ADAPTIVE' ? { ...row, caseId: `${row.caseId}-other` } : row)),
    accountingInput(),
  );
  const missing = evaluateOperations(
    rows.map((row, index) => (index === 0 ? { ...row, latencyMs: null } : row)),
    accountingInput(),
  );

  assert.equal(result.adaptiveVsSingleStage.p95LatencyRatio.value, 480 / 380);
  assert.equal(result.adaptiveVsSingleStage.meanOnlineCostRatio.status, 'NOT_EVALUABLE');
  assert.equal(unpaired.adaptiveVsSingleStage.p95LatencyRatio.status, 'NOT_EVALUABLE');
  assert.equal(missing.adaptiveVsSingleStage.p95LatencyRatio.status, 'NOT_EVALUABLE');
});

await test('operational: duplicate units, mismatch mode/purpose/execution dan invalid retry ditolak', () => {
  const row = operationalParent();
  const child = row.children[0];

  assert.ok(child);

  assert.throws(() => evaluateOperations([row, row], accountingInput()), /duplikat/);
  assert.throws(
    () =>
      evaluateOperations([{ ...row, children: [{ ...child, retryCount: -1 }] }], accountingInput()),
    /Retry/,
  );
  assert.throws(
    () =>
      evaluateOperations(
        [row],
        accountingInput({
          parents: [
            {
              parentId: row.parentId,
              mode: 'ADAPTIVE',
              executionIds: [],
              missingOperationCount: 0,
              noCallEvidenceHash: null,
            },
          ],
        }),
      ),
    /Mode/,
  );
});

for (const fast of [true, false]) {
  await test(`trace adapter: runner ADAPTIVE ${fast ? 'FAST' : 'DEEP'} aktual dengan provider fixture`, async (t) => {
    const state = await setupAdaptive(t, { fast });
    const id = await admit(state.observations, 'generate', state.request);

    await state.adaptive('generate', state.request, id, signal);
    const events = await trace(state.directory, id);
    const result = retrievalFromTrace(events, id, 'ADAPTIVE', state.request.corpus_version);
    const replay = retrievalFromTrace(
      [...events, ...events],
      id,
      'ADAPTIVE',
      state.request.corpus_version,
    );

    assert.deepEqual(result, replay);
    assert.equal(result.initialRoute, fast ? 'FAST' : 'DEEP');
    assert.equal(result.finalPath, fast ? 'FAST' : 'DEEP');
    assert.equal(result.initial?.length, fast ? 1 : 0);
    assert.equal(result.selected?.length, 1);
    assert.equal(result.retryCount, 0);
    assert.equal(result.terminalObserved, true);
    assert.equal(result.traceComplete, true);
    assert.throws(
      () => retrievalFromTrace(events, randomUUID(), 'ADAPTIVE', state.request.corpus_version),
      /execution/,
    );
    assert.throws(() => retrievalFromTrace(events, id, 'ADAPTIVE', 'other-corpus'), /corpus/);
  });
}
