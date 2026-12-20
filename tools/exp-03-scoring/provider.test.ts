import assert from 'node:assert/strict';
import { test } from 'node:test';

import { assertOrbitPlan, orbitExecution } from './provider.ts';
import { judgeCohortReadiness } from './policy.ts';

const amendment = {
  schemaVersion: 'exp-03-judge-provider-amendment-v1',
  cohortId: 'exp-03-judge-orbit-v1',
  model: 'gpt-6.1-sol',
  reasoningEffort: 'medium',
  batch: 2,
  maximumNewSessions: 8,
  maximumConcurrentSessions: 3,
  operatorRetries: 0,
  clientRequestRetries: 0,
  clientStreamRetries: 0,
  modelFallback: false,
  purchasedCreditsAllowed: false,
  sourceConfigPath: '/home/user/.codex/config.toml',
  sourceConfigSha256: 'a'.repeat(64),
  exportManifestSha256: 'b'.repeat(64),
  authorizedTaskIds: Array.from(
    { length: 8 },
    (_, index) => `${String(index).padStart(64, '0')}-generate`,
  ),
  provider: {
    id: 'orbit',
    name: 'Mampu Orbit',
    base_url: 'https://orbit.digitalcommunitylabs.com/api/v1',
    env_key: 'ORBIT_API_KEY',
    wire_api: 'responses',
  },
};

await test('Orbit arguments pin the requested provider, medium effort, env auth, and zero client retries', () => {
  const execution = orbitExecution(amendment);
  const args = Object.entries(execution.settings).flatMap(([key, value]) => [
    '-c',
    `${key}=${JSON.stringify(value)}`,
  ]);
  const plan = {
    judgeProvider: 'orbit',
    judgeCohortId: execution.cohortId,
    judgeEndpoint: execution.endpoint,
    providerAmendmentSha256: 'c'.repeat(64),
    arguments: args,
  };

  assertOrbitPlan(plan);

  assert.equal(execution.settings.model_reasoning_effort, 'medium');
  assert.equal(execution.settings['model_providers.orbit.requires_openai_auth'], false);
  assert.equal(execution.settings['model_providers.orbit.request_max_retries'], 0);
  assert.equal(execution.settings['model_providers.orbit.stream_max_retries'], 0);
  assert.throws(() =>
    assertOrbitPlan({ ...plan, arguments: [...args, 'model_provider="openai"'] }),
  );
  assert.throws(() =>
    assertOrbitPlan({
      ...plan,
      arguments: args.filter((value) => !value.startsWith('model_provider=')),
    }),
  );
  assert.throws(() => assertOrbitPlan({ ...plan, judgeEndpoint: 'https://other.example/api' }));
});

await test('Provider amendments reject model, effort, destination, auth, retry, and task-scope drift', () => {
  for (const changed of [
    { model: 'other' },
    { reasoningEffort: 'high' },
    { modelFallback: true },
    { operatorRetries: 1 },
    { clientRequestRetries: 1 },
    { clientStreamRetries: 1 },
    { maximumConcurrentSessions: 4 },
    { maximumNewSessions: 100 },
    { maximumNewSessions: 0 },
    { maximumNewSessions: 101 },
    { maximumNewSessions: 8.5 },
    { maximumNewSessions: '8' },
    { batch: 0 },
    { batch: 25 },
    { purchasedCreditsAllowed: true },
    { authorizedTaskIds: amendment.authorizedTaskIds.slice(1) },
    { authorizedTaskIds: Array<string>(8).fill(amendment.authorizedTaskIds[0]!) },
    { provider: { ...amendment.provider, base_url: 'https://other.example/api' } },
    { provider: { ...amendment.provider, env_key: 'OPENAI_API_KEY' } },
  ]) {
    assert.throws(() => orbitExecution({ ...amendment, ...changed }));
  }
});

await test('Orbit accepts one explicitly authorized batch of 100 unique tasks and retains the eight-task scope', () => {
  const batch = {
    ...amendment,
    batch: 3,
    maximumNewSessions: 100,
    authorizedTaskIds: Array.from(
      { length: 100 },
      (_, index) => `${String(index).padStart(64, '0')}-evaluate`,
    ),
  };

  const execution = orbitExecution(batch);

  assert.equal(execution.batch, 3);
  assert.deepEqual(execution.taskIds, batch.authorizedTaskIds);
  assert.equal(orbitExecution(amendment).taskIds.length, 8);
  assert.throws(() =>
    orbitExecution({
      ...batch,
      maximumNewSessions: 101,
      authorizedTaskIds: [...batch.authorizedTaskIds, `${'f'.repeat(64)}-evaluate`],
    }),
  );
});

await test('A complete human sample does not authorize pooling ChatGPT-login and Orbit judge cohorts', () => {
  const mixed = judgeCohortReadiness(
    true,
    new Set(['exp-03-judge-chatgpt-login-v1', 'exp-03-judge-orbit-v1']),
  );
  const partial = judgeCohortReadiness(false, new Set(['exp-03-judge-orbit-v1']));

  assert.equal(mixed.complete, false);
  assert.equal(mixed.reason, 'MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED');
  assert.equal(partial.complete, false);
  assert.equal(judgeCohortReadiness(true, new Set()).complete, false);
  assert.equal(judgeCohortReadiness(true, new Set(['exp-03-judge-orbit-v1'])).complete, true);
});

await test('Batch07 recovery authorizes exactly two bound retries within 51 tasks and rejects scope drift', () => {
  const taskIds = Array.from(
    { length: 51 },
    (_, index) => `${String(index).padStart(64, '0')}-evaluate`,
  );
  const originalResults = Object.fromEntries(taskIds.slice(0, 2).map((id) => [id, 'd'.repeat(64)]));
  const recovery = {
    ...amendment,
    batch: 7,
    maximumNewSessions: 51,
    operatorRetries: 2,
    authorizedTaskIds: taskIds,
    manualRetry: {
      schemaVersion: 'exp-03-manual-retry-authorization-v1',
      recoveryCohortId: 'exp-03-judge-orbit-batch07-recovery-v1',
      maximumAttemptsPerRetriedTask: 2,
      preserveOriginalArtifacts: true,
      automaticRetries: 0,
      selectionPolicy: 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
      originalResults,
    },
  };

  const execution = orbitExecution(recovery);

  assert.equal(execution.batch, 7);
  assert.equal(Object.keys(execution.manualRetry!.originals).length, 2);
  assert.equal(execution.taskIds.length, 51);
  for (const changed of [
    { batch: 5 },
    { operatorRetries: 3 },
    { authorizedTaskIds: taskIds.slice(1), maximumNewSessions: 50 },
    { manualRetry: { ...recovery.manualRetry, maximumAttemptsPerRetriedTask: 3 } },
    { manualRetry: { ...recovery.manualRetry, automaticRetries: 1 } },
    {
      manualRetry: { ...recovery.manualRetry, originalResults: { [taskIds[0]!]: 'd'.repeat(64) } },
    },
    {
      manualRetry: {
        ...recovery.manualRetry,
        originalResults: { ...originalResults, [taskIds[2]!]: 'e'.repeat(64) },
      },
    },
  ]) {
    assert.throws(() => orbitExecution({ ...recovery, ...changed }));
  }
});

await test('Batch18 recovery permits exactly one retry and six new tasks under its separate authority', () => {
  const taskIds = amendment.authorizedTaskIds.slice(0, 7);
  const recovery = {
    ...amendment,
    batch: 18,
    maximumNewSessions: 7,
    operatorRetries: 1,
    authorizedTaskIds: taskIds,
    manualRetry: {
      schemaVersion: 'exp-03-manual-retry-authorization-v1',
      recoveryCohortId: 'exp-03-judge-orbit-batch18-recovery-v1',
      maximumAttemptsPerRetriedTask: 2,
      preserveOriginalArtifacts: true,
      automaticRetries: 0,
      selectionPolicy: 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
      originalResults: { [taskIds[0]!]: 'd'.repeat(64) },
    },
  };

  const execution = orbitExecution(recovery);

  assert.equal(execution.batch, 18);
  assert.equal(execution.taskIds.length, 7);
  assert.equal(Object.keys(execution.manualRetry!.originals).length, 1);
  for (const changed of [
    { batch: 19 },
    { operatorRetries: 2 },
    { authorizedTaskIds: amendment.authorizedTaskIds, maximumNewSessions: 8 },
    { authorizedTaskIds: taskIds.slice(0, 6), maximumNewSessions: 6 },
    { manualRetry: { ...recovery.manualRetry, maximumAttemptsPerRetriedTask: 3 } },
    { manualRetry: { ...recovery.manualRetry, automaticRetries: 1 } },
    { manualRetry: { ...recovery.manualRetry, originalResults: { [taskIds[1]!]: 'invalid' } } },
    {
      manualRetry: {
        ...recovery.manualRetry,
        originalResults: { [amendment.authorizedTaskIds[7]!]: 'd'.repeat(64) },
      },
    },
    {
      manualRetry: {
        ...recovery.manualRetry,
        originalResults: { ...recovery.manualRetry.originalResults, [taskIds[1]!]: 'e'.repeat(64) },
      },
    },
  ]) {
    assert.throws(() => orbitExecution({ ...recovery, ...changed }));
  }
});

await test('Batch18 second recovery authorizes only one bound retry with no new tasks', () => {
  const taskId = amendment.authorizedTaskIds[0]!;
  const recovery = {
    ...amendment,
    batch: 18,
    maximumNewSessions: 1,
    operatorRetries: 1,
    authorizedTaskIds: [taskId],
    manualRetry: {
      schemaVersion: 'exp-03-manual-retry-authorization-v1',
      recoveryCohortId: 'exp-03-judge-orbit-batch18-recovery-v2',
      maximumAttemptsPerRetriedTask: 2,
      preserveOriginalArtifacts: true,
      automaticRetries: 0,
      selectionPolicy: 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
      originalResults: { [taskId]: 'd'.repeat(64) },
    },
  };

  const execution = orbitExecution(recovery);

  assert.deepEqual(execution.taskIds, [taskId]);
  for (const changed of [
    { batch: 19 },
    { operatorRetries: 0 },
    { authorizedTaskIds: amendment.authorizedTaskIds.slice(0, 2), maximumNewSessions: 2 },
    { manualRetry: { ...recovery.manualRetry, maximumAttemptsPerRetriedTask: 3 } },
    { manualRetry: { ...recovery.manualRetry, originalResults: {} } },
    { manualRetry: { ...recovery.manualRetry, originalResults: { [taskId]: 'invalid' } } },
    { manualRetry: { ...recovery.manualRetry, recoveryCohortId: 'unknown' } },
  ]) {
    assert.throws(() => orbitExecution({ ...recovery, ...changed }));
  }
});
