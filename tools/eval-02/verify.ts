import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { absoluteAgreement } from '@eval02/icc';
import {
  datasetRoot,
  hash,
  loadPilot,
  loadPilotReadiness,
  readJson,
  root,
  verifyBindings,
} from '@eval02/package';
import { selectReview } from '@eval02/sampling';

await verifyBindings();

const pilot = await loadPilot();
const readiness = await loadPilotReadiness(pilot);
const judgeConfig = await readJson(`${root}/judge-config.json`);
const plan = selectReview(
  pilot.cases.map((row) => ({
    caseId: row.case_id,
    split: row.split,
    useCase: row.evaluation.use_case,
    complexity: row.evaluation.complexity,
    operations: row.evaluation.required_operations,
  })),
  'pilot',
  'eval-02-verification-only',
);
const handCalculation = absoluteAgreement(
  [0, 0.25, 0.5, 0.75].map((human) => ({ human, judge: human + 0.25 })),
);

assert.ok(handCalculation.value !== null && Math.abs(handCalculation.value - 10 / 13) < 1e-12);

const report = {
  task: 'EVAL-02',
  date: '2026-12-12',
  status: 'OFFLINE_INSTRUMENT_VERIFIED_CALIBRATION_PENDING',
  ...readiness,
  node: process.version,
  manifestSha256: hash(await readFile(`${root}/manifest.json`)),
  dataset: {
    version: pilot.dataset_version,
    sha256: hash(await readFile(`${datasetRoot}/pilot.json`)),
    cases: pilot.cases.length,
    childOperations: pilot.cases.reduce((sum, row) => sum + row.runtime_input.operations.length, 0),
    proposedParentUnits: plan.length,
    proposedChildSlots: plan.reduce((sum, row) => sum + row.operations.length, 0),
    expectedRejectionChildSlots:
      3 *
      pilot.cases.reduce(
        (sum, row) =>
          sum +
          row.evaluation.operations.filter(
            (child) => child.expected_outcome === 'EXPECTED_REJECTION',
          ).length,
        0,
      ),
    researcherSignoff: readiness.datasetReview,
    sourceManifest: await readJson(`${datasetRoot}/manifest.json`),
  },
  arithmeticFixture: {
    provenance: 'SYNTHETIC_HAND_CALCULATION_NOT_PILOT_RATINGS',
    expected: '10/13',
    actual: handCalculation.value,
  },
  mainReviewPlan: {
    parents: 360,
    childSlots: 480,
    strata: 36,
    parentsPerStratum: 10,
    datasetAvailable: false,
  },
  humanRatingCount: 0,
  judgeRatingCount: 0,
  measuredPilotICC: null,
  providerCalls: 0,
  paidCalls: 0,
  databaseWrites: 0,
  researcherMethodDecision: readiness.instrumentApproval,
  judgeConfiguration: judgeConfig,
  judgeModel: 'gpt-6.1-sol',
  judgeClient: 'CODEX',
  judgeExecutionMode: 'MANUAL_SEPARATE_CODEX_SESSION',
  adapterAndOutputPacketBuilderAvailable: true,
  actualModelSmokePerformed: false,
  finalCalibrationApproved: false,
  taskAcceptanceComplete: false,
  pilotInstrumentAcceptanceComplete: readiness.instrumentApproval === 'APPROVED_FOR_PILOT',
  pilotRunAuthorized: false,
  paidExecutionAuthorized: false,
  mainFreezeReady: false,
};

if (process.argv.includes('--write')) {
  await writeFile(
    'docs/research/EVAL-02A-v4-binding-verification-20261212.json',
    JSON.stringify(report, null, 2) + '\n',
  );
}

console.log(JSON.stringify(report, null, 2));
