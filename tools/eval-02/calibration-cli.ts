import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { analyzeCalibration, type CalibrationUnit } from '@eval02/calibration-analysis';
import { validateHumanRatings } from '@eval02/human-rating';
import { importCodexJudge, loadJudgeBundle } from '@eval02/judge-run';
import { datasetRoot, hash, loadCalibrationSettings, readJson, root } from '@eval02/package';

function object(raw: unknown): Record<string, unknown> {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Artefak kalibrasi harus object');
  }

  return raw as Record<string, unknown>;
}

const [action, bundlePath, freezePath, exportPath, submissionsPath, outputPath, ...extra] =
  process.argv.slice(2);

if (!bundlePath || !freezePath || extra.length > 0) {
  throw new Error(
    'Gunakan human-verify bundle freeze.json; analyze bundle freeze.json codex-export submissions.json new-report-directory',
  );
}

const bundle = await loadJudgeBundle(bundlePath);
const freeze = object(await readJson(freezePath));
const sourceArchivePath = resolve(dirname(freezePath), 'source-rating-sheet.json');
const bundleBindings = object(await readJson(resolve(bundlePath, 'bindings.json')));

if (
  bundleBindings['human/rating-sheet.json'] !==
    hash(await readFile(resolve(bundlePath, 'human/rating-sheet.json'))) ||
  freeze.sourceSha256 !== hash(await readFile(sourceArchivePath))
) {
  throw new Error('Template awal atau arsip rating sumber berubah');
}

if (
  freeze.schemaVersion !== 'eval-02b-human-freeze-v1' ||
  freeze.status !== 'FROZEN_BEFORE_JUDGE_EXECUTION' ||
  freeze.humanFrozenBeforeJudgeDisclosure !== true ||
  typeof freeze.frozenSheet !== 'string' ||
  typeof freeze.humanRaterId !== 'string' ||
  !freeze.humanRaterId.trim() ||
  typeof freeze.recordedAt !== 'string' ||
  !Number.isFinite(Date.parse(freeze.recordedAt)) ||
  freeze.frozenSheetSha256 !== hash(await readFile(freeze.frozenSheet)) ||
  typeof object(freeze.blindingAttestation).statement !== 'string' ||
  !String(object(freeze.blindingAttestation).statement).trim()
) {
  throw new Error('Bukti frozen/blinding manusia tidak lengkap atau hash berubah');
}

const human = validateHumanRatings(
  await readJson(freeze.frozenSheet),
  await readJson(resolve(bundlePath, 'human/rating-sheet.json')),
  bundle,
);
const sourceSheet = object(await readJson(sourceArchivePath));

if (
  human.sheet.humanRaterId !== freeze.humanRaterId ||
  human.sheet.frozenAt !== freeze.recordedAt ||
  !isDeepStrictEqual(human.sheet, {
    ...sourceSheet,
    humanRaterId: freeze.humanRaterId,
    frozenAt: freeze.recordedAt,
  })
) {
  throw new Error('Lembar frozen berbeda dari sumber peneliti atau catatan penguncian');
}

const humanSummary = {
  schemaVersion: 'eval-02b-human-validation-v1',
  status: 'STRUCTURAL_VALIDATION_NOT_HUMAN_SEMANTIC_ADJUDICATION',
  freezeRecordSha256: hash(await readFile(freezePath)),
  frozenSheetSha256: freeze.frozenSheetSha256,
  humanRaterId: freeze.humanRaterId,
  frozenAt: freeze.recordedAt,
  humanFrozenBeforeJudgeDisclosure: true,
  scheduledChildren: human.scheduledSlots,
  observedAssessments: human.observedAssessments,
  unavailableChildren: human.scheduledSlots - human.observedAssessments,
  componentStatusCounts: human.results.reduce<Record<string, number>>((counts, result) => {
    for (const metric of Object.values(result.ratings)) {
      counts[metric.status] = (counts[metric.status] ?? 0) + 1;
    }

    return counts;
  }, {}),
  finalCalibrationApproved: false,
};

if (action === 'human-verify' && !exportPath && !submissionsPath && !outputPath) {
  console.log(JSON.stringify(humanSummary, null, 2));
} else if (action === 'analyze' && exportPath && submissionsPath && outputPath) {
  const dataset = object(await readJson(`${datasetRoot}/pilot.json`));

  if (!Array.isArray(dataset.cases)) {
    throw new Error('Dataset tidak mempunyai cases');
  }

  const metadata = dataset.cases.map((raw: unknown) => {
    const row = object(raw);
    const evaluation = object(row.evaluation);

    if (
      typeof row.case_id !== 'string' ||
      ['use_case', 'complexity', 'locale', 'level'].some(
        (key) => typeof evaluation[key] !== 'string',
      )
    ) {
      throw new Error('Metadata kelompok kasus tidak lengkap');
    }

    return {
      caseId: row.case_id,
      stratum: `${String(evaluation.use_case)}/${String(evaluation.complexity)}`,
      locale: String(evaluation.locale),
      level: String(evaluation.level),
    };
  });
  const target = resolve(outputPath);
  await mkdir(target, { mode: 0o700 });

  // Re-run the authoritative importer from raw submissions. Do not trust a
  // potentially edited report or manually reconstructed judge numeric ratings.
  const imported = await importCodexJudge(
    bundlePath,
    exportPath,
    submissionsPath,
    resolve(target, 'judge-import'),
  );
  const units: CalibrationUnit[] = human.results.map((row) => {
    const judge = imported.results.find(
      (result) => result.reviewId === row.reviewId && result.operation === row.operation,
    );
    const group = metadata.find((item) => item.caseId === row.caseId);

    if (!judge || !group || judge.outcome !== row.outcome) {
      throw new Error('Pasangan manusia/judge atau metadata kasus tidak cocok');
    }

    return {
      ...row,
      ...group,
      human: row.ratings,
      judge: judge.ratings,
    };
  });
  const settings = await loadCalibrationSettings();
  const analysis = analyzeCalibration(units, {
    seed: settings.bootstrapSeed,
    bootstrapReplicates: settings.bootstrapReplicates,
  });
  const bindingPaths = [
    freezePath,
    freeze.frozenSheet,
    resolve(bundlePath, 'bindings.json'),
    resolve(exportPath, 'manifest.json'),
    submissionsPath,
    `${datasetRoot}/pilot.json`,
    `${root}/protocol.json`,
    `${root}/judge-config.json`,
    `${root}/rubric.json`,
    'tools/eval-02/human-rating.ts',
    'tools/eval-02/calibration-analysis.ts',
    'tools/eval-02/calibration-cli.ts',
  ];
  const bindings: Record<string, string> = {};

  for (const path of bindingPaths) {
    bindings[path] = hash(await readFile(path));
  }

  const header = {
    phase: 'PILOT_CALIBRATION',
    provenance: imported.provenance,
    human: humanSummary,
    judge: {
      model: imported.model,
      recordedSessions: imported.recordedSessions,
      acceptedAssessments: imported.acceptedAssessments,
      invalidAssessments: imported.invalidAssessments,
      unimportedScoreableSlots: imported.unimportedScoreableSlots,
      usage: imported.usage,
      costUsd: imported.reportedCostUsd,
    },
    bindings,
    newToolingProviderCalls: 0,
  };

  for (const [name, value] of Object.entries({
    'human-validation.json': humanSummary,
    'analysis.json': { ...header, ...analysis },
  })) {
    await writeFile(resolve(target, name), JSON.stringify(value, null, 2) + '\n', {
      flag: 'wx',
      mode: 0o600,
    });
  }

  console.log(
    JSON.stringify(
      {
        outputDirectory: target,
        acceptedJudgeAssessments: imported.acceptedAssessments,
        scheduledChildren: analysis.scheduledChildren,
        scheduledParents: analysis.scheduledParents,
        parentQ: analysis.parentQ.agreement,
        finalCalibrationApproved: false,
      },
      null,
      2,
    ),
  );
} else {
  throw new Error('Argumen CLI kalibrasi tidak valid');
}
