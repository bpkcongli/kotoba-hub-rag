import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { absent, measured, type Metric } from '@eval/metric';
import { primaryComponents, qualityComponents, validateRating } from '@eval/quality';
import { hash, readJson } from '@eval02/package';
import { q3Components } from '../exp-02/q3-agreement.ts';
import { array, object, text } from '../exp-03-human-review/sources.ts';
import { writeJson } from '../exp-03-scoring/export.ts';
import { poolingDecision } from './pooled-audit.ts';

const cohort = 'research/experiments/exp-03-main-v1';
const importedPath = `${cohort}/human-review-return-20261219/judge-batch-24-orbit-20261220/audit/judge-import.json`;

function parsedMetric(raw: unknown): Metric {
  const row = object(raw);

  assert.ok(
    row.status === 'OK' || row.status === 'NOT_APPLICABLE' || row.status === 'NOT_EVALUABLE',
  );
  assert.ok(row.reason === null || typeof row.reason === 'string');
  for (const key of ['value', 'numerator', 'denominator']) {
    assert.ok(row[key] === null || (typeof row[key] === 'number' && Number.isFinite(row[key])));
  }

  const result: Metric = {
    status: row.status,
    value: row.value as number | null,
    numerator: row.numerator as number | null,
    denominator: row.denominator as number | null,
    reason: row.reason,
  };

  validateRating(result);

  return result;
}

export function requiredMean(values: readonly Metric[], reason: string): Metric {
  assert.ok(values.length > 0);
  values.forEach(validateRating);

  if (values.some((value) => value.status === 'NOT_EVALUABLE')) return absent(reason);
  if (values.some((value) => value.status === 'NOT_APPLICABLE')) {
    return absent(reason, 'NOT_APPLICABLE');
  }

  return measured(values.reduce((sum, value) => sum + (value.value ?? 0), 0) / values.length);
}

export function resolveChild(
  raw: unknown,
  groupPolicies: ReadonlyMap<string, Record<string, unknown>>,
  compositePolicies: Record<string, unknown>,
) {
  const row = object(raw);
  const operation = text(row.operation);
  const endpoint = operation === 'generate' || operation === 'evaluate' ? 'Q4' : 'Q3_ONBOARDING';
  const rawRatings = object(row.ratings);
  const available = row.outcome === 'DOMAIN_VALID_SUCCESS';

  assert.ok(['generate', 'evaluate', 'normalize', 'recommend'].includes(operation));
  assert.ok(['DOMAIN_VALID_SUCCESS', 'FAILED'].includes(text(row.outcome)));
  assert.ok(['SCORED', 'FAILED', 'OUTPUT_UNAVAILABLE'].includes(text(row.status)));
  assert.ok(row.status !== 'OUTPUT_UNAVAILABLE' || !available);

  const original = new Map(qualityComponents.map((name) => [name, parsedMetric(rawRatings[name])]));
  const components = Object.fromEntries(
    qualityComponents.map((component) => {
      const policy = groupPolicies.get(`${operation}/${component}`);

      assert.ok(policy, `Missing component policy: ${operation}/${component}`);

      const decision = object(policy.decision);
      const metric = original.get(component);

      assert.ok(metric);
      assert.ok(['JUDGE_V2', 'NOT_EVALUABLE', 'NOT_APPLICABLE'].includes(text(decision.source)));

      const score = !available
        ? absent(`DOMAIN_OUTPUT_UNAVAILABLE:${text(row.outcome)}`)
        : decision.source === 'JUDGE_V2'
          ? metric
          : absent(
              text(decision.reason),
              decision.source === 'NOT_APPLICABLE' ? 'NOT_APPLICABLE' : 'NOT_EVALUABLE',
            );

      return [component, { source: decision.source, score }];
    }),
  );
  const compositePolicy = object(compositePolicies[endpoint]);

  assert.ok(['JUDGE_V2', 'NOT_EVALUABLE'].includes(text(compositePolicy.source)));

  const required = endpoint === 'Q4' ? primaryComponents : q3Components;
  const composite = !available
    ? absent(`DOMAIN_OUTPUT_UNAVAILABLE:${text(row.outcome)}`)
    : compositePolicy.source !== 'JUDGE_V2'
      ? absent(text(compositePolicy.reason))
      : requiredMean(
          required.map((name) => {
            const metric = original.get(name);

            assert.ok(metric);

            return metric;
          }),
          'REQUIRED_RAW_JUDGE_COMPONENT_UNAVAILABLE',
        );

  return {
    position: row.position,
    caseId: text(row.caseId),
    parentId: text(row.parentId),
    mode: text(row.mode),
    repetition: row.repetition,
    operation,
    operationalOutcome: row.outcome,
    judgeStatus: row.status,
    judgeTaskId: row.taskId,
    judgeCohortId: row.judgeCohortId,
    components,
    endpoint,
    compositeSource: compositePolicy.source,
    compositeBasis: 'ALL_REQUIRED_RAW_JUDGE_COMPONENTS_UNDER_ACCEPTED_COMPOSITE_AUDIT',
    composite,
  };
}

export function resolveParents(children: readonly ReturnType<typeof resolveChild>[]) {
  return [...new Set(children.map((row) => row.parentId))].map((parentId) => {
    const rows = children.filter((row) => row.parentId === parentId);
    const first = rows[0];

    assert.ok(first);
    assert.ok(
      rows.every(
        (row) =>
          row.endpoint === first.endpoint &&
          row.caseId === first.caseId &&
          row.mode === first.mode &&
          row.repetition === first.repetition,
      ),
    );

    const operations = rows.map((row) => row.operation).sort();

    assert.deepEqual(
      operations,
      first.endpoint === 'Q3_ONBOARDING' ? ['normalize', 'recommend'] : [first.operation],
    );

    return {
      parentId,
      caseId: first.caseId,
      mode: first.mode,
      repetition: first.repetition,
      endpoint: first.endpoint,
      source: first.compositeSource,
      operationalOutcome: rows.every((row) => row.operationalOutcome === 'DOMAIN_VALID_SUCCESS')
        ? 'DOMAIN_VALID_SUCCESS'
        : 'FAILED',
      childPositions: rows.map((row) => row.position),
      score: requiredMean(
        rows.map((row) => row.composite),
        'REQUIRED_CHILD_COMPOSITE_UNAVAILABLE',
      ),
    };
  });
}

export async function buildHandoff(directory: string) {
  const target = resolve(directory);
  const auditPath = `${target}/pooled-audit/analysis.json`;
  const audit = object(await readJson(auditPath));
  const decisionPath = `${target}/provider-assumption-decision.json`;
  const decision = poolingDecision(await readJson(decisionPath));
  const reconciliationPath = `${cohort}/reconciliation-20261221/reconciliation.json`;
  const reconciliation = object(await readJson(reconciliationPath));
  const inputBindings = object(decision.inputs);

  for (const path of [importedPath, reconciliationPath]) {
    assert.equal(hash(await readFile(path)), inputBindings[path], `Handoff input changed: ${path}`);
  }
  assert.equal(object(audit.decision).sha256, hash(await readFile(decisionPath)));
  assert.equal(audit.numericalAuditComplete, true);
  assert.equal(audit.empiricalProviderEquivalenceVerified, false);
  assert.equal(audit.strictAuditReplayIdenticalExceptRecordedAt, true);
  assert.equal(reconciliation.status, 'RECONCILED_SOURCE_DECISION_PENDING');
  assert.equal(reconciliation.offlineAuditReplayIdentical, true);

  const groups = array(audit.groups).map(object);
  const policies = new Map(
    groups.map((group) => [`${text(group.operation)}/${text(group.component)}`, group]),
  );

  assert.equal(groups.length, 28);
  assert.equal(policies.size, 28);

  const children = array(await readJson(importedPath)).map((row) =>
    resolveChild(row, policies, object(audit.compositeDecisions)),
  );
  const parents = resolveParents(children);

  assert.equal(children.length, 2400);
  assert.equal(parents.length, 1800);
  assert.equal(new Set(children.map((row) => `${row.parentId}/${row.operation}`)).size, 2400);

  const endpoints = ['Q4', 'Q3_ONBOARDING'].map((endpoint) => {
    const rows = parents.filter((row) => row.endpoint === endpoint);

    return {
      endpoint,
      scheduledParents: rows.length,
      scoreSource: object(object(audit.compositeDecisions)[endpoint]),
      scoredParents: rows.filter((row) => row.score.status === 'OK').length,
      notEvaluableParents: rows.filter((row) => row.score.status === 'NOT_EVALUABLE').length,
      notApplicableParents: rows.filter((row) => row.score.status === 'NOT_APPLICABLE').length,
      operationalFailuresRetained: rows.filter((row) => row.operationalOutcome === 'FAILED').length,
    };
  });
  const summary = {
    schemaVersion: 'exp-03-closure-v1',
    recordedAt: new Date().toISOString(),
    task: 'EXP-03',
    status: 'DONE_WITH_DOCUMENTED_LIMITATIONS',
    exp03Complete: true,
    primaryAnalysisVersion: reconciliation.primaryAnalysisVersion,
    providerAssumption: {
      path: decisionPath,
      sha256: hash(await readFile(decisionPath)),
      empiricalEquivalenceVerified: false,
      postMainAnalysisAmendment: true,
    },
    audit: { path: auditPath, sha256: hash(await readFile(auditPath)) },
    reconciliation: { path: reconciliationPath, sha256: hash(await readFile(reconciliationPath)) },
    operations: reconciliation.operations,
    judgeExecutionSnapshot: reconciliation.judge,
    judgeSnapshotInterpretation:
      'HISTORICAL_PRE_DECISION_INVENTORY; final source decisions are sourceDecisions and endpointAvailability',
    costs: reconciliation.costs,
    resolvedGroupCounts: Object.fromEntries(
      ['JUDGE_V2', 'NOT_EVALUABLE', 'NOT_APPLICABLE'].map((source) => [
        source,
        groups.filter((group) => object(group.decision).source === source).length,
      ]),
    ),
    sourceDecisions: groups,
    endpointAvailability: endpoints,
    handoff: {
      childScores: 'quality-children.json',
      parentScores: 'quality-parents.json',
      acceptedCompositeScoresUseRawJudgeComponents: true,
      selectiveComponentMix: false,
      allScheduledFailuresRetained: true,
      caseAggregationPendingExp04: true,
      originalPrimarySensitivityRequired: true,
      lessonDependenceRetained: true,
    },
    statisticalAnalysisComplete: false,
    qualityEffectivenessConclusion: null,
    independentHumanValidationClaimed: false,
    providerCalls: 0,
    newHumanRatings: 0,
    limitations: decision.limitations,
  };

  await writeJson(`${target}/quality-children.json`, children);
  await writeJson(`${target}/quality-parents.json`, parents);
  await writeJson(`${target}/closure.json`, summary);

  return {
    status: summary.status,
    resolvedGroupCounts: summary.resolvedGroupCounts,
    endpointAvailability: endpoints,
    exp03Complete: true,
    providerCalls: 0,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [directory, ...extra] = process.argv.slice(2);

  assert.ok(directory && extra.length === 0, 'Gunakan handoff.ts direktori-closure');

  console.log(JSON.stringify(await buildHandoff(directory), null, 2));
}
