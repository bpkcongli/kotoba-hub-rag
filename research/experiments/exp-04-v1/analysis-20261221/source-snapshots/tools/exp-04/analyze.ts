import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { object, text } from '../exp-03-human-review/sources.ts';
import { average, caseMeans, compareQuality, modes } from './quality.ts';
import { operationalAnalysis, retrievalRoutingAnalysis } from './operational.ts';
import { hash, loadAnalysisSources, finite } from './sources.ts';

export async function analyze(destination: string) {
  const sources = await loadAnalysisSources();
  assert.equal(object(sources.plan.confidenceIntervals).replicates, 10000);
  assert.equal(object(sources.plan.dependence).assumptionsVerified, false);
  assert.equal(object(sources.plan.family).correction, 'HOLM');
  assert.equal(object(sources.plan.primary).candidateEligibleCases, 80);

  const means = caseMeans(sources.cases, sources.parents);
  const originalMeans = caseMeans(sources.cases, sources.originals);
  const q4 = compareQuality(sources.cases, means, 'Q4');
  const q3 = compareQuality(sources.cases, means, 'Q3_ONBOARDING');
  const originalQ4 = compareQuality(sources.cases, originalMeans, 'Q4');
  const originalQ3 = compareQuality(sources.cases, originalMeans, 'Q3_ONBOARDING');
  const operational = operationalAnalysis(sources);
  const retrievalRouting = retrievalRoutingAnalysis(sources);
  const subgroupKeys = ['useCase', 'complexity', 'level', 'locale'] as const;
  const subgroups = subgroupKeys.flatMap((field) =>
    [...new Set(sources.cases.map((row) => row[field]))].sort().flatMap((value) =>
      ['Q4', 'Q3_ONBOARDING'].flatMap((endpoint) => {
        const selected = means.filter((row) => row[field] === value && row.endpoint === endpoint);
        if (selected.length === 0) return [];
        const eligible = sources.cases.filter(
          (row) => row[field] === value && row.endpoint === endpoint,
        );
        const deltas = eligible.flatMap((item) => {
          const a = selected.find((row) => row.caseId === item.caseId && row.mode === 'ADAPTIVE');
          const b = selected.find(
            (row) => row.caseId === item.caseId && row.mode === 'SINGLE_STAGE',
          );
          assert.ok(a && b);

          return a.mean === null || b.mean === null ? [] : [a.mean - b.mean];
        });

        return [
          {
            field,
            value,
            endpoint,
            eligibleCases: eligible.length,
            completeAdaptiveSinglePairs: deltas.length,
            pairedDelta: average(deltas),
            byMode: modes.map((mode) => {
              const rows = selected.filter((row) => row.mode === mode);
              const values = rows.flatMap((row) => (row.mean === null ? [] : [row.mean]));

              return { mode, completeCases: values.length, mean: average(values) };
            }),
            role: 'EXPLORATORY_DESCRIPTIVE_NO_MULTIPLE_SUBGROUP_TESTS',
          },
        ];
      }),
    ),
  );
  const componentCoverage = [...new Set(sources.children.map((row) => text(row.operation)))]
    .sort()
    .flatMap((operation) => {
      const children = sources.children.filter((row) => row.operation === operation);
      const first = children[0];
      assert.ok(first);

      return Object.keys(object(first.components))
        .sort()
        .flatMap((component) =>
          modes.map((mode) => {
            const rows = children.filter((row) => row.mode === mode);
            const scores = rows.map((row) =>
              object(object(object(row.components)[component]).score),
            );
            const values = scores.flatMap((row) => (row.value === null ? [] : [finite(row.value)]));
            const states = scores.map((row) => text(row.status));

            return {
              operation,
              component,
              mode,
              scheduledChildren: rows.length,
              numericScores: values.length,
              meanOnAvailableScores: average(values),
              statuses: Object.fromEntries(
                [...new Set(states)]
                  .sort()
                  .map((status) => [status, states.filter((item) => item === status).length]),
              ),
            };
          }),
        );
    });
  const parentMissingBreakdown = modes.flatMap((mode) =>
    ['Q4', 'Q3_ONBOARDING'].map((endpoint) => {
      const parents = sources.parents.filter(
        (row) => row.mode === mode && row.endpoint === endpoint,
      );
      const missing = parents.filter((row) => row.value === null);
      const classifications = missing.map((parent) => {
        const children = sources.children.filter((row) => row.parentId === parent.parentId);
        if (children.some((row) => row.operationalOutcome !== 'DOMAIN_VALID_SUCCESS'))
          return 'OPERATION_FAILURE';
        if (children.some((row) => row.judgeStatus !== 'SCORED')) return 'JUDGE_FAILURE';

        return 'REQUIRED_RAW_COMPONENT_NE';
      });

      return {
        mode,
        endpoint,
        scheduledParents: parents.length,
        scoredParents: parents.length - missing.length,
        missingParents: missing.length,
        reasons: Object.fromEntries(
          ['OPERATION_FAILURE', 'JUDGE_FAILURE', 'REQUIRED_RAW_COMPONENT_NE'].map((reason) => [
            reason,
            classifications.filter((row) => row === reason).length,
          ]),
        ),
      };
    }),
  );
  const ratio = operational.adaptiveVsSingle;
  const adaptiveReliability = operational.amendedOutcomes.find((row) => row.mode === 'ADAPTIVE');
  assert.ok(adaptiveReliability);
  const criterion = (
    name: string,
    value: number | null,
    limit: number,
    direction: 'MIN' | 'MAX',
    reason?: string,
  ) => ({
    name,
    value,
    limit,
    direction,
    status:
      value === null
        ? 'NOT_EVALUABLE'
        : (direction === 'MIN' ? value >= limit : value <= limit)
          ? 'MET'
          : 'NOT_MET',
    reason: value === null ? (reason ?? 'MISSING_REQUIRED_MEASURE') : null,
  });
  const criteria = [
    { name: 'PRIMARY_Q4_CONJUNCTION', status: 'NOT_EVALUABLE', reason: q4.confirmatoryClaim },
    criterion('FAITHFULNESS_DELTA', null, -0.02, 'MIN', 'REQUIRED_COMPONENT_GROUPS_NE'),
    criterion('ANSWER_CORRECTNESS_DELTA', null, -0.02, 'MIN', 'REQUIRED_COMPONENT_GROUPS_NE'),
    criterion('SYLLABUS_COMPLIANCE', null, 0.95, 'MIN', 'REQUIRED_COMPONENT_GROUPS_NE'),
    criterion(
      'OUT_OF_SYLLABUS_RATE',
      null,
      0.01,
      'MAX',
      'NO_COMPLETE_SEPARATE_SYLLABUS_ANNOTATION',
    ),
    criterion(
      'HARD_SELECTED_SOURCE_NDCG_DELTA',
      retrievalRouting.hardRetrieval.completePairs === retrievalRouting.hardRetrieval.eligibleCases
        ? retrievalRouting.hardRetrieval.meanDelta
        : null,
      0.05,
      'MIN',
      'INCOMPLETE_HARD_CASE_PAIRS',
    ),
    criterion('ROUTING_MACRO_F1', retrievalRouting.routing.macroF1.value, 0.8, 'MIN'),
    criterion(
      'EVIDENCE_ESCALATION_SUCCESS',
      retrievalRouting.routing.escalationSuccess.value,
      0.8,
      'MIN',
    ),
    criterion('SCHEMA_SUCCESS', null, 0.99, 'MIN', operational.schemaSuccess.reason),
    criterion('ADAPTIVE_PARENT_ERROR_RATE', adaptiveReliability.errorRate, 0.02, 'MAX'),
    criterion('P95_SERVICE_LATENCY_RATIO', ratio.p95LatencyRatio, 1.5, 'MAX'),
    criterion(
      'MEAN_LLM_TOKEN_RATIO',
      ratio.meanLlmTokenRatio,
      1.4,
      'MAX',
      'UNKNOWN_USAGE_RETAINED',
    ),
    criterion(
      'MEAN_OPENAI_COST_RATIO',
      ratio.meanOpenaiCostRatio,
      1.4,
      'MAX',
      'UNKNOWN_RECORDED_COST_RETAINED',
    ),
  ];
  const report = {
    schemaVersion: 'exp-04-analysis-v1',
    task: 'EXP-04',
    date: '2026-12-21',
    status: 'DONE_WITH_DOCUMENTED_LIMITATIONS',
    providerCalls: 0,
    newHumanRatings: 0,
    primaryVersion: sources.primary.primaryAnalysisVersion,
    assumptions: {
      componentIndependenceExchangeabilityVerified: false,
      caseIndependenceDefensible: false,
      policy: 'WITHHOLD_CONFIRMATORY_P_AND_CI_NO_SWITCH_TO_CASE_TEST',
      providerPooling: 'RESEARCHER_ACCEPTED_MODEL_ALIAS_AND_REASONING_EQUIVALENCE_ASSUMPTION',
      empiricalProviderEquivalenceVerified: false,
    },
    q4,
    q3,
    originalPrimarySensitivity: {
      q4: originalQ4,
      q3: originalQ3,
      interpretation:
        'ORIGINAL_FAILURES_REMAIN_NE; unchanged successful outputs retain identical judge scores',
    },
    operational,
    hardRetrieval: retrievalRouting.hardRetrieval,
    routing: retrievalRouting.routing,
    escalationStrata: retrievalRouting.escalationStrata,
    sourcePolicy: {
      resolvedGroupCounts: sources.summary.resolvedGroupCounts,
      endpointAvailability: sources.summary.endpointAvailability,
      sourceDecisions: sources.summary.sourceDecisions,
      auditPath: `${'research/experiments/exp-03-main-v1/closure-20261221'}/pooled-audit/analysis.json`,
    },
    criteria,
    overallCriteria: {
      status: criteria.some((row) => row.status === 'NOT_MET') ? 'NOT_MET' : 'NOT_EVALUABLE',
      completeEvaluation: criteria.every((row) => row.status !== 'NOT_EVALUABLE'),
      confirmatoryAdaptiveImprovementEstablished: false,
    },
    missingParents: Object.fromEntries(
      modes.map((mode) => [
        mode,
        sources.parents.filter((row) => row.mode === mode && row.value === null).length,
      ]),
    ),
    parentMissingBreakdown,
    missingReasons: Object.fromEntries(
      [...new Set(sources.parents.flatMap((row) => (row.reason === null ? [] : [row.reason])))]
        .sort()
        .map((reason) => [reason, sources.parents.filter((row) => row.reason === reason).length]),
    ),
    pilotAndAblation: { pooledWithMain: false, newAblationExecuted: false },
  };
  const diagnostics = {
    comparisons: q4.comparisons.map((row) => ({
      comparison: row.comparison,
      differences: row.deltas.flatMap((delta) => (delta.delta === null ? [] : [delta.delta])),
    })),
    commonCompleteCases: sources.cases
      .filter((item) => item.endpoint === 'Q4')
      .flatMap((item) => {
        const values = modes.map(
          (mode) =>
            means.find((row) => row.caseId === item.caseId && row.mode === mode)?.mean ?? null,
        );

        return values.some((value) => value === null) ? [] : [{ caseId: item.caseId, values }];
      }),
    caseIndependenceDefensible: false,
  };

  const destinationPath = resolve(destination);
  await mkdir(destinationPath, { recursive: false });
  const outputs = {
    'analysis.json': report,
    'case-means.json': means,
    'original-case-means.json': originalMeans,
    'retrieval-children.json': retrievalRouting.children,
    'subgroups.json': subgroups,
    'component-coverage.json': componentCoverage,
    'support-input.json': diagnostics,
  };
  const outputHashes: Record<string, string> = {};
  for (const [name, value] of Object.entries(outputs)) {
    const bytes = JSON.stringify(value, null, 2) + '\n';
    await writeFile(resolve(destinationPath, name), bytes, { flag: 'wx' });
    outputHashes[name] = hash(bytes);
  }
  const sourcePaths = [
    'tools/exp-04/analyze.ts',
    'tools/exp-04/sources.ts',
    'tools/exp-04/quality.ts',
    'tools/exp-04/operational.ts',
    'tools/exp-02/cluster-statistics.ts',
    'tools/exp-02/support_statistics.py',
    'tools/exp-04/support.py',
    'tools/exp-04/verify.py',
    'tools/eval-01/metric.ts',
    'tools/eval-01/retrieval.ts',
    'tools/eval-01/routing.ts',
    'tools/eval-01/trace.ts',
    'tools/exp-00/f4-v3-live-metrics.ts',
    'tools/exp-03-human-review/sources.ts',
  ];
  const implementation = Object.fromEntries(
    await Promise.all(sourcePaths.map(async (path) => [path, hash(await readFile(path))] as const)),
  );
  await writeFile(
    resolve(destinationPath, 'manifest.json'),
    JSON.stringify(
      {
        schemaVersion: 'exp-04-analysis-manifest-v1',
        task: 'EXP-04',
        providerCalls: 0,
        newHumanRatings: 0,
        inputs: sources.bindings,
        implementation,
        outputs: outputHashes,
        node: process.version,
        generatedAt: new Date().toISOString(),
      },
      null,
      2,
    ) + '\n',
    { flag: 'wx' },
  );

  return {
    destination,
    status: report.status,
    q4CompletePairs: q4.comparisons.map((row) => [
      row.comparison,
      row.completeCases,
      row.meanDelta,
    ]),
    overallCriteria: report.overallCriteria,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [destination, ...extra] = process.argv.slice(2);
  assert.ok(destination && extra.length === 0, 'Gunakan analyze.ts direktori-output-baru');

  console.log(JSON.stringify(await analyze(destination), null, 2));
}
