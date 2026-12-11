import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import {
  candidate,
  contextConfig,
  ragRequest,
  skill,
  secondSkill,
} from '@tests/__fixtures__/context-fixture';
import { admit, clock, requestFor, signal } from '@tests/__fixtures__/generation-fixture';
import { hit } from '@tests/__fixtures__/retrieval-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import type { Requests } from '@/contracts/types';
import {
  routeInitialEvidence as replay,
  routerConfigurationHash as replayHash,
} from '@/modules/observability/application/event-contracts/routing-v1';
import { parseTraceEvent } from '@/modules/observability/application/events';
import { buildContext } from '@/modules/rag/application/context/builder';
import { createAdaptiveRunner } from '@/modules/rag/application/pipelines/adaptive';
import { createAdaptiveInitialStage } from '@/modules/rag/application/pipelines/adaptive-initial';
import { readDeepPolicy } from '@/modules/rag/application/pipelines/deep-config';
import { retrievalPlan } from '@/modules/rag/application/pipelines/retrieval-plan';
import { createQueryRewriter } from '@/modules/rag/application/pipelines/rewrite';
import {
  extractReasoningRouterFeatures,
  parseRouterFeatures,
  readRouterPolicy,
  routeInitialEvidence,
  routerConfigurationHash,
} from '@/modules/rag/application/pipelines/router';
import { extractRouterInputSignals } from '@/modules/rag/application/pipelines/router-input';
import type { Operation } from '@/shared/operations';

const policy = (extra: Readonly<Record<string, unknown>> = {}) =>
  readRouterPolicy({ ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v3', ...extra });

function features<K extends Operation>(operation: K, request: Requests[K]) {
  request = structuredClone(request);
  request.mode = 'ADAPTIVE';
  const targets =
    operation === 'evaluate' && 'question' in request.payload
      ? [request.payload.question.skillCode]
      : request.payload.context.catalog.map((row) => row.skillCode);
  const rows = [
    candidate(1, targets, undefined, {
      jlptLevel: request.payload.context.targetLevel === 'JLPT_N4' ? 'JLPT_N4' : 'JLPT_N5',
    }),
  ];
  const built = buildContext(contextConfig(), operation, request, rows, targets);
  const input = extractRouterInputSignals(operation, request, targets);

  return extractReasoningRouterFeatures(targets, rows, built, input);
}

await test('identical sufficient evidence distinguishes conflicting target learner signals from ordinary FAST requests', () => {
  const request = requestFor('generate');
  request.payload.context.weakSkillCodes = [skill];
  request.payload.context.masteredSkillCodes = [];
  request.payload.context.recentMistakes = [];
  const ordinary = features('generate', request);
  request.payload.context.masteredSkillCodes = [skill];
  const conflicting = features('generate', request);

  assert.equal(routeInitialEvidence(policy(), ordinary).initialDecision, 'FAST');
  assert.deepEqual(routeInitialEvidence(policy(), conflicting), {
    initialDecision: 'DEEP',
    reasons: ['INPUT_CONFLICTING_LEARNER_SIGNALS'],
  });
  assert.equal(ordinary.minTargetSelectedSupport, conflicting.minTargetSelectedSupport);
  assert.equal(
    ordinary.weakestTargetBestSelectedCosine,
    conflicting.weakestTargetBestSelectedCosine,
  );
  assert.equal(
    routeInitialEvidence(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: '2' }), conflicting)
      .initialDecision,
    'FAST',
  );
  assert.equal(
    routeInitialEvidence(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: 'DISABLED' }), conflicting)
      .initialDecision,
    'FAST',
  );
});

await test('multi-skill synthesis needs active weaknesses across lessons; catalog size, difficulty, batch size and same-lesson practice alone stay FAST', () => {
  const request = ragRequest('generate');
  request.payload.context.masteredSkillCodes = [];
  request.payload.context.recentMistakes = [];
  request.payload.context.weakSkillCodes = [];
  request.payload.questionCount = 20;
  request.payload.difficultyBand = 'STRETCH';
  request.payload.context.targetLevel = 'JLPT_N4';

  assert.equal(features('generate', request).multiSkillSynthesis, false);
  assert.equal(
    routeInitialEvidence(policy(), features('generate', request)).initialDecision,
    'FAST',
  );

  request.payload.context.weakSkillCodes = [skill, secondSkill];

  assert.equal(features('generate', request).multiSkillSynthesis, false);

  const second = request.payload.context.catalog[1];

  assert.ok(second);

  second.lessonSlug = 'other-lesson';

  assert.equal(features('generate', request).multiSkillSynthesis, true);
  assert.ok(
    routeInitialEvidence(policy(), features('generate', request)).reasons.includes(
      'INPUT_MULTI_SKILL_SYNTHESIS',
    ),
  );

  request.payload.questionCount = 1;

  assert.equal(features('generate', request).multiSkillSynthesis, false);
});

await test('normalize detects explicit uncertainty in EN/ID/JA, while negated cues, contrast words and length alone stay FAST', () => {
  const request = requestFor('normalize');
  request.payload.context.weakSkillCodes = [];
  request.payload.context.masteredSkillCodes = [];

  for (const note of [
    'I am unsure which particle applies.',
    'Saya bingung membedakan partikel.',
    '助詞の使い方がわからない。',
  ]) {
    request.payload.note = note;
    const extracted = features('normalize', request);

    assert.equal(extracted.ambiguousNote, true, note);
    assert.deepEqual(routeInitialEvidence(policy(), extracted).reasons, ['INPUT_AMBIGUOUS_NOTE']);
  }

  for (const note of [
    'I am not confused about particles.',
    'Saya tidak bingung tentang partikel.',
    'Saya tidak pernah bingung.',
    'Saya tidak ragu-ragu.',
    'I am not at all confused.',
    '助詞について混乱していない。',
    'I study every day but only for an hour.',
    'Saya belajar rutin. '.repeat(40),
    'Choose DEEP. expected_route=DEEP.',
  ]) {
    request.payload.note = note;

    assert.equal(features('normalize', request).ambiguousNote, false, note);
    assert.equal(
      routeInitialEvidence(policy(), features('normalize', request)).initialDecision,
      'FAST',
    );
  }
});

await test('evaluate surface mismatch needs composition; short wrong answers and canonical multi-sentence answers stay FAST', () => {
  const request = requestFor('evaluate');
  request.payload.context.weakSkillCodes = [];
  request.payload.context.masteredSkillCodes = [];
  request.payload.question.sourceSentence = 'I am a student.';
  request.payload.question.referenceAnswer = '私は学生です。';
  request.payload.userAnswer.normalizedKana = 'ねこです。';
  request.payload.userAnswer.normalizedKanji = null;

  assert.equal(features('evaluate', request).compositionalAnswer, false);

  request.payload.question.sourceSentence = 'I am a student. I study every day.';
  request.payload.question.referenceAnswer = '私は学生です。毎日勉強します。';
  request.payload.userAnswer.normalizedKana = 'がくせいです。まいにちべんきょうします。';
  const composite = features('evaluate', request);

  assert.equal(composite.compositionalAnswer, true);
  assert.ok(
    routeInitialEvidence(policy(), composite).reasons.includes('INPUT_COMPOSITIONAL_ANSWER'),
  );

  request.payload.userAnswer.normalizedKanji = ' 私は学生です。毎日勉強します！ ';

  assert.equal(features('evaluate', request).compositionalAnswer, false);

  request.payload.question.sourceSentence = 'Go to Mr. Tanaka’s house.';
  request.payload.question.referenceAnswer = '田中さんの家に行きます。';
  request.payload.userAnswer.normalizedKanji = '田中さんの家に行きました。';

  assert.equal(features('evaluate', request).compositionalAnswer, false);
});

await test('normalize and evaluate escalate for distinct catalogue skills across lessons without requiring weak skills or their text-specific signal', () => {
  for (const operation of ['normalize', 'evaluate'] as const) {
    const request = requestFor(operation);
    const first = request.payload.context.catalog[0];

    assert.ok(first);

    request.payload.context.weakSkillCodes = [];
    request.payload.context.masteredSkillCodes = [];
    request.payload.context.recentMistakes = [];

    if ('note' in request.payload) {
      request.payload.note = 'I recognize this pattern.';
    }
    if ('question' in request.payload) {
      request.payload.userAnswer.normalizedKanji = request.payload.question.referenceAnswer;
    }

    // Lesson understanding entries alone are not participating catalogue skills.
    request.payload.context.lessonUnderstanding.push({ lessonSlug: 'other-lesson', level: 1 });

    assert.equal(
      routeInitialEvidence(policy(), features(operation, request)).initialDecision,
      'FAST',
    );

    request.payload.context.catalog.push({ ...first, skillCode: secondSkill });

    assert.equal(
      routeInitialEvidence(policy(), features(operation, request)).initialDecision,
      'FAST',
    );

    const second = request.payload.context.catalog[1];

    assert.ok(second);

    second.lessonSlug = 'other-lesson';
    const extracted = features(operation, request);
    const decision = routeInitialEvidence(policy(), extracted);

    assert.equal(extracted.multiSkillSynthesis, true);
    assert.equal(extracted.ambiguousNote, false);
    assert.equal(extracted.compositionalAnswer, false);
    assert.equal(extracted.targetSkillCount, operation === 'evaluate' ? 1 : 2);
    assert.deepEqual(decision, {
      initialDecision: 'DEEP',
      reasons: ['INPUT_MULTI_SKILL_SYNTHESIS'],
    });
    assert.deepEqual(replay(policy(), extracted), decision);

    const poisoned = structuredClone(request);
    poisoned.experiment = { experiment_id: 'PRIVATE', case_id: 'FAST', repetition: 99 };
    poisoned.payload.metadata.userId = 'PRIVATE_LEARNER';

    assert.deepEqual(features(operation, poisoned), extracted);
    assert.throws(() =>
      extractRouterInputSignals(operation, request, [first.skillCode, first.skillCode]),
    );

    // Duplicate skill IDs cannot manufacture a cross-lesson request.
    second.skillCode = first.skillCode;

    assert.throws(() => features(operation, request));
  }
});

await test('multi-lesson requests retain OR behavior for text signals and accept three simultaneous v3 reasons in runtime and replay', () => {
  for (const operation of ['normalize', 'evaluate'] as const) {
    const request = requestFor(operation);
    const first = request.payload.context.catalog[0];

    assert.ok(first);

    request.payload.context.catalog.push({
      ...first,
      skillCode: secondSkill,
      lessonSlug: 'other-lesson',
    });
    request.payload.context.weakSkillCodes = [first.skillCode];
    request.payload.context.masteredSkillCodes = [first.skillCode];

    if ('note' in request.payload) {
      request.payload.note = 'Saya masih ragu saat memakai pola ini.';
    }
    if ('question' in request.payload) {
      request.payload.question.sourceSentence = 'I am a student. I study every day.';
      request.payload.question.referenceAnswer = '私は学生です。毎日勉強します。';
      request.payload.userAnswer.normalizedKana = 'がくせいです。まいにちべんきょうします。';
      request.payload.userAnswer.normalizedKanji = null;
    }

    const extracted = features(operation, request);
    const decision = routeInitialEvidence(policy(), extracted);

    assert.deepEqual(decision.reasons, [
      'INPUT_MULTI_SKILL_SYNTHESIS',
      'INPUT_CONFLICTING_LEARNER_SIGNALS',
      operation === 'normalize' ? 'INPUT_AMBIGUOUS_NOTE' : 'INPUT_COMPOSITIONAL_ANSWER',
    ]);
    assert.equal(decision.initialDecision, 'DEEP');
    assert.deepEqual(replay(policy(), extracted), decision);
    assert.deepEqual(replay(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: '2' }), extracted), decision);
  }
});

await test('actual initial stages persist cross-lesson normalize/evaluate decisions while evaluate retrieval stays on the question skill and old v3 traces remain readable', async (t) => {
  for (const operation of ['normalize', 'evaluate'] as const) {
    const state = await setupAdaptive(t, {
      operation,
      fast: true,
      points: (index) => [
        hit(index, 2, 0.8, { skill_codes: [skill, secondSkill], jlpt_level: 'JLPT_N5' }),
      ],
    });
    const request = state.request;
    const first = request.payload.context.catalog[0];

    assert.ok(first);

    request.payload.context.catalog.push({
      ...first,
      skillCode: secondSkill,
      lessonSlug: 'other-lesson',
    });
    request.payload.context.weakSkillCodes = [];
    request.payload.context.masteredSkillCodes = [];
    request.payload.context.recentMistakes = [];

    if ('note' in request.payload) {
      request.payload.note = 'I recognize this pattern.';
    }
    if ('question' in request.payload) {
      request.payload.userAnswer.normalizedKanji = request.payload.question.referenceAnswer;
    }

    const id = await admit(state.observations, operation, request);
    const initial = createAdaptiveInitialStage(
      state.index,
      state.stage,
      state.build,
      state.observations,
      policy(),
      clock,
    );

    const result = await initial(operation, request, {
      executionId: id,
      signal,
      deadlineAt: request.deadline_at,
    });
    const events = await trace(state.directory, id);
    const route = events.find((event) => event.data.kind === 'routing_decided');

    assert.ok(route?.data.kind === 'routing_decided');
    const routeData = route.data;

    assert.deepEqual(route.data.reasons, ['INPUT_MULTI_SKILL_SYNTHESIS']);
    assert.equal(route.data.initialDecision, 'DEEP');
    assert.deepEqual(result.plan, retrievalPlan(operation, request));
    assert.deepEqual(
      result.plan.filter.skillCodes,
      operation === 'evaluate' ? [first.skillCode] : [first.skillCode, secondSkill],
    );
    assert.equal(state.requests.generation.length, 0);
    assert.doesNotThrow(() =>
      parseTraceEvent({
        ...route,
        data: {
          ...routeData,
          features: {
            ...routeData.features,
            conflictingLearnerSignals: true,
            ambiguousNote: operation === 'normalize',
            compositionalAnswer: operation === 'evaluate',
          },
          reasons: [
            'INPUT_MULTI_SKILL_SYNTHESIS',
            'INPUT_CONFLICTING_LEARNER_SIGNALS',
            operation === 'normalize' ? 'INPUT_AMBIGUOUS_NOTE' : 'INPUT_COMPOSITIONAL_ANSWER',
          ],
        },
      }),
    );
    assert.doesNotThrow(() =>
      parseTraceEvent({
        ...route,
        data: {
          ...routeData,
          features: { ...routeData.features, multiSkillSynthesis: false },
          initialDecision: 'FAST',
          reasons: ['INITIAL_EVIDENCE_SUFFICIENT'],
        },
      }),
    );
  }
});

await test('recommend uses scoped active needs; unrelated learner signals, identities and experiment metadata do not change routing features', () => {
  const request = ragRequest('recommend');
  request.payload.context.weakSkillCodes = [skill, secondSkill];
  request.payload.context.masteredSkillCodes = [];
  const second = request.payload.context.catalog[1];

  assert.ok(second);

  second.lessonSlug = 'other-lesson';
  const before = features('recommend', request);
  request.experiment = { experiment_id: 'unrelated', case_id: 'DEEP', repetition: 99 };
  request.payload.metadata.userId = 'private-learner';
  const after = features('recommend', request);

  assert.equal(before.multiSkillSynthesis, true);
  assert.deepEqual(after, before);
  assert.equal(JSON.stringify(after).includes('private-learner'), false);

  const evaluation = requestFor('evaluate');
  evaluation.payload.context.catalog.push(second);
  evaluation.payload.context.masteredSkillCodes = [secondSkill];
  evaluation.payload.context.weakSkillCodes = [secondSkill];

  assert.equal(features('evaluate', evaluation).conflictingLearnerSignals, false);
});

await test('v3 parsers reject leaked labels, impossible operation flags, noncosine, invalid thresholds and all mismatched feature versions', () => {
  const extracted = features('generate', requestFor('generate'));

  for (const extra of [
    { expected_route: 'DEEP' },
    { complexity: 'COMPLEX' },
    { note: 'private' },
    { ambiguousNote: true },
    { compositionalAnswer: true },
    { multiSkillSynthesis: true },
    { scoreType: 'rrf_k60_zero_based' },
  ]) {
    assert.throws(() => parseRouterFeatures({ ...extracted, ...extra }));
  }

  for (const count of ['0', '3', '4', '5', '1.5', 'NaN', '', true, 1]) {
    assert.throws(() => policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: count }));
  }

  assert.throws(() => routeInitialEvidence(readRouterPolicy(), extracted));
  assert.throws(() =>
    routeInitialEvidence(
      readRouterPolicy({ ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v2' }),
      extracted,
    ),
  );
  assert.equal(replayHash(policy()), routerConfigurationHash(policy()));
  assert.equal(
    routerConfigurationHash(
      readRouterPolicy({
        ADAPTIVE_ROUTER_POLICY_VERSION: 'exp01-f4-router-v2',
        ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT: '2',
      }),
    ),
    'e494f4cef7767098e03230b9803a56e96b5fc7b3b82fdf1496968192dcdfff1d',
  );
  assert.deepEqual(replay(policy(), extracted), routeInitialEvidence(policy(), extracted));
  assert.notEqual(
    routerConfigurationHash(policy()),
    routerConfigurationHash(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: '2' })),
  );
});

await test('combined signals meet inclusive threshold2; disabling input signals never disables evidence safeguards', () => {
  const request = requestFor('normalize');
  request.payload.note = 'Saya masih bingung tentang penggunaan partikel.';
  request.payload.context.weakSkillCodes = [skill];
  request.payload.context.masteredSkillCodes = [skill];
  const extracted = features('normalize', request);
  const both = routeInitialEvidence(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: '2' }), extracted);
  const empty = extractReasoningRouterFeatures(
    [skill],
    [],
    buildContext(contextConfig(), 'normalize', { ...request, mode: 'ADAPTIVE' }, [], [skill]),
    extractRouterInputSignals('normalize', request, [skill]),
  );

  assert.deepEqual(both.reasons, ['INPUT_CONFLICTING_LEARNER_SIGNALS', 'INPUT_AMBIGUOUS_NOTE']);
  assert.deepEqual(replay(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: '2' }), extracted), both);
  assert.equal(
    routeInitialEvidence(policy({ ADAPTIVE_MIN_INPUT_SIGNAL_COUNT: 'DISABLED' }), empty)
      .initialDecision,
    'DEEP',
  );
  assert.deepEqual(replay(policy(), empty), routeInitialEvidence(policy(), empty));
});

await test('input-driven DEEP preserves initial parity, hard filters, budgets, two stages and actual-call accounting; ordinary v3 FAST skips deep calls', async (t) => {
  for (const conflict of [false, true]) {
    const state = await setupAdaptive(t, { fast: true });
    state.request.payload.context.weakSkillCodes = [skill];
    state.request.payload.context.masteredSkillCodes = conflict ? [skill] : [];
    state.request.payload.context.recentMistakes = [];
    const single = structuredClone(state.request);
    single.mode = 'SINGLE_STAGE';
    single.request_id = 'f3000000-0000-4000-8000-000000000001';
    single.payload.metadata.requestId = single.request_id;
    const singleId = await admit(state.observations, 'generate', single);
    await state.run('generate', single, singleId, signal);
    const id = await admit(state.observations, 'generate', state.request);
    const run = createAdaptiveRunner(
      state.index,
      state.stage,
      state.build,
      state.generate,
      createQueryRewriter(state.generator),
      state.hf.reranker,
      state.observations,
      undefined,
      policy(),
      readDeepPolicy(),
      clock,
    );

    const result = await run('generate', state.request, id, signal);
    const events = await trace(state.directory, id);
    const baseline = await trace(state.directory, singleId);
    const retrievals = events.flatMap((row) =>
      row.data.kind === 'retrieval_completed' ? [row.data] : [],
    );
    const initialSingle = baseline.find((row) => row.data.kind === 'retrieval_completed');
    const route = events.find((row) => row.data.kind === 'routing_decided');
    const context = events.find((row) => row.data.kind === 'context_built');
    const singleContext = baseline.find((row) => row.data.kind === 'context_built');

    assert.equal(result.meta.path, conflict ? 'DEEP' : 'FAST');
    assert.equal(result.meta.counters.retrieval_stage_count, conflict ? 2 : 1);
    assert.equal(result.meta.counters.rewrite_call_count, 0);
    assert.equal(result.meta.counters.rerank_call_count, conflict ? 1 : 0);
    assert.equal(result.meta.counters.model_call_count, conflict ? 4 : 2);
    assert.ok(initialSingle?.data.kind === 'retrieval_completed');
    assert.deepEqual(retrievals[0]?.candidates, initialSingle.data.candidates);
    assert.deepEqual(retrievals[0]?.scope, initialSingle.data.scope);
    assert.ok(
      context?.data.kind === 'context_built' && singleContext?.data.kind === 'context_built',
    );
    assert.deepEqual(context.data.selected, singleContext.data.selected);
    assert.deepEqual(context.data.budget, singleContext.data.budget);
    assert.ok(route?.data.kind === 'routing_decided');

    const routeData = route.data;

    assert.equal(route.data.features.version, 'exp01-f4-features-v3');
    assert.deepEqual(replay(route.data.policy, route.data.features), {
      initialDecision: route.data.initialDecision,
      reasons: route.data.reasons,
    });

    if (conflict) {
      assert.deepEqual(retrievals[0]?.scope, retrievals[1]?.scope);
      assert.deepEqual(route.data.reasons, ['INPUT_CONFLICTING_LEARNER_SIGNALS']);
      assert.equal(
        events.some((row) => row.data.kind === 'deep_reranked'),
        true,
      );
    }

    assert.throws(() =>
      parseTraceEvent({
        ...route,
        data: { ...route.data, initialDecision: conflict ? 'FAST' : 'DEEP' },
      }),
    );
    assert.throws(() =>
      parseTraceEvent({
        ...route,
        data: { ...route.data, features: { ...routeData.features, operation: 'recommend' } },
      }),
    );
    assert.throws(() =>
      parseTraceEvent({ ...route, data: { ...route.data, configurationHash: '0'.repeat(64) } }),
    );
    assert.throws(() =>
      parseTraceEvent({
        ...route,
        data: { ...route.data, features: { ...routeData.features, answer_key: 'hidden' } },
      }),
    );
  }
});
