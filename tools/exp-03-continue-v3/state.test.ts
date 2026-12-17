import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { MainTransportResult } from '../exp-03/runtime.ts';
import { retryRequestId as previousRetryRequestId } from '../exp-03-resume-v1/state.ts';
import { admit, budgetAfter, nextTask, retryRequestId } from './state.ts';
import type { Attempt, Budget } from './state.ts';

function attempt(
  position: number,
  retryIndex: 0 | 1 = 0,
  outcome: MainTransportResult['outcome'] = 'DOMAIN_VALID_SUCCESS',
  openai: number | null = 10,
  reservationMicroUsd = 100,
): Attempt {
  const originalRequestId = `fixture-position-${position}`;

  return {
    position,
    retryIndex,
    requestId: retryIndex === 0 ? originalRequestId : retryRequestId(originalRequestId),
    reservationMicroUsd,
    result: { outcome, charges: { openai, hf: null, judge: 0, other: 0 }, body: null },
  };
}

const historicalBudget: Budget = {
  knownBatchMicroUsd: 94_516,
  knownCohortMicroUsd: 950_865,
  heldBatchMicroUsd: 163_234,
  heldCohortMicroUsd: 163_234,
};

await test('v3 starts at 230 and completes only after each ordered primary through 300', () => {
  const records: Attempt[] = [];

  for (let position = 230; position <= 300; position++) {
    assert.deepEqual(nextTask(records), { kind: 'DISPATCH', position, retryIndex: 0 });

    records.push(attempt(position));
  }

  assert.equal(records.length, 71);
  assert.deepEqual(nextTask(records), { kind: 'COMPLETE' });
  assert.throws(() => nextTask([...records, attempt(301)]), /beyond batch 3/);
});

await test('229 cannot run again and skipping, duplicates or unsolicited retries are rejected', () => {
  assert.throws(() => nextTask([attempt(229)]), /order drift/);
  assert.throws(() => nextTask([attempt(229, 1)]), /order drift/);
  assert.throws(() => nextTask([attempt(231)]), /order drift/);
  assert.throws(() => nextTask([attempt(230, 1)]), /Retry count or order drift/);
  assert.throws(() => nextTask([attempt(230), attempt(230)]), /order drift/);
  assert.throws(() => nextTask([attempt(230), attempt(232)]), /order drift/);
});

await test('a known-charge TIMEOUT allows one successful retry before the next primary', () => {
  const timedOut = attempt(230, 0, 'TIMEOUT', 20);
  const retry = attempt(230, 1, 'DOMAIN_VALID_SUCCESS', 30);

  assert.deepEqual(nextTask([timedOut]), { kind: 'DISPATCH', position: 230, retryIndex: 1 });
  assert.deepEqual(nextTask([timedOut, retry]), { kind: 'DISPATCH', position: 231, retryIndex: 0 });
  assert.equal(timedOut.result.outcome, 'TIMEOUT');
  assert.throws(() => nextTask([timedOut, retry, retry]), /order drift/);
  assert.throws(() => nextTask([timedOut, attempt(231)]), /order drift/);
});

await test('one retry at every position remains bounded and final position retry can complete', () => {
  const records: Attempt[] = [];

  for (let position = 230; position <= 300; position++) {
    records.push(attempt(position, 0, 'TIMEOUT', 20));

    assert.deepEqual(nextTask(records), { kind: 'DISPATCH', position, retryIndex: 1 });

    records.push(attempt(position, 1));
  }

  assert.equal(records.length, 142);
  assert.deepEqual(nextTask(records), { kind: 'COMPLETE' });
});

await test('a new unknown-charge TIMEOUT permits one retry then holds even if it succeeds', () => {
  const timedOut = attempt(230, 0, 'TIMEOUT', null, 200);

  assert.deepEqual(nextTask([timedOut]), { kind: 'DISPATCH', position: 230, retryIndex: 1 });

  const records = [timedOut, attempt(230, 1)];

  assert.deepEqual(nextTask(records), { kind: 'HOLD', reason: 'NEW_UNKNOWN_OPENAI_CHARGE' });
  assert.equal(timedOut.result.charges.openai, null);
  assert.equal(timedOut.result.outcome, 'TIMEOUT');
  assert.throws(() => nextTask([...records, attempt(231)]), /after hold/);
  assert.throws(() => nextTask([...records, attempt(230, 1)]), /after hold/);
});

await test('a failed retry or second TIMEOUT cannot cause another retry or advance', () => {
  for (const outcome of ['FAILED', 'TIMEOUT', 'EXPECTED_REJECTION'] as const) {
    const records = [attempt(230, 0, 'TIMEOUT'), attempt(230, 1, outcome)];

    assert.deepEqual(nextTask(records), { kind: 'HOLD', reason: 'RETRY_DID_NOT_SUCCEED' });
    assert.throws(() => nextTask([...records, attempt(230, 1)]), /after hold/);
    assert.throws(() => nextTask([...records, attempt(231)]), /after hold/);
  }
});

await test('unknown retry charge and remote UNKNOWN stop without financially reconciling prior attempts', () => {
  const primary = attempt(230, 0, 'TIMEOUT');

  assert.deepEqual(nextTask([primary, attempt(230, 1, 'DOMAIN_VALID_SUCCESS', null)]), {
    kind: 'HOLD',
    reason: 'NEW_UNKNOWN_OPENAI_CHARGE',
  });
  assert.deepEqual(nextTask([attempt(230, 0, 'UNKNOWN', null)]), {
    kind: 'HOLD',
    reason: 'UNKNOWN_REMOTE_OUTCOME',
  });
  assert.deepEqual(nextTask([primary, attempt(230, 1, 'UNKNOWN', null)]), {
    kind: 'HOLD',
    reason: 'UNKNOWN_REMOTE_OUTCOME',
  });
  assert.deepEqual(nextTask([attempt(230, 0, 'FAILED', null)]), {
    kind: 'HOLD',
    reason: 'NEW_UNKNOWN_OPENAI_CHARGE',
  });
});

await test('known FAILED and expected rejection primary outcomes remain recorded without a retry', () => {
  for (const outcome of ['FAILED', 'EXPECTED_REJECTION'] as const) {
    const primary = attempt(230, 0, outcome);

    assert.deepEqual(nextTask([primary]), { kind: 'DISPATCH', position: 231, retryIndex: 0 });
    assert.equal(primary.result.outcome, outcome);
  }
});

await test('both historical reservations remain charged against both caps before admitting the next bound', () => {
  const reservation = 81_617;
  const batchCap = 94_516 + 163_234 + reservation;
  const cohortCap = 950_865 + 163_234 + reservation;

  assert.doesNotThrow(() => admit(historicalBudget, reservation, batchCap, cohortCap));
  assert.throws(
    () => admit(historicalBudget, reservation, batchCap - 1, cohortCap),
    /BATCH_OPENAI_CEILING/,
  );
  assert.throws(
    () => admit(historicalBudget, reservation, batchCap, cohortCap - 1),
    /COHORT_OPENAI_CEILING/,
  );
});

await test('new unknown reservation is retained after a priced retry and never becomes a known charge', () => {
  const timedOut = attempt(230, 0, 'TIMEOUT', null, 200);
  const retry = attempt(230, 1, 'DOMAIN_VALID_SUCCESS', 25);

  const afterTimeout = budgetAfter(historicalBudget, timedOut);
  const afterRetry = budgetAfter(afterTimeout, retry);

  assert.deepEqual(afterTimeout, {
    knownBatchMicroUsd: 94_516,
    knownCohortMicroUsd: 950_865,
    heldBatchMicroUsd: 163_434,
    heldCohortMicroUsd: 163_434,
  });
  assert.deepEqual(afterRetry, {
    knownBatchMicroUsd: 94_541,
    knownCohortMicroUsd: 950_890,
    heldBatchMicroUsd: 163_434,
    heldCohortMicroUsd: 163_434,
  });
  assert.equal(timedOut.result.charges.openai, null);
  assert.equal(historicalBudget.heldBatchMicroUsd, 163_234);
  assert.equal(historicalBudget.knownBatchMicroUsd, 94_516);
});

await test('priced failures and proven zero-call attempts affect known costs without releasing held reservations', () => {
  const afterFailure = budgetAfter(historicalBudget, attempt(230, 0, 'FAILED', 25));
  const afterNoCall = budgetAfter(afterFailure, attempt(231, 0, 'FAILED', 0));

  assert.deepEqual(afterNoCall, {
    knownBatchMicroUsd: 94_541,
    knownCohortMicroUsd: 950_890,
    heldBatchMicroUsd: 163_234,
    heldCohortMicroUsd: 163_234,
  });
});

await test('out-of-bound actual costs stop further work and invalid admission inputs are rejected', () => {
  assert.deepEqual(nextTask([attempt(230, 0, 'DOMAIN_VALID_SUCCESS', 101)]), {
    kind: 'HOLD',
    reason: 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION',
  });

  for (const invalid of [-1, 0.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER]) {
    assert.throws(() => admit(historicalBudget, invalid, 5_000_000, 20_000_000));
    assert.throws(() =>
      admit({ ...historicalBudget, heldCohortMicroUsd: invalid }, 1, 5_000_000, 20_000_000),
    );
  }
});

await test('v3 retry IDs are stable and distinct from original, other slots and the preceding consumer', () => {
  const original = '56555a8a-f7e0-4eeb-8a57-40c1a1397783';
  const other = 'd1496db3-f9e3-44f0-b844-de7618cdefab';

  const retry = retryRequestId(original);

  assert.equal(retry, retryRequestId(original));
  assert.notEqual(retry, original);
  assert.notEqual(retry, retryRequestId(other));
  assert.notEqual(retry, previousRetryRequestId(original));
  assert.match(retry, /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
