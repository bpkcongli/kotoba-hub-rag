import assert from 'node:assert/strict';
import { test } from 'node:test';
import { measured } from '@eval/metric';
import { validateHumanRatings } from '@eval02/human-rating';
import { makeCodexRequest } from '@eval02/judge';
import { buildReviewPackets } from '@eval02/packets';
import { judgeAssessment, packetImport } from '@tests/__fixtures__/judge-fixture';

async function fixture() {
  const built = await buildReviewPackets(await packetImport());
  const assessment = judgeAssessment();
  const sheet = {
    ...built.humanSheet,
    humanRaterId: 'SYNTHETIC_RATER_NOT_ADR',
    frozenAt: '2026-12-12T00:00:00.000Z',
    reviews: built.humanSheet.reviews.map((review) => ({
      ...review,
      children: review.children.map((child) =>
        child.packetStatus === 'READY_FOR_RATING'
          ? {
              ...child,
              ...assessment,
              ratings: { ...assessment.ratings, faithfulness: measured(1, 1, 1) },
            }
          : child,
      ),
    })),
  };
  const bundle = {
    summary: built.summary,
    identity: built.privateIdentity.mapping,
    requests: built.packets.map((packet) =>
      makeCodexRequest(packet, {
        judgeConfigSha256: 'a'.repeat(64),
        rubricSha256: 'b'.repeat(64),
        promptSha256: 'c'.repeat(64),
      }),
    ),
  };

  return { sheet, baseline: built.humanSheet, bundle };
}

await test('Human import validates synthetic assessments and preserves all unavailable slots', async () => {
  const data = await fixture();

  const result = validateHumanRatings(data.sheet, data.baseline, data.bundle);

  assert.equal(result.observedAssessments, 3);
  assert.equal(result.scheduledSlots, 96);
  assert.equal(result.results.filter((row) => row.assessment === null).length, 93);
  assert.ok(
    result.results
      .filter((row) => row.assessment === null)
      .every((row) => row.ratings.answer_correctness.status === 'NOT_EVALUABLE'),
  );
  assert.equal(result.structuralValidationOnly, true);
  assert.equal(result.finalCalibrationApproved, false);
});

await test('Human import rejects missing freeze identity, altered packet/order and extra metadata', async () => {
  const data = await fixture();

  for (const sheet of [
    { ...data.sheet, humanRaterId: null },
    { ...data.sheet, frozenAt: null },
    { ...data.sheet, model: 'forged' },
    { ...data.sheet, reviews: [...data.sheet.reviews].reverse() },
    {
      ...data.sheet,
      reviews: data.sheet.reviews.map((review) => ({
        ...review,
        children: review.children.map((child) => ({
          ...child,
          packet: child.packet ? { ...child.packet, domainOutput: { changed: true } } : null,
        })),
      })),
    },
  ]) {
    assert.throws(() => validateHumanRatings(sheet, data.baseline, data.bundle));
  }
});

await test('Human import rejects invalid anchors, claim counts, pointers and evidence references', async () => {
  const data = await fixture();

  for (const change of ['anchor', 'counts', 'pointer', 'evidence'] as const) {
    const altered = {
      ...data.sheet,
      reviews: data.sheet.reviews.map((review) => ({
        ...review,
        children: review.children.map((child) => {
          if (child.packetStatus !== 'READY_FOR_RATING') {
            return child;
          }

          return {
            ...child,
            ratings: {
              ...child.ratings,
              ...(change === 'anchor' ? { answer_correctness: measured(0.25) } : {}),
              ...(change === 'counts' ? { faithfulness: measured(1, 2, 2) } : {}),
            },
            claims: child.claims.map((claim) => ({
              ...claim,
              ...(change === 'pointer' ? { outputPointer: '/missing' } : {}),
              ...(change === 'evidence' ? { suppliedEvidenceIds: ['reference'] } : {}),
            })),
          };
        }),
      })),
    };

    assert.throws(() => validateHumanRatings(altered, data.baseline, data.bundle));
  }
});

await test('Unavailable outputs cannot acquire invented human semantic scores', async () => {
  const data = await fixture();
  const altered = {
    ...data.sheet,
    reviews: data.sheet.reviews.map((review) => ({
      ...review,
      children: review.children.map((child) =>
        child.packetStatus === 'OUTPUT_UNAVAILABLE'
          ? { ...child, ratings: { ...child.ratings, answer_correctness: measured(0) } }
          : child,
      ),
    })),
  };

  assert.throws(() => validateHumanRatings(altered, data.baseline, data.bundle), /unavailable/);
});
