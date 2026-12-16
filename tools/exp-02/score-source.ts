import assert from 'node:assert/strict';
import { qualityComponents, validateRating, type QualityComponent } from '@eval/quality';
import { absent, type Metric, type Operation } from '@eval/metric';
import type { MainSlot } from './prepare.ts';

const operations = ['generate', 'evaluate', 'normalize', 'recommend'] as const;

export interface CalibrationGroup {
  operation: Operation;
  metric: QualityComponent;
  agreement: { point: { value: number | null } };
}

export interface ScoreSourceGroup {
  operation: Operation;
  component: QualityComponent;
  pilotICC: number | null;
  source: 'JUDGE_V2_WITH_MAIN_AUDIT' | 'MANUAL_ALL_OR_NE' | 'NOT_APPLICABLE';
}

export function scoreSourcePolicy(groups: readonly CalibrationGroup[]): ScoreSourceGroup[] {
  assert.equal(groups.length, 28);

  return operations.flatMap((operation) =>
    qualityComponents.map((component) => {
      const matches = groups.filter(
        (row) => row.operation === operation && row.metric === component,
      );

      assert.equal(matches.length, 1, 'Calibration group must occur exactly once');

      const point = matches[0]?.agreement.point.value;

      assert.ok(point === null || (typeof point === 'number' && Number.isFinite(point)));

      return {
        operation,
        component,
        pilotICC: point,
        source:
          operation === 'normalize' && component === 'difficulty_fit'
            ? 'NOT_APPLICABLE'
            : point !== null && point >= 0.75
              ? 'JUDGE_V2_WITH_MAIN_AUDIT'
              : 'MANUAL_ALL_OR_NE',
      };
    }),
  );
}

export interface ComponentRating {
  requestId: string;
  operation: Operation;
  component: QualityComponent;
  source: 'MANUAL' | 'JUDGE_V2';
  score: Metric;
}

// Select a whole predeclared group before looking at values; never mix sources within it.
export function selectComponentGroup(
  group: ScoreSourceGroup,
  schedule: readonly Pick<MainSlot, 'requestId' | 'operation'>[],
  ratings: readonly ComponentRating[],
  mainAuditAccepted: boolean,
) {
  assert.equal(typeof mainAuditAccepted, 'boolean');
  assert.ok(operations.includes(group.operation));
  assert.ok(qualityComponents.includes(group.component));
  assert.ok(
    ['MANUAL_ALL_OR_NE', 'JUDGE_V2_WITH_MAIN_AUDIT', 'NOT_APPLICABLE'].includes(group.source),
  );
  assert.equal(new Set(schedule.map((slot) => slot.requestId)).size, schedule.length);

  const expected = new Set(
    schedule.filter((slot) => slot.operation === group.operation).map((slot) => slot.requestId),
  );

  assert.ok(expected.size > 0, 'No scheduled outputs for component group');

  const indexed = new Map<string, Metric>();
  const identities = new Set<string>();
  const source = group.source === 'MANUAL_ALL_OR_NE' || !mainAuditAccepted ? 'MANUAL' : 'JUDGE_V2';

  for (const row of ratings) {
    assert.ok(
      row.operation === group.operation &&
        row.component === group.component &&
        expected.has(row.requestId),
    );
    assert.ok(row.source === 'MANUAL' || row.source === 'JUDGE_V2');

    const key = JSON.stringify([row.requestId, row.source]);

    assert.ok(!identities.has(key), 'Duplicate component rating identity');

    identities.add(key);
    validateRating(row.score);

    assert.ok(['OK', 'NOT_APPLICABLE', 'NOT_EVALUABLE'].includes(row.score.status));

    if (row.source === source) indexed.set(row.requestId, row.score);
  }

  const rows = [...expected].map((requestId) => ({
    requestId,
    score: indexed.get(requestId) ?? absent('REQUIRED_GROUP_RATING_MISSING'),
  }));
  const complete = rows.every((row) => row.score.status === 'OK');

  return {
    operation: group.operation,
    component: group.component,
    source: group.source === 'NOT_APPLICABLE' ? 'NOT_APPLICABLE' : source,
    status:
      group.source === 'NOT_APPLICABLE'
        ? 'NOT_APPLICABLE'
        : complete
          ? 'EVALUABLE'
          : 'NOT_EVALUABLE',
    reason:
      group.source === 'NOT_APPLICABLE'
        ? 'NORMALIZE_DIFFICULTY_NOT_APPLICABLE'
        : complete
          ? null
          : 'ENTIRE_GROUP_CLAIM_NE_INCOMPLETE_REQUIRED_SOURCE',
    required: expected.size,
    scoreable: rows.filter((row) => row.score.status === 'OK').length,
    rows: group.source === 'NOT_APPLICABLE' ? [] : rows,
  };
}
