import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  f4Candidates,
  f4GridHash,
  parseF4DesignReview,
  replayF4Candidates,
  type F4ReplayRow,
} from '@exp/f4-calibration';
import type { CandidateRouterFeatures } from '@/modules/rag/application/pipelines/router';

const features: CandidateRouterFeatures = {
  version: 'exp01-f4-features-v2',
  uniqueCandidateCount: 3,
  selectedChunkCount: 3,
  targetSkillCount: 1,
  coveredSkillCount: 1,
  skillCoverage: 1,
  scoreType: 'cosine',
  topScore: 0.8,
  topGap: 0.1,
  minTargetSelectedSupport: 1,
  weakestTargetBestSelectedCosine: 0.8,
};

await test('F4 replay retains missing/NONE, confusion matrix and cannot fabricate counterfactual costs or escalation success', () => {
  const rows: F4ReplayRow[] = [
    { unitId: 'fast', expected: 'FAST', features },
    {
      unitId: 'deep',
      expected: 'DEEP',
      features: { ...features, weakestTargetBestSelectedCosine: 0.3 },
    },
    { unitId: 'missing', expected: 'DEEP', features: null },
    { unitId: 'none', expected: 'NONE', features: null },
  ];

  const report = replayF4Candidates(rows);
  const candidate = report.candidates.find((row) => row.id === 'v2-support-1-cosine-0.4');

  assert.equal(report.candidates.length, 7);
  assert.ok(candidate);
  assert.deepEqual(candidate.confusionMatrix, {
    FAST: { FAST: 1, DEEP: 0, MISSING: 0 },
    DEEP: { FAST: 0, DEEP: 1, MISSING: 1 },
  });
  assert.equal(candidate.summary.scheduled, 3);
  assert.equal(candidate.summary.excludedNone, 1);
  assert.equal(candidate.summary.missingInitialDecisions, 1);
  assert.equal(candidate.summary.macroF1.value, (1 + 2 / 3) / 2);
  assert.equal(candidate.summary.escalationSuccess.value, null);
  assert.equal(report.proposedCandidateId, 'v2-support-1-cosine-0.4');
  assert.equal(report.counterfactualOutcomeLatencyUsageCost, null);
  assert.equal(report.status, 'UNCALIBRATED_REQUIRES_ACTUAL_BRANCH_VALIDATION');
});

await test('F4 selection is deterministic and prefers legacy baseline on identical macro-F1, with no branch quotas', () => {
  const rows: F4ReplayRow[] = [
    { unitId: 'f', expected: 'FAST', features },
    { unitId: 'd', expected: 'DEEP', features: null },
  ];

  const a = replayF4Candidates(rows);
  const b = replayF4Candidates([...rows].reverse());

  assert.equal(a.proposedCandidateId, 'baseline-v1');
  assert.equal(b.proposedCandidateId, a.proposedCandidateId);
  assert.equal(f4Candidates().length, 7);
  assert.match(f4GridHash(), /^[a-f0-9]{64}$/);

  const duplicate = rows[0];

  assert.ok(duplicate);
  assert.throws(() => replayF4Candidates([duplicate, duplicate]));
});

await test('F4 no decisions / no two-class support never invents a selected policy', () => {
  const empty = replayF4Candidates([{ unitId: 'none', expected: 'NONE', features: null }]);

  assert.equal(empty.proposedCandidateId, null);
  assert.equal(empty.selectedPolicy, null);
});

await test('F4 researcher acceptance must match exact protocol, plan and grid before calibration', () => {
  const binding = { protocolSha256: 'a'.repeat(64), planSha256: 'b'.repeat(64) };
  const review = {
    version: 'exp01-f4-design-review-v1',
    ...binding,
    gridSha256: f4GridHash(),
    reviewedBy: 'synthetic-test-reviewer',
    reviewedAt: '2026-12-09T00:00:00.000Z',
    decision: 'APPROVED_FOR_PILOT_CALIBRATION',
  };

  assert.doesNotThrow(() => parseF4DesignReview(review, binding));

  for (const raw of [
    null,
    {},
    { ...review, protocolSha256: 'c'.repeat(64) },
    { ...review, planSha256: 'c'.repeat(64) },
    { ...review, gridSha256: 'c'.repeat(64) },
    { ...review, decision: 'PENDING' },
    { ...review, reviewedAt: 'bad' },
    { ...review, reviewedBy: ' ' },
    { ...review, paidCallsAuthorized: true },
  ]) {
    assert.throws(() => parseF4DesignReview(raw, binding));
  }
});
