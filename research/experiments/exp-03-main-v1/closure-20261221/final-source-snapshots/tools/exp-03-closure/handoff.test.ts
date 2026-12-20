import assert from 'node:assert/strict';
import { test } from 'node:test';

import { absent, measured } from '@eval/metric';
import { qualityComponents } from '@eval/quality';
import { requiredMean, resolveChild, resolveParents } from './handoff.ts';

const compositePolicies = {
  Q4: { source: 'JUDGE_V2', reason: null },
  Q3_ONBOARDING: { source: 'JUDGE_V2', reason: null },
};
const ratings = Object.fromEntries(qualityComponents.map((name) => [name, measured(1)]));
const raw = {
  position: 1,
  caseId: 'case',
  parentId: 'case:ADAPTIVE:1',
  mode: 'ADAPTIVE',
  repetition: 1,
  operation: 'generate',
  outcome: 'DOMAIN_VALID_SUCCESS',
  status: 'SCORED',
  taskId: 'task',
  judgeCohortId: 'cohort',
  ratings,
};

function policies(operation: string, source = 'JUDGE_V2') {
  return new Map(
    qualityComponents.map((component) => [
      `${operation}/${component}`,
      {
        decision: {
          source,
          reason: source === 'JUDGE_V2' ? null : 'MANUAL_GROUP_COVERAGE_INCOMPLETE',
        },
      },
    ]),
  );
}

await test('Accepted composite uses all required raw judge ratings while component NE remains NE', () => {
  const child = resolveChild(
    { ...raw, ratings: { ...ratings, faithfulness: measured(0.5) } },
    policies('generate', 'NOT_EVALUABLE'),
    compositePolicies,
  );

  assert.equal(child.composite.value, 0.875);
  assert.ok(
    Object.values(child.components).every((value) => value.score.status === 'NOT_EVALUABLE'),
  );
  assert.equal(
    child.compositeBasis,
    'ALL_REQUIRED_RAW_JUDGE_COMPONENTS_UNDER_ACCEPTED_COMPOSITE_AUDIT',
  );
});

await test('Main failure and unavailable judge components never become a zero or substitute score', () => {
  const failed = resolveChild(
    { ...raw, outcome: 'FAILED', status: 'OUTPUT_UNAVAILABLE' },
    policies('generate'),
    compositePolicies,
  );
  const judgeFailed = resolveChild(
    {
      ...raw,
      status: 'FAILED',
      ratings: Object.fromEntries(qualityComponents.map((name) => [name, absent('JUDGE_FAILED')])),
    },
    policies('generate'),
    compositePolicies,
  );

  assert.equal(failed.composite.status, 'NOT_EVALUABLE');
  assert.equal(failed.composite.value, null);
  assert.equal(judgeFailed.composite.value, null);
  assert.equal(requiredMean([measured(1), absent('MISSING')], 'REQUIRED').value, null);
});

await test('Onboarding needs both child operations and propagates unavailable child scores', () => {
  const normalize = resolveChild(
    { ...raw, operation: 'normalize' },
    policies('normalize'),
    compositePolicies,
  );
  const recommend = resolveChild(
    { ...raw, position: 2, operation: 'recommend' },
    policies('recommend'),
    compositePolicies,
  );

  const valid = resolveParents([normalize, recommend]);
  const unavailable = resolveParents([normalize, { ...recommend, composite: absent('MISSING') }]);

  assert.equal(valid[0]?.score.value, 1);
  assert.equal(unavailable[0]?.score.value, null);
  assert.throws(() => resolveParents([normalize]));
  assert.throws(() => resolveParents([normalize, normalize]));
});

await test('Normalize difficulty N/A does not cause reweighting of its separate Q3 definition', () => {
  const groupPolicies = policies('normalize');
  groupPolicies.set('normalize/difficulty_fit', {
    decision: {
      source: 'NOT_APPLICABLE',
      reason: 'FROZEN_NOT_APPLICABLE',
    },
  });

  const child = resolveChild(
    {
      ...raw,
      operation: 'normalize',
      ratings: {
        ...ratings,
        difficulty_fit: absent('NORMALIZE_NO_DIFFICULTY', 'NOT_APPLICABLE'),
        faithfulness: measured(0.4),
      },
    },
    groupPolicies,
    compositePolicies,
  );

  assert.equal(child.components.difficulty_fit?.score.status, 'NOT_APPLICABLE');
  assert.equal(child.composite.value, (0.4 + 1 + 1) / 3);
});
