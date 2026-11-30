import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  durableText,
  freshRequest,
  httpContracts,
  securityFixture,
  securityHeaders,
  securityToken,
} from '@tests/__fixtures__/security-fixture';
import { operationPaths } from '@/modules/rag/interface/primary/rest/controller';
import { toHttpBody } from '@/modules/rag/interface/primary/rest/http-contract';

await test('TEST-02 auth mendahului parsing, admission dan inference pada seluruh endpoint', async (t) => {
  const state = await securityFixture(t);
  const badTokens = [
    '',
    'Basic ' + securityToken,
    'Bearer wrong-secret',
    `Bearer ${securityToken}suffix`,
    `Bearer  ${securityToken}`,
    `bearer ${securityToken}`,
  ];

  for (const path of [
    '/health/live',
    '/health/ready',
    '/health/inference',
    ...Object.values(operationPaths),
  ]) {
    for (const authorization of badTokens) {
      const response = await state.server.inject({
        method: path.startsWith('/health') ? 'GET' : 'POST',
        url: path,
        headers: {
          authorization,
          'content-type': 'application/json',
          'x-request-id': 'untrusted-id-marker',
        },
        ...(path.startsWith('/health') ? {} : { payload: '{"private-marker":' }),
      });
      const body: unknown = response.json();

      assert.equal(response.statusCode, 401, response.body);
      assert.equal(response.headers['www-authenticate'], 'Bearer');
      assert.ok(httpContracts.error(body));
      assert.equal(body.error.code, 'AUTH_FAILED');
      assert.equal(body.requestId, null);
      assert.equal(body.executionId, null);
      assert.doesNotMatch(response.body, /private-marker|untrusted-id-marker|secret|stack/);
    }
  }

  assert.equal(
    state.requests.embedding.length +
      state.requests.search.length +
      state.requests.generation.length,
    0,
  );
  assert.deepEqual(await state.observations.inspect(), []);

  const rejected = await state.observations.rejected();

  assert.equal(rejected.length, badTokens.length * 7);
  assert.equal(new Set(rejected.map((row) => row.correlation.traceId)).size, rejected.length);
  assert.ok(
    rejected.every(
      (row) => row.data.kind === 'admission_rejected' && row.data.code === 'AUTH_FAILED',
    ),
  );
  assert.doesNotMatch(
    await durableText(state.directory),
    /private-marker|untrusted-id-marker|test02-service-secret|wrong-secret/,
  );
});

await test('TEST-02 auth valid tetap terikat allowed mode dan token yang dikonfigurasi', async (t) => {
  const state = await securityFixture(t, { api: { allowedModes: ['LLM_ONLY'] } });
  const disabled = await securityFixture(t, { api: { token: null } });

  const forbidden = await state.send(state.request);
  const unavailable = await disabled.send(disabled.request);

  assert.equal(forbidden.statusCode, 403);
  assert.equal(unavailable.statusCode, 503);
  assert.equal(state.requests.embedding.length + state.requests.generation.length, 0);
  assert.equal(disabled.requests.embedding.length + disabled.requests.generation.length, 0);
  assert.deepEqual(await state.observations.inspect(), []);
  assert.deepEqual(await disabled.observations.inspect(), []);
});

await test('TEST-02 request tidak dapat menyisipkan domain writes, evaluation labels atau konfigurasi provider', async (t) => {
  const state = await securityFixture(t, { operation: 'normalize' });
  const variants: unknown[] = [];

  for (const mode of ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const) {
    const input = freshRequest(state.request);
    input.mode = mode;
    const body = toHttpBody(input);

    assert.ok(body !== null && typeof body === 'object' && 'payload' in body);
    assert.ok(body.payload !== null && typeof body.payload === 'object');

    for (const field of [
      'profileUpdates',
      'masteryUpdates',
      'expectedRoute',
      'groundTruth',
      'embeddingEndpoint',
      'systemPrompt',
    ]) {
      variants.push({ ...body, payload: { ...body.payload, [field]: 'private-mutation-marker' } });
    }

    variants.push({ ...body, provider: 'attacker-provider' });
    variants.push({ ...body, payload: { ...body.payload, note: 'x'.repeat(5001) } });
  }

  for (const payload of variants) {
    const response = await state.server.inject({
      method: 'POST',
      url: operationPaths.normalize,
      headers: securityHeaders,
      payload: JSON.stringify(payload),
    });
    const body: unknown = response.json();

    assert.equal(response.statusCode, 400, response.body);
    assert.ok(httpContracts.error(body));
    assert.equal(body.error.code, 'INVALID_INPUT');
    assert.equal(body.executionId, null);
    assert.doesNotMatch(response.body, /private-mutation-marker|attacker-provider/);
  }

  const oversized = await state.server.inject({
    method: 'POST',
    url: operationPaths.normalize,
    headers: { ...securityHeaders, 'content-type': 'application/json' },
    payload: 'x'.repeat(1048577),
  });

  assert.equal(oversized.statusCode, 413);
  assert.deepEqual(await state.observations.inspect(), []);
  assert.equal(
    state.requests.embedding.length +
      state.requests.search.length +
      state.requests.generation.length,
    0,
  );
  assert.doesNotMatch(
    await durableText(state.directory),
    /private-mutation-marker|attacker-provider/,
  );
});
