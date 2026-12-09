import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import { readHfConfig } from '@/modules/rag/infrastructure/config/hf-config';
import type { InferenceAttempt } from '@/modules/rag/interface/secondary/inference/hf-inference';
import { createHfInference } from '@/modules/rag/interface/secondary/inference/hf-inference';

await test('adapter memakai fetch HTTP nyata pada fixture loopback, tanpa endpoint HF', async (t) => {
  const payloads: unknown[] = [];
  const fixture = createServer((request, response) => {
    assert.equal(request.method, 'POST');
    assert.equal(request.headers.authorization, 'Bearer fixture-token');

    const chunks: Buffer[] = [];

    request.on('data', (chunk: unknown) => {
      assert.ok(Buffer.isBuffer(chunk));
      chunks.push(chunk);
    });

    request.on('end', () => {
      payloads.push(JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown);
      response.setHeader('content-type', 'application/json');
      response.setHeader('x-request-id', `fixture-${payloads.length}`);

      if (payloads.length === 2) {
        response.statusCode = 429;
        response.setHeader('retry-after', '3');
        response.end('{}');

        return;
      }

      response.end(JSON.stringify([Array<number>(1024).fill(0.25)]));
    });
  });

  t.after(async () => {
    fixture.closeAllConnections();
    await new Promise<void>((resolve, reject) =>
      fixture.close((error) => (error ? reject(error) : resolve())),
    );
  });

  fixture.listen(0, '127.0.0.1');
  await once(fixture, 'listening');

  const address = fixture.address() as AddressInfo;
  const config = readHfConfig({ HF_INFERENCE_ENABLED: 'true', HF_TOKEN: 'fixture-token' });
  const attempts: InferenceAttempt[] = [];

  assert.ok(config);

  const adapter = createHfInference(config, {
    // The production URL stays fixed; only this injected test transport targets loopback.
    fetch: (_url, init) => globalThis.fetch(`http://127.0.0.1:${address.port}`, init),
    onAttempt: (attempt) => {
      attempts.push(attempt);
      return Promise.resolve();
    },
  });

  t.after(() => {
    adapter.close();
  });

  const vectors = await adapter.embedding.embed(['日本語'], 'query', {
    executionId: 'http-fixture',
    signal: new AbortController().signal,
    deadlineAt: new Date(Date.now() + 10000).toISOString(),
  });

  assert.equal(vectors[0]?.dense.length, 1024);
  assert.deepEqual(payloads[0], { inputs: ['日本語'], normalize: true, truncate: false });
  assert.equal(attempts[0]?.providerRequestId, 'fixture-1');

  await assert.rejects(
    adapter.embedding.embed(['second'], 'query', {
      executionId: 'http-fixture-429',
      signal: new AbortController().signal,
      deadlineAt: new Date(Date.now() + 10000).toISOString(),
    }),
    { code: 'RATE_LIMITED', retryAfterMs: 3000 },
  );

  assert.equal(payloads.length, 2);
  assert.equal(attempts.length, 2);
  assert.ok(attempts.every((attempt) => attempt.costUsd === null && attempt.usage === null));
});

await test('real socket disconnect before headers and during body preserves unknown outcome without hidden retry', async (t) => {
  for (const phase of ['FETCH', 'BODY'] as const) {
    await t.test(phase, async (t) => {
      let requests = 0;
      let serverResponse: ServerResponse | undefined;
      const fixture = createServer((request, response) => {
        requests++;

        if (phase === 'FETCH') {
          request.socket.destroy();
        } else {
          serverResponse = response;
          response.setHeader('content-type', 'application/json');
          response.setHeader('x-request-id', 'partial-body');
          response.write('[');
        }
      });

      fixture.listen(0, '127.0.0.1');
      await once(fixture, 'listening');
      t.after(async () => {
        fixture.closeAllConnections();
        await new Promise<void>((resolve) => fixture.close(() => resolve()));
      });

      const address = fixture.address() as AddressInfo;
      const config = readHfConfig({ HF_INFERENCE_ENABLED: 'true', HF_TOKEN: 'fixture-token' });
      const attempts: InferenceAttempt[] = [];

      assert.ok(config);

      const adapter = createHfInference(config, {
        fetch: async (_url, init) => {
          const response = await globalThis.fetch(`http://127.0.0.1:${address.port}`, init);

          // Drop the socket only once the real client has received the response headers.
          serverResponse?.destroy();

          return response;
        },
        onAttempt: (attempt) => {
          attempts.push(attempt);

          return Promise.resolve();
        },
      });
      t.after(() => adapter.close());

      await assert.rejects(
        adapter.embedding.embed(['query'], 'query', {
          executionId: 'socket-fixture',
          signal: new AbortController().signal,
          deadlineAt: new Date(Date.now() + 10000).toISOString(),
        }),
        { code: 'PROVIDER_UNAVAILABLE' },
      );

      assert.equal(requests, 1);
      assert.equal(attempts.length, 1);
      assert.equal(attempts[0]?.httpStatus, phase === 'FETCH' ? null : 200);
      assert.deepEqual(attempts[0]?.transportFailure, { phase, code: 'UND_ERR_SOCKET' });
      assert.equal(attempts[0]?.remoteOutcome, 'unknown');
      assert.equal(attempts[0]?.costUsd, null);
      assert.equal(attempts[0]?.usage, null);
      assert.doesNotMatch(
        JSON.stringify(attempts),
        /fixture-token|127\.0\.0\.1|socket-fixture-private/,
      );
    });
  }
});
