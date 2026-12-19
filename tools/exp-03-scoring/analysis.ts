import assert from 'node:assert/strict';
import { mkdir, readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { absent, type Mode, type Operation } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import { analyzeCalibration, type CalibrationUnit } from '@eval02/calibration-analysis';
import { agreementReport } from '@eval02/icc';
import { validateCodexResponse, type CodexRequest } from '@eval02/judge';
import { hash, readJson } from '@eval02/package';
import { analyzeQ3Agreement } from '../exp-02/q3-agreement.ts';
import { array, frozenRoot, instrumentRoot, object, text } from '../exp-03-human-review/sources.ts';
import { verifyHumanFreeze, writeJson } from './export.ts';
import { componentEligibility, judgeCohortReadiness, judgeEligibility } from './policy.ts';
import { auditEvents } from './session-audit.ts';
import { assertPlanBinding, attemptState, validateAttemptInventory } from './attempts.ts';
import { assertRecoveryPlan, verifyRecovery } from './recovery.ts';

export async function analyzeMain(
  frozenDirectory: string,
  scoringDirectory: string,
  directory: string,
) {
  const human = await verifyHumanFreeze(frozenDirectory);
  const exported = resolve(scoringDirectory, 'export');
  const sessionDirectory = resolve(scoringDirectory, 'sessions');
  const manifestBytes = await readFile(`${exported}/manifest.json`);
  const manifest = object(JSON.parse(manifestBytes.toString('utf8')));
  const manifestHash = hash(manifestBytes);
  const recovery = await verifyRecovery(scoringDirectory, manifestHash);
  assert.equal(manifest.schemaVersion, 'exp-03-codex-export-v1');
  assert.equal(
    manifest.humanFreezeSha256,
    hash(await readFile(resolve(frozenDirectory, 'freeze.json'))),
  );

  const mappingPath = resolve(scoringDirectory, 'private/identity-key.json');
  assert.equal(hash(await readFile(mappingPath)), manifest.privateMappingSha256);
  const mapping = array(object(await readJson(mappingPath)).mapping).map(object);
  const tasks = array(manifest.tasks).map(object);
  assert.equal(mapping.length, 2400);
  assert.equal(tasks.length, 2333);
  assert.equal(new Set(tasks.map((row) => row.taskId)).size, 2333);

  for (const [name, expected] of Object.entries(object(manifest.files))) {
    assert.ok(!name.startsWith('/') && !name.split('/').includes('..'));
    assert.equal(hash(await readFile(resolve(exported, name))), expected, name);
  }

  const sessionFiles = new Set(await readdir(sessionDirectory));
  validateAttemptInventory(sessionFiles, new Set(tasks.map((row) => text(row.taskId))));

  const sessions = new Set<string>();
  const sourceBindings: Record<string, string> = {};
  const imported: Record<string, unknown>[] = [];
  const ratingsByKey = new Map<string, Ratings>();
  const judgeCohorts = new Map<string, number>();

  for (const row of mapping) {
    const key = `${text(row.reviewId)}-${text(row.operation)}`;
    let status = row.taskId ? 'NOT_EXECUTED' : 'OUTPUT_UNAVAILABLE';
    let validationError: string | null = null;
    let ratings: Ratings | null = null;
    let sessionReference: string | null = null;
    let judgeCohortId: string | null = null;

    if (row.taskId) {
      const id = text(row.taskId);
      const resultName = `${id}.result.json`;
      const fallback = Boolean(
        recovery?.retries.has(id) && attemptState(sessionFiles, id) === 'NOT_EXECUTED',
      );
      const selectedDirectory =
        fallback && recovery ? recovery.originalDirectory : sessionDirectory;
      const selectedFiles = fallback ? new Set(await readdir(selectedDirectory)) : sessionFiles;
      const state = attemptState(selectedFiles, id);
      if (state === 'TERMINAL_CANDIDATE') {
        const resultPath = `${selectedDirectory}/${resultName}`;
        const result = object(await readJson(resultPath));
        if (!fallback) assertRecoveryPlan(result, recovery);
        judgeCohortId =
          result.judgeCohortId === undefined
            ? 'exp-03-judge-chatgpt-login-v1'
            : text(result.judgeCohortId);
        judgeCohorts.set(judgeCohortId, (judgeCohorts.get(judgeCohortId) ?? 0) + 1);
        const planPath = `${selectedDirectory}/${id}.plan.json`;
        assertPlanBinding(object(await readJson(planPath)), result, {
          taskId: id,
          requestSha256: text(tasks.find((task) => task.taskId === id)?.requestSha256),
          exportManifestSha256: manifestHash,
          inputSha256: hash(await readFile(`${exported}/${id}/prompt.txt`)),
        });
        sourceBindings[planPath] = hash(await readFile(planPath));
        const audit = await auditEvents(`${selectedDirectory}/${id}.events.jsonl`);
        assert.equal(result.exportManifestSha256, manifestHash);
        assert.equal(result.taskId, id);
        assert.equal(result.requestSha256, tasks.find((task) => task.taskId === id)?.requestSha256);
        assert.ok(Date.parse(text(result.startedAt)) > Date.parse(text(manifest.frozenAt)));

        for (const [suffix, expected] of [
          ['events.jsonl', result.eventsSha256],
          ['stderr.log', result.stderrSha256],
        ] as const) {
          const path = `${selectedDirectory}/${id}.${suffix}`;
          const actual = hash(await readFile(path));
          assert.equal(actual, expected, path);
          sourceBindings[path] = actual;
        }
        sourceBindings[resultPath] = hash(await readFile(resultPath));
        sessionReference = audit.sessionReference;
        if (sessionReference) {
          assert.ok(!sessions.has(sessionReference), 'Reused judge session');
          sessions.add(sessionReference);
        }

        const safe =
          result.status === 'SCORED_PENDING_STRICT_IMPORT' &&
          result.exitCode === 0 &&
          result.timedOut === false &&
          audit.threadCount === 1 &&
          Boolean(sessionReference) &&
          audit.completedTurns === 1 &&
          audit.externalToolEvents === 0 &&
          audit.errorEvents === 0;
        assert.ok(
          ['SCORED_PENDING_STRICT_IMPORT', 'FAILED', 'UNKNOWN'].includes(text(result.status)),
        );
        status = result.timedOut ? 'UNKNOWN' : 'FAILED';
        validationError =
          typeof result.strictImportError === 'string' ? result.strictImportError : null;

        if (result.responseSha256 !== null) {
          const path = `${selectedDirectory}/${id}.response.json`;
          const actual = hash(await readFile(path));
          assert.equal(actual, result.responseSha256);
          sourceBindings[path] = actual;
        }

        if (safe) {
          const path = `${selectedDirectory}/${id}.response.json`;
          assert.equal(hash(await readFile(path)), result.responseSha256);
          sourceBindings[path] = hash(await readFile(path));

          try {
            const request = (await readJson(`${exported}/${id}/request.json`)) as CodexRequest;
            ratings = validateCodexResponse(await readJson(path), request, {
              mode: text(row.mode) as Mode,
              operation: text(row.operation) as Operation,
              outcome: 'DOMAIN_VALID_SUCCESS',
            }).components;
            status = 'SCORED';
          } catch (error) {
            status = 'INVALID_RESPONSE';
            validationError = error instanceof Error ? error.message : String(error);
          }
        }
      } else if (state === 'ORPHAN_ARTIFACTS') {
        status = 'ORPHAN_ARTIFACTS';
      } else if (state === 'UNRESOLVED_CHECKPOINT') {
        status = 'IN_FLIGHT_OR_UNRESOLVED_CHECKPOINT';
      }
    }

    const resolved =
      ratings ??
      (Object.fromEntries(
        qualityComponents.map((component) => [component, absent(`JUDGE_${status}`)]),
      ) as Ratings);
    ratingsByKey.set(key, resolved);
    imported.push({
      ...row,
      status,
      validationError,
      sessionReference,
      judgeCohortId,
      ratings: resolved,
    });
  }

  const sample = imported.filter((row) => row.sampledForHumanAudit);
  const terminal = (row: Record<string, unknown>) =>
    !['NOT_EXECUTED', 'IN_FLIGHT_OR_UNRESOLVED_CHECKPOINT', 'ORPHAN_ARTIFACTS'].includes(
      text(row.status),
    );
  const sampleTerminalComplete = sample.length === 480 && sample.every(terminal);
  const cohortReadiness = judgeCohortReadiness(
    sampleTerminalComplete,
    new Set(judgeCohorts.keys()),
  );
  const auditComplete = cohortReadiness.complete;
  const dataset = array(object(await readJson('research/datasets/ds-02-v2/main.json')).cases).map(
    object,
  );
  const units: CalibrationUnit[] = human.reviews.flatMap((review) =>
    array(review.children).map((rawChild) => {
      const child = object(rawChild);
      const source = sample.find(
        (row) => row.reviewId === review.reviewId && row.operation === child.operation,
      );
      assert.ok(source);
      const entry = dataset.find((row) => row.case_id === source.caseId);
      assert.ok(entry);
      const metadata = object(entry.evaluation);
      const judge = ratingsByKey.get(`${text(review.reviewId)}-${text(child.operation)}`);
      assert.ok(judge);

      return {
        reviewId: text(review.reviewId),
        caseId: text(source.caseId),
        mode: text(source.mode) as Mode,
        repetition: Number(source.repetition),
        operation: text(child.operation) as Operation,
        outcome: source.outcome === 'DOMAIN_VALID_SUCCESS' ? 'DOMAIN_VALID_SUCCESS' : 'FAILED',
        stratum: `${text(metadata.use_case)}/${text(metadata.complexity)}`,
        locale: text(metadata.locale),
        level: text(metadata.level),
        human: child.ratings as Ratings,
        judge,
      };
    }),
  );
  assert.equal(units.length, 480);

  const protocol = object(await readJson(`${instrumentRoot}/protocol.json`));
  const ci = object(object(protocol.icc).ci);
  assert.equal(ci.replicates, 10000);
  const options = { seed: text(ci.seed), bootstrapReplicates: 10000 };
  // Partial snapshots record progress without promoting a small subset's ICC to a gate.
  const analysis = auditComplete ? analyzeCalibration(units, options) : null;
  const q4 = analysis
    ? agreementReport(
        analysis.parentQ.rows.filter((row) => !row.stratum.startsWith('ONBOARDING/')),
        options,
      )
    : null;
  const q3 = auditComplete ? analyzeQ3Agreement(units, options) : null;
  const policy = array(object(await readJson(`${frozenRoot}/scoreSourcePolicy.json`)).groups).map(
    object,
  );
  const groups = policy.map((group) => {
    const agreement = analysis?.groups.find(
      (row) => row.operation === group.operation && row.metric === group.component,
    )?.agreement;
    const required = imported.filter(
      (row) => row.operation === group.operation && row.outcome === 'DOMAIN_VALID_SUCCESS',
    ).length;
    const covered = sample.filter(
      (row) => row.operation === group.operation && row.outcome === 'DOMAIN_VALID_SUCCESS',
    ).length;

    return {
      ...group,
      mainAuditComplete: auditComplete,
      mainAuditICC: agreement?.point.value ?? null,
      fullManualCoverage: { required, covered, complete: covered === required },
      decision: componentEligibility(
        text(group.source),
        {
          complete: auditComplete,
          icc: agreement?.point.value ?? null,
        },
        { required, covered },
      ),
    };
  });
  const compositeDecisions = {
    Q4: judgeEligibility({ complete: auditComplete, icc: q4?.point.value ?? null }),
    Q3_ONBOARDING: judgeEligibility({
      complete: auditComplete,
      icc: q3?.parent.agreement.point.value ?? null,
    }),
  };
  const statuses = Object.fromEntries(
    [...new Set(imported.map((row) => text(row.status)))].map((status) => [
      status,
      imported.filter((row) => row.status === status).length,
    ]),
  );
  const report = {
    schemaVersion: 'exp-03-main-judge-audit-v1',
    recordedAt: new Date().toISOString(),
    status: auditComplete ? 'MAIN_AUDIT_COMPUTED_PENDING_RECONCILIATION' : 'MAIN_AUDIT_INCOMPLETE',
    primaryAnalysisVersion: 'exp-03-amended-primary-v1',
    humanFrozenAt: human.freeze.recordedAt,
    humanRaterId: human.freeze.humanRaterId,
    independentHumanBlindingClaimed: false,
    auditComplete,
    sampleTerminalComplete,
    judgeCohorts: Object.fromEntries(judgeCohorts),
    judgeCohortReadiness: cohortReadiness,
    scheduledMainChildren: 2400,
    sampledChildren: sample.length,
    recordedSessions: sessions.size,
    ...(recovery
      ? {
          recovery: {
            cohortId: recovery.cohortId,
            workspacePath: recovery.path,
            workspaceSha256: recovery.sha256,
            authorizationPath: recovery.authorityPath,
            authorizationSha256: recovery.authoritySha256,
            selectionPolicy: 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
            originalTerminalAttempts: recovery.originalResults.size,
            newTerminalAttempts: recovery.taskIds.filter((id) =>
              sessionFiles.has(`${id}.result.json`),
            ).length,
            actualTerminalAttempts:
              recovery.originalResults.size +
              recovery.taskIds.filter((id) => sessionFiles.has(`${id}.result.json`)).length,
            preservedPriorFailedAttempts: [...recovery.retries.values()],
            usage: null,
            costUsd: null,
          },
        }
      : {}),
    statuses,
    sampleTerminalChildren: sample.filter(terminal).length,
    sampleStatusCounts: Object.fromEntries(
      [...new Set(sample.map((row) => text(row.status)))].map((status) => [
        status,
        sample.filter((row) => row.status === status).length,
      ]),
    ),
    groups,
    compositeDecisions,
    Q4: q4,
    Q3_ONBOARDING: q3,
    instrumentAnalysis: analysis,
    bindings: {
      humanFreezeSha256: manifest.humanFreezeSha256,
      exportManifestSha256: manifestHash,
      privateMappingSha256: manifest.privateMappingSha256,
      sessionFiles: sourceBindings,
    },
    usage: null,
    costUsd: null,
    providerCallsByAnalyzer: 0,
    exp03Complete: false,
  };

  await mkdir(directory, { mode: 0o700 });
  await writeJson(resolve(directory, 'judge-import.json'), imported);
  await writeJson(resolve(directory, 'paired-units.json'), units);
  await writeJson(resolve(directory, 'analysis.json'), report);

  return {
    ...report,
    instrumentAnalysis: analysis ? 'analysis.json' : null,
    groups: groups.length,
    Q4: q4?.point ?? null,
    Q3_ONBOARDING: q3?.parent.agreement.point ?? null,
    bindings: undefined,
  };
}
