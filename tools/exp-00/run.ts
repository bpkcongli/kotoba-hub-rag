import { open, readFile, readdir, unlink } from 'node:fs/promises';
import { hostname } from 'node:os';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { hash } from '@eval02/package';
import { loadPlan, planHash, targetFor, type ExperimentPlan, type Slot } from '@exp/plan';
import { Ajv } from 'ajv';
import type { Requests } from '@/contracts/types';
import { createContractValidators } from '@/modules/rag/application/validation';
import {
  createHttpContractValidators,
  toHttpBody,
} from '@/modules/rag/interface/primary/rest/http-contract';
import { publishJson, ensureDirectory, syncDirectory, isMissing } from '@/shared/files';

export interface Approval {
  readonly version: 'exp-00-approval-v1';
  readonly planSha256: string;
  readonly approvedBy: string;
  readonly approvedAt: string;
  readonly maxDispatches: number;
  readonly scope: 'PILOT_24_CASES_3_MODES_1_REPETITION';
  readonly unknownCostAccepted: true;
  readonly financialCeilingUsd: null;
  readonly provenance: 'OBSERVED_OUTPUTS' | 'SYNTHETIC_TEST';
}

const approvalValidator = new Ajv({ strict: true }).compile<Approval>({
  type: 'object',
  additionalProperties: false,
  required: [
    'version',
    'planSha256',
    'approvedBy',
    'approvedAt',
    'maxDispatches',
    'scope',
    'unknownCostAccepted',
    'financialCeilingUsd',
    'provenance',
  ],
  properties: {
    version: { const: 'exp-00-approval-v1' },
    planSha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
    approvedBy: { type: 'string', minLength: 1 },
    approvedAt: { type: 'string', minLength: 20 },
    maxDispatches: { type: 'integer', minimum: 1, maximum: 96 },
    scope: { const: 'PILOT_24_CASES_3_MODES_1_REPETITION' },
    unknownCostAccepted: { const: true },
    financialCeilingUsd: { type: 'null' },
    provenance: { enum: ['OBSERVED_OUTPUTS', 'SYNTHETIC_TEST'] },
  },
});

export function parseApproval(value: unknown, plan: ExperimentPlan): Approval {
  if (
    !approvalValidator(value) ||
    value.planSha256 !== planHash(plan) ||
    !Number.isFinite(Date.parse(value.approvedAt))
  ) {
    throw new Error('Scope/budget approval tidak cocok dengan plan');
  }

  return structuredClone(value);
}

export interface Started {
  readonly version: 'exp-00-started-v1';
  readonly slotId: string;
  readonly planSha256: string;
  readonly request: Requests[keyof Requests];
}

export interface Completed {
  readonly version: 'exp-00-completed-v1';
  readonly slotId: string;
  readonly requestSha256: string;
  readonly durationMs: number;
  readonly httpStatus: number | null;
  readonly body: unknown;
  readonly transportOutcome: 'RESPONSE' | 'UNKNOWN';
}

const paths = {
  generate: '/v1/practice/generate',
  evaluate: '/v1/practice/evaluate',
  normalize: '/v1/onboarding/normalize',
  recommend: '/v1/onboarding/recommend',
};

export function makeRequest(plan: ExperimentPlan, slot: Slot, now: Date): Requests[keyof Requests] {
  return {
    schema_version: '1',
    request_id: slot.requestId,
    mode: slot.mode,
    corpus_version: slot.corpusVersion,
    timeout_ms: plan.options.timeoutMs,
    deadline_at: new Date(now.getTime() + plan.options.timeoutMs).toISOString(),
    experiment: {
      experiment_id: plan.options.runId,
      case_id: slot.caseId,
      repetition: slot.repetition,
    },
    payload: structuredClone(slot.payload),
  };
}

export async function readStarted(
  directory: string,
  plan: ExperimentPlan,
  slot: Slot,
): Promise<Started | null> {
  let raw: unknown;

  try {
    raw = JSON.parse(
      await readFile(resolve(directory, 'started', `${slot.requestId}.json`), 'utf8'),
    );
  } catch (error) {
    if (isMissing(error)) {
      return null;
    }

    throw error;
  }

  if (!raw || typeof raw !== 'object' || !('request' in raw)) {
    throw new Error('Checkpoint invalid');
  }

  const contracts = createContractValidators();
  const request = raw.request;

  if (!contracts.requests[slot.operation](request)) {
    throw new Error('Checkpoint request invalid');
  }

  const expected: Started = {
    version: 'exp-00-started-v1',
    slotId: slot.slotId,
    planSha256: planHash(plan),
    request: makeRequest(
      plan,
      slot,
      new Date(Date.parse(request.deadline_at) - plan.options.timeoutMs),
    ),
  };

  if (!isDeepStrictEqual(raw, expected)) {
    throw new Error('Checkpoint request/binding berubah');
  }

  return expected;
}

const completedValidator = new Ajv({ strict: true }).compile<Completed>({
  type: 'object',
  additionalProperties: false,
  required: [
    'version',
    'slotId',
    'requestSha256',
    'durationMs',
    'httpStatus',
    'body',
    'transportOutcome',
  ],
  properties: {
    version: { const: 'exp-00-completed-v1' },
    slotId: { type: 'string' },
    requestSha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
    durationMs: { type: 'number', minimum: 0 },
    httpStatus: { anyOf: [{ type: 'integer', minimum: 100, maximum: 599 }, { type: 'null' }] },
    body: {},
    transportOutcome: { enum: ['RESPONSE', 'UNKNOWN'] },
  },
});

export async function readCompleted(
  directory: string,
  slot: Slot,
  started: Started,
): Promise<Completed | null> {
  let raw: unknown;

  try {
    raw = JSON.parse(
      await readFile(resolve(directory, 'completed', `${slot.requestId}.json`), 'utf8'),
    );
  } catch (error) {
    if (isMissing(error)) {
      return null;
    }

    throw error;
  }

  if (
    !completedValidator(raw) ||
    raw.slotId !== slot.slotId ||
    raw.requestSha256 !== hash(JSON.stringify(started.request)) ||
    (raw.transportOutcome === 'UNKNOWN' && (raw.body !== null || raw.httpStatus !== null))
  ) {
    throw new Error('Checkpoint response invalid');
  }

  return raw;
}

export type Transport = (
  slot: Slot,
  request: Requests[keyof Requests],
) => Promise<{ status: number; body: unknown }>;

export function httpTransport(
  plan: ExperimentPlan,
  token: string,
  fetcher: typeof fetch = globalThis.fetch,
): Transport {
  if (!/^[\x21-\x7e]{16,512}$/.test(token)) {
    throw new Error('API_SERVICE_TOKEN diperlukan');
  }

  const validators = createHttpContractValidators();

  return async (slot, request) => {
    const response = await fetcher(
      new URL(paths[slot.operation], targetFor(plan, slot.corpusVersion).baseUrl),
      {
        method: 'POST',
        redirect: 'error',
        headers: {
          authorization: `Bearer ${token}`,
          'content-type': 'application/json',
          'x-request-id': slot.requestId,
        },
        body: JSON.stringify(toHttpBody(request)),
        signal: AbortSignal.timeout(plan.options.timeoutMs + 5000),
      },
    );
    // Stream with a hard cap; an oversized/malformed response has an unknown remote outcome.
    const reader = response.body?.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;

    if (!reader) {
      throw new Error('Response kosong');
    }

    try {
      while (true) {
        const next = await reader.read();

        if (next.done) {
          break;
        }

        size += next.value.byteLength;

        if (size > 4 * 1024 * 1024) {
          throw new Error('Response terlalu besar');
        }

        chunks.push(next.value);
      }
    } finally {
      await reader.cancel();
    }

    const body: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));

    if (!validators.responses[slot.operation](body) && !validators.error(body)) {
      throw new Error('Response tidak sesuai kontrak');
    }

    if (
      body.requestId !== slot.requestId ||
      body.mode !== slot.mode ||
      response.ok !== 'data' in body
    ) {
      throw new Error('Response korelasi/status berbeda');
    }

    return { status: response.status, body };
  };
}

export async function runExperiment(
  directory: string,
  rawApproval: unknown,
  transport?: Transport,
) {
  const plan = await loadPlan(directory);
  const approval = parseApproval(rawApproval, plan);

  if (approval.provenance === 'OBSERVED_OUTPUTS') {
    const corpora = [...new Set(plan.slots.map((s) => s.corpusVersion))];

    if (
      corpora.some((c) => targetFor(plan, c).serverConfigSha256 === null) ||
      (corpora.length > 1 && corpora.some((c) => plan.options.corpusTargets?.[c] === undefined))
    ) {
      throw new Error(
        'Run teramati memerlukan target/config hash eksplisit untuk setiap corpus; dataset campuran tidak dikirim ke satu konfigurasi diam-diam',
      );
    }
  }

  if (transport === undefined) {
    throw new Error('Transport eksplisit diperlukan');
  }

  await ensureDirectory(resolve(directory, 'started'));
  await ensureDirectory(resolve(directory, 'completed'));
  const lock = await open(resolve(directory, 'runner.lock'), 'wx', 0o600);

  try {
    await lock.writeFile(JSON.stringify({ pid: process.pid, host: hostname() }));
    await lock.sync();
    await syncDirectory(directory);

    try {
      const previous: unknown = JSON.parse(
        await readFile(resolve(directory, 'approval.json'), 'utf8'),
      );

      if (!isDeepStrictEqual(previous, approval)) {
        throw new Error('Approval immutable berbeda');
      }
    } catch (error) {
      if (!isMissing(error)) {
        throw error;
      }

      await publishJson(resolve(directory, 'approval.json'), approval);
    }

    let dispatched = 0;
    let skippedStarted = 0;
    let used = (await readdir(resolve(directory, 'started'))).filter((n) =>
      n.endsWith('.json'),
    ).length;

    for (const slot of plan.slots) {
      const previous = await readStarted(directory, plan, slot);

      if (previous) {
        await readCompleted(directory, slot, previous);
        skippedStarted++;
        continue;
      }

      if (used >= approval.maxDispatches) {
        break;
      }

      const localStarted = performance.now();
      const request = makeRequest(plan, slot, new Date());
      const started: Started = {
        version: 'exp-00-started-v1',
        slotId: slot.slotId,
        planSha256: planHash(plan),
        request,
      };
      await publishJson(resolve(directory, 'started', `${slot.requestId}.json`), started);
      used++;
      dispatched++;
      let result: Completed;

      try {
        const response = await transport(slot, structuredClone(request));
        result = {
          version: 'exp-00-completed-v1',
          slotId: slot.slotId,
          requestSha256: hash(JSON.stringify(request)),
          durationMs: Math.max(0, performance.now() - localStarted),
          httpStatus: response.status,
          body: response.body,
          transportOutcome: 'RESPONSE',
        };
      } catch {
        result = {
          version: 'exp-00-completed-v1',
          slotId: slot.slotId,
          requestSha256: hash(JSON.stringify(request)),
          durationMs: Math.max(0, performance.now() - localStarted),
          httpStatus: null,
          body: null,
          transportOutcome: 'UNKNOWN',
        };
      }

      await publishJson(resolve(directory, 'completed', `${slot.requestId}.json`), result);

      if (result.transportOutcome === 'UNKNOWN') {
        break;
      }
    }

    return {
      planSha256: planHash(plan),
      dispatched,
      skippedStarted,
      usedDispatchBudget: used,
      scheduled: plan.slots.length,
    };
  } finally {
    await lock.close();
    await unlink(resolve(directory, 'runner.lock'));
    await syncDirectory(directory);
  }
}
