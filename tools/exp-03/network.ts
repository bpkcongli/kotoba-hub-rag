import assert from 'node:assert/strict';

export async function withoutProviderNetwork<T>(work: () => Promise<T>): Promise<T> {
  const original = globalThis.fetch;
  let denied = 0;

  globalThis.fetch = (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input));

    if (!['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)) {
      denied++;

      return Promise.reject(new Error('Provider network prohibited during preflight'));
    }

    return original(input, { ...init, redirect: 'error' });
  };

  try {
    const result = await work();

    assert.equal(denied, 0, 'Preflight attempted provider network');

    return result;
  } finally {
    globalThis.fetch = original;
  }
}
