import assert from 'node:assert/strict';
import { test } from 'node:test';
import { absent, measured, type Operation } from '@eval/metric';
import { qualityComponents } from '@eval/quality';
import { hash, readJson } from '@eval02/package';
import { materializeHumanReview, reviewDecisionStatus } from '@eval02/rating-audit-review';
import { buildHumanImpactAudit, classifyHumanRating, type HumanChild } from '@eval02/rating-impact';
import { buildAlignedReviewPackets, realignmentRoot } from '@eval02/realignment';
import { judgeAssessment, packetImport, reviewPacket } from '@tests/__fixtures__/judge-fixture';

function child(operation: Operation): HumanChild {
  return {
    ...judgeAssessment(),
    operation,
    packetStatus: 'READY_FOR_RATING',
    packet: { ...reviewPacket(), operation },
    notes: '',
  };
}

await test('impact audit separates a changed ordinal anchor from unchanged numerical inheritance', () => {
  const value = child('recommend');
  const packet = {
    ...reviewPacket(),
    operation: 'recommend' as const,
    domainOutput: { difficultyBand: 'REMEDIAL' },
    evaluatorReference: { reference: { difficulty_band: 'STRETCH' } },
  };
  const item = { ...value, packet, ratings: { ...value.ratings, difficulty_fit: measured(0.5) } };
  const before = structuredClone(item);

  const result = classifyHumanRating('a'.repeat(64), item, 'difficulty_fit', []);

  assert.equal(result.category, 'REVISE');
  assert.deepEqual(item, before);
  assert.equal(
    classifyHumanRating(
      'a'.repeat(64),
      {
        ...item,
        ratings: { ...item.ratings, difficulty_fit: measured(0) },
        rationale: {
          ...item.rationale,
          difficulty_fit: 'REMEDIAL dibanding STRETCH; masih menuntut alasan output.',
        },
      },
      'difficulty_fit',
      [],
    ).category,
    'CONFIRM',
  );
});

await test('normalize faithfulness is inherited only with its complete atomic inventory; empty is NE', () => {
  const value = child('normalize');
  const packet = {
    ...reviewPacket(),
    operation: 'normalize' as const,
    domainOutput: { suggestedKnownSkillClaims: [{ skillCode: 'synthetic', confidence: 0.8 }] },
    evaluatorReference: { reference: { expected_claim_skill_codes: ['synthetic'] } },
  };
  const firstClaim = value.claims[0];

  assert.ok(firstClaim);

  const bundled = {
    ...value,
    packet,
    claims: [{ ...firstClaim, outputPointer: '/suggestedKnownSkillClaims/0' }],
  };

  assert.equal(classifyHumanRating('a'.repeat(64), bundled, 'faithfulness', []).category, 'REVISE');

  const atomic = {
    ...bundled,
    claims: ['skillCode', 'confidence'].map((key) => ({
      id: key,
      outputPointer: `/suggestedKnownSkillClaims/0/${key}`,
      verdict: 'SUPPORTED' as const,
      suppliedEvidenceIds: ['input'],
      reason: 'Synthetic support.',
    })),
  };

  assert.equal(
    classifyHumanRating('a'.repeat(64), atomic, 'faithfulness', []).category,
    'RETAINABLE',
  );

  const empty = {
    ...value,
    packet: { ...packet, domainOutput: { suggestedKnownSkillClaims: [] } },
    claims: [],
    ratings: { ...value.ratings, faithfulness: absent('NO_VERIFIABLE_CLAIMS') },
  };

  assert.equal(
    classifyHumanRating('a'.repeat(64), empty, 'faithfulness', []).category,
    'RETAINABLE',
  );
});

await test('missing prose penalty is marked for revision without choosing a replacement score', () => {
  const value = child('recommend');
  const item = {
    ...value,
    ratings: { ...value.ratings, response_relevancy: measured(0.5) },
    rationale: {
      ...value.rationale,
      response_relevancy:
        'Requirements reference meminta penjelasan; output tidak memberi alasan tertulis.',
    },
  };

  const result = classifyHumanRating('a'.repeat(64), item, 'response_relevancy', []);

  assert.equal(result.category, 'REVISE');
  assert.equal(item.ratings.response_relevancy.value, 0.5);
  assert.ok(!Object.hasOwn(result, 'replacementScore'));
});

await test('hand-reviewed exception is bound to original human rationale, never a judge disagreement', () => {
  const item = child('generate');
  const override = {
    sourceReviewId: 'a'.repeat(64),
    operation: 'generate',
    component: 'answer_correctness' as const,
    category: 'REVISE' as const,
    ruleId: 'BATCH',
    sourceRationaleSha256: hash(item.rationale.answer_correctness),
    reason: 'Synthetic mixed-batch inconsistency.',
  };

  assert.equal(
    classifyHumanRating('a'.repeat(64), item, 'answer_correctness', [override]).category,
    'REVISE',
  );
  assert.throws(
    () =>
      classifyHumanRating(
        'a'.repeat(64),
        { ...item, rationale: { ...item.rationale, answer_correctness: 'Changed source' } },
        'answer_correctness',
        [override],
      ),
    /berubah/,
  );
});

async function fixture() {
  const input = await packetImport();
  const sourceBundle = await buildAlignedReviewPackets(input);
  const targetBundle = await buildAlignedReviewPackets(input);
  const source = structuredClone(sourceBundle.humanSheet);

  for (const review of source.reviews) {
    for (const item of review.children) {
      if (item.packet) {
        Object.assign(item, judgeAssessment());
      }
    }
  }

  const pairs = targetBundle.privateIdentity.mapping.map((row) => {
    const old = sourceBundle.privateIdentity.mapping.find(
      (item) =>
        item.caseId === row.caseId && item.mode === row.mode && item.operation === row.operation,
    );

    assert.ok(old);

    return { sourceReviewId: old.reviewId, targetReviewId: row.reviewId, operation: row.operation };
  });
  const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);
  const audit = buildHumanImpactAudit(source, targetBundle.humanSheet, pairs, overlay, []);
  const decisions = {
    schemaVersion: 'eval-02-human-impact-review-decisions-v1',
    reviewerId: 'ADR',
    reviewedAt: '2026-12-13T05:00:00+00:00',
    rubricReviewApproved: true,
    carryForwardApproved: true,
    exposure: 'POST_DISCLOSURE_OF_V1_JUDGE_SCORES',
    actions: audit.rows.map((row) => ({
      actionId: row.actionId,
      decision: row.category === 'RETAINABLE' ? 'PROPOSED_CARRY_FORWARD' : null,
    })),
  };

  return { source, targetBundle, pairs, audit, decisions, overlay };
}

await test('impact join keeps96 slots, preloads only compatible ratings and never imports pending claims', async () => {
  const { audit, targetBundle, source, pairs, overlay } = await fixture();
  const children = audit.working.reviews.flatMap((row) => row.children);

  assert.equal(children.length, 96);
  assert.equal(audit.rows.length, 21);
  assert.equal(audit.rows.filter((row) => row.category === 'RETAINABLE').length, 18);
  assert.equal(
    children
      .flatMap((item) => Object.values(item.ratings))
      .filter((rating) => rating.value !== null).length,
    18,
  );
  assert.ok(children.every((item) => item.claims.length === 0));
  assert.equal(audit.working.humanRaterId, null);
  assert.equal(audit.working.frozenAt, null);

  const corrupted = structuredClone(targetBundle.humanSheet);
  const available = corrupted.reviews.flatMap((row) => row.children).find((item) => item.packet);

  assert.ok(available?.packet);

  Object.assign(available.packet, { domainOutput: { numericScore: 0 } });

  assert.throws(() => buildHumanImpactAudit(source, corrupted, pairs, overlay, []), /berubah/);

  const duplicate = pairs[1];

  assert.ok(duplicate);
  assert.throws(
    () =>
      buildHumanImpactAudit(
        source,
        targetBundle.humanSheet,
        [...pairs.slice(1), duplicate],
        overlay,
        [],
      ),
    /96 slot/,
  );
});

await test('pending actions and missing global signoff cannot become a reviewed human sheet', async () => {
  const { audit, targetBundle, decisions } = await fixture();

  assert.equal(reviewDecisionStatus(decisions, audit.rows).pendingActions, 3);
  assert.throws(
    () =>
      materializeHumanReview(
        audit.working,
        targetBundle.humanSheet,
        audit.rows,
        audit.sourceAssessments,
        decisions,
        'ADR',
      ),
    /kosong/,
  );

  const confirmed = {
    ...decisions,
    carryForwardApproved: false,
    actions: decisions.actions.map((action) => ({
      ...action,
      decision: action.decision ?? 'KEEP_V1',
    })),
  };

  assert.throws(
    () =>
      materializeHumanReview(
        audit.working,
        targetBundle.humanSheet,
        audit.rows,
        audit.sourceAssessments,
        confirmed,
        'ADR',
      ),
    /disetujui/,
  );
  assert.throws(
    () =>
      reviewDecisionStatus(
        { ...decisions, actions: [...decisions.actions.slice(1), decisions.actions[1]] },
        audit.rows,
      ),
    /duplikat/,
  );
});

await test('explicit human confirmation carries scores and claims with provenance, without faking freeze', async () => {
  const { audit, targetBundle, decisions } = await fixture();
  const choices = {
    ...decisions,
    actions: decisions.actions.map((action) => ({
      ...action,
      decision: action.decision ?? 'KEEP_V1',
    })),
  };
  const before = structuredClone(audit.working);

  const result = materializeHumanReview(
    audit.working,
    targetBundle.humanSheet,
    audit.rows,
    audit.sourceAssessments,
    choices,
    'ADR',
  );

  assert.equal(result.sheet.humanRaterId, 'ADR');
  assert.equal(result.sheet.frozenAt, null);
  assert.equal(result.provenance.length, 21);
  assert.equal(
    result.sheet.reviews
      .flatMap((row) => row.children)
      .filter((item) => item.packet)
      .flatMap((item) => qualityComponents.map((name) => item.ratings[name].value))
      .filter((value) => value === 1).length,
    21,
  );
  assert.ok(
    result.sheet.reviews
      .flatMap((row) => row.children)
      .filter((item) => item.packet)
      .every((item) => item.claims.length === 1),
  );
  assert.deepEqual(audit.working, before);
  assert.throws(
    () =>
      materializeHumanReview(
        audit.working,
        targetBundle.humanSheet,
        audit.rows,
        audit.sourceAssessments,
        { ...choices, reviewerId: 'OTHER' },
        'ADR',
      ),
    /penilai manusia yang sama/,
  );
});

await test('REVISE cannot be approved unchanged or fixed by renaming claim IDs', async () => {
  const { audit, targetBundle, decisions } = await fixture();
  const faith = audit.rows.find((row) => row.component === 'faithfulness');

  assert.ok(faith);

  const rows = audit.rows.map((row) =>
    row.actionId === faith.actionId ? { ...row, category: 'REVISE' as const } : row,
  );
  const choices = {
    ...decisions,
    actions: decisions.actions.map((action) => ({
      ...action,
      decision: action.decision ?? 'KEEP_V1',
    })),
  };

  assert.throws(() => reviewDecisionStatus(choices, rows), /REVISE membutuhkan/);

  const revised = {
    ...choices,
    actions: choices.actions.map((action) =>
      action.actionId === faith.actionId ? { ...action, decision: 'REPLACE' } : action,
    ),
  };
  const working = structuredClone(audit.working);
  const item = working.reviews
    .find((row) => row.reviewId === faith.reviewId)
    ?.children.find((row) => row.operation === faith.operation);
  const old = audit.sourceAssessments[`${faith.reviewId}-${faith.operation}`];

  assert.ok(item && old);

  Object.assign(item, {
    ratings: old.ratings,
    rationale: old.rationale,
    claims: old.claims.map((claim) => ({ ...claim, id: 'renamed' })),
  });

  assert.throws(
    () =>
      materializeHumanReview(
        working,
        targetBundle.humanSheet,
        rows,
        audit.sourceAssessments,
        revised,
        'ADR',
      ),
    /belum mengubah|ID atau urutan/,
  );
});
