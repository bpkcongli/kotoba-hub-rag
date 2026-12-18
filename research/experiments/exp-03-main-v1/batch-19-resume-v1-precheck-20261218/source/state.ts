import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

import { admit, budgetAfter, type Budget, type Attempt } from '../exp-03-continue-v3/state.ts';
import type { Record as JournalRecord } from '../exp-03-resume-v1/journal.ts';

export const startingBudget: Budget = {
  knownBatchMicroUsd: 409100,
  knownCohortMicroUsd: 11034801,
  heldBatchMicroUsd: 128512,
  heldCohortMicroUsd: 291746,
};

export function retryRequestId(original: string): string {
  const hex = createHash('sha256').update(`exp-03-batch-19-resume-v1:${original}:1`).digest('hex');

  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

export function replay(rows: readonly JournalRecord[]) {
  let position = 1887;
  let pending: Extract<JournalRecord['entry'], { kind: 'BEGIN' }> | null = null;
  let reason: string | null = null;
  let budget = startingBudget;
  const attempts: Attempt[] = [];

  for (const { entry } of rows) {
    assert.equal(reason, null, 'Entry after financial hold');
    assert.ok(position <= 1900, 'Entry beyond batch 19');
    assert.equal(entry.task.position, position, 'Continuation order drift');
    assert.equal(entry.task.retryIndex, position === 1887 ? 1 : 0, 'Unauthorized retry');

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
      else if (entry.task.retryIndex === 1 && entry.result.outcome !== 'DOMAIN_VALID_SUCCESS')
        reason = 'RETRY_DID_NOT_SUCCEED';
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
        : position > 1900
          ? ({ kind: 'COMPLETE' } as const)
          : ({ kind: 'DISPATCH', position, retryIndex: position === 1887 ? 1 : 0 } as const),
  };
}
