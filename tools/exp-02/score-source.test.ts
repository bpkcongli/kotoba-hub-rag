import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { absent, measured } from '@eval/metric';
import {
  scoreSourcePolicy,
  selectComponentGroup,
  type CalibrationGroup,
  type ComponentRating,
  type ScoreSourceGroup,
} from './score-source.ts';

const schedule = [
  { requestId: 'a', operation: 'generate' },
  { requestId: 'b', operation: 'generate' },
] as const;
const group: ScoreSourceGroup = {
  operation: 'generate',
  component: 'difficulty_fit',
  pilotICC: 0.6,
  source: 'MANUAL_ALL_OR_NE',
};
const rating = (
  requestId: string,
  source: ComponentRating['source'],
  value = 0.4,
): ComponentRating => ({
  requestId,
  operation: 'generate',
  component: 'difficulty_fit',
  source,
  score: measured(value),
});

await test('Actual calibration fixes 18 manual groups, nine judge groups and one N/A', async () => {
  const result = JSON.parse(
    await readFile('research/evaluation/eval-02-v2/execution-20261213/results.json', 'utf8'),
  ) as { componentGroups: CalibrationGroup[] };

  const policy = scoreSourcePolicy(result.componentGroups);

  assert.equal(policy.filter((row) => row.source === 'MANUAL_ALL_OR_NE').length, 18);
  assert.equal(policy.filter((row) => row.source === 'JUDGE_V2_WITH_MAIN_AUDIT').length, 9);
  assert.equal(policy.filter((row) => row.source === 'NOT_APPLICABLE').length, 1);
  assert.throws(() => scoreSourcePolicy(result.componentGroups.slice(1)));
  assert.throws(() =>
    scoreSourcePolicy([
      ...result.componentGroups.slice(1),
      result.componentGroups[1] as CalibrationGroup,
    ]),
  );
});

await test('Full judge coverage cannot replace a missing manual output', () => {
  const rows = [rating('a', 'MANUAL'), rating('a', 'JUDGE_V2', 1), rating('b', 'JUDGE_V2', 1)];

  const result = selectComponentGroup(group, schedule, rows, true);

  assert.equal(result.status, 'NOT_EVALUABLE');
  assert.equal(result.source, 'MANUAL');
  assert.equal(result.required, 2);
  assert.equal(result.scoreable, 1);
});

await test('Full manual group is selected even when judge scores are more favorable', () => {
  const result = selectComponentGroup(
    group,
    schedule,
    [
      rating('a', 'MANUAL'),
      rating('b', 'MANUAL'),
      rating('a', 'JUDGE_V2', 1),
      rating('b', 'JUDGE_V2', 1),
    ],
    true,
  );

  assert.equal(result.status, 'EVALUABLE');
  assert.deepEqual(
    result.rows.map((row) => row.score.value),
    [0.4, 0.4],
  );
});

await test('Duplicate identities and unknown output cannot fake full manual coverage', () => {
  assert.throws(() =>
    selectComponentGroup(group, schedule, [rating('a', 'MANUAL'), rating('a', 'MANUAL')], true),
  );
  assert.throws(() => selectComponentGroup(group, schedule, [rating('x', 'MANUAL')], true));
  assert.throws(() => selectComponentGroup(group, [schedule[0], schedule[0]], [], true));
});

await test('Unscoreable manual output keeps the entire group NE', () => {
  const rows = [
    rating('a', 'MANUAL'),
    { ...rating('b', 'MANUAL'), score: absent('NO_VERIFIABLE_CLAIMS') },
  ];

  assert.equal(selectComponentGroup(group, schedule, rows, true).status, 'NOT_EVALUABLE');
});

await test('Failed main audit requires all manual group even for previously reliable component', () => {
  const reliable: ScoreSourceGroup = { ...group, source: 'JUDGE_V2_WITH_MAIN_AUDIT' };
  const rows = [rating('a', 'JUDGE_V2'), rating('b', 'JUDGE_V2')];

  assert.equal(selectComponentGroup(reliable, schedule, rows, true).status, 'EVALUABLE');
  assert.equal(selectComponentGroup(reliable, schedule, rows, false).status, 'NOT_EVALUABLE');
});

await test('Normalize difficulty N/A never demands manual ratings', () => {
  const result = selectComponentGroup(
    { ...group, operation: 'normalize', source: 'NOT_APPLICABLE' },
    [{ requestId: 'n', operation: 'normalize' }],
    [],
    false,
  );

  assert.equal(result.status, 'NOT_APPLICABLE');
  assert.deepEqual(result.rows, []);
});
