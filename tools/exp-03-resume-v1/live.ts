import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { parseEnv } from 'node:util';
import { createApplication } from '@/app';
import { readConfig } from '@/bootstrap/config';
import { checkMountedRuntime } from '@/bootstrap/deployment-check';
import { readGradingBundle } from '@/bootstrap/grading-config';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { readQdrantConfig } from '@/modules/knowledge/application/connection-settings';
import { HF_IDENTITY } from '@/modules/knowledge/application/inference-identity';
import { createKnowledgeModule } from '@/modules/knowledge/infrastructure/di/index';
import { readDeepPolicy } from '@/modules/rag/application/pipelines/deep-config';
import { readEvidencePolicy } from '@/modules/rag/application/pipelines/evidence';
import { readRouterPolicy } from '@/modules/rag/application/pipelines/router';
import { readContextConfig } from '@/modules/rag/infrastructure/config/context';
import { readHfConfig } from '@/modules/rag/infrastructure/config/hf-config';
import {
  OPENAI_ENDPOINT,
  readOpenAiConfig,
} from '@/modules/rag/infrastructure/config/openai-config';
import { readRetrievalConfig } from '@/modules/rag/infrastructure/config/retrieval';
import { systemClock } from '@/shared/system-clock';
import { finalPaths } from '../exp-02/finalize.ts';
import { jsonHash } from '../exp-03/provenance.ts';

export const RESUME_OBSERVATION_DIRECTORY =
  'artifacts/exp-03/exp-03-main-v1-financial-retry-v1/ledger';

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function assertResumeSnapshotMatchesFrozen(snapshot: unknown, frozen: unknown): void {
  assert.ok(isRecord(snapshot) && isRecord(snapshot.app), 'Resume app snapshot required');
  assert.ok(isRecord(frozen) && isRecord(frozen.app), 'Frozen app snapshot required');
  assert.equal(
    frozen.app.observationDirectory,
    'artifacts/exp-03/exp-03-main-v1/ledger',
    'Original observation directory must remain frozen',
  );
  assert.equal(
    snapshot.app.observationDirectory,
    RESUME_OBSERVATION_DIRECTORY,
    'Resume writes must use the separate observation directory',
  );

  const normalized = {
    ...snapshot,
    app: { ...snapshot.app, observationDirectory: frozen.app.observationDirectory },
  };

  assert.deepEqual(normalized, frozen, 'Resume effective config differs from frozen config');
}

export async function loadResumeConfiguration(credentials?: Readonly<Record<string, string>>) {
  const env = { ...(credentials ?? parseEnv(await readFile('.env', 'utf8'))) };

  Object.assign(env, {
    API_SERVICE_TOKEN: randomBytes(32).toString('hex'),
    OBSERVATION_DIRECTORY: RESUME_OBSERVATION_DIRECTORY,
    API_MAX_CONCURRENT: '1',
    API_MAX_DEADLINE_MS: '120000',
    API_CORPUS_VERSION: 'uc-02-rubric-v3',
    API_ALLOWED_MODES: 'LLM_ONLY,SINGLE_STAGE,ADAPTIVE',
    HF_INFERENCE_ENABLED: 'true',
    OPENAI_ENABLED: 'true',
    QDRANT_ENABLED: 'true',
    RETRIEVAL_ENABLED: 'true',
    RETRIEVAL_INDEX_MANIFEST: 'research/indexing/data-03-v2/rubric-index-manifest.json',
    ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v3',
    ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT: '1',
    ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: '1',
    ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: 'DISABLED',
    ADAPTIVE_REWRITE_ENABLED: 'false',
    ADAPTIVE_RERANK_POOL_LIMIT: '10',
    PIPELINE_MAX_PROVIDER_RETRIES: '0',
    PIPELINE_MAX_SCHEMA_RETRIES: '0',
    PIPELINE_MAX_TOTAL_RETRIES: '0',
    UC02_RUBRIC_BUNDLE: 'research/rubrics/uc-02-v3/bundle.json',
    UC02_RUBRIC_BUNDLE_SHA256: 'e437414b83779a496a2f937174db96f199c1e1b84cfe77dace94e4e618d02adf',
  });

  if (env.QDRANT_API_KEY === '') delete env.QDRANT_API_KEY;

  const config = readConfig(env);
  const hf = readHfConfig(env);
  const qdrant = readQdrantConfig(env);
  const openAi = readOpenAiConfig(env);
  const retrieval = await readRetrievalConfig(env);
  const rubric = await readGradingBundle(env);

  assert.ok(hf && qdrant && openAi && retrieval && rubric, 'All main dependencies required');
  assert.ok(['127.0.0.1', 'localhost', '::1'].includes(config.host), 'Loopback only');

  const context = readContextConfig(env, openAi);
  const evidence = readEvidencePolicy(env);
  const router = readRouterPolicy(env);
  const deep = readDeepPolicy(env);
  const execution = readExecutionPolicy(env);
  const snapshot = {
    app: { ...config, api: { ...config.api, token: 'REDACTED_CONFIGURED' } },
    hf: { ...hf, token: 'REDACTED_CONFIGURED' },
    qdrant: { ...qdrant, ...(qdrant.apiKey ? { apiKey: 'REDACTED_CONFIGURED' } : {}) },
    openAi: { ...openAi, apiKey: 'REDACTED_CONFIGURED' },
    retrieval,
    context,
    evidence,
    router,
    deep,
    execution,
    rubric: { path: env.UC02_RUBRIC_BUNDLE, sha256: env.UC02_RUBRIC_BUNDLE_SHA256 },
    providers: { hf: HF_IDENTITY, openAiEndpoint: OPENAI_ENDPOINT },
  };
  const approved: unknown = JSON.parse(await readFile(finalPaths.config, 'utf8'));

  assert.ok(approved && typeof approved === 'object' && 'runtimeConfiguration' in approved);
  assertResumeSnapshotMatchesFrozen(snapshot, approved.runtimeConfiguration);

  return {
    snapshot,
    effectiveConfigSha256: jsonHash(snapshot),
    validateMountedRuntime: () => checkMountedRuntime(env),
    async validateIndex() {
      const { storage } = createKnowledgeModule(qdrant);

      assert.ok(storage);

      return storage.validate(retrieval.index);
    },
    createApplication() {
      return createApplication(
        config,
        systemClock,
        hf,
        qdrant,
        undefined,
        openAi,
        retrieval,
        context,
        evidence,
        router,
        deep,
        execution,
        rubric,
      );
    },
    config,
    baseUrl: `http://${config.host === '::1' ? '[::1]' : config.host}:${config.port}`,
  };
}

export type ResumeConfiguration = Awaited<ReturnType<typeof loadResumeConfiguration>>;
