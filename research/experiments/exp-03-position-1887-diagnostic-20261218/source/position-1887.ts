import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';
import { Ajv } from 'ajv';
import {
  accountCall,
  parseGeneratorTranscript,
  parsePriceSnapshot,
  priceSnapshotHash,
  type CallAccounting,
} from '@/modules/observability/application/public';
import { decimalUnits } from '@/modules/observability/domain/money';
import {
  OPENAI_ENDPOINT,
  readOpenAiConfig,
} from '@/modules/rag/infrastructure/config/openai-config';
import { createOpenAiGenerator } from '@/modules/rag/interface/secondary/inference/openai-responses';
import { GenerationError } from '@/shared/errors/generation-error';
import { publishJson } from '@/shared/files';
import { loadPrepared, mainDirectory } from '../exp-03/preparation.ts';
import { digest, jsonHash } from '../exp-03/provenance.ts';
import { singleDispatch } from '../exp-03-diagnostic/dispatch-guard.ts';
import { loadTimeoutConfiguration } from '../exp-03-batch-19/live.ts';

const directory = 'research/experiments/exp-03-position-1887-diagnostic-20261218';
const runId = 'exp-03-position-1887-diagnostic-20261218';
const sourcePath =
  'artifacts/exp-03/exp-03-main-v1-batch-19/ledger/generator-inputs/e52b0d87-49cb-4973-a597-6dedde18fdd1/ba542cc5-fb75-47ae-954c-b1321174dddb.json';
const pricePath = `${mainDirectory}/ledger/prices/936450e31b06481f1c07f71a9a866b8a5afd26dd24069efe0013bbae562c74ee.json`;
const [action, flag, ...extra] = process.argv.slice(2);

assert.equal(extra.length, 0);
assert.ok(action === 'prepare' || (action === 'execute' && flag === '--dispatch-paid'));

const { plan } = await loadPrepared();
const live = await loadTimeoutConfiguration();
const env = parseEnv(await readFile('.env', 'utf8'));
const config = readOpenAiConfig({ ...env, OPENAI_ENABLED: 'true', OPENAI_TIMEOUT_MS: '60000' });

assert.ok(config);
assert.equal(config.timeoutMs, 60000);
assert.deepEqual({ ...config, apiKey: 'REDACTED_CONFIGURED' }, live.snapshot.openAi);

const sourceBytes = await readFile(sourcePath);
const source = parseGeneratorTranscript(JSON.parse(sourceBytes.toString('utf8')));
const validateOutput = new Ajv({ strict: true }).compile(source.jsonSchema);
const prices = parsePriceSnapshot(JSON.parse(await readFile(pricePath, 'utf8')));
const sourceFiles = (await readdir('tools/exp-03-diagnostic-1887'))
  .filter((name) => /\.(ts|mjs|json)$/u.test(name))
  .sort();
const bindings: Record<string, string> = {};

for (const name of sourceFiles) {
  const path = `tools/exp-03-diagnostic-1887/${name}`;

  bindings[path] = digest(await readFile(path));
}

const guardPath = 'tools/exp-03-diagnostic/dispatch-guard.ts';

bindings[guardPath] = digest(await readFile(guardPath));

async function treeBindings(path: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};

  for (const entry of await readdir(path, { withFileTypes: true })) {
    const child = `${path}/${entry.name}`;

    if (entry.isDirectory()) Object.assign(result, await treeBindings(child));
    else {
      assert.ok(entry.isFile());

      result[child] = digest(await readFile(child));
    }
  }

  return result;
}

const batchDirectory = 'artifacts/exp-03/exp-03-main-v1-batch-19';
const batchEvidence = 'research/experiments/exp-03-main-v1/batch-19-20261218';
const batchManifest: unknown = JSON.parse(
  await readFile(`${batchDirectory}/manifest.json`, 'utf8'),
);

assert.ok(
  batchManifest && typeof batchManifest === 'object' && 'protectedBindings' in batchManifest,
);
assert.ok(batchManifest.protectedBindings && typeof batchManifest.protectedBindings === 'object');

const protectedBindings: Record<string, string> = {
  ...(await treeBindings(batchDirectory)),
  ...(await treeBindings(batchEvidence)),
};

for (const [path, hash] of Object.entries(batchManifest.protectedBindings)) {
  assert.equal(typeof hash, 'string');
  assert.equal(digest(await readFile(path)), hash, `Main binding drift: ${path}`);

  protectedBindings[path] = String(hash);
}

const originalConfig: unknown = JSON.parse(
  await readFile(`${batchEvidence}/server-config.json`, 'utf8'),
);

assert.deepEqual(live.snapshot, originalConfig);

assert.equal(source.operation, 'recommend');
assert.equal(source.model, config.generationModel);
assert.equal(plan.slots[1886]?.caseId, 'main-100');
assert.equal(plan.slots[1886]?.mode, 'SINGLE_STAGE');
assert.equal(
  priceSnapshotHash(prices),
  '936450e31b06481f1c07f71a9a866b8a5afd26dd24069efe0013bbae562c74ee',
);

const financial: unknown = JSON.parse(
  await readFile(`${mainDirectory}/financial-caps.json`, 'utf8'),
);

assert.ok(financial && typeof financial === 'object' && 'reservations' in financial);
assert.ok(financial.reservations && typeof financial.reservations === 'object');
assert.ok('8872fed0-bba1-43dc-89e5-2a357a9cc88d' in financial.reservations);
assert.deepEqual(financial.reservations['8872fed0-bba1-43dc-89e5-2a357a9cc88d'], {
  openai: 128512,
  hf: null,
  judge: null,
  other: null,
});

const stable = {
  schemaVersion: 'exp-03-single-provider-diagnostic-v1',
  runId,
  mode: 'SINGLE_STAGE',
  caseId: 'main-100',
  originalPosition: 1887,
  sourcePath,
  sourceSha256: digest(sourceBytes),
  sourceTranscriptSha256: source.sha256,
  frozenConfigSha256: live.effectiveConfigSha256,
  priceSnapshotSha256: priceSnapshotHash(prices),
  sourceBindings: bindings,
  protectedMainBindings: protectedBindings,
  endpoint: OPENAI_ENDPOINT,
  openAi: live.snapshot.openAi,
  maximumProviderCalls: 1,
  providerTimeoutMs: 60000,
  retries: 0,
  warmupCalls: 0,
  hfCalls: 0,
  openaiLimitMicroUsd: 150000,
  conservativeReservationMicroUsd: 128512,
  costScope: 'DIAGNOSTIC_ONLY_SEPARATE_FROM_MAIN_AND_ITS_UNRESOLVED_CHARGE',
  replacesMainOutcome: false,
  mainContinuationAuthorized: false,
  fullServiceDomainValidationPerformed: false,
};

assert.ok(stable.conservativeReservationMicroUsd <= stable.openaiLimitMicroUsd);

if (action === 'prepare') {
  await mkdir(directory, { recursive: false, mode: 0o700 });
  await publishJson(resolve(directory, 'plan.json'), {
    ...stable,
    createdAt: new Date().toISOString(),
    requestId: randomUUID(),
    executionId: randomUUID(),
    authorization: {
      operator: 'PROJECT_RESEARCHER_USER',
      instructionVerbatim:
        'Tolong lakukan diagnostik atau tes untuk posisi 1887, apakah provider OpenAI mengembalikan HTTP 503 lagi?',
      boundedExecutionScope:
        'One separate diagnostic with the same input/model/prompt/schema and 60-second timeout, local admission ceiling USD0.15, preserving main position 1887 FAILED with unknown charge and HOLD.',
    },
  });
  console.log(JSON.stringify({ status: 'PREPARED', providerCalls: 0, directory }));
} else {
  const raw: unknown = JSON.parse(await readFile(resolve(directory, 'plan.json'), 'utf8'));

  assert.ok(raw && typeof raw === 'object');
  assert.ok(
    'createdAt' in raw && 'requestId' in raw && 'executionId' in raw && 'authorization' in raw,
  );

  const { createdAt, requestId, executionId, authorization, ...savedStable } = raw;

  assert.deepEqual(savedStable, stable);
  assert.ok(typeof executionId === 'string');
  assert.ok(typeof requestId === 'string');
  assert.equal(typeof createdAt, 'string');
  assert.ok(authorization && typeof authorization === 'object' && 'operator' in authorization);
  assert.equal(authorization.operator, 'PROJECT_RESEARCHER_USER');

  // Immutable publication prevents a second invocation from dispatching, even after a crash.
  await publishJson(resolve(directory, 'started.json'), {
    startedAt: new Date().toISOString(),
    planSha256: jsonHash(raw),
    executionId,
  });

  const expectedBody = {
    model: source.model,
    store: false,
    instructions: source.instructions,
    input: source.input,
    max_output_tokens: config.maxOutputTokens,
    service_tier: 'default',
    truncation: 'disabled',
    text: {
      format: {
        type: 'json_schema',
        name: source.schemaName,
        strict: true,
        schema: source.jsonSchema,
      },
    },
  };
  let dispatches = 0;
  const observed: { accounting: CallAccounting | null; httpStatus: number | null } = {
    accounting: null,
    httpStatus: null,
  };
  const fetcher = singleDispatch(expectedBody, async () => {
    await publishJson(resolve(directory, 'provider-dispatch.json'), {
      timestamp: new Date().toISOString(),
      endpoint: OPENAI_ENDPOINT,
      providerBodySha256: jsonHash(expectedBody),
      conservativeReservationMicroUsd: stable.conservativeReservationMicroUsd,
      approvedLimitMicroUsd: stable.openaiLimitMicroUsd,
    });
    dispatches++;
  });
  const generator = createOpenAiGenerator(config, {
    fetch: fetcher,
    onDispatch: async (transcript) => {
      for (const key of [
        'operation',
        'model',
        'instructions',
        'input',
        'schemaName',
        'jsonSchema',
      ] as const) {
        assert.deepEqual(transcript[key], source[key], `Transcript drift: ${key}`);
      }

      await publishJson(resolve(directory, 'transcript.json'), transcript);
    },
    onAttempt: async (attempt) => {
      observed.httpStatus = attempt.httpStatus;
      observed.accounting = accountCall(
        {
          attemptId: attempt.attemptId,
          purpose: attempt.operation,
          phase: 'ONLINE',
          retryKind: 'INITIAL',
          provider: 'openai',
          model: attempt.model,
          billingProfile: attempt.billingProfile,
          timestamp: attempt.timestamp,
          usage: attempt.usage,
          billableUnits: [],
          reportedCost: null,
          hostingChargeId: null,
        },
        prices,
      );

      await publishJson(resolve(directory, 'attempt.json'), attempt);
      await publishJson(resolve(directory, 'accounting.json'), observed.accounting);
    },
  });
  let errorCode: string | null = null;
  let response: Awaited<ReturnType<typeof generator.generate>> | null = null;

  try {
    response = await generator.generate(source, {
      executionId,
      deadlineAt: new Date(Date.now() + 120000).toISOString(),
      signal: new AbortController().signal,
      accounting: { phase: 'ONLINE', retryKind: 'INITIAL' },
    });
    await publishJson(resolve(directory, 'provider-result.json'), response);
  } catch (error) {
    errorCode = error instanceof GenerationError ? error.code : 'DIAGNOSTIC_FAILURE';
  } finally {
    generator.close();
  }

  const savedAccounting = observed.accounting;
  const cost = savedAccounting?.cost.kind === 'PER_CALL' ? savedAccounting.cost.totalUsd : null;
  let schemaValid: boolean | null = null;

  if (response !== null) {
    try {
      const output: unknown = JSON.parse(response.outputText);

      schemaValid = validateOutput(output);
    } catch {
      schemaValid = false;
    }
  }

  const result = {
    schemaVersion: 'exp-03-single-provider-diagnostic-result-v1',
    runId,
    requestId,
    executionId,
    completedAt: new Date().toISOString(),
    providerCalls: dispatches,
    providerHttpStatus: observed.httpStatus,
    repeatedHttp503: observed.httpStatus === null ? null : observed.httpStatus === 503,
    providerResponseReceived: response !== null,
    timedOut: errorCode === 'TIMEOUT',
    errorCode,
    generatedJsonSchemaValid: schemaValid,
    fullServiceDomainValidationPerformed: false,
    usageBasedOpenaiCostUsd: cost,
    costWithinApprovedLimit: cost === null ? null : decimalUnits(cost) <= 150000000000n,
    mainOutcomeUnchanged: true,
    originalOpenaiChargeStillUnknown: true,
    mainContinuationAllowed: false,
  };

  await publishJson(resolve(directory, 'result.json'), result);
  console.log(JSON.stringify(result, null, 2));
}
