import type { QdrantConfig } from '@/modules/knowledge/application/connection-settings';
import { checkCollection } from '@/modules/knowledge/application/index-compatibility';
import type { IndexManifest } from '@/modules/knowledge/application/index-manifest';

export class IndexReadinessError extends Error {
  readonly code: string;

  constructor(code: string) {
    super(code);
    this.name = 'IndexReadinessError';
    this.code = code;
  }
}

// Read-only, bounded metadata probe. No vectors, scroll, search, inference, or retry.
export function createIndexReadinessProbe(config: QdrantConfig, manifest: IndexManifest) {
  let pending: Promise<void> | null = null;

  async function inspect(): Promise<void> {
    const signal = AbortSignal.timeout(Math.min(config.timeoutMs, 5000));

    try {
      const collectionUrl = `${config.url}/collections/${encodeURIComponent(manifest.physicalCollection)}`;
      const headers = {
        ...(config.apiKey ? { 'api-key': config.apiKey } : {}),
        'Content-Type': 'application/json',
      };

      async function request(url: string, options: RequestInit = {}): Promise<unknown> {
        const response = await fetch(url, { ...options, headers, signal, redirect: 'error' });

        if (!response.ok) {
          await response.body?.cancel();
          throw new IndexReadinessError(
            response.status === 404
              ? 'COLLECTION_NOT_FOUND'
              : response.status === 401 || response.status === 403
                ? 'QDRANT_AUTH_FAILED'
                : 'QDRANT_NOT_READY',
          );
        }

        const reader = response.body?.getReader();
        const chunks: Uint8Array[] = [];
        let size = 0;

        if (!reader) {
          throw new IndexReadinessError('INDEX_METADATA_INVALID');
        }

        try {
          for (;;) {
            const { done, value } = await reader.read();

            if (done) {
              break;
            }

            size += value.byteLength;
            if (size > 65536) {
              throw new IndexReadinessError('INDEX_METADATA_INVALID');
            }

            chunks.push(value);
          }
        } finally {
          await reader.cancel();
        }

        const body: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if (!body || typeof body !== 'object' || !('result' in body)) {
          throw new IndexReadinessError('INDEX_METADATA_INVALID');
        }

        return body.result;
      }

      const info = await request(collectionUrl);
      checkCollection(info, manifest, true);

      if (
        !info ||
        typeof info !== 'object' ||
        !('status' in info) ||
        !['green', 'yellow', 'grey'].includes(String(info.status)) ||
        !('optimizer_status' in info) ||
        info.optimizer_status !== 'ok'
      ) {
        throw new IndexReadinessError('INDEX_NOT_READY');
      }

      const count = await request(`${collectionUrl}/points/count`, {
        method: 'POST',
        body: JSON.stringify({ exact: true }),
      });

      if (
        !count ||
        typeof count !== 'object' ||
        !('count' in count) ||
        count.count !== manifest.expectedPointCount
      ) {
        throw new IndexReadinessError('INDEX_COUNT_MISMATCH');
      }
    } catch (error) {
      if (error instanceof IndexReadinessError) {
        throw error;
      }

      throw new IndexReadinessError(
        error instanceof Error && error.name === 'StoreError'
          ? 'INDEX_METADATA_MISMATCH'
          : 'QDRANT_PROBE_FAILED',
      );
    }
  }

  return (): Promise<void> => {
    pending ??= inspect().finally(() => {
      pending = null;
    });

    return pending;
  };
}
