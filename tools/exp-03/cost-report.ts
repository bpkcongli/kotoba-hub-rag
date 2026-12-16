import assert from 'node:assert/strict';
import { readdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import type {
  ExecutionRegistryService,
  ObservationInspection,
} from '@/modules/execution/application/services/execution-registry.service';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { isMissing } from '@/shared/files';
import { loadBatchBudget } from './batch-budget.ts';
import { reconcileMainSlots } from './export.ts';
import { createObservedPolicy } from './finance.ts';
import { withoutProviderNetwork } from './network.ts';
import { loadPrepared, mainDirectory } from './preparation.ts';
import { mainRuntimePlanHash, readMainResults, type MainRuntimePlan } from './runtime.ts';

type AccountingExport = Awaited<ReturnType<ExecutionRegistryService['exportAccounting']>>;
type Records = Awaited<ReturnType<typeof readMainResults>>;
interface BudgetMonitoring {
  readonly kind: 'FROZEN_ALL_INCLUSIVE_V1' | 'OPENAI_PER_BATCH_RECONCILED_V1' | 'UNCONFIGURED';
  readonly cohortLimitUsd: number | null;
  readonly approvedBatchLimitsMicroUsd: Readonly<Record<string, number>>;
}

export function createBatchCostReport(
  plan: MainRuntimePlan,
  records: Records,
  inspections: readonly ObservationInspection[],
  accounting: AccountingExport,
  budget: BudgetMonitoring = {
    kind: 'FROZEN_ALL_INCLUSIVE_V1',
    cohortLimitUsd: 20,
    approvedBatchLimitsMicroUsd: {},
  },
) {
  const { operations } = reconcileMainSlots(plan, records);
  const slots = new Map(plan.slots.map((slot) => [slot.requestId, slot]));
  const executionByRequest = new Map<string, string>();

  // Validate and reprice every row before selecting the OpenAI monitoring endpoint.
  aggregateAccounting(accounting.input);

  for (const inspection of inspections) {
    const { requestId, executionId, mode, operation, experiment } = inspection.correlation;
    const slot = requestId === null ? undefined : slots.get(requestId);

    assert.ok(slot && requestId && executionId, 'Cost ledger contains an unscheduled execution');
    assert.equal(mode, slot.mode, 'Cost ledger mode mismatch');
    assert.equal(operation, slot.operation, 'Cost ledger operation mismatch');
    assert.equal(experiment?.experimentId, plan.options.runId, 'Cost ledger cohort mismatch');
    assert.equal(experiment.caseId, slot.caseId, 'Cost ledger case mismatch');
    assert.equal(experiment.repetition, slot.repetition, 'Cost ledger repetition mismatch');
    assert.ok(!executionByRequest.has(requestId), 'Multiple executions for one scheduled request');
    assert.ok(
      operations.some((row) => row.requestId === requestId && row.status !== 'NOT_EXECUTED'),
      'Service execution has no durable dispatch record',
    );

    executionByRequest.set(requestId, executionId);
  }

  assert.deepEqual(
    [...executionByRequest.values()].sort(),
    accounting.input.executions.map((row) => row.executionId).sort(),
    'Cost inspection/accounting inventory mismatch',
  );

  const openai = accounting.input.calls.filter(
    (row) => row.accounting.provider === 'openai' && row.accounting.phase === 'ONLINE',
  );

  assert.ok(
    openai.every((row) => row.accounting.hostingChargeId === null),
    'OpenAI monitoring requires direct call costs',
  );

  const summarize = (first: number, end: number) => {
    const rows = operations.slice(first, end);
    const attempted = rows.filter((row) => row.status !== 'NOT_EXECUTED');
    const ids = new Set(
      attempted.flatMap((row) => {
        const id = executionByRequest.get(row.requestId);

        return id === undefined ? [] : [id];
      }),
    );
    const result = aggregateAccounting({
      ...accounting.input,
      executions: accounting.input.executions.filter((row) => ids.has(row.executionId)),
      calls: openai.filter((row) => ids.has(row.executionId)),
      parents: [],
      resources: [],
      resourceInventoryComplete: true,
    });
    const online = result.run.phases.ONLINE;
    const unresolvedOperations = attempted.filter(
      (row) => row.status === 'UNKNOWN' || !executionByRequest.has(row.requestId),
    ).length;
    const completeForAttempted =
      attempted.length > 0 && unresolvedOperations === 0 && online.cost.totalUsd !== null;
    const requestIds = new Set(rows.map((row) => row.requestId));
    const reserved = records.reduce(
      (sum, record) =>
        record.kind === 'BEGIN' && requestIds.has(record.requestId)
          ? sum + (record.reservation.openai ?? 0)
          : sum,
      0,
    );

    return {
      scheduledOperations: rows.length,
      startedOperations: attempted.length,
      terminalOperations: attempted.filter((row) => row.result !== null).length,
      failedOrTimeoutOperations: attempted.filter((row) =>
        ['FAILED', 'TIMEOUT'].includes(row.status),
      ).length,
      unresolvedOperations,
      batchComplete: rows.length > 0 && rows.every((row) => row.result !== null),
      usageBasedCostUsd: completeForAttempted ? online.cost.totalUsd : null,
      knownSubtotalUsd: online.cost.knownSubtotalUsd,
      completeForAttempted,
      status:
        attempted.length === 0 ? 'NOT_STARTED' : completeForAttempted ? 'KNOWN' : 'INCOMPLETE',
      modelAttempts: online.callCount,
      tariffEstimatedCalls: online.tariffEstimatedCallCount,
      providerReportedCalls: online.providerReportedCallCount,
      completelyPricedCalls: online.completelyPricedDirectCallCount,
      retryCalls: online.providerRetryCount + online.schemaRetryCount,
      replayRowsIgnored: result.replayRowsIgnored,
      tokens: online.llmTokens,
      summedDispatchOpenAiBoundsMicroUsd: reserved,
    };
  };
  const batches = Array.from({ length: 24 }, (_, index) => ({
    batch: index + 1,
    firstOperation: index * 100 + 1,
    lastOperation: (index + 1) * 100,
    openai: summarize(index * 100, (index + 1) * 100),
    cumulativeOpenai: summarize(0, (index + 1) * 100),
  }));

  return {
    schemaVersion: 'exp-03-batch-cost-report-v1',
    runId: plan.options.runId,
    planSha256: mainRuntimePlanHash(plan),
    currency: 'USD',
    endpoint: 'OPENAI_LLM_ONLINE_INFERENCE_ONLY',
    costBasis: 'RECORDED_USAGE_AND_FROZEN_PRICING_OR_PROVIDER_REPORTED_COST',
    providerSettledInvoiceUsd: null,
    providerCallsByReporter: 0,
    allInclusiveBudgetEnforcement: false,
    excluded: ['HF', 'DOCUMENT_INDEXING', 'JUDGE', 'HOSTING'],
    unaccountedAttemptIds: accounting.unaccountedAttemptIds,
    activeBudgetPolicy: budget.kind,
    budget,
    dispatchBoundsMeaning: 'SUM_OF_UPPER_BOUNDS_AT_DISPATCH_NOT_CURRENT_SPEND_OR_HELD_RESERVATIONS',
    continuation: 'MANUAL_NEXT_BATCH_COMMAND_REQUIRED_SUBJECT_TO_PREFLIGHT',
    batches,
    cumulativeOpenai: summarize(0, operations.length),
  };
}

export async function reportMainCosts(directory = mainDirectory) {
  return withoutProviderNetwork(async () => {
    const { plan, live } = await loadPrepared(directory);
    const app = live.createApplication();

    try {
      const records = await readMainResults(resolve(directory, 'consumer'));
      const inspections = await app.observations.inspect();
      const accounting = await app.observations.exportAccounting(false);
      let configured = true;

      try {
        await stat(resolve(directory, 'financial-caps.json'));
      } catch (error) {
        if (!isMissing(error)) throw error;

        configured = false;
      }

      const policy = configured ? await createObservedPolicy(directory, plan) : null;
      const limits: Record<string, number> = {};
      let cohortLimitUsd: number | null = policy?.financialCeilingUsd ?? null;
      let latestApprovedBatch = 0;

      if (policy?.spendingControl) {
        let files: string[] = [];

        try {
          files = await readdir(policy.spendingControl.approvalDirectory);
        } catch (error) {
          if (!isMissing(error)) throw error;
        }

        for (const file of files.filter((name) => /^(?:[1-9]|1[0-9]|2[0-4])\.json$/u.test(name))) {
          const approval = await loadBatchBudget(
            policy.spendingControl.approvalDirectory,
            plan,
            Number(file.slice(0, -5)),
          );

          limits[String(approval.batch)] = approval.limitMicroUsd;

          if (approval.batch > latestApprovedBatch) {
            cohortLimitUsd =
              approval.cohortLimitMicroUsd === null
                ? null
                : approval.cohortLimitMicroUsd / 1_000_000;
            latestApprovedBatch = approval.batch;
          }
        }
      }

      return createBatchCostReport(plan, records, inspections, accounting, {
        kind: policy ? (policy.spendingControl?.kind ?? 'FROZEN_ALL_INCLUSIVE_V1') : 'UNCONFIGURED',
        cohortLimitUsd,
        approvedBatchLimitsMicroUsd: limits,
      });
    } finally {
      await app.server.close();
    }
  });
}

export function formatBatchCosts(report: ReturnType<typeof createBatchCostReport>): string {
  const rows = report.batches.filter((row) => row.openai.startedOperations > 0);
  const lines = [
    'Biaya OpenAI dari usage tercatat dan harga frozen; settlement invoice belum tersedia.',
    'Batch | Terminal/100 | Biaya USD | Subtotal diketahui USD | Kumulatif USD',
    ...rows.map(
      (row) =>
        `${row.batch} | ${row.openai.terminalOperations}/100 | ${row.openai.usageBasedCostUsd ?? 'UNKNOWN'} | ${row.openai.knownSubtotalUsd} | ${row.cumulativeOpenai.usageBasedCostUsd ?? 'UNKNOWN'}`,
    ),
    rows.length === 0 ? 'Belum ada operasi main; biaya terpakai belum dilaporkan.' : '',
    'HF/judge/hosting di luar laporan OpenAI ini; unknown tidak diganti nol.',
    report.budget.kind === 'OPENAI_PER_BATCH_RECONCILED_V1'
      ? `Batas OpenAI disetujui: ${
          Object.entries(report.budget.approvedBatchLimitsMicroUsd)
            .map(([batch, limit]) => `batch ${batch} USD${limit / 1_000_000}`)
            .join(', ') || 'belum ada'
        }. ${report.budget.cohortLimitUsd === null ? 'Hard cap total cohort belum ditetapkan.' : `Hard cap OpenAI cohort USD${report.budget.cohortLimitUsd}.`}`
      : report.budget.kind === 'FROZEN_ALL_INCLUSIVE_V1'
        ? 'Guard frozen USD20 masih aktif.'
        : 'Kebijakan biaya belum diadmit.',
    'Batch berikutnya memerlukan persetujuan anggaran tersendiri, perintah manual dan preflight.',
  ];

  return lines.filter(Boolean).join('\n');
}
