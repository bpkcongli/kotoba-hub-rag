import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import type { MainTransportResult } from '../exp-03/runtime.ts';

export interface Task {
  readonly position: number;
  readonly retryIndex: 0 | 1;
  readonly requestId: string;
}

export interface Attempt extends Task {
  readonly reservationMicroUsd: number;
  readonly result: MainTransportResult;
}

export interface Budget {
  readonly knownBatchMicroUsd: number;
  readonly knownCohortMicroUsd: number;
  readonly heldBatchMicroUsd: number;
  readonly heldCohortMicroUsd: number;
}

export function retryRequestId(original: string): string {
  const hex = createHash('sha256').update(`exp-03-financial-retry-v1:${original}:1`).digest('hex');

  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

export function budgetAfter(budget: Budget, attempt: Attempt): Budget {
  const charge = attempt.result.charges.openai;

  assert.ok(Number.isSafeInteger(attempt.reservationMicroUsd) && attempt.reservationMicroUsd >= 0);
  assert.ok(charge === null || (Number.isSafeInteger(charge) && charge >= 0));

  return {
    knownBatchMicroUsd: budget.knownBatchMicroUsd + (charge ?? 0),
    knownCohortMicroUsd: budget.knownCohortMicroUsd + (charge ?? 0),
    heldBatchMicroUsd:
      budget.heldBatchMicroUsd + (charge === null ? attempt.reservationMicroUsd : 0),
    heldCohortMicroUsd:
      budget.heldCohortMicroUsd + (charge === null ? attempt.reservationMicroUsd : 0),
  };
}

export function admit(
  budget: Budget,
  reservation: number,
  batchCap: number,
  cohortCap: number,
): void {
  const values = [
    budget.knownBatchMicroUsd,
    budget.knownCohortMicroUsd,
    budget.heldBatchMicroUsd,
    budget.heldCohortMicroUsd,
    reservation,
    batchCap,
    cohortCap,
  ];

  assert.ok(values.every((value) => Number.isSafeInteger(value) && value >= 0));
  assert.ok(values.every((value) => value <= Number.MAX_SAFE_INTEGER / 4));
  assert.ok(
    budget.knownBatchMicroUsd + budget.heldBatchMicroUsd + reservation <= batchCap,
    'BATCH_OPENAI_CEILING',
  );
  assert.ok(
    budget.knownCohortMicroUsd + budget.heldCohortMicroUsd + reservation <= cohortCap,
    'COHORT_OPENAI_CEILING',
  );
}

export type Decision =
  | { readonly kind: 'DISPATCH'; readonly position: number; readonly retryIndex: 0 | 1 }
  | { readonly kind: 'HOLD'; readonly reason: string }
  | { readonly kind: 'COMPLETE' };

export function nextTask(attempts: readonly Attempt[]): Decision {
  let position = 229;
  let retryIndex: 0 | 1 = 1;
  let unknownBeforeRetry = false;
  let hold: string | null = null;

  for (const row of attempts) {
    assert.equal(hold, null, 'Attempt recorded after hold');
    assert.ok(position <= 300, 'Attempt beyond batch 3');
    assert.equal(row.position, position, 'Continuation order drift');
    assert.equal(row.retryIndex, retryIndex, 'Retry count or order drift');

    if (row.result.outcome === 'UNKNOWN') hold = 'UNKNOWN_REMOTE_OUTCOME';
    else if (
      row.result.charges.openai !== null &&
      row.result.charges.openai > row.reservationMicroUsd
    )
      hold = 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION';
    else if (retryIndex === 1) {
      if (row.result.charges.openai === null || unknownBeforeRetry)
        hold = 'NEW_UNKNOWN_OPENAI_CHARGE';
      else if (row.result.outcome !== 'DOMAIN_VALID_SUCCESS') hold = 'RETRY_DID_NOT_SUCCEED';
      else {
        position++;
        retryIndex = 0;
        unknownBeforeRetry = false;
      }
    } else if (row.result.outcome === 'TIMEOUT') {
      retryIndex = 1;
      unknownBeforeRetry = row.result.charges.openai === null;
    } else if (row.result.charges.openai === null) hold = 'NEW_UNKNOWN_OPENAI_CHARGE';
    else position++;
  }

  return hold !== null
    ? { kind: 'HOLD', reason: hold }
    : position > 300
      ? { kind: 'COMPLETE' }
      : { kind: 'DISPATCH', position, retryIndex };
}
