import assert from 'node:assert/strict';
import { test } from 'node:test';
import { reconcileMainSlots } from './export.ts';
import { createMainRuntimePlan } from './runtime.ts';

void test('partial export retains all 2400 operations/1800 parents, failure, uncertain and untouched slots', async () => {
  const plan = await createMainRuntimePlan(
    {
      runId: 'synthetic-export',
      seed: 'synthetic-export',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    { synthetic: true },
  );
  const first = plan.slots[0];
  const second = plan.slots[1];

  assert.ok(first && second);

  const begin = {
    kind: 'BEGIN' as const,
    requestId: first.requestId,
    startedAt: plan.options.createdAt,
    requestSha256: 'a'.repeat(64),
    reservation: { openai: 100, hf: null, judge: null, other: null },
  };
  const result = reconcileMainSlots(plan, [
    begin,
    {
      kind: 'TERMINAL',
      requestId: first.requestId,
      result: {
        outcome: 'FAILED',
        charges: { openai: 100, hf: null, judge: null, other: null },
        body: null,
      },
    },
    { ...begin, requestId: second.requestId },
  ]);

  assert.equal(result.operations.length, 2400);
  assert.equal(result.parents.length, 1800);
  assert.equal(result.operations[0]?.status, 'FAILED');
  assert.equal(result.operations[1]?.status, 'UNKNOWN');
  assert.equal(result.operations.filter((row) => row.status === 'NOT_EXECUTED').length, 2398);
  assert.equal(result.operations[0]?.result?.charges.hf, null);
});
