import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { extractRouterInputSignals } from '@/modules/rag/application/pipelines/router-input';
import { retrievalPlan } from '@/modules/rag/application/pipelines/retrieval-plan';
import { f4V3Binding, parseF4V3DesignReview } from '@exp/f4-v3-calibration';
import { materialize, hash } from '../../../../tools/ds-01/dataset.mjs';
import { extractRouterInputSignals as previousSignals } from './before/router-input.ts';

const datasetPath = 'research/datasets/ds-01-v4/pilot.json';
const reviewPath = 'research/datasets/ds-01-v4/review.json';
const pilot = JSON.parse(await readFile(datasetPath, 'utf8'));
const rows = [];
const signals = [
  'multiSkillSynthesis',
  'conflictingLearnerSignals',
  'ambiguousNote',
  'compositionalAnswer',
];

for (const item of pilot.cases) {
  for (const [index, child] of item.runtime_input.operations.entries()) {
    const label = item.evaluation.operations[index];

    if (label.expected_route === 'NONE') continue;

    const request = materialize(item, child.child_id, {
      requestId: '82000000-0000-4000-8000-000000000001',
      experimentId: 'router-v3-multilesson-input-audit',
      repetition: 1,
      mode: 'ADAPTIVE',
      nowMs: Date.parse('2026-12-12T00:00:00Z'),
    });
    const plan = retrievalPlan(child.operation, request);
    const before = previousSignals(child.operation, request, plan.targetSkillCodes);
    const after = extractRouterInputSignals(child.operation, request, plan.targetSkillCodes);

    if (child.operation === 'generate' || child.operation === 'recommend') {
      assert.deepEqual(after, before);
    }

    for (const name of signals.filter((name) => name !== 'multiSkillSynthesis')) {
      assert.equal(after[name], before[name]);
    }

    if (child.operation === 'evaluate') {
      assert.deepEqual(plan.filter.skillCodes, [child.payload.question.skillCode]);
    }

    rows.push({
      caseId: item.case_id,
      operation: child.operation,
      datasetExpectedRoute: label.expected_route,
      retrievalTargetSkillCount: plan.targetSkillCodes.length,
      before,
      after,
      inputEscalationAtThreshold1: signals.some((name) => after[name]),
    });
  }
}

const binding = f4V3Binding();
const priorReview = JSON.parse(
  await readFile('research/experiments/exp-01-f4-v2/researcher-review.json', 'utf8'),
);

assert.throws(() => parseF4V3DesignReview(priorReview, binding));

const report = {
  task: 'EXP01-F4',
  date: '2026-12-12',
  policyVersion: 'exp01-f4-router-v3',
  featureVersion: 'exp01-f4-features-v3',
  status: 'INPUT_ONLY_DIAGNOSTIC_NOT_ROUTING_CALIBRATION',
  binding,
  datasetPath,
  datasetSha256: hash(await readFile(datasetPath)),
  reviewSha256: hash(await readFile(reviewPath)),
  operationCount: rows.length,
  changedInputSignals: rows.filter(
    (row) => JSON.stringify(row.before) !== JSON.stringify(row.after),
  ),
  expectedFastWithInputEscalation: rows.filter(
    (row) => row.datasetExpectedRoute === 'FAST' && row.inputEscalationAtThreshold1,
  ),
  rows,
  historicalDesignReviewRejectedByCurrentSourceGuard: true,
  actualInitialRoutingMeasured: false,
  syntheticRetrievalFeaturesFabricated: false,
  actualPilotReplayExecuted: false,
  measuredRoutingMacroF1: null,
  providerCalls: 0,
  databaseWrites: 0,
};

await writeFile(
  'docs/research/EXP-01-F4-v3-multilesson-input-audit.json',
  JSON.stringify(report, null, 2) + '\n',
);
console.log(
  JSON.stringify({
    operationCount: rows.length,
    changed: report.changedInputSignals.map((row) => `${row.caseId}/${row.operation}`),
    expectedFastWithInputEscalation: report.expectedFastWithInputEscalation.map(
      (row) => `${row.caseId}/${row.operation}`,
    ),
  }),
);
