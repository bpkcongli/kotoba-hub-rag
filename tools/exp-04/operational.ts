import assert from 'node:assert/strict';

import { quantile } from '@eval/metric';
import { evaluateRetrieval, type ChunkMapping } from '@eval/retrieval';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { retrievalFromTrace } from '@eval/trace';
import { escalationStratum, evidenceEscalation } from '../exp-00/f4-v3-live-metrics.ts';
import { array, object, text } from '../exp-03-human-review/sources.ts';
import { average, modes } from './quality.ts';
import { finite, modeOf, type AnalysisSources } from './sources.ts';

export function distribution(values: readonly number[]) {
  return {
    n: values.length,
    mean: average(values),
    p50: values.length ? quantile(values, 0.5) : null,
    p95: values.length ? quantile(values, 0.95) : null,
    percentileMethod: 'TYPE7_AS_EVAL01',
  };
}

export function safeRatio(a: number | null, b: number | null) {
  return a === null || b === null || b === 0 ? null : a / b;
}

export function operationalAnalysis(sources: AnalysisSources) {
  const inventory = object(object(sources.primary.combinedAccounting).input);
  const calls = array(inventory.calls).map(object);
  const attemptIds = calls.map((row) => text(object(row.accounting).attemptId));
  assert.equal(new Set(attemptIds).size, calls.length, 'Duplicate actual accounting attempt');
  const imputed = new Map(
    array(sources.imputation.imputations).map((raw) => {
      const row = object(raw);

      return [text(row.attemptId), Number(text(row.imputedCostUsd))];
    }),
  );
  const actualParents = new Map<
    string,
    { duration: number; executionIds: string[]; mode: ReturnType<typeof modeOf> }
  >();
  const executionModes = new Map<string, ReturnType<typeof modeOf>>();

  for (const [executionId, execution] of sources.executions) {
    const inspection = object(execution.raw.inspection);
    const correlation = object(inspection.correlation);
    const experiment = object(correlation.experiment);
    const mode = modeOf(correlation.mode);
    const parentId = `${text(experiment.caseId)}:${mode}:${finite(experiment.repetition)}`;
    const terminal = object(inspection.terminal);
    const duration = finite(terminal.durationMs);
    assert.ok(duration >= 0);
    const previous = actualParents.get(parentId) ?? { duration: 0, executionIds: [], mode };
    previous.duration += duration;
    previous.executionIds.push(executionId);
    actualParents.set(parentId, previous);
    executionModes.set(executionId, mode);
  }
  assert.equal(actualParents.size, 1800);
  const primaryRows = array(object(sources.primary.primary).operations).map(object);
  const originals = array(object(sources.primary.originalPrimary).operations).map(object);

  const outcomes = (rows: Record<string, unknown>[], parentRows: unknown[]) =>
    modes.map((mode) => {
      const operations = rows.filter((row) => row.mode === mode);
      const parents = parentRows
        .map(object)
        .filter((row) => text(row.parentId).split(':')[1] === mode);
      assert.equal(parents.length, 600);
      const count = (items: Record<string, unknown>[]) =>
        Object.fromEntries(
          [...new Set(items.map((row) => text(row.status)))]
            .sort()
            .map((status) => [status, items.filter((row) => row.status === status).length]),
        );
      const successfulParents = parents.filter(
        (row) => row.status === 'DOMAIN_VALID_SUCCESS',
      ).length;

      return {
        mode,
        scheduledParents: parents.length,
        scheduledOperations: operations.length,
        parentOutcomes: count(parents),
        operationOutcomes: count(operations),
        domainSuccessRate: successfulParents / 600,
        errorRate: (600 - successfulParents) / 600,
      };
    });
  const amendedOutcomes = outcomes(primaryRows, array(object(sources.primary.primary).parents));
  const originalOutcomes = outcomes(
    originals,
    array(object(sources.primary.originalPrimary).parents),
  );
  const byMode = modes.map((mode) => {
    const modeCalls = calls.filter((call) => executionModes.get(text(call.executionId)) === mode);
    const llmCalls = modeCalls
      .map((row) => object(row.accounting))
      .filter((row) => row.provider === 'openai' && row.phase === 'ONLINE');
    const unknownCost = llmCalls.filter((row) => object(row.cost).totalUsd === null);
    const knownCosts = llmCalls.flatMap((row) =>
      object(row.cost).totalUsd === null ? [] : [Number(text(object(row.cost).totalUsd))],
    );
    const knownCost = knownCosts.reduce((a, b) => a + b, 0);
    const usageFields = [
      'inputTokens',
      'outputTokens',
      'cachedInputTokens',
      'reasoningTokens',
      'totalTokens',
    ] as const;
    const tokens = Object.fromEntries(
      usageFields.map((field) => {
        const values = llmCalls.flatMap((row) =>
          row.usage === null || object(row.usage)[field] === null
            ? []
            : [finite(object(row.usage)[field])],
        );
        const knownSubtotal = values.reduce((a, b) => a + b, 0);

        return [
          field,
          {
            total: values.length === llmCalls.length ? knownSubtotal : null,
            knownSubtotal,
            knownCalls: values.length,
            unknownCalls: llmCalls.length - values.length,
            meanPerScheduledParent: values.length === llmCalls.length ? knownSubtotal / 600 : null,
          },
        ];
      }),
    );
    const costTotal = unknownCost.length ? null : knownCost;
    const imputedCosts = unknownCost.map((row) => imputed.get(text(row.attemptId)));
    const estimatedTotal = imputedCosts.some((value) => value === undefined)
      ? null
      : knownCost + imputedCosts.reduce<number>((sum, value) => sum + (value ?? 0), 0);
    const parents = [...actualParents.entries()].filter(([, row]) => row.mode === mode);
    const successIds = new Set(
      array(object(sources.primary.primary).parents)
        .map(object)
        .filter((row) => row.status === 'DOMAIN_VALID_SUCCESS')
        .map((row) => text(row.parentId)),
    );
    const durations = (success: boolean | null) =>
      parents
        .filter(([id]) => success === null || successIds.has(id) === success)
        .map(([, row]) => row.duration);
    const selectedDuration = (rows: Record<string, unknown>[]) => {
      const byParent = new Map<string, number>();
      for (const row of rows.filter((row) => row.mode === mode)) {
        const response = object(object(object(row.result).body).response);
        const execution = sources.executions.get(text(response.executionId));
        assert.ok(execution);
        const duration = finite(object(object(execution.raw.inspection).terminal).durationMs);
        const parentId = text(row.parentId);
        byParent.set(parentId, (byParent.get(parentId) ?? 0) + duration);
      }

      return distribution([...byParent.values()]);
    };

    return {
      mode,
      scheduledParents: 600,
      actualExecutions: parents.reduce((sum, [, row]) => sum + row.executionIds.length, 0),
      actualModelCalls: modeCalls.length,
      openaiCalls: llmCalls.length,
      hfCalls: modeCalls.filter((row) => object(row.accounting).provider === 'hf-inference').length,
      providerSchemaRetryCalls: modeCalls.filter(
        (row) => object(row.accounting).retryKind !== 'INITIAL',
      ).length,
      tokens,
      cost: {
        knownSubtotalUsd: knownCost,
        totalUsd: costTotal,
        meanPerScheduledParentUsd: costTotal === null ? null : costTotal / 600,
        knownCalls: knownCosts.length,
        unknownCalls: unknownCost.length,
        estimatedWithApprovedImputationUsd: estimatedTotal,
        estimatedMeanPerScheduledParentUsd: estimatedTotal === null ? null : estimatedTotal / 600,
      },
      latencyMs: {
        allActualAttemptsSummedPerParent: distribution(durations(null)),
        successfulParents: distribution(durations(true)),
        failedParents: distribution(durations(false)),
        selectedAmendedOnly: selectedDuration(primaryRows),
        originalOnly: selectedDuration(originals),
      },
    };
  });
  const adaptive = byMode.find((row) => row.mode === 'ADAPTIVE');
  const single = byMode.find((row) => row.mode === 'SINGLE_STAGE');
  assert.ok(adaptive && single);

  return {
    denominator: 'ALL_1800_SCHEDULED_PARENTS_600_PER_MODE',
    amendedOutcomes,
    originalOutcomes,
    byMode,
    latencyScope:
      'SERVICE_TERMINAL_ELAPSED_INCLUDING_PROVIDER_NETWORK_QUEUE_AND_ALL_ACTUAL_RETRY_ATTEMPTS_SUMMED_PER_PARENT; excludes client HTTP roundtrip and operator gaps between runs',
    schemaSuccess: {
      value: null,
      reason:
        'NO_SEPARATE_SCHEMA_VALIDITY_OBSERVATION_FOR_EVERY_FAILED_OUTPUT; domain success reported separately',
    },
    adaptiveVsSingle: {
      p95LatencyRatio: safeRatio(
        adaptive.latencyMs.allActualAttemptsSummedPerParent.p95,
        single.latencyMs.allActualAttemptsSummedPerParent.p95,
      ),
      meanLlmTokenRatio: safeRatio(
        adaptive.tokens.totalTokens?.meanPerScheduledParent ?? null,
        single.tokens.totalTokens?.meanPerScheduledParent ?? null,
      ),
      meanOpenaiCostRatio: safeRatio(
        adaptive.cost.meanPerScheduledParentUsd,
        single.cost.meanPerScheduledParentUsd,
      ),
      estimatedOpenaiCostRatioWithImputation: safeRatio(
        adaptive.cost.estimatedMeanPerScheduledParentUsd,
        single.cost.estimatedMeanPerScheduledParentUsd,
      ),
    },
    unknownAllInclusiveCostUsd: null,
  };
}

export function retrievalRoutingAnalysis(sources: AnalysisSources) {
  const mapping: ChunkMapping[] = ['chunks', 'official_guidance_chunks'].flatMap((key) =>
    array(sources.evidenceMap[key]).map((raw) => {
      const row = object(raw);

      return {
        corpusVersion: text(row.corpus_version),
        chunkId: text(row.chunk_id),
        sourceIds: array(row.source_ids).map(text),
        scope: key === 'chunks' ? ('SYLLABUS' as const) : ('OFFICIAL_GUIDANCE' as const),
      };
    }),
  );
  const universes = new Map(
    array(sources.universes.entries).map((raw) => {
      const row = object(raw);

      return [`${text(row.case_id)}:${text(row.operation)}`, row];
    }),
  );
  const cases = new Map(sources.rawCases.map((row) => [text(row.case_id), row]));
  const routes: RouteObservation[] = [];
  const strata: string[] = [];
  const rows = array(object(sources.primary.primary).operations)
    .map(object)
    .map((row) => {
      const item = cases.get(text(row.caseId));
      assert.ok(item);
      const evaluation = object(item.evaluation);
      const expectation = array(evaluation.operations)
        .map(object)
        .find((label) => label.child_id === row.operation);
      assert.ok(expectation);
      const response = object(object(object(row.result).body).response);
      const executionId = text(response.executionId);
      const execution = sources.executions.get(executionId);
      assert.ok(execution);
      const mode = modeOf(row.mode);
      const trace = retrievalFromTrace(execution.events, executionId, mode, 'uc-02-rubric-v3');
      if (mode === 'ADAPTIVE') {
        const decision = execution.events.flatMap((event) =>
          event.data.kind === 'routing_decided' ? [event.data] : [],
        );
        assert.ok(decision.length <= 1);
        const stratum = escalationStratum(trace.initialRoute, decision[0]?.reasons ?? []);
        strata.push(stratum);
        assert.ok(expectation.expected_route === 'FAST' || expectation.expected_route === 'DEEP');
        routes.push({
          unitId: text(row.requestId),
          expected: expectation.expected_route,
          initial: trace.initialRoute,
          finalPath: trace.finalPath,
          escalatedForInsufficientEvidence: evidenceEscalation(stratum),
          finalEvidenceAdequate: trace.evidenceAdequate,
          domainValid: row.status === 'DOMAIN_VALID_SUCCESS',
        });
      }
      const universe = universes.get(`${text(row.caseId)}:${text(row.operation)}`);
      assert.ok(universe);
      const metrics = evaluateRetrieval({
        mode,
        applicable: expectation.retrieval_applicable === true,
        corpusVersion: 'uc-02-rubric-v3',
        k: 5,
        mapping,
        initial: trace.initial,
        selected: trace.selected,
        qrels: {
          corpusVersion: 'uc-02-rubric-v3',
          status: 'VALIDATED',
          reviewer: 'ADR_DS02_ACCEPTED_20261214',
          universe: array(universe.universe_source_ids).map(text),
          judgments: array(expectation.qrels).map((raw) => {
            const qrel = object(raw);
            assert.ok(qrel.gain === 0 || qrel.gain === 1 || qrel.gain === 2);

            return { evidenceId: text(qrel.evidence_id), gain: qrel.gain };
          }),
        },
      });

      return {
        parentId: text(row.parentId),
        caseId: text(row.caseId),
        mode,
        repetition: finite(row.repetition),
        operation: text(row.operation),
        complexity: text(evaluation.complexity),
        initialNdcg: metrics.initial.ndcg,
        selectedNdcg: metrics.selected.ndcg,
        selectedRecall: metrics.selected.contextRecall,
        initialRoute: trace.initialRoute,
        finalPath: trace.finalPath,
        retrievalStages: execution.events.filter(
          (event) =>
            event.data.kind === 'retrieval_completed' && event.data.scope.contentType !== 'RUBRIC',
        ).length,
      };
    });
  const parentIndex = new Map<string, typeof rows>();
  for (const row of rows)
    parentIndex.set(row.parentId, [...(parentIndex.get(row.parentId) ?? []), row]);
  const hardCases = sources.cases.filter((row) =>
    ['COMPLEX', 'AMBIGUOUS', 'EXTREME'].includes(row.complexity),
  );
  const caseScores = hardCases.flatMap((item) =>
    (['SINGLE_STAGE', 'ADAPTIVE'] as const).map((mode) => {
      const repetitions = Array.from({ length: 5 }, (_, index) => {
        const children = parentIndex.get(`${item.caseId}:${mode}:${index + 1}`);
        assert.ok(children);
        const values = children.flatMap((row) =>
          row.selectedNdcg.value === null ? [] : [row.selectedNdcg.value],
        );

        return values.length === children.length ? average(values) : null;
      });
      const known = repetitions.filter((value): value is number => value !== null);

      return {
        ...item,
        mode,
        mean: known.length === 5 ? average(known) : null,
        scoreableRepetitions: known.length,
      };
    }),
  );
  const deltas = hardCases.map((item) => {
    const adaptive = caseScores.find(
      (row) => row.caseId === item.caseId && row.mode === 'ADAPTIVE',
    );
    const single = caseScores.find(
      (row) => row.caseId === item.caseId && row.mode === 'SINGLE_STAGE',
    );
    assert.ok(adaptive && single);

    return {
      caseId: item.caseId,
      delta: adaptive.mean === null || single.mean === null ? null : adaptive.mean - single.mean,
    };
  });

  return {
    children: rows,
    hardRetrieval: {
      endpoint: 'SELECTED_SOURCE_NDCG_AT_5',
      eligibleCases: hardCases.length,
      completePairs: deltas.filter((row) => row.delta !== null).length,
      meanDelta: average(deltas.flatMap((row) => (row.delta === null ? [] : [row.delta]))),
      caseScores,
      deltas,
    },
    routing: evaluateRouting('ADAPTIVE', routes),
    escalationStrata: Object.fromEntries(
      [...new Set(strata)]
        .sort()
        .map((key) => [key, strata.filter((value) => value === key).length]),
    ),
  };
}
