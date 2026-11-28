import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { evaluateBatch, parseEvaluationBatch, type EvaluationBatch } from '@eval/batch';

const raw: unknown = JSON.parse(
  await readFile('research/evaluation/eval-01-v1/example-input.json', 'utf8'),
);
const input = parseEvaluationBatch(raw);

await test('batch: contoh offline menghitung Q=0,875, parent onboarding null dan missing cost tetap null', () => {
  const report = evaluateBatch(input);
  const generate = report.quality.find(
    (row) => row.caseId === 'fixture-generation' && row.mode === 'SINGLE_STAGE',
  );
  const onboarding = report.quality.find(
    (row) => row.caseId === 'fixture-onboarding' && row.mode === 'ADAPTIVE',
  );

  assert.equal(report.retrieval.length, 9);
  assert.equal(report.quality.length, 6);
  assert.equal(generate?.composite.value, 0.875);
  assert.equal(onboarding?.composite.status, 'NOT_APPLICABLE');
  assert.equal(report.pairedQuality.fullFamilyCoverageComplete, false);
  assert.equal(report.hardRetrieval.endpoint, 'SELECTED_SOURCE_NDCG_AT_K');
  assert.equal(report.hardRetrieval.pairedRag?.included.length, 2);
  assert.equal(report.operational.adaptiveVsSingleStage.p95LatencyRatio.value, 2);
  assert.equal(
    report.operational.adaptiveVsSingleStage.meanOnlineCostRatio.status,
    'NOT_EVALUABLE',
  );
});

await test('batch: schema strict menolak fields/model score/raw similarity yang tidak menjadi kontrak evaluator', () => {
  const row = structuredClone(input);
  const added: unknown = { ...row, providerFallback: true };

  assert.throws(() => evaluateBatch(added), /tidak valid/);
  assert.throws(() => evaluateBatch({ ...input, kSource: 0 }), /tidak valid/);
  assert.throws(() => evaluateBatch({ ...input, accountingInput: { totalCost: 0 } }), /accounting/);
});

await test('batch: duplicate/missing schedule bindings, child omission dan per-mode applicability drift ditolak', () => {
  const firstCase = input.cases[0];
  const firstRetrieval = input.retrieval[0];
  const firstQuality = input.quality[0];

  assert.ok(firstCase && firstRetrieval && firstQuality);

  const variants: EvaluationBatch[] = [
    { ...input, cases: [...input.cases, firstCase] },
    { ...input, retrieval: [...input.retrieval, firstRetrieval] },
    { ...input, retrieval: [{ ...firstRetrieval, caseId: 'unknown' }] },
    {
      ...input,
      retrieval: [{ ...firstRetrieval, input: { ...firstRetrieval.input, applicable: false } }],
    },
    {
      ...input,
      quality: [
        { ...firstQuality, input: { ...firstQuality.input, requiredOperations: ['normalize'] } },
      ],
    },
  ];

  for (const variant of variants) {
    assert.throws(() => evaluateBatch(variant));
  }
});

await test('batch: missing retrieval child tidak dirata-ratakan sebagai parent hard-retrieval sukses', () => {
  const withoutChild = {
    ...input,
    retrieval: input.retrieval.filter(
      (row) =>
        !(
          row.caseId === 'fixture-onboarding' &&
          row.input.mode === 'ADAPTIVE' &&
          row.operation === 'recommend'
        ),
    ),
  };
  const report = evaluateBatch(withoutChild);

  assert.deepEqual(report.hardRetrieval.pairedRag?.excluded, ['fixture-onboarding']);
  assert.equal(report.hardRetrieval.pairedRag?.allEligiblePairsComplete, false);
});
