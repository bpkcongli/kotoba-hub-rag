import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { batchManifest } from './preparation.ts';
import {
  createMainRuntimePlan,
  mainRuntimePlanHash,
  readMainProgress,
  runMainRuntime,
  type MainRuntimePlan,
  type MainRuntimePolicy,
  type MainRuntimeTransport,
  type MainCharges,
} from './runtime.ts';

const config = { provenance: 'SYNTHETIC_TEST_ONLY' };
const bounds: MainCharges = { openai: 500, hf: 100, judge: 200, other: 0 };
let temporary: string;
let plan: MainRuntimePlan;

before(async () => {
  temporary = await mkdtemp(join(tmpdir(), 'exp03-batches-'));
  plan = await createMainRuntimePlan(
    {
      runId: 'synthetic-batch-test',
      seed: 'synthetic-batch-test',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    config,
  );
});

after(async () => {
  await rm(temporary, { recursive: true, force: true });
});

function policy(charges: MainCharges = bounds): MainRuntimePolicy {
  return {
    schemaVersion: 'exp-02-main-policy-v1',
    scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS',
    planSha256: mainRuntimePlanHash(plan),
    effectiveConfigSha256: plan.effectiveConfigSha256,
    freezeSha256: '0'.repeat(64),
    approvedBy: 'SYNTHETIC_TEST_ONLY',
    approvedAt: plan.options.createdAt,
    provenance: 'SYNTHETIC_TEST_ONLY',
    financialCeilingUsd: 20,
    maxDispatches: 2400,
    concurrency: 1,
    retries: 0,
    reservations: Object.fromEntries(plan.slots.map((slot) => [slot.requestId, charges])),
  };
}

function fake(
  charges = bounds,
  outcome: 'DOMAIN_VALID_SUCCESS' | 'FAILED' | 'UNKNOWN' = 'DOMAIN_VALID_SUCCESS',
): MainRuntimeTransport {
  return {
    effectiveConfigSha256: plan.effectiveConfigSha256,
    dispatch: () =>
      Promise.resolve({ charges, outcome, body: { provenance: 'SYNTHETIC_TEST_ONLY' } }),
  };
}

void test('24 absolute batches preserve every frozen slot exactly once and tolerate child boundaries', () => {
  const manifest = batchManifest(plan);

  assert.equal(manifest.batches.length, 24);
  assert.ok(manifest.batches.every((batch) => batch.requestIds.length === 100));
  assert.deepEqual(
    manifest.batches.flatMap((batch) => batch.requestIds),
    plan.slots.map((slot) => slot.requestId),
  );
  assert.equal(new Set(manifest.batches.flatMap((batch) => batch.requestIds)).size, 2400);
});

void test('all 24 batches use one durable journal; duplicate batch sends zero and full resume sends zero', async () => {
  const directory = join(temporary, 'full');
  const seen: string[] = [];
  const transport: MainRuntimeTransport = {
    effectiveConfigSha256: plan.effectiveConfigSha256,
    async dispatch(slot) {
      const index = seen.length;
      const durable = await readFile(join(directory, 'receipts', `${index * 2 + 1}.json`), 'utf8');

      assert.ok(durable);
      assert.equal(slot.requestId, plan.slots[index]?.requestId);

      seen.push(slot.requestId);

      return {
        outcome: index === 99 ? 'FAILED' : 'DOMAIN_VALID_SUCCESS',
        charges: bounds,
        body: { provenance: 'SYNTHETIC_TEST_ONLY' },
      };
    },
  };

  for (let batch = 1; batch <= 24; batch++) {
    const result = await runMainRuntime(directory, plan, policy(), config, transport, { batch });
    const replay = await runMainRuntime(directory, plan, policy(), config, transport, { batch });

    assert.equal(result.dispatched, 100);
    assert.equal(result.completed, batch * 100);
    assert.equal(result.reservedMicroUsd, batch * 100 * 800);
    assert.equal(result.batchComplete, true);
    assert.equal(replay.dispatched, 0);
    assert.equal(replay.completed, batch * 100);
    assert.equal(result.complete, batch === 24);
  }

  const progress = await readMainProgress(directory);

  assert.equal(seen.length, 2400);
  assert.equal(progress.completed, 2400);
  assert.equal(progress.nextBatch, null);
  assert.equal(progress.outcomes.FAILED, 1);
  assert.equal(progress.uncertainInFlight, false);
});

void test('cannot skip a batch or supply invalid batch numbers', async () => {
  const directory = join(temporary, 'skip');

  await assert.rejects(
    runMainRuntime(directory, plan, policy(), config, fake(), { batch: 2 }),
    /Previous batch/u,
  );

  for (const batch of [0, 25, 1.5, NaN]) {
    await assert.rejects(
      runMainRuntime(directory, plan, policy(), config, fake(), { batch }),
      /Batch must/u,
    );
  }
});

void test('USD20 ceiling remains cumulative across batches and never releases unused reservations', async () => {
  const directory = join(temporary, 'budget');
  const expensive = { ...bounds, openai: 100000, hf: 0, judge: 0 };
  const approved = policy(expensive);

  const actual = fake({ openai: 500, hf: 0, judge: 0, other: 0 });

  await runMainRuntime(directory, plan, approved, config, actual, { batch: 1 });
  await runMainRuntime(directory, plan, approved, config, actual, { batch: 2 });
  const stopped = await runMainRuntime(directory, plan, approved, config, actual, { batch: 3 });

  assert.equal(stopped.dispatched, 0);
  assert.equal(stopped.completed, 200);
  assert.equal(stopped.reservedMicroUsd, 20_000_000);
  assert.equal(stopped.holdReason, 'FINANCIAL_CEILING');
});

void test('HF account reserve is charged once across batches/replay and leaves USD15 for per-operation caps', async () => {
  const directory = join(temporary, 'shared-hf-budget');
  const perOperation = { openai: 100000, hf: 0, judge: 0, other: 0 };
  const approved = {
    ...policy(perOperation),
    cohortReservations: { openai: 0, hf: 5_000_000, judge: 0, other: 0 },
  };
  const transport = fake({ openai: 500, hf: 1, judge: 0, other: 0 });

  const first = await runMainRuntime(directory, plan, approved, config, transport, { batch: 1 });
  const second = await runMainRuntime(directory, plan, approved, config, transport, { batch: 2 });
  const replay = await runMainRuntime(directory, plan, approved, config, transport, { batch: 2 });

  assert.equal(first.dispatched, 100);
  assert.equal(first.cohortReservedMicroUsd, 5_000_000);
  assert.equal(first.reservedMicroUsd, 15_000_000);
  assert.equal(second.dispatched, 50);
  assert.equal(second.completed, 150);
  assert.equal(second.reservedMicroUsd, 20_000_000);
  assert.equal(second.holdReason, 'FINANCIAL_CEILING');
  assert.equal(replay.dispatched, 0);
  assert.equal(replay.cohortReservedMicroUsd, 5_000_000);
});

void test('known HF charges are accumulated against the shared cap and over-cap holds on resume', async () => {
  const directory = join(temporary, 'shared-hf-overage');
  const approved = {
    ...policy({ openai: 500, hf: 0, judge: 0, other: 0 }),
    cohortReservations: { openai: 0, hf: 5_000_000, judge: 0, other: 0 },
  };
  const transport = fake({ openai: 500, hf: 2_000_000, judge: 0, other: 0 });

  const result = await runMainRuntime(directory, plan, approved, config, transport, { batch: 1 });
  const resumed = await runMainRuntime(directory, plan, approved, config, transport, { batch: 1 });

  assert.equal(result.dispatched, 3);
  assert.equal(result.holdReason, 'ACTUAL_CHARGE_EXCEEDS_RESERVATION');
  assert.equal(resumed.dispatched, 0);
  assert.equal(resumed.holdReason, 'ACTUAL_CHARGE_EXCEEDS_RESERVATION');
});

void test('one charge class cannot be reserved both at cohort and per-operation levels', async () => {
  await assert.rejects(
    runMainRuntime(
      join(temporary, 'shared-double-count'),
      plan,
      { ...policy(), cohortReservations: { openai: 0, hf: 5_000_000, judge: 0, other: 0 } },
      config,
      fake(),
      { batch: 1 },
    ),
    /double-count/u,
  );
});

void test('unknown charge or outcome halts current and later invocations without redelivery', async () => {
  for (const outcome of ['DOMAIN_VALID_SUCCESS', 'UNKNOWN'] as const) {
    const directory = join(temporary, outcome);
    const transport = fake({ ...bounds, hf: null }, outcome);
    const first = await runMainRuntime(directory, plan, policy(), config, transport, { batch: 1 });
    const resumed = await runMainRuntime(directory, plan, policy(), config, transport, {
      batch: 1,
    });

    assert.equal(first.dispatched, 1);
    assert.equal(
      first.holdReason,
      outcome === 'UNKNOWN' ? 'UNKNOWN_REMOTE_OUTCOME' : 'UNKNOWN_ACTUAL_CHARGES',
    );
    assert.equal(resumed.dispatched, 0);
    assert.equal(resumed.completed, 1);
  }
});

void test('crash after durable BEGIN stays uncertain and does not redeliver', async () => {
  const directory = join(temporary, 'crash');

  await runMainRuntime(directory, plan, policy(), config, fake({ ...bounds, hf: null }), {
    batch: 1,
  });
  const journal = await readFile(join(directory, 'journal.jsonl'), 'utf8');

  await writeFile(
    join(directory, 'journal.jsonl'),
    journal.split('\n').slice(0, 2).join('\n') + '\n',
  );
  await unlink(join(directory, 'receipts', '2.json'));

  const resumed = await runMainRuntime(directory, plan, policy(), config, fake(), { batch: 1 });

  assert.equal(resumed.dispatched, 0);
  assert.equal(resumed.holdReason, 'UNCERTAIN_IN_FLIGHT');
  assert.equal((await readMainProgress(directory)).uncertainInFlight, true);
});

void test('missing terminal receipt is corruption, never reported as an empty run', async () => {
  const directory = join(temporary, 'corrupt');

  await runMainRuntime(directory, plan, policy(), config, fake({ ...bounds, hf: null }), {
    batch: 1,
  });
  await unlink(join(directory, 'receipts', '2.json'));

  await assert.rejects(readMainProgress(directory));
  await assert.rejects(runMainRuntime(directory, plan, policy(), config, fake(), { batch: 1 }));
});

void test('observed dispatch cannot use a synthetic policy as financial/freeze proof', async () => {
  await assert.rejects(
    runMainRuntime(
      join(temporary, 'observed'),
      plan,
      { ...policy(), provenance: 'OBSERVED_OUTPUTS' },
      config,
      fake(),
      { batch: 1 },
    ),
    /freezeDirectory/u,
  );
});
