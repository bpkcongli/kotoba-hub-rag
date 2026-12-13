import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseHumanSheet } from '@eval02/human-rating';
import { hash, readJson } from '@eval02/package';
import { validateReviewPacket } from '@eval02/packets';
import {
  alignReviewPacket,
  realignmentRoot,
  verifyRealignmentInstrument,
} from '@eval02/realignment';

function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw !== null && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

function array(raw: unknown): readonly unknown[] {
  assert.ok(Array.isArray(raw));

  return raw;
}

const [directory, reportPath, ...extra] = process.argv.slice(2);

assert.ok(directory && reportPath && extra.length === 0, 'Gunakan bundle-v2 new-verification.json');

await verifyRealignmentInstrument();

const target = resolve(directory);
const plan = object(await readJson(`${realignmentRoot}/preparation-plan.json`));
const summary = object(await readJson(resolve(target, 'summary.json')));
const bindings = object(await readJson(resolve(target, 'bindings.json')));

assert.equal(
  summary.instrumentManifestSha256,
  hash(await readFile(`${realignmentRoot}/manifest.json`)),
);
assert.equal(summary.schemaVersion, 'eval-02-realignment-bundle-v2');
assert.equal(summary.parentUnits, 72);
assert.equal(summary.childSlots, 96);
assert.equal(summary.scoreableSlots, 87);
assert.equal(summary.unavailableSlots, 9);
assert.equal(summary.instrumentApproval, 'PENDING_RESEARCHER_SEMANTIC_REVIEW');
assert.equal(summary.judgeSessionsExecuted, 0);
assert.equal(summary.providerCalls, 0);
assert.equal(summary.icc, null);
assert.equal(summary.ci95, null);
assert.equal(summary.finalCalibrationApproved, false);

for (const [path, expected] of Object.entries(bindings)) {
  assert.equal(hash(await readFile(resolve(target, path))), expected, path);
}

let protectedFiles = 0;

for (const [path, expected] of Object.entries(object(plan.protectedHistoricalFiles))) {
  assert.equal(hash(await readFile(path)), expected, `Historical file changed: ${path}`);

  protectedFiles += 1;
}

const human = parseHumanSheet(await readJson(resolve(target, 'human/rating-sheet.json')));
const children = human.reviews.flatMap((row) => row.children);
const rawPackets = object(await readJson(resolve(target, 'judge/packets.json'))).packets;

assert.ok(Array.isArray(rawPackets));

const packets = array(rawPackets).map(validateReviewPacket);
const identity = object(await readJson(resolve(target, 'private/identity-key.json'))).mapping;

assert.ok(Array.isArray(identity));

const identityRows = array(identity).map(object);

assert.equal(identity.length, 96);
assert.equal(identityRows.filter((row) => row.outcome === 'EXPECTED_REJECTION').length, 9);
assert.equal(children.length, 96);
assert.equal(human.humanRaterId, null);
assert.equal(human.frozenAt, null);
assert.ok(
  children.every(
    (child) =>
      child.claims.length === 0 &&
      Object.values(child.ratings).every((rating) => rating.value === null),
  ),
);

assert.equal(
  await readFile(resolve(target, 'human/rubric.json'), 'utf8'),
  await readFile(`${realignmentRoot}/rubric.json`, 'utf8'),
);
assert.equal(
  await readFile(resolve(target, 'human/rubric.json'), 'utf8'),
  await readFile(resolve(target, 'judge/rubric.json'), 'utf8'),
);
assert.equal(
  await readFile(resolve(target, 'human/START_HERE.md'), 'utf8'),
  await readFile(resolve(target, 'judge/scoring-guide.md'), 'utf8'),
);

// Compare each new packet to the original cohort through the private identity key.
// Only evaluator reference prose and fresh review IDs may change.
const originalRoot = 'artifacts/eval-02/eval02b-v3-validation-20261212';
const oldIdentity = object(await readJson(`${originalRoot}/private/identity-key.json`)).mapping;
const oldRaw = object(await readJson(`${originalRoot}/judge/packets.json`)).packets;

assert.ok(Array.isArray(oldIdentity) && Array.isArray(oldRaw));

const oldPackets = array(oldRaw).map(validateReviewPacket);
const oldIdentityRows = array(oldIdentity).map(object);
const key = (row: Record<string, unknown>) =>
  JSON.stringify([row.caseId, row.mode, row.repetition, row.operation]);
const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);
let adjustedRecommendReferences = 0;

for (const packet of packets) {
  const item = identityRows.find(
    (row) => row.reviewId === packet.reviewId && row.operation === packet.operation,
  );

  assert.ok(item);

  const oldItem = oldIdentityRows.find((row) => key(row) === key(item));
  const oldPacket = oldPackets.find(
    (row) => row.reviewId === oldItem?.reviewId && row.operation === packet.operation,
  );

  assert.ok(oldPacket);
  assert.notEqual(packet.reviewId, oldPacket.reviewId);
  assert.deepEqual(packet, { ...alignReviewPacket(oldPacket, overlay), reviewId: packet.reviewId });

  const child = children.find(
    (row) => row.packet?.reviewId === packet.reviewId && row.operation === packet.operation,
  );

  assert.deepEqual(child?.packet, packet);

  if (packet.operation === 'recommend') {
    adjustedRecommendReferences += 1;
  }
}

assert.equal(adjustedRecommendReferences, 21);

const report = {
  schemaVersion: 'eval-02-realignment-verification-v2',
  task: 'EVAL-02B',
  verifiedAt: new Date().toISOString(),
  status: 'OFFLINE_PACKAGING_AND_INTEGRITY_VERIFIED_NOT_SEMANTIC_VALIDATION',
  bundle: directory,
  bundleBindingsSha256: hash(await readFile(resolve(target, 'bindings.json'))),
  instrumentManifestSha256: summary.instrumentManifestSha256,
  verifierSha256: hash(await readFile('tools/eval-02/realignment-verify.ts')),
  historicalFilesUnchanged: protectedFiles,
  boundBundleFilesVerified: Object.keys(bindings).length,
  parentUnits: human.reviews.length,
  childSlots: children.length,
  packetsWithUnchangedDomainInputOutputAndEvidence: packets.length,
  recommendReferencesAdjusted: adjustedRecommendReferences,
  expectedRejectionsRetained: 9,
  humanAndJudgeRubricAndGuideIdentical: true,
  freshUnscoredHumanTemplate: true,
  sourceCohortReusedWithoutGeneratorRun: true,
  paidExecutionAuthorized: false,
  humanRatingsObserved: 0,
  judgeSessionsExecuted: 0,
  providerCalls: 0,
  icc: null,
  ci95: null,
  usage: null,
  costUsd: null,
  finalCalibrationApproved: false,
  mainFreezeReady: false,
};

await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(report, null, 2));
