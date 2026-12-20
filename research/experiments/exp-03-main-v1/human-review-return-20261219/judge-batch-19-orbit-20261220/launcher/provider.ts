import assert from 'node:assert/strict';

import { object } from '../exp-03-human-review/sources.ts';

export function recoveryBatch(cohortId: unknown) {
  assert.ok(
    cohortId === 'exp-03-judge-orbit-batch03-recovery-v1' ||
      cohortId === 'exp-03-judge-orbit-batch05-recovery-v1' ||
      cohortId === 'exp-03-judge-orbit-batch05-recovery-v2' ||
      cohortId === 'exp-03-judge-orbit-batch07-recovery-v1' ||
      cohortId === 'exp-03-judge-orbit-batch18-recovery-v1' ||
      cohortId === 'exp-03-judge-orbit-batch18-recovery-v2',
    'An explicitly supported recovery cohort is required',
  );

  return cohortId === 'exp-03-judge-orbit-batch18-recovery-v1' ||
    cohortId === 'exp-03-judge-orbit-batch18-recovery-v2'
    ? 18
    : cohortId === 'exp-03-judge-orbit-batch07-recovery-v1'
      ? 7
      : cohortId === 'exp-03-judge-orbit-batch03-recovery-v1'
        ? 3
        : 5;
}

export function manualRetryScope(raw: unknown, authorizedTaskIds: readonly string[]) {
  if (raw === undefined) return null;

  const retry = object(raw);
  assert.equal(retry.schemaVersion, 'exp-03-manual-retry-authorization-v1');
  const batch = recoveryBatch(retry.recoveryCohortId);
  assert.equal(retry.maximumAttemptsPerRetriedTask, 2);
  assert.equal(retry.preserveOriginalArtifacts, true);
  assert.equal(retry.automaticRetries, 0);
  assert.equal(retry.selectionPolicy, 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT');
  const originals = object(retry.originalResults);
  const ids = Object.keys(originals);
  assert.equal(ids.length, batch === 18 ? 1 : batch === 7 ? 2 : 3);
  if (batch === 18) {
    assert.equal(
      authorizedTaskIds.length,
      retry.recoveryCohortId === 'exp-03-judge-orbit-batch18-recovery-v2' ? 1 : 7,
    );
  }

  for (const id of ids) {
    assert.ok(authorizedTaskIds.includes(id), 'Retry outside the authorized scope');
    assert.match(String(originals[id]), /^[a-f0-9]{64}$/u);
  }

  return { cohortId: String(retry.recoveryCohortId), batch, originals };
}

export function orbitExecution(raw: unknown) {
  const amendment = object(raw);
  const provider = object(amendment.provider);

  assert.equal(amendment.schemaVersion, 'exp-03-judge-provider-amendment-v1');
  assert.equal(amendment.cohortId, 'exp-03-judge-orbit-v1');
  assert.equal(amendment.model, 'gpt-6.1-sol');
  assert.equal(amendment.reasoningEffort, 'medium');
  assert.ok(
    Number.isInteger(amendment.maximumNewSessions) &&
      Number(amendment.maximumNewSessions) >= 1 &&
      Number(amendment.maximumNewSessions) <= 100,
    'Orbit authorization must contain 1 to 100 sessions',
  );
  assert.ok(
    Number.isInteger(amendment.batch) &&
      Number(amendment.batch) >= 1 &&
      Number(amendment.batch) <= 24,
  );
  assert.equal(amendment.maximumConcurrentSessions, 3);
  assert.equal(amendment.clientRequestRetries, 0);
  assert.equal(amendment.clientStreamRetries, 0);
  assert.equal(amendment.modelFallback, false);
  assert.equal(amendment.purchasedCreditsAllowed, false);
  assert.equal(amendment.sourceConfigPath, '/home/user/.codex/config.toml');
  assert.match(String(amendment.sourceConfigSha256), /^[a-f0-9]{64}$/u);
  assert.match(String(amendment.exportManifestSha256), /^[a-f0-9]{64}$/u);
  assert.equal(provider.id, 'orbit');
  assert.equal(provider.name, 'Mampu Orbit');
  assert.equal(provider.base_url, 'https://orbit.digitalcommunitylabs.com/api/v1');
  assert.equal(provider.env_key, 'ORBIT_API_KEY');
  assert.equal(provider.wire_api, 'responses');
  assert.ok(Array.isArray(amendment.authorizedTaskIds));

  const taskIds = amendment.authorizedTaskIds.map((id: unknown) => {
    assert.equal(typeof id, 'string');
    assert.match(String(id), /^[a-f0-9]{64}-(generate|evaluate|normalize|recommend)$/u);

    return String(id);
  });
  assert.equal(taskIds.length, amendment.maximumNewSessions);
  assert.equal(new Set(taskIds).size, taskIds.length);
  const manualRetry = manualRetryScope(amendment.manualRetry, taskIds);
  assert.equal(
    amendment.operatorRetries,
    manualRetry ? Object.keys(manualRetry.originals).length : 0,
  );
  if (manualRetry) assert.equal(amendment.batch, manualRetry.batch);

  return {
    batch: Number(amendment.batch),
    cohortId: 'exp-03-judge-orbit-v1',
    endpoint: String(provider.base_url),
    sourceConfigPath: String(amendment.sourceConfigPath),
    sourceConfigSha256: String(amendment.sourceConfigSha256),
    exportManifestSha256: String(amendment.exportManifestSha256),
    taskIds,
    manualRetry,
    settings: {
      model_provider: 'orbit',
      model_reasoning_effort: 'medium',
      'model_providers.orbit.name': String(provider.name),
      'model_providers.orbit.base_url': String(provider.base_url),
      'model_providers.orbit.env_key': 'ORBIT_API_KEY',
      'model_providers.orbit.wire_api': 'responses',
      'model_providers.orbit.requires_openai_auth': false,
      'model_providers.orbit.request_max_retries': 0,
      'model_providers.orbit.stream_max_retries': 0,
      'model_providers.orbit.stream_idle_timeout_ms': 900_000,
    },
  };
}

export function assertOrbitPlan(plan: Record<string, unknown>) {
  assert.equal(plan.judgeProvider, 'orbit');
  assert.equal(plan.judgeCohortId, 'exp-03-judge-orbit-v1');
  assert.equal(plan.judgeEndpoint, 'https://orbit.digitalcommunitylabs.com/api/v1');
  assert.match(String(plan.providerAmendmentSha256), /^[a-f0-9]{64}$/u);
  assert.ok(Array.isArray(plan.arguments));
  const arguments_: unknown[] = plan.arguments;

  for (const setting of [
    'model_provider="orbit"',
    'model_reasoning_effort="medium"',
    'model_providers.orbit.base_url="https://orbit.digitalcommunitylabs.com/api/v1"',
    'model_providers.orbit.env_key="ORBIT_API_KEY"',
    'model_providers.orbit.wire_api="responses"',
    'model_providers.orbit.requires_openai_auth=false',
    'model_providers.orbit.request_max_retries=0',
    'model_providers.orbit.stream_max_retries=0',
  ]) {
    const key = setting.slice(0, setting.indexOf('='));
    const values: unknown[] = arguments_.filter(
      (value: unknown) => typeof value === 'string' && value.startsWith(`${key}=`),
    );

    assert.deepEqual(values, [setting], `Explicit Orbit setting required: ${key}`);
  }
}
