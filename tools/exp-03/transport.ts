import assert from 'node:assert/strict';
import type { ExecutionRegistryService } from '@/modules/execution/application/services/execution-registry.service';
import { decimalUnits } from '@/modules/observability/domain/money';
import { createHttpContractValidators } from '@/modules/rag/interface/primary/rest/http-contract';
import type { MainRuntimeTransport, MainCharges } from './runtime.ts';

const paths = {
  generate: '/v1/practice/generate',
  evaluate: '/v1/practice/evaluate',
  normalize: '/v1/onboarding/normalize',
  recommend: '/v1/onboarding/recommend',
};

export function createLiveTransport(options: {
  readonly baseUrl: string;
  readonly token: string;
  readonly serviceId: string;
  readonly effectiveConfigSha256: string;
  readonly observations: ExecutionRegistryService;
  readonly fetcher?: typeof fetch;
}): MainRuntimeTransport {
  const base = new URL(options.baseUrl);

  assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname));
  assert.equal(base.protocol, 'http:');
  assert.ok(
    !base.username && !base.password && !base.search && !base.hash && base.pathname === '/',
  );
  assert.match(options.token, /^[\x21-\x7e]{16,512}$/u);

  const validators = createHttpContractValidators();
  const fetcher = options.fetcher ?? globalThis.fetch;

  return {
    effectiveConfigSha256: options.effectiveConfigSha256,
    async dispatch(slot, request, httpBody) {
      const response = await fetcher(new URL(paths[slot.operation], base), {
        method: 'POST',
        redirect: 'error',
        headers: { authorization: `Bearer ${options.token}`, 'content-type': 'application/json' },
        body: JSON.stringify(httpBody),
        signal: AbortSignal.timeout(request.timeout_ms + 5000),
      });
      const reader = response.body?.getReader();

      assert.ok(reader, 'Missing HTTP response');

      const chunks: Uint8Array[] = [];
      let size = 0;

      try {
        while (true) {
          const next = await reader.read();

          if (next.done) break;

          size += next.value.byteLength;

          assert.ok(size <= 4 * 1024 * 1024, 'HTTP response exceeds cap');

          chunks.push(next.value);
        }
      } finally {
        await reader.cancel();
      }

      const body: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));

      assert.ok(
        validators.responses[slot.operation](body) || validators.error(body),
        'Invalid HTTP response',
      );
      assert.equal(body.requestId, slot.requestId, 'HTTP request correlation mismatch');
      assert.equal(body.mode, slot.mode, 'HTTP mode mismatch');
      assert.equal(response.ok, 'data' in body, 'HTTP success mismatch');

      const observation = await options.observations.lookup({
        serviceId: options.serviceId,
        requestId: slot.requestId,
        operation: slot.operation,
        mode: slot.mode,
        request,
        ...(request.experiment
          ? {
              experiment: {
                experimentId: request.experiment.experiment_id,
                caseId: request.experiment.case_id,
                repetition: request.experiment.repetition,
              },
            }
          : {}),
      });

      assert.ok(
        observation?.terminal && observation.status === 'TERMINAL',
        'No terminal execution proof',
      );
      assert.ok(observation.correlation.executionId, 'Execution identity missing');
      assert.equal(
        body.executionId,
        observation.correlation.executionId,
        'HTTP execution mismatch',
      );

      const terminal = observation.terminal.data;

      assert.ok(
        terminal.kind === 'terminal' && terminal.traceComplete,
        'Incomplete execution trace',
      );
      assert.equal(response.ok, terminal.outcome === 'SUCCESS', 'Terminal/HTTP outcome mismatch');

      const events = await options.observations.readEvents(observation.correlation.executionId);
      const attempts = events.flatMap((event) =>
        event.data.kind === 'model_attempt' ? [event.data] : [],
      );

      assert.ok(
        attempts.every((call) => ['openai', 'hf-inference'].includes(call.provider)),
        'Unaccounted provider',
      );

      const charges: MainCharges = {
        openai: null,
        hf: null,
        // These phases do not execute in the online service; future work stays reserved.
        judge: 0,
        other: null,
      };
      const known = (provider: string): number | null => {
        const calls = attempts.filter((call) => call.provider === provider);

        if (
          calls.some(
            (call) =>
              !('accounting' in call) ||
              call.accounting.phase !== 'ONLINE' ||
              call.accounting.cost.kind !== 'PER_CALL' ||
              call.accounting.cost.totalUsd === null,
          )
        )
          return null;

        const units = calls.reduce((sum, call) => {
          assert.ok(
            'accounting' in call &&
              call.accounting.cost.kind === 'PER_CALL' &&
              call.accounting.cost.totalUsd !== null,
          );

          return sum + decimalUnits(call.accounting.cost.totalUsd);
        }, 0n);

        // Round once upward; retain original decimal accounting in the service ledger.
        return Number((units + 999999n) / 1000000n);
      };

      return {
        outcome:
          terminal.outcome === 'SUCCESS'
            ? 'DOMAIN_VALID_SUCCESS'
            : terminal.outcome === 'TIMEOUT'
              ? 'TIMEOUT'
              : 'FAILED',
        charges: { ...charges, openai: known('openai'), hf: known('hf-inference') },
        body: { httpStatus: response.status, response: body },
      };
    },
  };
}
