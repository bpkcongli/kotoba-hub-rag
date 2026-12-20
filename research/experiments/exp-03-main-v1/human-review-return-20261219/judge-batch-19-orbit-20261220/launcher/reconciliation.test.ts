import assert from 'node:assert/strict';
import { test } from 'node:test';

import { hash } from '@eval02/package';
import { assertReconciledFailure, selectUndispatched } from './attempts.ts';
import { inspectEvents } from './session-audit.ts';

function usageEvents(message = "You've hit your usage limit. Try again later.") {
  return [
    { type: 'thread.started', thread_id: 'SYNTHETIC_USAGE_SESSION' },
    { type: 'error', message },
    { type: 'turn.failed', error: { message } },
  ];
}

const jsonl = (events: readonly unknown[]) => events.map((row) => JSON.stringify(row)).join('\n');
const audit = inspectEvents(jsonl(usageEvents()));
const failure = { ...audit, taskId: 'failed', status: 'FAILED', timedOut: false, exitCode: 1 };

await test('A hash-bound usage-limit failure permits only previously unattempted tasks', () => {
  const digest = hash(JSON.stringify(failure));
  const tasks = Array.from({ length: 100 }, (_, index) => `task-${index}`);
  const names = new Set(
    tasks.slice(0, 92).flatMap((id) => [`${id}.plan.json`, `${id}.result.json`]),
  );

  assertReconciledFailure(failure, digest, digest, audit, 'CODEX_USAGE_LIMIT');
  const selected = selectUndispatched(tasks, names);

  assert.deepEqual(selected, tasks.slice(92));
  assert.equal(selected.length, 8);
  assert.equal(
    inspectEvents(jsonl(usageEvents('You\u2019ve hit your usage limit.'))).usageLimitReached,
    true,
  );
});

await test('Reconciliation rejects unknown, timeout, tool-use, mismatched, and unclassified failures', () => {
  const digest = hash(JSON.stringify(failure));
  const check = (result: Record<string, unknown>, classification: unknown = 'CODEX_USAGE_LIMIT') =>
    assertReconciledFailure(result, digest, digest, audit, classification);

  assert.throws(() => check({ ...failure, status: 'UNKNOWN' }));
  assert.throws(() => check({ ...failure, timedOut: true }));
  assert.throws(() => check({ ...failure, exitCode: null }));
  assert.throws(() => check({ ...failure, exitCode: 2 }));
  assert.throws(() => check(failure, null));
  assert.throws(() => check({ ...failure, sessionReference: 'other-session' }));
  assert.throws(() =>
    assertReconciledFailure(failure, 'wrong', digest, audit, 'CODEX_USAGE_LIMIT'),
  );

  const withTool = inspectEvents(
    jsonl([...usageEvents(), { type: 'item.completed', item: { type: 'command_execution' } }]),
  );
  const genericError = inspectEvents(jsonl(usageEvents('Network error.')));
  const mixedErrors = inspectEvents(
    jsonl([...usageEvents(), { type: 'error', message: 'Network error.' }]),
  );

  for (const other of [withTool, genericError, mixedErrors]) {
    assert.throws(() =>
      assertReconciledFailure({ ...failure, ...other }, digest, digest, other, 'CODEX_USAGE_LIMIT'),
    );
  }
});

await test('Completed invalid responses remain reconcilable without enabling process-failure fallback', () => {
  const completed = inspectEvents(
    jsonl([
      { type: 'thread.started', thread_id: 'SYNTHETIC_COMPLETED_SESSION' },
      { type: 'turn.completed' },
    ]),
  );
  const result = {
    ...completed,
    taskId: 'invalid-response',
    status: 'FAILED',
    timedOut: false,
    exitCode: 0,
  };
  const digest = hash(JSON.stringify(result));

  assertReconciledFailure(result, digest, digest, completed, undefined);

  assert.equal(completed.usageLimitReached, false);
  assert.throws(() =>
    assertReconciledFailure(
      { ...result, exitCode: 1 },
      digest,
      digest,
      completed,
      'CODEX_USAGE_LIMIT',
    ),
  );
});
