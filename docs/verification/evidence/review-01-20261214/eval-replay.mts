import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const { verifyFrozenV2 } = await import(pathToFileURL(`${root}/tools/eval-02/v2-workflow.ts`).href);
const { analyzeCalibration } = await import(
  pathToFileURL(`${root}/tools/eval-02/calibration-analysis.ts`).href
);

let frozenVerification: { status: string; error: string | null };
try {
  await verifyFrozenV2('artifacts/eval-02/eval02b-v2-human-frozen-final-20261213');
  frozenVerification = { status: 'PASS', error: null };
} catch (error) {
  frozenVerification = {
    status: 'FAIL',
    error: error instanceof Error ? error.message : String(error),
  };
}

const pairedUnitsPath =
  'artifacts/eval-02/eval02b-v2-calibration-report-20261213/paired-units.json';
const analysisPath = 'artifacts/eval-02/eval02b-v2-calibration-report-20261213/analysis.json';
const units = JSON.parse(fs.readFileSync(pairedUnitsPath, 'utf8'));
const original = JSON.parse(fs.readFileSync(analysisPath, 'utf8'));
const settings = {
  seed: 'eval-02-v1-icc-bootstrap-proposed-20261130',
  bootstrapReplicates: 10000,
};
const replay = analyzeCalibration(units, settings);
const comparisons = Object.fromEntries(
  ['parentQ', 'groups', 'differences', 'subgroups', 'disagreementSummary'].map((key) => [
    key,
    JSON.stringify(replay[key]) === JSON.stringify(original[key]) ? 'IDENTICAL' : 'DIFFERENT',
  ]),
);

console.log(
  JSON.stringify(
    {
      task: 'REVIEW-01',
      scope: 'READ_ONLY_OFFLINE_REPLAY_NO_INFERENCE_NO_SOURCE_OR_RESULT_MUTATION',
      node: process.version,
      pairedUnitsPath,
      analysisPath,
      settings,
      frozenVerification,
      comparisons,
      parentQ: replay.parentQ.agreement,
    },
    null,
    2,
  ),
);
