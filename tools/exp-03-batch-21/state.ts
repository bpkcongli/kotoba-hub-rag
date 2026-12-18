import assert from 'node:assert/strict';

import { admit, budgetAfter, type Budget, type Attempt } from '../exp-03-continue-v3/state.ts';
import type { Record as JournalRecord } from '../exp-03-resume-v1/journal.ts';

export const startingBudget: Budget = {
  knownBatchMicroUsd: 0,
  knownCohortMicroUsd: 11696597,
  heldBatchMicroUsd: 0,
  heldCohortMicroUsd: 291746,
};

export function replay(rows: readonly JournalRecord[]) {
  let position = 2001;
  let pending: Extract<JournalRecord['entry'], { kind: 'BEGIN' }> | null = null;
  let reason: string | null = null;
  let budget = startingBudget;
  const attempts: Attempt[] = [];

  for (const { entry } of rows) {
    assert.equal(reason, null, 'Entry after financial hold');
    assert.ok(position <= 2100, 'Entry beyond batch 21');
    assert.equal(entry.task.position, position, 'Batch order drift');
    assert.equal(entry.task.retryIndex, 0, 'Batch 21 retries are not authorized');

    if (entry.kind === 'BEGIN') {
      assert.equal(pending, null, 'Concurrent BEGIN');
      admit(budget, entry.reservationMicroUsd, 5000000, 20000000);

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
      position++;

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
        : position > 2100
          ? ({ kind: 'COMPLETE' } as const)
          : ({ kind: 'DISPATCH', position } as const),
  };
}
