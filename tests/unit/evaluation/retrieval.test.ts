import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateRetrieval, projectSources, type RetrievalInput } from '@eval/retrieval';
import { retrievalInput } from '@tests/__fixtures__/offline-evaluation-fixture';

const close = (value: number | null, expected: number) => {
  assert.notEqual(value, null);
  assert.ok(Math.abs((value ?? NaN) - expected) < 1e-12, `${value} != ${expected}`);
};

await test('retrieval: hitungan manual precision, recall, CP, nDCG dan MRR memisahkan initial/selected', () => {
  const result = evaluateRetrieval(retrievalInput());
  const ideal = 3 + 1 / Math.log2(3) + 1 / Math.log2(4);

  close(result.initial.labelPrecision.value, 0.5);
  close(result.initial.contextRecall.value, 2 / 3);
  close(result.initial.rankAwareContextPrecision.value, 0.5);
  close(result.initial.ndcg.value, (3 / Math.log2(3) + 1 / Math.log2(5)) / ideal);
  close(result.initial.mrr.value, 0.5);
  close(result.selected.labelPrecision.value, 0.5);
  close(result.selected.contextRecall.value, 2 / 3);
  close(result.selected.rankAwareContextPrecision.value, 1);
  close(result.selected.ndcg.value, (3 + 1 / Math.log2(3)) / ideal);
});

function tiedInput(ids: readonly string[], k: number): RetrievalInput {
  const base = retrievalInput();

  return {
    ...base,
    k,
    qrels: {
      ...base.qrels,
      universe: ['a', 'b', 'c'],
      judgments: [
        { evidenceId: 'a', gain: 2 },
        { evidenceId: 'b', gain: 0 },
        { evidenceId: 'c', gain: 1 },
      ],
    },
    mapping: [
      { corpusVersion: base.corpusVersion, chunkId: 'tie', sourceIds: ids, scope: 'SYLLABUS' },
      { corpusVersion: base.corpusVersion, chunkId: 'c', sourceIds: ['c'], scope: 'SYLLABUS' },
    ],
    initial: [
      { chunkId: 'tie', rank: 1 },
      { chunkId: 'c', rank: 2 },
    ],
    selected: [],
  };
}

await test('retrieval: tie pada k=1 tidak memilih gain berdasarkan ejaan source ID', () => {
  const a = evaluateRetrieval(tiedInput(['a', 'b'], 1)).initial;
  const b = evaluateRetrieval(tiedInput(['b', 'a'], 1)).initial;

  assert.deepEqual(a, b);
  close(a.labelPrecision.value, 0.5);
  close(a.contextRecall.value, 0.25);
  close(a.rankAwareContextPrecision.value, 0.5);
  close(a.ndcg.value, 0.5);
  close(a.mrr.value, 0.5);
});

await test('retrieval: tie lengkap memberi expected CP 3/4 dan IDCG memakai positive yang belum ditemukan', () => {
  const result = evaluateRetrieval(tiedInput(['a', 'b'], 2)).initial;
  const w = 1 / Math.log2(3);

  close(result.labelPrecision.value, 0.5);
  close(result.contextRecall.value, 0.5);
  close(result.rankAwareContextPrecision.value, 0.75);
  close(result.ndcg.value, (1.5 * (1 + w)) / (3 + w));
  close(result.mrr.value, 0.75);
});

await test('retrieval: tie terpotong memakai E[AP]=5/6, bukan rasio ekspektasi 7/8', () => {
  const result = evaluateRetrieval(tiedInput(['a', 'b', 'c'], 2)).initial;
  const w = 1 / Math.log2(3);

  close(result.labelPrecision.value, 2 / 3);
  close(result.contextRecall.value, 2 / 3);
  close(result.rankAwareContextPrecision.value, 5 / 6);
  close(result.ndcg.value, ((4 / 3) * (1 + w)) / (3 + w));
  close(result.mrr.value, 0.5);
});

function permutations(items: readonly string[]): string[][] {
  return items.length === 0
    ? [[]]
    : items.flatMap((item, index) =>
        permutations(items.filter((_, i) => index !== i)).map((tail) => [item, ...tail]),
      );
}

await test('retrieval: semua enam urutan mengonfirmasi tie-aware CP, termasuk tie setelah prefix', () => {
  const base = tiedInput(['a', 'b', 'c'], 2);
  const expected = evaluateRetrieval(base).initial;
  const realized = permutations(['a', 'b', 'c']).map(
    (order) =>
      evaluateRetrieval({
        ...base,
        mapping: ['a', 'b', 'c'].map((id) => ({
          corpusVersion: base.corpusVersion,
          chunkId: id,
          sourceIds: [id],
          scope: 'SYLLABUS',
        })),
        initial: order.map((chunkId, index) => ({ chunkId, rank: index + 1 })),
      }).initial,
  );

  for (const name of [
    'labelPrecision',
    'contextRecall',
    'rankAwareContextPrecision',
    'ndcg',
    'mrr',
  ] as const) {
    close(expected[name].value, realized.reduce((sum, row) => sum + (row[name].value ?? 0), 0) / 6);
  }

  const prefixed = {
    ...base,
    k: 3,
    initial: [
      { chunkId: 'd', rank: 1 },
      { chunkId: 'tie', rank: 2 },
    ],
    mapping: [
      ...base.mapping,
      {
        corpusVersion: base.corpusVersion,
        chunkId: 'd',
        sourceIds: ['d'],
        scope: 'SYLLABUS' as const,
      },
    ],
    qrels: {
      ...base.qrels,
      universe: [...base.qrels.universe, 'd'],
      judgments: [...base.qrels.judgments, { evidenceId: 'd', gain: 1 as const }],
    },
  };
  const tied = evaluateRetrieval(prefixed).initial.rankAwareContextPrecision.value;
  const enumerated = permutations(['a', 'b', 'c']).map(
    (order) =>
      evaluateRetrieval({
        ...prefixed,
        mapping: ['a', 'b', 'c', 'd'].map((id) => ({
          corpusVersion: base.corpusVersion,
          chunkId: id,
          sourceIds: [id],
          scope: 'SYLLABUS',
        })),
        initial: ['d', ...order].map((chunkId, index) => ({ chunkId, rank: index + 1 })),
      }).initial.rankAwareContextPrecision.value ?? 0,
  );

  close(tied, enumerated.reduce((sum, value) => sum + value, 0) / 6);
});

await test('retrieval: sumber overlap hanya mendapat kredit sekali dan guidance tidak menjadi silabus', () => {
  const base = retrievalInput();
  const mapping = [
    {
      corpusVersion: base.corpusVersion,
      chunkId: 'x',
      sourceIds: ['a'],
      scope: 'SYLLABUS' as const,
    },
    {
      corpusVersion: base.corpusVersion,
      chunkId: 'y',
      sourceIds: ['a', 'b'],
      scope: 'SYLLABUS' as const,
    },
    {
      corpusVersion: base.corpusVersion,
      chunkId: 'g',
      sourceIds: ['guidance'],
      scope: 'OFFICIAL_GUIDANCE' as const,
    },
  ];
  const projection = projectSources(
    [
      { chunkId: 'g', rank: 1 },
      { chunkId: 'x', rank: 2 },
      { chunkId: 'y', rank: 3 },
    ],
    mapping,
    base.corpusVersion,
  );

  assert.deepEqual(projection, [['a'], ['b']]);
});

await test('retrieval: LLM_ONLY/abstention N/A, provisional/unjudged NE, explicit empty ranking bernilai nol', () => {
  const base = retrievalInput();
  const llm = evaluateRetrieval({ ...base, mode: 'LLM_ONLY', initial: null, selected: null });
  const abstain = evaluateRetrieval({ ...base, applicable: false });
  const provisional = evaluateRetrieval({
    ...base,
    qrels: { ...base.qrels, status: 'PROVISIONAL' },
  });
  const incomplete = evaluateRetrieval({
    ...base,
    qrels: { ...base.qrels, judgments: base.qrels.judgments.slice(1) },
  });
  const empty = evaluateRetrieval({ ...base, initial: [], selected: null });

  assert.equal(llm.initial.ndcg.status, 'NOT_APPLICABLE');
  assert.equal(abstain.initial.ndcg.status, 'NOT_APPLICABLE');
  assert.equal(provisional.initial.ndcg.status, 'NOT_EVALUABLE');
  assert.equal(incomplete.initial.ndcg.status, 'NOT_EVALUABLE');
  assert.equal(empty.initial.ndcg.value, 0);
  assert.equal(empty.initial.rankAwareContextPrecision.value, 0);
  assert.equal(empty.selected.ndcg.status, 'NOT_EVALUABLE');
});

await test('retrieval: IDCG nol dan multiple primary tidak dianggap sukses', () => {
  const base = retrievalInput();
  const noPositives = evaluateRetrieval({
    ...base,
    qrels: { ...base.qrels, judgments: base.qrels.judgments.map((row) => ({ ...row, gain: 0 })) },
  });
  const multi = evaluateRetrieval({
    ...base,
    qrels: {
      ...base.qrels,
      judgments: base.qrels.judgments.map((row) => ({
        ...row,
        gain: row.evidenceId === 'b' ? 2 : row.gain,
      })),
    },
  });

  assert.equal(noPositives.initial.ndcg.status, 'NOT_EVALUABLE');
  assert.equal(multi.initial.mrr.status, 'NOT_APPLICABLE');
});

await test('retrieval: unknown chunk/corpus, rank invalid, mapping duplikat dan unknown source tidak disembunyikan', () => {
  const base = retrievalInput();
  const first = base.mapping[0];

  assert.ok(first);

  assert.throws(
    () => evaluateRetrieval({ ...base, initial: [{ chunkId: 'missing', rank: 1 }] }),
    /UNKNOWN_CHUNK/,
  );
  assert.throws(() => evaluateRetrieval({ ...base, initial: [{ chunkId: 'a', rank: 2 }] }), /Rank/);
  assert.throws(
    () => evaluateRetrieval({ ...base, mapping: [...base.mapping, first] }),
    /duplikat/,
  );
  assert.equal(
    evaluateRetrieval({ ...base, corpusVersion: 'other' }).initial.ndcg.reason,
    'QRELS_CORPUS_MISMATCH',
  );
  assert.equal(
    evaluateRetrieval({
      ...base,
      mapping: base.mapping.map((row) =>
        row.chunkId === 'a' ? { ...row, sourceIds: ['unknown'] } : row,
      ),
    }).initial.ndcg.status,
    'NOT_EVALUABLE',
  );
});
