import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { availableParallelism, cpus, freemem, release, totalmem } from 'node:os';
import { basename, resolve } from 'node:path';
import { parseEnv } from 'node:util';
import { hash } from '@eval02/package';
import {
  F4_V3_PROTOCOL_PATH as F4_PROTOCOL_PATH,
  f4V3Binding,
  parseF4V3DesignReview,
} from '@exp/f4-v3-calibration';
import { createPilotPlan, loadPlan, planHash, writePlan } from '@exp/plan';
import { httpTransport, parseApproval, runExperiment } from '@exp/run';
import { createApplication } from '@/app';
import { readConfig } from '@/bootstrap/config';
import { checkMountedRuntime } from '@/bootstrap/deployment-check';
import { readGradingBundle } from '@/bootstrap/grading-config';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { readQdrantConfig } from '@/modules/knowledge/application/connection-settings';
import { HF_IDENTITY } from '@/modules/knowledge/application/inference-identity';
import { readDeepPolicy } from '@/modules/rag/application/pipelines/deep-config';
import { readEvidencePolicy } from '@/modules/rag/application/pipelines/evidence';
import { parseRouterPolicy } from '@/modules/rag/application/pipelines/router';
import { readContextConfig } from '@/modules/rag/infrastructure/config/context';
import { readHfConfig } from '@/modules/rag/infrastructure/config/hf-config';
import {
  OPENAI_ENDPOINT,
  readOpenAiConfig,
} from '@/modules/rag/infrastructure/config/openai-config';
import { readRetrievalConfig } from '@/modules/rag/infrastructure/config/retrieval';
import { publishJson } from '@/shared/files';
import { systemClock } from '@/shared/system-clock';

// V3 calibration keeps the historical v2 launcher and cohorts reproducible.
const [action, rawDirectory, policyPath, phase, ...extra] = process.argv.slice(2);

if (
  !['prepare', 'execute'].includes(action ?? '') ||
  !rawDirectory ||
  !policyPath ||
  !['discovery', 'validation'].includes(phase ?? '') ||
  extra.length
) {
  throw new Error(
    'Gunakan prepare|execute artifacts/exp-01-f4/run-id candidate-policy.json discovery|validation',
  );
}

const directory = resolve(rawDirectory);
const env = parseEnv(await readFile('.env', 'utf8'));
Object.assign(env, {
  API_SERVICE_TOKEN: randomBytes(32).toString('hex'),
  OBSERVATION_DIRECTORY: `${rawDirectory}/ledger`,
  API_MAX_CONCURRENT: '1',
  HF_INFERENCE_ENABLED: 'true',
  OPENAI_ENABLED: 'true',
  QDRANT_ENABLED: 'true',
  RETRIEVAL_ENABLED: 'true',
});

if (env.QDRANT_API_KEY === '') {
  delete env.QDRANT_API_KEY;
}

const config = readConfig(env);
const hf = readHfConfig(env);
const qdrant = readQdrantConfig(env);
const openAi = readOpenAiConfig(env);
const retrieval = await readRetrievalConfig(env);
const rubric = await readGradingBundle(env);

if (
  !hf ||
  !qdrant ||
  !openAi ||
  !retrieval ||
  !rubric ||
  !['127.0.0.1', 'localhost', '::1'].includes(config.host) ||
  config.api.allowedModes.length !== 3
) {
  throw new Error('Pilot lokal memerlukan loopback, tiga mode dan seluruh dependency');
}

const context = readContextConfig(env, openAi);
const evidence = readEvidencePolicy(env);
const deep = readDeepPolicy(env);
const execution = readExecutionPolicy(env);
const router = parseRouterPolicy(JSON.parse(await readFile(policyPath, 'utf8')) as unknown);
const binding = f4V3Binding();
const { protocolSha256 } = binding;

if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(qdrant.url).hostname)) {
  throw new Error('Kalibrasi ini memerlukan Qdrant lokal');
}

if (
  retrieval.limit !== 5 ||
  retrieval.candidateLimit !== 20 ||
  context.evidenceCapTokens !== 8192 ||
  deep.rewriteEnabled ||
  deep.rerankPoolLimit !== 10 ||
  execution.maxProviderRetries !== 0 ||
  execution.maxSchemaRetries !== 0 ||
  execution.maxTotalRetries !== 0 ||
  (phase === 'discovery' &&
    (router.version !== 'exp01-f4-router-v3' ||
      router.minTargetSelectedSupport !== 1 ||
      router.minWeakestTargetCosine !== null ||
      router.minInputSignalCount !== 1))
) {
  throw new Error(
    'Konfigurasi F4 berbeda dari kontrol yang diusulkan; revisi protokol dan plan dahulu',
  );
}

const baseUrl = `http://${config.host === '::1' ? '[::1]' : config.host}:${config.port}`;
const snapshot = {
  version: 'exp01-f4-v3-local-config-v1',
  f4Phase: phase,
  protocolSha256,
  gridSha256: binding.gridSha256,
  sourceSha256: binding.sourceSha256,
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
  files: Object.fromEntries(
    await Promise.all(
      [
        F4_PROTOCOL_PATH,
        policyPath,
        'configs/pricing/obs-02-v1.json',
        'research/chunking/data-02-v2/config.json',
        'research/chunking/data-02-v2/preparation-manifest.json',
        'research/rubrics/uc-02-v3/preparation-manifest.json',
      ].map(async (path): Promise<[string, string]> => [path, hash(await readFile(path))]),
    ),
  ),
};
const serverConfigSha256 = hash(JSON.stringify(snapshot));

if (action === 'prepare') {
  const plan = await createPilotPlan({
    runId: basename(directory),
    createdAt: new Date().toISOString(),
    baseUrl,
    serviceId: config.api.serviceId,
    timeoutMs: config.api.maxDeadlineMs,
    serverConfigSha256,
  });

  await writePlan(directory, plan);
  await publishJson(resolve(directory, 'server-config.json'), snapshot);
  await publishJson(resolve(directory, 'environment.json'), {
    recordedAt: new Date().toISOString(),
    node: process.version,
    platform: process.platform,
    architecture: process.arch,
    kernel: release(),
    cpuModel: cpus()[0]?.model ?? null,
    availableParallelism: availableParallelism(),
    logicalCpuCount: cpus().length,
    totalMemoryBytes: totalmem(),
    freeMemoryBytesAtPreparation: freemem(),
    isolation: 'SHARED_LOCAL_HOST_NO_RESERVED_CAPACITY',
    remoteHardware: null,
    remotePrecision: null,
    remoteRegion: null,
    servedRevisionsVerified: false,
    hostingCostUsd: null,
  });
  console.log(
    JSON.stringify({
      status: 'PREPARED_NOT_EXECUTED',
      planSha256: planHash(plan),
      serverConfigSha256,
      baseUrl,
      parents: 72,
      slots: 96,
    }),
  );
} else {
  const plan = await loadPlan(directory);
  parseF4V3DesignReview(
    JSON.parse(await readFile(resolve(directory, 'researcher-review.json'), 'utf8')) as unknown,
    binding,
  );
  const approval = parseApproval(
    JSON.parse(await readFile(resolve(directory, 'approved-scope.json'), 'utf8')) as unknown,
    plan,
  );

  if (
    approval.provenance !== 'OBSERVED_OUTPUTS' ||
    plan.options.serverConfigSha256 !== serverConfigSha256 ||
    plan.options.baseUrl !== baseUrl
  ) {
    throw new Error('Approval/config aktual berbeda dari plan');
  }

  await checkMountedRuntime(env);
  const { server } = createApplication(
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

  try {
    await server.listen({ host: config.host, port: config.port });
    const ready = await fetch(`${baseUrl}/health/ready`, {
      headers: { authorization: `Bearer ${env.API_SERVICE_TOKEN}` },
      signal: AbortSignal.timeout(10000),
    });
    const health: unknown = await ready.json();
    await publishJson(resolve(directory, `health-${Date.now()}.json`), {
      status: ready.status,
      body: health,
    });

    if (!ready.ok) {
      throw new Error('Readiness gagal sebelum dispatch');
    }

    const transport = httpTransport(plan, env.API_SERVICE_TOKEN ?? '');
    let completed = 0;
    const result = await runExperiment(directory, approval, async (slot, request) => {
      const response = await transport(slot, request);
      completed++;
      console.log(
        JSON.stringify({
          completedThisInvocation: completed,
          slotId: slot.slotId,
          httpStatus: response.status,
        }),
      );

      return response;
    });

    await publishJson(resolve(directory, `dispatch-summary-${Date.now()}.json`), result);
    console.log(JSON.stringify(result));
  } finally {
    await server.close();
  }
}
