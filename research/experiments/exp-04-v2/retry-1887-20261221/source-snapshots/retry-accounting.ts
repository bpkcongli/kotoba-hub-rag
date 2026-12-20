import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { array, object, text } from '../exp-03-human-review/sources.ts';
import { safeRatio } from './operational.ts';
import { modes, type Mode } from './quality.ts';
import { finite, hash, loadAnalysisSources, type AnalysisSources } from './sources.ts';

export interface OnlineCall {
  attemptId: string;
  mode: Mode;
  totalTokens: number | null;
  costUsd: number | null;
}

export function summarizeCalls(
  calls: readonly OnlineCall[],
  excludedAttemptIds: readonly string[] = [],
) {
  assert.equal(new Set(calls.map((call) => call.attemptId)).size, calls.length, 'Duplicate call');
  assert.equal(new Set(excludedAttemptIds).size, excludedAttemptIds.length, 'Duplicate exclusion');
  for (const excludedAttemptId of excludedAttemptIds) {
    assert.equal(calls.filter((call) => call.attemptId === excludedAttemptId).length, 1);
  }

  return modes.map((mode) => {
    const selected = calls.filter(
      (call) => call.mode === mode && !excludedAttemptIds.includes(call.attemptId),
    );
    assert.ok(selected.length > 0, `Missing calls for ${mode}`);
    const summarize = (field: 'totalTokens' | 'costUsd') => {
      const known = selected.flatMap((call) => {
        const value = call[field];
        if (value === null) return [];
        assert.ok(Number.isFinite(value) && value >= 0, `Invalid ${field}`);

        return [value];
      });
      const knownSubtotal = known.reduce((sum, value) => sum + value, 0);
      const unknownCalls = selected.length - known.length;

      return {
        knownSubtotal,
        unknownCalls,
        total: unknownCalls === 0 ? knownSubtotal : null,
        meanPerScheduledParent: unknownCalls === 0 ? knownSubtotal / 600 : null,
      };
    };

    return {
      mode,
      scheduledParents: 600,
      calls: selected.length,
      tokens: summarize('totalTokens'),
      cost: summarize('costUsd'),
    };
  });
}

export function retry1887Analysis(sources: AnalysisSources) {
  const execution = (id: string) => {
    const result = sources.executions.get(id);
    assert.ok(result, `Missing execution ${id}`);

    return result.raw;
  };
  const responseOf = (row: Record<string, unknown>) =>
    object(object(object(row.result).body).response);
  const original = array(object(sources.primary.originalPrimary).operations)
    .map(object)
    .find((row) => row.requestId === '8872fed0-bba1-43dc-89e5-2a357a9cc88d');
  const selected = array(object(sources.primary.primary).operations)
    .map(object)
    .find((row) => row.scheduledRequestId === original?.requestId);
  assert.ok(original && selected);
  assert.equal(original.status, 'FAILED');
  assert.equal(selected.status, 'DOMAIN_VALID_SUCCESS');
  assert.equal(selected.selectedAttempt, 'PRIMARY_RETRY_V1');
  for (const field of ['caseId', 'mode', 'operation', 'repetition', 'parentId']) {
    assert.deepEqual(selected[field], original[field]);
  }
  assert.equal(original.caseId, 'main-100');
  assert.equal(original.mode, 'SINGLE_STAGE');
  assert.equal(original.operation, 'recommend');
  assert.equal(original.repetition, 4);

  const originalExecutionId = text(responseOf(original).executionId);
  const retryExecutionId = text(responseOf(selected).executionId);
  assert.notEqual(originalExecutionId, retryExecutionId);
  const originalExecution = execution(originalExecutionId);
  const retryExecution = execution(retryExecutionId);
  assert.equal(originalExecution.originalPosition, 1887);
  assert.equal(retryExecution.originalPosition, 1887);
  const inventory = object(object(sources.primary.combinedAccounting).input);
  const rawCalls = array(inventory.calls)
    .map(object)
    .filter((row) => {
      const call = object(row.accounting);

      return call.provider === 'openai' && call.phase === 'ONLINE';
    });
  const calls: OnlineCall[] = rawCalls.map((row) => {
    const accounting = object(row.accounting);
    const correlation = object(object(execution(text(row.executionId)).inspection).correlation);
    const mode = modes.find((candidate) => candidate === correlation.mode);
    assert.ok(mode);
    const cost = object(accounting.cost).totalUsd;
    const usage = accounting.usage === null ? null : object(accounting.usage).totalTokens;

    return {
      attemptId: text(accounting.attemptId),
      mode,
      totalTokens: usage === null ? null : finite(usage),
      costUsd: cost === null ? null : Number(text(cost)),
    };
  });
  const originalCalls = rawCalls.filter((row) => row.executionId === originalExecutionId);
  const retryCalls = rawCalls.filter((row) => row.executionId === retryExecutionId);
  const secondaryRows = array(sources.primary.historicalSecondaryRetries)
    .map(object)
    .filter((row) => row.originalRequestId === original.requestId);
  assert.equal(secondaryRows.length, 1);
  const secondary = object(secondaryRows[0]);
  assert.equal(secondary.position, 1887);
  assert.equal(secondary.originalParentId, original.parentId);
  assert.equal(secondary.analysisRole, 'SECONDARY_POST_RETRY_NOT_PRIMARY_REPLACEMENT');
  const secondaryExecutionId = text(secondary.executionId);
  const secondaryExecution = execution(secondaryExecutionId);
  const secondaryCorrelation = object(object(secondaryExecution.inspection).correlation);
  const retryCorrelation = object(object(retryExecution.inspection).correlation);
  for (const field of ['mode', 'operation', 'experiment']) {
    assert.deepEqual(secondaryCorrelation[field], retryCorrelation[field]);
  }
  const secondaryCalls = rawCalls.filter((row) => row.executionId === secondaryExecutionId);
  assert.equal(originalCalls.length, 1);
  assert.equal(retryCalls.length, 1);
  assert.equal(secondaryCalls.length, 1);
  const originalCall = object(originalCalls[0]?.accounting);
  const retryCall = object(retryCalls[0]?.accounting);
  const secondaryCall = object(secondaryCalls[0]?.accounting);
  assert.equal(originalCall.usage, null);
  assert.equal(object(originalCall.cost).totalUsd, null);
  assert.ok(Number.isInteger(finite(object(retryCall.usage).totalTokens)));
  assert.ok(Number.isFinite(Number(text(object(retryCall.cost).totalUsd))));

  const excludedAttemptIds = [text(originalCall.attemptId), text(secondaryCall.attemptId)];
  assert.ok(!excludedAttemptIds.includes(text(retryCall.attemptId)));
  const allActualAttempts = summarizeCalls(calls);
  // Keep the selected primary retry once, excluding the original and secondary retry at this slot.
  const amended = summarizeCalls(calls, excludedAttemptIds);
  const adaptive = amended.find((row) => row.mode === 'ADAPTIVE');
  const single = amended.find((row) => row.mode === 'SINGLE_STAGE');
  assert.ok(adaptive && single);
  const criterion = (name: string, value: number | null) => ({
    name,
    value,
    limit: 1.4,
    status: value === null ? 'NOT_EVALUABLE' : value <= 1.4 ? 'MET' : 'NOT_MET',
  });

  return {
    schemaVersion: 'exp-04-retry-1887-accounting-v1',
    postMainAmendment: true,
    authorization: 'USER_REQUEST_TO_USE_SUCCESSFUL_RETRY_USAGE_AND_OPENAI_COST_FOR_POSITION_1887',
    accountingScope:
      'SELECTED_PRIMARY_OPENAI_ATTEMPT_ONLY_AT_POSITION_1887; ALL_OTHER_POSITIONS_KEEP_ALL_ACTUAL_ONLINE_OPENAI_CALLS',
    interpretation:
      'POST_MAIN_SLOT_SUBSTITUTION_AT_POSITION_1887; NOT_ALL_ATTEMPT_RESOURCE_CONSUMPTION',
    denominator: '600_SCHEDULED_PARENTS_PER_MODE_INCLUDING_FAILED_PARENTS',
    providerCalls: 0,
    rawUsageImputed: false,
    costImputed: false,
    substitution: {
      position: 1887,
      caseId: original.caseId,
      operation: original.operation,
      mode: original.mode,
      repetition: original.repetition,
      originalExecutionId,
      excludedAttemptIds,
      originalUsage: originalCall.usage,
      originalCostUsd: object(originalCall.cost).totalUsd,
      retryExecutionId,
      includedRetryAttemptId: text(retryCall.attemptId),
      retryUsage: retryCall.usage,
      retryOpenaiCostUsd: object(retryCall.cost).totalUsd,
      retryCountedOnce: true,
      excludedHistoricalSecondaryRetry: {
        executionId: secondaryExecutionId,
        attemptId: text(secondaryCall.attemptId),
        usage: secondaryCall.usage,
        costUsd: object(secondaryCall.cost).totalUsd,
        reason: 'SECONDARY_POST_RETRY_NOT_PRIMARY_REPLACEMENT',
      },
    },
    excludedCalls: excludedAttemptIds.length,
    allActualAttempts,
    amended,
    criteria: [
      criterion(
        'MEAN_LLM_TOKEN_RATIO',
        safeRatio(adaptive.tokens.meanPerScheduledParent, single.tokens.meanPerScheduledParent),
      ),
      criterion(
        'MEAN_RECORDED_OPENAI_COST_RATIO',
        safeRatio(adaptive.cost.meanPerScheduledParent, single.cost.meanPerScheduledParent),
      ),
    ],
    unchanged: [
      'FAILURE_COUNTS',
      'QUALITY',
      'RETRIEVAL',
      'ROUTING',
      'LATENCY',
      'OTHER_ATTEMPTS',
      'HF_UNKNOWN_COSTS',
      'HISTORICAL_ALL_ATTEMPT_ENDPOINTS',
    ],
    allInclusiveCostUsd: null,
    overallCriteria: 'NOT_MET_AS_IN_EXP04_V1',
  };
}

export async function writeRetry1887Analysis(destination: string) {
  const sources = await loadAnalysisSources();
  const analysis = retry1887Analysis(sources);
  const content = `${JSON.stringify(analysis, null, 2)}\n`;
  const implementation: Record<string, string> = {};
  for (const path of [
    'tools/exp-04/retry-accounting.ts',
    'tools/exp-04/retry-accounting.test.ts',
    'tools/exp-04/sources.ts',
    'tools/exp-04/quality.ts',
    'tools/exp-04/operational.ts',
    'tools/exp-03-human-review/sources.ts',
  ]) {
    implementation[path] = hash(await readFile(path));
  }
  const manifest = {
    schemaVersion: 'exp-04-retry-1887-manifest-v1',
    inputs: sources.bindings,
    implementation,
    outputs: { 'analysis.json': hash(content) },
    node: process.version,
    generatedAt: new Date().toISOString(),
  };

  await mkdir(destination, { recursive: false });
  await writeFile(`${destination}/analysis.json`, content, { flag: 'wx' });
  await writeFile(`${destination}/manifest.json`, `${JSON.stringify(manifest, null, 2)}\n`, {
    flag: 'wx',
  });

  return analysis;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const destination = process.argv[2];
  assert.ok(
    destination,
    'Usage: node --import tsx tools/exp-04/retry-accounting.ts NEW_DESTINATION',
  );
  const result = await writeRetry1887Analysis(destination);
  process.stdout.write(`${JSON.stringify(result.criteria, null, 2)}\n`);
}
