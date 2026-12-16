import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import {
  validateMainDryRun,
  validateApprovedConfiguration,
  validateFinalDecisions,
  finalPaths,
} from './finalize.ts';

const raw = JSON.parse(await readFile(finalPaths.decisions, 'utf8')) as Record<string, unknown>;

await test('Explicit final user approvals retain all-inclusive budget and no outstanding policy decisions', () => {
  const result = validateFinalDecisions(raw);

  assert.deepEqual(result.remainingResearcherPolicyApprovals, []);
  assert.equal(result.executedProviderCalls, 0);
  assert.equal(
    result.experimentFrozen,
    false,
    'Approval record remains historical; final manifest owns technical freeze',
  );
});

await test('Missing alias/Q3/manual approvals cannot become a technical freeze', () => {
  for (const key of ['modelIdentity', 'q3', 'manual']) {
    const changed = structuredClone(raw);
    changed[key] = {};

    assert.throws(() => validateFinalDecisions(changed));
  }
});

await test('Larger budget, omitted charge classes and increased cohort scope are rejected', () => {
  const budget = raw.budget as Record<string, unknown>;
  const scope = raw.scope as Record<string, unknown>;

  assert.throws(() => validateFinalDecisions({ ...raw, budget: { ...budget, maximum: 21 } }));
  assert.throws(() =>
    validateFinalDecisions({ ...raw, budget: { ...budget, scope: 'OPENAI_ONLY' } }),
  );
  assert.throws(() => validateFinalDecisions({ ...raw, scope: { ...scope, cohorts: 2 } }));
});

await test('Environment mismatch, partial approvals, unknown-cost-as-zero policy and topups are rejected', () => {
  const budget = raw.budget as Record<string, unknown>;

  assert.throws(() => validateFinalDecisions({ ...raw, environmentPin: '24.22.1' }));
  assert.throws(() =>
    validateFinalDecisions({ ...raw, remainingResearcherPolicyApprovals: ['Q3'] }),
  );
  assert.throws(() =>
    validateFinalDecisions({ ...raw, budget: { ...budget, unknownCostPolicy: 'ZERO' } }),
  );
  assert.throws(() =>
    validateFinalDecisions({ ...raw, budget: { ...budget, topUpAuthorized: true } }),
  );
});

await test('Approved main policy preserves exact pilot settings except main ledger location', async () => {
  const config = JSON.parse(await readFile(finalPaths.config, 'utf8')) as Record<string, unknown>;
  const pilot: unknown = JSON.parse(
    await readFile('artifacts/exp-01-f4/v3-validation-20261212-01/server-config.json', 'utf8'),
  );

  validateApprovedConfiguration(config, pilot);
  const changed = structuredClone(config);
  const runtime = changed.runtimeConfiguration as Record<string, Record<string, unknown>>;

  assert.ok(runtime.retrieval);

  runtime.retrieval.limit = 6;

  assert.throws(() => validateApprovedConfiguration(changed, pilot));
});

await test('Dry-run proof must bind exact cohort, seed, deadline, dataset and plan; counts alone are insufficient', () => {
  const expected = {
    options: {
      runId: 'exp-03-main-v1',
      seed: 'fixed',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    planSha256: 'plan',
    effectiveConfigSha256: 'config',
    datasetSha256: 'dataset',
  };
  const evidence = {
    status: 'OFFLINE_MAIN_CONSUMER_VERIFIED',
    provenance: 'SYNTHETIC_TEST_ONLY',
    ...expected,
    runtimeConfigurationSha256: 'config',
    scheduledCases: 120,
    scheduledParents: 1800,
    scheduledChildren: 2400,
    first: { dispatched: 2400, complete: true, holdReason: null },
    resumed: { dispatched: 0, complete: true },
    newExecution: {
      generatorRuns: 0,
      judgeRuns: 0,
      providerCalls: 0,
      fakeTransportDispatches: 2400,
    },
    liveEffectiveConfigVerified: false,
    paidDispatchReady: false,
  };

  validateMainDryRun(evidence, expected);

  for (const field of ['runId', 'seed', 'timeoutMs']) {
    assert.throws(() =>
      validateMainDryRun(
        { ...evidence, options: { ...expected.options, [field]: 'different' } },
        expected,
      ),
    );
  }

  assert.throws(() => validateMainDryRun({ ...evidence, planSha256: 'other' }, expected));
  assert.throws(() => validateMainDryRun({ ...evidence, datasetSha256: 'other' }, expected));
  assert.throws(() => validateMainDryRun({ ...evidence, paidDispatchReady: true }, expected));
});
