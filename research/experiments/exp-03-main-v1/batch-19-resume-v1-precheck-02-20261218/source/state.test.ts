import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Entry, Record as JournalRecord } from '../exp-03-resume-v1/journal.ts';
import type { MainTransportResult } from '../exp-03/runtime.ts';
import { replay, retryRequestId, startingBudget } from './state.ts';

function records(entries: Entry[]): JournalRecord[] {
  return entries.map((entry, sequence) => ({
    entry,
    sequence,
    previous: 'fixture',
    sha256: 'fixture',
  }));
}

function pair(
  position: number,
  outcome: MainTransportResult['outcome'] = 'DOMAIN_VALID_SUCCESS',
  charge: number | null = 10,
  reservation = 100,
): Entry[] {
  const task = {
    position,
    retryIndex: position === 1887 ? (1 as const) : (0 as const),
    requestId: `fixture-${position}`,
  };

  return [
    {
      kind: 'BEGIN',
      task,
      reservationMicroUsd: reservation,
      startedAt: '2026-12-18T00:00:00Z',
      requestSha256: 'fixture',
    },
    {
      kind: 'TERMINAL',
      task,
      result: { outcome, charges: { openai: charge, hf: null, judge: 0, other: null }, body: null },
    },
  ];
}

await test('one retry precedes thirteen primaries without resetting batch expenses or reservations', () => {
  const entries: Entry[] = [];

  for (let position = 1887; position <= 1900; position++) {
    assert.deepEqual(replay(records(entries)).next, {
      kind: 'DISPATCH',
      position,
      retryIndex: position === 1887 ? 1 : 0,
    });

    entries.push(...pair(position));
  }

  const result = replay(records(entries));

  assert.deepEqual(result.next, { kind: 'COMPLETE' });
  assert.equal(result.attempts.filter((row) => row.retryIndex === 1).length, 1);
  assert.equal(result.attempts.filter((row) => row.retryIndex === 0).length, 13);
  assert.deepEqual(result.budget, {
    ...startingBudget,
    knownBatchMicroUsd: 409240,
    knownCohortMicroUsd: 11034941,
  });
  assert.throws(() => replay(records([...entries, ...pair(1901)])), /beyond batch/);
  assert.throws(() => replay(records(pair(1888))), /order drift/);
  assert.throws(() => replay(records([...pair(1887), ...pair(1887)])), /order drift/);
});

await test('pending BEGIN retains the old reservation and holds its new reservation without redelivery', () => {
  const begin = pair(1887)[0];

  assert.ok(begin);

  const result = replay(records([begin]));

  assert.deepEqual(result.next, { kind: 'HOLD', reason: 'UNCERTAIN_IN_FLIGHT' });
  assert.equal(result.budget.heldBatchMicroUsd, 128612);
  assert.equal(result.budget.heldCohortMicroUsd, 291846);
  assert.throws(() => replay(records([begin, begin])), /Concurrent BEGIN/);
});

await test('unknown, unpriced, over-reservation or failed retry holds rather than advancing', () => {
  for (const [outcome, charge, reason] of [
    ['UNKNOWN', 10, 'UNKNOWN_REMOTE_OUTCOME'],
    ['FAILED', null, 'NEW_UNKNOWN_OPENAI_CHARGE'],
    ['DOMAIN_VALID_SUCCESS', 101, 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION'],
    ['FAILED', 10, 'RETRY_DID_NOT_SUCCEED'],
  ] as const) {
    const entries = pair(1887, outcome, charge);

    const result = replay(records(entries));

    assert.deepEqual(result.next, { kind: 'HOLD', reason });
    assert.equal(result.budget.heldCohortMicroUsd, 291746 + (charge === null ? 100 : 0));
    assert.throws(() => replay(records([...entries, ...pair(1888)])), /after financial hold/);
  }
});

await test('final-slot unknown cost still holds; known primary failures remain terminal without extra retry', () => {
  const prefix = Array.from({ length: 13 }, (_, index) => pair(1887 + index)).flat();

  const final = replay(records([...prefix, ...pair(1900, 'FAILED', null)]));
  const failure = replay(records([...pair(1887), ...pair(1888, 'FAILED')]));

  assert.deepEqual(final.next, { kind: 'HOLD', reason: 'NEW_UNKNOWN_OPENAI_CHARGE' });
  assert.deepEqual(failure.next, { kind: 'DISPATCH', position: 1889, retryIndex: 0 });
  assert.equal(failure.attempts[1]?.result.outcome, 'FAILED');
});

await test('unauthorized retry index, missing BEGIN, mismatched task and cumulative batch cap reject', () => {
  const entries = pair(1887);
  const unauthorized = entries.map((entry) => ({
    ...entry,
    task: { ...entry.task, retryIndex: 0 as const },
  }));
  const [begin, terminal] = entries;

  assert.ok(begin && terminal);
  assert.throws(() => replay(records(unauthorized)), /Unauthorized retry/);
  assert.throws(() => replay(records(entries.slice(1))), /Terminal without BEGIN/);
  assert.throws(
    () => replay(records([begin, { ...terminal, task: { ...terminal.task, requestId: 'other' } }])),
    /deep-equal/,
  );
  assert.throws(() => replay(records(pair(1887, 'FAILED', 0, 4462389))), /BATCH_OPENAI_CEILING/);
  assert.match(
    retryRequestId('fixture'),
    /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-a[0-9a-f]{3}-[0-9a-f]{12}$/u,
  );
  assert.equal(retryRequestId('fixture'), retryRequestId('fixture'));
  assert.notEqual(retryRequestId('fixture'), retryRequestId('other'));
});
