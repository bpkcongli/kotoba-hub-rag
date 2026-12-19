import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { hash } from '@eval02/package';
import { inspectEvents } from './session-audit.ts';
import { componentEligibility, judgeEligibility } from './policy.ts';
import { verifyHumanFreeze } from './export.ts';
import {
  assertPlanBinding,
  attemptState,
  selectUndispatched,
  validateAttemptInventory,
} from './attempts.ts';
import { partitionTasks } from './batches.ts';

const cleanEvents = [
  { type: 'thread.started', thread_id: 'SYNTHETIC_SESSION' },
  { type: 'item.completed', item: { type: 'reasoning', text: 'synthetic' } },
  { type: 'item.completed', item: { type: 'agent_message', text: '{}' } },
  { type: 'turn.completed', usage: { input_tokens: 10, output_tokens: 3 } },
];
const jsonl = (events: readonly unknown[]) => events.map((row) => JSON.stringify(row)).join('\n');

await test('Batches cover every task once, prioritize audit tasks, and cap each dispatch at 100', () => {
  const tasks = Array.from({ length: 2333 }, (_, i) => ({
    taskId: String(i).padStart(4, '0'),
    requestSha256: String(i),
  }));
  const audit = new Set(tasks.slice(1000, 1467).map((task) => task.taskId));

  const batches = partitionTasks(tasks.reverse(), audit);

  assert.equal(batches.length, 24);
  assert.deepEqual(
    batches.map((batch) => batch.length),
    [...Array<number>(23).fill(100), 33],
  );
  assert.equal(new Set(batches.flat().map((task) => task.taskId)).size, 2333);
  assert.ok(
    batches
      .flat()
      .slice(0, 467)
      .every((task) => audit.has(task.taskId)),
  );
  assert.throws(() => partitionTasks([...tasks, tasks[0]!], audit));
  assert.throws(() => partitionTasks(tasks, new Set(['unknown'])));
});

await test('Orphan artifacts and unfinished checkpoints prevent dispatch; terminal tasks never repeat', () => {
  for (const suffix of ['result.json', 'events.jsonl', 'stderr.log', 'response.json']) {
    const names = new Set([`a.${suffix}`]);

    assert.equal(attemptState(names, 'a'), 'ORPHAN_ARTIFACTS');
    assert.throws(() => selectUndispatched(['a'], names), /no redispatch/);
  }

  assert.throws(() => selectUndispatched(['a'], new Set(['a.plan.json'])), /no redispatch/);
  assert.deepEqual(selectUndispatched(['a', 'b'], new Set(['a.plan.json', 'a.result.json'])), [
    'b',
  ]);
  assert.throws(() => selectUndispatched(Array<string>(101).fill('a'), new Set()));
  assert.throws(() => selectUndispatched(['a', 'a'], new Set()));
  assert.throws(() => validateAttemptInventory(new Set(['foreign.events.jsonl']), new Set(['a'])));
  assert.throws(() => validateAttemptInventory(new Set(['unexpected.txt']), new Set(['a'])));
});

await test('Terminal results must retain the exact checkpoint and frozen task/prompt/model bindings', () => {
  const expected = {
    taskId: 'a',
    requestSha256: 'request',
    exportManifestSha256: 'export',
    inputSha256: 'prompt',
  };
  const plan = {
    ...expected,
    status: 'CHECKPOINT_BEFORE_DISPATCH',
    retry: false,
    clientVersion: '0.177.3',
    arguments: ['--model', 'gpt-6.1-sol', '-c', 'model_reasoning_effort="medium"'],
  };
  const result = { ...plan, status: 'SCORED_PENDING_STRICT_IMPORT' };

  assertPlanBinding(plan, result, expected);

  assert.throws(() => assertPlanBinding(plan, { ...result, inputSha256: 'changed' }, expected));
  assert.throws(() => assertPlanBinding(plan, result, { ...expected, requestSha256: 'changed' }));
  assert.throws(() => assertPlanBinding({ ...plan, status: 'OTHER' }, result, expected));
});

await test('An isolated completed session retains actual session ID and observable CLI usage', () => {
  const result = inspectEvents(jsonl(cleanEvents));

  assert.equal(result.threadCount, 1);
  assert.equal(result.sessionReference, 'SYNTHETIC_SESSION');
  assert.equal(result.completedTurns, 1);
  assert.equal(result.externalToolEvents, 0);
  assert.equal(result.errorEvents, 0);
  assert.deepEqual(result.observedCliUsage, { input_tokens: 10, output_tokens: 3 });
});

await test('Tool use, errors, repeated sessions and unfinished turns remain visible', () => {
  for (const type of ['command_execution', 'web_search', 'mcp_tool_call', 'collab_tool_call']) {
    const result = inspectEvents(
      jsonl([...cleanEvents, { type: 'item.completed', item: { type } }]),
    );

    assert.equal(result.externalToolEvents, 1);
  }

  const failed = inspectEvents(jsonl([{ type: 'turn.failed' }, { type: 'error' }]));
  const duplicated = inspectEvents(jsonl([...cleanEvents, cleanEvents[0]]));

  assert.equal(failed.errorEvents, 2);
  assert.equal(failed.completedTurns, 0);
  assert.equal(failed.observedCliUsage, null);
  assert.equal(duplicated.threadCount, 2);
  assert.equal(duplicated.sessionReference, null);
  assert.throws(() => inspectEvents('invalid JSON'));
});

await test('Main audit uses the frozen point threshold and withholds incomplete/undefined decisions', () => {
  assert.equal(judgeEligibility({ complete: false, icc: 1 }).source, 'PENDING_MAIN_AUDIT');
  assert.equal(judgeEligibility({ complete: true, icc: null }).source, 'NOT_EVALUABLE');
  assert.equal(judgeEligibility({ complete: true, icc: -0.1 }).source, 'NOT_EVALUABLE');
  assert.equal(judgeEligibility({ complete: true, icc: 0.749999 }).source, 'NOT_EVALUABLE');
  assert.equal(judgeEligibility({ complete: true, icc: 0.75 }).source, 'JUDGE_V2');
  assert.throws(() => judgeEligibility({ complete: true, icc: Number.NaN }));
});

await test('A favorable sample ICC cannot replace missing all-output manual coverage', () => {
  const audit = { complete: true, icc: 1 };

  assert.deepEqual(
    componentEligibility('MANUAL_ALL_OR_NE', audit, { required: 600, covered: 120 }),
    { source: 'NOT_EVALUABLE', reason: 'MANUAL_GROUP_COVERAGE_INCOMPLETE' },
  );
  assert.equal(
    componentEligibility('MANUAL_ALL_OR_NE', audit, { required: 600, covered: 600 }).source,
    'HUMAN_ALL',
  );
  assert.equal(
    componentEligibility('NOT_APPLICABLE', audit, { required: 600, covered: 120 }).source,
    'NOT_APPLICABLE',
  );
  assert.throws(() => componentEligibility('unknown', audit, { required: 0, covered: 0 }));
  assert.throws(() =>
    componentEligibility('MANUAL_ALL_OR_NE', audit, { required: 600, covered: 601 }),
  );
});

await test('A changed frozen rating is rejected before export or scoring can proceed', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'exp03-frozen-tamper-test-'));

  try {
    await writeFile(join(directory, 'rating.json'), '{"changed":true}');
    await writeFile(
      join(directory, 'freeze.json'),
      JSON.stringify({
        schemaVersion: 'exp-03-human-freeze-v1',
        humanFrozen: true,
        primaryAnalysisVersion: 'exp-03-amended-primary-v1',
        recordedAt: '2026-01-01T00:00:00Z',
        files: { 'rating.json': hash('{"changed":false}') },
      }),
    );

    await assert.rejects(() => verifyHumanFreeze(directory), /rating.json/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
