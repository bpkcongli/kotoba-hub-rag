import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import type { Metric } from '@eval/metric';
import { qualityComponents, validateRating, type Ratings } from '@eval/quality';
import { analyzeCalibration, type CalibrationUnit } from '@eval02/calibration-analysis';
import { agreementReport } from '@eval02/icc';
import { hash, readJson } from '@eval02/package';
import { analyzeQ3Agreement } from '../exp-02/q3-agreement.ts';
import { array, object, text } from '../exp-03-human-review/sources.ts';
import { analyzeMain } from '../exp-03-scoring/analysis.ts';
import { writeJson } from '../exp-03-scoring/export.ts';
import { componentEligibility, judgeEligibility } from '../exp-03-scoring/policy.ts';

export const cohortIds = ['exp-03-judge-chatgpt-login-v1', 'exp-03-judge-orbit-v1'] as const;
const latest =
  'research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220/audit';
const scoring = 'artifacts/exp-03/exp-03-main-v1-scoring-batch24-orbit-20261220';
const frozen = 'artifacts/exp-03/exp-03-main-v1-human-frozen-20261219';
const seed = 'eval-02-v1-icc-bootstrap-proposed-20261130';

function member<T extends string>(value: unknown, allowed: readonly T[]): T {
  const found = allowed.find((entry) => entry === value);

  assert.ok(found !== undefined, `Unsupported value: ${String(value)}`);

  return found;
}

function nullableNumber(value: unknown): number | null {
  assert.ok(value === null || (typeof value === 'number' && Number.isFinite(value)));

  return value;
}

function metric(raw: unknown): Metric {
  const row = object(raw);

  assert.ok(row.reason === null || typeof row.reason === 'string');

  const result = {
    status: member(row.status, ['OK', 'NOT_APPLICABLE', 'NOT_EVALUABLE']),
    value: nullableNumber(row.value),
    numerator: nullableNumber(row.numerator),
    denominator: nullableNumber(row.denominator),
    reason: row.reason,
  };

  validateRating(result);

  return result;
}

function ratings(raw: unknown): Ratings {
  const row = object(raw);

  assert.deepEqual(Object.keys(row).sort(), [...qualityComponents].sort());

  return {
    faithfulness: metric(row.faithfulness),
    answer_correctness: metric(row.answer_correctness),
    target_skill_adherence: metric(row.target_skill_adherence),
    difficulty_fit: metric(row.difficulty_fit),
    response_relevancy: metric(row.response_relevancy),
    profile_alignment: metric(row.profile_alignment),
    syllabus_compliance: metric(row.syllabus_compliance),
  };
}

export function parseUnits(raw: unknown): CalibrationUnit[] {
  return array(raw).map((value) => {
    const row = object(value);

    assert.ok(typeof row.repetition === 'number' && Number.isSafeInteger(row.repetition));
    assert.ok(row.repetition >= 1 && row.repetition <= 5);

    return {
      reviewId: text(row.reviewId),
      caseId: text(row.caseId),
      mode: member(row.mode, ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE']),
      repetition: row.repetition,
      operation: member(row.operation, ['generate', 'evaluate', 'normalize', 'recommend']),
      outcome: member(row.outcome, ['DOMAIN_VALID_SUCCESS', 'FAILED']),
      stratum: text(row.stratum),
      locale: text(row.locale),
      level: text(row.level),
      human: ratings(row.human),
      judge: ratings(row.judge),
    };
  });
}

export function poolingDecision(raw: unknown) {
  const row = object(raw);

  assert.equal(row.schemaVersion, 'exp-03-provider-equivalence-assumption-v1');
  assert.equal(row.scope, 'POOL_EXISTING_JUDGE_COHORTS_FOR_MAIN_HUMAN_AGREEMENT_AUDIT');
  assert.equal(row.basis, 'RESEARCHER_ACCEPTED_MODEL_ALIAS_AND_REASONING_EQUIVALENCE_ASSUMPTION');
  assert.equal(row.accepted, true);
  assert.equal(row.empiricalProviderEquivalenceVerified, false);
  assert.equal(row.postMainAnalysisAmendment, true);
  assert.equal(row.pooledMainIccComputedAtDecision, false);
  assert.equal(row.model, 'gpt-6.1-sol');
  assert.equal(row.reasoningEffort, 'medium');
  assert.deepEqual(array(row.judgeCohortIds).sort(), [...cohortIds].sort());
  assert.equal(row.threshold, 0.75);
  assert.equal(row.bootstrapReplicates, 10000);
  assert.equal(row.bootstrapSeed, seed);
  assert.equal(row.preserveFrozenManualAllOrNe, true);
  assert.equal(row.preserveCompositeFallback, 'ENTIRE_ENDPOINT_MANUAL_OR_NE');
  assert.equal(row.noProviderSelectionByScore, true);
  assert.equal(row.historicalAuditPreserved, true);
  assert.equal(row.providerCallsAuthorized, 0);
  assert.ok(text(row.instructionVerbatim).trim());
  assert.ok(Number.isFinite(Date.parse(text(row.recordedAt))));
  assert.ok(Date.parse(text(row.recordedAt)) <= Date.now());

  return row;
}

export function assertPooledScope(audit: Record<string, unknown>) {
  assert.equal(audit.sampleTerminalComplete, true);
  assert.equal(audit.sampledChildren, 480);
  assert.equal(audit.sampleTerminalChildren, 480);
  assert.deepEqual(Object.keys(object(audit.judgeCohorts)).sort(), [...cohortIds].sort());
  assert.deepEqual(audit.statuses, { SCORED: 2325, FAILED: 8, OUTPUT_UNAVAILABLE: 67 });
  assert.deepEqual(audit.sampleStatusCounts, { SCORED: 464, OUTPUT_UNAVAILABLE: 13, FAILED: 3 });
}

export function resolveGroups(
  groups: readonly Record<string, unknown>[],
  mainIcc: ReadonlyMap<string, number | null>,
) {
  return groups.map((group) => {
    const key = `${text(group.operation)}/${text(group.component)}`;

    assert.ok(mainIcc.has(key), `Missing main ICC: ${key}`);

    const icc = mainIcc.get(key) ?? null;
    const coverage = object(group.fullManualCoverage);

    assert.ok(typeof coverage.required === 'number' && typeof coverage.covered === 'number');

    return {
      ...group,
      operation: text(group.operation),
      component: text(group.component),
      mainAuditComplete: true,
      mainAuditICC: icc,
      decision: componentEligibility(
        text(group.source),
        { complete: true, icc },
        { required: coverage.required, covered: coverage.covered },
      ),
    };
  });
}

export async function runPooledAudit(decisionPath: string, directory: string) {
  const decision = poolingDecision(await readJson(decisionPath));
  const inputs = object(decision.inputs);

  for (const [path, expected] of Object.entries(inputs)) {
    assert.ok(resolve(path).startsWith(resolve('.') + '/'));
    assert.equal(hash(await readFile(path)), expected, `Decision input changed: ${path}`);
  }
  for (const name of ['analysis.json', 'judge-import.json', 'paired-units.json']) {
    assert.ok(`${latest}/${name}` in inputs, `Unbound audit input: ${name}`);
  }

  const target = resolve(directory);

  await mkdir(target, { mode: 0o700 });
  await analyzeMain(frozen, scoring, `${target}/strict-audit`);

  for (const name of ['analysis.json', 'judge-import.json', 'paired-units.json']) {
    const replayed = await readJson(`${target}/strict-audit/${name}`);
    const archived = await readJson(`${latest}/${name}`);

    if (name === 'analysis.json') {
      delete object(replayed).recordedAt;
      delete object(archived).recordedAt;
    }

    assert.deepEqual(replayed, archived, `Strict audit replay differs: ${name}`);
  }

  const original = object(await readJson(`${latest}/analysis.json`));

  assertPooledScope(original);
  assert.ok(Date.parse(text(decision.recordedAt)) > Date.parse(text(original.recordedAt)));

  const units = parseUnits(await readJson(`${target}/strict-audit/paired-units.json`));

  assert.equal(units.length, 480);
  assert.equal(new Set(units.map((unit) => unit.caseId)).size, 120);

  const protocol = object(await readJson('research/evaluation/eval-02-v2/protocol.json'));
  const ci = object(object(protocol.icc).ci);

  assert.equal(object(protocol.icc).threshold, 0.75);
  assert.equal(ci.replicates, 10000);
  assert.equal(ci.seed, seed);

  const options = { seed, bootstrapReplicates: 10000 };
  const analysis = analyzeCalibration(units, options);
  const q4 = agreementReport(
    analysis.parentQ.rows.filter((row) => !row.stratum.startsWith('ONBOARDING/')),
    options,
  );
  const q3 = analyzeQ3Agreement(units, options);
  const groups = resolveGroups(
    array(original.groups).map(object),
    new Map(
      analysis.groups.map((group) => [
        `${group.operation}/${group.metric}`,
        group.agreement.point.value,
      ]),
    ),
  );
  const report = {
    schemaVersion: 'exp-03-pooled-assumption-audit-v1',
    recordedAt: new Date().toISOString(),
    status: 'COMPUTED_UNDER_RESEARCHER_ACCEPTED_PROVIDER_EQUIVALENCE_ASSUMPTION',
    primaryAnalysisVersion: original.primaryAnalysisVersion,
    decision: { path: decisionPath, sha256: hash(await readFile(decisionPath)) },
    basis: decision.basis,
    empiricalProviderEquivalenceVerified: false,
    postMainAnalysisAmendment: true,
    strictAuditReplayIdenticalExceptRecordedAt: true,
    numericalAuditComplete: true,
    judgeCohorts: original.judgeCohorts,
    sampleStatusCounts: original.sampleStatusCounts,
    groups,
    compositeDecisions: {
      Q4: judgeEligibility({ complete: true, icc: q4.point.value }),
      Q3_ONBOARDING: judgeEligibility({ complete: true, icc: q3.parent.agreement.point.value }),
    },
    Q4: q4,
    Q3_ONBOARDING: q3,
    inputBindings: inputs,
    instrumentAnalysis: 'instrument-analysis.json',
    humanRaterId: original.humanRaterId,
    independentHumanBlindingClaimed: false,
    providerCalls: 0,
    newHumanRatings: 0,
    usage: null,
    costUsd: null,
    exp03Complete: false,
  };

  await writeJson(`${target}/instrument-analysis.json`, analysis);
  await writeJson(`${target}/analysis.json`, report);

  return {
    status: report.status,
    compositeDecisions: report.compositeDecisions,
    Q4: q4,
    Q3: q3.parent.agreement,
    groupDecisions: groups.map((group) => ({
      operation: group.operation,
      component: group.component,
      mainAuditICC: group.mainAuditICC,
      decision: group.decision,
    })),
    providerCalls: 0,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [decision, output, ...extra] = process.argv.slice(2);

  assert.ok(
    decision && output && extra.length === 0,
    'Gunakan pooled-audit.ts decision.json direktori-baru',
  );

  console.log(JSON.stringify(await runPooledAudit(decision, output), null, 2));
}
