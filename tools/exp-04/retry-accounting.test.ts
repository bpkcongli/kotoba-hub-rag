import assert from 'node:assert/strict';
import { test } from 'node:test';

import { summarizeCalls, type OnlineCall } from './retry-accounting.ts';

function fixture(): OnlineCall[] {
  return [
    { attemptId: 'llm', mode: 'LLM_ONLY', totalTokens: null, costUsd: null },
    { attemptId: 'original', mode: 'SINGLE_STAGE', totalTokens: null, costUsd: null },
    { attemptId: 'retry', mode: 'SINGLE_STAGE', totalTokens: 100, costUsd: 1 },
    { attemptId: 'secondary', mode: 'SINGLE_STAGE', totalTokens: 30, costUsd: 0.3 },
    { attemptId: 'other-failure', mode: 'SINGLE_STAGE', totalTokens: 50, costUsd: 0.5 },
    { attemptId: 'adaptive', mode: 'ADAPTIVE', totalTokens: 200, costUsd: 2 },
  ];
}

void test('all-attempt accounting withholds totals when the failed call has unknown usage', () => {
  const result = summarizeCalls(fixture());
  const single = result.find((row) => row.mode === 'SINGLE_STAGE');

  assert.equal(single?.tokens.total, null);
  assert.equal(single?.cost.total, null);
  assert.equal(single?.tokens.knownSubtotal, 180);
  assert.equal(single?.tokens.unknownCalls, 1);
});

void test('slot substitution excludes original and secondary, keeping primary retry once and other failures', () => {
  const calls = fixture();
  const original = structuredClone(calls);

  const result = summarizeCalls(calls, ['original', 'secondary']);
  const single = result.find((row) => row.mode === 'SINGLE_STAGE');

  assert.equal(single?.calls, 2);
  assert.equal(single?.tokens.total, 150);
  assert.equal(single?.tokens.meanPerScheduledParent, 150 / 600);
  assert.equal(single?.cost.total, 1.5);
  assert.equal(single?.cost.meanPerScheduledParent, 1.5 / 600);
  assert.deepEqual(calls, original);
  assert.deepEqual(
    result.find((row) => row.mode === 'LLM_ONLY'),
    summarizeCalls(calls).find((row) => row.mode === 'LLM_ONLY'),
  );
  assert.deepEqual(
    result.find((row) => row.mode === 'ADAPTIVE'),
    summarizeCalls(calls).find((row) => row.mode === 'ADAPTIVE'),
  );
});

void test('another missing call stays unknown instead of being zero-filled', () => {
  const calls = fixture();
  calls.push({ attemptId: 'unknown-2', mode: 'SINGLE_STAGE', totalTokens: null, costUsd: null });

  const single = summarizeCalls(calls, ['original', 'secondary']).find(
    (row) => row.mode === 'SINGLE_STAGE',
  );

  assert.equal(single?.tokens.total, null);
  assert.equal(single?.cost.total, null);
});

void test('duplicate calls, missing exclusion, negative cost and incomplete modes fail closed', () => {
  const calls = fixture();
  const first = calls[0];
  assert.ok(first);

  assert.throws(() => summarizeCalls([...calls, first], ['original']), /Duplicate/);
  assert.throws(() => summarizeCalls(calls, ['not-present']));
  assert.throws(() => summarizeCalls(calls, ['original', 'original']), /Duplicate exclusion/);
  assert.throws(
    () => summarizeCalls([...calls, { ...first, attemptId: 'bad', costUsd: -1 }]),
    /Invalid/,
  );
  assert.throws(
    () => summarizeCalls(calls.filter((row) => row.mode !== 'ADAPTIVE')),
    /Missing calls/,
  );
});
