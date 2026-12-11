import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { absent, measured } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import { deriveJudgeRatings, pendingRatings, type JudgeAssessment } from '@eval02/assessment';
import { absoluteAgreement, agreementReport, type AgreementRow } from '@eval02/icc';
import { loadPilot, pilotReadiness, preparePilot, verifyBindings } from '@eval02/package';
import {
  blindReview,
  complexities,
  modes,
  selectReview,
  useCases,
  type ReviewCase,
} from '@eval02/sampling';

function mainCases(): ReviewCase[] {
  return useCases.flatMap((useCase) =>
    complexities.flatMap((complexity) =>
      Array.from({ length: 10 }, (_, index) => ({
        caseId: `${useCase}-${complexity}-${index}`,
        split: 'main' as const,
        useCase,
        complexity,
        operations:
          useCase === 'ONBOARDING'
            ? (['normalize', 'recommend'] as const)
            : useCase === 'PRACTICE_GENERATION'
              ? (['generate'] as const)
              : (['evaluate'] as const),
      })),
    ),
  );
}

function agreementRows(): AgreementRow[] {
  return Array.from({ length: 8 }, (_, index) => ({
    unitId: `u-${index}`,
    caseId: `case-${index}`,
    mode: 'SINGLE_STAGE',
    repetition: 1,
    stratum: index < 4 ? 'A' : 'B',
    human: measured(index / 8),
    judge: measured(index / 8),
  }));
}

function assessment(): JudgeAssessment {
  const ratings = Object.fromEntries(
    qualityComponents.map((name) => [name, measured(1)]),
  ) as Ratings;

  return {
    claims: [
      {
        id: 'claim-1',
        outputPointer: '/data/0',
        verdict: 'SUPPORTED',
        suppliedEvidenceIds: ['domain-note'],
        reason: 'Isi sesuai note.',
      },
    ],
    ratings,
    rationale: Object.fromEntries(
      qualityComponents.map((name) => [name, 'Lihat /data/0 dan reference kasus.']),
    ) as JudgeAssessment['rationale'],
  };
}

const scoringContext = {
  operation: 'generate' as const,
  mode: 'LLM_ONLY' as const,
  outcome: 'DOMAIN_VALID_SUCCESS' as const,
  suppliedEvidence: [{ id: 'domain-note', origin: 'DOMAIN_INPUT' as const }],
};

await test('EVAL02 sampling: 360 parents/480 children, 36 strata, ten distinct cases and paired balanced repetitions', () => {
  const cases = mainCases();
  const before = JSON.stringify(cases);

  const units = selectReview(cases, 'main', 'fixed-before-outcomes');

  assert.equal(units.length, 360);
  assert.equal(
    units.reduce((sum, row) => sum + row.operations.length, 0),
    480,
  );
  assert.equal(JSON.stringify(cases), before);
  assert.deepEqual(units, selectReview([...cases].reverse(), 'main', 'fixed-before-outcomes'));

  for (const useCase of useCases) {
    for (const complexity of complexities) {
      for (const mode of modes) {
        const rows = units.filter(
          (row) => row.useCase === useCase && row.complexity === complexity && row.mode === mode,
        );

        assert.equal(rows.length, 10);
        assert.equal(new Set(rows.map((row) => row.caseId)).size, 10);
        for (let repetition = 1; repetition <= 5; repetition++) {
          assert.equal(rows.filter((row) => row.repetition === repetition).length, 2);
        }
      }
    }
  }

  for (const item of cases) {
    assert.equal(
      new Set(units.filter((row) => row.caseId === item.caseId).map((row) => row.repetition)).size,
      1,
    );
  }
});

await test('EVAL02 sampling rejects wrong split, missing quota, duplicate case and dropped onboarding child', () => {
  const cases = mainCases();
  const first = cases[0];

  assert.ok(first);

  assert.throws(() => selectReview(cases.slice(1), 'main', 'seed'));
  assert.throws(() => selectReview([...cases.slice(1), cases[1] ?? first], 'main', 'seed'));
  assert.throws(() => selectReview(cases, 'pilot', 'seed'));
  assert.throws(() =>
    selectReview(
      cases.map((row) =>
        row.useCase === 'ONBOARDING' ? { ...row, operations: ['normalize'] } : row,
      ),
      'main',
      'seed',
    ),
  );
  assert.throws(() => selectReview(cases, 'main', ''));
});

await test('EVAL02 blinding needs private secret, conceals identity in IDs and changes with secret', () => {
  const units = selectReview(mainCases(), 'main', 'seed');

  const mapping = blindReview(units, 'a'.repeat(64));

  assert.equal(new Set(mapping.map((row) => row.reviewId)).size, 360);
  assert.ok(mapping.every((row) => /^[a-f0-9]{64}$/.test(row.reviewId)));
  assert.deepEqual(mapping, blindReview(units, 'a'.repeat(64)));
  assert.notDeepEqual(
    mapping.map((row) => row.reviewId),
    blindReview(units, 'b'.repeat(64)).map((row) => row.reviewId),
  );
  assert.throws(() => blindReview(units, 'public-seed'));
  assert.throws(() => blindReview([...units, ...units], 'a'.repeat(64)));
});

await test('EVAL02 ICC matches hand calculation 10/13 and penalizes constant rater bias', () => {
  const biased = [0, 0.25, 0.5, 0.75].map((human) => ({ human, judge: human + 0.25 }));

  const result = absoluteAgreement(biased);

  assert.ok(result.value !== null);
  assert.ok(Math.abs(result.value - 10 / 13) < 1e-12);
  assert.ok(Math.abs((result.meanSquares?.rows ?? 0) - 5 / 24) < 1e-12);
  assert.equal(result.meanSquares?.columns, 1 / 8);
  assert.equal(result.meanSquares.error, 0);
  assert.equal(absoluteAgreement(biased.map((row) => ({ ...row, judge: row.human }))).value, 1);
});

await test('EVAL02 ICC preserves finite negatives, constant/insufficient => NE, invalid ratings rejected', () => {
  const negative = absoluteAgreement(
    [0, 0.25, 0.5, 1].map((human) => ({ human, judge: 1 - human })),
  );

  assert.ok(negative.value !== null && negative.value < 0);
  assert.equal(absoluteAgreement([]).value, null);
  assert.equal(absoluteAgreement([{ human: 1, judge: 1 }]).reason, 'INSUFFICIENT_PAIRS');
  assert.equal(
    absoluteAgreement([
      { human: 1, judge: 1 },
      { human: 1, judge: 1 },
    ]).value,
    null,
  );
  assert.equal(
    absoluteAgreement([
      { human: 0.5, judge: 1 },
      { human: 0.5, judge: 1 },
    ]).value,
    null,
  );
  assert.throws(() => absoluteAgreement([{ human: NaN, judge: 1 }]));
  assert.throws(() => absoluteAgreement([{ human: 0, judge: 2 }]));
});

await test('EVAL02 cluster bootstrap deterministic, preserves paired modes, reports missing without semantic zero', () => {
  const rows = agreementRows().flatMap((row) =>
    modes.map((mode) => ({ ...row, mode, unitId: `${row.unitId}/${mode}` })),
  );
  const missing: AgreementRow = {
    unitId: 'missing',
    caseId: 'missing',
    mode: 'LLM_ONLY',
    repetition: 1,
    stratum: 'A',
    human: absent('EXPECTED_REJECTION', 'NOT_APPLICABLE'),
    judge: absent('OUTPUT_MISSING'),
  };
  const options = { seed: 'fixed', bootstrapReplicates: 200 };

  const report = agreementReport([...rows, missing], options);

  assert.equal(report.point.value, 1);
  assert.equal(report.completePairs, 24);
  assert.equal(report.scheduledUnits, 25);
  assert.equal(report.excludedUnits, 1);
  assert.deepEqual(report.missing, { human: 1, judge: 1, notApplicable: 1, notEvaluable: 1 });
  assert.deepEqual(report.bootstrap.interval, [1, 1]);
  assert.equal(report.meanJudgeMinusHuman, 0);
  assert.equal(report.finalCalibrationApproved, false);
  assert.deepEqual(report, agreementReport([...rows, missing], options));
});

await test('EVAL02 bootstrap undefined draws remain counted; CI withheld and no calibration approval', () => {
  const rows: AgreementRow[] = [
    {
      unitId: 'a',
      caseId: 'a',
      mode: 'LLM_ONLY',
      repetition: 1,
      stratum: 'one',
      human: measured(0),
      judge: measured(0),
    },
    {
      unitId: 'b',
      caseId: 'b',
      mode: 'LLM_ONLY',
      repetition: 1,
      stratum: 'one',
      human: measured(1),
      judge: measured(1),
    },
  ];

  const report = agreementReport(rows, { seed: 'fixed', bootstrapReplicates: 200 });

  assert.equal(report.point.value, 1);
  assert.ok(report.bootstrap.undefined > 0);
  assert.equal(report.bootstrap.valid + report.bootstrap.undefined, 200);
  assert.equal(report.bootstrap.interval, null);
  assert.equal(
    agreementReport([], { seed: 'fixed', bootstrapReplicates: 200 }).pointMeetsThreshold,
    null,
  );

  const first = rows[0];

  assert.ok(first);

  assert.throws(() =>
    agreementReport([...rows, first], {
      seed: 'fixed',
      bootstrapReplicates: 200,
    }),
  );
  assert.throws(() => agreementReport(rows, { seed: 'fixed', bootstrapReplicates: 1 }));
});

await test('EVAL02 rating source isolation rejects evaluator-only/selected evidence for LLM_ONLY', () => {
  const raw = assessment();

  const result = deriveJudgeRatings(raw, scoringContext);

  assert.equal(result.components.faithfulness.value, 1);
  assert.equal(result.composite.value, 1);
  assert.equal(result.calibrationApproved, false);
  assert.throws(() =>
    deriveJudgeRatings(raw, {
      ...scoringContext,
      suppliedEvidence: [{ id: 'domain-note', origin: 'SELECTED_CONTEXT' }],
    }),
  );
  assert.throws(() =>
    deriveJudgeRatings(raw, {
      ...scoringContext,
      suppliedEvidence: [{ id: 'secret-answer-key', origin: 'DOMAIN_INPUT' }],
    }),
  );
  assert.throws(() => deriveJudgeRatings({ ...raw, mode: 'ADAPTIVE' }, scoringContext));
});

await test('EVAL02 claim counts determine faithfulness; empty claims NE and normalize difficulty N/A', () => {
  const raw = assessment();
  const empty = {
    ...raw,
    claims: [],
    ratings: { ...raw.ratings, faithfulness: absent('NO_VERIFIABLE_CLAIMS') },
  };

  const result = deriveJudgeRatings(empty, scoringContext);

  assert.equal(result.components.faithfulness.value, null);
  assert.equal(result.composite.status, 'NOT_EVALUABLE');
  assert.throws(() => deriveJudgeRatings({ ...empty, ratings: raw.ratings }, scoringContext));
  assert.throws(() => deriveJudgeRatings(raw, { ...scoringContext, operation: 'normalize' }));

  const normalize = deriveJudgeRatings(
    {
      ...raw,
      ratings: {
        ...raw.ratings,
        difficulty_fit: absent('NORMALIZE_DIFFICULTY_NA', 'NOT_APPLICABLE'),
      },
    },
    { ...scoringContext, operation: 'normalize' },
  );

  assert.equal(normalize.composite.status, 'NOT_APPLICABLE');
});

await test('EVAL02 strict judge output rejects malformed claims/rating and failures never become semantic zero', () => {
  const raw = assessment();

  for (const value of [
    { ...raw, claims: [...raw.claims, ...raw.claims] },
    { ...raw, claims: raw.claims.map((row) => ({ ...row, suppliedEvidenceIds: [] })) },
    { ...raw, ratings: { ...raw.ratings, answer_correctness: measured(0.7) } },
    { ...raw, ratings: { ...raw.ratings, answer_correctness: measured(80) } },
    { ...raw, rationale: {} },
  ]) {
    assert.throws(() => deriveJudgeRatings(value, scoringContext));
  }

  assert.equal(
    deriveJudgeRatings(raw, { ...scoringContext, outcome: 'TIMEOUT' }).composite.status,
    'NOT_EVALUABLE',
  );
  assert.equal(
    deriveJudgeRatings(raw, { ...scoringContext, outcome: 'EXPECTED_REJECTION' }).composite.status,
    'NOT_APPLICABLE',
  );
  assert.ok(
    Object.values(pendingRatings()).every(
      (row) => row.status === 'NOT_EVALUABLE' && row.value === null,
    ),
  );
});

await test('EVAL02 actual DS01 v4 preparation retains all24 cases/72 parents/96 children with private mapping', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'eval02-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const out = join(directory, 'pilot');
  await verifyBindings();
  const pilot = await loadPilot();

  const result = await preparePilot(out);
  const human = await readFile(join(out, 'human/rating-sheet.json'), 'utf8');
  const mapping = await readFile(join(out, 'private/identity-key.json'), 'utf8');

  assert.equal(pilot.cases.length, 24);
  assert.equal(result.parentUnits, 72);
  assert.equal(result.childSlots, 96);
  assert.equal(result.observedOutputs, 0);
  assert.equal(result.providerCalls, 0);
  assert.equal(result.instrumentApproval, 'APPROVED_FOR_PILOT');
  assert.equal(result.approvedCases, 24);
  assert.equal(result.finalCalibrationApproved, false);
  assert.equal(result.pilotRunAuthorized, false);
  assert.equal(result.paidExecutionAuthorized, false);
  assert.doesNotMatch(
    human,
    /pilot-00|ADAPTIVE|SINGLE_STAGE|LLM_ONLY|expected_route|complexity|secret|judge/,
  );
  assert.match(mapping, /pilot-008/);
  assert.match(mapping, /pilot-024/);
  await assert.rejects(preparePilot(out), { code: 'EEXIST' });
});

await test('Pilot instrument approval rejects incomplete review and execution authorization', async () => {
  const protocol: unknown = JSON.parse(
    await readFile('research/evaluation/eval-02-v1/protocol.json', 'utf8'),
  );
  const review = JSON.parse(await readFile('research/datasets/ds-01-v4/review.json', 'utf8')) as {
    cases: { decision: string }[];
  };
  const pilot = await loadPilot();
  const ids = pilot.cases.map((row) => row.case_id);

  const complete = pilotReadiness(protocol, review, ids);
  const incomplete = structuredClone(review);
  incomplete.cases.pop();

  assert.equal(complete.instrumentApproval, 'APPROVED_FOR_PILOT');
  assert.throws(() => pilotReadiness(protocol, incomplete, ids));

  const unapproved = structuredClone(review);
  const first = unapproved.cases[0];

  assert.ok(first);

  first.decision = 'NEEDS_REVISION';

  assert.throws(() => pilotReadiness(protocol, unapproved, ids));
  assert.throws(() =>
    pilotReadiness({ ...(protocol as object), paidExecutionAuthorized: true }, review, ids),
  );
  assert.throws(() =>
    pilotReadiness({ ...(protocol as object), humanValidation: true }, review, ids),
  );
});

await test('EVAL02 CLI computes synthetic ICC but rejects main data, stale bindings and overwrites', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'eval02-cli-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const original: unknown = JSON.parse(
    await readFile('research/evaluation/eval-02-v1/icc-example-input.json', 'utf8'),
  );

  assert.ok(original && typeof original === 'object' && !Array.isArray(original));

  const input = join(directory, 'input.json');
  const output = join(directory, 'output.json');
  const run = () =>
    spawnSync(process.execPath, ['--import', 'tsx', 'tools/eval-02/cli.ts', 'icc', input, output], {
      encoding: 'utf8',
      timeout: 15000,
    });
  await writeFile(input, JSON.stringify(original));

  const success = run();

  assert.equal(success.status, 0, success.stderr);

  const saved = await readFile(output, 'utf8');

  assert.match(saved, /COMPUTATIONAL_REPORT_NOT_RESEARCHER_SIGNOFF/);
  assert.match(saved, /"provenance": "SYNTHETIC_TEST"/);
  assert.match(saved, /"finalCalibrationApproved": false/);
  assert.equal(run().status, 1);

  await rm(output);

  for (const changes of [
    { phase: 'MAIN_AUDIT' },
    { datasetSha256: 'a'.repeat(64) },
    { humanFrozenBeforeJudgeDisclosure: false },
    { rubricSha256: 'b'.repeat(64) },
    { metric: 'Q', operation: 'generate' },
  ]) {
    await writeFile(input, JSON.stringify({ ...original, ...changes }));
    const failure = run();

    assert.equal(failure.status, 1);
    await assert.rejects(readFile(output), { code: 'ENOENT' });
  }
});

await test('Corpus amendment preserves approved evaluator settings and the original researcher decision', async () => {
  const normalize = (raw: unknown) => {
    assert.ok(
      raw &&
        typeof raw === 'object' &&
        'researcherDecision' in raw &&
        raw.researcherDecision &&
        typeof raw.researcherDecision === 'object',
    );

    const copy = structuredClone(raw);
    const decision = copy.researcherDecision;

    assert.ok(decision && typeof decision === 'object');

    Reflect.deleteProperty(copy, 'datasetVersion');
    Reflect.deleteProperty(copy, 'corpusBindingAmendment');
    Reflect.deleteProperty(decision, 'instrumentBindings');

    return copy;
  };
  const prior: unknown = JSON.parse(
    await readFile('research/experiments/exp-00-v1/prior-ds01-v2/eval02-protocol.json', 'utf8'),
  );
  const active: unknown = JSON.parse(
    await readFile(
      'research/datasets/ds-01-v3/history/before-review-20261212/eval02-protocol.json',
      'utf8',
    ),
  );

  assert.deepEqual(normalize(active), normalize(prior));
});

await test('V4 activation preserves original instrument approval and method, with separate dataset binding', async () => {
  const prior = JSON.parse(
    await readFile(
      'research/evaluation/eval-02-v1/history/before-v4-binding-20261212/protocol.json',
      'utf8',
    ),
  ) as Record<string, unknown>;
  const active = JSON.parse(
    await readFile('research/evaluation/eval-02-v1/protocol.json', 'utf8'),
  ) as Record<string, unknown>;
  const restored = structuredClone(active);

  restored.status = prior.status;
  restored.datasetVersion = prior.datasetVersion;
  delete restored.datasetBindingAmendment;

  assert.deepEqual(restored, prior);
  assert.equal(active.datasetVersion, 'ds-01-pilot-v4');
  assert.equal(active.status, 'APPROVED_FOR_PILOT_CALIBRATION_PENDING');
  assert.deepEqual(active.researcherDecision, prior.researcherDecision);
  assert.equal(active.paidExecutionAuthorized, false);
});
