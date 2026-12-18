import assert from 'node:assert/strict';

import type { reconcileMainSlots } from '../exp-03/export.ts';
import type { Attempt } from '../exp-03-continue-v3/state.ts';
import { positions, retryRequestId } from './state.ts';

type Primary = ReturnType<typeof reconcileMainSlots>;

function errorCode(body: unknown): string | null {
  if (!body || typeof body !== 'object' || !('response' in body)) return null;

  const response = body.response;

  if (!response || typeof response !== 'object' || !('error' in response)) return null;

  const error = response.error;

  return error && typeof error === 'object' && 'code' in error && typeof error.code === 'string'
    ? error.code
    : null;
}

export function projectPrimary(
  original: Primary,
  attempts: readonly Attempt[],
  separateTechnicalErrors: boolean,
) {
  const selected = new Map<number, Attempt>();

  for (const attempt of attempts) {
    assert.ok(
      positions.some((position) => position === attempt.position),
      'Unapproved replacement',
    );
    assert.ok(!selected.has(attempt.position), 'Duplicate replacement');

    const old = original.operations[attempt.position - 1];

    assert.ok(
      old &&
        (old.status === 'TIMEOUT' ||
          (old.status === 'FAILED' && errorCode(old.result?.body) !== 'POST_VALIDATION_FAILED')),
      'Replacement must target original timeout or technical failure',
    );
    assert.equal(attempt.requestId, retryRequestId(old.requestId));
    assert.equal(attempt.retryIndex, 1);

    selected.set(attempt.position, attempt);
  }

  const operations = original.operations.map((old, index) => {
    const attempt = selected.get(index + 1);
    const result = attempt?.result ?? old.result;
    const serviceOutcome = attempt?.result.outcome ?? old.status;
    const code = errorCode(result?.body);
    const status =
      separateTechnicalErrors && serviceOutcome === 'FAILED' && code !== 'POST_VALIDATION_FAILED'
        ? ('TECHNICAL_ERROR' as const)
        : serviceOutcome;

    return {
      ...old,
      scheduledRequestId: old.requestId,
      requestId: attempt?.requestId ?? old.requestId,
      status,
      result,
      serviceOutcome,
      errorCode: code,
      selectedAttempt: attempt ? ('PRIMARY_RETRY_V1' as const) : ('ORIGINAL' as const),
    };
  });
  const parents = original.parents.map((parent) => {
    const children = operations.filter((row) => row.parentId === parent.parentId);
    const status = children.every((row) => row.status === 'DOMAIN_VALID_SUCCESS')
      ? 'DOMAIN_VALID_SUCCESS'
      : [
          'UNKNOWN',
          'TIMEOUT',
          'FAILED',
          'TECHNICAL_ERROR',
          'NOT_EXECUTED',
          'EXPECTED_REJECTION',
        ].find((value) => children.some((row) => row.status === value));

    assert.ok(status);

    return {
      ...parent,
      status,
      scheduledRequestIds: parent.requestIds,
      requestIds: children.map((row) => row.requestId),
    };
  });

  return { operations, parents };
}
