import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { MainTransportResult } from '../exp-03/runtime.ts';
import { admit, budgetAfter, nextTask, retryRequestId } from './state.ts';
import type { Attempt, Budget } from './state.ts';

function attempt(
  position: number,
  retryIndex: 0 | 1,
  outcome: MainTransportResult['outcome'] = 'DOMAIN_VALID_SUCCESS',
  charge: number | null = 10,
  reservationMicroUsd = 100,
): Attempt {
  const original = `request-${position}`;

  return {
    position,
    retryIndex,
    requestId: retryIndex === 1 ? retryRequestId(original) : original,
    reservationMicroUsd,
    result: { outcome, charges: { openai: charge, hf: null, judge: 0, other: 0 }, body: null },
  };
}

const originalRetry = attempt(229, 1);
const initialBudget: Budget = {
  knownBatchMicroUsd: 94_516,
  knownCohortMicroUsd: 950_865,
  heldBatchMicroUsd: 81_617,
  heldCohortMicroUsd: 81_617,
};

await test('resume retries 229 first and dispatches every frozen position through 300 once', () => {
  const rows: Attempt[] = [];

  assert.deepEqual(nextTask(rows), { kind: 'DISPATCH', position: 229, retryIndex: 1 });

  rows.push(originalRetry);

  for (let position = 230; position <= 300; position++) {
    assert.deepEqual(nextTask(rows), { kind: 'DISPATCH', position, retryIndex: 0 });

    rows.push(attempt(position, 0));
  }

  assert.equal(rows.length, 72);
  assert.deepEqual(nextTask(rows), { kind: 'COMPLETE' });
  assert.throws(() => nextTask([...rows, attempt(301, 0)]), /beyond batch 3/);
});

await test('missing, reordered, repeated and unauthorized retries cannot advance the checkpoint', () => {
  assert.throws(() => nextTask([attempt(230, 0)]), /order drift/);
  assert.throws(() => nextTask([attempt(229, 0)]), /Retry count or order drift/);
  assert.throws(() => nextTask([originalRetry, attempt(231, 0)]), /order drift/);
  assert.throws(() => nextTask([originalRetry, originalRetry]), /order drift/);
  assert.throws(() => nextTask([originalRetry, attempt(230, 1)]), /Retry count or order drift/);
  assert.throws(() => nextTask([originalRetry, attempt(230, 0), attempt(230, 0)]), /order drift/);
});

await test('a known-charge new timeout gets one retry before advancing', () => {
  const timeout = attempt(230, 0, 'TIMEOUT', 25);
  const rows = [originalRetry, timeout];

  assert.deepEqual(nextTask(rows), { kind: 'DISPATCH', position: 230, retryIndex: 1 });
  assert.deepEqual(nextTask([...rows, attempt(230, 1)]), {
    kind: 'DISPATCH',
    position: 231,
    retryIndex: 0,
  });
  assert.equal(timeout.result.outcome, 'TIMEOUT');
  assert.throws(() => nextTask([...rows, attempt(230, 1), attempt(230, 1)]), /order drift/);
});

await test('an unknown-charge new timeout gets one retry then holds even when retry succeeds', () => {
  const timeout = attempt(230, 0, 'TIMEOUT', null);
  const rows = [originalRetry, timeout];

  assert.deepEqual(nextTask(rows), { kind: 'DISPATCH', position: 230, retryIndex: 1 });

  const completedRetry = [...rows, attempt(230, 1)];

  assert.deepEqual(nextTask(completedRetry), { kind: 'HOLD', reason: 'NEW_UNKNOWN_OPENAI_CHARGE' });
  assert.equal(timeout.result.charges.openai, null);
  assert.equal(timeout.result.outcome, 'TIMEOUT');
  assert.throws(() => nextTask([...completedRetry, attempt(231, 0)]), /after hold/);
});

await test('an unknown-charge retry stops without treating success as financial reconciliation', () => {
  for (const rows of [
    [attempt(229, 1, 'DOMAIN_VALID_SUCCESS', null)],
    [originalRetry, attempt(230, 0, 'TIMEOUT'), attempt(230, 1, 'DOMAIN_VALID_SUCCESS', null)],
  ]) {
    assert.deepEqual(nextTask(rows), { kind: 'HOLD', reason: 'NEW_UNKNOWN_OPENAI_CHARGE' });
  }
});

await test('a retry failure or second timeout holds and cannot cause another retry', () => {
  for (const outcome of ['FAILED', 'TIMEOUT', 'EXPECTED_REJECTION'] as const) {
    const oldTimeoutRetry = [attempt(229, 1, outcome)];
    const newTimeoutRetry = [originalRetry, attempt(230, 0, 'TIMEOUT'), attempt(230, 1, outcome)];

    assert.deepEqual(nextTask(oldTimeoutRetry), { kind: 'HOLD', reason: 'RETRY_DID_NOT_SUCCEED' });
    assert.deepEqual(nextTask(newTimeoutRetry), { kind: 'HOLD', reason: 'RETRY_DID_NOT_SUCCEED' });
    assert.throws(() => nextTask([...newTimeoutRetry, attempt(230, 1)]), /after hold/);
  }
});

await test('known failed primary outcomes remain terminal and receive no retry', () => {
  for (const outcome of ['FAILED', 'EXPECTED_REJECTION'] as const) {
    const failed = attempt(230, 0, outcome);

    assert.deepEqual(nextTask([originalRetry, failed]), {
      kind: 'DISPATCH',
      position: 231,
      retryIndex: 0,
    });
    assert.equal(failed.result.outcome, outcome);
  }
});

await test('remote UNKNOWN and unknown charge without TIMEOUT stop immediately', () => {
  assert.deepEqual(nextTask([attempt(229, 1, 'UNKNOWN', null)]), {
    kind: 'HOLD',
    reason: 'UNKNOWN_REMOTE_OUTCOME',
  });
  assert.deepEqual(nextTask([originalRetry, attempt(230, 0, 'UNKNOWN', null)]), {
    kind: 'HOLD',
    reason: 'UNKNOWN_REMOTE_OUTCOME',
  });
  assert.deepEqual(nextTask([originalRetry, attempt(230, 0, 'FAILED', null)]), {
    kind: 'HOLD',
    reason: 'NEW_UNKNOWN_OPENAI_CHARGE',
  });
});

await test('a charge exceeding its conservative reservation holds before dispatching more', () => {
  for (const rows of [
    [attempt(229, 1, 'DOMAIN_VALID_SUCCESS', 101)],
    [originalRetry, attempt(230, 0, 'TIMEOUT', 101)],
  ]) {
    assert.deepEqual(nextTask(rows), {
      kind: 'HOLD',
      reason: 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION',
    });
  }
});

await test('both financial caps include retained unknown reservations and the next dispatch bound', () => {
  const reservation = 100;
  const batchTotal = 94_516 + 81_617 + reservation;
  const cohortTotal = 950_865 + 81_617 + reservation;

  assert.doesNotThrow(() => admit(initialBudget, reservation, batchTotal, cohortTotal));
  assert.throws(
    () => admit(initialBudget, reservation, batchTotal - 1, cohortTotal),
    /BATCH_OPENAI_CEILING/,
  );
  assert.throws(
    () => admit(initialBudget, reservation, batchTotal, cohortTotal - 1),
    /COHORT_OPENAI_CEILING/,
  );
});

await test('unknown usage retains the full new reservation separately from known costs', () => {
  const unknown = attempt(230, 0, 'TIMEOUT', null, 200);
  const budget = budgetAfter(initialBudget, unknown);

  assert.deepEqual(budget, {
    knownBatchMicroUsd: 94_516,
    knownCohortMicroUsd: 950_865,
    heldBatchMicroUsd: 81_817,
    heldCohortMicroUsd: 81_817,
  });
  assert.equal(unknown.result.charges.openai, null);
  assert.deepEqual(initialBudget, {
    knownBatchMicroUsd: 94_516,
    knownCohortMicroUsd: 950_865,
    heldBatchMicroUsd: 81_617,
    heldCohortMicroUsd: 81_617,
  });

  const afterRetry = budgetAfter(budget, attempt(230, 1, 'DOMAIN_VALID_SUCCESS', 25));

  assert.deepEqual(afterRetry, {
    knownBatchMicroUsd: 94_541,
    knownCohortMicroUsd: 950_890,
    heldBatchMicroUsd: 81_817,
    heldCohortMicroUsd: 81_817,
  });
});

await test('known failed and zero-call charges count accurately without adding held reservations', () => {
  const failed = budgetAfter(initialBudget, attempt(230, 0, 'FAILED', 25));
  const noCall = budgetAfter(failed, attempt(231, 0, 'FAILED', 0));

  assert.deepEqual(noCall, {
    knownBatchMicroUsd: 94_541,
    knownCohortMicroUsd: 950_890,
    heldBatchMicroUsd: 81_617,
    heldCohortMicroUsd: 81_617,
  });
});

await test('negative, fractional and unsafe financial inputs cannot authorize a dispatch', () => {
  for (const invalid of [-1, 0.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER]) {
    assert.throws(() => admit(initialBudget, invalid, 5_000_000, 20_000_000));
    assert.throws(() =>
      admit({ ...initialBudget, heldBatchMicroUsd: invalid }, 1, 5_000_000, 20_000_000),
    );
  }

  assert.throws(() => budgetAfter(initialBudget, attempt(230, 0, 'FAILED', -1)));
  assert.throws(() => budgetAfter(initialBudget, attempt(230, 0, 'TIMEOUT', null, -1)));
});

await test('retry request identity is deterministic and distinct from the original and other slots', () => {
  const original = '56555a8a-f7e0-4eeb-8a57-40c1a1397783';
  const other = 'd1496db3-f9e3-44f0-b844-de7618cdefab';

  const retry = retryRequestId(original);

  assert.equal(retry, retryRequestId(original));
  assert.notEqual(retry, original);
  assert.notEqual(retry, retryRequestId(other));
  assert.match(retry, /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
