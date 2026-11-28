import { createHash } from 'node:crypto';
import type { RetrievalFilter } from '@/modules/knowledge/application/public';
import type { QdrantConfig } from '@/modules/knowledge/application/public';
import {
  checkCollection,
  parseKnowledgePayload,
  QDRANT_VERSION,
  readQdrantConfig,
  StoreError,
  validateEmbeddingBatch,
} from '@/modules/knowledge/application/public';
import type { RetrievalConfig } from '@/modules/rag/application/models/retrieval-config';
import type { RetrieverPort } from '@/modules/rag/application/ports/inference';
import type { RetrievedEvidence, ScoreType } from '@/modules/rag/domain/models/retrieval';
import { RetrievalError } from '@/modules/rag/domain/models/retrieval';
import { matchesCandidateScope } from '@/modules/rag/domain/services/candidate-scope';
import { fuseRanks, rankedHit } from '@/modules/rag/domain/services/ranking';
import { retrievalConfig } from '@/modules/rag/infrastructure/config/retrieval';
import { readProviderJson } from '@/modules/rag/interface/secondary/inference/provider-json';
import { knowledgeFilter } from '@/modules/rag/interface/secondary/qdrant/knowledge-filter';
import type { Clock } from '@/shared/clock';
import { systemClock } from '@/shared/system-clock';

export const object = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export interface QdrantRetriever extends RetrieverPort {
  close(): void;
}

export function createQdrantRetriever(
  config: RetrievalConfig,
  qdrantConfig: QdrantConfig,
  dependencies: { readonly fetch?: typeof globalThis.fetch; readonly clock?: Clock } = {},
): QdrantRetriever {
  const settings = retrievalConfig(config.index, {
    RETRIEVAL_CANDIDATE_LIMIT: String(config.candidateLimit),
    RETRIEVAL_LIMIT: String(config.limit),
    RETRIEVAL_MAX_CONCURRENCY: String(config.maxConcurrency),
    RETRIEVAL_TIMEOUT_MS: String(config.timeoutMs),
    RETRIEVAL_MAX_RESPONSE_BYTES: String(config.maxResponseBytes),
  });
  const qdrant = readQdrantConfig({
    QDRANT_ENABLED: 'true',
    QDRANT_URL: qdrantConfig.url,
    QDRANT_API_KEY: qdrantConfig.apiKey,
    QDRANT_TIMEOUT_MS: String(qdrantConfig.timeoutMs),
  });

  if (!qdrant) {
    throw new RetrievalError('DEPENDENCY_ERROR');
  }

  const index = settings.index;
  const fetcher = dependencies.fetch ?? globalThis.fetch;
  const clock = dependencies.clock ?? systemClock;
  const lifetime = new AbortController();
  let active = 0;

  return {
    close: () => lifetime.abort(),
    async retrieve(vector, filter, limit, context) {
      // Snapshot before any await: filter/vector/config may be shared by both mode callers.
      filter = structuredClone(filter);
      vector = structuredClone(vector);
      context = {
        executionId: context.executionId,
        deadlineAt: context.deadlineAt,
        signal: context.signal,
      };
      let queryVector;
      let hardFilter;

      try {
        hardFilter = knowledgeFilter(filter, index);
        queryVector = validateEmbeddingBatch([vector], 1, index.retrievalProfile)[0];
      } catch {
        throw new RetrievalError('INVALID_INPUT');
      }

      if (
        !queryVector ||
        !Number.isSafeInteger(limit) ||
        limit < 1 ||
        limit > settings.candidateLimit ||
        (filter.contentType === 'EVALUATION_CONTEXT' && (limit < 2 || settings.candidateLimit < 2))
      ) {
        throw new RetrievalError('INVALID_INPUT');
      }

      const budget = Math.min(
        settings.timeoutMs,
        qdrant.timeoutMs,
        Date.parse(context.deadlineAt) - clock.now().getTime(),
      );

      if (
        context.signal.aborted ||
        lifetime.signal.aborted ||
        !Number.isFinite(budget) ||
        budget <= 0
      ) {
        throw new RetrievalError('TIMEOUT');
      }

      if (active >= settings.maxConcurrency) {
        throw new RetrievalError('CAPACITY_LIMIT');
      }

      const controller = new AbortController();
      const signal = AbortSignal.any([controller.signal, context.signal, lifetime.signal]);
      const timer = setTimeout(() => controller.abort(), budget);
      const started = clock.monotonicMs();
      const collection = encodeURIComponent(index.physicalCollection);
      active++;

      async function request(path: string, body?: unknown): Promise<unknown> {
        if (signal.aborted || clock.monotonicMs() - started >= budget) {
          throw new RetrievalError('TIMEOUT');
        }

        const response = await fetcher(`${qdrant?.url ?? ''}${path}`, {
          method: body === undefined ? 'GET' : 'POST',
          redirect: 'error',
          signal,
          headers: {
            'content-type': 'application/json',
            ...(qdrant?.apiKey === undefined ? {} : { 'api-key': qdrant.apiKey }),
          },
          ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        });

        if (!response.ok) {
          void response.body?.cancel().catch(() => undefined);
          throw new RetrievalError('DEPENDENCY_ERROR');
        }

        try {
          return await readProviderJson(response, settings.maxResponseBytes, signal);
        } catch {
          throw new RetrievalError(signal.aborted ? 'TIMEOUT' : 'INVALID_RESPONSE');
        }
      }

      function branch(
        value: unknown,
        scoreType: ScoreType,
        scope: RetrievalFilter = filter,
        branchLimit = settings.candidateLimit,
      ): readonly RetrievedEvidence[] {
        if (!object(value) || !Array.isArray(value.points) || value.points.length > branchLimit) {
          throw new RetrievalError('INVALID_RESPONSE');
        }

        const ids = new Set<string>();
        const chunks = new Set<string>();
        let previousScore = Infinity;

        return value.points.map((raw: unknown, position) => {
          if (
            !object(raw) ||
            typeof raw.score !== 'number' ||
            !Number.isFinite(raw.score) ||
            raw.score > previousScore
          ) {
            throw new RetrievalError('INVALID_RESPONSE');
          }

          const id =
            typeof raw.id === 'number' && Number.isSafeInteger(raw.id) && raw.id >= 0
              ? String(raw.id)
              : typeof raw.id === 'string' &&
                  /^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$/.test(
                    raw.id,
                  )
                ? raw.id.toLowerCase()
                : null;

          if (id === null || ids.has(id)) {
            throw new RetrievalError('INVALID_RESPONSE');
          }

          const payload = parseKnowledgePayload(raw.payload);
          const candidate: RetrievedEvidence = {
            pointId: id,
            chunkId: payload.chunk_id,
            sourceId: payload.source_id,
            text: payload.text,
            score: raw.score,
            scoreType,
            rank: position + 1,
            parentId: payload.parent_id,
            skillCodes: [...payload.skill_codes],
            jlptLevel: payload.jlpt_level,
            locale: payload.locale,
            lessonSlug: payload.lesson_slug,
            unitSlug: payload.unit_slug,
            trackSlug: payload.track_slug,
            contentChecksum: payload.content_checksum,
            tokenCount: payload.token_count,
            ...(payload.rubric ? { rubric: payload.rubric } : {}),
          };

          if (
            chunks.has(payload.chunk_id) ||
            !matchesCandidateScope(candidate, scope) ||
            payload.chunk_id.length > 200 ||
            payload.corpus_version !== index.corpusVersion ||
            payload.embedding_config_id !== index.embeddingConfigId ||
            payload.embedding_revision !== index.embeddingModelRevision ||
            createHash('sha256').update(payload.text).digest('hex') !== payload.content_checksum
          ) {
            throw new RetrievalError('INVALID_RESPONSE');
          }

          ids.add(id);
          chunks.add(payload.chunk_id);
          previousScore = raw.score;

          return candidate;
        });
      }

      const work = (async () => {
        try {
          const root = await request('/');
          if (!object(root) || root.version !== QDRANT_VERSION) {
            throw new RetrievalError('INCOMPATIBLE_INDEX');
          }

          const collections = await request('/collections');
          if (
            !object(collections) ||
            !object(collections.result) ||
            !Array.isArray(collections.result.collections) ||
            !collections.result.collections.some(
              (item: unknown) => object(item) && item.name === index.physicalCollection,
            )
          ) {
            throw new RetrievalError('INCOMPATIBLE_INDEX');
          }

          const info = await request(`/collections/${collection}`);
          if (
            !object(info) ||
            !object(info.result) ||
            info.result.status === 'red' ||
            info.result.optimizer_status !== 'ok'
          ) {
            throw new RetrievalError('INCOMPATIBLE_INDEX');
          }

          checkCollection(info.result, index, true);

          const base = {
            filter: hardFilter,
            limit: settings.candidateLimit,
            with_payload: true,
            with_vector: false,
          };
          const denseSearch = {
            ...base,
            query: [...queryVector.dense],
            using: 'dense',
            params: { hnsw_ef: 128, exact: false },
          };

          if (filter.contentType === 'EVALUATION_CONTEXT') {
            const rubricScope: RetrievalFilter = { ...filter, contentType: 'RUBRIC' };
            const syllabusScope: RetrievalFilter = {
              published: true,
              corpusVersion: filter.corpusVersion,
              targetLevel: filter.targetLevel,
              skillCodes: filter.skillCodes,
            };
            // The syllabus branch shares locale but has no rubric policy gate.
            const syllabusFilter = {
              must: [
                knowledgeFilter(syllabusScope, index),
                { key: 'locale', match: { value: filter.language ?? '' } },
              ],
            };
            const rubricFilter = knowledgeFilter(rubricScope, index);
            const branchSearches = (using: 'dense' | 'sparse') => {
              const query =
                using === 'dense'
                  ? [...queryVector.dense]
                  : {
                      indices: [...(queryVector.sparse?.indices ?? [])],
                      values: [...(queryVector.sparse?.values ?? [])],
                    };

              return [
                {
                  ...base,
                  query,
                  using,
                  filter: rubricFilter,
                  limit: 1,
                  ...(using === 'dense' ? { params: { hnsw_ef: 128, exact: false } } : {}),
                },
                {
                  ...base,
                  query,
                  using,
                  filter: syllabusFilter,
                  limit: settings.candidateLimit - 1,
                  ...(using === 'dense' ? { params: { hnsw_ef: 128, exact: false } } : {}),
                },
              ];
            };

            if (index.retrievalProfile === 'HYBRID' && !queryVector.sparse) {
              throw new RetrievalError('INVALID_INPUT');
            }

            const searches = [
              ...branchSearches('dense'),
              ...(index.retrievalProfile === 'HYBRID' ? branchSearches('sparse') : []),
            ];
            const result = await request(`/collections/${collection}/points/query/batch`, {
              searches,
            });

            if (
              !object(result) ||
              !Array.isArray(result.result) ||
              result.result.length !== searches.length
            ) {
              throw new RetrievalError('INVALID_RESPONSE');
            }

            const branchResults = result.result;
            const merge = (
              guide: readonly RetrievedEvidence[],
              syllabus: readonly RetrievedEvidence[],
            ) => {
              const rows = [...guide, ...syllabus];

              if (
                new Set(rows.map((row) => row.pointId)).size !== rows.length ||
                new Set(rows.map((row) => row.chunkId)).size !== rows.length
              ) {
                throw new RetrievalError('INVALID_RESPONSE');
              }

              return rows
                .sort(
                  (left, right) =>
                    right.score - left.score || left.pointId.localeCompare(right.pointId),
                )
                .map((row, position) => ({ ...row, rank: position + 1 }));
            };
            const readPair = (offset: number, scoreType: ScoreType) => {
              const guide = branch(branchResults[offset], scoreType, rubricScope, 1);
              const syllabus = branch(
                branchResults[offset + 1],
                scoreType,
                syllabusScope,
                settings.candidateLimit - 1,
              );

              if (syllabus.some((row) => row.locale !== filter.language)) {
                throw new RetrievalError('INVALID_RESPONSE');
              }

              return merge(guide, syllabus);
            };
            const dense = readPair(0, 'cosine');
            const sparse = index.retrievalProfile === 'HYBRID' ? readPair(2, 'sparse_dot') : null;
            const ranked = sparse ? fuseRanks(dense, sparse, settings.candidateLimit * 2) : dense;
            const guide = ranked.find((row) => row.rubric !== undefined);
            let candidates = ranked.slice(0, limit);

            if (guide && !candidates.some((row) => row.chunkId === guide.chunkId)) {
              candidates = merge(candidates.slice(0, limit - 1), [guide]);
            }

            return {
              candidates,
              dense: dense.map(rankedHit),
              sparse: sparse?.map(rankedHit) ?? null,
            };
          }

          if (index.retrievalProfile === 'DENSE') {
            const result = await request(`/collections/${collection}/points/query`, denseSearch);
            if (!object(result)) {
              throw new RetrievalError('INVALID_RESPONSE');
            }

            const dense = branch(result.result, 'cosine');

            return { candidates: dense.slice(0, limit), dense: dense.map(rankedHit), sparse: null };
          }

          const sparseVector = queryVector.sparse;
          if (!sparseVector) {
            throw new RetrievalError('INVALID_INPUT');
          }

          const result = await request(`/collections/${collection}/points/query/batch`, {
            searches: [
              denseSearch,
              {
                ...base,
                query: { indices: [...sparseVector.indices], values: [...sparseVector.values] },
                using: 'sparse',
              },
            ],
          });

          if (!object(result) || !Array.isArray(result.result) || result.result.length !== 2) {
            throw new RetrievalError('INVALID_RESPONSE');
          }

          const dense = branch(result.result[0], 'cosine');
          const sparse = branch(result.result[1], 'sparse_dot');

          return {
            candidates: fuseRanks(dense, sparse, limit),
            dense: dense.map(rankedHit),
            sparse: sparse.map(rankedHit),
          };
        } finally {
          active--;
        }
      })();

      let onAbort = (): void => undefined;
      const aborted = new Promise<never>((_resolve, reject) => {
        onAbort = () => reject(new RetrievalError('TIMEOUT'));
        signal.addEventListener('abort', onAbort, { once: true });
        if (signal.aborted) {
          onAbort();
        }
      });

      try {
        const result = await Promise.race([work, aborted]);
        if (signal.aborted || clock.monotonicMs() - started >= budget) {
          throw new RetrievalError('TIMEOUT');
        }

        return result;
      } catch (error) {
        if (signal.aborted) {
          throw new RetrievalError('TIMEOUT');
        }

        if (error instanceof RetrievalError) {
          throw error;
        }

        if (error instanceof StoreError) {
          throw new RetrievalError(
            error.code === 'INCOMPATIBLE_INDEX' || error.code === 'INVALID_MANIFEST'
              ? 'INCOMPATIBLE_INDEX'
              : 'INVALID_RESPONSE',
          );
        }

        throw new RetrievalError('DEPENDENCY_ERROR');
      } finally {
        clearTimeout(timer);
        signal.removeEventListener('abort', onAbort);
        controller.abort();
      }
    },
  };
}
