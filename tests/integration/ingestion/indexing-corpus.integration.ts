import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import test from 'node:test';
import { canonical, hash } from '@/modules/knowledge/application/validation';
import { createIndexJob } from '@/modules/knowledge/interface/secondary/corpus/index-job';
import { currentIngestionPlan } from '@/modules/knowledge/interface/secondary/corpus/index-plan';
import { loadRubricBundle } from '@/modules/knowledge/interface/secondary/corpus/rubric-loader';

await test('latest evaluation corpus uses its explicit preparation pointer and preserves all syllabus sources plus two guidance records', async () => {
  const bundlePath = resolve('research/rubrics/uc-02-v3/bundle.json');
  const digest = hash(await readFile(bundlePath));
  const bundle = await loadRubricBundle(bundlePath, undefined, digest);

  const plan = await currentIngestionPlan(
    resolve('.'),
    'uc02_refresh_test',
    1,
    null,
    bundle,
    digest,
    'rubric-current.json',
  );

  assert.equal(plan.points.length, 394);
  assert.equal(plan.index.corpusVersion, 'uc-02-rubric-v3');
  assert.equal(plan.points.filter((point) => point.payload.rubric).length, 2);
  assert.equal(
    new Set(plan.provenance.flatMap((row) => row.sources.map((source) => source.source_id))).size,
    2988,
  );
  assert.ok(
    plan.provenance.some((row) => row.sources.some((source) => source.content_type === 'KANJI')),
  );

  await assert.rejects(
    currentIngestionPlan(resolve('.'), 'wrong_pointer_test', 1, null, bundle, digest),
    { code: 'INTEGRITY_ERROR' },
  );
  await assert.rejects(
    currentIngestionPlan(
      resolve('.'),
      'wrong_bundle_test',
      1,
      null,
      bundle,
      hash('other'),
      'rubric-current.json',
    ),
    { code: 'INTEGRITY_ERROR' },
  );
});

await test('DATA-03 full approved corpus maps deterministically to strict payload and source/overlap sidecars without provider calls', async () => {
  const root = await mkdtemp(resolve(tmpdir(), 'kotoba-data03-corpus-'));

  try {
    const plan = await currentIngestionPlan(resolve('.'), 'data03_corpus_test');
    const sample = await currentIngestionPlan(resolve('.'), 'data03_smoke_test', 1, 3);
    const second = await currentIngestionPlan(resolve('.'), 'data03_corpus_test');

    assert.deepEqual(plan, second);
    assert.equal(plan.points.length, 392);
    assert.equal(new Set(plan.points.map((point) => point.id)).size, 392);
    assert.equal(
      new Set(plan.provenance.flatMap((row) => row.sources.map((source) => source.source_id))).size,
      2986,
    );
    assert.equal(plan.provenance.flatMap((row) => row.chunk.overlapUnitIds).length, 143);
    assert.equal(plan.index.embeddingModelRevision, null);
    assert.equal(plan.index.tokenizerRevision, null);
    assert.equal(plan.index.processingRevision, null);
    assert.equal(sample.points.length, 3);
    assert.deepEqual(
      new Set(sample.points.map((point) => point.payload.jlpt_level)),
      new Set(['JLPT_N5', 'JLPT_N4']),
    );
    assert.deepEqual(
      new Set(sample.points.map((point) => point.payload.locale)),
      new Set(['EN', 'ID']),
    );

    for (const point of plan.points) {
      assert.equal(point.payload.content_checksum, hash(point.payload.text));
      assert.equal(point.payload.embedding_config_id, plan.index.embeddingConfigId);
      assert.ok(!('sourceIds' in point.payload));
      assert.equal(point.payload.published, true);
    }

    const directory = resolve(root, 'job');
    await createIndexJob(directory, plan);

    assert.equal(await readFile(resolve(directory, 'plan.json'), 'utf8'), canonical(plan) + '\n');
    await assert.rejects(createIndexJob(directory, plan));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
