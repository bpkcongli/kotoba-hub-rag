import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertResumeSnapshotMatchesFrozen, RESUME_OBSERVATION_DIRECTORY } from './live.ts';

const frozen = {
  app: {
    observationDirectory: 'artifacts/exp-03/exp-03-main-v1/ledger',
    api: { maxConcurrent: 1 },
  },
  openAi: { timeoutMs: 30000, model: 'frozen-model' },
  execution: { maxProviderRetries: 0 },
};

function resumeFixture() {
  const snapshot = structuredClone(frozen);
  snapshot.app.observationDirectory = RESUME_OBSERVATION_DIRECTORY;

  return snapshot;
}

await test('isolating the ledger preserves every frozen scientific setting', () => {
  const snapshot = resumeFixture();
  const unchanged = structuredClone(snapshot);

  assertResumeSnapshotMatchesFrozen(snapshot, frozen);

  assert.deepEqual(snapshot, unchanged);
  assert.equal(frozen.app.observationDirectory, 'artifacts/exp-03/exp-03-main-v1/ledger');
});

await test('provider, retry, concurrency, and unsupported field drift fail before application creation', () => {
  const candidates: unknown[] = [];
  const timeout = resumeFixture();
  timeout.openAi.timeoutMs = 60000;
  candidates.push(timeout);
  const retries = resumeFixture();
  retries.execution.maxProviderRetries = 1;
  candidates.push(retries);
  const concurrency = resumeFixture();
  concurrency.app.api.maxConcurrent = 2;
  candidates.push(concurrency);
  candidates.push({ ...resumeFixture(), unexpected: true });

  for (const candidate of candidates) {
    assert.throws(
      () => assertResumeSnapshotMatchesFrozen(candidate, frozen),
      /differs from frozen/,
    );
  }
});

await test('the resume factory cannot use the original ledger or normalize an unrecognized baseline', () => {
  const changedBaseline = structuredClone(frozen);
  changedBaseline.app.observationDirectory = 'artifacts/some-other-cohort/ledger';

  assert.throws(
    () => assertResumeSnapshotMatchesFrozen(frozen, frozen),
    /separate observation directory/,
  );
  assert.throws(
    () => assertResumeSnapshotMatchesFrozen(resumeFixture(), changedBaseline),
    /must remain frozen/,
  );
  assert.throws(() => assertResumeSnapshotMatchesFrozen(null, frozen), /app snapshot required/);
});
