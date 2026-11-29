import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateOperations } from '@eval/operational';
import { retrievalFromTrace } from '@eval/trace';
import { setupAdaptive } from '@tests/__fixtures__/adaptive-fixture';
import {
  admit,
  clock,
  outputFor,
  providerResponse,
  signal,
} from '@tests/__fixtures__/generation-fixture';
import { operationalParent } from '@tests/__fixtures__/offline-evaluation-fixture';
import { trace } from '@tests/__fixtures__/single-stage-fixture';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { parseTraceEvent } from '@/modules/observability/application/events';
import { JsonlTraceSink } from '@/modules/observability/interface/secondary/files/jsonl-sink';
import { createBaselineRunner } from '@/modules/rag/application/generation/baseline';

for (const path of ['LLM_ONLY', 'SINGLE_STAGE', 'FAST', 'DEEP'] as const) {
  for (const scenario of ['recovered', 'exhausted', 'unknown'] as const) {
    await test(`TEST-01 runtime → trace → accounting → evaluator: ${path}/${scenario}`, async (t) => {
      let generationCalls = 0;
      const policy = readExecutionPolicy({
        PIPELINE_MAX_PROVIDER_RETRIES: '1',
        PIPELINE_MAX_TOTAL_RETRIES: '1',
        PIPELINE_BACKOFF_BASE_MS: '0',
        PIPELINE_BACKOFF_MAX_MS: '0',
      });
      const state = await setupAdaptive(t, {
        fast: path !== 'DEEP',
        executionPolicy: policy,
        generatorFetch: () => {
          generationCalls++;

          return Promise.resolve(
            scenario === 'exhausted' || generationCalls === 1
              ? Response.json({}, { status: 503 })
              : providerResponse(outputFor('generate')),
          );
        },
        ...(scenario === 'unknown'
          ? {
              observationOptions: {
                sinkFactory: (file: string) => {
                  const sink = new JsonlTraceSink(file);

                  return {
                    write: async (event: Parameters<typeof sink.write>[0]) => {
                      if (parseTraceEvent(event).data.kind === 'terminal') {
                        throw new Error('TEST-01 terminal sink failure');
                      }

                      await sink.write(event);
                    },
                    close: () => sink.close(),
                  };
                },
              },
            }
          : {}),
      });
      const mode = path === 'FAST' || path === 'DEEP' ? 'ADAPTIVE' : path;
      state.request.mode = mode;
      const run =
        mode === 'LLM_ONLY'
          ? createBaselineRunner(state.generate, state.observations, clock, policy)
          : mode === 'SINGLE_STAGE'
            ? state.run
            : state.adaptive;
      const id = await admit(state.observations, 'generate', state.request);

      if (scenario === 'recovered') {
        const result = await run('generate', state.request, id, signal);

        assert.equal(result.meta.path, path);
        assert.equal(result.meta.counters.provider_retry_count, 1);
        assert.equal(result.meta.cost.total_online_usd, null);
      } else {
        await assert.rejects(run('generate', state.request, id, signal), {
          code: scenario === 'unknown' ? 'TRACE_WRITE_FAILED' : 'PROVIDER_FAILED',
        });
      }

      const events = await trace(state.directory, id);
      const observation = retrievalFromTrace(events, id, mode, state.request.corpus_version);
      const exported = await state.observations.exportAccounting(true);
      const registry = (await state.observations.inspect())[0];
      const calls = exported.input.calls;
      const generation = calls.filter((row) => row.accounting.purpose === 'generate');
      const outcome =
        scenario === 'recovered'
          ? 'DOMAIN_VALID_SUCCESS'
          : scenario === 'unknown'
            ? 'UNKNOWN'
            : 'FAILED';
      const row = operationalParent({
        parentId: id,
        mode,
        children: [
          {
            operation: 'generate',
            executionId: id,
            outcome,
            errorCode:
              scenario === 'recovered'
                ? null
                : scenario === 'unknown'
                  ? 'TRACE_WRITE_FAILED'
                  : 'PROVIDER_FAILED',
            expectedOutcome: 'DOMAIN_VALID_SUCCESS',
            expectedErrorCode: null,
            schemaValid: scenario === 'recovered' ? true : null,
            domainValid: scenario === 'recovered',
            retryCount: observation.retryCount,
            outOfSyllabus: null,
          },
        ],
        latencyMs: null,
      });
      const ledger = {
        ...exported.input,
        // Identical delivery replay must not become another billed attempt.
        calls: [...calls, ...calls],
        parents: [
          {
            parentId: id,
            mode,
            executionIds: [id],
            missingOperationCount: 0,
            noCallEvidenceHash: null,
          },
        ],
      };
      const evaluated = evaluateOperations([row], ledger);
      const summary = evaluated.modes.find((item) => item.mode === mode);

      assert.ok(summary);
      assert.equal(generationCalls, 2);
      assert.equal(generation.length, 2);
      assert.deepEqual(
        generation.map((call) => call.accounting.retryKind),
        ['INITIAL', 'PROVIDER_RETRY'],
      );
      assert.equal(exported.unaccountedAttemptIds.length, 0);
      assert.equal(new Set(calls.map((call) => call.accounting.attemptId)).size, calls.length);
      assert.equal(evaluated.accounting.replayRowsIgnored, calls.length);
      assert.equal(summary.scheduled, 1);
      assert.equal(summary.closed, 1);
      assert.equal(summary.terminalCounts[outcome], 1);
      assert.equal(summary.errorRate.value, scenario === 'recovered' ? 0 : 1);
      assert.equal(summary.onlineCostRows[0]?.totalUsd, null);
      assert.equal(summary.tokens.inputPlusOutput.mean.value, null);
      assert.equal(summary.latency.all.missing, 1);
      assert.equal(registry?.state, scenario === 'unknown' ? 'UNKNOWN' : 'TERMINAL');
      assert.equal(observation.retryCount, scenario === 'unknown' ? null : 1);
      assert.equal(observation.terminalObserved, scenario !== 'unknown');
      assert.equal(summary.retryRate.status, scenario === 'unknown' ? 'NOT_EVALUABLE' : 'OK');
      assert.deepEqual(
        retrievalFromTrace([...events, ...events], id, mode, state.request.corpus_version),
        observation,
      );
      assert.equal(
        calls.filter((call) => call.accounting.purpose === 'query').length,
        path === 'LLM_ONLY' ? 0 : path === 'DEEP' ? 2 : 1,
      );
      assert.equal(
        calls.filter((call) => call.accounting.purpose === 'rerank').length,
        path === 'DEEP' ? 1 : 0,
      );

      if (scenario !== 'unknown') {
        assert.throws(
          () =>
            evaluateOperations(
              [
                {
                  ...row,
                  children: row.children.map((child) => ({ ...child, retryCount: 0 })),
                },
              ],
              ledger,
            ),
          /Retry observation/,
        );
      }
    });
  }
}
