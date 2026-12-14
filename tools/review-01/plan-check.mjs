import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { consumerRoot } from '@eval02/consumer-bindings';
import { createPilotPlan, loadPlan, planHash, writePlan } from '@exp/plan';

const temp = await mkdtemp(join(tmpdir(), 'review01-plan-'));
const historical = 'artifacts/exp-01-f4/v3-validation-20261212-01';
const checksum = async (path) =>
  createHash('sha256')
    .update(await readFile(path))
    .digest('hex');
const originalHash = await checksum(`${historical}/plan.json`);

try {
  const plan = await createPilotPlan({
    runId: 'review-01-offline-new-consumer',
    createdAt: '2026-12-14T00:00:00Z',
    baseUrl: 'http://127.0.0.1:3000',
    serviceId: 'kotobahub',
    timeoutMs: 120000,
    serverConfigSha256: null,
  });
  await writePlan(join(temp, 'run'), plan);

  assert.deepEqual(await loadPlan(join(temp, 'run')), plan);
  assert.equal(
    plan.bindings[`${consumerRoot}/manifest.json`],
    await checksum(`${consumerRoot}/manifest.json`),
  );
  assert.equal(plan.parentCount, 72);
  assert.equal(plan.slots.length, 96);
  await assert.rejects(loadPlan(historical), /Plan\/binding berubah; buat run\/cohort baru/);
  assert.equal(await checksum(`${historical}/plan.json`), originalHash);

  const report = {
    schemaVersion: 'review-01-new-plan-verification-v1',
    verifiedAt: new Date().toISOString(),
    node: process.version,
    status: 'PASS_NEW_PLAN_ROUNDTRIP_HISTORICAL_PLAN_REJECTED_UNCHANGED',
    planSha256: planHash(plan),
    sourceBindings: Object.keys(plan.bindings).length,
    consumerManifestSha256: plan.bindings[`${consumerRoot}/manifest.json`],
    parents: plan.parentCount,
    childSlots: plan.slots.length,
    historicalPlanSha256: originalHash,
    providerCalls: 0,
    mainFreezeReady: false,
  };

  if (process.argv[2]) {
    await writeFile(process.argv[2], JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  }

  console.log(JSON.stringify(report, null, 2));
} finally {
  await rm(temp, { recursive: true, force: true });
}
