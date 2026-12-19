import assert from 'node:assert/strict';

import type { inspectEvents } from './session-audit.ts';
import { assertOrbitPlan } from './provider.ts';

export const attemptSuffixes = [
  'plan.json',
  'result.json',
  'events.jsonl',
  'stderr.log',
  'response.json',
] as const;

export function attemptState(names: ReadonlySet<string>, taskId: string) {
  const present = attemptSuffixes.filter((suffix) => names.has(`${taskId}.${suffix}`));

  if (present.length === 0) return 'NOT_EXECUTED';
  if (!present.includes('plan.json')) return 'ORPHAN_ARTIFACTS';
  if (!present.includes('result.json')) return 'UNRESOLVED_CHECKPOINT';

  return 'TERMINAL_CANDIDATE';
}

export function validateAttemptInventory(names: ReadonlySet<string>, taskIds: ReadonlySet<string>) {
  for (const name of names) {
    const suffix = attemptSuffixes.find((candidate) => name.endsWith(`.${candidate}`));
    if (!suffix) {
      if (['submissions.json', 'session-ledger.json'].includes(name)) continue;
      throw new Error(`Unknown file in session ledger: ${name}`);
    }

    const id = name.slice(0, -(suffix.length + 1));
    if (!taskIds.has(id)) throw new Error(`Unknown task artifact: ${name}`);
  }
}
export function assertPlanBinding(
  plan: Record<string, unknown>,
  result: Record<string, unknown>,
  expected: {
    taskId: string;
    requestSha256: string;
    exportManifestSha256: string;
    inputSha256: string;
  },
) {
  assert.equal(plan.status, 'CHECKPOINT_BEFORE_DISPATCH');
  for (const [key, value] of Object.entries(plan)) {
    if (key !== 'status') assert.deepEqual(result[key], value, `Plan/result mismatch: ${key}`);
  }
  for (const [key, value] of Object.entries(expected)) assert.equal(plan[key], value, key);
  if (plan.retry === true) {
    assert.equal(plan.recoveryCohortId, 'exp-03-judge-orbit-batch03-recovery-v1');
    assert.equal(plan.attemptNumber, 2);
    assert.match(String(plan.priorResultSha256), /^[a-f0-9]{64}$/u);
    assert.match(String(plan.recoveryAuthorizationSha256), /^[a-f0-9]{64}$/u);
  } else {
    assert.equal(plan.retry, false);
  }
  assert.equal(plan.clientVersion, '0.177.3');
  assert.ok(Array.isArray(plan.arguments));
  const args = plan.arguments as unknown[];
  assert.equal(args[args.indexOf('--model') + 1], 'gpt-6.1-sol');
  assert.ok(args.includes('model_reasoning_effort="medium"'));

  if (plan.judgeProvider !== undefined) assertOrbitPlan(plan);
}

export function assertReconciledFailure(
  result: Record<string, unknown>,
  reconciledSha256: unknown,
  actualSha256: string,
  audit: ReturnType<typeof inspectEvents>,
  classification: unknown,
) {
  assert.equal(result.status, 'FAILED', 'Unknown session requires reconciliation; hold');
  assert.equal(result.timedOut, false);
  assert.equal(
    reconciledSha256,
    actualSha256,
    `Unreconciled terminal failure: ${String(result.taskId)}`,
  );

  for (const key of [
    'threadCount',
    'sessionReference',
    'completedTurns',
    'externalToolEvents',
    'errorEvents',
  ] as const) {
    assert.equal(result[key], audit[key], `Failure event mismatch: ${key}`);
  }
  assert.equal(audit.threadCount, 1);
  assert.ok(audit.sessionReference);
  assert.equal(audit.externalToolEvents, 0);

  if (result.exitCode === 0) {
    assert.equal(audit.completedTurns, 1);
    assert.equal(audit.errorEvents, 0);
  } else {
    assert.equal(result.exitCode, 1, 'Only an explicit usage-limit failure may continue');
    assert.equal(classification, 'CODEX_USAGE_LIMIT');
    assert.equal(audit.usageLimitReached, true);
    assert.equal(audit.completedTurns, 0);
  }
}

export function selectUndispatched(taskIds: readonly string[], names: ReadonlySet<string>) {
  assert.ok(taskIds.length > 0 && taskIds.length <= 100);
  assert.equal(new Set(taskIds).size, taskIds.length);

  return taskIds.filter((id) => {
    const state = attemptState(names, id);
    assert.ok(
      !['ORPHAN_ARTIFACTS', 'UNRESOLVED_CHECKPOINT'].includes(state),
      `${state}: ${id}; no redispatch`,
    );
    return state === 'NOT_EXECUTED';
  });
}
