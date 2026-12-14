import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { absent } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import { analyzeCalibration, type CalibrationUnit } from '@eval02/calibration-analysis';
import { requiredFreezeBindings, verifyConsumerBindings } from '@eval02/consumer-bindings';
import { parseHumanSheet, validateHumanRatings } from '@eval02/human-rating';
import { codexPrompt, makeCodexRequest, validateCodexResponse } from '@eval02/judge';
import { codexSubmissionSchema, loadJudgeBundle } from '@eval02/judge-run';
import { hash, loadCalibrationSettings, readJson } from '@eval02/package';
import { materializeHumanReview } from '@eval02/rating-audit-review';
import { buildHumanImpactAudit, type AuditOverride } from '@eval02/rating-impact';
import { alignReviewPacket, realignmentRoot } from '@eval02/realignment';
import { Ajv } from 'ajv';

const policyPath = `${realignmentRoot}/human-rating-audit-policy.json`;
const basePath = 'artifacts/eval-02/eval02b-instrument-v2-preparation-20261213';
const auditPath = 'artifacts/eval-02/eval02b-v2-human-audit-20261213';

export function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw !== null && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

async function json(path: string) {
  return object(await readJson(path));
}

async function write(path: string, value: unknown) {
  await writeFile(path, JSON.stringify(value, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
}

async function checkFiles(directory: string, entries: Record<string, unknown>) {
  for (const [name, expected] of Object.entries(entries)) {
    assert.ok(!name.startsWith('/') && !name.split('/').includes('..'));
    assert.equal(hash(await readFile(resolve(directory, name))), expected, name);
  }
}

export async function loadV2() {
  const manifest = await json(`${realignmentRoot}/manifest.json`);
  const files = object(manifest.files);
  const staleTooling = [];

  await verifyConsumerBindings(`${realignmentRoot}/manifest.json`);

  for (const [path, expected] of Object.entries(files)) {
    const actual = hash(await readFile(path));

    if (actual !== expected) {
      staleTooling.push({ path, historicalExpected: expected, actual });
    }
  }

  const plan = await json(`${realignmentRoot}/preparation-plan.json`);
  await checkFiles('.', object(plan.protectedHistoricalFiles));

  const bindings = await json(`${basePath}/bindings.json`);
  await checkFiles(basePath, bindings);

  const policy = await json(policyPath);

  assert.equal(policy.targetBundle, basePath);
  assert.equal(policy.sourceRaterId, 'ADR');
  assert.equal(
    hash(await readFile(String(policy.sourceHumanSheet))),
    policy.sourceHumanSheetSha256,
  );

  const sourceBundle = await loadJudgeBundle(String(policy.sourceBundle));
  const source = parseHumanSheet(await readJson(String(policy.sourceHumanSheet)));
  validateHumanRatings(
    source,
    await readJson(`${String(policy.sourceBundle)}/human/rating-sheet.json`),
    sourceBundle,
  );

  const template = parseHumanSheet(await readJson(`${basePath}/human/rating-sheet.json`));
  const privateKey = await json(`${basePath}/private/identity-key.json`);

  assert.ok(Array.isArray(privateKey.mapping));

  const mapping = privateKey.mapping.map((raw: unknown) => {
    const row = object(raw);
    const prior = sourceBundle.identity.find(
      (item) =>
        item.caseId === row.caseId &&
        item.mode === row.mode &&
        item.operation === row.operation &&
        item.repetition === row.repetition,
    );

    assert.ok(prior && prior.outcome === row.outcome && typeof row.reviewId === 'string');

    return { ...prior, reviewId: row.reviewId };
  });

  assert.equal(mapping.length, 96);
  assert.equal(new Set(mapping.map((row) => `${row.reviewId}-${row.operation}`)).size, 96);

  const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);
  const pairs = mapping.map((row) => {
    const prior = sourceBundle.identity.find(
      (item) =>
        item.caseId === row.caseId && item.mode === row.mode && item.operation === row.operation,
    );

    assert.ok(prior);

    return {
      sourceReviewId: prior.reviewId,
      targetReviewId: row.reviewId,
      operation: row.operation,
    };
  });
  const targetPackets = template.reviews.flatMap((review) =>
    review.children.flatMap((child) => (child.packet ? [child.packet] : [])),
  );
  const storedPackets = await json(`${basePath}/judge/packets.json`);

  assert.deepEqual(storedPackets.packets, targetPackets);

  for (const packet of targetPackets) {
    const pair = pairs.find(
      (row) => row.targetReviewId === packet.reviewId && row.operation === packet.operation,
    );
    const prior = sourceBundle.requests.find(
      (row) =>
        row.packet.reviewId === pair?.sourceReviewId && row.packet.operation === packet.operation,
    );

    assert.ok(prior);
    assert.deepEqual(packet, {
      ...alignReviewPacket(prior.packet, overlay),
      reviewId: packet.reviewId,
    });
  }

  assert.ok(Array.isArray(policy.overrides));

  const overrides: AuditOverride[] = policy.overrides.map((raw: unknown) => {
    const row = object(raw);

    assert.equal(row.operation, 'generate');
    assert.equal(row.component, 'answer_correctness');
    assert.equal(row.category, 'REVISE');
    assert.ok(
      ['sourceReviewId', 'ruleId', 'sourceRationaleSha256', 'reason'].every(
        (key) => typeof row[key] === 'string',
      ),
    );

    return {
      sourceReviewId: String(row.sourceReviewId),
      operation: 'generate',
      component: 'answer_correctness',
      category: 'REVISE',
      ruleId: String(row.ruleId),
      sourceRationaleSha256: String(row.sourceRationaleSha256),
      reason: String(row.reason),
    };
  });
  const audit = buildHumanImpactAudit(source, template, pairs, overlay, overrides);
  const storedAudit = await json(`${auditPath}/human/audit.json`);

  assert.deepEqual(audit.rows, storedAudit.rows);

  const requestBindings = {
    judgeConfigSha256: hash(await readFile(`${realignmentRoot}/judge-config.json`)),
    promptSha256: hash(await readFile(`${realignmentRoot}/judge-prompt.txt`)),
    rubricSha256: hash(await readFile(`${realignmentRoot}/rubric.json`)),
  };
  const requests = targetPackets.map((packet) => makeCodexRequest(packet, requestBindings));

  assert.deepEqual(await readJson(`${basePath}/judge/requests.json`), requests);

  return {
    template,
    audit,
    requests,
    identity: mapping,
    summary: { provenance: template.provenance },
    staleTooling,
    prompt: await readFile(`${realignmentRoot}/judge-prompt.txt`, 'utf8'),
    rubric: await readJson(`${realignmentRoot}/rubric.json`),
  };
}

export async function freezeV2(directory: string) {
  const loaded = await loadV2();
  const decisionsPath = `${auditPath}/human/working/review-decisions.json`;
  const workingPath = `${auditPath}/human/working/rating-sheet.json`;
  const decisions = await json(decisionsPath);
  const rawWorking = await readJson(workingPath);
  const working = object(structuredClone(rawWorking));

  assert.ok(Array.isArray(working.reviews));

  let blankNotesNormalized = 0;

  for (const rawReview of working.reviews) {
    const review = object(rawReview);

    assert.ok(Array.isArray(review.children));

    for (const rawChild of review.children) {
      const child = object(rawChild);

      if (child.notes === null) {
        child.notes = '';
        blankNotesNormalized += 1;
      }
    }
  }

  const result = materializeHumanReview(
    working,
    loaded.template,
    loaded.audit.rows,
    loaded.audit.sourceAssessments,
    decisions,
    'ADR',
  );
  const recordedAt = new Date().toISOString();

  assert.ok(
    typeof decisions.reviewedAt === 'string' &&
      Date.parse(decisions.reviewedAt) <= Date.parse(recordedAt),
  );

  const frozen = { ...result.sheet, frozenAt: recordedAt };
  const validated = validateHumanRatings(frozen, loaded.template, loaded);

  assert.equal(validated.observedAssessments, 87);

  const target = resolve(directory);
  await mkdir(target, { mode: 0o700 });
  await write(`${target}/original-working-rating-sheet.json`, rawWorking);
  await write(`${target}/source-rating-sheet.json`, result.sheet);
  await write(`${target}/rating-sheet.json`, frozen);
  await write(`${target}/review-provenance.json`, result.provenance);

  const filePaths = [...requiredFreezeBindings, ...loaded.staleTooling.map((row) => row.path)];
  const files: Record<string, string> = {};

  for (const path of filePaths) {
    files[path] = hash(await readFile(path));
  }

  const freeze = {
    schemaVersion: 'eval-02b-human-freeze-v2',
    recordedAt,
    status: 'FROZEN_BEFORE_V2_JUDGE_EXECUTION',
    humanRaterId: 'ADR',
    reviewApprovedAt: decisions.reviewedAt,
    exposure: 'POST_DISCLOSURE_RECALIBRATION_V1',
    humanFrozenBeforeV2JudgeDisclosure: true,
    attestationSource: 'EXPLICIT_USER_CONFIRMATION_IN_CHAT',
    frozenSheet: `${target}/rating-sheet.json`,
    frozenSheetSha256: hash(await readFile(`${target}/rating-sheet.json`)),
    reviewedSourceSha256: hash(await readFile(`${target}/source-rating-sheet.json`)),
    blankNotesNormalized,
    normalization: 'NULL_OPTIONAL_NOTES_TO_EMPTY_STRING_ONLY_NO_RATING_CHANGES',
    scheduledChildren: 96,
    observedAssessments: 87,
    unavailableChildren: 9,
    historicalManifestToolingMismatches: loaded.staleTooling,
    historicalManifestModified: false,
    files,
    finalCalibrationApproved: false,
    mainFreezeReady: false,
  };
  await write(`${target}/freeze.json`, freeze);

  return freeze;
}

export async function verifyFrozenV2(directory: string) {
  const loaded = await loadV2();
  const freeze = await json(`${directory}/freeze.json`);

  assert.equal(freeze.schemaVersion, 'eval-02b-human-freeze-v2');
  assert.equal(freeze.humanFrozenBeforeV2JudgeDisclosure, true);

  await verifyConsumerBindings(`${directory}/freeze.json`, { allowNewFreeze: true });

  assert.equal(hash(await readFile(String(freeze.frozenSheet))), freeze.frozenSheetSha256);
  assert.equal(
    hash(await readFile(`${directory}/source-rating-sheet.json`)),
    freeze.reviewedSourceSha256,
  );

  const human = validateHumanRatings(
    await readJson(String(freeze.frozenSheet)),
    loaded.template,
    loaded,
  );

  assert.equal(human.sheet.frozenAt, freeze.recordedAt);
  assert.deepEqual(human.sheet, {
    ...object(await readJson(`${directory}/source-rating-sheet.json`)),
    frozenAt: freeze.recordedAt,
  });

  const working = object(await readJson(`${directory}/original-working-rating-sheet.json`));

  assert.deepEqual(working, await readJson(`${auditPath}/human/working/rating-sheet.json`));
  assert.ok(Array.isArray(working.reviews));

  let normalizedNotes = 0;

  for (const rawReview of working.reviews) {
    const review = object(rawReview);

    assert.ok(Array.isArray(review.children));

    for (const rawChild of review.children) {
      const child = object(rawChild);

      if (child.notes === null) {
        child.notes = '';
        normalizedNotes += 1;
      }
    }
  }

  const materialized = materializeHumanReview(
    working,
    loaded.template,
    loaded.audit.rows,
    loaded.audit.sourceAssessments,
    await readJson(`${auditPath}/human/working/review-decisions.json`),
    'ADR',
  );

  assert.equal(normalizedNotes, freeze.blankNotesNormalized);
  assert.deepEqual(materialized.sheet, await readJson(`${directory}/source-rating-sheet.json`));
  assert.deepEqual(materialized.provenance, await readJson(`${directory}/review-provenance.json`));

  return { loaded, freeze, human };
}

export async function exportV2(frozenDirectory: string, directory: string) {
  const { loaded, freeze } = await verifyFrozenV2(frozenDirectory);
  const target = resolve(directory);
  await mkdir(target, { mode: 0o700 });

  const files: Record<string, string> = {};

  for (const request of loaded.requests) {
    await mkdir(`${target}/${request.taskId}`, { mode: 0o700 });
    const name = `${request.taskId}/prompt.txt`;
    const body = codexPrompt(request, loaded.prompt, loaded.rubric);

    await writeFile(`${target}/${name}`, body, { flag: 'wx', mode: 0o600 });
    files[name] = hash(body);
    await write(`${target}/${request.taskId}/request.json`, request);
    files[`${request.taskId}/request.json`] = hash(
      await readFile(`${target}/${request.taskId}/request.json`),
    );
  }

  const manifest = {
    schemaVersion: 'eval-02b-codex-export-v2',
    instrumentVersion: 'eval-02-v2',
    recordedAt: new Date().toISOString(),
    frozenAt: freeze.recordedAt,
    humanFreezeSha256: hash(await readFile(`${frozenDirectory}/freeze.json`)),
    maximumSessions: 87,
    maximumConcurrentSessions: 3,
    operatorRetries: 0,
    model: 'gpt-6.1-sol',
    reasoningEffort: 'medium',
    modelFallback: false,
    tasks: loaded.requests.map(({ taskId, requestSha256 }) => ({ taskId, requestSha256 })),
    files,
    usage: null,
    costUsd: null,
  };
  await write(`${target}/manifest.json`, manifest);

  return manifest;
}

const validateSubmission = new Ajv({ strict: true, allErrors: true }).compile(
  codexSubmissionSchema,
);

export function validateV2Submissions(
  raw: unknown,
  requests: readonly { readonly taskId: string; readonly requestSha256: string }[],
) {
  assert.ok(validateSubmission(raw), 'Submission schema tidak valid');

  const submissions = object(raw);

  assert.equal(submissions.provenance, 'OBSERVED_OUTPUTS');
  assert.ok(Array.isArray(submissions.submissions));

  const rows = submissions.submissions.map((row: unknown) => object(row));

  assert.equal(new Set(rows.map((row) => row.taskId)).size, rows.length);

  const sessions = rows.flatMap((row) =>
    row.session ? [object(row.session).sessionReference] : [],
  );

  assert.equal(new Set(sessions).size, sessions.length, 'Sesi judge berulang');

  for (const row of rows) {
    const request = requests.find((request) => request.taskId === row.taskId);

    assert.ok(request && request.requestSha256 === row.requestSha256);
    assert.ok(
      row.status === 'SCORED'
        ? row.session !== null && row.response !== null
        : row.response === null,
    );
    assert.ok(row.status !== 'NOT_EXECUTED' || row.session === null);
  }

  return { rows, sessions };
}

export async function analyzeV2(
  frozenDirectory: string,
  exportDirectory: string,
  submissionsPath: string,
  directory: string,
) {
  const { loaded, freeze, human } = await verifyFrozenV2(frozenDirectory);
  const exported = await json(`${exportDirectory}/manifest.json`);

  assert.equal(exported.schemaVersion, 'eval-02b-codex-export-v2');
  assert.equal(exported.humanFreezeSha256, hash(await readFile(`${frozenDirectory}/freeze.json`)));
  assert.deepEqual(
    exported.tasks,
    loaded.requests.map(({ taskId, requestSha256 }) => ({ taskId, requestSha256 })),
  );

  await checkFiles(exportDirectory, object(exported.files));

  for (const request of loaded.requests) {
    assert.equal(
      await readFile(`${exportDirectory}/${request.taskId}/prompt.txt`, 'utf8'),
      codexPrompt(request, loaded.prompt, loaded.rubric),
    );
    assert.deepEqual(await readJson(`${exportDirectory}/${request.taskId}/request.json`), request);
  }

  const { rows, sessions } = validateV2Submissions(
    await readJson(submissionsPath),
    loaded.requests,
  );

  const imported = loaded.identity.map((identity) => {
    const taskId = `${identity.reviewId}-${identity.operation}`;
    const request = loaded.requests.find((row) => row.taskId === taskId);
    const submission = rows.find((row) => row.taskId === taskId);
    let status = request
      ? typeof submission?.status === 'string'
        ? submission.status
        : 'NOT_IMPORTED'
      : 'OUTPUT_UNAVAILABLE';
    let validationError: string | null = null;
    let quality: ReturnType<typeof validateCodexResponse> | null = null;

    if (request && submission?.status === 'SCORED') {
      try {
        quality = validateCodexResponse(submission.response, request, identity);
      } catch (error) {
        status = 'INVALID_RESPONSE';
        validationError = error instanceof Error ? error.message : 'Invalid assessment';
      }
    }

    const ratings =
      quality?.components ??
      (Object.fromEntries(
        qualityComponents.map((name) => [
          name,
          absent(
            identity.outcome === 'EXPECTED_REJECTION' ? 'EXPECTED_REJECTION' : `JUDGE_${status}`,
            identity.outcome === 'EXPECTED_REJECTION' ? 'NOT_APPLICABLE' : 'NOT_EVALUABLE',
          ),
        ]),
      ) as Ratings);

    return { ...identity, taskId, status, validationError, ratings, quality };
  });

  const dataset = await json('research/datasets/ds-01-v4/pilot.json');

  assert.ok(Array.isArray(dataset.cases));

  const cases = dataset.cases.map((row: unknown) => object(row));
  const units: CalibrationUnit[] = human.results.map((row) => {
    const judge = imported.find(
      (item) => item.reviewId === row.reviewId && item.operation === row.operation,
    );
    const entry = cases.find((item) => item.case_id === row.caseId);

    assert.ok(judge && entry);

    const metadata = object(entry.evaluation);

    return {
      ...row,
      stratum: `${String(metadata.use_case)}/${String(metadata.complexity)}`,
      locale: String(metadata.locale),
      level: String(metadata.level),
      human: row.ratings,
      judge: judge.ratings,
    };
  });
  const settings = await loadCalibrationSettings();
  const analysis = analyzeCalibration(units, {
    seed: settings.bootstrapSeed,
    bootstrapReplicates: settings.bootstrapReplicates,
  });
  const report = {
    recordedAt: new Date().toISOString(),
    instrumentVersion: 'eval-02-v2',
    phase: 'PILOT_POST_DISCLOSURE_RECALIBRATION',
    human: {
      rater: 'ADR',
      frozenAt: freeze.recordedAt,
      observedAssessments: human.observedAssessments,
      exposedToV1JudgeScores: true,
      frozenBeforeV2JudgeExecution: true,
    },
    judge: {
      model: 'gpt-6.1-sol',
      reasoningEffort: 'medium',
      recordedSessions: sessions.length,
      acceptedAssessments: imported.filter((row) => row.quality !== null).length,
      statusCounts: Object.fromEntries(
        [...new Set(imported.map((row) => row.status))].map((status) => [
          status,
          imported.filter((row) => row.status === status).length,
        ]),
      ),
      usage: null,
      costUsd: null,
      servedModelRevision: null,
    },
    ...analysis,
    schemaVersion: 'eval-02b-calibration-v2',
    finalCalibrationApproved: false,
    mainFreezeReady: false,
    bindings: {
      freezeSha256: hash(await readFile(`${frozenDirectory}/freeze.json`)),
      exportManifestSha256: hash(await readFile(`${exportDirectory}/manifest.json`)),
      submissionsSha256: hash(await readFile(submissionsPath)),
    },
  };

  await mkdir(directory, { mode: 0o700 });
  await write(`${directory}/judge-import.json`, imported);
  await write(`${directory}/analysis.json`, report);
  await write(`${directory}/paired-units.json`, units);

  return report;
}
