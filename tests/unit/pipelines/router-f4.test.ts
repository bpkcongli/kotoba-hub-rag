import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import {
  candidate,
  contextConfig,
  ragRequest,
  secondSkill,
  skill,
} from '@tests/__fixtures__/context-fixture';
import { admit, clock, signal } from '@tests/__fixtures__/generation-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import {
  routeInitialEvidence as replayDecision,
  routerConfigurationHash as replayHash,
} from '@/modules/observability/application/event-contracts/routing-v1';
import { parseTraceEvent } from '@/modules/observability/application/events';
import { buildContext } from '@/modules/rag/application/context/builder';
import { createAdaptiveRunner } from '@/modules/rag/application/pipelines/adaptive';
import { createAdaptiveInitialStage } from '@/modules/rag/application/pipelines/adaptive-initial';
import { readDeepPolicy } from '@/modules/rag/application/pipelines/deep-config';
import { createQueryRewriter } from '@/modules/rag/application/pipelines/rewrite';
import {
  extractCandidateRouterFeatures,
  extractRouterFeatures,
  parseRouterFeatures,
  parseRouterPolicy,
  readRouterPolicy,
  routeInitialEvidence,
  routerConfigurationHash,
  type RouterPolicy,
} from '@/modules/rag/application/pipelines/router';

const candidatePolicy = (extra: Readonly<Record<string, string>> = {}): RouterPolicy =>
  readRouterPolicy({
    ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v2',
    ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT: '1',
    ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: '0.4',
    ...extra,
  });

function fixture(
  rows = [
    candidate(1, [skill], undefined, { score: 0.8 }),
    candidate(2, [secondSkill], undefined, { score: 0.4 }),
  ],
  cap = 8192,
) {
  const request = ragRequest('generate');
  const targets = request.payload.context.catalog.map((row) => row.skillCode);
  const built = buildContext(
    contextConfig({ evidenceCapTokens: cap }),
    'generate',
    request,
    rows,
    targets,
  );

  return {
    request,
    targets,
    rows,
    built,
    features: extractCandidateRouterFeatures(targets, rows, built),
  };
}

await test('v2 weakest selected skill score has inclusive boundary; v1 default and legacy hash stay unchanged', () => {
  const { features } = fixture();
  const policy = candidatePolicy();
  const original = readRouterPolicy();

  assert.equal(features.minTargetSelectedSupport, 1);
  assert.equal(features.weakestTargetBestSelectedCosine, 0.4);
  assert.equal(routeInitialEvidence(policy, features).initialDecision, 'FAST');
  assert.equal(
    routeInitialEvidence(
      candidatePolicy({ ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: '0.400001' }),
      features,
    ).initialDecision,
    'DEEP',
  );
  assert.equal(
    routeInitialEvidence(candidatePolicy({ ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT: '2' }), features)
      .initialDecision,
    'DEEP',
  );
  assert.deepEqual(original, {
    version: 'adp-01-router-v1',
    calibrationStatus: 'PROVISIONAL',
    minUniqueCandidates: 1,
    minSelectedChunks: 1,
    minSkillCoverage: 1,
  });
  assert.equal(
    routerConfigurationHash(original),
    'b911aefe2cffb092a7bf920ee2f174e3bd5cafd087def7d45ed1a969943db6e1',
  );
  assert.notEqual(
    routerConfigurationHash(policy),
    routerConfigurationHash(candidatePolicy({ ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT: '2' })),
  );
  assert.equal(replayHash(policy), routerConfigurationHash(policy));
  assert.deepEqual(replayDecision(policy, features), routeInitialEvidence(policy, features));
});

await test('only selected distinct syllabus content supports targets; guidance/dropped chunks cannot inflate features', () => {
  const rubric = {
    guidanceId: 'g',
    guidanceRevision: 1,
    guidanceContentSha256: 'a'.repeat(64),
    policyId: 'p',
    policyRevision: 1,
    policyContentSha256: 'b'.repeat(64),
  };
  const guidance = candidate(1, [skill, secondSkill], 'Global guidance', { rubric, score: 0.99 });
  const { features } = fixture([
    guidance,
    candidate(2, [skill], undefined, { score: 0.8 }),
    candidate(3, [secondSkill], undefined, { score: 0.3 }),
  ]);

  assert.equal(features.topScore, 0.99);
  assert.equal(features.weakestTargetBestSelectedCosine, 0.3);
  assert.equal(features.minTargetSelectedSupport, 1);
  assert.equal(routeInitialEvidence(candidatePolicy(), features).initialDecision, 'DEEP');

  const duplicate = candidate(1, [skill, secondSkill]);
  const deduped = fixture([duplicate, candidate(2, [skill, secondSkill], duplicate.text)]);
  const dropped = fixture([candidate(1, [skill, secondSkill])], 1);
  const guidanceOnly = fixture([guidance]);

  assert.equal(deduped.features.minTargetSelectedSupport, 1);
  assert.equal(dropped.features.minTargetSelectedSupport, 0);
  assert.equal(dropped.features.weakestTargetBestSelectedCosine, null);
  assert.equal(guidanceOnly.features.skillCoverage, 0);
  assert.equal(guidanceOnly.features.minTargetSelectedSupport, 0);
  assert.equal(guidanceOnly.features.weakestTargetBestSelectedCosine, null);
  assert.ok(
    routeInitialEvidence(candidatePolicy(), guidanceOnly.features).reasons.includes(
      'LOW_TARGET_SELECTED_SUPPORT',
    ),
  );
  assert.ok(
    routeInitialEvidence(candidatePolicy(), guidanceOnly.features).reasons.includes(
      'MISSING_TARGET_COSINE',
    ),
  );
});

await test('missing selected support remains null/zero and empty retrieval has valid seven-reason trace replay', () => {
  const { features } = fixture([]);
  const policy = candidatePolicy();
  const decision = routeInitialEvidence(policy, features);

  assert.equal(features.weakestTargetBestSelectedCosine, null);
  assert.equal(features.minTargetSelectedSupport, 0);
  assert.equal(decision.reasons.length, 7);
  assert.deepEqual(replayDecision(policy, features), decision);
  assert.equal(
    routeInitialEvidence(
      candidatePolicy({ ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: 'DISABLED' }),
      features,
    ).initialDecision,
    'DEEP',
  );
});

await test('strict v2 config/feature parsing rejects labels, mismatched versions, invalid numbers and HYBRID scores', () => {
  const { features, rows, targets, built } = fixture();
  const policy = candidatePolicy();
  const base = extractRouterFeatures(targets, rows, built);

  for (const extra of [
    { expected_route: 'DEEP' },
    { complexity: 'COMPLEX' },
    { qrels: [] },
    { answer_key: 'hidden' },
    { minTargetSelectedSupport: 65 },
    { weakestTargetBestSelectedCosine: NaN },
    { minTargetSelectedSupport: 0 },
    { scoreType: 'rrf_k60_zero_based' },
  ]) {
    assert.throws(() => parseRouterFeatures({ ...features, ...extra }));
  }

  for (const raw of ['NaN', 'Infinity', ' 0.4', '', '0.4x', '2', true, 0.4]) {
    assert.throws(() =>
      readRouterPolicy({
        ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v2',
        ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: raw,
      }),
    );
  }

  assert.throws(() => readRouterPolicy({ ADAPTIVE_ROUTER_POLICY_VERSION: 'unknown' }));
  assert.throws(() => parseRouterPolicy({ ...policy, calibrationStatus: 'CALIBRATED' }));
  assert.throws(() => routeInitialEvidence(policy, base));
  assert.throws(() => routeInitialEvidence(readRouterPolicy(), features));
  assert.throws(() =>
    extractCandidateRouterFeatures(
      targets,
      rows.map((row) => ({ ...row, scoreType: 'rrf_k60_zero_based' })),
      built,
    ),
  );
});

await test('v2 stage1 parity and actual fixture DEEP obey original filters, budgets, two stages and one rewrite', async (t) => {
  const state = await setupAdaptive(t, { fast: true });
  const request = structuredClone(state.request);
  const single = structuredClone(request);
  single.mode = 'SINGLE_STAGE';
  single.request_id = 'f4000000-0000-4000-8000-000000000001';
  single.payload.metadata.requestId = single.request_id;
  const singleId = await admit(state.observations, 'generate', single);

  await state.run('generate', single, singleId, signal);

  const id = await admit(state.observations, 'generate', request);
  const run = createAdaptiveRunner(
    state.index,
    state.stage,
    state.build,
    state.generate,
    createQueryRewriter(state.generator),
    state.hf.reranker,
    state.observations,
    undefined,
    candidatePolicy(),
    readDeepPolicy({ ADAPTIVE_REWRITE_ENABLED: 'true' }),
    clock,
  );
  const result = await run('generate', request, id, signal);
  const adaptiveTrace = await trace(state.directory, id);
  const singleTrace = await trace(state.directory, singleId);
  const retrievals = adaptiveTrace.flatMap((row) =>
    row.data.kind === 'retrieval_completed' ? [row.data] : [],
  );
  const initialSingle = singleTrace.find((row) => row.data.kind === 'retrieval_completed');
  const initialContext = adaptiveTrace.find((row) => row.data.kind === 'context_built');
  const singleContext = singleTrace.find((row) => row.data.kind === 'context_built');

  assert.equal(result.meta.path, 'DEEP');
  assert.equal(result.meta.counters.retrieval_stage_count, 2);
  assert.equal(result.meta.counters.rewrite_call_count, 1);
  assert.equal(result.meta.counters.rerank_call_count, 1);
  assert.equal(result.meta.counters.model_call_count, 5);
  assert.equal(result.meta.cost.total_online_usd, null);
  assert.equal(retrievals.length, 2);
  assert.deepEqual(retrievals[0]?.scope, retrievals[1]?.scope);
  assert.ok(initialSingle?.data.kind === 'retrieval_completed');
  assert.deepEqual(retrievals[0]?.candidates, initialSingle.data.candidates);
  assert.equal(retrievals[0]?.configurationHash, initialSingle.data.configurationHash);
  assert.ok(
    initialContext?.data.kind === 'context_built' && singleContext?.data.kind === 'context_built',
  );
  assert.deepEqual(initialContext.data.selected, singleContext.data.selected);
  assert.deepEqual(initialContext.data.budget, singleContext.data.budget);
  assert.ok(
    initialContext.data.budget.totalReservedTokens <=
      initialContext.data.budget.contextWindowTokens,
  );

  const route = adaptiveTrace.find((row) => row.data.kind === 'routing_decided');

  assert.ok(route?.data.kind === 'routing_decided');
  assert.equal(route.data.policy.version, 'exp01-f4-router-v2');
  assert.ok(route.data.reasons.includes('LOW_WEAKEST_TARGET_COSINE'));

  const routeData = route.data;

  assert.doesNotThrow(() => parseTraceEvent(route));
  assert.throws(() =>
    parseTraceEvent({
      ...route,
      data: { ...route.data, features: { ...routeData.features, expected_route: 'DEEP' } },
    }),
  );
  assert.throws(() =>
    parseTraceEvent({ ...route, data: { ...route.data, configurationHash: '0'.repeat(64) } }),
  );
  assert.deepEqual(
    (await state.observations.exportAccounting()).input.calls
      .slice(2)
      .map((row) => row.accounting.purpose),
    ['query', 'rewrite', 'query', 'rerank', 'generate'],
  );
});

await test('v2 FAST opt-in records replayable trace and makes no deep calls', async (t) => {
  const state = await setupAdaptive(t, { fast: true });
  const id = await admit(state.observations, 'generate', state.request);
  const initial = createAdaptiveInitialStage(
    state.index,
    state.stage,
    state.build,
    state.observations,
    candidatePolicy({ ADAPTIVE_MIN_WEAKEST_TARGET_COSINE: '0.2' }),
    clock,
  );

  const result = await initial('generate', state.request, {
    executionId: id,
    deadlineAt: state.request.deadline_at,
    signal,
  });

  assert.equal(result.decision.initialDecision, 'FAST');
  assert.equal(result.decision.finalPath, null);
  assert.equal(state.requests.search.length, 1);
  assert.equal(state.rerankWire.length, 0);
  assert.equal(state.requests.generation.length, 0);

  for (const row of await trace(state.directory, id)) {
    assert.doesNotThrow(() => parseTraceEvent(row));
  }
});
