import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Ajv } from 'ajv';
import { qualityComponents } from '@eval/quality';
import { hash, readJson } from '@eval02/package';
import { makeCodexRequest, validateCodexResponse } from '@eval02/judge';
import assessmentSchema from '@eval02/judge-response.schema.json' with { type: 'json' };
import { packetSchema, strictObject } from '@eval02/packets';
import type { Mode } from '@eval/metric';
import type { Review } from './prepare.ts';
import { object, array, text } from './sources.ts';

const reviewSchema = strictObject({
  reviewId: { type: 'string', pattern: '^[a-f0-9]{64}$' },
  children: {
    type: 'array',
    minItems: 1,
    maxItems: 2,
    items: strictObject({
      operation: { enum: ['generate', 'evaluate', 'normalize', 'recommend'] },
      packetStatus: { enum: ['READY_FOR_RATING', 'OUTPUT_UNAVAILABLE'] },
      packet: { anyOf: [packetSchema, { type: 'null' }] },
      ratings: assessmentSchema.properties.ratings,
      claims: assessmentSchema.properties.claims,
      rationale: strictObject(
        Object.fromEntries(qualityComponents.map((name) => [name, { type: 'string' }])),
      ),
      notes: { type: 'string' },
    }),
  },
});
const parseReview = new Ajv({ strict: true, allErrors: true }).compile<Review>(reviewSchema);

export function checkReview(raw: unknown, baseline: unknown, mode: Mode) {
  assert.ok(parseReview(raw), 'Lembar review tidak sesuai schema strict');
  assert.ok(parseReview(baseline), 'Template tidak sesuai schema strict');
  assert.equal(raw.reviewId, baseline.reviewId, 'Review ID berubah');
  assert.deepEqual(
    raw.children.map((child) => [child.operation, child.packetStatus, child.packet]),
    baseline.children.map((child) => [child.operation, child.packetStatus, child.packet]),
    'Isi/urutan packet berubah',
  );

  let complete = 0;
  let pending = 0;
  let unavailable = 0;

  for (const [i, child] of raw.children.entries()) {
    const original: Review['children'][number] | undefined = baseline.children[i];

    assert.ok(original);

    if (!child.packet) {
      assert.deepEqual(
        { ...child, notes: '' },
        { ...original, notes: '' },
        'Unavailable mendapat rating semantik',
      );

      unavailable++;
      continue;
    }

    const unfinished = qualityComponents.some(
      (name) =>
        child.ratings[name].reason === 'RATING_NOT_COLLECTED' || !child.rationale[name].trim(),
    );

    if (unfinished) {
      pending++;
      continue;
    }

    const binding = '0'.repeat(64);
    const request = makeCodexRequest(child.packet, {
      judgeConfigSha256: binding,
      promptSha256: binding,
      rubricSha256: binding,
    });

    // Pure local validation reuses the frozen assessment rules; no judge call is made.
    validateCodexResponse(
      {
        taskId: request.taskId,
        requestSha256: request.requestSha256,
        assessment: { claims: child.claims, ratings: child.ratings, rationale: child.rationale },
      },
      request,
      { mode, operation: child.operation, outcome: 'DOMAIN_VALID_SUCCESS' },
    );
    const supported = child.claims.filter((claim) => claim.verdict === 'SUPPORTED').length;
    const assessable = child.claims.filter((claim) => claim.verdict !== 'UNASSESSABLE').length;

    assert.equal(
      child.ratings.faithfulness.numerator,
      supported,
      'Numerator berbeda dari inventaris klaim',
    );
    assert.equal(
      child.ratings.faithfulness.denominator,
      assessable,
      'Denominator berbeda dari inventaris klaim',
    );

    complete++;
  }

  return { complete, pending, unavailable };
}

export async function verifyBundle(directory: string, verifySources = false) {
  const bindings = object(await readJson(resolve(directory, 'bindings.json')));

  assert.ok(Object.keys(bindings).length > 360);

  for (const [name, expected] of Object.entries(bindings)) {
    assert.ok(!name.startsWith('/') && !name.split('/').includes('..'));
    assert.ok(!name.startsWith('human/working/'));
    assert.equal(
      hash(await readFile(resolve(directory, name))),
      expected,
      `Paket berubah: ${name}`,
    );
  }

  if (verifySources) {
    for (const [path, expected] of Object.entries(
      object(await readJson(resolve(directory, 'source-bindings.json'))),
    )) {
      assert.ok(!path.startsWith('/') && !path.split('/').includes('..'));
      assert.equal(hash(await readFile(path)), expected, `Source berubah: ${path}`);
    }
  }

  const template = object(await readJson(resolve(directory, 'human/rating-sheet.json')));

  assert.equal(template.schemaVersion, 'exp-03-human-review-v1');

  const reviews = array(template.reviews);

  assert.equal(reviews.length, 360);
  assert.equal(new Set(reviews.map((row) => object(row).reviewId)).size, 360);

  return { reviews, bindings };
}

export async function progress(directory: string, requireComplete = false) {
  const { reviews } = await verifyBundle(directory);
  const queue = array(await readJson(resolve(directory, 'human/queue.json'))).map(object);
  const identity = array(
    object(await readJson(resolve(directory, 'private/identity-key.json'))).mapping,
  ).map(object);
  const expectedFiles = queue.map((row) => text(row.file)).sort();

  assert.deepEqual(
    (await readdir(resolve(directory, 'human/working/ratings'))).sort(),
    expectedFiles,
    'Berkas rating hilang/berlebih',
  );
  assert.equal(queue.length, 360);
  assert.equal(new Set(expectedFiles).size, 360);

  const totals = { complete: 0, pending: 0, unavailable: 0 };

  for (const row of queue) {
    const baseline = reviews.find((review) => object(review).reviewId === row.reviewId);
    const privateRow = identity.find((entry) => entry.reviewId === row.reviewId);

    assert.ok(baseline && privateRow);

    const mode = privateRow.mode;

    assert.ok(mode === 'LLM_ONLY' || mode === 'SINGLE_STAGE' || mode === 'ADAPTIVE');

    const result = checkReview(
      await readJson(resolve(directory, 'human/working/ratings', text(row.file))),
      baseline,
      mode,
    );

    for (const key of ['complete', 'pending', 'unavailable'] as const) totals[key] += result[key];
  }

  assert.equal(totals.complete + totals.pending + totals.unavailable, 480);

  const rater = object(await readJson(resolve(directory, 'human/working/rater.json')));

  if (requireComplete) {
    assert.equal(totals.pending, 0, 'Rating manusia belum lengkap');
    assert.ok(text(rater.humanRaterId).trim());

    const completedAt = text(rater.completedAt);

    assert.ok(Number.isFinite(Date.parse(completedAt)) && Date.parse(completedAt) <= Date.now());
    assert.equal(typeof rater.mainJudgeResultsSeen, 'boolean');
    assert.equal(typeof rater.modeOrRunArtifactsSeen, 'boolean');
    assert.ok(text(rater.exposureStatement).trim());
    assert.ok(text(rater.priorPilotJudgeExposure).trim());
  }

  return {
    ...totals,
    parentUnits: 360,
    childSlots: 480,
    raterIdentified: typeof rater.humanRaterId === 'string' && rater.humanRaterId.trim().length > 0,
    validation: 'STRUCTURAL_ONLY_NOT_HUMAN_SEMANTIC_VALIDATION',
    humanFrozen: false,
    judgeSessionsExecuted: 0,
  };
}
