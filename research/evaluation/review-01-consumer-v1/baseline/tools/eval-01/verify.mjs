import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { evaluateBatch } from '@eval/batch';
import { evaluateRetrieval } from '@eval/retrieval';
import { datasetValidator, directory, loadArtifacts } from '../ds-01/dataset.mjs';

const root = 'research/evaluation/eval-01-v1';
const json = async (path) => JSON.parse(await readFile(path, 'utf8'));
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const manifest = await json(`${root}/manifest.json`);

for (const [path, expected] of Object.entries(manifest.files)) {
  assert.equal(sha256(await readFile(path)), expected, `EVAL-01 binding changed: ${path}`);
}

const policy = await json(`${root}/metric-policy.json`);
const applicability = await json(`${root}/applicability.json`);

assert.equal(policy.retrieval.primaryMetric, 'EXPECTED_TIE_AWARE_NDCG');
assert.equal(policy.retrieval.kSource, null);
assert.equal(policy.quality.noReweight, true);
assert.equal(applicability.rows.length, 12);
assert.equal(new Set(applicability.rows.map((row) => `${row.operation}/${row.mode}`)).size, 12);
assert.ok(
  applicability.rows
    .filter((row) => row.operation === 'normalize')
    .every((row) => row.difficulty_fit.status === 'NOT_APPLICABLE'),
);
assert.ok(
  applicability.rows
    .filter((row) => row.mode === 'LLM_ONLY')
    .every((row) => row.faithfulness.basis === 'SUPPLIED_CONTEXT'),
);

const example = await json(`${root}/example-input.json`);

assert.equal(example.datasetSha256, sha256(await readFile(`${root}/fixture-dataset.json`)));

const report = evaluateBatch(example);

assert.equal(
  report.quality.find((row) => row.caseId === 'fixture-generation')?.composite.value,
  0.875,
);
assert.equal(
  report.quality.find((row) => row.caseId === 'fixture-onboarding')?.composite.value,
  null,
);
assert.equal(report.operational.adaptiveVsSingleStage.meanOnlineCostRatio.value, null);

const ds = await loadArtifacts();

for (const [path, expected] of Object.entries(ds.manifest.files)) {
  assert.equal(sha256(await readFile(path)), expected, `DS-01 source changed: ${path}`);
}

const validate = await datasetValidator();

assert.ok(validate(ds.pilot), JSON.stringify(validate.errors));

const sourceInventory = (
  await readFile('research/corpus/data-01-v3/source-inventory.jsonl', 'utf8')
)
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line));
const map = ds['evidence-map'];
const mapping = [
  ...map.chunks.map((row) => ({
    corpusVersion: row.corpus_version,
    chunkId: row.chunk_id,
    sourceIds: row.source_ids,
    scope: 'SYLLABUS',
  })),
  ...map.official_guidance_chunks.map((row) => ({
    corpusVersion: row.corpus_version,
    chunkId: row.chunk_id,
    sourceIds: row.source_ids,
    scope: 'OFFICIAL_GUIDANCE',
  })),
];
const gates = { OK: 0, NOT_APPLICABLE: 0, NOT_EVALUABLE: 0 };

for (const item of ds.pilot.cases) {
  for (const [index, child] of item.runtime_input.operations.entries()) {
    const label = item.evaluation.operations[index];

    for (const mode of ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE']) {
      const result = evaluateRetrieval({
        mode,
        applicable: label.retrieval_applicable,
        corpusVersion: child.corpus_version,
        k: 4,
        mapping,
        initial: null,
        selected: null,
        qrels: {
          corpusVersion: child.corpus_version,
          status: 'PROVISIONAL',
          reviewer: null,
          universe: sourceInventory.map((source) => source.source_id),
          judgments: label.qrels.map((row) => ({ evidenceId: row.evidence_id, gain: row.gain })),
        },
      });
      gates[result.selected.ndcg.status]++;
    }
  }
}

assert.deepEqual(gates, { OK: 0, NOT_APPLICABLE: 38, NOT_EVALUABLE: 58 });

const output = {
  task: 'EVAL-01',
  status: 'OFFLINE_METRIC_IMPLEMENTATION_VERIFIED_NOT_EXPERIMENT_FREEZE',
  node: process.version,
  manifestSha256: sha256(await readFile(`${root}/manifest.json`)),
  example: {
    provenance: 'SYNTHETIC_HAND_CALCULATION',
    parents: report.quality.length,
    retrievalOperations: report.retrieval.length,
    generationQ: 0.875,
    onboardingQ: null,
    hardRetrievalPairedCases: report.hardRetrieval.pairedRag.included.length,
  },
  ds01: {
    datasetVersion: ds.pilot.dataset_version,
    datasetDirectory: directory,
    cases: ds.pilot.cases.length,
    operationModeChecks: 96,
    sourceJudgmentGate: gates,
    finalRetrievalScoresProduced: 0,
    note: 'k=4 hanya fixture gate, bukan hasil pemilihan pilot. Isi kasus/qrels DS01 tetap provisional dan tidak dimutasi; binding tooling diperbaiki dengan audit terpisah.',
  },
  decisions: {
    hardRetrieval: 'SELECTED_SOURCE_NDCG_AT_K',
    contextRecall: 'DIAGNOSTIC',
    normalizeDifficulty: 'NOT_APPLICABLE',
    onboardingComposite: 'NULL_NO_REWEIGHT',
  },
  pilotRun: false,
  judgeCalls: 0,
  paidProviderCalls: 0,
  databaseWrites: 0,
  mainFreezeReady: false,
  dependencyBindingRefresh: await json(`${root}/ds01-binding-refresh.json`),
  datasetV4Binding: await json(`${root}/dataset-v4-binding-20261212.json`),
  traceValidatorBindingRefresh: await json(`${root}/trace-validator-binding-20261212.json`),
};

if (process.argv.includes('--write')) {
  await writeFile(
    'docs/research/EVAL-01-v4-binding-verification-20261212.json',
    JSON.stringify(output, null, 2) + '\n',
  );
}

console.log(JSON.stringify(output, null, 2));
