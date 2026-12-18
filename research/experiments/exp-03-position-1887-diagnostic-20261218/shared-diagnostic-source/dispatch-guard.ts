import assert from 'node:assert/strict';
import { OPENAI_ENDPOINT } from '@/modules/rag/infrastructure/config/openai-config';

export function singleDispatch(
  expectedBody: unknown,
  beforeDispatch: () => Promise<void>,
  nativeFetch: typeof fetch = globalThis.fetch,
): typeof fetch {
  let consumed = false;

  return async (input, init) => {
    const url = input instanceof Request ? input.url : String(input);

    assert.equal(url, OPENAI_ENDPOINT, 'Only the frozen OpenAI endpoint is allowed');
    assert.equal(init?.method, 'POST');
    assert.equal(init.redirect, 'error');
    assert.ok(typeof init.body === 'string');
    assert.deepEqual(JSON.parse(init.body), expectedBody, 'Provider payload drift');
    assert.equal(consumed, false, 'Only one diagnostic provider call is authorized');

    consumed = true;
    await beforeDispatch();

    return nativeFetch(input, init);
  };
}
