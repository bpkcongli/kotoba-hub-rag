import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OPENAI_ENDPOINT } from '@/modules/rag/infrastructure/config/openai-config';
import { singleDispatch } from './dispatch-guard.ts';

await test('durable authorization precedes a single call, including concurrent attempts', async () => {
  const sequence: string[] = [];
  const guarded = singleDispatch(
    { model: 'fixture' },
    async () => {
      sequence.push('DURABLE_BEGIN');
      await Promise.resolve();
    },
    () => {
      sequence.push('FETCH');

      return Promise.resolve(new Response('{}'));
    },
  );
  const init = { method: 'POST', redirect: 'error' as const, body: '{"model":"fixture"}' };

  const results = await Promise.allSettled([
    guarded(OPENAI_ENDPOINT, init),
    guarded(OPENAI_ENDPOINT, init),
  ]);

  assert.deepEqual(sequence, ['DURABLE_BEGIN', 'FETCH']);
  assert.equal(results.filter((result) => result.status === 'fulfilled').length, 1);
  assert.equal(results.filter((result) => result.status === 'rejected').length, 1);
});

await test('endpoint, body drift, and failed durable admission prevent provider dispatch', async () => {
  let calls = 0;
  const guarded = singleDispatch(
    { model: 'fixture' },
    () => Promise.reject(new Error('Admission failed')),
    () => {
      calls++;

      return Promise.resolve(new Response('{}'));
    },
  );
  const init = { method: 'POST', redirect: 'error' as const, body: '{"model":"fixture"}' };

  await assert.rejects(guarded('https://example.com', init));
  await assert.rejects(guarded(OPENAI_ENDPOINT, { ...init, body: '{"model":"changed"}' }));
  await assert.rejects(guarded(OPENAI_ENDPOINT, init), /Admission failed/);
  await assert.rejects(guarded(OPENAI_ENDPOINT, init), /Only one/);

  assert.equal(calls, 0);
});
