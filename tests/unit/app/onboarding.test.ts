import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import {
  clock,
  outputFor,
  providerResponse,
  requestFor,
} from '@tests/__fixtures__/generation-fixture';
import { onboardingScenarios } from '@tests/__fixtures__/onboarding-fixture';
import { hit } from '@tests/__fixtures__/retrieval-fixture';
import Fastify from 'fastify';
import { readConfig } from '@/bootstrap/config';
import type { Requests } from '@/contracts/types';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { projectOnboardingParent } from '@/modules/observability/application/public';
import { createBaselineRunner } from '@/modules/rag/application/generation/baseline';
import { RagServiceImpl } from '@/modules/rag/application/services/impl/rag.service.impl';
import { createContractValidators } from '@/modules/rag/application/validation';
import {
  createHttpContractValidators,
  toHttpBody,
} from '@/modules/rag/interface/primary/rest/http-contract';
import { registerOperationRoutes } from '@/modules/rag/interface/primary/rest/routes';
import type { Mode } from '@/shared/operations';

const modes: readonly Mode[] = ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'];
const headers = { authorization: 'Bearer uc03-fixture-token', 'content-type': 'application/json' };
const contracts = createHttpContractValidators();

async function fixture(t: TestContext, index = 0) {
  let operation: 'normalize' | 'recommend' = 'normalize';
  let output: unknown = outputFor(operation, index);
  const state = await setupAdaptive(t, {
    operation: 'normalize',
    fixtureIndex: index,
    points: (binding) => [
      hit(binding, 2, 0.8, {
        skill_codes: ['synthetic_copula'],
        jlpt_level: requestFor('normalize', index).payload.context.targetLevel,
      }),
    ],
    generatorFetch: () =>
      Promise.resolve(
        providerResponse(output, {
          model: operation === 'normalize' ? 'gpt-5.6-luna' : 'gpt-5.6-terra',
        }),
      ),
  });
  const baseline = createBaselineRunner(state.generate, state.observations, clock);
  const server = Fastify({ logger: false });
  registerOperationRoutes(server, {
    config: readConfig({
      API_SERVICE_TOKEN: 'uc03-fixture-token',
      API_CORPUS_VERSION: state.index.corpusVersion,
    }).api,
    clock,
    contracts: createContractValidators(),
    registry: state.observations,
    availableModes: modes,
    operations: new RagServiceImpl({
      LLM_ONLY: baseline,
      SINGLE_STAGE: state.run,
      ADAPTIVE: state.adaptive,
    }),
  });
  t.after(() => server.close());

  const post = (
    input: Requests['normalize'] | Requests['recommend'],
    nextOperation: typeof operation,
    value: unknown,
  ) => {
    operation = nextOperation;
    output = value;

    return server.inject({
      method: 'POST',
      url: `/v1/onboarding/${operation}`,
      headers,
      payload: JSON.stringify(toHttpBody(input)),
    });
  };

  return { ...state, post };
}

await test('UC-03 HTTP: dua operasi menjadi satu parent pada tiga mode × EN/ID × N5/N4', async (t) => {
  for (const mode of modes) {
    for (let index = 0; index < 4; index++) {
      await t.test(`${mode}/${index}`, async (child) => {
        const state = await fixture(child, index);
        const normalize = requestFor('normalize', index);
        const recommend = requestFor('recommend', index);
        const experiment = {
          experimentId: 'uc03-http',
          caseId: `onboarding-${index}`,
          repetition: 1,
        };

        for (const input of [normalize, recommend]) {
          input.mode = mode;
          input.corpus_version = state.index.corpusVersion;
          input.experiment = {
            experiment_id: experiment.experimentId,
            case_id: experiment.caseId,
            repetition: 1,
          };
        }

        const originalContext = structuredClone(recommend.payload.context);

        for (const [operation, input] of [
          ['normalize', normalize],
          ['recommend', recommend],
        ] as const) {
          const output = outputFor(operation, index);
          const response = await state.post(input, operation, output);
          const body: unknown = response.json();

          assert.equal(response.statusCode, 200, response.body);
          assert.ok(contracts.responses[operation](body));
          assert.deepEqual(body.data, output);
          assert.equal(body.mode, mode);

          const beforeReplay = await state.observations.inspect();
          const attempts = state.requests.generation.length + state.requests.embedding.length;

          const replay = await state.post(input, operation, output);

          assert.equal(replay.body, response.body);
          assert.equal(
            state.requests.generation.length + state.requests.embedding.length,
            attempts,
          );
          assert.deepEqual(await state.observations.inspect(), beforeReplay);
        }

        const inspections = await state.observations.inspect();
        const parent = projectOnboardingParent(
          { mode, experiment, requiredOperations: ['normalize', 'recommend'] },
          inspections,
        );
        const ledger = await state.observations.exportAccounting(true);
        const summary = aggregateAccounting({ ...ledger.input, parents: [parent.accounting] });
        const prompts = state.requests.generation.map((value) => {
          assert.ok(
            typeof value === 'object' && value !== null && 'input' in value && 'model' in value,
          );
          assert.equal(typeof value.input, 'string');

          return value;
        });

        assert.equal(parent.outcome, 'SUCCESS');
        assert.equal(parent.traceComplete, true);
        assert.equal(parent.children.length, 2);
        assert.equal(new Set(parent.children.map((item) => item.requestId)).size, 2);
        assert.equal(new Set(parent.children.map((item) => item.executionId)).size, 2);
        assert.equal(new Set(parent.children.map((item) => item.traceId)).size, 2);
        assert.equal(Object.keys(summary.parents).length, 1);
        assert.deepEqual(
          summary.parents[parent.parentId]?.phases.ONLINE,
          summary.run.phases.ONLINE,
        );
        assert.equal(summary.run.phases.ONLINE.callCount, ledger.input.calls.length);

        if (mode !== 'LLM_ONLY') {
          assert.equal(summary.parents[parent.parentId]?.phases.ONLINE.cost.totalUsd, null);
        }

        assert.equal(prompts.length, 2);
        assert.equal(prompts[0]?.model, 'gpt-5.6-luna');
        assert.equal(prompts[1]?.model, 'gpt-5.6-terra');
        assert.deepEqual(recommend.payload.context, originalContext);

        for (const prompt of prompts) {
          const input: unknown = JSON.parse(String(prompt.input));

          assert.ok(typeof input === 'object' && input !== null && 'context' in input);
          assert.deepEqual(input.context, originalContext);
          assert.equal('suggestedKnownSkillClaims' in input, false);
          assert.equal('metadata' in input, false);
          assert.equal('experiment' in input, false);
        }
      });
    }
  }
});

await test('UC-03 HTTP: child rekomendasi gagal tetap masuk parent dan accounting', async (t) => {
  for (const mode of modes) {
    await t.test(mode, async (child) => {
      const state = await fixture(child);
      const normalize = requestFor('normalize');
      const recommend = requestFor('recommend');
      const experiment = { experimentId: 'uc03-failure', caseId: 'onboarding', repetition: 1 };

      for (const input of [normalize, recommend]) {
        input.mode = mode;
        input.corpus_version = state.index.corpusVersion;
        input.experiment = {
          experiment_id: experiment.experimentId,
          case_id: experiment.caseId,
          repetition: 1,
        };
      }

      const first = await state.post(normalize, 'normalize', outputFor('normalize'));
      const second = await state.post(recommend, 'recommend', {
        ...outputFor('recommend'),
        nextLessonSlug: 'foreign',
      });
      const parent = projectOnboardingParent(
        { mode, experiment, requiredOperations: ['normalize', 'recommend'] },
        await state.observations.inspect(),
      );
      const ledger = await state.observations.exportAccounting(true);
      const summary = aggregateAccounting({ ...ledger.input, parents: [parent.accounting] });

      assert.equal(first.statusCode, 200, first.body);
      assert.equal(second.statusCode, 422, second.body);
      assert.equal(parent.outcome, 'FAILED');
      assert.equal(parent.traceComplete, true);
      assert.deepEqual(
        parent.children.map((item) => item.outcome),
        ['SUCCESS', 'FAILED'],
      );
      assert.equal(parent.accounting.executionIds.length, 2);
      assert.equal(state.requests.generation.length, 2);
      assert.equal(
        summary.parents[parent.parentId]?.phases.ONLINE.callCount,
        ledger.input.calls.length,
      );
      assert.deepEqual(
        summary.parents[parent.parentId]?.phases.ONLINE.cost,
        summary.run.phases.ONLINE.cost,
      );
    });
  }
});

await test('UC-03 HTTP: keluaran invalid menjadi terminal error dan replay tidak memanggil provider lagi', async (t) => {
  const names = [
    'foreign-claim',
    'duplicate-claim',
    'claims-cannot-confirm-mastery',
    'known-but-mixed-path',
    'known-skill-wrong-lesson',
    'empty-types',
  ];
  const scenarios = onboardingScenarios().filter((item) =>
    names.some((name) => item.name === `${name}/JLPT_N5/en`),
  );

  assert.equal(scenarios.length, names.length);

  for (const mode of modes) {
    for (const scenario of scenarios) {
      await t.test(`${mode}/${scenario.name}`, async (child) => {
        const state = await fixture(child);
        const request = structuredClone(scenario.request);
        request.mode = mode;
        request.corpus_version = state.index.corpusVersion;

        const response = await state.post(request, scenario.operation, scenario.output);
        const body: unknown = response.json();

        assert.equal(
          response.statusCode,
          scenario.expected === 'SCHEMA_PARSE_FAILED' ? 502 : 422,
          response.body,
        );
        assert.ok(contracts.error(body));
        assert.equal(body.error.code, scenario.expected);
        assert.equal('data' in body, false);
        assert.equal(state.requests.generation.length, 1);

        const before = await state.observations.inspect();
        const attempts = state.requests.embedding.length + state.requests.generation.length;

        const replay = await state.post(request, scenario.operation, scenario.output);

        assert.equal(replay.body, response.body);
        assert.equal(state.requests.embedding.length + state.requests.generation.length, attempts);
        assert.deepEqual(await state.observations.inspect(), before);
        assert.equal(before[0]?.terminal?.data.kind, 'terminal');
        assert.ok(before[0]?.terminal?.data.kind === 'terminal');
        assert.equal(before[0].terminal.data.outcome, 'FAILED');
      });
    }
  }
});
