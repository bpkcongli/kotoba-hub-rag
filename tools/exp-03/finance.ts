import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { finalPaths } from '../exp-02/finalize.ts';
import { batchSpendingKind } from './batch-budget.ts';
import { materializeBatchFinancialEvidence } from './batch-finance.ts';
import { digest, jsonHash } from './provenance.ts';
import {
  mainChargeClasses,
  mainRuntimePlanHash,
  type MainRuntimePlan,
  type MainRuntimePolicy,
  type MainCharges,
} from './runtime.ts';

function object(value: unknown): Record<string, unknown> {
  assert.ok(value && typeof value === 'object' && !Array.isArray(value), 'Object required');

  return value as Record<string, unknown>;
}

async function verifyChargeGroup(raw: unknown, label: string): Promise<MainCharges> {
  const group = object(raw);
  const charges = object(group.charges);
  const evidence = object(group.evidence);

  assert.deepEqual(Object.keys(charges).sort(), [...mainChargeClasses].sort());

  for (const name of mainChargeClasses) {
    const amount = charges[name];

    assert.ok(
      typeof amount === 'number' && Number.isSafeInteger(amount) && amount >= 0,
      `Missing conservative cap: ${label}/${name}`,
    );

    const proof = object(evidence[name]);

    assert.ok(typeof proof.path === 'string' && proof.path.trim());
    assert.ok(typeof proof.basis === 'string' && proof.basis.trim());
    assert.equal(
      digest(await readFile(proof.path)),
      proof.sha256,
      `Financial proof hash mismatch: ${label}/${name}`,
    );
  }

  return {
    openai: Number(charges.openai),
    hf: Number(charges.hf),
    judge: Number(charges.judge),
    other: Number(charges.other),
  };
}

export function financialTemplate(plan: MainRuntimePlan) {
  return {
    schemaVersion: 'exp-03-financial-input-v1',
    status: 'DRAFT_NOT_A_FINANCIAL_ATTESTATION',
    runId: plan.options.runId,
    planSha256: mainRuntimePlanHash(plan),
    approvedBy: null,
    approvedAt: null,
    currency: 'USD',
    units: 'INTEGER_MICRO_USD_CONSERVATIVE_UPPER_BOUND_PER_OPERATION_INCLUDING_FUTURE_JUDGE',
    groups: Object.fromEntries(
      [...new Set(plan.slots.map((slot) => `${slot.mode}:${slot.operation}`))].map((key) => [
        key,
        {
          charges: { openai: null, hf: null, judge: null, other: null },
          evidence: Object.fromEntries(
            mainChargeClasses.map((name) => [name, { path: null, sha256: null, basis: null }]),
          ),
        },
      ]),
    ),
  };
}

interface FinancialEvidence {
  readonly schemaVersion: string;
  readonly runId: string;
  readonly currency: string;
  readonly status: string;
  readonly unknownAmountsRepresentedAsNull: boolean;
  readonly evidenceBasis: string;
  readonly input: Record<string, unknown>;
  readonly reservations: Record<string, MainCharges>;
  readonly cohortReservations?: MainCharges;
  readonly spendingControl?: typeof batchSpendingKind;
}

export async function materializeFinancialEvidence(
  raw: unknown,
  plan: MainRuntimePlan,
): Promise<FinancialEvidence> {
  const input = object(raw);

  if (input.schemaVersion === 'exp-03-batch-financial-input-v2')
    return materializeBatchFinancialEvidence(raw, plan);

  assert.equal(input.schemaVersion, 'exp-03-financial-input-v1');
  assert.equal(input.status, 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS');
  assert.equal(input.runId, plan.options.runId);
  assert.equal(input.planSha256, mainRuntimePlanHash(plan));
  assert.equal(input.currency, 'USD');
  assert.equal(
    input.units,
    'INTEGER_MICRO_USD_CONSERVATIVE_UPPER_BOUND_PER_OPERATION_INCLUDING_FUTURE_JUDGE',
    'Financial amounts must use integer micro-USD per operation',
  );
  assert.ok(typeof input.approvedBy === 'string' && input.approvedBy.trim());
  assert.ok(typeof input.approvedAt === 'string' && Number.isFinite(Date.parse(input.approvedAt)));

  const groups = object(input.groups);
  const required = [...new Set(plan.slots.map((slot) => `${slot.mode}:${slot.operation}`))].sort();

  assert.deepEqual(
    Object.keys(groups).sort(),
    required,
    'Financial groups differ from frozen schedule',
  );

  const chargesByGroup: Record<string, MainCharges> = {};

  for (const key of required) chargesByGroup[key] = await verifyChargeGroup(groups[key], key);

  const cohortReservations =
    input.cohort === undefined ? undefined : await verifyChargeGroup(input.cohort, 'COHORT');

  if (cohortReservations) {
    assert.ok(
      Object.values(cohortReservations).reduce<number>((sum, value) => sum + (value ?? 0), 0) <=
        20_000_000,
      'Cohort reserve exceeds ceiling',
    );

    for (const charges of Object.values(chargesByGroup))
      for (const name of mainChargeClasses)
        if ((cohortReservations[name] ?? 0) > 0)
          assert.equal(charges[name], 0, 'Shared and per-operation caps double-count a class');
  }

  const reservations = Object.fromEntries(
    plan.slots.map((slot) => {
      const bounds = chargesByGroup[`${slot.mode}:${slot.operation}`];

      assert.ok(bounds);

      return [slot.requestId, bounds];
    }),
  );

  return {
    schemaVersion: 'exp-03-conservative-financial-caps-v1',
    runId: plan.options.runId,
    currency: 'USD',
    status: 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS',
    unknownAmountsRepresentedAsNull: true,
    evidenceBasis: `Hash-bound operator input ${jsonHash(input)}; amounts include all cohort charges`,
    input,
    reservations,
    ...(cohortReservations ? { cohortReservations } : {}),
  };
}

export async function createObservedPolicy(
  directory: string,
  plan: MainRuntimePlan,
): Promise<MainRuntimePolicy> {
  const financialEvidencePath = resolve(directory, 'financial-caps.json');
  const bytes = await readFile(financialEvidencePath);
  const evidence = object(JSON.parse(bytes.toString('utf8')));
  const rebuilt = await materializeFinancialEvidence(evidence.input, plan);

  assert.deepEqual(evidence, rebuilt, 'Financial evidence differs from supplied proof');

  const input = object(evidence.input);

  return {
    schemaVersion:
      rebuilt.spendingControl === batchSpendingKind
        ? 'exp-03-main-policy-v2'
        : 'exp-02-main-policy-v1',
    scope: 'MAIN_120_CASES_3_MODES_5_REPETITIONS',
    planSha256: mainRuntimePlanHash(plan),
    effectiveConfigSha256: plan.effectiveConfigSha256,
    freezeSha256: digest(await readFile(resolve(finalPaths.frozen, 'manifest.json'))),
    freezeDirectory: finalPaths.frozen,
    financialEvidencePath,
    financialEvidenceSha256: digest(bytes),
    approvedBy: String(input.approvedBy),
    approvedAt: String(input.approvedAt),
    provenance: 'OBSERVED_OUTPUTS',
    financialCeilingUsd: rebuilt.spendingControl === batchSpendingKind ? null : 20,
    maxDispatches: 2400,
    concurrency: 1,
    retries: 0,
    reservations: rebuilt.reservations,
    ...(rebuilt.spendingControl === batchSpendingKind
      ? {
          spendingControl: {
            kind: batchSpendingKind,
            approvalDirectory: resolve(directory, 'budget-approvals'),
          },
        }
      : {}),
    ...(rebuilt.cohortReservations ? { cohortReservations: rebuilt.cohortReservations } : {}),
  };
}
