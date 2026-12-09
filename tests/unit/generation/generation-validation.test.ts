import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import {
  admit,
  clock,
  outputFor,
  providerResponse,
  signal,
} from '@tests/__fixtures__/generation-fixture';
import { practiceScenarios } from '@tests/__fixtures__/practice-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { parseTraceEvent } from '@/modules/observability/application/events';
import type { GenerationValidationReason } from '@/modules/observability/application/public';
import { JsonlTraceSink } from '@/modules/observability/interface/secondary/files/jsonl-sink';
import { createBaselineRunner } from '@/modules/rag/application/generation/baseline';
import {
  inspectGeneratedPractice,
  validateOutput,
} from '@/modules/rag/application/generation/schema';

await test('EXP01-F3: diagnostic identifies first constraint without altering UC-01 acceptance', () => {
  const scenarios = practiceScenarios();
  const reasons: Record<string, GenerationValidationReason> = {
    'synthetic-twenty-question-request/returned-19': 'QUESTION_COUNT_MISMATCH',
    'SHORT_FREE_RESPONSE/unknown-skill': 'SKILL_NOT_IN_CATALOG',
    'SHORT_FREE_RESPONSE/wrong-difficulty': 'DIFFICULTY_MISMATCH',
    'SHORT_FREE_RESPONSE/disallowed-type': 'QUESTION_TYPE_NOT_ALLOWED',
    'SHORT_FREE_RESPONSE/missing-blank': 'BLANK_COUNT_INVALID',
    'SHORT_FREE_RESPONSE/non-japanese': 'JAPANESE_SENTENCE_REQUIRED',
    'SHORT_FREE_RESPONSE/invalid-kana/学生': 'KANA_ANSWER_REQUIRED',
    'SLOT_FILL/duplicate-option-id': 'OPTION_IDS_INVALID',
    'SLOT_FILL/normalized-duplicate-label': 'OPTION_LABELS_NOT_UNIQUE',
    'SLOT_FILL/non-japanese-option': 'OPTION_LABEL_NOT_JAPANESE',
    'SLOT_FILL/unknown-correct-option': 'CORRECT_OPTION_UNKNOWN',
    'ARRANGE_TOKEN/wrong-locale-direction': 'TRANSLATION_DIRECTION_MISMATCH',
    'ARRANGE_TOKEN/wrong-prompt-language': 'PROMPT_LANGUAGE_MISMATCH',
    'ARRANGE_TOKEN/wrong-answer-language': 'ANSWER_LANGUAGE_MISMATCH',
    'ARRANGE_TOKEN/wrong-source-script': 'SOURCE_LANGUAGE_INVALID',
    'ARRANGE_TOKEN/wrong-token-script': 'TOKEN_LABEL_LANGUAGE_INVALID',
    'ARRANGE_TOKEN/duplicate-token-id': 'TOKEN_IDS_NOT_UNIQUE',
    'ARRANGE_TOKEN/unknown-token-order': 'TOKEN_ORDER_INVALID',
    'FREE_RESPONSE/non-japanese-reference': 'REFERENCE_NOT_JAPANESE',
    'unknown-question-type': 'SCHEMA_INVALID',
  };

  for (const scenario of scenarios) {
    const before = JSON.stringify(scenario);

    const diagnostic = inspectGeneratedPractice(scenario.request, scenario.output);

    assert.equal(
      validateOutput('generate', scenario.request, scenario.output),
      scenario.expected,
      scenario.name,
    );
    assert.equal(
      diagnostic.outcome,
      scenario.expected === null
        ? 'VALID'
        : scenario.expected === 'SCHEMA_PARSE_FAILED'
          ? 'SCHEMA_INVALID'
          : 'DOMAIN_INVALID',
      scenario.name,
    );
    assert.equal(JSON.stringify(scenario), before, `${scenario.name}: no mutation`);
  }

  for (const [name, reason] of Object.entries(reasons)) {
    const scenario = scenarios.find((candidate) => candidate.name === name);

    assert.ok(scenario, name);
    assert.equal(inspectGeneratedPractice(scenario.request, scenario.output).reason, reason, name);
  }
});

await test('EXP01-F3: diagnostic sink failure remains UNKNOWN and cannot trigger another paid attempt', async (t) => {
  const policy = readExecutionPolicy({
    PIPELINE_MAX_SCHEMA_RETRIES: '2',
    PIPELINE_MAX_TOTAL_RETRIES: '3',
  });
  const state = await setupAdaptive(t, {
    fast: true,
    executionPolicy: policy,
    observationOptions: {
      sinkFactory: (path) => {
        const sink = new JsonlTraceSink(path);

        return {
          write: async (event) => {
            const parsed = parseTraceEvent(event);

            if (parsed.data.kind === 'generation_validated') {
              throw new Error('fixture diagnostic sink failure');
            }

            await sink.write(event);
          },
          close: () => sink.close(),
        };
      },
    },
  });
  const id = await admit(state.observations, 'generate', state.request);

  await assert.rejects(state.adaptive('generate', state.request, id, signal), {
    code: 'TRACE_WRITE_FAILED',
  });

  const inspection = (await state.observations.inspect()).find(
    (item) => item.correlation.executionId === id,
  );

  assert.equal(state.requests.generation.length, 1);
  assert.equal(inspection?.state, 'UNKNOWN');
  assert.equal(
    (await state.observations.exportAccounting()).input.calls.filter(
      (call) => call.accounting.purpose === 'generate',
    ).length,
    1,
  );
});

await test('EXP01-F3: diagnostics and bounded schema retry use the same generator on all paths', async (t) => {
  for (const path of ['LLM_ONLY', 'SINGLE_STAGE', 'FAST', 'DEEP'] as const) {
    let calls = 0;
    const output = outputFor('generate');
    const first = output.questions[0];

    assert.ok(first);

    const invalid = {
      questions: [{ ...first, skillCode: 'private-invalid-skill' }, ...output.questions.slice(1)],
    };
    const policy = readExecutionPolicy({
      PIPELINE_MAX_SCHEMA_RETRIES: '1',
      PIPELINE_MAX_TOTAL_RETRIES: '1',
    });
    const state = await setupAdaptive(t, {
      fast: path !== 'DEEP',
      executionPolicy: policy,
      generatorFetch: () => Promise.resolve(providerResponse(++calls === 1 ? invalid : output)),
    });
    state.request.mode = path === 'FAST' || path === 'DEEP' ? 'ADAPTIVE' : path;
    const runner =
      path === 'LLM_ONLY'
        ? createBaselineRunner(state.generate, state.observations, clock, policy)
        : path === 'SINGLE_STAGE'
          ? state.run
          : state.adaptive;
    const id = await admit(state.observations, 'generate', state.request);

    const result = await runner('generate', state.request, id, signal);

    const events = await trace(state.directory, id);
    const diagnostics = events.flatMap((event) =>
      event.data.kind === 'generation_validated' ? [event.data] : [],
    );
    const attempts = events.filter(
      (event) => event.data.kind === 'model_attempt' && event.data.purpose === 'generate',
    );

    assert.equal(calls, 2);
    assert.deepEqual(state.requests.generation[0], state.requests.generation[1]);
    assert.deepEqual(result.data, output);
    assert.equal(result.meta.path, path);
    assert.equal(result.meta.counters.schema_retry_count, 1);
    assert.equal(attempts.length, 2);
    assert.deepEqual(diagnostics, [
      {
        kind: 'generation_validated',
        version: 'exp01-f3-v1',
        validationOrdinal: 1,
        outcome: 'DOMAIN_INVALID',
        reason: 'SKILL_NOT_IN_CATALOG',
        questionIndex: 0,
      },
      {
        kind: 'generation_validated',
        version: 'exp01-f3-v1',
        validationOrdinal: 2,
        outcome: 'VALID',
        reason: null,
        questionIndex: null,
      },
    ]);
    assert.doesNotMatch(
      JSON.stringify(diagnostics),
      /private-invalid-skill|sourceSentence|expectedAnswer|promptPayload/,
    );

    const event = events.find((event) => event.data.kind === 'generation_validated');

    assert.ok(event?.data.kind === 'generation_validated');

    for (const data of [
      { ...event.data, reason: 'private-text' },
      { ...event.data, reason: null },
      { ...event.data, questionIndex: 20 },
      { ...event.data, rawOutput: invalid },
      { ...event.data, outcome: 'VALID' },
    ]) {
      assert.throws(() => parseTraceEvent({ ...event, data }));
    }

    assert.throws(() => parseTraceEvent({ ...event, schemaVersion: 'obs-01-v1' }));
    assert.throws(() =>
      parseTraceEvent({ ...event, correlation: { ...event.correlation, operation: 'evaluate' } }),
    );
  }
});

await test('EXP01-F3: malformed JSON/schema and domain failure stay distinct terminal outcomes without default retry', async (t) => {
  for (const variant of ['json', 'schema', 'domain'] as const) {
    const state = await setupAdaptive(t, {
      fast: true,
      generatorFetch: () =>
        Promise.resolve(
          providerResponse(null, {
            output: [
              {
                type: 'message',
                content: [
                  {
                    type: 'output_text',
                    text:
                      variant === 'json'
                        ? '{'
                        : variant === 'schema'
                          ? '{}'
                          : JSON.stringify({ questions: outputFor('generate').questions.slice(1) }),
                  },
                ],
              },
            ],
          }),
        ),
    });
    state.request.mode = 'SINGLE_STAGE';
    const id = await admit(state.observations, 'generate', state.request);

    await assert.rejects(state.run('generate', state.request, id, signal), {
      code: variant === 'domain' ? 'POST_VALIDATION_FAILED' : 'SCHEMA_PARSE_FAILED',
    });

    const events = await trace(state.directory, id);
    const event = events.find((event) => event.data.kind === 'generation_validated');

    assert.ok(event?.data.kind === 'generation_validated');
    assert.equal(
      event.data.reason,
      variant === 'json'
        ? 'JSON_INVALID'
        : variant === 'schema'
          ? 'SCHEMA_INVALID'
          : 'QUESTION_COUNT_MISMATCH',
    );
    assert.equal(event.data.questionIndex, null);
    assert.equal(state.requests.generation.length, 1);
    assert.equal(events.filter((event) => event.data.kind === 'retry_scheduled').length, 0);
    assert.ok(
      events.some(
        (event) =>
          event.data.kind === 'terminal' &&
          event.data.outcome === 'FAILED' &&
          event.data.traceComplete,
      ),
    );
  }
});
