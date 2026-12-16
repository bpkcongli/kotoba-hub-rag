import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { batchSpendingKind, verifyBudgetAmendment } from './batch-budget.ts';
import { digest, jsonHash } from './provenance.ts';
import type { MainCharges, MainRuntimePlan } from './runtime.ts';

function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

export async function materializeBatchFinancialEvidence(raw: unknown, plan: MainRuntimePlan) {
  const input = object(raw);

  assert.equal(input.schemaVersion, 'exp-03-batch-financial-input-v2');
  assert.equal(input.status, 'OPERATOR_ATTESTED_OPENAI_BOUNDS_WITH_BATCH_APPROVALS');
  assert.equal(input.runId, plan.options.runId);
  assert.equal(input.planSha256, jsonHash(plan));
  assert.equal(input.currency, 'USD');
  assert.equal(input.units, 'INTEGER_MICRO_USD_PER_OPERATION');
  assert.equal(input.spendingControl, batchSpendingKind);
  assert.ok(typeof input.approvedBy === 'string' && input.approvedBy.trim());
  assert.ok(typeof input.approvedAt === 'string' && Number.isFinite(Date.parse(input.approvedAt)));

  const decision = await verifyBudgetAmendment(input.amendment);

  assert.equal(decision.runId, plan.options.runId);
  assert.equal(decision.planSha256, jsonHash(plan));

  const groups = object(input.groups);
  const required = [...new Set(plan.slots.map((slot) => `${slot.mode}:${slot.operation}`))].sort();

  assert.deepEqual(Object.keys(groups).sort(), required);

  const byGroup: Record<string, MainCharges> = {};

  for (const key of required) {
    const group = object(groups[key]);
    const proof = object(group.evidence);

    assert.ok(
      typeof group.openai === 'number' && Number.isSafeInteger(group.openai) && group.openai > 0,
    );
    assert.ok(typeof proof.path === 'string' && proof.path.trim());
    assert.ok(typeof proof.basis === 'string' && proof.basis.trim());

    const bytes = await readFile(proof.path);

    assert.equal(digest(bytes), proof.sha256, 'OpenAI bound proof hash mismatch');

    const basis = object(JSON.parse(bytes.toString('utf8')));

    assert.equal(basis.schemaVersion, 'exp-03-openai-conservative-reservation-basis-v1');
    assert.equal(
      object(object(basis.groups)[key]).perOperationOpenAiCapMicroUsd,
      group.openai,
      'OpenAI bound differs from offline derivation',
    );

    byGroup[key] = { openai: group.openai, hf: null, judge: null, other: null };
  }

  return {
    schemaVersion: 'exp-03-batch-financial-caps-v2',
    runId: plan.options.runId,
    currency: 'USD',
    status: 'OPERATOR_ATTESTED_OPENAI_BOUNDS_WITH_BATCH_APPROVALS',
    unknownAmountsRepresentedAsNull: true,
    spendingControl: batchSpendingKind,
    evidenceBasis: `Hash-bound operator input ${jsonHash(input)}; OpenAI only, separate batch approvals required`,
    input,
    reservations: Object.fromEntries(
      plan.slots.map((slot) => {
        const bound = byGroup[`${slot.mode}:${slot.operation}`];

        assert.ok(bound);

        return [slot.requestId, bound];
      }),
    ),
  };
}
