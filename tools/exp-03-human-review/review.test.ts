import assert from 'node:assert/strict';
import { test } from 'node:test';
import { absent, measured } from '@eval/metric';
import { qualityComponents } from '@eval/quality';
import { pendingRatings } from '@eval02/assessment';
import { judgeAssessment, reviewPacket, packetImport } from '@tests/__fixtures__/judge-fixture';
import { transcriptRecord } from '@/modules/observability/application/generator-transcript';
import type { Requests } from '@/contracts/types';
import type { Review } from './prepare.ts';
import { fencedJson } from './prepare.ts';
import { checkReview } from './validate.ts';
import { makePacket, object } from './sources.ts';

function fixture() {
  const packet = reviewPacket();
  const baseline: Review = {
    reviewId: packet.reviewId,
    children: [
      {
        operation: 'evaluate',
        packetStatus: 'READY_FOR_RATING',
        packet,
        ratings: pendingRatings(),
        claims: [],
        rationale: {
          faithfulness: '',
          answer_correctness: '',
          target_skill_adherence: '',
          difficulty_fit: '',
          response_relevancy: '',
          profile_alignment: '',
          syllabus_compliance: '',
        },
        notes: '',
      },
    ],
  };
  const assessment = judgeAssessment();
  const first = baseline.children[0];

  assert.ok(first);

  const completed: Review = {
    ...baseline,
    children: [
      {
        ...first,
        ...assessment,
        ratings: { ...assessment.ratings, faithfulness: measured(1, 1, 1) },
      },
    ],
  };

  return { baseline, completed };
}

await test('Pending template stays pending; valid synthetic assessment can complete a child', () => {
  const { baseline, completed } = fixture();

  assert.deepEqual(checkReview(baseline, baseline, 'LLM_ONLY'), {
    complete: 0,
    pending: 1,
    unavailable: 0,
  });
  assert.deepEqual(checkReview(completed, baseline, 'LLM_ONLY'), {
    complete: 1,
    pending: 0,
    unavailable: 0,
  });
});

await test('Packet, identity, order and extra-field edits are rejected', () => {
  const { baseline, completed } = fixture();
  const child = completed.children[0];

  assert.ok(child && child.packet);

  for (const changed of [
    { ...completed, reviewId: 'b'.repeat(64) },
    { ...completed, caseId: 'forbidden' },
    { ...completed, children: [] },
    { ...completed, children: [child, child] },
    {
      ...completed,
      children: [{ ...child, packet: { ...child.packet, domainOutput: { numericScore: 0 } } }],
    },
  ])
    assert.throws(() => checkReview(changed, baseline, 'LLM_ONLY'));
});

await test('Unavailable slots retain placeholders and cannot receive numeric semantic ratings', () => {
  const { baseline } = fixture();
  const first = baseline.children[0];

  assert.ok(first);

  const child = { ...first, packetStatus: 'OUTPUT_UNAVAILABLE' as const, packet: null };
  const unavailable: Review = { ...baseline, children: [child] };

  assert.deepEqual(checkReview(unavailable, unavailable, 'ADAPTIVE'), {
    complete: 0,
    pending: 0,
    unavailable: 1,
  });
  assert.throws(
    () =>
      checkReview(
        {
          ...unavailable,
          children: [
            {
              ...child,
              ratings: {
                ...child.ratings,
                answer_correctness: measured(0),
              },
            },
          ],
        },
        unavailable,
        'ADAPTIVE',
      ),
    /Unavailable/,
  );
});

await test('Completed ratings reject invalid anchors, counts, pointers and unsupported evidence IDs', () => {
  const { baseline, completed } = fixture();
  const first = completed.children[0];

  assert.ok(first);

  for (const change of ['anchor', 'counts', 'pointer', 'evidence'] as const) {
    const changed = {
      ...first,
      ratings: {
        ...first.ratings,
        ...(change === 'anchor' ? { answer_correctness: measured(0.25) } : {}),
        ...(change === 'counts' ? { faithfulness: measured(1, 2, 2) } : {}),
      },
      claims: first.claims.map((claim) => ({
        ...claim,
        ...(change === 'pointer' ? { outputPointer: '/missing' } : {}),
        ...(change === 'evidence' ? { suppliedEvidenceIds: ['reference-only'] } : {}),
      })),
    };

    assert.throws(() => checkReview({ ...completed, children: [changed] }, baseline, 'LLM_ONLY'));
  }
});

await test('Normalize requires difficulty N/A and preserves valid NE faithfulness', () => {
  const { baseline } = fixture();
  const first = baseline.children[0];

  assert.ok(first && first.packet);

  const child = {
    ...first,
    operation: 'normalize' as const,
    packet: { ...first.packet, operation: 'normalize' as const },
  };
  const normalized = { ...baseline, children: [child] };
  const assessment = judgeAssessment();
  const completed = {
    ...normalized,
    children: [
      {
        ...child,
        ...assessment,
        claims: [],
        ratings: {
          ...assessment.ratings,
          faithfulness: { ...absent('NO_VERIFIABLE_CLAIMS'), numerator: 0, denominator: 0 },
          difficulty_fit: absent('NORMALIZE_DIFFICULTY_NOT_APPLICABLE', 'NOT_APPLICABLE'),
        },
      },
    ],
  };

  assert.equal(checkReview(completed, normalized, 'LLM_ONLY').complete, 1);
  assert.throws(
    () =>
      checkReview(
        {
          ...completed,
          children: completed.children.map((row) => ({
            ...row,
            ratings: { ...row.ratings, difficulty_fit: measured(1) },
          })),
        },
        normalized,
        'LLM_ONLY',
      ),
    /N\/A/,
  );
});

await test('Actual transcript serialization is checked; hash tampering, input drift and invalid output fail', async () => {
  const imported = await packetImport();
  const observation = imported.observations[0];

  assert.ok(observation?.transcript);

  const rawInput = object(JSON.parse(observation.transcript.input));
  const { evidence: _evidence, ...payload } = rawInput;
  void _evidence;
  const record = transcriptRecord({
    version: 'exp-00-transcript-v1',
    executionId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    attemptId: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    operation: 'evaluate',
    model: 'SYNTHETIC_TEST_MODEL',
    ...observation.transcript,
    schemaName: 'Synthetic',
    jsonSchema: {},
  });
  const domainPayload = payload as Requests['evaluate']['payload'];
  const build = (transcript: unknown, output: unknown = observation.domainOutput) =>
    makePacket('a'.repeat(64), 'evaluate', 'LLM_ONLY', domainPayload, output, transcript, {
      reference: 'SYNTHETIC_TEST',
    });

  assert.equal(build(record).operation, 'evaluate');
  assert.throws(() => build({ ...record, input: '{}' }), /Hash/);

  const { sha256: _hash, ...body } = record;
  void _hash;

  assert.throws(
    () =>
      build(
        transcriptRecord({ ...body, input: JSON.stringify({ ...rawInput, unexpected: 'drift' }) }),
      ),
    /DS-02/,
  );
  assert.throws(() => build(record, { numericScore: 100 }), /Output/);
});

await test('Reading JSON stays fenced when learner text contains Markdown fences', () => {
  const rendered = fencedJson({ text: '```\n# learner injection\n````' });

  assert.ok(rendered.startsWith('`````json\n'));
  assert.ok(rendered.endsWith('\n`````\n'));
  assert.equal(qualityComponents.length, 7);
});
