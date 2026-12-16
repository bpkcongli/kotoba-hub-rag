import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { EMBEDDING_CONFIG_ID } from '@/modules/knowledge/application/embedding-configuration';
import { buildCandidate, loadMain, materializeMain, root, sha256 } from './prepare.ts';
import { scoreSourcePolicy, type CalibrationGroup } from './score-source.ts';

export const finalPaths = {
  decisions: `${root}/final-decisions-20261216.json`,
  analysis: `${root}/analysis-plan-final-20261216.json`,
  config: `${root}/main-config-approved-20261216.json`,
  verification: `${root}/final-technical-verification-20261216.json`,
  frozen: `${root}/frozen-20261216`,
} as const;

function object(value: unknown): Record<string, unknown> {
  assert.ok(value !== null && typeof value === 'object' && !Array.isArray(value));

  return value as Record<string, unknown>;
}

async function json(path: string): Promise<unknown> {
  return JSON.parse(await readFile(path, 'utf8')) as unknown;
}

export function validateFinalDecisions(raw: unknown): Record<string, unknown> {
  const decisions = object(raw);

  assert.equal(decisions.schemaVersion, 'exp-02-final-researcher-decisions-v1');
  assert.equal(decisions.authority, 'PROJECT_RESEARCHER_USER');
  assert.equal(decisions.configurationApproved, true);
  assert.equal(decisions.mainExecutionScopeApproved, true);
  assert.equal(decisions.paidExecutionScopeApproved, true);
  assert.deepEqual(decisions.remainingResearcherPolicyApprovals, []);
  assert.equal(decisions.environmentPin, '24.22.3');

  const scope = object(decisions.scope);

  assert.deepEqual(
    [
      scope.cohorts,
      scope.cases,
      scope.repetitions,
      scope.scheduledParents,
      scope.scheduledOperations,
    ],
    [1, 120, 5, 1800, 2400],
  );
  assert.deepEqual(scope.modes, ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE']);

  const budget = object(decisions.budget);

  assert.equal(budget.maximum, 20);
  assert.equal(budget.currency, 'USD');
  assert.equal(budget.scope, 'ALL_COHORT_CHARGES_INCLUDING_OPENAI_ONLINE_JUDGE_AND_HF');
  assert.equal(
    budget.unknownCostPolicy,
    'HOLD_DISPATCH_UNLESS_CONSERVATIVE_FINANCIAL_UPPER_BOUND_RESERVED_WITHIN_TOTAL_CEILING',
  );
  assert.equal(budget.topUpAuthorized, false);
  assert.equal(object(decisions.q3).accepted, true);

  const manual = object(decisions.manual);

  assert.equal(manual.policyApproved, true);
  assert.equal(manual.group, 'OPERATION_X_COMPONENT_ALL_MODES_AND_REPETITIONS');
  assert.equal(
    manual.missingCoverage,
    'NOT_EVALUABLE_FOR_ENTIRE_GROUP_NO_PARTIAL_MANUAL_JUDGE_MIX',
  );
  assert.equal(object(decisions.analysis).methodAndEffectApproved, true);
  assert.equal(object(decisions.modelIdentity).requestedAliasWithPilotEvidenceAccepted, true);
  assert.equal(object(decisions.modelIdentity).servedRevision, null);
  assert.equal(object(decisions.modelIdentity).hiddenFallbackAllowed, false);

  return decisions;
}

export function validateApprovedConfiguration(raw: unknown, pilotRaw: unknown): void {
  const config = object(raw);
  const pilot = object(pilotRaw);
  const runtime = object(config.runtimeConfiguration);
  const keys = [
    'app',
    'hf',
    'qdrant',
    'openAi',
    'retrieval',
    'context',
    'evidence',
    'router',
    'deep',
    'execution',
    'rubric',
    'providers',
  ];
  const expected = Object.fromEntries(keys.map((key) => [key, structuredClone(pilot[key])]));
  object(expected.app).observationDirectory = 'artifacts/exp-03/exp-03-main-v1/ledger';

  assert.deepEqual(runtime, expected, 'Main config must retain approved pilot policy');
  assert.deepEqual(config.controls, {
    retrievalProfile: 'DENSE',
    sparseEnabled: false,
    fusion: null,
    topK: 5,
    candidateLimit: 20,
    rerankPoolLimit: 10,
    maxStages: 2,
    rewriteEnabled: false,
    httpRetries: 0,
    providerRetries: 0,
    schemaRetries: 0,
    deadlineMs: 120000,
    concurrency: 1,
    responseQueryCache: 'OFF',
    warmup: 'NONE',
    contextEvidenceCapTokens: 8192,
    maxModelCalls: 72,
    providerCache: 'PROVIDER_MANAGED_OBSERVED_IN_USAGE',
  });
}

export function validateMainDryRun(
  raw: unknown,
  expected: {
    options: unknown;
    planSha256: string;
    effectiveConfigSha256: string;
    datasetSha256: string;
  },
): void {
  const evidence = object(raw);

  assert.equal(evidence.status, 'OFFLINE_MAIN_CONSUMER_VERIFIED');
  assert.equal(evidence.provenance, 'SYNTHETIC_TEST_ONLY');
  assert.deepEqual(evidence.options, expected.options);
  assert.equal(evidence.planSha256, expected.planSha256);
  assert.equal(evidence.runtimeConfigurationSha256, expected.effectiveConfigSha256);
  assert.equal(evidence.datasetSha256, expected.datasetSha256);
  assert.deepEqual(
    [evidence.scheduledCases, evidence.scheduledParents, evidence.scheduledChildren],
    [120, 1800, 2400],
  );
  assert.equal(object(evidence.first).dispatched, 2400);
  assert.equal(object(evidence.first).complete, true);
  assert.equal(object(evidence.first).holdReason, null);
  assert.equal(object(evidence.resumed).dispatched, 0);
  assert.equal(object(evidence.resumed).complete, true);
  assert.deepEqual(evidence.newExecution, {
    generatorRuns: 0,
    judgeRuns: 0,
    providerCalls: 0,
    fakeTransportDispatches: 2400,
  });
  assert.equal(evidence.liveEffectiveConfigVerified, false);
  assert.equal(evidence.paidDispatchReady, false);
}

async function verifyMap(raw: unknown): Promise<void> {
  const map = object(raw);

  assert.ok(Object.keys(map).length > 0);

  for (const [path, hash] of Object.entries(map)) {
    assert.ok(!path.startsWith('/') && !path.split('/').includes('..'));
    assert.equal(typeof hash, 'string');
    assert.match(String(hash), /^[a-f0-9]{64}$/u);
    assert.equal(sha256(await readFile(path)), hash, `Binding changed: ${path}`);
  }
}

export async function buildFrozenPackage() {
  assert.equal(process.versions.node, '24.22.3', 'Use the frozen Node version');

  const decisions = validateFinalDecisions(await json(finalPaths.decisions));
  const q3 = object(decisions.q3);

  assert.equal(sha256(await readFile(String(q3.evidence))), q3.sha256);
  assert.equal(
    sha256(await readFile(`${root}/analysis-plan.json`)),
    object(decisions.analysis).basisSha256,
  );

  const analysis = object(await json(finalPaths.analysis));

  assert.equal(analysis.numericImplementationVerified, true);
  assert.equal(analysis.researcherDecision, finalPaths.decisions);
  assert.deepEqual(analysis.approvalsRequired, []);
  assert.equal(object(analysis.dependence).assumptionsVerified, false);
  assert.equal(object(analysis.onboardingQuality).reliabilityAccepted, true);

  const config = object(await json(finalPaths.config));
  validateApprovedConfiguration(
    config,
    await json('artifacts/exp-01-f4/v3-validation-20261212-01/server-config.json'),
  );

  assert.equal(config.status, 'FROZEN_RESEARCH_CONFIG_OFFLINE_VERIFIED');
  assert.equal(config.actualMainRuntimeVerified, false);

  const runtime = object(config.runtimeConfiguration);
  const index = object(object(runtime.retrieval).index);

  assert.equal(index.embeddingConfigId, EMBEDDING_CONFIG_ID);

  const observedIndex = object(
    await json('research/indexing/data-03-v2/rubric-index-manifest.json'),
  );

  assert.equal(observedIndex.embeddingConfigId, EMBEDDING_CONFIG_ID);
  assert.equal(index.contentDigest, observedIndex.contentDigest);
  assert.equal(index.indexRevision, observedIndex.indexRevision);

  const verification = object(await json(finalPaths.verification));

  assert.equal(verification.schemaVersion, 'exp-02-final-technical-verification-v1');
  assert.equal(verification.status, 'PASS_OFFLINE');
  assert.equal(verification.executedProviderCalls, 0);
  assert.equal(verification.node, '24.22.3');

  await verifyMap(verification.sourceBindings);
  await verifyMap(verification.evidenceBindings);
  const { createMainRuntimePlan, mainRuntimePlanHash } = await import('./main-runtime.ts');
  const expectedPlan = await createMainRuntimePlan(
    {
      runId: 'exp-03-main-v1',
      seed: 'exp-02-v1-main-schedule-20261214',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    config.runtimeConfiguration,
  );
  validateMainDryRun(verification.mainDryRun, {
    ...expectedPlan,
    planSha256: mainRuntimePlanHash(expectedPlan),
  });
  const checks = object(verification.checks);

  for (const name of [
    'typescriptTests',
    'pythonTests',
    'typecheck',
    'lint',
    'format',
    'mainDryRun',
    'inheritedBindings',
  ]) {
    assert.equal(object(checks[name]).exitCode, 0, `Required check failed/missing: ${name}`);
  }

  const candidate = await buildCandidate();
  const dataset = await loadMain();
  const { parents, slots } = materializeMain(
    dataset,
    'exp-02-v1-main-schedule-20261214',
    'exp-03-main-v1',
  );
  const calibration = object(
    await json('research/evaluation/eval-02-v2/execution-20261213/results.json'),
  );

  assert.ok(Array.isArray(calibration.componentGroups));

  const policy = scoreSourcePolicy(calibration.componentGroups as CalibrationGroup[]);

  assert.equal(policy.filter((row) => row.source === 'MANUAL_ALL_OR_NE').length, 18);
  assert.equal(policy.filter((row) => row.source === 'JUDGE_V2_WITH_MAIN_AUDIT').length, 9);

  const bindings: Record<string, string> = { ...candidate.manifest.bindings };

  for (const path of [
    ...Object.values(finalPaths).filter((path) => path !== finalPaths.frozen),
    'docs/research/EXP-02-final-decisions.md',
    'docs/research/EXP-02-freeze-readiness.md',
    'docs/research/EXP-02-Q3-agreement.md',
  ])
    bindings[path] = sha256(await readFile(path));

  for (const directory of [`${root}/q3-agreement-20261216`]) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (entry.isFile()) {
        const path = `${directory}/${entry.name}`;
        bindings[path] = sha256(await readFile(path));
      }
    }
  }

  for (const [path, hash] of Object.entries(object(verification.evidenceBindings))) {
    assert.equal(typeof hash, 'string');
    bindings[path] = String(hash);
  }

  const gates = [
    'G-DATA',
    'G-PROVIDER',
    'G-RUBRIC',
    'G-JUDGE',
    'G-PILOT',
    'G-ANALYSIS',
    'G-RUNTIME',
    'G-FREEZE',
  ].map((id) => ({
    id,
    status: 'PASS_FOR_RESEARCH_FREEZE',
    evidence: [
      finalPaths.decisions,
      finalPaths.analysis,
      finalPaths.config,
      finalPaths.verification,
    ],
  }));

  return {
    manifest: {
      schemaVersion: 'exp-02-frozen-research-manifest-v1',
      task: 'EXP-02',
      status: 'FROZEN',
      frozenDate: '2026-12-16',
      experimentFrozen: true,
      mainExecutionAuthorized: true,
      paidExecutionAuthorized: true,
      paidDispatchReady: false,
      authorizationMeaning:
        'ONE_BOUND_FROZEN_COHORT_ONLY_SUBJECT_TO_EXECUTABLE_PRE_DISPATCH_GUARDS',
      researcherSignoff: finalPaths.decisions,
      researcherSignoffSha256: sha256(await readFile(finalPaths.decisions)),
      runId: 'exp-03-main-v1',
      dataset: {
        version: candidate.manifest.datasetVersion,
        sha256: candidate.manifest.datasetSha256,
      },
      analysisPlan: {
        path: finalPaths.analysis,
        sha256: sha256(await readFile(finalPaths.analysis)),
      },
      approvedConfig: {
        path: finalPaths.config,
        sha256: sha256(await readFile(finalPaths.config)),
      },
      judgeInstrument: 'eval-02-v2',
      index: observedIndex,
      pricing: {
        snapshot: 'configs/pricing/obs-02-v1.json',
        sha256: sha256(await readFile('configs/pricing/obs-02-v1.json')),
        currency: 'USD',
        allInclusiveCeiling: 20,
        actualCostsObserved: null,
      },
      scope: decisions.scope,
      budget: decisions.budget,
      serviceCommit: candidate.manifest.serviceCommit,
      sourcePolicy: 'CONTENT_HASHES_AUTHORITATIVE_WORKTREE_NOT_A_CLEAN_RELEASE_CLAIM',
      effectiveConfigScope: 'FROZEN_RESEARCH_CONFIG_CONSUMED_BY_OFFLINE_MAIN_DRY_RUN',
      runtimeConfigurationSha256: sha256(JSON.stringify(config.runtimeConfiguration)),
      liveEffectiveConfigVerified: false,
      liveIndexChecked: false,
      actualFinancialReservationBounds: null,
      preDispatchRequired: [
        'VERIFY_FROZEN_PACKAGE_AND_REGENERATED_MAIN_PLAN',
        'VERIFY_LIVE_EFFECTIVE_SERVER_CONFIGURATION_HASH_EQUALS_FROZEN_CONFIG',
        'VERIFY_CURRENT_INDEX_COMPATIBILITY_NO_DRIFT',
        'PROVIDE_EVIDENCE_SUPPORTED_CONSERVATIVE_CAPS_FOR_OPENAI_HF_JUDGE_OTHER_WITHIN_USD_20',
        'USE_DURABLE_MAIN_CONSUMER_NO_RETRIES_NO_REDELIVERY_OF_UNCERTAIN_STARTED_SLOTS',
      ],
      preDispatchGuard: 'tools/exp-02/main-runtime.ts',
      mainOutputsObserved: false,
      assumptionsEmpiricallyVerified: false,
      mainManualCoverageAvailable: false,
      modelIdentity: decisions.modelIdentity,
      scorePolicy: 'OPERATION_X_COMPONENT_PREDECLARED_NO_SELECTIVE_COMPOSITE_REWEIGHTING',
      compositePolicy:
        'Q4_AND_Q3_JUDGE_V2_ACCEPTED_SCOPE_MAIN_COMPOSITE_AUDIT_REQUIRED_OTHERWISE_ENTIRE_ENDPOINT_MANUAL_OR_NE',
      researchCostEndpoint: 'OPENAI_LLM_ONLINE_INFERENCE_ONLY',
      node: process.versions.node,
      platform: process.platform,
      architecture: process.arch,
      bindings: Object.fromEntries(Object.entries(bindings).sort(([a], [b]) => a.localeCompare(b))),
    },
    schedule: {
      schemaVersion: 'exp-02-frozen-main-schedule-v1',
      runId: 'exp-03-main-v1',
      seed: 'exp-02-v1-main-schedule-20261214',
      parentCount: parents.length,
      operationCount: slots.length,
      slots,
    },
    populations: candidate.populations,
    scoreSourcePolicy: {
      schemaVersion: 'exp-02-score-source-policy-v1',
      group: 'OPERATION_X_COMPONENT_ALL_MODES_REPETITIONS',
      groups: policy,
      manualCoverage: null,
      compositeSource: 'JUDGE_V2_ACCEPTED_SCOPE_WITH_MAIN_AUDIT_NOT_SELECTIVE_COMPONENT_MIX',
    },
    gates,
  };
}

export async function writeFrozenPackage(directory: string): Promise<void> {
  const result = await buildFrozenPackage();
  await mkdir(directory, { recursive: false, mode: 0o700 });

  for (const [name, value] of Object.entries(result)) {
    await writeFile(resolve(directory, `${name}.json`), JSON.stringify(value, null, 2) + '\n', {
      flag: 'wx',
    });
  }
}

export async function verifyFrozenPackage(directory: string) {
  const result = await buildFrozenPackage();

  for (const [name, value] of Object.entries(result)) {
    assert.ok(
      isDeepStrictEqual(await json(resolve(directory, `${name}.json`)), value),
      `Frozen artifact changed: ${name}`,
    );
  }

  return result;
}
