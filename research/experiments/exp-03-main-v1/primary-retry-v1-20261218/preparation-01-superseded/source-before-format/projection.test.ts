import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { reconcileMainSlots } from '../exp-03/export.ts';
import type { MainTransportResult } from '../exp-03/runtime.ts';
import type { Attempt } from '../exp-03-continue-v3/state.ts';
import { projectPrimary } from './projection.ts';
import { positions, retryRequestId } from './state.ts';

type Primary = ReturnType<typeof reconcileMainSlots>;

function result(
  outcome: MainTransportResult['outcome'],
  code: string | null = null,
): MainTransportResult {
  return {
    outcome,
    charges: { openai: 10, hf: null, judge: 0, other: 0 },
    body: code === null ? null : { response: { error: { code } } },
  };
}

function fixture(): Primary {
  const operations: Primary['operations'] = Array.from({ length: 2400 }, (_, index) => {
    const position = index + 1;
    const parent =
      position <= 1198 ? Math.ceil(position / 2) : position - 599 - (position >= 2248 ? 1 : 0);
    const outcome = [201, 247, 1887].includes(position)
      ? 'FAILED'
      : positions.some((value) => value === position)
        ? 'TIMEOUT'
        : 'DOMAIN_VALID_SUCCESS';

    return {
      requestId: `original-${position}`,
      parentId: `parent-${parent}`,
      caseId: `case-${position}`,
      mode: 'SINGLE_STAGE',
      repetition: 5,
      operation: 'evaluate',
      status: outcome,
      result: result(outcome, outcome === 'FAILED' ? 'SCHEMA_PARSE_FAILED' : null),
    };
  });
  const parents: Primary['parents'] = [...new Set(operations.map((row) => row.parentId))].map(
    (parentId) => {
      const children = operations.filter((row) => row.parentId === parentId);

      return {
        parentId,
        requestIds: children.map((row) => row.requestId),
        status: children.some((row) => row.status === 'TIMEOUT')
          ? 'TIMEOUT'
          : children.some((row) => row.status === 'FAILED')
            ? 'FAILED'
            : 'DOMAIN_VALID_SUCCESS',
      };
    },
  );

  return { operations, parents };
}

function retry(
  position: number,
  outcome: MainTransportResult['outcome'] = 'DOMAIN_VALID_SUCCESS',
  code: string | null = null,
): Attempt {
  return {
    position,
    requestId: retryRequestId(`original-${position}`),
    retryIndex: 1,
    reservationMicroUsd: 100,
    result: result(outcome, code),
  };
}

await test('selects the authorized retry as primary for all terminal outcomes and preserves originals', () => {
  const original = fixture();
  const before = structuredClone(original);
  const outcomes = [
    'DOMAIN_VALID_SUCCESS',
    'FAILED',
    'TIMEOUT',
    'UNKNOWN',
    'EXPECTED_REJECTION',
  ] as const;

  for (const outcome of outcomes) {
    const attempt = retry(229, outcome, outcome === 'FAILED' ? 'POST_VALIDATION_FAILED' : null);

    const projected = projectPrimary(original, [attempt], false);
    const selected = projected.operations[228];

    assert.equal(selected?.selectedAttempt, 'PRIMARY_RETRY_V1');
    assert.equal(selected?.status, outcome);
    assert.equal(selected?.serviceOutcome, outcome);
    assert.deepEqual(selected?.result, attempt.result);
    assert.equal(projected.operations.length, 2400);
    assert.equal(projected.parents.length, 1800);
    assert.deepEqual(original, before);
    assert.equal(original.operations[228]?.status, 'TIMEOUT');
  }
});

await test('keeps scheduled IDs and parent identity while using the actual selected request IDs', () => {
  const original = fixture();
  const attempts = positions.map((position) => retry(position));

  const projected = projectPrimary(original, attempts, true);

  for (const position of positions) {
    const old = original.operations[position - 1]!;
    const selected = projected.operations[position - 1]!;
    const parent = projected.parents.find((row) => row.parentId === old.parentId)!;
    const oldParent = original.parents.find((row) => row.parentId === old.parentId)!;

    assert.equal(selected.scheduledRequestId, old.requestId);
    assert.equal(selected.requestId, retryRequestId(old.requestId));
    assert.equal(selected.parentId, old.parentId);
    assert.equal(selected.caseId, old.caseId);
    assert.equal(selected.mode, old.mode);
    assert.equal(selected.repetition, old.repetition);
    assert.equal(selected.operation, old.operation);
    assert.deepEqual(parent.scheduledRequestIds, oldParent.requestIds);
    assert.ok(parent.requestIds.includes(selected.requestId));
    assert.ok(!parent.requestIds.includes(old.requestId));
    assert.equal(parent.status, 'DOMAIN_VALID_SUCCESS');
  }

  assert.equal(projected.operations[0]?.selectedAttempt, 'ORIGINAL');
  assert.equal(projected.operations[0]?.requestId, original.operations[0]?.requestId);
  assert.deepEqual(projected.operations[0]?.result, original.operations[0]?.result);
});

await test('rejects unauthorized positions, duplicate retries, incorrect retry namespace and retry ordinal', () => {
  const original = fixture();

  assert.throws(() => projectPrimary(original, [retry(230)], false), /Unapproved replacement/);
  assert.throws(
    () => projectPrimary(original, [retry(229), retry(229)], false),
    /Duplicate replacement/,
  );
  assert.throws(() =>
    projectPrimary(original, [{ ...retry(229), requestId: 'original-229' }], false),
  );
  assert.throws(() => projectPrimary(original, [{ ...retry(229), retryIndex: 0 }], false));
});

await test('only original TIMEOUT or approved technical FAILED can be replaced', () => {
  for (const status of [
    'DOMAIN_VALID_SUCCESS',
    'EXPECTED_REJECTION',
    'UNKNOWN',
    'NOT_EXECUTED',
  ] as const) {
    const original = fixture();
    const old = original.operations[228]!;

    original.operations[228] = { ...old, status };

    assert.throws(() => projectPrimary(original, [retry(229)], false));
  }

  const original = fixture();
  const old = original.operations[200]!;

  original.operations[200] = { ...old, result: result('FAILED', 'POST_VALIDATION_FAILED') };

  assert.throws(() => projectPrimary(original, [retry(201)], false));
  assert.doesNotThrow(() =>
    projectPrimary(fixture(), [retry(201), retry(247), retry(1887)], false),
  );
});

await test('technical FAILED classification is opt-in and retains the actual service result', () => {
  const original = fixture();
  const before = structuredClone(original);
  const attempt = retry(229, 'FAILED', 'UPSTREAM_ERROR');

  const separated = projectPrimary(original, [attempt], true);
  const faithful = projectPrimary(original, [attempt], false);

  assert.equal(separated.operations[228]?.status, 'TECHNICAL_ERROR');
  assert.equal(separated.operations[228]?.serviceOutcome, 'FAILED');
  assert.equal(separated.operations[228]?.errorCode, 'UPSTREAM_ERROR');
  assert.equal(separated.operations[228]?.result?.outcome, 'FAILED');
  assert.equal(faithful.operations[228]?.status, 'FAILED');
  assert.equal(faithful.operations[228]?.serviceOutcome, 'FAILED');
  assert.equal(separated.operations[200]?.status, 'TECHNICAL_ERROR');
  assert.equal(separated.operations[200]?.selectedAttempt, 'ORIGINAL');
  assert.equal(separated.operations[200]?.result?.outcome, 'FAILED');
  assert.deepEqual(original, before);
});

await test('POST_VALIDATION_FAILED stays FAILED in both views, including untouched original failures', () => {
  const original = fixture();
  const old = original.operations[9]!;

  original.operations[9] = {
    ...old,
    status: 'FAILED',
    result: result('FAILED', 'POST_VALIDATION_FAILED'),
  };

  for (const separate of [false, true]) {
    const projected = projectPrimary(
      original,
      [retry(229, 'FAILED', 'POST_VALIDATION_FAILED')],
      separate,
    );

    assert.equal(projected.operations[228]?.status, 'FAILED');
    assert.equal(projected.operations[228]?.errorCode, 'POST_VALIDATION_FAILED');
    assert.equal(projected.operations[9]?.status, 'FAILED');
    assert.equal(projected.operations[9]?.selectedAttempt, 'ORIGINAL');
  }
});

await test('missing or malformed wire error codes remain technical errors without changing result bodies', () => {
  for (const body of [
    null,
    {},
    { response: null },
    { response: { error: null } },
    { response: { error: { code: 1 } } },
  ]) {
    const original = fixture();
    const attempt = retry(229, 'FAILED');
    const withBody = { ...attempt, result: { ...attempt.result, body } };

    const selected = projectPrimary(original, [withBody], true).operations[228];

    assert.equal(selected?.status, 'TECHNICAL_ERROR');
    assert.equal(selected?.serviceOutcome, 'FAILED');
    assert.equal(selected?.errorCode, null);
    assert.deepEqual(selected?.result?.body, body);
  }
});

await test('shared parent is recomputed from both selected children and retains TIMEOUT when one still times out', () => {
  const original = fixture();
  const sharedParentId = original.operations[2246]!.parentId;

  const timedOut = projectPrimary(
    original,
    [retry(2247, 'FAILED', 'UPSTREAM_ERROR'), retry(2248, 'TIMEOUT')],
    true,
  );
  const technical = projectPrimary(
    original,
    [retry(2247, 'FAILED', 'UPSTREAM_ERROR'), retry(2248)],
    true,
  );
  const failed = projectPrimary(
    original,
    [retry(2247, 'FAILED', 'UPSTREAM_ERROR'), retry(2248, 'FAILED', 'POST_VALIDATION_FAILED')],
    true,
  );
  const succeeded = projectPrimary(original, [retry(2247), retry(2248)], true);

  assert.equal(original.operations[2247]?.parentId, sharedParentId);
  assert.equal(timedOut.parents.find((row) => row.parentId === sharedParentId)?.status, 'TIMEOUT');
  assert.equal(
    technical.parents.find((row) => row.parentId === sharedParentId)?.status,
    'TECHNICAL_ERROR',
  );
  assert.equal(failed.parents.find((row) => row.parentId === sharedParentId)?.status, 'FAILED');
  assert.equal(
    succeeded.parents.find((row) => row.parentId === sharedParentId)?.status,
    'DOMAIN_VALID_SUCCESS',
  );
  assert.equal(original.parents.find((row) => row.parentId === sharedParentId)?.status, 'TIMEOUT');
});
