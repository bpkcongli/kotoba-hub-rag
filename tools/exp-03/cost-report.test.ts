import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import type { ObservationInspection } from '@/modules/execution/application/services/execution-registry.service';
import type { AccountingInput } from '@/modules/observability/application/aggregation';
import { parsePriceSnapshot } from '@/modules/observability/application/accounting-schema';
import {
  accountCall,
  measurementFromAccounting,
} from '@/modules/observability/application/pricing';
import { sumMoney } from '@/modules/observability/domain/money';
import { createBatchCostReport, formatBatchCosts } from './cost-report.ts';
import { createMainRuntimePlan, type readMainResults } from './runtime.ts';

const price = parsePriceSnapshot(
  JSON.parse(await readFile('configs/pricing/obs-02-v1.json', 'utf8')),
);
const plan = await createMainRuntimePlan(
  {
    runId: 'synthetic-batch-cost',
    seed: 'synthetic-batch-cost',
    createdAt: '2026-12-16T00:00:00.000Z',
    timeoutMs: 120000,
  },
  { synthetic: true },
);
const uuid = (label: string) => {
  const hash = createHash('sha256').update(label).digest('hex');

  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-8${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
};

function fixture(count: number) {
  const records: Awaited<ReturnType<typeof readMainResults>> = [];
  const inspections: ObservationInspection[] = [];
  const executions: AccountingInput['executions'][number][] = [];
  const calls: AccountingInput['calls'][number][] = [];

  for (const [index, slot] of plan.slots.slice(0, count).entries()) {
    const executionId = uuid(`execution-${index}`);
    const entry = price.entries.find(
      (row) => row.provider === 'openai' && row.purposes.includes(slot.operation),
    );

    assert.ok(entry);

    const accounting = accountCall(
      {
        attemptId: uuid(`attempt-${index}`),
        purpose: slot.operation,
        phase: 'ONLINE',
        retryKind: 'INITIAL',
        provider: 'openai',
        model: entry.model,
        billingProfile: entry.billingProfile,
        timestamp: `${price.asOf}T00:00:00Z`,
        usage: {
          inputTokens: 101,
          cachedInputTokens: 17,
          cacheWriteInputTokens: 0,
          outputTokens: 23,
          reasoningTokens: 0,
          totalTokens: 124,
        },
        billableUnits: [],
        reportedCost: null,
        hostingChargeId: null,
      },
      price,
    );

    calls.push({ executionId, accounting });
    executions.push({ executionId, mode: slot.mode, closed: true, traceComplete: true });
    inspections.push({
      correlation: {
        requestId: slot.requestId,
        executionId,
        traceId: uuid(`trace-${index}`),
        mode: slot.mode,
        operation: slot.operation,
        experiment: {
          experimentId: plan.options.runId,
          caseId: slot.caseId,
          repetition: slot.repetition,
        },
      },
      state: 'TERMINAL',
      terminal: null,
      traceIntegrity: 'VALID',
      responseIntegrity: 'VALID',
      eventCount: 3,
    });
    records.push(
      {
        kind: 'BEGIN',
        requestId: slot.requestId,
        requestSha256: 'a'.repeat(64),
        startedAt: plan.options.createdAt,
        reservation: { openai: 100000, hf: null, judge: null, other: null },
      },
      {
        kind: 'TERMINAL',
        requestId: slot.requestId,
        result: {
          outcome: index === 0 ? 'FAILED' : 'DOMAIN_VALID_SUCCESS',
          charges: { openai: null, hf: null, judge: null, other: null },
          body: null,
        },
      },
    );
  }

  const input: AccountingInput = {
    executions,
    calls,
    parents: [],
    resources: [],
    resourceInventoryComplete: false,
    priceSnapshots: [price],
  };

  return { records, inspections, input };
}

void test('batch costs use exact ledger decimals, include failed/retry attempts, deduplicate replay and preserve absolute boundaries', () => {
  const data = fixture(101);
  const first = data.input.calls[0];

  assert.ok(first);

  const retry = {
    executionId: first.executionId,
    accounting: accountCall(
      {
        ...measurementFromAccounting(first.accounting),
        attemptId: uuid('retry'),
        retryKind: 'PROVIDER_RETRY',
      },
      price,
    ),
  };
  const ragExecution = data.input.executions.find((row) => row.mode !== 'LLM_ONLY');

  assert.ok(ragExecution);

  const hf = {
    executionId: ragExecution.executionId,
    accounting: accountCall(
      {
        ...measurementFromAccounting(first.accounting),
        attemptId: uuid('hf'),
        provider: 'hf-inference',
        model: 'BAAI/bge-m3',
        purpose: 'query',
        billingProfile: 'hf-serverless-compute',
        usage: null,
      },
      price,
    ),
  };
  const calls = [...data.input.calls, first, retry, hf];

  const report = createBatchCostReport(
    plan,
    data.records,
    data.inspections,
    {
      input: { ...data.input, calls },
      unaccountedAttemptIds: [],
    },
    {
      kind: 'OPENAI_PER_BATCH_RECONCILED_V1',
      cohortLimitUsd: null,
      approvedBatchLimitsMicroUsd: { '1': 5_000_000 },
    },
  );
  const expected = sumMoney(
    [...data.input.calls, retry].map((row) => {
      assert.ok(row.accounting.cost.kind === 'PER_CALL' && row.accounting.cost.totalUsd);

      return row.accounting.cost.totalUsd;
    }),
  );

  assert.equal(report.cumulativeOpenai.usageBasedCostUsd, expected);
  assert.equal(report.cumulativeOpenai.modelAttempts, 102);
  assert.equal(report.cumulativeOpenai.retryCalls, 1);
  assert.equal(report.cumulativeOpenai.failedOrTimeoutOperations, 1);
  assert.equal(report.cumulativeOpenai.replayRowsIgnored, 1);
  assert.equal(report.batches[0]?.openai.batchComplete, true);
  assert.equal(report.batches[0]?.openai.startedOperations, 100);
  assert.equal(report.batches[1]?.openai.startedOperations, 1);
  assert.equal(report.batches[1]?.openai.batchComplete, false);
  assert.equal(report.batches[2]?.openai.usageBasedCostUsd, null);
  assert.equal(report.cumulativeOpenai.tokens.cachedInputTokens.total, 102 * 17);
  assert.equal(report.cumulativeOpenai.summedDispatchOpenAiBoundsMicroUsd, 101 * 100000);
  assert.equal(report.providerSettledInvoiceUsd, null);
  assert.match(formatBatchCosts(report), /batch 1 USD5/u);
  assert.doesNotMatch(formatBatchCosts(report), /USD20/u);
});

void test('unknown OpenAI usage preserves known subtotal and missing-token coverage', () => {
  const data = fixture(2);
  const first = data.input.calls[0];

  assert.ok(first);

  const unknown = {
    ...first,
    accounting: accountCall({ ...measurementFromAccounting(first.accounting), usage: null }, price),
  };
  const report = createBatchCostReport(plan, data.records, data.inspections, {
    input: { ...data.input, calls: [unknown, ...data.input.calls.slice(1)] },
    unaccountedAttemptIds: [],
  });

  assert.equal(report.cumulativeOpenai.usageBasedCostUsd, null);
  assert.notEqual(report.cumulativeOpenai.knownSubtotalUsd, '0');
  assert.equal(report.cumulativeOpenai.completelyPricedCalls, 1);
  assert.equal(report.cumulativeOpenai.tokens.inputTokens.missingCalls, 1);
  assert.match(formatBatchCosts(report), /UNKNOWN/u);
});

void test('pending dispatch or incomplete inventory withholds total even when observed calls have prices', () => {
  const data = fixture(1);
  const incomplete = createBatchCostReport(plan, data.records, data.inspections, {
    input: {
      ...data.input,
      executions: data.input.executions.map((row) => ({ ...row, traceComplete: false })),
    },
    unaccountedAttemptIds: [uuid('missing')],
  });
  const pending = createBatchCostReport(plan, data.records.slice(0, 1), data.inspections, {
    input: data.input,
    unaccountedAttemptIds: [],
  });
  const noExecution = createBatchCostReport(plan, data.records.slice(0, 1), [], {
    input: { ...data.input, executions: [], calls: [] },
    unaccountedAttemptIds: [],
  });

  assert.equal(incomplete.cumulativeOpenai.usageBasedCostUsd, null);
  assert.equal(pending.cumulativeOpenai.usageBasedCostUsd, null);
  assert.equal(pending.cumulativeOpenai.unresolvedOperations, 1);
  assert.notEqual(pending.cumulativeOpenai.knownSubtotalUsd, '0');
  assert.equal(noExecution.cumulativeOpenai.usageBasedCostUsd, null);
  assert.equal(noExecution.cumulativeOpenai.unresolvedOperations, 1);
});

void test('foreign cohort and conflicting replay fail instead of producing a misleading total; empty main is not a measured zero', () => {
  const data = fixture(1);
  const first = data.input.calls[0];

  assert.ok(first);

  const empty = createBatchCostReport(plan, [], [], {
    input: { ...data.input, executions: [], calls: [] },
    unaccountedAttemptIds: [],
  });

  assert.equal(empty.batches.length, 24);
  assert.equal(empty.cumulativeOpenai.status, 'NOT_STARTED');
  assert.equal(empty.cumulativeOpenai.usageBasedCostUsd, null);
  assert.match(formatBatchCosts(empty), /Belum ada operasi/u);

  assert.throws(() =>
    createBatchCostReport(
      plan,
      data.records,
      data.inspections.map((row) => ({
        ...row,
        correlation: {
          ...row.correlation,
          experiment: { experimentId: 'other', caseId: 'other', repetition: 1 },
        },
      })),
      { input: data.input, unaccountedAttemptIds: [] },
    ),
  );
  assert.throws(() =>
    createBatchCostReport(plan, data.records, data.inspections, {
      input: {
        ...data.input,
        calls: [
          first,
          {
            ...first,
            accounting: accountCall(
              { ...measurementFromAccounting(first.accounting), usage: null },
              price,
            ),
          },
        ],
      },
      unaccountedAttemptIds: [],
    }),
  );
});
