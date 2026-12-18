import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { MainTransportResult } from '../exp-03/runtime.ts';
import {
  admit,
  retryRequestId as previousRetryRequestId,
  type Attempt,
} from '../exp-03-continue-v3/state.ts';
import type { Entry, Record as JournalRecord } from '../exp-03-resume-v1/journal.ts';
import {
  admitOriginalBatch,
  historicalBatchBudgets,
  positions,
  replay,
  retryRequestId,
  startingBudget,
} from './state.ts';

function attempt(
  position: number,
  outcome: MainTransportResult['outcome'] = 'DOMAIN_VALID_SUCCESS',
  charge: number | null = 10,
  reservationMicroUsd = 100,
): Attempt {
  return {
    position,
    retryIndex: 1,
    requestId: retryRequestId(`original-${position}`),
    reservationMicroUsd,
    result: { outcome, charges: { openai: charge, hf: null, judge: 0, other: 0 }, body: null },
  };
}

function journal(attempts: readonly Attempt[]): JournalRecord[] {
  const entries: Entry[] = attempts.flatMap((row) => {
    const task = { position: row.position, retryIndex: row.retryIndex, requestId: row.requestId };

    return [
      {
        kind: 'BEGIN',
        task,
        reservationMicroUsd: row.reservationMicroUsd,
        startedAt: '2026-12-18T00:00:00Z',
        requestSha256: 'fixture',
      },
      { kind: 'TERMINAL', task, result: row.result },
    ];
  });

  return entries.map((entry, sequence) => ({
    sequence,
    previous: 'fixture',
    entry,
    sha256: 'fixture',
  }));
}

await test('dispatches exactly the nine authorized sparse positions and completes after one retry each', () => {
  const expected = [201, 229, 247, 1887, 2171, 2177, 2247, 2248, 2250];
  const attempts: Attempt[] = [];

  assert.deepEqual(positions, expected);

  for (const position of expected) {
    assert.deepEqual(replay(journal(attempts)).next, { kind: 'DISPATCH', position, retryIndex: 1 });

    attempts.push(attempt(position));
  }

  assert.deepEqual(replay(journal(attempts)).next, { kind: 'COMPLETE' });
  assert.equal(replay(journal(attempts)).attempts.length, expected.length);
  assert.throws(() => replay(journal([...attempts, attempt(2250)])), /scope drift/);
});

await test('one known-charge retry advances regardless of success, failure, rejection or timeout', () => {
  for (const outcome of [
    'DOMAIN_VALID_SUCCESS',
    'FAILED',
    'TIMEOUT',
    'EXPECTED_REJECTION',
  ] as const) {
    const row = attempt(201, outcome);

    const state = replay(journal([row]));

    assert.deepEqual(state.next, { kind: 'DISPATCH', position: 229, retryIndex: 1 });
    assert.equal(state.attempts[0]?.result.outcome, outcome);
    assert.throws(() => replay(journal([row, row])), /scope drift/);
  }
});

await test('rejects skipped, duplicate, unauthorized, primary and second retry entries', () => {
  for (const rows of [
    [attempt(229)],
    [attempt(200)],
    [attempt(201), attempt(247)],
    [attempt(201), attempt(201)],
    [{ ...attempt(201), retryIndex: 0 as const }],
  ]) {
    assert.throws(() => replay(journal(rows)), /scope drift|Only one new retry/);
  }

  const rows = journal([attempt(201)]);
  const first = rows[0];

  assert.ok(first);
  assert.throws(() => replay([first, first]), /Concurrent BEGIN/);
  assert.throws(() => replay(rows.slice(1)), /Terminal without BEGIN/);
});

await test('durable BEGIN retains its reservation and holds without redelivery', () => {
  const rows = journal([attempt(201, 'TIMEOUT', null, 321)]).slice(0, 1);
  const before = structuredClone(rows);

  const state = replay(rows);

  assert.deepEqual(state.next, { kind: 'HOLD', reason: 'UNCERTAIN_IN_FLIGHT' });
  assert.equal(state.attempts.length, 0);
  assert.equal(state.budget.heldBatchMicroUsd, 321);
  assert.equal(state.budget.heldCohortMicroUsd, startingBudget.heldCohortMicroUsd + 321);
  assert.deepEqual(rows, before);
});

await test('terminal must match the admitted request identity', () => {
  const rows = journal([attempt(201)]);
  const terminal = rows[1];

  assert.ok(terminal);
  assert.throws(
    () =>
      replay([
        rows[0]!,
        {
          ...terminal,
          entry: {
            ...terminal.entry,
            task: { ...terminal.entry.task, requestId: 'different-request' },
          },
        },
      ]),
    /deep-equal/,
  );
});

for (const [outcome, charge, reason] of [
  ['UNKNOWN', 10, 'UNKNOWN_REMOTE_OUTCOME'],
  ['DOMAIN_VALID_SUCCESS', null, 'NEW_UNKNOWN_OPENAI_CHARGE'],
  ['DOMAIN_VALID_SUCCESS', 101, 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION'],
] as const) {
  await test(`${reason} holds even after the final authorized retry`, () => {
    const prefix = positions.slice(0, -1).map((position) => attempt(position));
    const last = attempt(2250, outcome, charge);
    const rows = journal([...prefix, last]);

    const state = replay(rows);

    assert.deepEqual(state.next, { kind: 'HOLD', reason });
    assert.equal(state.attempts.length, positions.length);
    assert.equal(
      state.budget.heldCohortMicroUsd,
      startingBudget.heldCohortMicroUsd + (charge === null ? 100 : 0),
    );
    assert.equal(state.attempts.at(-1)?.result.charges.openai, charge);
    assert.throws(() => replay([...rows, journal([attempt(2250)])[0]!]), /after financial hold/);
  });
}

await test('original batch cap includes historical known spend, retained reservations and only its new attempts', () => {
  const history = historicalBatchBudgets[3];

  assert.ok(history);

  const additions = [
    attempt(201, 'FAILED', 400),
    attempt(229, 'TIMEOUT', null, 600),
    attempt(2171, 'DOMAIN_VALID_SUCCESS', 2_000_000, 2_000_000),
  ];
  const remaining = 5_000_000 - history.known - history.held - 400 - 600;

  assert.doesNotThrow(() => admitOriginalBatch(additions, 247, remaining));
  assert.throws(
    () => admitOriginalBatch(additions, 247, remaining + 1),
    /ORIGINAL_BATCH_OPENAI_CEILING/,
  );
  assert.throws(() => admitOriginalBatch([], 1, 100), /Unauthorized original batch/);
  assert.equal(additions[1]?.result.charges.openai, null);
});

await test('replay enforces original-batch and new-batch caps before returning admission', () => {
  const history = historicalBatchBudgets[3];

  assert.ok(history);

  const excess = 5_000_000 - history.known - history.held + 1;

  assert.throws(
    () => replay(journal([attempt(201, 'DOMAIN_VALID_SUCCESS', 10, excess)]).slice(0, 1)),
    /ORIGINAL_BATCH_OPENAI_CEILING/,
  );
  assert.throws(
    () => replay(journal([attempt(201, 'DOMAIN_VALID_SUCCESS', 10, 5_000_001)]).slice(0, 1)),
    /BATCH_OPENAI_CEILING/,
  );
});

await test('cohort admission accounts for historical unknown reservations at the exact cumulative cap', () => {
  const remaining =
    20_000_000 - startingBudget.knownCohortMicroUsd - startingBudget.heldCohortMicroUsd;

  assert.doesNotThrow(() => admit(startingBudget, remaining, 20_000_000, 20_000_000));
  assert.throws(
    () => admit(startingBudget, remaining + 1, 20_000_000, 20_000_000),
    /COHORT_OPENAI_CEILING/,
  );
});

await test('retry IDs are deterministic UUIDs distinct from originals, other slots and earlier namespaces', () => {
  const original = '56555a8a-f7e0-4eeb-8a57-40c1a1397783';

  const requestId = retryRequestId(original);

  assert.equal(requestId, retryRequestId(original));
  assert.notEqual(requestId, original);
  assert.notEqual(requestId, retryRequestId('other-slot'));
  assert.notEqual(requestId, previousRetryRequestId(original));
  assert.match(requestId, /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
