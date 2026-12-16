import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile, cp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { finalPaths, verifyFrozenPackage, writeFrozenPackage } from './finalize.ts';
import {
  createMainRuntimePlan,
  mainRuntimePlanHash,
  runMainRuntime,
  type MainCharges,
  type MainRuntimePolicy,
} from './main-runtime.ts';
import { sha256 } from './prepare.ts';

const directory = await mkdtemp(resolve(tmpdir(), 'exp02-final-audit-'));

try {
  const frozen = await verifyFrozenPackage(finalPaths.frozen);
  const regenerated = resolve(directory, 'regenerated');
  await writeFrozenPackage(regenerated);
  await verifyFrozenPackage(regenerated);
  await assert.rejects(writeFrozenPackage(regenerated), /EEXIST/u);

  const tampered = resolve(directory, 'tampered');
  await cp(regenerated, tampered, { recursive: true });
  const changed = structuredClone(frozen.manifest);
  changed.paidDispatchReady = true;
  await writeFile(resolve(tampered, 'manifest.json'), JSON.stringify(changed));
  await assert.rejects(verifyFrozenPackage(tampered), /Frozen artifact changed/u);
  const changedSchedule = structuredClone(frozen.schedule);
  changedSchedule.slots.reverse();
  await writeFile(resolve(tampered, 'manifest.json'), JSON.stringify(frozen.manifest));
  await writeFile(resolve(tampered, 'schedule.json'), JSON.stringify(changedSchedule));
  await assert.rejects(verifyFrozenPackage(tampered), /Frozen artifact changed/u);

  const config = JSON.parse(await readFile(finalPaths.config, 'utf8')) as {
    runtimeConfiguration: unknown;
  };
  const plan = await createMainRuntimePlan(
    {
      runId: 'exp-03-main-v1',
      seed: 'exp-02-v1-main-schedule-20261214',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    config.runtimeConfiguration,
  );
  const charges: MainCharges = { openai: 500, hf: 100, judge: 200, other: 0 };
  const reservations = Object.fromEntries(plan.slots.map((slot) => [slot.requestId, charges]));
  const evidencePath = resolve(directory, 'synthetic-financial-evidence.json');
  const evidence = {
    schemaVersion: 'exp-03-conservative-financial-caps-v1',
    runId: plan.options.runId,
    currency: 'USD',
    status: 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS',
    unknownAmountsRepresentedAsNull: true,
    evidenceBasis: 'SYNTHETIC_TEST_ONLY_FINANCIAL_ADMISSION_FIXTURE_NO_PROVIDER_COST_CLAIM',
    reservations,
  };
  await writeFile(evidencePath, JSON.stringify(evidence));
  const policy: MainRuntimePolicy = {
    schemaVersion: 'exp-02-main-policy-v1',
    scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS',
    planSha256: mainRuntimePlanHash(plan),
    effectiveConfigSha256: plan.effectiveConfigSha256,
    freezeSha256: sha256(await readFile(resolve(finalPaths.frozen, 'manifest.json'))),
    approvedBy: 'SYNTHETIC_TEST_ONLY_NOT_A_LIVE_RUN',
    approvedAt: plan.options.createdAt,
    provenance: 'OBSERVED_OUTPUTS',
    freezeDirectory: finalPaths.frozen,
    financialEvidencePath: evidencePath,
    financialEvidenceSha256: sha256(await readFile(evidencePath)),
    financialCeilingUsd: 20,
    maxDispatches: 2400,
    concurrency: 1,
    retries: 0,
    reservations,
  };
  let fakeDispatches = 0;
  const fakeTransport = {
    effectiveConfigSha256: plan.effectiveConfigSha256,
    dispatch: () => {
      fakeDispatches++;

      return Promise.resolve({
        outcome: 'FAILED' as const,
        charges,
        body: { provenance: 'SYNTHETIC_TEST_ONLY' },
      });
    },
  };
  const first = await runMainRuntime(
    resolve(directory, 'admission'),
    plan,
    policy,
    config.runtimeConfiguration,
    fakeTransport,
    { maxNewDispatches: 1 },
  );
  const resumed = await runMainRuntime(
    resolve(directory, 'admission'),
    plan,
    policy,
    config.runtimeConfiguration,
    fakeTransport,
    { maxNewDispatches: 0 },
  );

  assert.equal(first.dispatched, 1);
  assert.equal(first.completed, 1);
  assert.equal(resumed.dispatched, 0);
  assert.equal(resumed.completed, 1);
  assert.equal(fakeDispatches, 1);
  await assert.rejects(
    runMainRuntime(
      resolve(directory, 'rejected'),
      plan,
      { ...policy, financialEvidenceSha256: '0'.repeat(64) },
      config.runtimeConfiguration,
      fakeTransport,
    ),
  );
  assert.equal(fakeDispatches, 1);

  console.log(
    JSON.stringify(
      {
        status: 'PASS',
        provenance: 'SYNTHETIC_TEST_ONLY',
        frozenRegeneration: 'IDENTICAL',
        overwrite: 'REFUSED',
        forgedReadiness: 'REFUSED',
        scheduleTamper: 'REFUSED',
        observedAdmissionBranch: 'VERIFIED_WITH_FROZEN_PACKAGE_AND_SYNTHETIC_FINANCIAL_FIXTURE',
        fakeDispatches,
        providerCalls: 0,
        resumeDispatches: 0,
        wrongFinancialEvidenceHash: 'REFUSED',
        liveEffectiveConfigVerified: false,
        paidDispatchReady: false,
      },
      null,
      2,
    ),
  );
} finally {
  await rm(directory, { recursive: true, force: true });
}
