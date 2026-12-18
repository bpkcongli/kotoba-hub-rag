import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

import { admit, budgetAfter, type Budget, type Attempt } from '../exp-03-continue-v3/state.ts';
import type { Record as JournalRecord } from '../exp-03-resume-v1/journal.ts';

export const positions = [201, 229, 247, 1887, 2171, 2177, 2247, 2248, 2250] as const;
export const startingBudget: Budget = {
  knownBatchMicroUsd: 0,
  knownCohortMicroUsd: 14110040,
  heldBatchMicroUsd: 0,
  heldCohortMicroUsd: 291746,
};
export const historicalBatchBudgets: Readonly<Record<number, { known: number; held: number }>> = {
  3: { known: 775377, held: 163234 },
  19: { known: 500222, held: 128512 },
  22: { known: 853101, held: 0 },
  23: { known: 663108, held: 0 },
};

export function retryRequestId(original: string): string {
  const hex = createHash('sha256').update(`exp-03-primary-retry-v1:${original}:1`).digest('hex');

  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

export function admitOriginalBatch(
  attempts: readonly Attempt[],
  position: number,
  reservation: number,
) {
  const batch = Math.ceil(position / 100);
  const historical = historicalBatchBudgets[batch];

  assert.ok(historical, 'Unauthorized original batch');

  const additions = attempts.filter((row) => Math.ceil(row.position / 100) === batch);
  const known =
    historical.known + additions.reduce((sum, row) => sum + (row.result.charges.openai ?? 0), 0);
  const held =
    historical.held +
    additions.reduce(
      (sum, row) => sum + (row.result.charges.openai === null ? row.reservationMicroUsd : 0),
      0,
    );

  assert.ok(known + held + reservation <= 5000000, 'ORIGINAL_BATCH_OPENAI_CEILING');
}

export function replay(rows: readonly JournalRecord[]) {
  let pending: Extract<JournalRecord['entry'], { kind: 'BEGIN' }> | null = null;
  let reason: string | null = null;
  let budget = startingBudget;
  const attempts: Attempt[] = [];

  for (const { entry } of rows) {
    assert.equal(reason, null, 'Entry after financial hold');
    assert.equal(entry.task.position, positions[attempts.length], 'Retry order or scope drift');
    assert.equal(entry.task.retryIndex, 1, 'Only one new retry per selected operation');

    if (entry.kind === 'BEGIN') {
      assert.equal(pending, null, 'Concurrent BEGIN');
      admit(budget, entry.reservationMicroUsd, 5000000, 20000000);
      admitOriginalBatch(attempts, entry.task.position, entry.reservationMicroUsd);

      pending = entry;
    } else {
      assert.ok(pending, 'Terminal without BEGIN');
      assert.deepEqual(entry.task, pending.task);

      const attempt = {
        ...entry.task,
        result: entry.result,
        reservationMicroUsd: pending.reservationMicroUsd,
      };

      budget = budgetAfter(budget, attempt);
      attempts.push(attempt);
      pending = null;

      if (entry.result.outcome === 'UNKNOWN') reason = 'UNKNOWN_REMOTE_OUTCOME';
      else if (entry.result.charges.openai === null) reason = 'NEW_UNKNOWN_OPENAI_CHARGE';
      else if (entry.result.charges.openai > attempt.reservationMicroUsd)
        reason = 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION';
    }
  }

  return {
    attempts,
    pending,
    budget: pending
      ? {
          ...budget,
          heldBatchMicroUsd: budget.heldBatchMicroUsd + pending.reservationMicroUsd,
          heldCohortMicroUsd: budget.heldCohortMicroUsd + pending.reservationMicroUsd,
        }
      : budget,
    next: pending
      ? ({ kind: 'HOLD', reason: 'UNCERTAIN_IN_FLIGHT' } as const)
      : reason
        ? ({ kind: 'HOLD', reason } as const)
        : attempts.length === positions.length
          ? ({ kind: 'COMPLETE' } as const)
          : ({ kind: 'DISPATCH', position: positions[attempts.length], retryIndex: 1 } as const),
  };
}
