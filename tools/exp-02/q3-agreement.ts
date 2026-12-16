import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { absent, mean, measured, unique, type Metric } from '@eval/metric';
import { evaluateQualityChild, validateRating } from '@eval/quality';
import type { CalibrationUnit } from '@eval02/calibration-analysis';
import { agreementReport, type AgreementRow } from '@eval02/icc';
import { replayFrozenV2 } from '@eval02/replay-v2';

export const q3Components = [
  'faithfulness',
  'answer_correctness',
  'target_skill_adherence',
] as const;

const requiredChildren = ['normalize', 'recommend'] as const;
const bootstrap = {
  seed: 'eval-02-v1-icc-bootstrap-proposed-20261130',
  bootstrapReplicates: 10000,
};

function aggregate(scores: readonly Metric[], reason: string): Metric {
  scores.forEach(validateRating);

  if (scores.some((score) => score.status === 'NOT_EVALUABLE')) {
    return absent(reason);
  }

  if (scores.some((score) => score.status === 'NOT_APPLICABLE')) {
    return absent(reason, 'NOT_APPLICABLE');
  }

  return measured(
    mean(
      scores.map((score) => {
        assert.notEqual(score.value, null);

        return score.value as number;
      }),
    ),
  );
}

export function analyzeQ3Agreement(
  input: readonly CalibrationUnit[],
  options: { readonly seed: string; readonly bootstrapReplicates: number } = bootstrap,
) {
  const selected = input.filter((unit) => unit.stratum.startsWith('ONBOARDING/'));

  unique(
    selected.map((unit) =>
      JSON.stringify([unit.caseId, unit.mode, unit.repetition, unit.operation]),
    ),
    'Q3 child',
  );
  unique(
    selected.map((unit) => `${unit.reviewId}/${unit.operation}`),
    'Q3 review child',
  );

  const metadata = new Map<string, string>();
  const children = selected.map((unit) => {
    assert.ok(requiredChildren.some((operation) => operation === unit.operation));
    assert.equal(unit.stratum.split('/').length, 2);

    const value = JSON.stringify([unit.stratum, unit.locale, unit.level]);
    const prior = metadata.get(unit.caseId);

    assert.ok(prior === undefined || prior === value, 'Metadata case Q3 tidak konsisten');

    metadata.set(unit.caseId, value);

    const score = (side: 'human' | 'judge') => {
      const { components } = evaluateQualityChild({
        ...unit,
        ratings: unit[side],
        evidenceBasis:
          unit.mode === 'LLM_ONLY' ? 'SUPPLIED_CONTEXT' : 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
      });

      return aggregate(
        q3Components.map((name) => components[name]),
        'Q3_COMPONENT_UNAVAILABLE',
      );
    };

    return {
      unitId: `${unit.reviewId}/${unit.operation}`,
      reviewId: unit.reviewId,
      caseId: unit.caseId,
      mode: unit.mode,
      repetition: unit.repetition,
      stratum: unit.stratum,
      operation: unit.operation,
      outcome: unit.outcome,
      sourceComponents: {
        human: Object.fromEntries(q3Components.map((name) => [name, unit.human[name]])),
        judge: Object.fromEntries(q3Components.map((name) => [name, unit.judge[name]])),
      },
      human: score('human'),
      judge: score('judge'),
    };
  });
  const parentKeys = [
    ...new Set(children.map((unit) => JSON.stringify([unit.caseId, unit.mode, unit.repetition]))),
  ];
  const parents: AgreementRow[] = parentKeys.map((key) => {
    const rows = children.filter(
      (unit) => JSON.stringify([unit.caseId, unit.mode, unit.repetition]) === key,
    );
    const first = rows[0];

    assert.ok(first);
    assert.ok(
      rows.every((row) => row.reviewId === first.reviewId),
      'Parent Q3 review ID berbeda',
    );

    const score = (side: 'human' | 'judge') =>
      aggregate(
        requiredChildren.map(
          (operation) =>
            rows.find((row) => row.operation === operation)?.[side] ??
            absent(`REQUIRED_CHILD_MISSING:${operation}`),
        ),
        'Q3_REQUIRED_CHILD_UNAVAILABLE',
      );

    return {
      unitId: first.reviewId,
      caseId: first.caseId,
      mode: first.mode,
      repetition: first.repetition,
      stratum: first.stratum,
      human: score('human'),
      judge: score('judge'),
    };
  });

  return {
    metric: 'Q3_ONBOARDING',
    formula: 'MEAN(Q3_NORMALIZE,Q3_RECOMMEND); EACH_CHILD_MEAN_OF_THREE_REQUIRED_COMPONENTS',
    completePairRule: 'ALL_SIX_COMPONENTS_OK_PER_RATER_BOTH_RATERS_REQUIRED',
    scheduledChildSlots: parents.length * 2,
    observedChildSlots: children.length,
    parent: { rows: parents, agreement: agreementReport(parents, options) },
    children: requiredChildren.map((operation) => {
      const rows = children.filter((row) => row.operation === operation);

      return { operation, rows, agreement: agreementReport(rows, options), diagnosticOnly: true };
    }),
    reliabilityAccepted: false,
    mainAggregationVerified: false,
    experimentFrozen: false,
    mainExecutionAuthorized: false,
    paidExecutionAuthorized: false,
  };
}

export async function computePilotQ3() {
  // Replay only reads frozen sessions and rebuilds their analysis in a temporary directory.
  const replay = await replayFrozenV2();
  const source = 'artifacts/eval-02/eval02b-v2-calibration-report-20261213/paired-units.json';
  const execution = 'research/evaluation/eval-02-v2/execution-20261213/manifest.json';
  const body = await readFile(source);
  const digest = (value: Uint8Array) => createHash('sha256').update(value).digest('hex');
  const manifest: unknown = JSON.parse(await readFile(execution, 'utf8'));

  assert.ok(typeof manifest === 'object' && manifest !== null && 'files' in manifest);

  const files = manifest.files;

  assert.ok(typeof files === 'object' && files !== null && source in files);
  assert.equal(digest(body), files[source]);

  // The full replay validates these exact serialized paired units against frozen human/judge data.
  const input = JSON.parse(body.toString('utf8')) as CalibrationUnit[];

  assert.equal(input.length, 96);
  assert.equal(new Set(input.map((row) => row.caseId)).size, 24);
  assert.ok(input.every((row) => row.repetition === 1));

  const analysis = analyzeQ3Agreement(input);

  assert.equal(analysis.observedChildSlots, 48);
  assert.equal(analysis.parent.rows.length, 24);
  assert.equal(analysis.parent.agreement.cases, 8);

  const paths = [
    source,
    execution,
    'artifacts/eval-02/eval02b-v2-calibration-report-20261213/analysis.json',
    'artifacts/eval-02/eval02b-v2-calibration-report-20261213/judge-import.json',
    'artifacts/eval-02/eval02b-v2-human-frozen-final-20261213/freeze.json',
    'artifacts/eval-02/eval02b-v2-human-frozen-final-20261213/rating-sheet.json',
    'research/evaluation/eval-02-v2/protocol.json',
    'research/evaluation/eval-02-v2/acceptance-20261213/decision.json',
    'docs/research/RES-03-exp-02-amendment.md',
    'tools/exp-02/q3-agreement.ts',
    'tools/exp-02/q3-agreement.test.ts',
    'tools/eval-02/icc.ts',
    'tools/eval-02/replay-v2.ts',
    'tools/eval-01/quality.ts',
    'tools/eval-01/metric.ts',
  ];
  const bindings: Record<string, string> = {};

  for (const path of paths) {
    bindings[path] = digest(await readFile(path));
  }

  return {
    schemaVersion: 'exp-02-q3-pilot-agreement-v1',
    task: 'EXP-02',
    status: 'COMPUTED_AWAITING_RESEARCHER_ACCEPTANCE',
    instrument: 'eval-02-v2',
    runtime: { node: process.version },
    pilot: { cases: 8, modes: 3, repetitions: 1, scheduledParents: 24, scheduledChildren: 48 },
    provenance: {
      human: 'ADR',
      humanExposedToV1JudgeScores: true,
      humanFrozenBeforeV2JudgeExecution: true,
      independentHumanValidation: false,
      replayStatus: replay.status,
      replaySessions: replay.requestsAndSessions,
      replayIdentical: replay.identical,
      bindings,
    },
    newExecution: { generatorRuns: 0, judgeRuns: 0, providerCalls: 0 },
    ...analysis,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const output = process.argv[2];

  assert.ok(output, 'Gunakan: node --import tsx tools/exp-02/q3-agreement.ts <output-baru.json>');

  const report = await computePilotQ3();

  await writeFile(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify(report.parent.agreement, null, 2));
}
