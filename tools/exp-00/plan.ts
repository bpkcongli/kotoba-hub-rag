import { readdir, readFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import {
  hash,
  loadPilot,
  loadCalibrationSettings,
  loadPilotReadiness,
  verifyBindings,
  datasetRoot,
} from '@eval02/package';
import { balanceSchedule } from '@exp/schedule';
import { Ajv } from 'ajv';
import type { Requests } from '@/contracts/types';
import { publishJson, ensureDirectory } from '@/shared/files';
import type { Mode, Operation } from '@/shared/operations';

export interface CorpusTarget {
  readonly baseUrl: string;
  readonly serviceId: string;
  readonly serverConfigSha256: string | null;
}

export interface PlanOptions {
  readonly runId: string;
  readonly createdAt: string;
  readonly baseUrl: string;
  readonly serviceId: string;
  readonly timeoutMs: number;
  // Hash of the operator's sanitized effective server configuration; null is explicit unknown.
  readonly serverConfigSha256: string | null;
  readonly corpusTargets?: Readonly<Record<string, CorpusTarget>>;
}

export interface Slot {
  readonly slotId: string;
  readonly parentId: string;
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: 1;
  readonly operation: Operation;
  readonly requestId: string;
  readonly corpusVersion: string;
  readonly payload: Requests[Operation]['payload'];
}

export interface ExperimentPlan {
  readonly version: 'exp-00-plan-v1';
  readonly phase: 'PILOT';
  readonly datasetVersion: string;
  readonly options: PlanOptions;
  readonly seed: string;
  readonly controls: {
    readonly concurrency: 1;
    readonly warmup: 'NONE';
    readonly responseQueryCache: 'OFF';
    readonly providerCache: 'PROVIDER_MANAGED_OBSERVED_IN_USAGE';
    readonly httpRetries: 0;
  };
  readonly parentCount: 72;
  readonly slots: readonly Slot[];
  readonly bindings: Readonly<Record<string, string>>;
}

const optionsValidator = new Ajv({ strict: true }).compile<PlanOptions>({
  type: 'object',
  additionalProperties: false,
  required: ['runId', 'createdAt', 'baseUrl', 'serviceId', 'timeoutMs', 'serverConfigSha256'],
  properties: {
    runId: { type: 'string', pattern: '^[a-zA-Z0-9_-]{1,80}$' },
    createdAt: { type: 'string', minLength: 20 },
    baseUrl: { type: 'string' },
    serviceId: { type: 'string', pattern: '^[a-zA-Z0-9_-]{1,64}$' },
    corpusTargets: {
      type: 'object',
      maxProperties: 4,
      additionalProperties: {
        type: 'object',
        additionalProperties: false,
        required: ['baseUrl', 'serviceId', 'serverConfigSha256'],
        properties: {
          baseUrl: { type: 'string' },
          serviceId: { type: 'string', pattern: '^[a-zA-Z0-9_-]{1,64}$' },
          serverConfigSha256: {
            anyOf: [{ type: 'string', pattern: '^[a-f0-9]{64}$' }, { type: 'null' }],
          },
        },
      },
    },
    timeoutMs: { type: 'integer', minimum: 100, maximum: 120000 },
    serverConfigSha256: {
      anyOf: [{ type: 'string', pattern: '^[a-f0-9]{64}$' }, { type: 'null' }],
    },
  },
});

export function parsePlanOptions(value: unknown): PlanOptions {
  if (!optionsValidator(value) || !Number.isFinite(Date.parse(value.createdAt))) {
    throw new Error('Opsi plan tidak valid');
  }

  for (const target of [value, ...Object.values(value.corpusTargets ?? {})]) {
    const url = new URL(target.baseUrl);

    if (
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== '/' ||
      !['http:', 'https:'].includes(url.protocol) ||
      (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
    ) {
      throw new Error('Target memerlukan HTTPS atau loopback HTTP tanpa credential/path');
    }
  }

  return structuredClone(value);
}

function stableUuid(key: string): string {
  const h = hash(key);

  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

async function bindings(): Promise<Record<string, string>> {
  const paths = [
    'package.json',
    'package-lock.json',
    'tsconfig.json',
    `${datasetRoot}/pilot.json`,
    `${datasetRoot}/manifest.json`,
    `${datasetRoot}/review.json`,
    'research/indexing/data-03-v2/rubric-index-manifest.json',
  ];

  for (const directory of [
    'src',
    'contracts/v1',
    'tools/exp-00',
    'tools/eval-01',
    'tools/eval-02',
    'research/evaluation/eval-01-v1',
    'research/evaluation/eval-02-v1',
    'research/evaluation/review-01-consumer-v1',
  ]) {
    const names = await readdir(directory, { recursive: true, withFileTypes: true });

    for (const name of names) {
      if (name.isFile()) {
        paths.push(`${name.parentPath}/${name.name}`.replace(`${process.cwd()}/`, ''));
      }
    }
  }

  const result: Record<string, string> = {};

  for (const path of [...new Set(paths)].sort()) {
    result[path] = hash(await readFile(path));
  }

  return result;
}

export async function createPilotPlan(raw: PlanOptions): Promise<ExperimentPlan> {
  const options = parsePlanOptions(raw);
  await verifyBindings();

  const pilot = await loadPilot();
  const readiness = await loadPilotReadiness(pilot);

  if (
    readiness.instrumentApproval !== 'APPROVED_FOR_PILOT' ||
    readiness.datasetReview !== 'APPROVED'
  ) {
    throw new Error('Instrumen/dataset pilot belum disetujui');
  }

  const { pilotSeed: seed } = await loadCalibrationSettings();
  const schedule = balanceSchedule(
    pilot.cases.map((item) => ({
      caseId: item.case_id,
      split: item.split,
      useCase: item.evaluation.use_case,
      complexity: item.evaluation.complexity,
      operations: item.evaluation.required_operations,
    })),
    'pilot',
    seed,
  );
  const slots: Slot[] = [];

  for (const parent of schedule) {
    const item = pilot.cases.find((row) => row.case_id === parent.caseId);

    if (!item || parent.repetition !== 1) {
      throw new Error('Kasus pilot hilang');
    }

    const parentId = `${item.case_id}:${parent.mode}:1`;

    for (const child of item.runtime_input.operations) {
      const slotId = `${parentId}/${child.operation}`;
      const requestId = stableUuid(JSON.stringify([options.runId, slotId]));
      const payload = structuredClone(child.payload);
      payload.metadata.requestId = requestId;
      slots.push({
        slotId,
        parentId,
        caseId: item.case_id,
        mode: parent.mode,
        repetition: 1,
        operation: child.operation,
        requestId,
        corpusVersion: child.corpus_version,
        payload,
      });
    }
  }

  if (
    pilot.cases.length !== 24 ||
    slots.length !== 96 ||
    new Set(slots.map((s) => s.parentId)).size !== 72 ||
    new Set(slots.map((s) => s.requestId)).size !== 96
  ) {
    throw new Error('Komposisi pilot tidak lengkap/duplikat');
  }

  return {
    version: 'exp-00-plan-v1',
    phase: 'PILOT',
    datasetVersion: pilot.dataset_version,
    options,
    seed,
    controls: {
      concurrency: 1,
      warmup: 'NONE',
      responseQueryCache: 'OFF',
      providerCache: 'PROVIDER_MANAGED_OBSERVED_IN_USAGE',
      httpRetries: 0,
    },
    parentCount: 72,
    slots,
    bindings: await bindings(),
  };
}

export const planHash = (plan: ExperimentPlan): string => hash(JSON.stringify(plan));

export async function writePlan(directory: string, plan: ExperimentPlan): Promise<void> {
  // Rebuild against current sources before creating a run directory.
  if (!isDeepStrictEqual(plan, await createPilotPlan(plan.options))) {
    throw new Error('Plan berubah dari sumber/config yang diikat');
  }

  await ensureDirectory(dirname(resolve(directory)));
  await mkdir(directory, { mode: 0o700 });
  await publishJson(resolve(directory, 'plan.json'), plan);
  await publishJson(resolve(directory, 'manifest.json'), {
    version: 'exp-00-manifest-v1',
    planSha256: planHash(plan),
  });
}

const manifestValidator = new Ajv({ strict: true }).compile<{
  version: 'exp-00-manifest-v1';
  planSha256: string;
}>({
  type: 'object',
  additionalProperties: false,
  required: ['version', 'planSha256'],
  properties: {
    version: { const: 'exp-00-manifest-v1' },
    planSha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
  },
});

export async function loadPlan(directory: string): Promise<ExperimentPlan> {
  const raw: unknown = JSON.parse(await readFile(resolve(directory, 'plan.json'), 'utf8'));
  const manifest: unknown = JSON.parse(await readFile(resolve(directory, 'manifest.json'), 'utf8'));

  if (
    !manifestValidator(manifest) ||
    hash(JSON.stringify(raw)) !== manifest.planSha256 ||
    !raw ||
    typeof raw !== 'object' ||
    !('options' in raw)
  ) {
    throw new Error('Manifest/plan tidak valid');
  }

  const expected = await createPilotPlan(parsePlanOptions(raw.options));

  if (!isDeepStrictEqual(raw, expected)) {
    throw new Error('Plan/binding berubah; buat run/cohort baru');
  }

  return expected;
}

export function targetFor(plan: ExperimentPlan, corpusVersion: string): CorpusTarget {
  return plan.options.corpusTargets?.[corpusVersion] ?? plan.options;
}
