import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { parseEnv } from 'node:util';
import { datasetRoot, hash, loadPilot, loadPilotReadiness, verifyBindings } from '@eval02/package';
import { f4V3Binding } from '@exp/f4-v3-calibration';
import { createSmokeGuard, smokeLimits, evaluateRecoveryLimits } from '@exp/f4-v3-smoke-guard';
import { createApplication } from '@/app';
import { readConfig } from '@/bootstrap/config';
import { checkMountedRuntime } from '@/bootstrap/deployment-check';
import { readGradingBundle } from '@/bootstrap/grading-config';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { readQdrantConfig } from '@/modules/knowledge/application/connection-settings';
import { parseTraceEvent } from '@/modules/observability/application/events';
import { readDeepPolicy } from '@/modules/rag/application/pipelines/deep-config';
import { readEvidencePolicy } from '@/modules/rag/application/pipelines/evidence';
import { parseRouterPolicy } from '@/modules/rag/application/pipelines/router';
import { readContextConfig } from '@/modules/rag/infrastructure/config/context';
import { readHfConfig } from '@/modules/rag/infrastructure/config/hf-config';
import { readOpenAiConfig } from '@/modules/rag/infrastructure/config/openai-config';
import { readRetrievalConfig } from '@/modules/rag/infrastructure/config/retrieval';
import { toHttpBody } from '@/modules/rag/interface/primary/rest/http-contract';

const [action, rawDirectory, ...extra] = process.argv.slice(2);

assert.ok(
  ['prepare', 'execute', 'prepare-evaluate', 'execute-evaluate'].includes(action ?? '') &&
    rawDirectory &&
    !extra.length,
  'Gunakan prepare|execute atau prepare-evaluate|execute-evaluate artifacts/exp-01-f4/nama-run-baru',
);

const directory = resolve(rawDirectory);
const recovery = action?.endsWith('-evaluate') === true;
const limits = recovery ? evaluateRecoveryLimits : smokeLimits;
const predecessor = 'artifacts/exp-01-f4/v3-three-case-20261212-02';

assert.ok(directory.startsWith(resolve('artifacts/exp-01-f4') + '/'));

const publish = (name: string, value: unknown) =>
  writeFile(`${directory}/${name}.json`, JSON.stringify(value, null, 2) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });
const env = parseEnv(await readFile('.env', 'utf8'));
Object.assign(env, {
  API_SERVICE_TOKEN: randomBytes(32).toString('hex'),
  OBSERVATION_DIRECTORY: `${directory}/ledger`,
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

assert.ok(hf && qdrant && openAi && retrieval && rubric);
assert.ok(['127.0.0.1', 'localhost', '::1'].includes(new URL(qdrant.url).hostname));

const context = readContextConfig(env, openAi);
const evidence = readEvidencePolicy(env);
const deep = readDeepPolicy(env);
const execution = readExecutionPolicy(env);
const policyPath = 'research/experiments/exp-01-f4-v2/candidate-policy.json';
const router = parseRouterPolicy(JSON.parse(await readFile(policyPath, 'utf8')) as unknown);

assert.equal(router.version, 'exp01-f4-router-v3');
assert.ok('minInputSignalCount' in router && router.minInputSignalCount === 1);
assert.equal(
  execution.maxProviderRetries + execution.maxSchemaRetries + execution.maxTotalRetries,
  0,
);
assert.equal(openAi.maxOutputTokens, 4096);
assert.equal(deep.rewriteEnabled, false);
assert.equal(deep.rerankPoolLimit, 10);
assert.equal(hf.rerankerBatchSize, 2);
assert.equal(retrieval.limit, 5);
assert.equal(retrieval.candidateLimit, 20);
assert.equal(context.evidenceCapTokens, 8192);

await verifyBindings();
const pilot = await loadPilot();

assert.equal(pilot.dataset_version, 'ds-01-pilot-v4');

const readiness = await loadPilotReadiness(pilot);

assert.equal(readiness.instrumentApproval, 'APPROVED_FOR_PILOT');
assert.equal(readiness.datasetReview, 'APPROVED');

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
};
const sourcePaths = [
  import.meta.filename,
  'tools/exp-00/f4-v3-smoke-guard.ts',
  'tools/exp-00/f4-v3-calibration.ts',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  policyPath,
  'research/experiments/exp-01-f4-v2/protocol.json',
  'research/evaluation/eval-02-v1/protocol.json',
  'research/evaluation/eval-02-v1/manifest.json',
  `${datasetRoot}/pilot.json`,
  `${datasetRoot}/review.json`,
  `${datasetRoot}/manifest.json`,
  'configs/pricing/obs-02-v1.json',
];

if (recovery) {
  sourcePaths.push(`${predecessor}/plan.json`, `${predecessor}/result.json`);
}

for (const folder of ['src', 'contracts/v1']) {
  for (const entry of await readdir(folder, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) {
      sourcePaths.push(`${entry.parentPath}/${entry.name}`);
    }
  }
}

const sources = Object.fromEntries(
  await Promise.all(
    sourcePaths
      .sort()
      .map(async (path): Promise<[string, string]> => [path, hash(await readFile(path))]),
  ),
);
const selectedCases = recovery ? ['pilot-015'] : ['pilot-003', 'pilot-015', 'pilot-021'];
const historicalPath = 'artifacts/exp-01-f4/validation-20261209/export/events.json';
const historicalBytes = await readFile(historicalPath);
const historical: unknown = JSON.parse(historicalBytes.toString());

assert.ok(Array.isArray(historical));

const historicalDecisions = historical
  .map((event: unknown) => parseTraceEvent(event))
  .filter(
    (event) =>
      event.data.kind === 'routing_decided' &&
      event.correlation.mode === 'ADAPTIVE' &&
      selectedCases.includes(event.correlation.experiment?.caseId ?? ''),
  );

for (const caseId of selectedCases) {
  const event = historicalDecisions.find(
    (event) => event.correlation.experiment?.caseId === caseId,
  );

  assert.ok(event && event.data.kind === 'routing_decided');
  assert.equal(event.data.initialDecision, 'FAST');
  assert.equal(event.data.policy.version, 'exp01-f4-router-v2');
}

if (action?.startsWith('prepare')) {
  await mkdir(directory, { recursive: false });
  const slots = pilot.cases
    .filter((item) => selectedCases.includes(item.case_id))
    .flatMap((item) =>
      item.runtime_input.operations.map((child) => {
        const label = item.evaluation.operations.find((row) => row.child_id === child.child_id);

        assert.ok(label);
        assert.equal(label.expected_route, 'DEEP');

        const requestId = randomUUID();

        return {
          caseId: item.case_id,
          operation: child.operation,
          expectedRoute: label.expected_route,
          requestId,
          corpusVersion: child.corpus_version,
          payload: { ...structuredClone(child.payload), metadata: { requestId } },
        };
      }),
    );

  assert.equal(slots.length, limits.maxDispatches);

  await publish('plan', {
    version: 'exp01-f4-v3-diagnostic-plan-v1',
    runId: basename(directory),
    createdAt: new Date().toISOString(),
    task: 'EXP01-F4',
    phase: 'PRE_CALIBRATION_DIAGNOSTIC',
    datasetVersion: pilot.dataset_version,
    mode: 'ADAPTIVE',
    repetitions: 1,
    selectedCases,
    slots,
    timeoutMs: 120000,
    limits,
    predecessor: recovery ? predecessor : null,
    providerRetries: 0,
    schemaRetries: 0,
    concurrency: 1,
    warmup: 'NONE',
    hfCostUsd: null,
    totalCostUsd: null,
    snapshot,
    sources,
    designBinding: f4V3Binding(),
    historicalEvidence: {
      path: historicalPath,
      sha256: hash(historicalBytes),
      routingEvents: historicalDecisions,
    },
    comparisonLimit:
      'Input and router both changed; same case lineage, not identical-input causal A/B. Four operations within three parents; selected DEEP cases cannot establish macro-F1 or calibration.',
    executionAuthorization:
      'Requires explicit provider-data and bounded-cost consent against this prepared plan; full calibration not authorized by this diagnostic plan.',
  });
  console.log(
    JSON.stringify({
      status: 'PREPARED_NO_PROVIDER_CALLS',
      directory,
      cases: selectedCases,
      slots: slots.length,
      limits,
    }),
  );
} else {
  const planBytes = await readFile(`${directory}/plan.json`);
  const plan: unknown = JSON.parse(planBytes.toString());

  assert.ok(
    plan &&
      typeof plan === 'object' &&
      'sources' in plan &&
      'snapshot' in plan &&
      'slots' in plan &&
      'runId' in plan,
  );
  assert.deepEqual(plan.sources, sources);
  assert.deepEqual(plan.snapshot, snapshot);
  assert.ok(Array.isArray(plan.slots));

  const consent: unknown = JSON.parse(await readFile(`${directory}/approved-scope.json`, 'utf8'));

  assert.ok(
    consent &&
      typeof consent === 'object' &&
      'planSha256' in consent &&
      'providerDataPermission' in consent &&
      'unknownHfCostAccepted' in consent &&
      'limits' in consent,
  );
  assert.equal(consent.planSha256, hash(planBytes));
  assert.equal(consent.providerDataPermission, true);
  assert.equal(consent.unknownHfCostAccepted, true);
  assert.deepEqual(consent.limits, limits);

  if (recovery) {
    const previous: unknown = JSON.parse(await readFile(`${predecessor}/result.json`, 'utf8'));

    assert.ok(previous && typeof previous === 'object' && 'counts' in previous);

    const counts: unknown = previous.counts;

    assert.ok(
      counts &&
        typeof counts === 'object' &&
        'embedding' in counts &&
        'rerank' in counts &&
        'openAi' in counts &&
        'reservedOpenAiUsd' in counts,
    );
    assert.ok(
      typeof counts.embedding === 'number' &&
        typeof counts.rerank === 'number' &&
        typeof counts.openAi === 'number' &&
        typeof counts.reservedOpenAiUsd === 'number',
    );
    assert.ok(
      counts.embedding + counts.rerank + limits.maxEmbeddingCalls + limits.maxRerankCalls <=
        smokeLimits.maxEmbeddingCalls + smokeLimits.maxRerankCalls,
    );
    assert.ok(counts.openAi + limits.maxOpenAiCalls <= smokeLimits.maxOpenAiCalls);
    assert.ok(
      counts.reservedOpenAiUsd + limits.maxOpenAiTariffReservationUsd <=
        smokeLimits.maxOpenAiTariffReservationUsd,
    );
  }

  await publish('started', { timestamp: new Date().toISOString(), planSha256: hash(planBytes) });
  const nativeFetch = globalThis.fetch;
  const guard = createSmokeGuard(qdrant.url, limits);
  let providerOrdinal = 0;
  globalThis.fetch = async (url, init) => {
    const endpoint = typeof url === 'string' ? url : url instanceof URL ? url.href : url.url;
    const provider = guard.reserve(endpoint, init?.method ?? 'GET', init?.body);
    if (!provider) {
      return nativeFetch(url, init);
    }

    const ordinal = ++providerOrdinal;
    const body = init?.body;

    assert.ok(typeof body === 'string');

    await publish(`provider-${ordinal}-dispatch`, {
      timestamp: new Date().toISOString(),
      provider,
      endpoint,
      bodySha256: hash(body),
      counts: { ...guard.counts },
    });
    const response = await nativeFetch(url, init);

    try {
      const body = await response.clone().text();

      assert.ok(Buffer.byteLength(body) <= Math.max(hf.maxResponseBytes, openAi.maxResponseBytes));

      await publish(`provider-${ordinal}-response`, {
        status: response.status,
        body,
        bodySha256: hash(body),
      });
    } catch {
      await publish(`provider-${ordinal}-capture-failed`, { status: response.status });
    }

    return response;
  };

  const app = createApplication(
    config,
    undefined,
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
  const responses: unknown[] = [];

  try {
    await checkMountedRuntime(env);
    const health = await app.server.inject({
      method: 'GET',
      url: '/health/ready',
      headers: { authorization: `Bearer ${env.API_SERVICE_TOKEN}` },
    });
    await publish('readiness', { status: health.statusCode, body: health.json<unknown>() });

    assert.equal(health.statusCode, 200);
    assert.equal(providerOrdinal, 0);

    const paths = {
      generate: '/v1/practice/generate',
      evaluate: '/v1/practice/evaluate',
      normalize: '/v1/onboarding/normalize',
      recommend: '/v1/onboarding/recommend',
    };

    assert.equal(plan.slots.length, limits.maxDispatches);

    for (const [index, rawSlot] of plan.slots.entries()) {
      const slot: unknown = rawSlot;

      assert.ok(
        slot &&
          typeof slot === 'object' &&
          'operation' in slot &&
          'caseId' in slot &&
          'requestId' in slot &&
          'corpusVersion' in slot &&
          'payload' in slot,
      );
      assert.ok(
        slot.operation === 'generate' ||
          slot.operation === 'evaluate' ||
          slot.operation === 'normalize' ||
          slot.operation === 'recommend',
      );

      const request: unknown = {
        schema_version: '1',
        request_id: slot.requestId,
        mode: 'ADAPTIVE',
        corpus_version: slot.corpusVersion,
        timeout_ms: 120000,
        deadline_at: new Date(Date.now() + 120000).toISOString(),
        experiment: { experiment_id: plan.runId, case_id: slot.caseId, repetition: 1 },
        payload: slot.payload,
      };
      const validate = app.contracts.requests[slot.operation];

      assert.ok(validate(request));

      await publish(`request-${index + 1}`, request);
      const started = performance.now();
      const response = await app.server.inject({
        method: 'POST',
        url: paths[slot.operation],
        headers: {
          authorization: `Bearer ${env.API_SERVICE_TOKEN}`,
          'content-type': 'application/json',
        },
        payload: JSON.stringify(toHttpBody(request)),
      });
      const row = {
        caseId: slot.caseId,
        operation: slot.operation,
        status: response.statusCode,
        durationMs: performance.now() - started,
        body: response.json<unknown>(),
      };
      await publish(`response-${index + 1}`, row);
      responses.push(row);
      console.log(
        JSON.stringify({
          caseId: slot.caseId,
          operation: slot.operation,
          httpStatus: response.statusCode,
          completed: index + 1,
        }),
      );
    }
  } finally {
    await publish('result', {
      runId: plan.runId,
      timestamp: new Date().toISOString(),
      responses,
      counts: guard.counts,
      inspection: await app.observations.inspect(),
      accounting: await app.observations.exportAccounting(),
    });
    await app.server.close();
    globalThis.fetch = nativeFetch;
  }
}
