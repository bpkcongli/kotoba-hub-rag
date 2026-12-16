import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

import {
  assertFrozen,
  lessonComponentAudit,
  lessonClusters,
  loadMain,
  materializeMain,
  verifyCandidate,
  writeCandidate,
} from './prepare.ts';

let temporary: string;
let directory: string;

before(async () => {
  temporary = await mkdtemp(join(tmpdir(), 'kotoba-exp02-test-'));
  directory = join(temporary, 'candidate');
  await writeCandidate(directory);
});

after(async () => {
  if (temporary) {
    await rm(temporary, { recursive: true, force: true });
  }
});

void test('actual accepted DS-02 produces 600 balanced blocks, distinct repetitions and fixed inputs', async () => {
  const dataset = await loadMain();
  const first = materializeMain(dataset, 'test-schedule', 'test-run');
  const second = materializeMain(dataset, 'test-schedule', 'test-run');
  const newRun = materializeMain(dataset, 'test-schedule', 'different-run');

  assert.deepEqual(first, second);
  assert.equal(first.parents.length, 1800);
  assert.equal(first.slots.length, 2400);
  assert.equal(new Set(first.slots.map((slot) => slot.requestId)).size, 2400);
  assert.ok(first.slots.every((slot, i) => slot.requestId !== newRun.slots[i]?.requestId));

  const orders = new Map<string, number>();

  for (let i = 0; i < first.parents.length; i += 3) {
    const block = first.parents.slice(i, i + 3);

    assert.equal(new Set(block.map((row) => `${row.caseId}:${row.repetition}`)).size, 1);
    assert.equal(new Set(block.map((row) => row.mode)).size, 3);

    const order = block.map((row) => row.mode).join('/');
    orders.set(order, (orders.get(order) ?? 0) + 1);
  }

  assert.equal(orders.size, 6);
  assert.ok([...orders.values()].every((count) => count === 100));

  for (const slot of first.slots) {
    const source = dataset.cases
      .find((row) => row.case_id === slot.caseId)
      ?.runtime_input.operations.find((row) => row.operation === slot.operation);

    assert.ok(source);

    const expected = structuredClone(source.payload);
    expected.metadata.requestId = slot.requestId;

    assert.deepEqual(slot.payload, expected);
    assert.equal(slot.payload.metadata.requestId, slot.requestId);
    assert.deepEqual(Object.keys(slot).sort(), [
      'caseId',
      'corpusVersion',
      'mode',
      'operation',
      'parentId',
      'payload',
      'repetition',
      'requestId',
    ]);
  }
});

void test('invalid main quota and duplicate cases cannot form a schedule', async () => {
  const dataset = await loadMain();
  const one = dataset.cases[0];

  assert.ok(one);

  assert.throws(() =>
    materializeMain({ ...dataset, cases: dataset.cases.slice(1) }, 'seed', 'run'),
  );
  assert.throws(() =>
    materializeMain({ ...dataset, cases: [one, ...dataset.cases.slice(0, 119)] }, 'seed', 'run'),
  );
});

void test('lesson components include transitive overlap and retain every case exactly once', async () => {
  const dataset = await loadMain();
  const clusters = lessonClusters(dataset);

  assert.equal(clusters.length, 120);
  assert.equal(new Set(clusters.map((row) => row.caseId)).size, 120);
  assert.equal(new Set(clusters.map((row) => row.clusterId)).size, 11);

  for (const left of clusters) {
    for (const right of clusters) {
      if (left.lessons.some((lesson) => right.lessons.includes(lesson))) {
        assert.equal(left.clusterId, right.clusterId);
      }
    }
  }
});

void test('candidate verifies bindings, eligible population and review sample without closing gates', async () => {
  const candidate = await verifyCandidate(directory);

  assert.equal(candidate.populations.primaryEligible.length, 80);
  assert.equal(candidate.populations.primaryExcluded.length, 40);
  assert.deepEqual(
    candidate.populations.onboardingQ3Eligible,
    candidate.populations.primaryExcluded.map((row) => row.caseId),
  );
  assert.equal(candidate.populations.reviewParentCount, 360);
  assert.equal(candidate.populations.reviewChildCount, 480);
  assert.equal(new Set(candidate.populations.reviewUnits.map((row) => row.caseId)).size, 120);
  assert.equal(candidate.gates.length, 8);
  assert.equal(candidate.gates.filter((gate) => gate.status === 'PENDING').length, 7);
  assert.equal(candidate.manifest.experimentFrozen, false);
  assert.equal(candidate.manifest.index.embeddingModelRevision, null);
  assert.equal(candidate.manifest.providersObserved.hfServedRevisionRequiredForFreeze, false);
  assert.equal(candidate.manifest.pricing.researchEndpoint, 'OPENAI_LLM_ONLINE_INFERENCE_ONLY');
  assert.equal(candidate.manifest.pricing.totalOnlineCost, null);
  assert.equal(candidate.manifest.mainExecutionAuthorized, false);
  assert.equal(candidate.manifest.effectiveMainConfig, null);
  assert.equal(candidate.schedule.executable, false);
});

void test('independent graph traversal matches full-dataset labels retained in both quality endpoints', async () => {
  const dataset = await loadMain();
  const lessons = new Map(
    dataset.cases.map((row) => [
      row.case_id,
      new Set(
        row.runtime_input.operations.flatMap((child) =>
          child.payload.context.catalog.map((entry) => entry.lessonSlug),
        ),
      ),
    ]),
  );
  const independent = new Map<string, string>();

  for (const id of lessons.keys()) {
    if (independent.has(id)) continue;

    const pending = [id];
    const connected = new Set<string>();

    while (pending.length > 0) {
      const current = pending.pop();

      assert.ok(current);

      if (connected.has(current)) continue;

      connected.add(current);

      for (const [other, otherLessons] of lessons) {
        if ([...(lessons.get(current) ?? [])].some((lesson) => otherLessons.has(lesson))) {
          pending.push(other);
        }
      }
    }

    const minimum = [...connected].sort()[0];

    for (const member of connected) independent.set(member, `lesson-component:${String(minimum)}`);
  }

  const actual = lessonClusters(dataset);

  assert.deepEqual(
    actual.map((row) => [row.caseId, row.clusterId]),
    [...independent].sort(([a], [b]) => a.localeCompare(b)),
  );
  assert.deepEqual(
    lessonClusters({ ...dataset, cases: [...dataset.cases].reverse() }).sort((a, b) =>
      a.caseId.localeCompare(b.caseId),
    ),
    actual,
  );

  const audit = lessonComponentAudit(dataset);

  assert.deepEqual(
    audit.map((row) => [row.cases, row.q4Cases, row.q3Cases]),
    [
      [22, 15, 7],
      [27, 18, 9],
      [5, 4, 1],
      [21, 15, 6],
      [24, 15, 9],
      [3, 2, 1],
      [5, 3, 2],
      [3, 2, 1],
      [3, 2, 1],
      [3, 2, 1],
      [4, 2, 2],
    ],
  );
  assert.equal(audit.filter((row) => row.q4Cases > 0).length, 11);
  assert.equal(audit.filter((row) => row.q3Cases > 0).length, 11);
});

void test('writer refuses to overwrite an existing candidate', async () => {
  await assert.rejects(writeCandidate(directory), /EEXIST/u);

  await verifyCandidate(directory);
});

void test('removing a mandatory source binding is rejected', async () => {
  const path = join(directory, 'manifest.json');
  const original = await readFile(path, 'utf8');
  const candidate = await verifyCandidate(directory);
  delete candidate.manifest.bindings['src/main.ts'];

  try {
    await writeFile(path, JSON.stringify(candidate.manifest));

    await assert.rejects(verifyCandidate(directory), /manifest/u);
  } finally {
    await writeFile(path, original);
  }
});

void test('tampered schedule and forged freeze flags are rejected', async () => {
  for (const name of ['schedule', 'manifest'] as const) {
    const path = join(directory, `${name}.json`);
    const original = await readFile(path, 'utf8');
    const candidate = await verifyCandidate(directory);

    try {
      const value =
        name === 'schedule'
          ? { ...candidate.schedule, slots: candidate.schedule.slots.slice(1), executable: true }
          : { ...candidate.manifest, experimentFrozen: true, paidExecutionAuthorized: true };
      await writeFile(path, JSON.stringify(value));

      await assert.rejects(verifyCandidate(directory), new RegExp(name, 'u'));
    } finally {
      await writeFile(path, original);
    }
  }
});

void test('valid candidate integrity never grants main execution authorization', () => {
  assert.throws(assertFrozen, /PREPARED_NOT_FROZEN/u);
});
