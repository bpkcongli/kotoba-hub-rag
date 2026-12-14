import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { parseHumanSheet } from '@eval02/human-rating';
import { makeCodexRequest, validateCodexResponse } from '@eval02/judge';
import { hash, loadPilot, readJson } from '@eval02/package';
import {
  alignReviewPacket,
  buildAlignedReviewPackets,
  realignmentRoot,
  writeAlignedReviewPackets,
} from '@eval02/realignment';
import { judgeAssessment, packetImport, reviewPacket } from '@tests/__fixtures__/judge-fixture';

await test('v2 changes only recommend evaluator requirements/policy and preserves domain evidence', async () => {
  const pilot = await loadPilot();
  const reference = pilot.cases
    .flatMap((item) => item.evaluation.references)
    .find((item) => item.operation === 'recommend');

  assert.ok(reference);

  const packet = {
    ...reviewPacket(),
    operation: 'recommend',
    evaluatorReference: { requirements: reference.requirements, reference: reference.reference },
  };
  const original = structuredClone(packet);
  const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);

  const aligned = alignReviewPacket(packet, overlay);

  assert.deepEqual(packet, original);
  assert.deepEqual(aligned.domainInput, packet.domainInput);
  assert.deepEqual(aligned.domainOutput, packet.domainOutput);
  assert.deepEqual(aligned.suppliedEvidence, packet.suppliedEvidence);
  assert.notDeepEqual(aligned.evaluatorReference, packet.evaluatorReference);

  const evaluator = aligned.evaluatorReference as typeof original.evaluatorReference;

  assert.deepEqual(
    { ...(evaluator.reference as Record<string, unknown>), recommendation_policy: null },
    { ...(reference.reference as Record<string, unknown>), recommendation_policy: null },
  );
  assert.equal(evaluator.requirements[1], reference.requirements[1]);
  assert.match(JSON.stringify(evaluator), /tidak diwajibkan memuat alasan tertulis/);
});

await test('v2 fails closed for stale recommend references or invalid overlays; other operations stay identical', async () => {
  const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);
  const packet = reviewPacket();

  assert.deepEqual(alignReviewPacket(packet, overlay), packet);
  assert.throws(() => alignReviewPacket({ ...packet, operation: 'recommend' }, overlay));
  assert.throws(() => alignReviewPacket(packet, { rules: [] }));
});

await test('v2 creates fresh unscored human/judge pairs with all72 parents/96 slots retained', async () => {
  const input = await packetImport();

  const bundle = await buildAlignedReviewPackets(input);
  const sheet = parseHumanSheet(bundle.humanSheet);

  assert.equal(sheet.reviews.length, 72);
  assert.equal(sheet.reviews.flatMap((review) => review.children).length, 96);
  assert.equal(bundle.summary.scoreableSlots, 3);
  assert.equal(bundle.summary.unavailableSlots, 93);
  assert.equal(bundle.summary.instrumentApproval, 'PENDING_RESEARCHER_SEMANTIC_REVIEW');
  assert.equal(bundle.summary.observedHumanRatings, 0);
  assert.equal(bundle.summary.observedJudgeRatings, 0);
  assert.equal(bundle.summary.judgeSessionsExecuted, 0);
  assert.equal(bundle.summary.providerCalls, 0);
  assert.equal(bundle.summary.icc, null);
  assert.equal(bundle.summary.oldHumanRatingsReused, false);

  for (const child of sheet.reviews.flatMap((review) => review.children)) {
    assert.equal(child.claims.length, 0);
    assert.ok(Object.values(child.ratings).every((rating) => rating.value === null));

    if (child.packet) {
      const request = bundle.requests.find(
        (item) => item.taskId === `${child.packet?.reviewId}-${child.operation}`,
      );

      assert.deepEqual(request?.packet, child.packet);
      assert.equal(request?.rubricSha256, bundle.summary.rubricSha256);
    }
  }

  assert.doesNotMatch(
    JSON.stringify(sheet),
    /caseId|pilot-\d|LLM_ONLY|SINGLE_STAGE|ADAPTIVE|expected_route|complexity/,
  );
  assert.notDeepEqual(
    (await buildAlignedReviewPackets(input)).packets.map((item) => item.reviewId),
    bundle.packets.map((item) => item.reviewId),
  );
});

await test('v2 refuses an observed cohort not bound to the preparation plan', async () => {
  const input = await packetImport();

  await assert.rejects(
    buildAlignedReviewPackets({ ...input, provenance: 'OBSERVED_OUTPUTS' }),
    /cohort/,
  );
});

await test('v2 request hashes prevent reuse of v1 assessments', async () => {
  const bundle = await buildAlignedReviewPackets(await packetImport());
  const request = bundle.requests[0];

  assert.ok(request);

  const oldRequest = makeCodexRequest(request.packet, {
    judgeConfigSha256: hash(await readFile('research/evaluation/eval-02-v1/judge-config.json')),
    promptSha256: hash(await readFile('research/evaluation/eval-02-v1/judge-prompt.txt')),
    rubricSha256: hash(await readFile('research/evaluation/eval-02-v1/rubric.json')),
  });

  assert.notEqual(oldRequest.requestSha256, request.requestSha256);
  assert.throws(
    () =>
      validateCodexResponse(
        {
          taskId: request.taskId,
          requestSha256: oldRequest.requestSha256,
          assessment: judgeAssessment(),
        },
        request,
        { mode: 'LLM_ONLY', operation: 'evaluate', outcome: 'DOMAIN_VALID_SUCCESS' },
      ),
    /task\/request/,
  );
});

await test('v2 writer gives both raters identical rubric/guide and protects an existing bundle', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'eval02-realignment-'));
  const inputPath = join(temp, 'input.json');
  const output = join(temp, 'bundle');

  try {
    await writeFile(inputPath, JSON.stringify(await packetImport()));

    const summary = await writeAlignedReviewPackets(inputPath, output);

    assert.equal(summary.judgeTasksPrepared, 3);
    assert.equal(
      await readFile(join(output, 'human/rubric.json'), 'utf8'),
      await readFile(join(output, 'judge/rubric.json'), 'utf8'),
    );
    assert.equal(
      await readFile(join(output, 'human/START_HERE.md'), 'utf8'),
      await readFile(join(output, 'judge/scoring-guide.md'), 'utf8'),
    );
    assert.equal(
      await readFile(join(output, 'human/rating-sheet.json'), 'utf8'),
      await readFile(join(output, 'human/working/rating-sheet.json'), 'utf8'),
    );
    await assert.rejects(writeAlignedReviewPackets(inputPath, output), /EEXIST/);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
