import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Fastify from 'fastify';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const app = resolve(process.env.KOTOBA_APP ?? join(root, '../kotoba-hub'));
const requireApp = createRequire(join(app, 'package.json'));
const scratch = await mkdtemp(join(tmpdir(), 'kotoba-int01-'));
const { setupAdaptive } = await import('../../tests/__fixtures__/adaptive-fixture.ts');
const { hit } = await import('../../tests/__fixtures__/retrieval-fixture.ts');
const { requestFor, providerResponse, outputFor } =
  await import('../../tests/__fixtures__/generation-fixture.ts');
const { gradedAssessment, rubricEvidence, rubricFixture } =
  await import('../../tests/__fixtures__/rubric-fixture.ts');
const { createBaselineRunner } =
  await import('../../src/modules/rag/application/generation/baseline.ts');
const { RagServiceImpl } =
  await import('../../src/modules/rag/application/services/impl/rag.service.impl.ts');
const { registerOperationRoutes } =
  await import('../../src/modules/rag/interface/primary/rest/routes.ts');
const { createContractValidators } =
  await import('../../src/modules/rag/application/validation.ts');
const { readConfig } = await import('../../src/bootstrap/config.ts');
const clock = { now: () => new Date(), monotonicMs: () => performance.now() };
const methods = {
  generate: 'generatePracticeSession',
  evaluate: 'gradePracticeAnswer',
  normalize: 'summarizePlacement',
  recommend: 'generateStudyRecommendation',
};
const modes = ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'];
const rows = [];
let terminalFailureReplays = 0;

try {
  for (const name of ['http.schema.json', 'domain.schema.json']) {
    const source = await readFile(join(root, 'contracts/v1', name));
    const installed = await readFile(
      join(app, 'src/backend/shared/interface/secondary/ai/rag-contract', name),
    );

    assert.equal(
      createHash('sha256').update(installed).digest('hex'),
      createHash('sha256').update(source).digest('hex'),
      `Contract drift: ${name}`,
    );
  }

  const bundle = join(scratch, 'app.cjs');
  await requireApp('esbuild').build({
    stdin: {
      contents: `
        import { RagAiServiceImpl } from ${JSON.stringify(join(app, 'src/backend/shared/application/services/impl/rag-ai.service.impl.ts'))};
        import { RagHttpAdapter } from ${JSON.stringify(join(app, 'src/backend/shared/interface/secondary/ai/rag-http.adapter.ts'))};
        export function create(config) {
          const logs = { starts: [], completions: [], attempts: [] };
          const repository = {
            async start(value) { logs.starts.push(value); },
            async recordAttempt(value) { logs.attempts.push(value); },
            async complete(id, value) { logs.completions.push({ id, ...value }); },
          };
          return { service: new RagAiServiceImpl(new RagHttpAdapter(config), repository, config), logs };
        }
      `,
      sourcefile: 'int01-app.mjs',
      resolveDir: app,
      loader: 'js',
    },
    outfile: bundle,
    bundle: true,
    platform: 'node',
    format: 'cjs',
    target: 'node22',
    tsconfig: join(app, 'tsconfig.json'),
    logLevel: 'silent',
  });
  const { create } = createRequire(import.meta.url)(bundle);

  for (const operation of Object.keys(methods)) {
    for (let fixtureIndex = 0; fixtureIndex < 4; fixtureIndex++) {
      const cleanups = [];
      const context = { after: (work) => cleanups.push(work) };
      let selectedMode = 'LLM_ONLY';
      let invalidProviderOutput = false;
      let roundOffset = 0;
      const fixture = requestFor(operation, fixtureIndex);
      const guide =
        operation === 'evaluate'
          ? rubricEvidence(rubricFixture(fixture), fixture.payload.language.translationLocale)
          : null;
      const state = await setupAdaptive(context, {
        operation,
        fixtureIndex,
        clock,
        rubric: operation === 'evaluate',
        generatorFetch: async () =>
          providerResponse(
            invalidProviderOutput
              ? { unexpected: true }
              : operation === 'evaluate'
                ? gradedAssessment()
                : outputFor(operation, fixtureIndex),
            { model: operation === 'normalize' ? 'gpt-5.6-luna' : 'gpt-5.6-terra' },
          ),
        points: (index, round) => {
          const syllabus = hit(index, 2, 0.8, {
            skill_codes: ['synthetic_copula'],
            jlpt_level: fixture.payload.context.targetLevel,
            ...(guide ? { locale: fixture.payload.language.translationLocale.toUpperCase() } : {}),
          });
          const global = guide
            ? hit(index, 1, 0.2, {
                chunk_id: guide.chunkId,
                source_id: guide.sourceId,
                parent_id: `kotobahub:rubric_guidance:${guide.rubric.guidanceId}@${guide.rubric.guidanceRevision}`,
                text: guide.text,
                content_checksum: guide.rubric.guidanceContentSha256,
                content_type: 'RUBRIC',
                rubric: guide.rubric,
                locale: fixture.payload.language.translationLocale.toUpperCase(),
                jlpt_level: null,
                skill_codes: [],
                track_slug: null,
                unit_slug: null,
                lesson_slug: null,
              })
            : null;
          const deepInitial =
            selectedMode === 'ADAPTIVE' && fixtureIndex % 2 === 0 && round - roundOffset === 1;
          return [...(deepInitial ? [] : [syllabus]), ...(global ? [global] : [])];
        },
      });
      const server = Fastify({ bodyLimit: 1048576, logger: false });

      try {
        const baseline = createBaselineRunner(state.generate, state.observations, clock);
        const operations = new RagServiceImpl({
          LLM_ONLY: baseline,
          SINGLE_STAGE: state.run,
          ADAPTIVE: state.adaptive,
        });
        const config = readConfig({
          API_SERVICE_TOKEN: 'int01-fixture-secret-token',
          API_CORPUS_VERSION: state.index.corpusVersion,
        }).api;
        registerOperationRoutes(server, {
          config,
          clock,
          contracts: createContractValidators(),
          operations,
          registry: state.observations,
          availableModes: modes,
        });
        const baseUrl = await server.listen({ host: '127.0.0.1', port: 0 });

        for (const mode of modes) {
          selectedMode = mode;
          roundOffset = state.requests.search.length;
          const { service, logs } = create({
            baseUrl,
            serviceToken: config.token,
            mode,
            corpusVersion: state.index.corpusVersion,
            timeoutMs: 30000,
            maxBodyBytes: 1048576,
          });
          const id = randomUUID();
          const input = {
            ...structuredClone(state.request.payload),
            metadata: { requestId: id },
            execution: {
              timeoutMs: 30000,
              deadlineAt: new Date(Date.now() + 30000).toISOString(),
              experiment: {
                experimentId: 'int01-offline',
                caseId: `${operation}-${fixtureIndex}`,
                repetition: 1,
              },
            },
          };
          let data;
          try {
            data = await service[methods[operation]](input);
          } catch (error) {
            process.stderr.write(
              JSON.stringify(
                {
                  operation,
                  fixtureIndex,
                  mode,
                  error: error.serviceCode,
                  executionId: error.executionId,
                },
                null,
                2,
              ),
            );
            throw error;
          }
          const calls = state.requests.generation.length + state.requests.embedding.length;
          const replay = await service[methods[operation]]({
            ...input,
            execution: { ...input.execution, replay: true },
          });

          assert.deepEqual(replay, data);
          assert.equal(state.requests.generation.length + state.requests.embedding.length, calls);
          assert.equal(logs.completions.length, 2);
          assert.equal(logs.attempts.length, 0);
          assert.equal(
            logs.completions[0].metadata.executionId,
            logs.completions[1].metadata.executionId,
          );
          assert.equal(logs.completions[0].metadata.traceId, logs.completions[1].metadata.traceId);
          assert.equal(logs.completions[0].estimatedCostUsd, null);
          assert.equal(logs.completions[0].metadata.excludeFromCostAggregation, true);
          assert.equal(
            logs.completions[0].metadata.summary.corpusVersion,
            state.index.corpusVersion,
          );

          const altered = {
            ...input,
            execution: {
              ...input.execution,
              deadlineAt: new Date(Date.now() + 60000).toISOString(),
            },
          };

          await assert.rejects(
            service[methods[operation]](altered),
            (error) => error.serviceCode === 'IDEMPOTENCY_CONFLICT',
          );
          assert.equal(state.requests.generation.length + state.requests.embedding.length, calls);

          rows.push({
            operation,
            mode,
            level: input.context.targetLevel,
            locale: input.language.translationLocale,
            path: logs.completions[0].metadata.summary.path,
            replay: 'same-execution-no-new-call',
            conflict: 'no-new-call',
          });
        }
        invalidProviderOutput = true;
        const failed = create({
          baseUrl,
          serviceToken: config.token,
          mode: 'LLM_ONLY',
          corpusVersion: state.index.corpusVersion,
          timeoutMs: 30000,
          maxBodyBytes: 1048576,
        });
        const failureInput = {
          ...structuredClone(state.request.payload),
          metadata: { requestId: randomUUID() },
          execution: { timeoutMs: 30000, deadlineAt: new Date(Date.now() + 30000).toISOString() },
        };

        await assert.rejects(
          failed.service[methods[operation]](failureInput),
          (error) => error.serviceCode === 'SCHEMA_PARSE_FAILED' && !error.retryable,
        );

        const failureCalls = state.requests.generation.length + state.requests.embedding.length;

        await assert.rejects(
          failed.service[methods[operation]]({
            ...failureInput,
            execution: { ...failureInput.execution, replay: true },
          }),
          (error) => error.serviceCode === 'SCHEMA_PARSE_FAILED',
        );
        assert.equal(
          state.requests.generation.length + state.requests.embedding.length,
          failureCalls,
        );
        assert.equal(
          failed.logs.completions[0].metadata.executionId,
          failed.logs.completions[1].metadata.executionId,
        );
        assert.equal(
          failed.logs.completions[0].metadata.traceId,
          failed.logs.completions[1].metadata.traceId,
        );
        assert.equal(failed.logs.attempts.length, 0);

        terminalFailureReplays++;
      } finally {
        await server.close();
        for (const cleanup of cleanups.reverse()) await cleanup();
      }
    }
  }

  assert.equal(rows.length, 48);

  process.stdout.write(
    `${JSON.stringify({ task: 'INT-01', cases: rows.length, transportRequests: rows.length * 3 + terminalFailureReplays * 2, terminalFailureReplays, provider: 'fixture', retrieval: 'fixture', database: 'in-memory log repository', realHttp: 'Fastify loopback', paidCalls: 0, rows }, null, 2)}\n`,
  );
} finally {
  await rm(scratch, { recursive: true, force: true });
}
