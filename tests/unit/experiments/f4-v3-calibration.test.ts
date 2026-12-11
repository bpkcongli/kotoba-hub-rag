import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  f4V3Binding,
  f4V3Candidates,
  f4V3GridHash,
  parseF4V3DesignReview,
  replayF4V3Candidates,
  type F4V3ReplayRow,
} from '@exp/f4-v3-calibration';
import type { ReasoningRouterFeatures } from '@/modules/rag/application/pipelines/router';

const features: ReasoningRouterFeatures = {
  version: 'exp01-f4-features-v3',
  operation: 'recommend',
  uniqueCandidateCount: 3,
  selectedChunkCount: 3,
  targetSkillCount: 2,
  coveredSkillCount: 2,
  skillCoverage: 1,
  scoreType: 'cosine',
  topScore: 0.8,
  topGap: 0.1,
  minTargetSelectedSupport: 1,
  weakestTargetBestSelectedCosine: 0.8,
  multiSkillSynthesis: false,
  conflictingLearnerSignals: false,
  ambiguousNote: false,
  compositionalAnswer: false,
};

// Synthetic reviewer fixtures are created only inside tests, never saved as actual acceptance.
const reviewFixture = () => ({
  version: 'exp01-f4-design-review-v2',
  ...f4V3Binding(),
  reviewedBy: 'synthetic-test-reviewer',
  reviewedAt: '2026-12-09T00:00:00.000Z',
  decision: 'APPROVED_FOR_OFFLINE_PILOT_REPLAY',
});

await test('F4 v3 exact proposed grid has two baselines and six provisional input/evidence policies', () => {
  const candidates = f4V3Candidates();
  const candidatePolicy: unknown = JSON.parse(
    readFileSync('research/experiments/exp-01-f4-v2/candidate-policy.json', 'utf8'),
  );

  assert.equal(candidates.length, 8);
  assert.equal(new Set(candidates.map((row) => row.id)).size, 8);
  assert.match(f4V3GridHash(), /^[a-f0-9]{64}$/);
  assert.deepEqual(
    candidatePolicy,
    candidates.find((row) => row.id === 'v3-support-1-signals-1')?.policy,
  );
});

await test('F4 v3 replay requires current source/protocol/grid approval before any rows are evaluated', () => {
  const review = reviewFixture();
  const rows: F4V3ReplayRow[] = [{ unitId: 'none', expected: 'NONE', features: null }];

  assert.doesNotThrow(() => parseF4V3DesignReview(review, f4V3Binding()));
  assert.doesNotThrow(() => replayF4V3Candidates(rows, review));

  for (const raw of [
    null,
    {},
    { ...review, protocolSha256: 'a'.repeat(64) },
    { ...review, gridSha256: 'b'.repeat(64) },
    { ...review, sourceSha256: 'c'.repeat(64) },
    { ...review, reviewedBy: '  ' },
    { ...review, reviewedAt: '2026-02-30T00:00:00.000Z' },
    { ...review, reviewedAt: '2099-01-01T00:00:00.000Z' },
    { ...review, reviewedAt: 'bad' },
    { ...review, decision: 'PENDING' },
    { ...review, paidCallsAuthorized: true },
  ]) {
    assert.throws(() => replayF4V3Candidates(rows, raw));
  }
});

await test('F4 v3 source amendment invalidates the previous design binding and replays the new operation flags with a current synthetic review', () => {
  const previous: unknown = JSON.parse(
    readFileSync(
      'docs/research/evidence/exp-01-f4-v3-multilesson-20261212/before/researcher-review.json',
      'utf8',
    ),
  );

  assert.throws(() => parseF4V3DesignReview(previous, f4V3Binding()));

  const result = replayF4V3Candidates(
    [
      { unitId: 'ordinary', expected: 'FAST', features },
      {
        unitId: 'normalize',
        expected: 'DEEP',
        features: { ...features, operation: 'normalize', multiSkillSynthesis: true },
      },
      {
        unitId: 'evaluate',
        expected: 'DEEP',
        features: {
          ...features,
          operation: 'evaluate',
          targetSkillCount: 1,
          coveredSkillCount: 1,
          multiSkillSynthesis: true,
        },
      },
    ],
    reviewFixture(),
  );
  const candidate = result.candidates.find((row) => row.id === 'v3-support-1-signals-1');

  assert.ok(candidate);
  assert.deepEqual(candidate.confusionMatrix, {
    FAST: { FAST: 1, DEEP: 0, MISSING: 0 },
    DEEP: { FAST: 0, DEEP: 2, MISSING: 0 },
  });
});

await test('F4 v3 retains missing and NONE while exposing DEEP recall and FAST false escalation denominators', () => {
  const rows: F4V3ReplayRow[] = [
    { unitId: 'fast', expected: 'FAST', features },
    { unitId: 'fast-missing', expected: 'FAST', features: null },
    {
      unitId: 'deep',
      expected: 'DEEP',
      features: { ...features, conflictingLearnerSignals: true },
    },
    { unitId: 'deep-missing', expected: 'DEEP', features: null },
    { unitId: 'none', expected: 'NONE', features: null },
  ];

  const result = replayF4V3Candidates(rows, reviewFixture());
  const candidate = result.candidates.find((row) => row.id === 'v3-support-1-signals-1');

  assert.ok(candidate);
  assert.deepEqual(candidate.confusionMatrix, {
    FAST: { FAST: 1, DEEP: 0, MISSING: 1 },
    DEEP: { FAST: 0, DEEP: 1, MISSING: 1 },
  });
  assert.equal(candidate.summary.scheduled, 4);
  assert.equal(candidate.summary.excludedNone, 1);
  assert.equal(candidate.summary.missingInitialDecisions, 2);
  assert.equal(candidate.deepRecall.value, 1 / 2);
  assert.equal(candidate.deepRecall.denominator, 2);
  assert.equal(candidate.fastFalseEscalation.value, 0);
  assert.equal(candidate.fastFalseEscalation.denominator, 2);
  assert.equal(candidate.summary.macroF1.value, 2 / 3);
  assert.equal(candidate.summary.escalationSuccess.value, null);
  assert.equal(result.counterfactualOutcomeLatencyUsageCost, null);
  assert.equal(result.paidCallsAuthorized, false);
  assert.equal(result.status, 'UNCALIBRATED_REQUIRES_ACTUAL_BRANCH_VALIDATION');
});

await test('F4 v3 equal macro-F1 prefers lower false escalation before complexity and does not impose DEEP quotas', () => {
  const signal = { ...features, multiSkillSynthesis: true };
  const rows: F4V3ReplayRow[] = [
    { unitId: 'f0', expected: 'FAST', features },
    { unitId: 'f1', expected: 'FAST', features: signal },
    { unitId: 'd1', expected: 'DEEP', features: signal },
    { unitId: 'd2', expected: 'DEEP', features: { ...signal, conflictingLearnerSignals: true } },
  ];

  const result = replayF4V3Candidates(rows, reviewFixture());
  const signal1 = result.candidates.find((row) => row.id === 'v3-support-1-signals-1');
  const signal2 = result.candidates.find((row) => row.id === 'v3-support-1-signals-2');
  const reversed = replayF4V3Candidates([...rows].reverse(), reviewFixture());

  assert.equal(signal1?.summary.macroF1.value, signal2?.summary.macroF1.value);
  assert.equal(signal1?.fastFalseEscalation.value, 1 / 2);
  assert.equal(signal2?.fastFalseEscalation.value, 0);
  assert.equal(result.proposedCandidateId, 'v3-support-1-signals-2');
  assert.equal(reversed.proposedCandidateId, result.proposedCandidateId);

  const baseline = replayF4V3Candidates(
    [
      { unitId: 'f', expected: 'FAST', features },
      { unitId: 'd', expected: 'DEEP', features: null },
    ],
    reviewFixture(),
  );

  assert.equal(baseline.proposedCandidateId, 'baseline-v1');
});

await test('F4 v3 refuses historical/fabricated feature shapes and never fabricates scores for absent classes', () => {
  const review = reviewFixture();
  const row = { unitId: 'f', expected: 'FAST', features };

  for (const rows of [
    [{ ...row, features: { ...features, version: 'exp01-f4-features-v2' } }],
    [{ ...row, features: { ...features, expected_route: 'DEEP' } }],
    [{ ...row, expected: 'INVALID' }],
    [{ ...row, unitId: ' ' }],
    [row, row],
  ]) {
    assert.throws(() => replayF4V3Candidates(rows, review));
  }

  const result = replayF4V3Candidates(
    [{ unitId: 'none', expected: 'NONE', features: null }],
    review,
  );

  assert.equal(result.proposedCandidateId, null);
  assert.equal(result.selectedPolicy, null);
  assert.equal(result.candidates[0]?.deepRecall.value, null);
  assert.equal(result.candidates[0]?.fastFalseEscalation.value, null);
});
