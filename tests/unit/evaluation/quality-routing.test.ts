import assert from 'node:assert/strict';
import { test } from 'node:test';
import { absent, completeRatio, distribution, measured, quantile, ratio } from '@eval/metric';
import {
  composite,
  evaluateQualityChild,
  evaluateQualityParent,
  faithfulness,
  pairedCaseMetric,
  type QualityObservation,
} from '@eval/quality';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { qualityChild, ratings } from '@tests/__fixtures__/offline-evaluation-fixture';

await test('quality: Q berbobot empat komponen tetap; metrik sekunder tidak mengubah Q', () => {
  const components = {
    ...ratings(),
    answer_correctness: measured(0.5),
    profile_alignment: measured(0),
  };
  const result = composite(components);

  assert.equal(result.value, 0.875);
  assert.equal(
    composite({ ...components, difficulty_fit: absent('missing') }).status,
    'NOT_EVALUABLE',
  );
  assert.equal(
    composite({ ...components, difficulty_fit: absent('not applicable', 'NOT_APPLICABLE') }).status,
    'NOT_APPLICABLE',
  );
  assert.throws(() => composite({ ...components, answer_correctness: measured(80) }));
});

await test('quality: faithfulness adalah supported/assessable; kosong tidak diberi 1', () => {
  assert.equal(faithfulness(2, 4, true).value, 0.5);
  assert.equal(faithfulness(0, 0, true).reason, 'NO_VERIFIABLE_CLAIMS');
  assert.equal(faithfulness(0, 2, false).status, 'NOT_EVALUABLE');
  assert.throws(() => faithfulness(3, 2, true));
});

await test('quality: applicability empat operasi × tiga mode menjaga normalize N/A dan baseline supplied context', async (t) => {
  for (const mode of ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const) {
    for (const operation of ['generate', 'evaluate', 'normalize', 'recommend'] as const) {
      await t.test(`${operation}/${mode}`, () => {
        const result = evaluateQualityChild(
          qualityChild({
            mode,
            operation,
            evidenceBasis:
              mode === 'LLM_ONLY' ? 'SUPPLIED_CONTEXT' : 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
          }),
        );

        assert.equal(result.composite.status, operation === 'normalize' ? 'NOT_APPLICABLE' : 'OK');
        assert.equal(result.components.faithfulness.value, 1);
      });
    }
  }

  assert.throws(() => evaluateQualityChild(qualityChild({ mode: 'LLM_ONLY' })), /LLM_ONLY/);
});

await test('quality: expected rejection N/A dan failure/missing NE tidak menjadi semantic zero', () => {
  const reject = evaluateQualityChild(qualityChild({ outcome: 'EXPECTED_REJECTION' }));
  const timeout = evaluateQualityChild(qualityChild({ outcome: 'TIMEOUT' }));
  const emptyClaims = evaluateQualityChild(
    qualityChild({ ratings: { ...ratings(), faithfulness: faithfulness(0, 0, true) } }),
  );

  assert.equal(reject.composite.status, 'NOT_APPLICABLE');
  assert.equal(timeout.composite.status, 'NOT_EVALUABLE');
  assert.equal(timeout.composite.value, null);
  assert.equal(emptyClaims.composite.value, null);
});

await test('quality: onboarding mean anak setara untuk komponen tersedia, Q null tanpa reweight', () => {
  const normalize = qualityChild({ operation: 'normalize', ratings: ratings(0.5) });
  const recommend = qualityChild({ operation: 'recommend' });
  const input = {
    mode: 'SINGLE_STAGE' as const,
    eligible: true,
    requiredOperations: ['normalize', 'recommend'] as const,
    children: [normalize, recommend],
  };
  const result = evaluateQualityParent(input);
  const incomplete = evaluateQualityParent({ ...input, children: [recommend] });

  assert.equal(result.components.answer_correctness.value, 0.75);
  assert.equal(result.components.difficulty_fit.status, 'NOT_APPLICABLE');
  assert.equal(result.composite.value, null);
  assert.equal(incomplete.components.answer_correctness.status, 'NOT_EVALUABLE');
  assert.throws(
    () => evaluateQualityParent({ ...input, children: [recommend, recommend] }),
    /duplikat/,
  );
  assert.throws(
    () => evaluateQualityParent({ ...input, children: [{ ...normalize, mode: 'ADAPTIVE' }] }),
    /tidak cocok/,
  );
});

await test('paired: lima repetition menjadi satu mean kasus; missing per pasangan tidak dihapus dari family', () => {
  const cases = [
    { caseId: 'a', eligible: true },
    { caseId: 'b', eligible: true },
    { caseId: 'negative', eligible: false },
  ];
  const rows: QualityObservation[] = [];

  for (const item of cases.slice(0, 2)) {
    for (const mode of ['ADAPTIVE', 'SINGLE_STAGE', 'LLM_ONLY'] as const) {
      for (let repetition = 1; repetition <= 5; repetition++) {
        rows.push({
          caseId: item.caseId,
          mode,
          repetition,
          composite:
            mode === 'LLM_ONLY' && item.caseId === 'b' && repetition === 5
              ? absent('timeout')
              : measured(mode === 'ADAPTIVE' ? 0.8 : mode === 'SINGLE_STAGE' ? 0.5 : 0.4),
        });
      }
    }
  }

  const result = pairedCaseMetric(cases, rows);
  const rag = result.pairs[0];
  const baseline = result.pairs[1];

  assert.equal(result.inferentialUnit, 'CASE');
  assert.equal(rag?.included.length, 2);
  assert.ok(Math.abs((rag?.conditionalMeanDelta.value ?? 0) - 0.3) < 1e-12);
  assert.deepEqual(baseline?.excluded, ['b']);
  assert.equal(result.hypothesisFamilySize, 3);
  assert.equal(result.fullFamilyCoverageComplete, false);

  const first = rows[0];

  assert.ok(first);
  assert.throws(() => pairedCaseMetric(cases, [...rows, first]), /duplikat/);
});

await test('routing: missing decision adalah FN kelas benar; macro-F1 berbeda dari F1 DEEP', () => {
  const rows: RouteObservation[] = [
    {
      unitId: 'a',
      expected: 'FAST',
      initial: 'FAST',
      finalPath: 'FAST',
      escalatedForInsufficientEvidence: false,
      finalEvidenceAdequate: true,
      domainValid: true,
    },
    {
      unitId: 'b',
      expected: 'FAST',
      initial: null,
      finalPath: null,
      escalatedForInsufficientEvidence: false,
      finalEvidenceAdequate: null,
      domainValid: false,
    },
    {
      unitId: 'c',
      expected: 'DEEP',
      initial: 'FAST',
      finalPath: 'FAST',
      escalatedForInsufficientEvidence: false,
      finalEvidenceAdequate: true,
      domainValid: true,
    },
    {
      unitId: 'd',
      expected: 'DEEP',
      initial: 'DEEP',
      finalPath: 'DEEP',
      escalatedForInsufficientEvidence: true,
      finalEvidenceAdequate: true,
      domainValid: true,
    },
    {
      unitId: 'negative',
      expected: 'NONE',
      initial: null,
      finalPath: null,
      escalatedForInsufficientEvidence: false,
      finalEvidenceAdequate: null,
      domainValid: false,
    },
  ];
  const result = evaluateRouting('ADAPTIVE', rows);

  assert.equal(result.scheduled, 4);
  assert.equal(result.excludedNone, 1);
  assert.equal(result.missingInitialDecisions, 1);
  assert.equal(result.classes?.FAST.fn, 1);
  assert.equal(result.classes?.DEEP.fn, 1);
  assert.equal(result.accuracy.value, 0.5);
  assert.equal(result.classes?.FAST.f1.value, 0.5);
  assert.equal(result.deepF1.value, 2 / 3);
  assert.equal(result.macroF1.value, (0.5 + 2 / 3) / 2);
  assert.equal(result.deepActivation.value, 0.25);
  assert.equal(result.escalationSuccess.value, 1);
  assert.equal(evaluateRouting('LLM_ONLY', rows).macroF1.status, 'NOT_APPLICABLE');
});

await test('routing: escalation memerlukan evidence memadai DAN domain valid, termasuk semua kegagalan', () => {
  const row: RouteObservation = {
    unitId: 'a',
    expected: 'DEEP',
    initial: 'DEEP',
    finalPath: 'DEEP',
    escalatedForInsufficientEvidence: true,
    finalEvidenceAdequate: true,
    domainValid: true,
  };
  const result = evaluateRouting('ADAPTIVE', [
    row,
    { ...row, unitId: 'b', domainValid: false },
    { ...row, unitId: 'c', finalEvidenceAdequate: false },
  ]);

  assert.equal(result.escalationSuccess.numerator, 1);
  assert.equal(result.escalationSuccess.denominator, 3);
  assert.equal(result.macroF1.status, 'NOT_EVALUABLE');
  assert.equal(
    evaluateRouting('ADAPTIVE', [{ ...row, escalatedForInsufficientEvidence: null }])
      .escalationSuccess.status,
    'NOT_EVALUABLE',
  );
});

await test('operational helpers: type-7 p95, missing coverage dan denominator nol tetap eksplisit', () => {
  const stats = distribution([100, 200, 400]);
  const incomplete = distribution([100, null, 400]);

  assert.equal(stats.mean.value, 700 / 3);
  assert.equal(stats.p50.value, 200);
  assert.equal(stats.p95.value, 380);
  assert.equal(incomplete.observed, 2);
  assert.equal(incomplete.missing, 1);
  assert.equal(completeRatio(incomplete, stats, 'mean').status, 'NOT_EVALUABLE');
  assert.equal(ratio(1, 0).value, null);
  assert.throws(() => quantile([], 0.95));
  assert.throws(() => distribution([NaN]));
});
