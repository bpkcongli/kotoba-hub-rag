import assert from 'node:assert/strict';
import { test } from 'node:test';
import { complexities, useCases, type ReviewCase } from '@eval02/sampling';
import { balanceSchedule } from '@exp/schedule';

await test('Main schedule fixture has 1,800 parents/2,400 operations with five paired repetitions and equal mode positions', () => {
  const cases: ReviewCase[] = [];

  for (const useCase of useCases) {
    for (const complexity of complexities) {
      for (let index = 0; index < 10; index++) {
        cases.push({
          caseId: `synthetic-${cases.length}`,
          split: 'main',
          useCase,
          complexity,
          operations:
            useCase === 'ONBOARDING'
              ? ['normalize', 'recommend']
              : useCase === 'PRACTICE_GENERATION'
                ? ['generate']
                : ['evaluate'],
        });
      }
    }
  }

  const schedule = balanceSchedule(cases, 'main', 'synthetic-main-seed');

  assert.equal(schedule.length, 1800);
  assert.equal(
    schedule.reduce((total, p) => total + p.operations.length, 0),
    2400,
  );
  assert.equal(new Set(schedule.map((p) => `${p.caseId}/${p.mode}/${p.repetition}`)).size, 1800);
  assert.deepEqual(schedule, balanceSchedule(cases, 'main', 'synthetic-main-seed'));
  assert.notDeepEqual(schedule, balanceSchedule(cases, 'main', 'another-seed'));

  for (let repetition = 1; repetition <= 5; repetition++) {
    for (const mode of ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE']) {
      const rows = schedule.filter((p) => p.repetition === repetition);

      for (let position = 0; position < 3; position++) {
        assert.equal(
          rows.filter((p, index) => index % 3 === position && p.mode === mode).length,
          40,
        );
      }
    }
  }

  assert.throws(() =>
    balanceSchedule(
      [...cases.slice(1), cases[1]].filter((c): c is ReviewCase => c !== undefined),
      'main',
      'seed',
    ),
  );
  assert.throws(() => balanceSchedule(cases, 'pilot', 'seed'));
});
