import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withoutProviderNetwork } from './network.ts';

void test('preflight blocks external fetch, rejects even caught attempts and restores fetch', async () => {
  const original = globalThis.fetch;
  let forwarded = 0;

  globalThis.fetch = (_input, init) => {
    forwarded++;

    assert.equal(init?.redirect, 'error', 'Local redirect must never escape to a provider');

    return Promise.resolve(new Response('{}'));
  };

  const fake = globalThis.fetch;

  try {
    await withoutProviderNetwork(async () => {
      await fetch('http://127.0.0.1:6333/collections');
    });

    assert.equal(forwarded, 1);
    assert.equal(globalThis.fetch, fake);

    await assert.rejects(
      withoutProviderNetwork(async () => {
        await assert.rejects(fetch('https://api.openai.com/v1/responses'), /prohibited/u);
      }),
      /attempted provider network/u,
    );

    assert.equal(forwarded, 1);
    assert.equal(globalThis.fetch, fake);
  } finally {
    globalThis.fetch = original;
  }
});
