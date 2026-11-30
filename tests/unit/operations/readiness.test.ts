import assert from 'node:assert/strict';
import { test } from 'node:test';
import { info, manifest } from '@tests/__fixtures__/retrieval-fixture';
import { createIndexReadinessProbe } from '@/modules/knowledge/interface/secondary/qdrant/readiness';

await test('OPS-01 index readiness deduplicates concurrent bounded metadata probes without inference', async (t) => {
  const index = manifest();
  let calls = 0;
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  t.mock.method(globalThis, 'fetch', async (url: string, options: RequestInit) => {
    calls++;

    assert.ok(url.startsWith(`http://qdrant:6333/collections/${index.physicalCollection}`));
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal);
    assert.deepEqual(options.headers, {
      'api-key': 'private-key',
      'Content-Type': 'application/json',
    });

    await gate;

    return Response.json({
      result: url.endsWith('/points/count')
        ? { count: index.expectedPointCount }
        : { ...info(index), points_count: 0 },
    });
  });
  const probe = createIndexReadinessProbe(
    { url: 'http://qdrant:6333', timeoutMs: 100, apiKey: 'private-key' },
    index,
  );

  const first = probe();
  const second = probe();

  assert.equal(first, second);

  release();
  await Promise.all([first, second]);

  assert.equal(calls, 2);

  await probe();

  assert.equal(calls, 4);
});

await test('OPS-01 index readiness maps missing collection/auth/count/metadata/outage to safe codes', async (t) => {
  const index = manifest();
  const probe = createIndexReadinessProbe({ url: 'http://qdrant:6333', timeoutMs: 20 }, index);
  const cases: [Response | Error, string][] = [
    [new Response('private-body', { status: 404 }), 'COLLECTION_NOT_FOUND'],
    [new Response('private-body', { status: 401 }), 'QDRANT_AUTH_FAILED'],
    [new Response('private-body', { status: 503 }), 'QDRANT_NOT_READY'],
    [Response.json({ result: { count: 0 } }), 'INDEX_COUNT_MISMATCH'],
    [
      Response.json({ result: { ...info(index), config: {}, points_count: 2 } }),
      'INDEX_METADATA_MISMATCH',
    ],
    [new Response('x'.repeat(65537)), 'INDEX_METADATA_INVALID'],
    [new Error('private-secret-in-network-error'), 'QDRANT_PROBE_FAILED'],
  ];

  for (const [result, code] of cases) {
    t.mock.method(globalThis, 'fetch', (url: string) =>
      code === 'INDEX_COUNT_MISMATCH' && !url.endsWith('/points/count')
        ? Promise.resolve(Response.json({ result: info(index) }))
        : result instanceof Error
          ? Promise.reject(result)
          : Promise.resolve(result),
    );

    await assert.rejects(probe(), (error: unknown) => {
      assert.ok(error instanceof Error && 'code' in error);
      assert.equal(error.code, code);
      assert.doesNotMatch(error.message, /private/);

      return true;
    });
  }
});
