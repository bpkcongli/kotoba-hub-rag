import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { admitBatchBudget, batchSpendingKind } from './batch-budget.ts';
import { createObservedPolicy, materializeFinancialEvidence } from './finance.ts';
import { mainOptions } from './preparation.ts';
import { digest, jsonHash } from './provenance.ts';
import {
  createMainRuntimePlan,
  readMainProgress,
  runMainRuntime,
  type MainRuntimePlan,
  type MainRuntimePolicy,
  type MainRuntimeTransport,
} from './runtime.ts';

const config = { provenance: 'SYNTHETIC_TEST_ONLY' };
const options = {
  ...mainOptions,
  runId: 'synthetic-batch-spending',
  seed: 'synthetic-batch-spending',
};
const plan = await createMainRuntimePlan(options, config);

async function grant(
  directory: string,
  targetPlan: MainRuntimePlan,
  batch = 1,
  cohortLimit: number | null = null,
) {
  const sourcePath = join(directory, `synthetic-decision-${batch}.json`);
  const source = {
    schemaVersion: 'exp-03-budget-amendment-v1',
    authority: 'PROJECT_RESEARCHER_USER',
    status: 'APPROVED_PRE_MAIN_NO_INFERENCE',
    provenance: 'SYNTHETIC_TEST_ONLY',
    runId: targetPlan.options.runId,
    planSha256: jsonHash(targetPlan),
    recordedAt: targetPlan.options.createdAt,
    spendingControl: batchSpendingKind,
    withdrawFrozenUsd20AllInclusiveCeiling: true,
    judgeIncludedProOnly: true,
    purchasedJudgeCreditsAllowed: false,
    batchOpenaiLimitsMicroUsd: { [batch]: 5_000_000 },
    cohortOpenaiLimitMicroUsd: cohortLimit,
  };

  await writeFile(sourcePath, JSON.stringify(source));

  const approval = {
    schemaVersion: 'exp-03-batch-budget-approval-v1',
    status: 'OPERATOR_APPROVED_BATCH_OPENAI_LIMIT',
    runId: targetPlan.options.runId,
    planSha256: jsonHash(targetPlan),
    batch,
    currency: 'USD',
    units: 'INTEGER_MICRO_USD',
    spendingControl: batchSpendingKind,
    openaiLimitMicroUsd: 5_000_000,
    cohortOpenaiLimitMicroUsd: cohortLimit,
    approvedBy: 'SYNTHETIC_TEST_ONLY',
    approvedAt: targetPlan.options.createdAt,
    source: { path: sourcePath, sha256: digest(JSON.stringify(source)) },
  };
  const input = join(directory, `synthetic-approval-${batch}.json`);

  await writeFile(input, JSON.stringify(approval));
  await admitBatchBudget(input, join(directory, 'budget-approvals'), targetPlan);

  return { sourcePath, input, approval };
}

function policy(directory: string, bound = 100_000): MainRuntimePolicy {
  return {
    schemaVersion: 'exp-03-main-policy-v2',
    scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS',
    planSha256: jsonHash(plan),
    effectiveConfigSha256: plan.effectiveConfigSha256,
    freezeSha256: '0'.repeat(64),
    approvedBy: 'SYNTHETIC_TEST_ONLY',
    approvedAt: plan.options.createdAt,
    provenance: 'SYNTHETIC_TEST_ONLY',
    financialCeilingUsd: null,
    spendingControl: {
      kind: batchSpendingKind,
      approvalDirectory: join(directory, 'budget-approvals'),
    },
    maxDispatches: 2400,
    concurrency: 1,
    retries: 0,
    reservations: Object.fromEntries(
      plan.slots.map((slot) => [
        slot.requestId,
        { openai: bound, hf: null, judge: null, other: null },
      ]),
    ),
  };
}

function transport(targetPlan = plan, actual: number | null = 1_000) {
  let calls = 0;
  const fake: MainRuntimeTransport = {
    effectiveConfigSha256: targetPlan.effectiveConfigSha256,
    dispatch: () => {
      calls++;

      return Promise.resolve({
        outcome: 'DOMAIN_VALID_SUCCESS',
        charges: { openai: actual, hf: null, judge: null, other: null },
        body: { provenance: 'SYNTHETIC_TEST_ONLY' },
      });
    },
  };

  return { fake, calls: () => calls };
}

void test('admission cannot enlarge USD5, reuse batch 1 permission for batch 2, or overwrite an admitted grant', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-grant-admission-'));

  try {
    const granted = await grant(directory, plan);
    const destination = join(directory, 'budget-approvals');

    await assert.rejects(admitBatchBudget(granted.input, destination, plan), /EEXIST/u);

    await writeFile(
      granted.input,
      JSON.stringify({ ...granted.approval, openaiLimitMicroUsd: 6_000_000 }),
    );

    await assert.rejects(
      admitBatchBudget(granted.input, destination, plan),
      /differs from user decision/u,
    );

    await writeFile(granted.input, JSON.stringify({ ...granted.approval, batch: 2 }));

    await assert.rejects(
      admitBatchBudget(granted.input, destination, plan),
      /differs from user decision/u,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

void test('USD5 batch reconciles each terminal, sends exactly 100, replays zero and denies unapproved batch 2', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-spending-'));

  try {
    await grant(directory, plan);

    const approved = policy(directory);
    const provider = transport();
    const consumer = join(directory, 'consumer');
    const result = await runMainRuntime(consumer, plan, approved, config, provider.fake, {
      batch: 1,
    });
    const replay = await runMainRuntime(consumer, plan, approved, config, provider.fake, {
      batch: 1,
    });

    assert.equal(result.dispatched, 100);
    assert.equal(result.batchComplete, true);
    assert.equal(result.knownBatchOpenaiMicroUsd, 100_000);
    assert.equal(result.reservedMicroUsd, 0);
    assert.equal(result.financialCeilingUsd, null);
    assert.equal(result.batchOpenaiLimitMicroUsd, 5_000_000);
    assert.equal(replay.dispatched, 0);
    assert.equal(replay.knownBatchOpenaiMicroUsd, 100_000);

    await assert.rejects(
      runMainRuntime(consumer, plan, approved, config, provider.fake, { batch: 2 }),
      /ENOENT/u,
    );
    assert.equal(provider.calls(), 100);

    const firstBegin = JSON.parse(
      (await readFile(join(consumer, 'journal.jsonl'), 'utf8')).split('\n')[1] ?? '{}',
    ) as { entry: { budgetApprovalSha256: string } };

    assert.match(firstBegin.entry.budgetApprovalSha256, /^[a-f0-9]{64}$/u);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

void test('spent plus next conservative bound holds below USD5 even before 100 operations; replay cannot bypass it', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-batch-limit-'));

  try {
    await grant(directory, plan);

    const approved = policy(directory, 1_000_000);
    const provider = transport(plan, 900_000);
    const result = await runMainRuntime(
      join(directory, 'consumer'),
      plan,
      approved,
      config,
      provider.fake,
      { batch: 1 },
    );
    const replay = await runMainRuntime(
      join(directory, 'consumer'),
      plan,
      approved,
      config,
      provider.fake,
      { batch: 1 },
    );

    assert.equal(result.dispatched, 5);
    assert.equal(result.knownBatchOpenaiMicroUsd, 4_500_000);
    assert.equal(result.batchComplete, false);
    assert.equal(result.holdReason, 'BATCH_OPENAI_CEILING');
    assert.equal(replay.dispatched, 0);
    assert.equal(replay.holdReason, 'BATCH_OPENAI_CEILING');
    assert.equal(provider.calls(), 5);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

void test('unknown OpenAI usage and over-bound charges persist holds despite unknown HF being allowed separately', async () => {
  for (const actual of [null, 101_000]) {
    const directory = await mkdtemp(join(tmpdir(), 'exp03-charge-hold-'));

    try {
      await grant(directory, plan);

      const approved = policy(directory);
      const provider = transport(plan, actual);
      const result = await runMainRuntime(
        join(directory, 'consumer'),
        plan,
        approved,
        config,
        provider.fake,
        { batch: 1 },
      );
      const replay = await runMainRuntime(
        join(directory, 'consumer'),
        plan,
        approved,
        config,
        provider.fake,
        { batch: 1 },
      );

      assert.equal(result.dispatched, 1);
      assert.equal(
        result.holdReason,
        actual === null ? 'UNKNOWN_OPENAI_CHARGE' : 'ACTUAL_OPENAI_CHARGE_EXCEEDS_RESERVATION',
      );
      assert.equal(replay.dispatched, 0);
      assert.equal(provider.calls(), 1);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  }
});

void test('approval changes and crash after durable BEGIN block resume without redelivery', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-approval-crash-'));

  try {
    const grantInput = await grant(directory, plan);
    const approved = policy(directory);
    const provider = transport(plan, null);
    const consumer = join(directory, 'consumer');

    await runMainRuntime(consumer, plan, approved, config, provider.fake, { batch: 1 });

    const journal = await readFile(join(consumer, 'journal.jsonl'), 'utf8');

    await writeFile(
      join(consumer, 'journal.jsonl'),
      journal.split('\n').slice(0, 2).join('\n') + '\n',
    );
    await unlink(join(consumer, 'receipts/2.json'));

    const replay = await runMainRuntime(consumer, plan, approved, config, provider.fake, {
      batch: 1,
    });

    assert.equal(replay.holdReason, 'UNCERTAIN_IN_FLIGHT');
    assert.equal(replay.dispatched, 0);
    assert.equal((await readMainProgress(consumer)).uncertainInFlight, true);

    const approvalPath = join(directory, 'budget-approvals/1.json');

    await writeFile(
      approvalPath,
      JSON.stringify({ ...grantInput.approval, approvedBy: 'CHANGED_SYNTHETIC_OPERATOR' }),
    );

    await assert.rejects(
      runMainRuntime(consumer, plan, approved, config, provider.fake, { batch: 1 }),
      /approval changed/u,
    );
    assert.equal(provider.calls(), 1);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

void test('a separately approved later batch can add a cohort OpenAI cap that includes earlier spend', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-later-cohort-cap-'));

  try {
    await grant(directory, plan);

    const approved = policy(directory);
    const provider = transport();
    const consumer = join(directory, 'consumer');

    await runMainRuntime(consumer, plan, approved, config, provider.fake, { batch: 1 });
    await grant(directory, plan, 2, 200_000);

    const result = await runMainRuntime(consumer, plan, approved, config, provider.fake, {
      batch: 2,
    });

    assert.equal(result.dispatched, 1);
    assert.equal(result.knownBatchOpenaiMicroUsd, 1_000);
    assert.equal(result.knownCohortOpenaiMicroUsd, 101_000);
    assert.equal(result.holdReason, 'COHORT_OPENAI_CEILING');
    assert.equal(provider.calls(), 101);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

void test('observed v2 financial admission binds freeze, amendment and bounds; changed proof blocks resume', async () => {
  const raw: unknown = JSON.parse(
    await readFile('research/experiments/exp-02-v1/main-config-approved-20261216.json', 'utf8'),
  );

  assert.ok(raw && typeof raw === 'object' && 'runtimeConfiguration' in raw);

  const effective = raw.runtimeConfiguration;
  const observedPlan = await createMainRuntimePlan(mainOptions, effective);
  const directory = await mkdtemp(join(tmpdir(), 'exp03-observed-batch-finance-'));

  try {
    const granted = await grant(directory, observedPlan);
    const keys = [...new Set(observedPlan.slots.map((slot) => `${slot.mode}:${slot.operation}`))];
    const basis = {
      schemaVersion: 'exp-03-openai-conservative-reservation-basis-v1',
      provenance: 'SYNTHETIC_TEST_ONLY',
      groups: Object.fromEntries(
        keys.map((key) => [key, { perOperationOpenAiCapMicroUsd: 100_000 }]),
      ),
    };
    const basisPath = join(directory, 'synthetic-bound.json');

    await writeFile(basisPath, JSON.stringify(basis));

    const input = {
      schemaVersion: 'exp-03-batch-financial-input-v2',
      status: 'OPERATOR_ATTESTED_OPENAI_BOUNDS_WITH_BATCH_APPROVALS',
      runId: observedPlan.options.runId,
      planSha256: jsonHash(observedPlan),
      currency: 'USD',
      units: 'INTEGER_MICRO_USD_PER_OPERATION',
      spendingControl: batchSpendingKind,
      approvedBy: 'SYNTHETIC_TEST_ONLY',
      approvedAt: observedPlan.options.createdAt,
      amendment: granted.approval.source,
      groups: Object.fromEntries(
        keys.map((key) => [
          key,
          {
            openai: 100_000,
            evidence: {
              path: basisPath,
              sha256: digest(JSON.stringify(basis)),
              basis: 'SYNTHETIC_TEST_ONLY',
            },
          },
        ]),
      ),
    };

    await writeFile(
      join(directory, 'financial-caps.json'),
      JSON.stringify(await materializeFinancialEvidence(input, observedPlan)),
    );

    const observed = await createObservedPolicy(directory, observedPlan);
    const provider = transport(observedPlan);
    const result = await runMainRuntime(
      join(directory, 'consumer'),
      observedPlan,
      observed,
      effective,
      provider.fake,
      { batch: 1 },
    );

    assert.equal(result.dispatched, 100);
    assert.equal(result.reservedMicroUsd, 0);
    assert.equal(observed.financialCeilingUsd, null);
    assert.equal(observed.reservations[observedPlan.slots[0]?.requestId ?? '']?.hf, null);

    await writeFile(basisPath, JSON.stringify({ ...basis, tampered: true }));

    await assert.rejects(
      runMainRuntime(
        join(directory, 'consumer'),
        observedPlan,
        observed,
        effective,
        provider.fake,
        { batch: 1 },
      ),
      /proof hash mismatch/u,
    );
    assert.equal(provider.calls(), 100);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
