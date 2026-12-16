import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { ensureDirectory, publishJson } from '@/shared/files';
import { digest, jsonHash } from './provenance.ts';
import type { MainRuntimePlan } from './runtime.ts';

export const batchSpendingKind = 'OPENAI_PER_BATCH_RECONCILED_V1' as const;

function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

function amount(raw: unknown): number {
  assert.ok(typeof raw === 'number' && Number.isSafeInteger(raw) && raw > 0);

  return raw;
}

export async function verifyBudgetAmendment(raw: unknown) {
  const proof = object(raw);

  assert.ok(typeof proof.path === 'string' && proof.path.trim());

  const bytes = await readFile(proof.path);

  assert.equal(digest(bytes), proof.sha256, 'Budget amendment proof hash mismatch');

  const decision = object(JSON.parse(bytes.toString('utf8')));

  assert.equal(decision.schemaVersion, 'exp-03-budget-amendment-v1');
  assert.equal(decision.authority, 'PROJECT_RESEARCHER_USER');
  assert.equal(decision.status, 'APPROVED_PRE_MAIN_NO_INFERENCE');
  assert.equal(decision.spendingControl, batchSpendingKind);
  assert.equal(decision.withdrawFrozenUsd20AllInclusiveCeiling, true);
  assert.equal(decision.judgeIncludedProOnly, true);
  assert.equal(decision.purchasedJudgeCreditsAllowed, false);
  assert.ok(
    typeof decision.recordedAt === 'string' && Number.isFinite(Date.parse(decision.recordedAt)),
  );

  return decision;
}

export async function loadBatchBudget(directory: string, plan: MainRuntimePlan, batch: number) {
  assert.ok(Number.isSafeInteger(batch) && batch >= 1 && batch <= 24);

  const path = resolve(directory, `${batch}.json`);
  const bytes = await readFile(path);

  return verifyBatchBudgetBytes(bytes, path, plan, batch);
}

async function verifyBatchBudgetBytes(
  bytes: Buffer,
  path: string,
  plan: MainRuntimePlan,
  batch: number,
) {
  const input = object(JSON.parse(bytes.toString('utf8')));

  assert.equal(input.schemaVersion, 'exp-03-batch-budget-approval-v1');
  assert.equal(input.status, 'OPERATOR_APPROVED_BATCH_OPENAI_LIMIT');
  assert.equal(input.runId, plan.options.runId);
  assert.equal(input.planSha256, jsonHash(plan));
  assert.equal(input.batch, batch, 'Budget approval batch mismatch');
  assert.equal(input.currency, 'USD');
  assert.equal(input.units, 'INTEGER_MICRO_USD');
  assert.equal(input.spendingControl, batchSpendingKind);
  assert.ok(typeof input.approvedBy === 'string' && input.approvedBy.trim());
  assert.ok(typeof input.approvedAt === 'string' && Number.isFinite(Date.parse(input.approvedAt)));

  const limitMicroUsd = amount(input.openaiLimitMicroUsd);
  const cohortLimitMicroUsd =
    input.cohortOpenaiLimitMicroUsd === null ? null : amount(input.cohortOpenaiLimitMicroUsd);
  const decision = await verifyBudgetAmendment(input.source);

  assert.equal(decision.runId, plan.options.runId);
  assert.equal(decision.planSha256, jsonHash(plan));

  const approvedBatches = object(decision.batchOpenaiLimitsMicroUsd);

  assert.equal(
    approvedBatches[String(batch)],
    limitMicroUsd,
    'Batch limit differs from user decision',
  );
  assert.equal(decision.cohortOpenaiLimitMicroUsd, cohortLimitMicroUsd);

  return { path, sha256: digest(bytes), batch, limitMicroUsd, cohortLimitMicroUsd };
}

export async function admitBatchBudget(
  inputPath: string,
  directory: string,
  plan: MainRuntimePlan,
) {
  const bytes = await readFile(inputPath);
  const input = object(JSON.parse(bytes.toString('utf8')));

  assert.ok(
    typeof input.batch === 'number' &&
      Number.isSafeInteger(input.batch) &&
      input.batch >= 1 &&
      input.batch <= 24,
  );

  await verifyBatchBudgetBytes(bytes, inputPath, plan, input.batch);
  await ensureDirectory(directory);
  await publishJson(resolve(directory, `${input.batch}.json`), input);

  return loadBatchBudget(directory, plan, input.batch);
}
