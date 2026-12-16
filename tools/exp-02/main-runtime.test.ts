import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, rm, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import {
  createMainRuntimePlan,
  mainRuntimePlanHash,
  makeMainRequest,
  runMainRuntime,
  type MainCharges,
  type MainRuntimePlan,
  type MainRuntimePolicy,
  type MainRuntimeTransport,
  type MainTransportResult,
} from './main-runtime.ts';

const effectiveConfig = {
  fixture: 'SYNTHETIC_TEST_ONLY',
  generation: 'FAKE',
  hf: 'FAKE',
  judge: 'FAKE',
};
const bounds: MainCharges = { openai: 500, hf: 100, judge: 200, other: 0 };
const result: MainTransportResult = {
  outcome: 'DOMAIN_VALID_SUCCESS',
  charges: bounds,
  body: { fixture: 'SYNTHETIC_TEST_ONLY' },
};
let plan: MainRuntimePlan;
let temporary: string;

before(async () => {
  temporary = await mkdtemp(join(tmpdir(), 'kotoba-main-runtime-test-'));
  plan = await createMainRuntimePlan(
    {
      runId: 'synthetic-test-only-main',
      seed: 'synthetic-test-only-main',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    effectiveConfig,
  );
});

after(async () => {
  if (temporary) await rm(temporary, { recursive: true, force: true });
});

function policy(
  reservations: Readonly<Record<string, MainCharges>> = Object.fromEntries(
    plan.slots.map((slot) => [slot.requestId, bounds]),
  ),
): MainRuntimePolicy {
  return {
    schemaVersion: 'exp-02-main-policy-v1',
    scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS',
    planSha256: mainRuntimePlanHash(plan),
    effectiveConfigSha256: plan.effectiveConfigSha256,
    freezeSha256: '0'.repeat(64),
    approvedBy: 'SYNTHETIC_TEST_ONLY_NOT_A_RESEARCHER_SIGNOFF',
    approvedAt: '2026-12-16T00:00:00.000Z',
    provenance: 'SYNTHETIC_TEST_ONLY',
    financialCeilingUsd: 20,
    maxDispatches: 2400,
    concurrency: 1,
    retries: 0,
    reservations,
  };
}

function transport(send: MainRuntimeTransport['dispatch']): MainRuntimeTransport {
  return { effectiveConfigSha256: plan.effectiveConfigSha256, dispatch: send };
}

void test('main plan regenerates actual accepted DS-02 with internal/HTTP-valid five-repetition requests', async () => {
  const second = await createMainRuntimePlan(plan.options, effectiveConfig);

  assert.deepEqual(plan, second);
  assert.equal(plan.parentCount, 1800);
  assert.equal(plan.slots.length, 2400);
  assert.equal(new Set(plan.slots.map((slot) => slot.requestId)).size, 2400);
  assert.equal(new Set(plan.slots.map((slot) => slot.caseId)).size, 120);
  assert.deepEqual([...new Set(plan.slots.map((slot) => slot.repetition))].sort(), [1, 2, 3, 4, 5]);
  assert.ok(Object.isFrozen(plan) && Object.isFrozen(plan.slots));

  for (const slot of plan.slots) {
    const made = makeMainRequest(plan, slot, new Date(plan.options.createdAt));

    assert.equal(made.request.request_id, slot.requestId);
    assert.equal(made.request.experiment?.repetition, slot.repetition);
    assert.equal(made.httpBody.requestId, slot.requestId);
  }
});

void test('2400 fake sends persist BEGIN before transport, preserve order, failures, serial execution and idempotent resume', async () => {
  const directory = join(temporary, 'full');
  const approved = policy();
  const seen: string[] = [];

  let active = 0;
  let maximumActive = 0;
  const fake = transport(async (slot, request, httpBody) => {
    active++;
    maximumActive = Math.max(maximumActive, active);
    const index = seen.length;
    const receipt: unknown = JSON.parse(
      await readFile(join(directory, 'receipts', `${1 + index * 2}.json`), 'utf8'),
    );

    assert.ok(receipt !== null && typeof receipt === 'object' && 'sha256' in receipt);
    assert.equal(slot.requestId, plan.slots[index]?.requestId);
    assert.equal(request.request_id, slot.requestId);
    assert.equal(httpBody.requestId, slot.requestId);

    seen.push(slot.requestId);
    active--;

    return index === 0 ? { ...result, outcome: 'FAILED' } : result;
  });

  const first = await runMainRuntime(directory, plan, approved, effectiveConfig, fake);
  const resumed = await runMainRuntime(directory, plan, approved, effectiveConfig, fake);
  const journal = (await readFile(join(directory, 'journal.jsonl'), 'utf8'))
    .trim()
    .split('\n')
    .map((line: string): unknown => JSON.parse(line));

  assert.equal(first.complete, true);
  assert.equal(first.dispatched, 2400);
  assert.equal(first.reservedMicroUsd, 2400 * 800);
  assert.equal(first.holdReason, null);
  assert.equal(seen.length, 2400);
  assert.equal(maximumActive, 1);
  assert.equal(resumed.dispatched, 0);
  assert.equal(resumed.completed, 2400);
  assert.equal(resumed.complete, true);
  assert.equal(journal.length, 4801);
  assert.match(JSON.stringify(journal[2]), /"outcome":"FAILED"/u);
});

void test('bounded pause/resume skips terminal failures and keeps their full reservations', async () => {
  const directory = join(temporary, 'pause');
  const approved = policy();
  const seen: string[] = [];
  const fake = transport((slot) => {
    seen.push(slot.requestId);

    return Promise.resolve({
      ...result,
      outcome: 'TIMEOUT',
      charges: { openai: 0, hf: 0, judge: 0, other: 0 },
    });
  });

  const first = await runMainRuntime(directory, plan, approved, effectiveConfig, fake, {
    maxNewDispatches: 1,
  });
  const next = await runMainRuntime(directory, plan, approved, effectiveConfig, fake, {
    maxNewDispatches: 1,
  });

  assert.equal(first.completed, 1);
  assert.equal(next.completed, 2);
  assert.equal(next.reservedMicroUsd, 1600);
  assert.deepEqual(
    seen,
    plan.slots.slice(0, 2).map((slot) => slot.requestId),
  );
});

void test('all-inclusive USD20 ceiling reserves judge/HF and never releases lower actual charges', async () => {
  const directory = join(temporary, 'ceiling');
  const expensive = { openai: 5_000_000, hf: 5_000_000, judge: 5_000_000, other: 5_000_000 };
  const approved = policy(
    Object.fromEntries(plan.slots.map((slot) => [slot.requestId, expensive])),
  );
 
  let calls = 0;
  const fake = transport(() => {
    calls++;

    return Promise.resolve({ ...result, charges: { openai: 0, hf: 0, judge: 0, other: 0 } });
  });

  const first = await runMainRuntime(directory, plan, approved, effectiveConfig, fake);
  const second = await runMainRuntime(directory, plan, approved, effectiveConfig, fake);

  assert.equal(calls, 1);
  assert.equal(first.reservedMicroUsd, 20_000_000);
  assert.equal(first.holdReason, 'FINANCIAL_CEILING');
  assert.equal(second.holdReason, 'FINANCIAL_CEILING');
  assert.equal(second.dispatched, 0);
});

void test('unknown reservation in any charge class holds before the first send', async () => {
  for (const name of ['openai', 'hf', 'judge', 'other'] as const) {
    const directory = join(temporary, `unknown-reservation-${name}`);
    const approved = policy(
      Object.fromEntries(plan.slots.map((slot) => [slot.requestId, { ...bounds, [name]: null }])),
    );
    let calls = 0;

    const report = await runMainRuntime(
      directory,
      plan,
      approved,
      effectiveConfig,
      transport(() => {
        calls++;
        return Promise.resolve(result);
      }),
    );

    assert.equal(calls, 0);
    assert.equal(report.dispatched, 0);
    assert.equal(report.holdReason, 'UNKNOWN_RESERVATION');
    assert.equal(report.reservedMicroUsd, 0);
  }
});

void test('unknown result costs, exceeded reservation and thrown transport persist global holds without retry', async () => {
  for (const scenario of ['unknown-cost', 'exceeded', 'throw'] as const) {
    const directory = join(temporary, scenario);
    const approved = policy();

    let calls = 0;
    const fake = transport(() => {
      calls++;

      if (scenario === 'throw') return Promise.reject(new Error('SYNTHETIC_TEST_ONLY'));

      return Promise.resolve({
        ...result,
        charges: { ...bounds, hf: scenario === 'unknown-cost' ? null : 101 },
      });
    });

    const first = await runMainRuntime(directory, plan, approved, effectiveConfig, fake);
    const second = await runMainRuntime(directory, plan, approved, effectiveConfig, fake);

    assert.equal(calls, 1);
    assert.equal(first.dispatched, 1);
    assert.equal(second.dispatched, 0);
    assert.equal(
      first.holdReason,
      scenario === 'unknown-cost'
        ? 'UNKNOWN_ACTUAL_CHARGES'
        : scenario === 'exceeded'
          ? 'ACTUAL_CHARGE_EXCEEDS_RESERVATION'
          : 'UNKNOWN_REMOTE_OUTCOME',
    );
    assert.equal(second.holdReason, first.holdReason);
    assert.equal(first.reservedMicroUsd, 800);
  }
});

void test('uncertain in-flight BEGIN on resume blocks all sends with no redelivery', async () => {
  const directory = join(temporary, 'uncertain');
  const approved = policy();

  await runMainRuntime(
    directory,
    plan,
    approved,
    effectiveConfig,
    transport(() => Promise.resolve(result)),
    { maxNewDispatches: 1 },
  );

  // Crash fixture: retain the durable BEGIN, remove the terminal that would not have been written.
  const lines = (await readFile(join(directory, 'journal.jsonl'), 'utf8')).trim().split('\n');
  await writeFile(join(directory, 'journal.jsonl'), lines.slice(0, 2).join('\n') + '\n');
  await unlink(join(directory, 'receipts', '2.json'));
  let calls = 0;

  const report = await runMainRuntime(
    directory,
    plan,
    approved,
    effectiveConfig,
    transport(() => {
      calls++;
      return Promise.resolve(result);
    }),
  );

  assert.equal(calls, 0);
  assert.equal(report.holdReason, 'UNCERTAIN_IN_FLIGHT');
  assert.equal(report.dispatched, 0);
  assert.equal(report.completed, 0);
  assert.equal(report.reservedMicroUsd, 800);
});

void test('plan/config/scope/policy mismatches fail before transport and policy cannot change across resumes', async () => {
  const directory = join(temporary, 'bindings');
  const approved = policy();

  let calls = 0;
  const fake = transport(() => {
    calls++;
    return Promise.resolve(result);
  });

  await assert.rejects(
    runMainRuntime(directory, plan, approved, { ...effectiveConfig, changed: true }, fake),
  );
  await assert.rejects(
    runMainRuntime(
      directory,
      plan,
      { ...approved, financialCeilingUsd: 21 } as unknown as MainRuntimePolicy,
      effectiveConfig,
      fake,
    ),
  );
  await assert.rejects(
    runMainRuntime(
      directory,
      plan,
      { ...approved, scope: 'PILOT' } as unknown as MainRuntimePolicy,
      effectiveConfig,
      fake,
    ),
  );
  await assert.rejects(
    runMainRuntime(directory, plan, approved, effectiveConfig, {
      ...fake,
      effectiveConfigSha256: 'f'.repeat(64),
    }),
  );

  const changed = structuredClone(plan);
  const firstSlot = changed.slots[0];

  assert.ok(firstSlot);

  const tampered = {
    ...changed,
    slots: [{ ...firstSlot, caseId: 'tampered' }, ...changed.slots.slice(1)],
  };

  await assert.rejects(
    runMainRuntime(
      directory,
      tampered,
      { ...approved, planSha256: mainRuntimePlanHash(tampered) },
      effectiveConfig,
      fake,
    ),
  );

  await runMainRuntime(directory, plan, approved, effectiveConfig, fake, { maxNewDispatches: 0 });

  await assert.rejects(
    runMainRuntime(directory, plan, { ...approved, approvedBy: 'CHANGED' }, effectiveConfig, fake),
  );
  assert.equal(calls, 0);
});

void test('journal tamper, partial write, receipt tamper and truncation fail closed', async () => {
  for (const scenario of ['journal', 'partial', 'receipt', 'truncation'] as const) {
    const directory = join(temporary, `tamper-${scenario}`);
    const approved = policy();

    await runMainRuntime(
      directory,
      plan,
      approved,
      effectiveConfig,
      transport(() => Promise.resolve(result)),
      { maxNewDispatches: 1 },
    );

    const body = await readFile(join(directory, 'journal.jsonl'), 'utf8');

    if (scenario === 'journal')
      await writeFile(
        join(directory, 'journal.jsonl'),
        body.replace('DOMAIN_VALID_SUCCESS', 'FAILED'),
      );
    if (scenario === 'partial') await writeFile(join(directory, 'journal.jsonl'), body + '{');
    if (scenario === 'receipt')
      await writeFile(
        join(directory, 'receipts', '2.json'),
        JSON.stringify({ sha256: 'a'.repeat(64) }),
      );
    if (scenario === 'truncation')
      await writeFile(
        join(directory, 'journal.jsonl'),
        body.trim().split('\n').slice(0, 2).join('\n') + '\n',
      );
    let calls = 0;

    await assert.rejects(
      runMainRuntime(
        directory,
        plan,
        approved,
        effectiveConfig,
        transport(() => {
          calls++;
          return Promise.resolve(result);
        }),
      ),
    );
    assert.equal(calls, 0);
  }
});

void test('directory lock prevents overlapping consumers', async () => {
  const directory = join(temporary, 'lock');
  const approved = policy();
  let release: (() => void) | undefined;
  let entered: (() => void) | undefined;
  const ready = new Promise<void>((resolve) => {
    entered = resolve;
  });
  const paused = new Promise<void>((resolve) => {
    release = resolve;
  });
  const first = runMainRuntime(
    directory,
    plan,
    approved,
    effectiveConfig,
    transport(async () => {
      entered?.();
      await paused;
      return result;
    }),
    { maxNewDispatches: 1 },
  );

  await ready;

  await assert.rejects(
    runMainRuntime(
      directory,
      plan,
      approved,
      effectiveConfig,
      transport(() => Promise.resolve(result)),
    ),
    /EEXIST/u,
  );

  release?.();

  const completed = await first;

  assert.equal(completed.dispatched, 1);
});

void test('caller policy mutation cannot alter the admitted snapshot and config drift prevents another send', async () => {
  const directory = join(temporary, 'immutable-policy');
  const original = policy();
  const mutable = { ...original, reservations: { ...original.reservations } };
  const secondId = plan.slots[1]?.requestId;
  let calls = 0;

  assert.ok(secondId);

  const report = await runMainRuntime(
    directory,
    plan,
    mutable,
    effectiveConfig,
    transport(() => {
      calls++;
      mutable.reservations[secondId] = { ...bounds, hf: null };

      return Promise.resolve(result);
    }),
    { maxNewDispatches: 2 },
  );

  assert.equal(calls, 2);
  assert.equal(report.completed, 2);
  assert.equal(report.reservedMicroUsd, 1600);

  const changedConfigTransport = {
    effectiveConfigSha256: plan.effectiveConfigSha256,
    dispatch: () => {
      changedConfigTransport.effectiveConfigSha256 = 'f'.repeat(64);

      return Promise.resolve(result);
    },
  };

  await assert.rejects(
    runMainRuntime(
      join(temporary, 'config-drift'),
      plan,
      original,
      effectiveConfig,
      changedConfigTransport,
    ),
    /Transport config changed/u,
  );
});

void test('OBSERVED_OUTPUTS rejects arbitrary freeze hash, missing financial evidence and unknown manifest before run-directory admission', async () => {
  const approved = { ...policy(), provenance: 'OBSERVED_OUTPUTS' as const };
  let calls = 0;
  const fake = transport(() => {
    calls++;

    return Promise.resolve(result);
  });
  const missingFreezeDirectory = join(temporary, 'observed-no-freeze-directory');

  await assert.rejects(
    runMainRuntime(missingFreezeDirectory, plan, approved, effectiveConfig, fake),
    /freezeDirectory/u,
  );
  await assert.rejects(access(missingFreezeDirectory));

  const missingEvidenceDirectory = join(temporary, 'observed-no-evidence');

  await assert.rejects(
    runMainRuntime(
      missingEvidenceDirectory,
      plan,
      { ...approved, freezeDirectory: join(temporary, 'unknown-freeze') },
      effectiveConfig,
      fake,
    ),
    /conservative financial evidence/u,
  );
  await assert.rejects(access(missingEvidenceDirectory));

  const evidencePath = join(temporary, 'synthetic-observed-admission-evidence.json');
  const evidenceBytes = JSON.stringify({
    schemaVersion: 'exp-03-conservative-financial-caps-v1',
    runId: plan.options.runId,
    currency: 'USD',
    status: 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS',
    reservations: approved.reservations,
    unknownAmountsRepresentedAsNull: true,
    evidenceBasis: 'SYNTHETIC_TEST_ONLY_NOT_ACTUAL_FINANCIAL_EVIDENCE',
  });
  await writeFile(evidencePath, evidenceBytes);
  const withEvidence: MainRuntimePolicy = {
    ...approved,
    freezeDirectory: join(temporary, 'unknown-freeze'),
    financialEvidencePath: evidencePath,
    financialEvidenceSha256: createHash('sha256').update(evidenceBytes).digest('hex'),
  };
  const missingManifestDirectory = join(temporary, 'observed-no-manifest');

  await assert.rejects(
    runMainRuntime(missingManifestDirectory, plan, withEvidence, effectiveConfig, fake),
    /ENOENT/u,
  );
  await assert.rejects(access(missingManifestDirectory));

  const wrongEvidenceHashDirectory = join(temporary, 'observed-evidence-wrong-hash');

  await assert.rejects(
    runMainRuntime(
      wrongEvidenceHashDirectory,
      plan,
      { ...withEvidence, financialEvidenceSha256: 'f'.repeat(64) },
      effectiveConfig,
      fake,
    ),
    /Financial evidence file hash mismatch/u,
  );
  await assert.rejects(access(wrongEvidenceHashDirectory));

  const fakeFreeze = join(temporary, 'fake-freeze');
  await mkdir(fakeFreeze);
  await writeFile(join(fakeFreeze, 'manifest.json'), '{}\n');
  const wrongFreezeHashDirectory = join(temporary, 'observed-freeze-wrong-hash');

  await assert.rejects(
    runMainRuntime(
      wrongFreezeHashDirectory,
      plan,
      { ...withEvidence, freezeDirectory: fakeFreeze },
      effectiveConfig,
      fake,
    ),
    /Frozen manifest file hash mismatch/u,
  );
  await assert.rejects(access(wrongFreezeHashDirectory));
  assert.equal(calls, 0);
});
