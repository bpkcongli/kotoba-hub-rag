import assert from 'node:assert/strict';
import { test } from 'node:test';

import { loadLiveConfiguration } from '../exp-03/live.ts';
import {
  assertTimeoutSnapshotMatchesFrozen,
  loadTimeoutConfiguration,
  TIMEOUT_OBSERVATION_DIRECTORY,
} from './live.ts';

const frozen = {
  app: {
    observationDirectory: 'artifacts/exp-03/exp-03-main-v1/ledger',
    api: { maxConcurrent: 1, maxDeadlineMs: 120000 },
  },
  openAi: { timeoutMs: 30000, model: 'frozen-model', maxOutputTokens: 4096 },
  hf: { timeoutMs: 15000 },
  execution: { maxProviderRetries: 0, maxSchemaRetries: 0, maxTotalRetries: 0 },
};

function amendedFixture() {
  const result = structuredClone(frozen);

  result.app.observationDirectory = TIMEOUT_OBSERVATION_DIRECTORY;
  result.openAi.timeoutMs = 60000;

  return result;
}

await test('only the approved timeout and storage location may differ from the frozen configuration', () => {
  const amended = amendedFixture();
  const before = structuredClone(amended);

  assertTimeoutSnapshotMatchesFrozen(amended, frozen);

  assert.deepEqual(amended, before);
  assert.equal(frozen.openAi.timeoutMs, 30000);
});

await test('other timeouts, model, output cap, retries, HF and operation deadline drift are rejected', () => {
  const modifications = [
    (value: ReturnType<typeof amendedFixture>) => {
      value.openAi.timeoutMs = 30000;
    },
    (value: ReturnType<typeof amendedFixture>) => {
      value.openAi.timeoutMs = 90000;
    },
    (value: ReturnType<typeof amendedFixture>) => {
      value.openAi.model = 'different-model';
    },
    (value: ReturnType<typeof amendedFixture>) => {
      value.openAi.maxOutputTokens = 8192;
    },
    (value: ReturnType<typeof amendedFixture>) => {
      value.execution.maxTotalRetries = 1;
    },
    (value: ReturnType<typeof amendedFixture>) => {
      value.hf.timeoutMs = 60000;
    },
    (value: ReturnType<typeof amendedFixture>) => {
      value.app.api.maxDeadlineMs = 240000;
    },
  ];

  for (const modify of modifications) {
    const amended = amendedFixture();

    modify(amended);

    assert.throws(() => assertTimeoutSnapshotMatchesFrozen(amended, frozen));
  }
});

await test('existing ledgers and an unexpected baseline timeout cannot be normalized', () => {
  const baseline = structuredClone(frozen);
  const amended = amendedFixture();

  baseline.openAi.timeoutMs = 60000;
  amended.app.observationDirectory = frozen.app.observationDirectory;

  assert.throws(() => assertTimeoutSnapshotMatchesFrozen(amended, frozen));
  assert.throws(() => assertTimeoutSnapshotMatchesFrozen(amendedFixture(), baseline));
});

await test('actual composition applies 60 seconds while the original factory remains at 30 seconds', async () => {
  // Credentials are synthetic; configuration loading never opens an application or calls providers.
  const credentials = { OPENAI_API_KEY: 'offline-test-key', HF_TOKEN: 'offline-test-token' };
  const original = await loadLiveConfiguration(credentials);
  const amended = await loadTimeoutConfiguration(credentials);

  assert.equal(original.snapshot.openAi.timeoutMs, 30000);
  assert.equal(amended.snapshot.openAi.timeoutMs, 60000);
  assert.equal(amended.snapshot.execution.maxProviderRetries, 0);
  assert.equal(amended.snapshot.app.api.maxDeadlineMs, 120000);
  assertTimeoutSnapshotMatchesFrozen(amended.snapshot, original.snapshot);
  assert.notEqual(amended.effectiveConfigSha256, original.effectiveConfigSha256);
});
