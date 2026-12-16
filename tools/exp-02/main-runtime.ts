import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { open, readFile, readdir, unlink } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { Requests } from '@/contracts/types';
import { createContractValidators } from '@/modules/rag/application/validation';
import {
  createHttpContractValidators,
  toHttpBody,
  type HttpBody,
} from '@/modules/rag/interface/primary/rest/http-contract';
import { ensureDirectory, isMissing, publishJson, syncDirectory } from '@/shared/files';
import { loadMain, materializeMain, type MainSlot } from './prepare.ts';

export interface MainRuntimeOptions {
  readonly runId: string;
  readonly seed: string;
  readonly createdAt: string;
  readonly timeoutMs: number;
}

export interface MainRuntimePlan {
  readonly schemaVersion: 'exp-02-main-plan-v1';
  readonly options: MainRuntimeOptions;
  readonly datasetSha256: string;
  readonly effectiveConfigSha256: string;
  readonly parentCount: 1800;
  readonly slots: readonly MainSlot[];
}

export const mainChargeClasses = ['openai', 'hf', 'judge', 'other'] as const;
export type MainCharges = Readonly<Record<(typeof mainChargeClasses)[number], number | null>>;

export interface MainRuntimePolicy {
  readonly schemaVersion: 'exp-02-main-policy-v1';
  readonly scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS';
  readonly planSha256: string;
  readonly effectiveConfigSha256: string;
  readonly freezeSha256: string;
  readonly freezeDirectory?: string;
  readonly financialEvidencePath?: string;
  readonly financialEvidenceSha256?: string;
  readonly approvedBy: string;
  readonly approvedAt: string;
  readonly provenance: 'SYNTHETIC_TEST_ONLY' | 'OBSERVED_OUTPUTS';
  readonly financialCeilingUsd: 20;
  readonly maxDispatches: 2400;
  readonly concurrency: 1;
  readonly retries: 0;
  // Integer micro-USD upper bounds include later judge work; null prevents dispatch.
  readonly reservations: Readonly<Record<string, MainCharges>>;
}

export interface MainTransportResult {
  readonly outcome:
    'DOMAIN_VALID_SUCCESS' | 'EXPECTED_REJECTION' | 'FAILED' | 'TIMEOUT' | 'UNKNOWN';
  readonly charges: MainCharges;
  readonly body: unknown;
}

type MainRequest = Requests[keyof Requests];
type MainHttpBody = HttpBody<MainRequest>;

export interface MainRuntimeTransport {
  readonly effectiveConfigSha256: string;
  dispatch(
    slot: MainSlot,
    request: MainRequest,
    httpBody: MainHttpBody,
  ): Promise<MainTransportResult>;
}

const ceilingMicroUsd = 20_000_000;
const internalValidators = createContractValidators();
const httpValidators = createHttpContractValidators();
const hash = (value: unknown): string =>
  createHash('sha256').update(JSON.stringify(value)).digest('hex');

function object(value: unknown): Record<string, unknown> {
  assert.ok(value !== null && typeof value === 'object' && !Array.isArray(value));

  return value as Record<string, unknown>;
}

function freeze<T>(value: T): T {
  if (value !== null && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }

  return value;
}

function snapshot<T>(value: T): T {
  const serialized = JSON.stringify(value);

  assert.equal(typeof serialized, 'string', 'JSON value required');
  assert.ok(isDeepStrictEqual(value, JSON.parse(serialized)), 'Lossless JSON value required');

  return freeze(structuredClone(value));
}

function digest(value: unknown): void {
  assert.equal(typeof value, 'string');
  assert.match(String(value), /^[a-f0-9]{64}$/u);
}

function parseCharges(raw: unknown): MainCharges {
  const value = object(raw);

  assert.deepEqual(Object.keys(value).sort(), [...mainChargeClasses].sort());

  const amount = (name: (typeof mainChargeClasses)[number]): number | null => {
    const score = value[name];

    assert.ok(
      score === null || (typeof score === 'number' && Number.isSafeInteger(score) && score >= 0),
    );

    return score;
  };

  return {
    openai: amount('openai'),
    hf: amount('hf'),
    judge: amount('judge'),
    other: amount('other'),
  };
}

function total(charges: MainCharges): number | null {
  if (mainChargeClasses.some((name) => charges[name] === null)) return null;

  const sum = mainChargeClasses.reduce((value, name) => value + (charges[name] ?? 0), 0);

  assert.ok(Number.isSafeInteger(sum), 'Charge total exceeds safe integer');

  return sum;
}

export const mainRuntimePlanHash = (plan: MainRuntimePlan): string => hash(plan);
export const mainEffectiveConfigHash = (config: unknown): string => hash(snapshot(config));

export function makeMainRequest(plan: MainRuntimePlan, slot: MainSlot, now: Date) {
  assert.ok(Number.isFinite(now.getTime()));

  const request: MainRequest = {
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

  assert.ok(internalValidators.requests[slot.operation](request), 'Main request invalid');

  const httpBody = toHttpBody(request);

  assert.ok(httpValidators.requests[slot.operation](httpBody), 'Main HTTP body invalid');

  return { request, httpBody };
}

export async function createMainRuntimePlan(
  rawOptions: MainRuntimeOptions,
  effectiveConfig: unknown,
): Promise<MainRuntimePlan> {
  const options = snapshot(rawOptions);
  const configSha256 = mainEffectiveConfigHash(effectiveConfig);

  assert.deepEqual(Object.keys(options).sort(), ['createdAt', 'runId', 'seed', 'timeoutMs']);
  assert.match(options.runId, /^[a-zA-Z0-9_-]{1,80}$/u);
  assert.ok(typeof options.seed === 'string' && options.seed.trim().length > 0);
  assert.ok(Number.isFinite(Date.parse(options.createdAt)));
  assert.ok(
    Number.isSafeInteger(options.timeoutMs) &&
      options.timeoutMs >= 100 &&
      options.timeoutMs <= 120000,
  );

  const dataset = await loadMain();
  const schedule = materializeMain(dataset, options.seed, options.runId);
  const plan: MainRuntimePlan = {
    schemaVersion: 'exp-02-main-plan-v1',
    options,
    datasetSha256: hash(dataset),
    effectiveConfigSha256: configSha256,
    parentCount: 1800,
    slots: schedule.slots,
  };

  for (const slot of plan.slots) makeMainRequest(plan, slot, new Date(options.createdAt));

  return snapshot(plan);
}

function validatePolicy(policy: MainRuntimePolicy, plan: MainRuntimePlan): void {
  assert.equal(policy.schemaVersion, 'exp-02-main-policy-v1');
  assert.equal(policy.scope, 'MAIN_120_CASES_3_MODES_5_REPETITIONS');
  assert.equal(policy.planSha256, mainRuntimePlanHash(plan));
  assert.equal(policy.effectiveConfigSha256, plan.effectiveConfigSha256);
  digest(policy.freezeSha256);
  assert.ok(typeof policy.approvedBy === 'string' && policy.approvedBy.trim().length > 0);
  assert.ok(Number.isFinite(Date.parse(policy.approvedAt)));
  assert.ok(
    policy.provenance === 'SYNTHETIC_TEST_ONLY' || policy.provenance === 'OBSERVED_OUTPUTS',
  );
  assert.equal(policy.financialCeilingUsd, 20);
  assert.equal(policy.maxDispatches, 2400);
  assert.equal(policy.concurrency, 1);
  assert.equal(policy.retries, 0);
  assert.deepEqual(
    Object.keys(policy.reservations).sort(),
    plan.slots.map((slot) => slot.requestId).sort(),
  );

  Object.values(policy.reservations).forEach(parseCharges);
}

async function verifyObservedPolicy(
  policy: MainRuntimePolicy,
  plan: MainRuntimePlan,
): Promise<void> {
  if (policy.provenance !== 'OBSERVED_OUTPUTS') return;

  assert.ok(
    typeof policy.freezeDirectory === 'string' && policy.freezeDirectory.trim().length > 0,
    'Observed dispatch requires freezeDirectory',
  );
  assert.ok(
    typeof policy.financialEvidencePath === 'string' &&
      policy.financialEvidencePath.trim().length > 0,
    'Observed dispatch requires conservative financial evidence',
  );

  digest(policy.financialEvidenceSha256);

  const evidenceBytes = await readFile(policy.financialEvidencePath);

  assert.equal(
    createHash('sha256').update(evidenceBytes).digest('hex'),
    policy.financialEvidenceSha256,
    'Financial evidence file hash mismatch',
  );

  const evidence = object(JSON.parse(evidenceBytes.toString('utf8')));

  assert.equal(evidence.schemaVersion, 'exp-03-conservative-financial-caps-v1');
  assert.equal(evidence.runId, plan.options.runId);
  assert.equal(evidence.currency, 'USD');
  assert.equal(evidence.status, 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS');
  assert.equal(evidence.unknownAmountsRepresentedAsNull, true);
  assert.ok(typeof evidence.evidenceBasis === 'string' && evidence.evidenceBasis.trim().length > 0);
  assert.deepEqual(
    evidence.reservations,
    policy.reservations,
    'Financial evidence reservations mismatch',
  );

  const manifestBytes = await readFile(resolve(policy.freezeDirectory, 'manifest.json'));

  assert.equal(
    createHash('sha256').update(manifestBytes).digest('hex'),
    policy.freezeSha256,
    'Frozen manifest file hash mismatch',
  );

  const { verifyFrozenPackage } = await import('./finalize.ts');
  const frozen = await verifyFrozenPackage(policy.freezeDirectory);

  assert.equal(frozen.manifest.runId, plan.options.runId, 'Frozen run identity mismatch');
  assert.equal(
    frozen.manifest.runtimeConfigurationSha256,
    plan.effectiveConfigSha256,
    'Frozen config mismatch',
  );
  assert.equal(frozen.schedule.seed, plan.options.seed, 'Frozen schedule seed mismatch');
  assert.equal(plan.options.timeoutMs, 120000, 'Frozen request timeout mismatch');
  assert.deepEqual(frozen.schedule.slots, plan.slots, 'Frozen slot schedule mismatch');
}

type Header = {
  readonly kind: 'HEADER';
  readonly planSha256: string;
  readonly policySha256: string;
};
type Begin = {
  readonly kind: 'BEGIN';
  readonly requestId: string;
  readonly requestSha256: string;
  readonly startedAt: string;
  readonly reservation: MainCharges;
};
type Terminal = {
  readonly kind: 'TERMINAL';
  readonly requestId: string;
  readonly result: MainTransportResult;
};
type Entry = Header | Begin | Terminal;
interface JournalRecord {
  readonly sequence: number;
  readonly previous: string | null;
  readonly entry: Entry;
  readonly sha256: string;
}

function parseResult(raw: unknown): MainTransportResult {
  const value = object(raw);

  assert.ok(
    value.outcome === 'DOMAIN_VALID_SUCCESS' ||
      value.outcome === 'EXPECTED_REJECTION' ||
      value.outcome === 'FAILED' ||
      value.outcome === 'TIMEOUT' ||
      value.outcome === 'UNKNOWN',
  );

  const result: MainTransportResult = {
    outcome: value.outcome,
    charges: parseCharges(value.charges),
    body: value.body,
  };

  assert.deepEqual(value, result);

  return snapshot(result);
}

function parseEntry(raw: unknown): Entry {
  const value = object(raw);
  let entry: Entry;

  if (value.kind === 'HEADER') {
    digest(value.planSha256);
    digest(value.policySha256);
    entry = {
      kind: 'HEADER',
      planSha256: String(value.planSha256),
      policySha256: String(value.policySha256),
    };
  } else if (value.kind === 'BEGIN') {
    assert.equal(typeof value.requestId, 'string');

    digest(value.requestSha256);

    assert.equal(typeof value.startedAt, 'string');
    assert.ok(Number.isFinite(Date.parse(String(value.startedAt))));
    entry = {
      kind: 'BEGIN',
      requestId: String(value.requestId),
      requestSha256: String(value.requestSha256),
      startedAt: String(value.startedAt),
      reservation: parseCharges(value.reservation),
    };
  } else {
    assert.equal(value.kind, 'TERMINAL');
    assert.equal(typeof value.requestId, 'string');
    entry = {
      kind: 'TERMINAL',
      requestId: String(value.requestId),
      result: parseResult(value.result),
    };
  }

  assert.deepEqual(value, entry);

  return entry;
}

async function loadJournal(directory: string): Promise<JournalRecord[]> {
  let content: string;

  try {
    content = await readFile(resolve(directory, 'journal.jsonl'), 'utf8');
  } catch (error) {
    if (!isMissing(error)) throw error;

    assert.equal(
      (await readdir(resolve(directory, 'receipts'))).length,
      0,
      'Journal missing with receipts',
    );

    return [];
  }

  assert.ok(content.endsWith('\n'), 'Partial journal requires investigation');

  const records: JournalRecord[] = [];

  for (const line of content.slice(0, -1).split('\n')) {
    const value = object(JSON.parse(line));
    const entry = parseEntry(value.entry);
    const payload = { sequence: records.length, previous: records.at(-1)?.sha256 ?? null, entry };
    const expected: JournalRecord = { ...payload, sha256: hash(payload) };

    assert.deepEqual(value, expected, 'Journal chain invalid');

    const receipt: unknown = JSON.parse(
      await readFile(resolve(directory, 'receipts', `${expected.sequence}.json`), 'utf8'),
    );

    assert.deepEqual(receipt, { sha256: expected.sha256 }, 'Journal receipt mismatch');

    records.push(expected);
  }

  assert.equal(
    (await readdir(resolve(directory, 'receipts'))).length,
    records.length,
    'Journal truncation or incomplete receipt',
  );

  return records;
}

async function append(directory: string, records: JournalRecord[], entry: Entry): Promise<void> {
  const payload = { sequence: records.length, previous: records.at(-1)?.sha256 ?? null, entry };
  const record: JournalRecord = { ...payload, sha256: hash(payload) };
  const handle = await open(resolve(directory, 'journal.jsonl'), 'a', 0o600);

  try {
    await handle.writeFile(`${JSON.stringify(record)}\n`);
    await handle.sync();
  } finally {
    await handle.close();
  }

  await syncDirectory(directory);
  await publishJson(resolve(directory, 'receipts', `${record.sequence}.json`), {
    sha256: record.sha256,
  });
  records.push(record);
}

function accountingHold(result: MainTransportResult, reservation: MainCharges): string | null {
  if (result.outcome === 'UNKNOWN') return 'UNKNOWN_REMOTE_OUTCOME';
  if (total(result.charges) === null) return 'UNKNOWN_ACTUAL_CHARGES';
  if (mainChargeClasses.some((name) => (result.charges[name] ?? 0) > (reservation[name] ?? 0)))
    return 'ACTUAL_CHARGE_EXCEEDS_RESERVATION';

  return null;
}

/** No transport implementation is provided: paid execution needs separate verified composition. */
export async function runMainRuntime(
  directory: string,
  rawPlan: MainRuntimePlan,
  rawPolicy: MainRuntimePolicy,
  rawEffectiveConfig: unknown,
  transport: MainRuntimeTransport,
  options: { readonly maxNewDispatches?: number } = {},
) {
  const plan = snapshot(rawPlan);
  const policy = snapshot(rawPolicy);
  const effectiveConfig = snapshot(rawEffectiveConfig);
  const dispatch = transport.dispatch.bind(transport);
  const transportConfigHash = transport.effectiveConfigSha256;
  const maximum = options.maxNewDispatches ?? 2400;

  assert.ok(Number.isSafeInteger(maximum) && maximum >= 0 && maximum <= 2400);

  validatePolicy(policy, plan);

  assert.equal(
    mainEffectiveConfigHash(effectiveConfig),
    plan.effectiveConfigSha256,
    'Effective config mismatch',
  );
  assert.equal(transportConfigHash, plan.effectiveConfigSha256, 'Transport config mismatch');
  assert.deepEqual(
    plan,
    await createMainRuntimePlan(plan.options, effectiveConfig),
    'Main plan does not match regenerated schedule',
  );

  await verifyObservedPolicy(policy, plan);

  await ensureDirectory(directory);
  await ensureDirectory(resolve(directory, 'receipts'));

  const lock = await open(resolve(directory, 'runner.lock'), 'wx', 0o600);

  try {
    await lock.writeFile(JSON.stringify({ pid: process.pid }));
    await lock.sync();
    await syncDirectory(directory);

    const records = await loadJournal(directory);
    const header: Header = {
      kind: 'HEADER',
      planSha256: mainRuntimePlanHash(plan),
      policySha256: hash(policy),
    };

    if (records.length === 0) await append(directory, records, header);

    assert.deepEqual(records[0]?.entry, header, 'Immutable plan/policy binding mismatch');

    let reservedMicroUsd = 0;
    let completed = 0;
    let pending: Begin | null = null;
    let holdReason: string | null = null;

    for (const record of records.slice(1)) {
      const entry = record.entry;

      if (entry.kind === 'BEGIN') {
        assert.equal(pending, null, 'Concurrent or duplicate BEGIN');
        assert.equal(holdReason, null, 'Dispatch after accounting hold');

        const slot = plan.slots[completed];

        assert.ok(slot && slot.requestId === entry.requestId, 'Journal slot sequence mismatch');
        assert.deepEqual(entry.reservation, policy.reservations[slot.requestId]);
        assert.equal(
          entry.requestSha256,
          hash(makeMainRequest(plan, slot, new Date(entry.startedAt))),
        );

        const amount = total(entry.reservation);

        assert.notEqual(amount, null, 'BEGIN with unknown reservation');

        reservedMicroUsd += amount ?? 0;

        assert.ok(reservedMicroUsd <= ceilingMicroUsd, 'Journal exceeds financial ceiling');

        pending = entry;
      } else {
        assert.equal(entry.kind, 'TERMINAL', 'Unexpected HEADER');
        assert.ok(
          pending && pending.requestId === entry.requestId,
          'Terminal without matching BEGIN',
        );

        holdReason = accountingHold(entry.result, pending.reservation);
        completed++;
        pending = null;
      }
    }

    if (pending) holdReason = 'UNCERTAIN_IN_FLIGHT';

    let dispatched = 0;

    while (holdReason === null && completed < plan.slots.length && dispatched < maximum) {
      const slot = plan.slots[completed];

      assert.ok(slot);

      const reservation = policy.reservations[slot.requestId];

      assert.ok(reservation);

      const amount = total(reservation);

      if (amount === null) {
        holdReason = 'UNKNOWN_RESERVATION';
        break;
      }

      if (amount > ceilingMicroUsd - reservedMicroUsd) {
        holdReason = 'FINANCIAL_CEILING';
        break;
      }

      assert.equal(
        transport.effectiveConfigSha256,
        transportConfigHash,
        'Transport config changed',
      );

      const startedAt = new Date().toISOString();
      const request = makeMainRequest(plan, slot, new Date(startedAt));
      const begin: Begin = {
        kind: 'BEGIN',
        requestId: slot.requestId,
        requestSha256: hash(request),
        startedAt,
        reservation,
      };

      await append(directory, records, begin);
      reservedMicroUsd += amount;
      dispatched++;

      assert.equal(
        transport.effectiveConfigSha256,
        transportConfigHash,
        'Transport config changed after durable BEGIN',
      );

      let result: MainTransportResult;

      try {
        result = parseResult(
          await dispatch(
            structuredClone(slot),
            structuredClone(request.request),
            structuredClone(request.httpBody),
          ),
        );
      } catch {
        result = {
          outcome: 'UNKNOWN',
          charges: { openai: null, hf: null, judge: null, other: null },
          body: null,
        };
      }

      await append(directory, records, { kind: 'TERMINAL', requestId: slot.requestId, result });
      holdReason = accountingHold(result, reservation);
      completed++;
    }

    return {
      planSha256: mainRuntimePlanHash(plan),
      policySha256: hash(policy),
      scheduledParents: 1800,
      scheduledChildren: 2400,
      dispatched,
      completed,
      reservedMicroUsd,
      financialCeilingUsd: 20,
      holdReason,
      complete: completed === 2400 && holdReason === null,
    };
  } finally {
    await lock.close();
    await unlink(resolve(directory, 'runner.lock'));
    await syncDirectory(directory);
  }
}

/** Closure evidence uses the supplied approved config as data and has no provider transport. */
export async function verifyOfflineMainRuntime(
  directory: string,
  options: MainRuntimeOptions,
  runtimeConfiguration: unknown,
) {
  const plan = await createMainRuntimePlan(options, runtimeConfiguration);
  const syntheticCharges: MainCharges = { openai: 500, hf: 100, judge: 200, other: 0 };
  const policy: MainRuntimePolicy = {
    schemaVersion: 'exp-02-main-policy-v1',
    scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS',
    planSha256: mainRuntimePlanHash(plan),
    effectiveConfigSha256: plan.effectiveConfigSha256,
    freezeSha256: '0'.repeat(64),
    approvedBy: 'SYNTHETIC_TEST_ONLY_NOT_A_RESEARCHER_SIGNOFF',
    approvedAt: options.createdAt,
    provenance: 'SYNTHETIC_TEST_ONLY',
    financialCeilingUsd: 20,
    maxDispatches: 2400,
    concurrency: 1,
    retries: 0,
    reservations: Object.fromEntries(plan.slots.map((slot) => [slot.requestId, syntheticCharges])),
  };
  let fakeDispatches = 0;
  const fakeTransport: MainRuntimeTransport = {
    effectiveConfigSha256: plan.effectiveConfigSha256,
    dispatch: (slot, request, httpBody) => {
      assert.equal(slot.requestId, plan.slots[fakeDispatches]?.requestId);
      assert.equal(request.request_id, slot.requestId);
      assert.equal(httpBody.requestId, slot.requestId);

      fakeDispatches++;

      return Promise.resolve({
        outcome: 'DOMAIN_VALID_SUCCESS',
        charges: syntheticCharges,
        body: { fixture: 'SYNTHETIC_TEST_ONLY_NO_REAL_OUTCOME' },
      });
    },
  };

  const first = await runMainRuntime(directory, plan, policy, runtimeConfiguration, fakeTransport);
  const resumed = await runMainRuntime(
    directory,
    plan,
    policy,
    runtimeConfiguration,
    fakeTransport,
  );

  assert.equal(first.complete, true);
  assert.equal(first.dispatched, 2400);
  assert.equal(resumed.dispatched, 0);
  assert.equal(resumed.complete, true);
  assert.equal(fakeDispatches, 2400);

  return {
    schemaVersion: 'exp-02-offline-main-consumer-evidence-v1',
    status: 'OFFLINE_MAIN_CONSUMER_VERIFIED',
    provenance: 'SYNTHETIC_TEST_ONLY',
    node: process.version,
    options: plan.options,
    planSha256: mainRuntimePlanHash(plan),
    runtimeConfigurationSha256: plan.effectiveConfigSha256,
    datasetSha256: plan.datasetSha256,
    scheduledCases: 120,
    scheduledParents: 1800,
    scheduledChildren: 2400,
    financialEvidence: 'SYNTHETIC_ESTIMATES_ONLY_NOT_A_REAL_BUDGET_CERTIFICATION',
    syntheticChargesPerSlotMicroUsd: syntheticCharges,
    first,
    resumed,
    newExecution: {
      generatorRuns: 0,
      judgeRuns: 0,
      providerCalls: 0,
      fakeTransportDispatches: fakeDispatches,
    },
    observedQuality: null,
    observedCostUsd: null,
    liveEffectiveConfigVerified: false,
    paidDispatchReady: false,
  };
}
