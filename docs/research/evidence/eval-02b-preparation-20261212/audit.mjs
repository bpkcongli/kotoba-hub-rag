import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const hash = (body) => createHash('sha256').update(body).digest('hex');
const fileHash = (path) => hash(readFileSync(path));
const prep = read('research/evaluation/eval-02b-v1/preparation.json');
const bundle = prep.bundle;
const source = prep.cohortDecision.generatorRun;
const sourceExport = join(source, 'export');
const sourceManifest = read(join(sourceExport, 'manifest.json'));
// EXP-00 hashes compact JSON.stringify(plan); sourceBindings separately pin file bytes.
const planHash = hash(JSON.stringify(read(join(source, 'plan.json'))));

for (const [path, expected] of Object.entries(prep.sourceBindings)) {
  assert.equal(fileHash(path), expected, `Source binding: ${path}`);
}

assert.equal(sourceManifest.planSha256, planHash);
assert.equal(prep.planSha256, planHash);
assert.equal(read(join(source, 'manifest.json')).planSha256, planHash);
assert.equal(
  read('research/experiments/exp-01-f4-v2/calibration-final-acceptance-20261212.json')
    .runPlanSha256.validation,
  planHash,
);

for (const [path, expected] of Object.entries(sourceManifest.files)) {
  assert.equal(fileHash(join(sourceExport, path)), expected, `Export binding: ${path}`);
}

for (const [path, expected] of Object.entries(prep.bundleInventory)) {
  assert.equal(fileHash(join(bundle, path)), expected, `Preparation inventory: ${path}`);
}

for (const [path, expected] of Object.entries(read(join(bundle, 'bindings.json')))) {
  assert.equal(fileHash(join(bundle, path)), expected, `Original bundle binding: ${path}`);
}

const input = read(join(sourceExport, 'eval02-input.json'));
const summary = read(join(bundle, 'summary.json'));
const sheet = read(join(bundle, 'human/rating-sheet.json'));
const privateRows = read(join(bundle, 'private/identity-key.json')).mapping;
const packets = read(join(bundle, 'judge/packets.json')).packets;
const transcripts = read(join(sourceExport, 'generator-transcripts.json'));
const outcomes = read(join(sourceExport, 'operation-outcomes.json'));
const reconciliation = read(join(sourceExport, 'reconciliation.json'));
const key = (row) => JSON.stringify([row.caseId, row.mode, row.repetition, row.operation]);
const observations = new Map(input.observations.map((row) => [key(row), row]));
const exportedOutcomes = new Map(outcomes.map((row) => [key(row.slot), row]));

assert.equal(input.provenance, 'OBSERVED_OUTPUTS');
assert.equal(input.datasetSha256, fileHash('research/datasets/ds-01-v4/pilot.json'));
assert.equal(summary.inputSha256, hash(JSON.stringify(input)));
assert.equal(sheet.provenance, 'OBSERVED_OUTPUTS');
assert.equal(sheet.humanRaterId, null);
assert.equal(sheet.frozenAt, null);
assert.equal(observations.size, 96);
assert.equal(exportedOutcomes.size, 96);
assert.equal(privateRows.length, 96);
assert.equal(new Set(privateRows.map(key)).size, 96);
assert.equal(sheet.reviews.length, 72);
assert.equal(new Set(sheet.reviews.map((row) => row.reviewId)).size, 72);
assert.equal(new Set(privateRows.map((row) => row.caseId)).size, 24);
assert.equal(packets.length, 87);
assert.equal(transcripts.length, 87);
assert.deepEqual(reconciliation.problems, []);
assert.deepEqual(reconciliation.unaccountedAttemptIds, []);
assert.deepEqual(reconciliation.preparedWithoutAttemptIds, []);

const byOperation = {};
let unavailable = 0;

for (const row of privateRows) {
  const observation = observations.get(key(row));
  const exported = exportedOutcomes.get(key(row));
  const review = sheet.reviews.find((item) => item.reviewId === row.reviewId);
  const child = review?.children.find((item) => item.operation === row.operation);

  assert.ok(observation && exported && child, 'One-to-one observed slot and human child');
  assert.deepEqual(Object.keys(review).sort(), ['children', 'reviewId']);
  assert.equal(row.outcome, observation.outcome);
  assert.equal(exported.packetOutcome, observation.outcome);
  assert.equal(row.repetition, 1);
  assert.deepEqual(child.claims, []);
  assert.ok(Object.values(child.rationale).every((value) => value === ''));
  assert.ok(
    Object.values(child.ratings).every(
      (rating) =>
        rating.status === 'NOT_EVALUABLE' &&
        rating.value === null &&
        rating.reason === 'RATING_NOT_COLLECTED',
    ),
  );

  if (observation.outcome === 'EXPECTED_REJECTION') {
    assert.equal(child.packetStatus, 'OUTPUT_UNAVAILABLE');
    assert.equal(child.packet, null);
    assert.equal(observation.transcript, null);
    assert.equal(observation.domainOutput, null);

    unavailable++;
    continue;
  }

  assert.equal(observation.outcome, 'DOMAIN_VALID_SUCCESS');
  assert.equal(child.packetStatus, 'READY_FOR_RATING');
  assert.equal(hash(JSON.stringify(observation.transcript)), row.transcriptSha256);
  assert.equal(row.transcriptSha256, observation.transcriptSha256);
  assert.ok(
    exported.transcripts.some(
      (item) =>
        item.instructions === observation.transcript.instructions &&
        item.input === observation.transcript.input,
    ),
    'Transcript belongs to the same exported operation',
  );
  assert.ok(
    transcripts.some(
      (item) =>
        item.instructions === observation.transcript.instructions &&
        item.input === observation.transcript.input,
    ),
    'Transcript is present in the actual generator archive',
  );

  const packet = packets.find(
    (item) => item.reviewId === row.reviewId && item.operation === row.operation,
  );

  assert.deepEqual(child.packet, packet);
  assert.deepEqual(packet.domainOutput, observation.domainOutput);
  assert.deepEqual(Object.keys(packet).sort(), [
    'domainInput',
    'domainOutput',
    'evaluatorReference',
    'operation',
    'reviewId',
    'suppliedEvidence',
  ]);

  const { evidence, ...domainInput } = JSON.parse(observation.transcript.input);
  const context = packet.suppliedEvidence.filter((item) => item.origin === 'SELECTED_CONTEXT');

  assert.deepEqual(packet.domainInput, domainInput);
  assert.deepEqual(
    context.map((item) => item.content),
    evidence.map((item) => item.text),
  );
  assert.equal(
    packet.suppliedEvidence.find((item) => item.id === 'instructions').content,
    observation.transcript.instructions,
  );

  if (row.mode === 'LLM_ONLY') {
    assert.equal(context.length, 0);
  }

  byOperation[row.operation] = (byOperation[row.operation] ?? 0) + 1;
}

assert.equal(unavailable, 9);
assert.equal(summary.observedHumanRatings, 0);
assert.equal(summary.observedJudgeRatings, 0);
assert.equal(summary.finalCalibrationApproved, false);
assert.equal(prep.taskAcceptanceComplete, false);
assert.equal(fileHash(prep.humanArchive.path), prep.humanArchive.sha256);

// ZIP members were read and hashed with Python zipfile at creation. The archive
// bytes remain pinned here; mutable working copies are deliberately not pinned.
const archiveEntries = prep.humanArchive.entries;
assert.ok(
  Object.keys(archiveEntries).every(
    (path) => path.startsWith('human/') && !path.split('/').includes('..'),
  ),
);

console.log(
  JSON.stringify(
    {
      status: 'PASS_PREPARATION_NOT_CALIBRATION',
      sourceExportFilesVerified: Object.keys(sourceManifest.files).length,
      originalBundleFilesVerified: Object.keys(read(join(bundle, 'bindings.json'))).length,
      preparationInventoryFilesVerified: Object.keys(prep.bundleInventory).length,
      humanArchiveEntriesBoundAtPreparation: Object.keys(archiveEntries).length,
      parents: sheet.reviews.length,
      scheduledSlots: observations.size,
      scoreableSlots: packets.length,
      unavailableSlots: unavailable,
      scoreableByOperation: byOperation,
      observedHumanRatings: 0,
      observedJudgeRatings: 0,
      icc: null,
      finalCalibrationApproved: false,
    },
    null,
    2,
  ),
);
