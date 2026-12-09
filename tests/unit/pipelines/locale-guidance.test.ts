import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import {
  admit,
  providerResponse,
  requestFor,
  signal,
} from '@tests/__fixtures__/generation-fixture';
import { hit } from '@tests/__fixtures__/retrieval-fixture';
import {
  gradedAssessment,
  rubricEvidence,
  rubricFixture,
} from '@tests/__fixtures__/rubric-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import { assertStructuredAssessmentRequest } from '@tests/__fixtures__/structured-assessment';

for (const path of ['SINGLE_STAGE', 'FAST', 'DEEP'] as const) {
  for (let fixtureIndex = 0; fixtureIndex < 4; fixtureIndex++) {
    await test(`UC-02 locale: full ${path} pipeline locale/level ${fixtureIndex} binds global guide and real skill coverage`, async (t) => {
      const request = requestFor('evaluate', fixtureIndex);
      const bundle = rubricFixture(request);
      const guide = rubricEvidence(bundle, request.payload.language.translationLocale);
      const options: Parameters<typeof setupAdaptive>[1] = {
        operation: 'evaluate',
        fixtureIndex,
        rubric: true,
        generatorFetch: (_url, init) => {
          const body: unknown = JSON.parse(typeof init?.body === 'string' ? init.body : '{}');
          assertStructuredAssessmentRequest(body);

          return Promise.resolve(providerResponse(gradedAssessment()));
        },
        points: (index, round) => {
          const global = hit(index, 1, 0.2, {
            chunk_id: guide.chunkId,
            source_id: guide.sourceId,
            parent_id: `kotobahub:rubric_guidance:${guide.rubric.guidanceId}@${guide.rubric.guidanceRevision}`,
            text: guide.text,
            content_checksum: guide.rubric.guidanceContentSha256,
            content_type: 'RUBRIC',
            rubric: guide.rubric,
            locale: request.payload.language.translationLocale.toUpperCase(),
            jlpt_level: null,
            skill_codes: [],
            track_slug: null,
            unit_slug: null,
            lesson_slug: null,
          });
          const syllabus = hit(index, 2, 0.9, {
            skill_codes: [request.payload.question.skillCode],
            jlpt_level: request.payload.context.targetLevel,
            locale: request.payload.language.translationLocale.toUpperCase(),
          });

          return path === 'DEEP' && round === 1 ? [global] : [syllabus, global];
        },
      };
      const state = await setupAdaptive(t, { ...options, fast: path !== 'DEEP' });

      if (path === 'SINGLE_STAGE') {
        state.request.mode = 'SINGLE_STAGE';
      }

      const id = await admit(state.observations, 'evaluate', state.request);
      const run = path === 'SINGLE_STAGE' ? state.run : state.adaptive;

      const result = await run('evaluate', state.request, id, signal);

      assert.equal(result.meta.path, path);
      assert.deepEqual(result.data, {
        isCorrect: true,
        numericScore: 100,
        feedbackText: 'Makna sumber terjaga; ungkapan Jepang dapat diterima.',
      });
      assert.equal(result.meta.sources.length, 2);
      assert.equal(result.meta.counters.retrieval_stage_count, path === 'DEEP' ? 2 : 1);
      assert.equal(result.meta.counters.model_call_count, path === 'DEEP' ? 4 : 2);
      assert.equal(state.requests.embedding.length, path === 'DEEP' ? 3 : 1);
      assert.equal(state.requests.generation.length, 1);

      const events = await trace(state.directory, id);
      const retrieved = events.filter((row) => row.data.kind === 'retrieval_completed');

      assert.equal(retrieved.length, path === 'DEEP' ? 2 : 1);

      for (const event of retrieved) {
        assert.ok(event.data.kind === 'retrieval_completed');
        assert.equal(event.data.scope.contentType, 'EVALUATION_CONTEXT');
        assert.equal(
          event.data.scope.language,
          request.payload.language.translationLocale.toUpperCase(),
        );
      }

      const binding = events.filter((row) => row.data.kind === 'grading_binding').at(-1);

      assert.ok(binding?.data.kind === 'grading_binding');
      assert.deepEqual(binding.data.guidanceRefs, [
        {
          id: guide.rubric.guidanceId,
          revision: 1,
          contentSha256: guide.rubric.guidanceContentSha256,
        },
      ]);
      assert.equal((await state.observations.inspect())[0]?.traceIntegrity, 'VALID');
    });
  }
}
