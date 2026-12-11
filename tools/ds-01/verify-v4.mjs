import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { Ajv } from 'ajv';
import addFormats from 'ajv-formats';
import { extractRouterInputSignals } from '@/modules/rag/application/pipelines/router-input';
import { retrievalPlan } from '@/modules/rag/application/pipelines/retrieval-plan';
import { createPilotPlan } from '@exp/plan';
import { loadPilot, loadPilotReadiness, pilotReadiness, verifyBindings } from '@eval02/package';
import { auditDataset, auditSplit, hash, materialize, readJson } from './dataset.mjs';

const directory = 'research/datasets/ds-01-v4';
const priorDirectory = 'research/datasets/ds-01-v3';
const history = `${priorDirectory}/history/before-review-20261212`;
const names = ['pilot', 'profiles', 'rubric', 'review', 'evidence-map', 'manifest'];
const artifacts = Object.fromEntries(
  await Promise.all(names.map(async (name) => [name, await readJson(`${directory}/${name}.json`)])),
);
const revision = await readJson(`${directory}/revision.json`);
const caseReviewApproved = artifacts.review.status === 'APPROVED';
const acceptancePath = artifacts.manifest.review_approval.acceptance_record;
const prior = await readJson(`${priorDirectory}/pilot.json`);
const decisions = await readJson(`${priorDirectory}/review-reopening-20261212.json`);
const inventory = (await readFile('research/corpus/data-01-v3/source-inventory.jsonl', 'utf8'))
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line));
const ajv = new Ajv({ strict: true, allErrors: true });
addFormats(ajv);

for (const name of ['domain', 'contract']) {
  ajv.addSchema(await readJson(`contracts/v1/${name}.schema.json`));
}

const validate = ajv.compile(await readJson(`${directory}/dataset.schema.json`));

assert.ok(validate(artifacts.pilot), JSON.stringify(validate.errors));

for (const [path, expected] of Object.entries(artifacts.manifest.files)) {
  assert.equal(hash(await readFile(path)), expected, `V4 binding changed: ${path}`);
}

assert.equal(hash(await readFile(`${priorDirectory}/pilot.json`)), revision.priorPilotSha256);
assert.deepEqual(
  await readJson(`${history}/review.json`),
  await readJson('research/datasets/ds-01-v2/review.json'),
);

const historicalApproval = pilotReadiness(
  await readJson(`${history}/eval02-protocol.json`),
  await readJson(`${history}/review.json`),
  prior.cases.map((item) => item.case_id),
);

assert.equal(historicalApproval.datasetReview, 'APPROVED');
assert.equal(historicalApproval.approvedCases, 24);

const audit = auditDataset(artifacts, inventory);
const split = auditSplit(artifacts.pilot, []);
const signals = [];
const changedCases = [];
const routeChanges = [];
const requestedSignals = [];
const normalizeAmendmentSignals = [];

for (const [index, item] of artifacts.pilot.cases.entries()) {
  const old = prior.cases[index];

  assert.equal(item.case_id, old.case_id);
  assert.equal(item.family_id, old.family_id);
  assert.equal(item.evaluation.complexity, old.evaluation.complexity);
  assert.equal(item.evaluation.pedagogical_difficulty, old.evaluation.pedagogical_difficulty);
  assert.equal(item.evaluation.expected_parent_outcome, old.evaluation.expected_parent_outcome);

  if (JSON.stringify(item) !== JSON.stringify(old)) {
    changedCases.push(item.case_id);
  }

  if (!revision.changedCases.includes(item.case_id)) {
    assert.deepEqual(item, old, `Unassigned case changed: ${item.case_id}`);
  }

  for (const [childIndex, child] of item.runtime_input.operations.entries()) {
    const label = item.evaluation.operations[childIndex];
    const oldLabel = old.evaluation.operations[childIndex];

    if (oldLabel.expected_route !== label.expected_route) {
      routeChanges.push({
        caseId: item.case_id,
        operation: child.operation,
        from: oldLabel.expected_route,
        to: label.expected_route,
      });
    }

    if (label.expected_route === 'NONE') continue;

    const request = materialize(item, child.child_id, {
      requestId: '82000000-0000-4000-8000-000000000001',
      experimentId: 'ds01-v4-offline-only',
      repetition: 1,
      mode: 'ADAPTIVE',
      nowMs: Date.parse('2026-12-12T00:00:00Z'),
    });
    const plan = retrievalPlan(child.operation, request);
    const inputSignals = extractRouterInputSignals(child.operation, request, plan.targetSkillCodes);

    if (['pilot-021', 'pilot-023'].includes(item.case_id) && child.operation === 'normalize') {
      assert.equal(inputSignals.multiSkillSynthesis, true);
      assert.equal(inputSignals.ambiguousNote, false);
      assert.equal(label.expected_route, 'DEEP');

      normalizeAmendmentSignals.push({ caseId: item.case_id, ...inputSignals });
    }

    const poisoned = structuredClone(item);
    poisoned.evaluation = { expected_route: 'PRIVATE', answerKey: 'EVALUATOR_SECRET' };
    const poisonedRequest = materialize(poisoned, child.child_id, {
      requestId: request.request_id,
      experimentId: 'ds01-v4-offline-only',
      repetition: 1,
      mode: 'ADAPTIVE',
      nowMs: Date.parse('2026-12-12T00:00:00Z'),
    });

    assert.deepEqual(poisonedRequest, request, 'Evaluation metadata leaked into runtime input');
    assert.deepEqual(
      extractRouterInputSignals(child.operation, poisonedRequest, plan.targetSkillCodes),
      inputSignals,
    );

    if (child.operation === 'evaluate') {
      assert.deepEqual(plan.targetSkillCodes, [child.payload.question.skillCode]);
    }

    for (const reference of item.evaluation.references) {
      assert.doesNotMatch(
        JSON.stringify(reference),
        /\b(?:FAST|DEEP|expected_route)\b/u,
        'Routing label leaked into evaluator references',
      );
    }

    if (revision.changedCases.includes(item.case_id)) {
      signals.push({
        caseId: item.case_id,
        operation: child.operation,
        proposedRoute: label.expected_route,
        ...inputSignals,
      });
    }

    if (decisions.operations[item.case_id]?.includes(child.operation)) {
      const applicable =
        child.operation === 'generate' || child.operation === 'recommend'
          ? inputSignals.multiSkillSynthesis
          : child.operation === 'evaluate'
            ? inputSignals.compositionalAnswer
            : inputSignals.ambiguousNote;

      assert.equal(
        applicable,
        true,
        `Requested input deficiency remains: ${item.case_id}/${child.operation}`,
      );
      requestedSignals.push(`${item.case_id}/${child.operation}`);
    }
  }
}

assert.deepEqual(changedCases, revision.changedCases);
assert.equal(requestedSignals.length, 14);
assert.deepEqual(routeChanges, revision.routeLabelChanges);
assert.ok(['APPROVED', 'PENDING_RESEARCHER'].includes(artifacts.review.status));
assert.equal(
  artifacts.review.cases.filter((row) => row.decision === 'PENDING').length,
  caseReviewApproved ? 0 : 12,
);

await verifyBindings();

const active = await loadPilotReadiness(await loadPilot());
const activeProtocol = await readJson('research/evaluation/eval-02-v1/protocol.json');
const candidate = pilotReadiness(
  activeProtocol,
  artifacts.review,
  artifacts.pilot.cases.map((item) => item.case_id),
);

assert.equal(active.datasetReview, 'APPROVED');
assert.equal(activeProtocol.datasetVersion, artifacts.pilot.dataset_version);
assert.equal(candidate.datasetReview, caseReviewApproved ? 'APPROVED' : 'PENDING_RESEARCHER');
assert.equal(candidate.approvedCases, caseReviewApproved ? 24 : 12);

if (caseReviewApproved) {
  const acceptance = await readJson(acceptancePath);

  assert.equal(acceptance.status, 'APPROVED_FOR_PILOT_CASE_REVIEW');
  assert.deepEqual(
    acceptance.caseIds,
    artifacts.pilot.cases.map((item) => item.case_id),
  );
  assert.equal(acceptance.approvedCases, 24);
  assert.equal(acceptance.activeRunnerPromoted, false);
  assert.equal(acceptance.paidExecutionAuthorized, false);
  assert.equal(artifacts.manifest.review_approval.approved_cases, 24);
  assert.equal(artifacts.manifest.pilot_run_authorized, false);

  for (const [path, expected] of Object.entries(acceptance.bindings)) {
    assert.equal(hash(await readFile(path)), expected, `Case approval binding changed: ${path}`);
  }

  if (revision.normalizeRouteAmendment) {
    assert.equal(revision.normalizeRouteAmendment, acceptancePath);
    assert.equal(
      hash(await readFile(acceptance.priorApprovalRecord.path)),
      acceptance.priorApprovalRecord.sha256,
    );
    assert.equal(
      hash(await readFile(acceptance.previousPilot.path)),
      acceptance.previousPilot.sha256,
    );

    const previousPilot = await readJson(acceptance.previousPilot.path);
    const restored = structuredClone(artifacts.pilot);
    const amendmentChanges = [];

    for (const [index, item] of restored.cases.entries()) {
      if (!['pilot-021', 'pilot-023'].includes(item.case_id)) continue;

      const label = item.evaluation.operations.find((row) => row.child_id === 'normalize');
      const previousLabel = previousPilot.cases[index].evaluation.operations.find(
        (row) => row.child_id === 'normalize',
      );

      amendmentChanges.push({
        caseId: item.case_id,
        operation: 'normalize',
        from: previousLabel.expected_route,
        to: label.expected_route,
      });
      label.expected_route = previousLabel.expected_route;
      label.route_rationale = previousLabel.route_rationale;
    }

    assert.deepEqual(amendmentChanges, acceptance.routeLabelChanges);
    assert.deepEqual(restored, previousPilot, 'Changes exceed two normalize labels/rationales');
    assert.equal(normalizeAmendmentSignals.length, 2);
  }

  for (const mutate of [
    (review) => {
      review.cases[0].decision = 'PENDING';
    },
    (review) => {
      review.cases[0].reviewed_at = 'INVALID_DATE';
    },
    (review) => {
      review.cases[0].case_id = review.cases[1].case_id;
    },
  ]) {
    const incomplete = structuredClone(artifacts.review);
    mutate(incomplete);

    assert.throws(
      () => pilotReadiness(activeProtocol, incomplete, acceptance.caseIds),
      /Persetujuan instrumen pilot memerlukan review lengkap/,
      'Incomplete, undated or duplicate case review must not remain approved',
    );
  }
}

const offlinePlan = await createPilotPlan({
  runId: 'ds01-v4-binding-only',
  createdAt: '2026-12-12T00:00:00Z',
  baseUrl: 'http://127.0.0.1:3000',
  serviceId: 'offline-only',
  timeoutMs: 30000,
  serverConfigSha256: null,
});

assert.equal(offlinePlan.datasetVersion, 'ds-01-pilot-v4');
assert.equal(offlinePlan.parentCount, 72);
assert.equal(offlinePlan.slots.length, 96);
assert.doesNotMatch(JSON.stringify(offlinePlan.slots), /expected_route|qrels|route_rationale/);

for (const item of artifacts.pilot.cases) {
  const adaptive = offlinePlan.slots.filter(
    (slot) => slot.caseId === item.case_id && slot.mode === 'ADAPTIVE',
  );

  for (const child of item.runtime_input.operations) {
    const slot = adaptive.find((row) => row.operation === child.operation);

    assert.ok(slot);

    const actual = structuredClone(slot.payload);
    const expected = structuredClone(child.payload);

    delete actual.metadata;
    delete expected.metadata;

    assert.deepEqual(
      actual,
      expected,
      `Active plan has stale input: ${item.case_id}/${child.operation}`,
    );
  }
}

const report = {
  task: 'DS-01 / EXP01-F4',
  date: '2026-12-12',
  status: caseReviewApproved
    ? 'OFFLINE_V4_BINDING_VERIFIED_CALIBRATION_PENDING'
    : 'OFFLINE_INPUT_REVISION_VERIFIED_PENDING_RESEARCHER',
  node: process.version,
  dataset: artifacts.pilot.dataset_version,
  manifestSha256: hash(await readFile(`${directory}/manifest.json`)),
  priorPilotSha256: revision.priorPilotSha256,
  audit,
  split,
  changedCases,
  requestedOperationsWithRevisedSignals: requestedSignals,
  operationSignals: signals,
  proposedRouteChanges: routeChanges,
  normalizeAmendmentSignals,
  runtimeSchemaChecks: audit.children * 3,
  metadataIsolationChecks: audit.children - audit.rejectionChildren,
  activeReadiness: active,
  candidateReadiness: candidate,
  historicalApprovalPreserved: historicalApproval,
  newPilotPlanRejected: false,
  offlinePlanParents: offlinePlan.parentCount,
  offlinePlanSlots: offlinePlan.slots.length,
  activeRunnerPromoted: true,
  pilotRunAuthorized: false,
  paidExecutionAuthorized: false,
  inputSignalsAreNotGroundTruthOrCalibration: true,
  humanReviewOfRevisedContentCompleted: caseReviewApproved,
  caseReviewAcceptance: caseReviewApproved ? acceptancePath : null,
  invalidCaseApprovalChecks: caseReviewApproved ? 3 : 0,
  measuredRoutingMacroF1: null,
  measuredEscalationSuccess: null,
  providerCalls: 0,
  databaseWrites: 0,
};

if (process.argv.includes('--write')) {
  await writeFile(
    artifacts.manifest.verification_report ??
      (caseReviewApproved
        ? 'docs/research/DS-01-v4-approval-verification.json'
        : 'docs/research/DS-01-v4-verification.json'),
    JSON.stringify(report, null, 2) + '\n',
  );
}

console.log(JSON.stringify(report, null, 2));
