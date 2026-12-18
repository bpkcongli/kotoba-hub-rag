import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Record as JournalRecord, Entry } from '../exp-03-resume-v1/journal.ts';
import type { MainTransportResult } from '../exp-03/runtime.ts';
import { replay, startingBudget } from './state.ts';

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
  openai: number | null = 10,
  reservation = 100,
): Entry[] {
  const task = { position, retryIndex: 0, requestId: `fixture-${position}` } as const;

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
      result: { outcome, charges: { openai, hf: null, other: null, judge: 0 }, body: null },
    },
  ];
}

await test('batch 23 dispatches exactly 2201 through 2300 and rejects duplicate, skipped or out of range records', () => {
  const entries: Entry[] = [];

  for (let position = 2201; position <= 2300; position++) {
    assert.deepEqual(replay(records(entries)).next, { kind: 'DISPATCH', position });

    entries.push(...pair(position));
  }

  const result = replay(records(entries));

  assert.deepEqual(result.next, { kind: 'COMPLETE' });
  assert.equal(result.attempts.length, 100);
  assert.equal(result.budget.heldCohortMicroUsd, 291746);
  assert.equal(result.budget.heldBatchMicroUsd, 0);
  assert.equal(result.budget.knownCohortMicroUsd, 12880915);
  assert.throws(() => replay(records([...entries, ...pair(2301)])), /beyond batch 23/);
  assert.throws(() => replay(records(pair(2200))), /order drift/);
  assert.throws(() => replay(records(pair(2202))), /order drift/);
  assert.throws(() => replay(records([...pair(2201), ...pair(2201)])), /order drift/);
});

await test('a durable BEGIN holds without redelivery and retains its full reservation', () => {
  const [begin] = pair(2201);

  assert.ok(begin);

  const result = replay(records([begin]));

  assert.deepEqual(result.next, { kind: 'HOLD', reason: 'UNCERTAIN_IN_FLIGHT' });
  assert.equal(result.budget.heldCohortMicroUsd, 291846);
  assert.equal(result.budget.heldBatchMicroUsd, 100);
  assert.throws(() => replay(records([begin, begin])), /Concurrent BEGIN/);
});

await test('unknown remote outcome, unknown charge and over-reservation costs hold even on the final slot', () => {
  for (const [outcome, charge, reason] of [
    ['UNKNOWN', 10, 'UNKNOWN_REMOTE_OUTCOME'],
    ['TIMEOUT', null, 'NEW_UNKNOWN_OPENAI_CHARGE'],
    ['DOMAIN_VALID_SUCCESS', null, 'NEW_UNKNOWN_OPENAI_CHARGE'],
    ['DOMAIN_VALID_SUCCESS', 101, 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION'],
  ] as const) {
    const entries = [
      ...Array.from({ length: 99 }, (_, index) => pair(index + 2201)).flat(),
      ...pair(2300, outcome, charge),
    ];

    const result = replay(records(entries));

    assert.deepEqual(result.next, { kind: 'HOLD', reason });
    assert.equal(result.budget.heldCohortMicroUsd, 291746 + (charge === null ? 100 : 0));
    assert.throws(() => replay(records([...entries, ...pair(2301)])), /after financial hold/);
  }
});

await test('known failures and timeouts stay primary outcomes without retries; unsolicited retries reject', () => {
  for (const outcome of ['FAILED', 'TIMEOUT', 'EXPECTED_REJECTION'] as const) {
    const entries = pair(2201, outcome);

    const result = replay(records(entries));

    assert.deepEqual(result.next, { kind: 'DISPATCH', position: 2202 });
    assert.equal(result.attempts[0]?.result.outcome, outcome);
  }

  const retry = pair(2201).map((entry) => ({
    ...entry,
    task: { ...entry.task, retryIndex: 1 as const },
  }));

  assert.throws(() => replay(records(retry)), /retries are not authorized/);
  assert.equal(startingBudget.knownBatchMicroUsd, 0);
});

await test('reservation over cap and terminal without matching BEGIN cannot enter the journal state', () => {
  const entries = pair(2201);

  assert.throws(() => replay(records(pair(2201, 'FAILED', 0, 5000001))), /BATCH_OPENAI_CEILING/);
  assert.throws(() => replay(records(entries.slice(1))), /Terminal without BEGIN/);

  const [begin, terminal] = entries;

  assert.ok(begin && terminal);
  assert.throws(
    () => replay(records([begin, { ...terminal, task: { ...terminal.task, requestId: 'other' } }])),
    /deep-equal/,
  );
});
