import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { absent, measured, type Metric, type Mode } from '@eval/metric';
import { type Ratings } from '@eval/quality';
import {
  aggregateMainQuality,
  mainQualityModes,
  type MainQualityObservation,
  type MainQualityScheduledCase,
} from './main-quality.ts';

const onboarding: MainQualityScheduledCase = {
  caseId: 'synthetic-onboarding-test-only',
  useCase: 'ONBOARDING',
  requiredOperations: ['normalize', 'recommend'],
};
const generate: MainQualityScheduledCase = {
  caseId: 'synthetic-generate-test-only',
  useCase: 'PRACTICE_GENERATION',
  requiredOperations: ['generate'],
};
const evaluate: MainQualityScheduledCase = {
  caseId: 'synthetic-evaluate-test-only',
  useCase: 'ANSWER_EVALUATION',
  requiredOperations: ['evaluate'],
};

function ratings(value: number, overrides: Partial<Ratings> = {}): Ratings {
  return {
    faithfulness: measured(value),
    answer_correctness: measured(value),
    target_skill_adherence: measured(value),
    difficulty_fit: measured(value),
    response_relevancy: measured(value),
    profile_alignment: measured(value),
    syllabus_compliance: measured(value),
    ...overrides,
  };
}

function observation(
  item: MainQualityScheduledCase,
  operation: MainQualityObservation['operation'],
  repetition = 1,
  mode: Mode = 'ADAPTIVE',
  overrides: Partial<MainQualityObservation> = {},
): MainQualityObservation {
  return {
    caseId: item.caseId,
    operation,
    repetition,
    mode,
    outcome: 'DOMAIN_VALID_SUCCESS',
    evidenceBasis: mode === 'LLM_ONLY' ? 'SUPPLIED_CONTEXT' : 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
    ratings: ratings(0.5),
    ...overrides,
  };
}

function complete(item: MainQualityScheduledCase): MainQualityObservation[] {
  return mainQualityModes.flatMap((mode) =>
    Array.from({ length: 5 }, (_, index) =>
      item.requiredOperations.map((operation) => observation(item, operation, index + 1, mode)),
    ).flat(),
  );
}

function selectedParent(observations: readonly MainQualityObservation[]) {
  const report = aggregateMainQuality([onboarding], observations);
  const parent = report.parents.find((row) => row.mode === 'ADAPTIVE' && row.repetition === 1);

  assert.ok(parent);

  return parent;
}

void test('Q3 gives equal weight to normalize/recommend, requires six components and retains legacy Q4 N/A', () => {
  const parent = selectedParent([
    observation(onboarding, 'normalize', 1, 'ADAPTIVE', {
      ratings: ratings(0.2, { difficulty_fit: absent('TEST_ONLY_DIFFICULTY_NE') }),
    }),
    observation(onboarding, 'recommend', 1, 'ADAPTIVE', {
      ratings: ratings(0.8, {
        difficulty_fit: absent('TEST_ONLY_DIAGNOSTIC_NA', 'NOT_APPLICABLE'),
      }),
    }),
  ]);

  assert.ok(Math.abs((parent.quality.value ?? 0) - 0.5) < 1e-12);
  assert.equal(parent.endpoint, 'Q3_ONBOARDING');
  assert.equal(parent.children[0]?.legacyQ4.status, 'NOT_APPLICABLE');
  assert.equal(parent.children[0]?.components?.difficulty_fit.status, 'NOT_APPLICABLE');
  assert.ok(Math.abs((parent.children[1]?.quality.value ?? 0) - 0.8) < 1e-12);
});

void test('each of the six Q3 components must be OK; NE/N/A remain null without reweight', () => {
  for (const operation of onboarding.requiredOperations) {
    for (const component of [
      'faithfulness',
      'answer_correctness',
      'target_skill_adherence',
    ] as const) {
      for (const status of ['NOT_EVALUABLE', 'NOT_APPLICABLE'] as const) {
        const rows = onboarding.requiredOperations.map((child) =>
          observation(onboarding, child, 1, 'ADAPTIVE', {
            ratings: ratings(
              1,
              child === operation ? { [component]: absent('TEST_ONLY', status) } : {},
            ),
          }),
        );

        const parent = selectedParent(rows);

        assert.equal(parent.quality.status, status);
        assert.equal(parent.quality.value, null);
      }
    }
  }
});

void test('failed, timeout, unknown, not-executed and missing child are retained rather than dropped', () => {
  for (const outcome of ['FAILED', 'TIMEOUT', 'UNKNOWN', 'NOT_EXECUTED'] as const) {
    const parent = selectedParent([
      observation(onboarding, 'normalize', 1, 'ADAPTIVE', { outcome, ratings: ratings(1) }),
      observation(onboarding, 'recommend', 1, 'ADAPTIVE', { ratings: ratings(1) }),
    ]);

    assert.equal(parent.children.length, 2);
    assert.equal(parent.children[0]?.outcome, outcome);
    assert.equal(parent.children[0]?.components?.faithfulness.status, 'NOT_EVALUABLE');
    assert.equal(parent.quality.status, 'NOT_EVALUABLE');
    assert.equal(parent.quality.value, null);
  }

  const parent = selectedParent([observation(onboarding, 'recommend')]);

  assert.equal(parent.children[0]?.observed, false);
  assert.equal(parent.children[0]?.outcome, null);
  assert.equal(parent.quality.status, 'NOT_EVALUABLE');
  assert.equal(parent.quality.value, null);
});

void test('expected rejection remains N/A and missing takes precedence over N/A', () => {
  const rejected = selectedParent(
    onboarding.requiredOperations.map((operation) =>
      observation(onboarding, operation, 1, 'ADAPTIVE', { outcome: 'EXPECTED_REJECTION' }),
    ),
  );
  const mixed = selectedParent([
    observation(onboarding, 'normalize', 1, 'ADAPTIVE', { outcome: 'EXPECTED_REJECTION' }),
  ]);

  assert.equal(rejected.quality.status, 'NOT_APPLICABLE');
  assert.equal(rejected.quality.value, null);
  assert.equal(mixed.quality.status, 'NOT_EVALUABLE');
  assert.equal(mixed.quality.value, null);
});

void test('Q4 generate/evaluate uses all four components and does not pool with onboarding', () => {
  const rows = [onboarding, generate, evaluate].flatMap(complete).map((row) => ({
    ...row,
    ratings: ratings(
      row.operation === 'generate' ? 0.1 : row.operation === 'evaluate' ? 0.3 : 0.9,
      {
        difficulty_fit: measured(row.operation === 'generate' ? 0.5 : 0.3),
      },
    ),
  }));

  const report = aggregateMainQuality([onboarding, generate, evaluate], rows);

  assert.equal(report.caseMeans.Q3_ONBOARDING.length, 3);
  assert.equal(report.caseMeans.Q4_GENERATE_EVALUATE.length, 6);
  assert.ok(report.caseMeans.Q3_ONBOARDING.every((row) => row.useCase === 'ONBOARDING'));
  assert.ok(
    report.caseMeans.Q3_ONBOARDING.every((row) => Math.abs((row.quality.value ?? 0) - 0.9) < 1e-12),
  );
  assert.ok(
    report.caseMeans.Q4_GENERATE_EVALUATE.filter((row) => row.caseId === generate.caseId).every(
      (row) => Math.abs((row.quality.value ?? 0) - 0.2) < 1e-12,
    ),
  );
  assert.ok(
    report.caseMeans.Q4_GENERATE_EVALUATE.filter((row) => row.caseId === evaluate.caseId).every(
      (row) => Math.abs((row.quality.value ?? 0) - 0.3) < 1e-12,
    ),
  );

  const incomplete = aggregateMainQuality(
    [generate],
    [
      observation(generate, 'generate', 1, 'ADAPTIVE', {
        ratings: ratings(1, { difficulty_fit: absent('TEST_ONLY_MISSING') }),
      }),
    ],
  );

  assert.equal(incomplete.parents.find((row) => row.mode === 'ADAPTIVE')?.quality.value, null);
});

void test('case/mode requires all five parents, not four, and uses equal repetition weights', () => {
  const rows = complete(onboarding).map((row) => ({
    ...row,
    ratings: ratings(row.repetition / 5),
  }));
  const full = aggregateMainQuality([onboarding], rows);
  const four = aggregateMainQuality(
    [onboarding],
    rows.filter((row) => row.repetition !== 5),
  );
  const failed = aggregateMainQuality(
    [onboarding],
    rows.map((row) =>
      row.mode === 'ADAPTIVE' && row.repetition === 5 && row.operation === 'normalize'
        ? { ...row, outcome: 'FAILED' as const }
        : row,
    ),
  );

  assert.ok(
    full.caseMeans.Q3_ONBOARDING.every((row) => Math.abs((row.quality.value ?? 0) - 0.6) < 1e-12),
  );
  assert.ok(
    four.caseMeans.Q3_ONBOARDING.every(
      (row) => row.quality.value === null && row.scoreableRepetitions === 4,
    ),
  );
  assert.equal(four.parents.length, 15);
  assert.equal(
    failed.caseMeans.Q3_ONBOARDING.find((row) => row.mode === 'ADAPTIVE')?.quality.status,
    'NOT_EVALUABLE',
  );
  assert.equal(
    failed.caseMeans.Q3_ONBOARDING.find((row) => row.mode === 'SINGLE_STAGE')?.quality.status,
    'OK',
  );
});

void test('explicit schedule retains completely missing case and every missing parent', () => {
  const report = aggregateMainQuality([generate, onboarding], complete(generate));

  assert.equal(report.scheduledCases, 2);
  assert.equal(report.scheduledParents, 30);
  assert.equal(report.scheduledChildren, 45);
  assert.equal(report.observedChildren, 15);
  assert.equal(report.parents.filter((row) => row.caseId === onboarding.caseId).length, 15);
  assert.ok(report.caseMeans.Q3_ONBOARDING.every((row) => row.quality.status === 'NOT_EVALUABLE'));
  assert.ok(report.caseMeans.Q3_ONBOARDING.every((row) => row.observedRepetitions === 0));
});

void test('unknown and duplicate schedule/observation identities and wrong required operations fail closed', () => {
  const row = observation(generate, 'generate');

  assert.throws(() => aggregateMainQuality([generate, generate], []), /duplikat/u);
  assert.throws(() => aggregateMainQuality([{ ...generate, caseId: '' }], []));
  assert.throws(() =>
    aggregateMainQuality([{ ...generate, requiredOperations: ['evaluate'] }], []),
  );
  assert.throws(() =>
    aggregateMainQuality([{ ...onboarding, requiredOperations: ['normalize', 'normalize'] }], []),
  );
  assert.throws(() => aggregateMainQuality([generate], [row, row]), /Duplicate/u);
  assert.throws(() => aggregateMainQuality([generate], [{ ...row, caseId: 'unknown' }]));
  assert.throws(() => aggregateMainQuality([generate], [{ ...row, operation: 'evaluate' }]));

  for (const repetition of [0, 6, 1.5, Number.NaN]) {
    assert.throws(() => aggregateMainQuality([generate], [{ ...row, repetition }]));
  }

  assert.throws(() => aggregateMainQuality([generate], [{ ...row, mode: 'UNKNOWN_MODE' as Mode }]));
  assert.throws(() => aggregateMainQuality([generate], [{ ...row, mode: 'LLM_ONLY' }]));
  assert.throws(() =>
    aggregateMainQuality(
      [generate],
      [{ ...row, ratings: ratings(1, { faithfulness: { ...measured(1), value: 2 } }) }],
    ),
  );
  assert.throws(() =>
    aggregateMainQuality(
      [generate],
      [
        {
          ...row,
          ratings: ratings(1, {
            faithfulness: { ...measured(1), status: 'UNKNOWN_STATUS' } as unknown as Metric,
          }),
        },
      ],
    ),
  );
});

void test('aggregation does not mutate caller schedule, observations or ratings', () => {
  const schedule = structuredClone([onboarding, generate]);
  const rows = schedule.flatMap(complete);
  const prior = structuredClone({ schedule, rows });
  const freeze = (value: unknown): void => {
    if (value !== null && typeof value === 'object') {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
  };
  freeze(schedule);
  freeze(rows);

  aggregateMainQuality(schedule, rows);

  assert.deepEqual({ schedule, rows }, prior);
});

void test('actual DS-02 120-case schedule with TEST-ONLY synthetic ratings yields 1800 parents/2400 child slots without sample inflation', async () => {
  const raw: unknown = JSON.parse(await readFile('research/datasets/ds-02-v2/main.json', 'utf8'));

  assert.ok(raw !== null && typeof raw === 'object' && 'cases' in raw && Array.isArray(raw.cases));

  const schedule: MainQualityScheduledCase[] = raw.cases.map((row: unknown) => {
    assert.ok(row !== null && typeof row === 'object' && 'case_id' in row && 'evaluation' in row);
    assert.equal(typeof row.case_id, 'string');

    const evaluation = row.evaluation;

    assert.ok(
      evaluation !== null &&
        typeof evaluation === 'object' &&
        'use_case' in evaluation &&
        'required_operations' in evaluation,
    );
    assert.ok(
      evaluation.use_case === 'PRACTICE_GENERATION' ||
        evaluation.use_case === 'ANSWER_EVALUATION' ||
        evaluation.use_case === 'ONBOARDING',
    );
    assert.ok(Array.isArray(evaluation.required_operations));

    const operations = evaluation.required_operations.map((operation: unknown) => {
      assert.ok(
        operation === 'generate' ||
          operation === 'evaluate' ||
          operation === 'normalize' ||
          operation === 'recommend',
      );

      return operation;
    });

    return {
      caseId: String(row.case_id),
      useCase: evaluation.use_case,
      requiredOperations: operations,
    };
  });
  // Identities come from DS-02; every rating and outcome below is synthetic test data only.
  const rows = schedule.flatMap(complete);

  const report = aggregateMainQuality(schedule, rows);
  const empty = aggregateMainQuality(schedule, []);

  assert.equal(report.inferentialUnit, 'CASE');
  assert.equal(report.scheduledCases, 120);
  assert.equal(report.scheduledParents, 1800);
  assert.equal(report.scheduledChildren, 2400);
  assert.equal(report.observedChildren, 2400);
  assert.equal(report.caseMeans.Q4_GENERATE_EVALUATE.length, 80 * 3);
  assert.equal(report.caseMeans.Q3_ONBOARDING.length, 40 * 3);
  assert.equal(new Set(report.caseMeans.Q3_ONBOARDING.map((row) => row.caseId)).size, 40);
  assert.equal(new Set(report.caseMeans.Q4_GENERATE_EVALUATE.map((row) => row.caseId)).size, 80);
  assert.ok(
    Object.values(report.caseMeans)
      .flat()
      .every((row) => row.quality.value === 0.5),
  );
  assert.equal(empty.parents.length, 1800);
  assert.equal(empty.scheduledChildren, 2400);
  assert.equal(empty.observedChildren, 0);
  assert.ok(
    Object.values(empty.caseMeans)
      .flat()
      .every((row) => row.quality.value === null),
  );
});
