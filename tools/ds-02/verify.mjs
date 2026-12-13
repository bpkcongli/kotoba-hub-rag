import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectReview } from '../eval-02/sampling.ts';
import { createDataset, reviewSeed } from './build.mjs';
import {
  auditDataset,
  auditFamilies,
  auditSplit,
  auditTextOverlap,
  directory,
  hash,
  loadSources,
  pilotPaths,
  readJson,
  reviewGate,
  validateSchema,
  verifyBindings,
} from './dataset.mjs';

export function auditSampling(dataset, plan) {
  const expected = selectReview(
    dataset.cases.map((item) => ({
      caseId: item.case_id,
      split: 'main',
      useCase: item.evaluation.use_case,
      complexity: item.evaluation.complexity,
      operations: item.evaluation.required_operations,
    })),
    'main',
    reviewSeed,
  );

  assert.equal(plan.seed, reviewSeed);
  assert.deepEqual(plan.units, expected);
  assert.equal(plan.selected_failures_replaced, false);
  assert.equal(plan.scheduled_parents, 1800);
  assert.equal(plan.selected_parents, 360);
  assert.equal(plan.selected_child_slots, 480);

  const strata = {};

  for (const row of plan.units) {
    const key = `${row.useCase}/${row.complexity}/${row.mode}`;

    strata[key] = (strata[key] ?? 0) + 1;
  }

  assert.equal(Object.keys(strata).length, 36);
  assert.ok(Object.values(strata).every((count) => count === 10));

  return {
    selectedParents: 360,
    selectedChildSlots: 480,
    strata: 36,
    parentsPerStratum: 10,
    proportion: 0.2,
    sameRepetitionPairedAcrossModes: true,
    status: 'CANDIDATE_NO_OUTPUTS_OR_HUMAN_RATINGS',
  };
}

export async function verify(target = directory) {
  const [
    dataset,
    schema,
    profiles,
    evidence,
    quota,
    review,
    manifest,
    sample,
    sources,
    pilots,
    seeds,
  ] = await Promise.all([
    readJson(`${target}/main.json`),
    readJson(`${target}/dataset.schema.json`),
    readJson(`${target}/profiles.json`),
    readJson(`${target}/evidence-map.json`),
    readJson(`${target}/quota-decision.json`),
    readJson(`${target}/review.json`),
    readJson(`${target}/manifest.json`),
    readJson(`${target}/human-review-plan.json`),
    loadSources(),
    Promise.all(pilotPaths.map(readJson)),
    Promise.all(
      ['practice', 'evaluation', 'onboarding'].map((name) =>
        readJson(`tools/ds-02/${name}-seeds.json`),
      ),
    ),
  ]);

  await verifyBindings(manifest);
  await validateSchema(dataset, schema);
  const reconstructed = createDataset(seeds, sources, evidence);

  assert.deepEqual(dataset, reconstructed.dataset, 'Dataset differs from authored seeds');
  assert.deepEqual(
    profiles,
    reconstructed.profiles,
    'Synthetic profiles differ from runtime contexts',
  );
  assert.equal(sample.dataset_sha256, hash(await readFile(`${target}/main.json`)));
  assert.equal(manifest.experiment_frozen, false);
  assert.equal(manifest.main_execution_authorized, false);
  assert.equal(manifest.final_retrieval_metrics_allowed, false);

  return {
    schema_version: 'ds-02-verification-v1',
    recorded_at: new Date().toISOString(),
    command: 'npm run ds02:check',
    node_version: process.version,
    status: 'OFFLINE_CANDIDATE_CHECKS_PASS',
    dataset_sha256: hash(await readFile(`${target}/main.json`)),
    manifest_sha256: hash(await readFile(`${target}/manifest.json`)),
    review_sha256: hash(await readFile(`${target}/review.json`)),
    immutableBindingsChecked: Object.keys(manifest.files).length,
    contractsAndQuota: auditDataset(dataset, sources, evidence, quota),
    split: auditSplit(dataset.cases, pilots),
    lexicalOverlap: auditTextOverlap(dataset.cases, pilots),
    familyAudit: auditFamilies(dataset.cases),
    humanOutputSampling: auditSampling(dataset, sample),
    researcherReview: reviewGate(dataset, review),
    paidCalls: 0,
    databaseWrites: 0,
    mainExperimentExecuted: false,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await verify();

  if (process.argv.includes('--write')) {
    await writeFile(`${directory}/verification.json`, JSON.stringify(report, null, 2) + '\n', {
      flag: 'wx',
    });
  }

  console.log(
    JSON.stringify(
      {
        status: report.status,
        cases: report.contractsAndQuota.cases,
        offlineInputValidations: report.contractsAndQuota.offlineInputValidations,
        immutableBindingsChecked: report.immutableBindingsChecked,
        declaredFamilies: report.familyAudit.distinctDeclaredFamilies,
        connectedLessonComponents: report.familyAudit.connectedLessonComponents.map(
          (rows) => rows.length,
        ),
        lexicalOverlapCandidates: report.lexicalOverlap.candidates.length,
        duplicateChildGroups: report.familyAudit.duplicateChildSemanticGroups,
        researcherReview: report.researcherReview,
      },
      null,
      2,
    ),
  );
}
