import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pendingRatings } from '@eval02/assessment';
import { hash, readJson } from '@eval02/package';
import { blindReview } from '@eval02/sampling';
import type { HumanSheet } from '@eval02/human-rating';
import type { Requests } from '@/contracts/types';
import {
  loadSources,
  makePacket,
  object,
  array,
  text,
  sourceRoot,
  frozenRoot,
  instrumentRoot,
} from './sources.ts';

export type Review = HumanSheet['reviews'][number];

export function fencedJson(value: unknown): string {
  const body = JSON.stringify(value, null, 2);
  const fence = '`'.repeat(
    Math.max(3, ...[...body.matchAll(/`+/g)].map((match) => match[0].length + 1)),
  );

  return `${fence}json\n${body}\n${fence}\n`;
}

export async function prepare(directory: string) {
  const sources = await loadSources();
  const secret = randomBytes(32).toString('hex');
  const mapping = blindReview(sources.units, secret);
  const reviews: Review[] = [];
  const privateRows: Record<string, unknown>[] = [];
  const selectedOutcomes: Record<string, number> = {};
  const firstAttemptOutcomes: Record<string, number> = {};

  for (const unit of mapping) {
    const item = sources.rawCases.find((row) => row.case_id === unit.caseId);

    assert.ok(item);

    const children: Review['children'][number][] = [];

    for (const operation of unit.operations) {
      const position = sources.operations.findIndex(
        (row) =>
          row.caseId === unit.caseId &&
          row.mode === unit.mode &&
          row.repetition === unit.repetition &&
          row.operation === operation,
      );
      const row = sources.operations[position];
      const original = sources.originals[position];

      assert.ok(row && original);

      const outcome = text(row.status);
      selectedOutcomes[outcome] = (selectedOutcomes[outcome] ?? 0) + 1;
      const oldOutcome = text(original.status);
      firstAttemptOutcomes[oldOutcome] = (firstAttemptOutcomes[oldOutcome] ?? 0) + 1;
      let packet: Review['children'][number]['packet'] = null;
      let sourceFiles: unknown = null;

      if (outcome === 'DOMAIN_VALID_SUCCESS') {
        const response = object(object(object(row.result).body).response);

        assert.equal(response.requestId, row.requestId);
        assert.equal(response.mode, unit.mode);

        const executionId = text(response.executionId);
        const transcript = await sources.findSource(executionId, 'generator-inputs');
        const envelope = await sources.findSource(executionId, 'responses');
        const stored = object(object(envelope.raw).response);

        assert.equal(stored.request_id, row.requestId);
        assert.equal(stored.execution_id, executionId);
        assert.equal(stored.mode, unit.mode);
        assert.deepEqual(stored.data, response.data);
        assert.equal(object(transcript.raw).executionId, executionId);

        const domain = array(object(item.runtime_input).operations)
          .map(object)
          .find((child) => child.operation === operation);
        const reference = array(object(item.evaluation).references)
          .map(object)
          .find((child) => child.operation === operation);

        assert.ok(domain && reference);

        packet = makePacket(
          unit.reviewId,
          operation,
          unit.mode,
          domain.payload as Requests[typeof operation]['payload'],
          response.data,
          transcript.raw,
          { requirements: reference.requirements, reference: reference.reference },
        );
        sourceFiles = {
          transcript: transcript.path,
          response: envelope.path,
          executionId,
          transcriptSha256: hash(await readFile(transcript.path)),
          responseSha256: hash(await readFile(envelope.path)),
        };
      }

      children.push({
        operation,
        packetStatus: packet ? 'READY_FOR_RATING' : 'OUTPUT_UNAVAILABLE',
        packet,
        ratings: pendingRatings(),
        claims: [],
        rationale: {
          faithfulness: '',
          answer_correctness: '',
          target_skill_adherence: '',
          difficulty_fit: '',
          response_relevancy: '',
          profile_alignment: '',
          syllabus_compliance: '',
        },
        notes: '',
      });
      privateRows.push({
        ...unit,
        operation,
        position: position + 1,
        outcome,
        originalOutcome: original.status,
        requestId: row.requestId,
        scheduledRequestId: row.scheduledRequestId,
        selectedAttempt: row.selectedAttempt,
        sourceFiles,
      });
    }

    reviews.push({ reviewId: unit.reviewId, children });
  }

  for (const path of [
    `${sourceRoot}/report.json`,
    `${sourceRoot}/manifest.json`,
    `${sourceRoot}/decision.json`,
    `${sourceRoot}/evidence-manifest.json`,
    `${frozenRoot}/manifest.json`,
    `${frozenRoot}/populations.json`,
    `${frozenRoot}/scoreSourcePolicy.json`,
    'research/datasets/ds-02-v2/main.json',
  ])
    sources.verified.set(path, hash(await readFile(path)));

  const summary = {
    schemaVersion: 'exp-03-human-review-preparation-v1',
    task: 'EXP-03',
    status: 'PREPARED_PENDING_HUMAN_RATINGS',
    primaryAnalysisVersion: 'exp-03-amended-primary-v1',
    postMainPrimarySelectionAmendment: true,
    sampling: 'FROZEN_36_STRATA_X_10_PARENTS_NO_FAILURE_REPLACEMENT',
    parentUnits: reviews.length,
    childSlots: privateRows.length,
    scoreableSlots: selectedOutcomes.DOMAIN_VALID_SUCCESS ?? 0,
    unavailableSlots: privateRows.length - (selectedOutcomes.DOMAIN_VALID_SUCCESS ?? 0),
    selectedOutcomes,
    selectedFirstAttemptOutcomes: firstAttemptOutcomes,
    selectedAmendedSlots: privateRows.filter((row) => row.selectedAttempt === 'PRIMARY_RETRY_V1')
      .length,
    selectedAmendedParents: new Set(
      privateRows
        .filter((row) => row.selectedAttempt === 'PRIMARY_RETRY_V1')
        .map((row) => row.reviewId),
    ).size,
    observedHumanRatings: 0,
    judgeSessionsExecuted: 0,
    providerCalls: 0,
    icc: null,
    humanRaterId: null,
    frozenAt: null,
    mainManualCoverageAvailable: false,
    manualAllOrNEGroups: 18,
    entireGroupManualScoringSatisfiedBySample: false,
    verifiedSourceFiles: sources.verified.size,
    blindingLimitation:
      'Mode/case/repetition/outcome/route/judge scores omitted; domain text and evidence may reveal treatment. Operator exposure must be disclosed by the human rater.',
  };

  assert.equal(summary.parentUnits, 360);
  assert.equal(summary.childSlots, 480);

  const target = resolve(directory);
  await mkdir(target, { mode: 0o700 });

  for (const name of [
    'human',
    'human/reading',
    'human/working',
    'human/working/ratings',
    'private',
    'private/transcripts',
    'private/responses',
  ]) {
    await mkdir(resolve(target, name), { mode: 0o700 });
  }

  const bindings: Record<string, string> = {};
  const write = async (name: string, value: unknown, mutable = false) => {
    const body = typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n';
    await writeFile(resolve(target, name), body, { flag: 'wx', mode: 0o600 });
    if (!mutable) bindings[name] = hash(body);
  };

  await write('summary.json', summary);
  await write('private/identity-key.json', { secret, mapping: privateRows });

  for (const row of privateRows) {
    if (!row.sourceFiles) continue;
    const files = object(row.sourceFiles);
    const executionId = text(files.executionId);

    await write(
      `private/transcripts/${executionId}.json`,
      await readFile(text(files.transcript), 'utf8'),
    );
    await write(
      `private/responses/${executionId}.json`,
      await readFile(text(files.response), 'utf8'),
    );
  }

  await write('human/rating-sheet.json', {
    schemaVersion: 'exp-03-human-review-v1',
    provenance: 'OBSERVED_OUTPUTS',
    reviews,
  });
  await write(
    'human/working/rater.json',
    {
      humanRaterId: null,
      completedAt: null,
      mainJudgeResultsSeen: null,
      exposureStatement: '',
      priorPilotJudgeExposure: '',
      modeOrRunArtifactsSeen: null,
    },
    true,
  );

  for (const [name, path] of Object.entries({
    'human/rubric.json': `${instrumentRoot}/rubric.json`,
    'human/scoring-guide-frozen.md': `${instrumentRoot}/scoring-guide.md`,
    'human/assessment.schema.json': 'tools/eval-02/judge-response.schema.json',
    'human/START_HERE.md': 'tools/exp-03-human-review/START_HERE.md',
  }))
    await write(name, await readFile(path, 'utf8'));

  const index = [
    '# Penilaian manusia EXP-03',
    '',
    'Baca [START_HERE.md](START_HERE.md). Isi satu berkas JSON per parent dalam working/ratings/.',
    '',
  ];
  const timing = ['reviewId,operation,activeSeconds'];
  const queue: unknown[] = [];

  for (const [i, review] of reviews.entries()) {
    const file = `${String(i + 1).padStart(3, '0')}-${review.reviewId.slice(0, 12)}`;
    await write(`human/reading/${file}.md`, `# Review ${i + 1}\n\n${fencedJson(review)}`);
    await write(`human/working/ratings/${file}.json`, review, true);
    index.push(
      `- [Review ${i + 1}](reading/${file}.md) | [Lembar isian](working/ratings/${file}.json)`,
    );
    queue.push({ reviewId: review.reviewId, file: `${file}.json` });

    for (const child of review.children) timing.push(`${review.reviewId},${child.operation},`);
  }

  await write('human/index.md', index.join('\n') + '\n');
  await write('human/queue.json', queue);
  await write('human/working/timing.csv', timing.join('\n') + '\n', true);
  await write(
    'private/score-source-policy.json',
    await readJson(`${frozenRoot}/scoreSourcePolicy.json`),
  );

  await write('source-bindings.json', Object.fromEntries(sources.verified));
  await write(
    'README.md',
    '# EXP-03: paket penilaian manusia\n\nBagikan hanya folder human/. Mapping serta outcome ada di private/. Paket ini memakai primer revisi pasca-main, dengan sumber first-attempt dipertahankan. Belum ada rating manusia, judge atau ICC main. Sample 20% tidak memenuhi manual seluruh kelompok; 18 kelompok tetap manual-all-or-NE.\n',
  );
  await writeFile(resolve(target, 'bindings.json'), JSON.stringify(bindings, null, 2) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });

  return summary;
}
