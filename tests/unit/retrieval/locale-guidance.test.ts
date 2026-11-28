import assert from 'node:assert/strict';
import { test } from 'node:test';
import { requestFor } from '@tests/__fixtures__/generation-fixture';
import {
  context,
  dense,
  hit,
  scope,
  settings,
  transport,
} from '@tests/__fixtures__/retrieval-fixture';
import { rubricEvidence, rubricFixture } from '@tests/__fixtures__/rubric-fixture';
import { object } from '@/modules/knowledge/application/validation';
import { createQdrantRetriever } from '@/modules/rag/interface/secondary/qdrant/retriever';

function fixture(profile: 'DENSE' | 'HYBRID') {
  const config = settings(profile, { RETRIEVAL_CANDIDATE_LIMIT: '3', RETRIEVAL_LIMIT: '2' });
  const request = requestFor('evaluate');
  const bundle = rubricFixture(request);
  const guide = rubricEvidence(bundle, 'en');
  const guideHit = hit(config.index, 1, 0.1, {
    chunk_id: guide.chunkId,
    source_id: guide.sourceId,
    parent_id: `kotobahub:rubric_guidance:${guide.rubric.guidanceId}@${guide.rubric.guidanceRevision}`,
    text: guide.text,
    content_checksum: guide.rubric.guidanceContentSha256,
    content_type: 'RUBRIC',
    rubric: guide.rubric,
    locale: 'EN',
    jlpt_level: null,
    skill_codes: [],
    track_slug: null,
    unit_slug: null,
    lesson_slug: null,
  });
  const syllabus = [
    hit(config.index, 2, 0.9, { locale: 'EN' }),
    hit(config.index, 3, 0.8, { locale: 'EN' }),
  ];
  const filter = {
    ...scope,
    language: 'EN',
    contentType: 'EVALUATION_CONTEXT',
    policyRef: bundle.policyRef,
  } as const;

  return { config, guideHit, syllabus, filter };
}

for (const profile of ['DENSE', 'HYBRID'] as const) {
  await test(`UC-02: ${profile} reserves global guide despite lower rank within one bounded search batch`, async (t) => {
    const { config, guideHit, syllabus, filter } = fixture(profile);
    const requests: unknown[] = [];
    const retriever = createQdrantRetriever(
      config,
      { url: 'http://127.0.0.1:6333', timeoutMs: 5000 },
      {
        fetch: transport(
          config.index,
          (_body, path) => {
            assert.ok(path.endsWith('/points/query/batch'));
            const pair = [{ points: [guideHit] }, { points: syllabus }];

            return Response.json({ result: profile === 'DENSE' ? pair : [...pair, ...pair] });
          },
          requests,
        ),
      },
    );
    t.after(() => retriever.close());

    const result = await retriever.retrieve(
      { dense: dense(), sparse: { indices: [42], values: [1] } },
      filter,
      2,
      context(),
    );

    assert.equal(requests.length, 1);

    const searches = object(requests[0]).searches;

    assert.ok(Array.isArray(searches));
    assert.equal(searches.length, profile === 'DENSE' ? 2 : 4);
    assert.deepEqual(
      searches.map((row: unknown) => object(row).limit),
      profile === 'DENSE' ? [1, 2] : [1, 2, 1, 2],
    );
    assert.ok(JSON.stringify(object(searches[0]).filter).includes('rubric.policyContentSha256'));
    assert.ok(JSON.stringify(object(searches[1]).filter).includes('grammar-ni'));
    assert.equal(
      JSON.stringify(object(searches[1]).filter).includes('rubric.policyContentSha256'),
      false,
    );
    assert.deepEqual(new Set(result.candidates.map((row) => row.pointId)), new Set(['1', '2']));
    assert.deepEqual(
      result.candidates.map((row) => row.rank),
      [1, 2],
    );
    assert.equal(result.dense.length, 3);
    assert.equal(result.sparse?.length ?? 0, profile === 'DENSE' ? 0 : 3);
    assert.equal(result.candidates.find((row) => row.rubric)?.skillCodes.length, 0);
  });
}

await test('UC-02: evaluation rejects colliding point identities across guide and syllabus branches', async (t) => {
  const { config, guideHit, syllabus, filter } = fixture('DENSE');
  const retriever = createQdrantRetriever(
    config,
    { url: 'http://127.0.0.1:6333', timeoutMs: 5000 },
    {
      fetch: transport(config.index, () =>
        Response.json({
          result: [{ points: [guideHit] }, { points: [{ ...syllabus[0], id: guideHit.id }] }],
        }),
      ),
    },
  );
  t.after(() => retriever.close());

  await assert.rejects(retriever.retrieve({ dense: dense() }, filter, 2, context()), {
    code: 'INVALID_RESPONSE',
  });
});

await test('UC-02: evaluation limit below two fails before Qdrant network calls', async (t) => {
  const { config, filter } = fixture('DENSE');
  let calls = 0;
  const retriever = createQdrantRetriever(
    config,
    { url: 'http://127.0.0.1:6333', timeoutMs: 5000 },
    {
      fetch: () => {
        calls++;
        throw new Error('Network must not be called');
      },
    },
  );
  t.after(() => retriever.close());

  await assert.rejects(retriever.retrieve({ dense: dense() }, filter, 1, context()), {
    code: 'INVALID_INPUT',
  });

  assert.equal(calls, 0);
});
