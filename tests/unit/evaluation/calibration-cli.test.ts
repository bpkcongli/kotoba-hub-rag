import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { measured } from '@eval/metric';
import { parseHumanSheet } from '@eval02/human-rating';
import { exportCodexJudge, loadJudgeBundle } from '@eval02/judge-run';
import { hash, readJson } from '@eval02/package';
import { writeReviewPackets } from '@eval02/packets';
import { judgeAssessment, packetImport } from '@tests/__fixtures__/judge-fixture';

await test('Calibration CLI reconstructs judge ratings, binds frozen human source and retains 72/96 schedule', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'eval02b-calibration-cli-'));

  try {
    const input = join(directory, 'input.json');
    const bundlePath = join(directory, 'bundle');
    const exportPath = join(directory, 'export');
    const submissionsPath = join(directory, 'submissions.json');
    const freezePath = join(directory, 'freeze.json');
    const frozenSheetPath = join(directory, 'frozen.json');
    const outputPath = join(directory, 'analysis');
    await writeFile(input, JSON.stringify(await packetImport()));
    await writeReviewPackets(input, bundlePath);
    await exportCodexJudge(bundlePath, exportPath);

    const bundle = await loadJudgeBundle(bundlePath);
    const baseline = parseHumanSheet(await readJson(join(bundlePath, 'human/rating-sheet.json')));
    const assessment = judgeAssessment();
    const sourceSheet = {
      ...baseline,
      reviews: baseline.reviews.map((review) => ({
        ...review,
        children: review.children.map((child) =>
          child.packetStatus === 'READY_FOR_RATING'
            ? {
                ...child,
                ...assessment,
                ratings: { ...assessment.ratings, faithfulness: measured(1, 1, 1) },
              }
            : child,
        ),
      })),
    };
    const sourceBody = JSON.stringify(sourceSheet);
    const frozenAt = '2026-12-12T00:00:00.000Z';
    const frozenBody = JSON.stringify({
      ...sourceSheet,
      humanRaterId: 'SYNTHETIC_RATER',
      frozenAt,
    });
    await writeFile(join(directory, 'source-rating-sheet.json'), sourceBody);
    await writeFile(frozenSheetPath, frozenBody);
    await writeFile(
      freezePath,
      JSON.stringify({
        schemaVersion: 'eval-02b-human-freeze-v1',
        status: 'FROZEN_BEFORE_JUDGE_EXECUTION',
        humanRaterId: 'SYNTHETIC_RATER',
        recordedAt: frozenAt,
        frozenSheet: frozenSheetPath,
        frozenSheetSha256: hash(frozenBody),
        sourceSha256: hash(sourceBody),
        humanFrozenBeforeJudgeDisclosure: true,
        blindingAttestation: { statement: 'SYNTHETIC_TEST_NOT_REAL_HUMAN_ATTESTATION' },
      }),
    );
    await writeFile(
      submissionsPath,
      JSON.stringify({
        schemaVersion: 'eval-02-codex-submissions-v1',
        provenance: 'SYNTHETIC_TEST',
        submissions: bundle.requests.map((request) => ({
          taskId: request.taskId,
          requestSha256: request.requestSha256,
          status: 'SCORED',
          response: {
            taskId: request.taskId,
            requestSha256: request.requestSha256,
            assessment,
          },
          session: {
            model: 'gpt-6.1-sol',
            reasoningEffort: 'medium',
            sessionReference: `synthetic-${request.taskId}`,
            referenceKind: 'OPERATOR_LABEL',
            modelSelectionEvidence: 'Synthetic metadata; no model executed.',
            clientVersion: null,
            contextIsolated: true,
            externalToolsUsed: false,
            usage: null,
            costUsd: null,
          },
        })),
      }),
    );
    const run = (output: string) =>
      spawnSync(
        process.execPath,
        [
          '--import',
          'tsx',
          'tools/eval-02/calibration-cli.ts',
          'analyze',
          bundlePath,
          freezePath,
          exportPath,
          submissionsPath,
          output,
        ],
        { encoding: 'utf8' },
      );

    const result = run(outputPath);

    assert.equal(result.status, 0, result.stderr);

    const report: unknown = JSON.parse(await readFile(join(outputPath, 'analysis.json'), 'utf8'));

    assert.ok(report && typeof report === 'object');
    assert.ok('scheduledChildren' in report && report.scheduledChildren === 96);
    assert.ok('scheduledParents' in report && report.scheduledParents === 72);
    assert.ok('provenance' in report && report.provenance === 'SYNTHETIC_TEST');
    assert.ok('finalCalibrationApproved' in report && report.finalCalibrationApproved === false);
    assert.ok('judge' in report && report.judge && typeof report.judge === 'object');
    assert.ok('acceptedAssessments' in report.judge && report.judge.acceptedAssessments === 3);
    assert.notEqual(run(outputPath).status, 0, 'Existing reports cannot be overwritten');

    await writeFile(frozenSheetPath, frozenBody + '\n');

    const stale = run(join(directory, 'stale-analysis'));

    assert.notEqual(stale.status, 0);
    assert.match(stale.stderr, /hash berubah/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
