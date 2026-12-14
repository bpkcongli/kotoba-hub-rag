import assert from 'node:assert/strict';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  auditFamilies,
  auditSplit,
  auditTextOverlap,
  hash,
  pilotPaths,
  readJson,
  reviewGate,
  validateSchema,
  verifyBindings,
} from '../ds-02/dataset.mjs';
import { auditSampling } from '../ds-02/verify.mjs';
import { auditDataset } from './audit.mjs';
import { jsonBytes, renderCard } from './build.mjs';
import { reviseQrels } from './qrels-revision.mjs';
import {
  directory,
  expandQrels,
  loadInputs,
  previousDirectory,
  reviseCases,
  revisedSchema,
} from './revision.mjs';

export function verifyDatasetAcceptance(dataset, review, quota, acceptance) {
  const gate = reviewGate(dataset, review);

  assert.equal(gate.readyForTaskClosure, true, 'Dataset approval incomplete');
  assert.equal(quota.locale_decision.status, 'APPROVED', 'Locale quota not approved');
  assert.equal(quota.extreme_design.status, 'APPROVED', 'Extreme design not approved');
  assert.equal(quota.frozen, false, 'DS-02 acceptance is not experiment freeze');
  assert.equal(acceptance.status, 'DONE');
  assert.equal(acceptance.reviewer, review.reviewer);
  assert.equal(acceptance.approved_cases, gate.approvedCases);
  assert.equal(acceptance.dataset_sha256, hash(jsonBytes(dataset)), 'Accepted dataset drift');
  assert.equal(acceptance.review_sha256, hash(jsonBytes(review)), 'Accepted review drift');
  assert.equal(acceptance.quota_sha256, hash(jsonBytes(quota)), 'Accepted quota drift');
  assert.deepEqual(acceptance.family_dependence_decision, review.family_dependence_decision);
  assert.equal(acceptance.experiment_frozen, false);
  assert.equal(acceptance.main_execution_authorized, false);
  assert.equal(acceptance.final_retrieval_metrics_allowed, false);

  return gate;
}

export async function verify(target = directory) {
  const inputs = await loadInputs({ reviewPath: `${target}/prior-review.json` });
  const names = [
    'main.json',
    'dataset.schema.json',
    'manifest.json',
    'review.json',
    'qrels-universes.json',
    'revisions.json',
    'profiles.json',
    'quota-decision.json',
    'human-review-plan.json',
    'evidence-map.json',
  ];
  const [dataset, schema, manifest, review, universes, revisions, profiles, quota, plan, evidence] =
    await Promise.all(names.map((name) => readJson(`${target}/${name}`)));
  await verifyBindings(manifest);
  await validateSchema(dataset, schema);

  assert.deepEqual(schema, revisedSchema(inputs.schema));

  const expected = reviseCases(inputs);
  const expectedUniverses = expandQrels(inputs, expected.dataset, expected.resolutions);
  let qrelsRevision = null;

  if (manifest.qrels_revision) {
    const archivedReview = await readJson(`${target}/qrels-review-before-revision.json`);
    const recordedRevision = await readJson(`${target}/${manifest.qrels_revision}`);

    assert.equal(
      manifest.qrels_prior_review_sha256,
      hash(await readFile(`${target}/qrels-review-before-revision.json`)),
      'Archived qrels review binding drift',
    );

    qrelsRevision = reviseQrels(
      expected.dataset,
      expected.resolutions,
      expectedUniverses,
      inputs.sources,
      archivedReview,
      recordedRevision.supplementary,
    );

    assert.deepEqual(recordedRevision, qrelsRevision, 'Qrels revision provenance drift');
    assert.equal(qrelsRevision.cases.length, 17);
    assert.equal(qrelsRevision.explicit_corrections, 47);

    const originalDecisions = new Map(archivedReview.cases.map((row) => [row.case_id, row]));

    for (const decision of review.cases) {
      const original = originalDecisions.get(decision.case_id);

      if (original.status === 'APPROVED') {
        assert.deepEqual(decision, original, 'Changed existing researcher approval');
      }
    }
  }

  assert.deepEqual(dataset, expected.dataset, 'Authored revision drift');
  assert.deepEqual(universes, expectedUniverses, 'Qrels scope drift');
  assert.deepEqual(revisions.cases, expected.resolutions, 'Review response drift');
  assert.equal(revisions.prior_review_sha256, hash(inputs.reviewBytes));
  assert.equal(manifest.prior_review_sha256, hash(inputs.reviewBytes));

  const inheritedAudit = await readJson(`${target}/inherited-binding-drift.json`);
  const historicalManifest = await readJson(`${previousDirectory}/manifest.json`);
  const actualDrift = [];

  for (const [path, expectedHash] of Object.entries(historicalManifest.files)) {
    const actualHash = hash(await readFile(path));

    if (actualHash !== expectedHash) {
      actualDrift.push({
        path,
        historical_manifest_sha256: expectedHash,
        current_sha256: actualHash,
      });
    }
  }

  assert.deepEqual(inheritedAudit.files, actualDrift);
  assert.equal(manifest.inherited_binding_drift_count, actualDrift.length);
  assert.deepEqual(evidence.chunks, inputs.evidence.chunks);
  assert.deepEqual(evidence.official_guidance_chunks, inputs.evidence.official_guidance_chunks);
  assert.equal(evidence.unlisted_gain, null);
  assert.equal(evidence.unlisted_status, 'UNJUDGED');
  assert.equal(profiles.profiles.length, dataset.cases.length);
  assert.equal(manifest.experiment_frozen, false);
  assert.equal(manifest.final_retrieval_metrics_allowed, false);
  assert.equal(manifest.main_execution_authorized, false);
  assert.equal(manifest.runtime_or_runner_defaults_changed, false);

  let researcherReview = reviewGate(dataset, review);

  if (manifest.researcher_signoff === 'APPROVED') {
    const acceptance = await readJson(`${target}/${manifest.acceptance_record}`);

    assert.equal(manifest.status, 'RESEARCHER_APPROVED_DATASET_NOT_FROZEN');
    assert.equal(manifest.qrels_status, 'HUMAN_VALIDATED_NOT_FROZEN');
    assert.equal(
      acceptance.human_review_plan_sha256,
      hash(await readFile(`${target}/human-review-plan.json`)),
      'Accepted human review plan drift',
    );

    researcherReview = verifyDatasetAcceptance(dataset, review, quota, acceptance);
  } else {
    assert.equal(manifest.qrels_status, 'COMPLETE_PROPOSALS_NOT_HUMAN_VALIDATED');
  }

  assert.equal(plan.dataset_sha256, hash(await readFile(`${target}/main.json`)));

  const priorPlan = await readJson(`${previousDirectory}/human-review-plan.json`);

  assert.deepEqual(plan.units, priorPlan.units, 'Changed sampling IDs/repetitions');
  assert.equal(
    (await readdir(`${target}/review-cards`)).filter((name) => name.endsWith('.md')).length,
    120,
  );

  const sourceMap = new Map(inputs.sources.map((row) => [row.source_id, row]));

  for (const [index, item] of dataset.cases.entries()) {
    assert.equal(profiles.profiles[index].profile_id, item.profile_id);
    assert.deepEqual(
      profiles.profiles[index].context,
      item.runtime_input.operations[0].payload.context,
    );
    assert.equal(profiles.profiles[index].synthetic, true);
    assert.equal(profiles.profiles[index].personal_data, false);
    assert.equal(
      await readFile(`${target}/review-cards/${item.case_id}.md`, 'utf8'),
      renderCard(item, revisions.cases[index], universes, sourceMap),
      'Review card drift',
    );
  }

  const changes = revisions.cases.flatMap((row) => row.qrels_changes);
  const outside = changes.flatMap((row) => row.researcher_additions_outside_runtime);

  assert.equal(outside.length, 8);
  assert.equal(
    changes.reduce((sum, row) => sum + row.researcher_additions_applied, 0),
    233,
  );
  assert.equal(
    changes.reduce((sum, row) => sum + row.gains_changed.length, 0),
    20,
  );

  const pilots = await Promise.all(pilotPaths.map(readJson));

  return {
    schema_version: 'ds-02-verification-v2',
    recorded_at: new Date().toISOString(),
    command: 'npm run ds02:v2:check',
    node_version: process.version,
    status: 'OFFLINE_REVISED_CANDIDATE_CHECKS_PASS',
    dataset_sha256: hash(await readFile(`${target}/main.json`)),
    manifest_sha256: hash(await readFile(`${target}/manifest.json`)),
    prior_review_sha256: hash(inputs.reviewBytes),
    review_sha256: hash(await readFile(`${target}/review.json`)),
    immutableBindingsChecked: Object.keys(manifest.files).length,
    inheritedHistoricalBindingDrift: inheritedAudit,
    contractsAndQuota: auditDataset(dataset, inputs, universes, quota),
    revisionSummary: {
      revisedCards: 120,
      sourceClarifications: revisions.source_clarifications,
      assessmentCorrections: revisions.assessment_corrections,
      researcherAdditionsInUniverse: 233,
      researcherAdditionsOutsideUniverse: 8,
      gainChangesFromV1: 20,
      addedPositive: changes.reduce((sum, row) => sum + row.added_positive, 0),
      addedZero: changes.reduce((sum, row) => sum + row.added_zero, 0),
      semanticTopicOwners: inputs.topics.entries.length,
      uniqueUniverseSources: new Set(universes.entries.flatMap((row) => row.universe_source_ids))
        .size,
      outsideRuntimeDecision: universes.outside_runtime_decision,
      ...(qrelsRevision && {
        qrelsRereview: {
          revisedCards: qrelsRevision.cases.length,
          explicitCorrections: qrelsRevision.explicit_corrections,
          supplementaryCorrections: qrelsRevision.supplementary_corrections,
          approvalsPreserved: qrelsRevision.approvals_preserved,
        },
      }),
    },
    split: auditSplit(dataset.cases, pilots),
    lexicalOverlap: auditTextOverlap(dataset.cases, pilots),
    familyAudit: auditFamilies(dataset.cases),
    humanOutputSampling: auditSampling(dataset, plan),
    researcherReview,
    paidCalls: 0,
    databaseReads: 0,
    databaseWrites: 0,
    mainExperimentExecuted: false,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const report = await verify();

  if (process.argv.includes('--write')) {
    await writeFile(`${directory}/verification.json`, jsonBytes(report), { flag: 'wx' });
  }

  console.log(
    JSON.stringify(
      {
        status: report.status,
        cases: report.contractsAndQuota.cases,
        qrelsJudgments: report.contractsAndQuota.qrelsJudgments,
        gains: report.contractsAndQuota.gains,
        offlineInputValidations: report.contractsAndQuota.offlineInputValidations,
        revisionSummary: report.revisionSummary,
        immutableBindingsChecked: report.immutableBindingsChecked,
        researcherReview: report.researcherReview,
      },
      null,
      2,
    ),
  );
}
