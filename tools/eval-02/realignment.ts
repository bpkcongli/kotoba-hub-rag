import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { codexPrompt, codexResponseSchema, makeCodexRequest } from '@eval02/judge';
import { hash, readJson } from '@eval02/package';
import {
  buildReviewPackets,
  strictObject,
  validateReviewPacket,
  type ReviewPacket,
} from '@eval02/packets';
import { Ajv } from 'ajv';

export const realignmentRoot = 'research/evaluation/eval-02-v2';

interface ReferenceOverlay {
  readonly schemaVersion: 'eval-02-reference-overlay-v2';
  readonly scope: 'EVALUATOR_ONLY_ALL_RECOMMEND_PACKETS';
  readonly datasetModified: false;
  readonly rules: readonly {
    readonly operation: 'recommend';
    readonly requirementFrom: string;
    readonly requirementTo: string;
    readonly policyFrom: string;
    readonly policyTo: string;
  }[];
  readonly unchanged: readonly string[];
}

const text = { type: 'string', minLength: 1 };
const validateOverlay = new Ajv({ strict: true, allErrors: true }).compile<ReferenceOverlay>(
  strictObject({
    schemaVersion: { const: 'eval-02-reference-overlay-v2' },
    scope: { const: 'EVALUATOR_ONLY_ALL_RECOMMEND_PACKETS' },
    datasetModified: { const: false },
    rules: {
      type: 'array',
      minItems: 1,
      maxItems: 1,
      items: strictObject({
        operation: { const: 'recommend' },
        requirementFrom: text,
        requirementTo: text,
        policyFrom: text,
        policyTo: text,
      }),
    },
    unchanged: { type: 'array', items: text },
  }),
);

function object(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Instrumen v2 memerlukan object');
  }

  return value as Record<string, unknown>;
}

export function alignReviewPacket(raw: unknown, overlayRaw: unknown): ReviewPacket {
  const packet = validateReviewPacket(raw);

  if (!validateOverlay(overlayRaw)) {
    throw new Error('Reference overlay v2 tidak valid');
  }

  if (packet.operation !== 'recommend') {
    return packet;
  }

  const rule = overlayRaw.rules[0];
  const evaluator = object(packet.evaluatorReference);
  const reference = object(evaluator.reference);
  const requirements = evaluator.requirements;

  if (
    !rule ||
    !Array.isArray(requirements) ||
    !requirements.every((item): item is string => typeof item === 'string') ||
    requirements.filter((item) => item === rule.requirementFrom).length !== 1 ||
    reference.recommendation_policy !== rule.policyFrom
  ) {
    throw new Error('Reference recommend berbeda dari sumber overlay; review versi diperlukan');
  }

  return validateReviewPacket({
    ...packet,
    evaluatorReference: {
      ...evaluator,
      requirements: requirements.map((item) =>
        item === rule.requirementFrom ? rule.requirementTo : item,
      ),
      reference: { ...reference, recommendation_policy: rule.policyTo },
    },
  });
}

export async function verifyRealignmentInstrument(): Promise<void> {
  const manifest = object(await readJson(`${realignmentRoot}/manifest.json`));

  if (
    manifest.schemaVersion !== 'eval-02-instrument-manifest-v2' ||
    manifest.paidExecutionAuthorized !== false ||
    manifest.finalCalibrationApproved !== false
  ) {
    throw new Error('Manifest v2 atau batas persiapannya tidak valid');
  }

  for (const [path, expected] of Object.entries(object(manifest.files))) {
    if (typeof expected !== 'string' || hash(await readFile(path)) !== expected) {
      throw new Error(`Binding instrumen v2 berubah: ${path}`);
    }
  }
}

export async function buildAlignedReviewPackets(raw: unknown) {
  await verifyRealignmentInstrument();

  const base = await buildReviewPackets(raw);
  const plan = object(await readJson(`${realignmentRoot}/preparation-plan.json`));

  if (
    base.summary.provenance === 'OBSERVED_OUTPUTS' &&
    hash(JSON.stringify(raw)) !== plan.sourceInputCanonicalSha256
  ) {
    throw new Error('Output pilot bukan cohort yang terikat pada persiapan v2');
  }

  const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);
  const packets = base.packets.map((packet) => alignReviewPacket(packet, overlay));
  const humanSheet = {
    ...base.humanSheet,
    reviews: base.humanSheet.reviews.map((review) => ({
      ...review,
      children: review.children.map((child) => ({
        ...child,
        packet: child.packet ? alignReviewPacket(child.packet, overlay) : null,
      })),
    })),
  };
  const prompt = await readFile(`${realignmentRoot}/judge-prompt.txt`, 'utf8');
  const rubric = await readJson(`${realignmentRoot}/rubric.json`);
  const requestBindings = {
    judgeConfigSha256: hash(await readFile(`${realignmentRoot}/judge-config.json`)),
    promptSha256: hash(prompt),
    rubricSha256: hash(await readFile(`${realignmentRoot}/rubric.json`)),
  };
  const requests = packets.map((packet) => makeCodexRequest(packet, requestBindings));

  return {
    ...base,
    packets,
    humanSheet,
    requests,
    rubric,
    prompt,
    summary: {
      ...base.summary,
      schemaVersion: 'eval-02-realignment-bundle-v2',
      status: 'PREPARED_FOR_REVIEW_NOT_EMPIRICALLY_CALIBRATED',
      instrumentRoot: realignmentRoot,
      ...requestBindings,
      protocolSha256: hash(await readFile(`${realignmentRoot}/protocol.json`)),
      referenceOverlaySha256: hash(await readFile(`${realignmentRoot}/reference-overrides.json`)),
      instrumentManifestSha256: hash(await readFile(`${realignmentRoot}/manifest.json`)),
      sourceInstrumentApproval: base.summary.instrumentApproval,
      instrumentApproval: 'PENDING_RESEARCHER_SEMANTIC_REVIEW',
      decisionDate: null,
      oldHumanRatingsReused: false,
      judgeTasksPrepared: requests.length,
      judgeSessionsExecuted: 0,
      humanExposureStatus: 'PENDING_RATER_SELECTION_ADR_HAS_SEEN_V1_JUDGE_RESULTS',
      icc: null,
      ci95: null,
      usage: null,
      costUsd: null,
      mainFreezeReady: false,
    },
  };
}

function fencedJson(value: unknown): string {
  const body = JSON.stringify(value, null, 2);
  const fence = '`'.repeat(
    Math.max(3, ...[...body.matchAll(/`+/g)].map((match) => match[0].length + 1)),
  );

  return `${fence}json\n${body}\n${fence}\n`;
}

export async function writeAlignedReviewPackets(inputPath: string, directory: string) {
  const bundle = await buildAlignedReviewPackets(await readJson(inputPath));
  const target = resolve(directory);

  // Exclusive root creation protects previous bundles, working sheets and frozen ratings.
  await mkdir(target, { mode: 0o700 });

  for (const name of [
    'human',
    'human/working',
    'human/reading',
    'judge',
    'judge/tasks',
    'private',
  ]) {
    await mkdir(resolve(target, name), { mode: 0o700 });
  }

  const bindings: Record<string, string> = {};
  const write = async (name: string, value: unknown, plain = false) => {
    const body = plain && typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n';

    await writeFile(resolve(target, name), body, { flag: 'wx', mode: 0o600 });
    bindings[name] = hash(body);
  };

  await write('summary.json', bundle.summary);
  await write('private/identity-key.json', bundle.privateIdentity);
  await write('human/rating-sheet.json', bundle.humanSheet);
  await write('human/working/rating-sheet.json', bundle.humanSheet);
  const rubricBody = await readFile(`${realignmentRoot}/rubric.json`, 'utf8');

  await write('human/rubric.json', rubricBody, true);
  await write('judge/rubric.json', rubricBody, true);
  await write('judge/packets.json', {
    schemaVersion: 'eval-02-judge-packets-v1',
    packets: bundle.packets,
  });
  await write('judge/requests.json', bundle.requests);
  await write('judge/response.schema.json', codexResponseSchema);
  await write(
    'human/assessment.schema.json',
    await readJson('tools/eval-02/judge-response.schema.json'),
  );

  const guide = await readFile(`${realignmentRoot}/scoring-guide.md`, 'utf8');

  await write('human/START_HERE.md', guide, true);
  await write('judge/scoring-guide.md', guide, true);
  await write('judge/judge-config.json', await readJson(`${realignmentRoot}/judge-config.json`));
  await write('protocol.json', await readJson(`${realignmentRoot}/protocol.json`));

  const index = [
    '# Paket manusia v2',
    '',
    'Baca START_HERE.md dan rubric.json, lalu isi working/rating-sheet.json.',
    '',
  ];
  const timing = ['reviewId,operation,activeSeconds'];

  for (const [position, review] of bundle.humanSheet.reviews.entries()) {
    const name = `${String(position + 1).padStart(3, '0')}-${review.reviewId.slice(0, 12)}.md`;

    await write(`human/reading/${name}`, `# Review ${position + 1}\n\n${fencedJson(review)}`, true);
    index.push(`- [Review ${position + 1}](reading/${name})`);

    for (const child of review.children) {
      timing.push(`${review.reviewId},${child.operation},`);
    }
  }

  await write('human/index.md', index.join('\n') + '\n', true);
  await write('human/working/timing.csv', timing.join('\n') + '\n', true);

  for (const request of bundle.requests) {
    await mkdir(resolve(target, 'judge/tasks', request.taskId), { mode: 0o700 });
    await write(`judge/tasks/${request.taskId}/request.json`, request);
    await write(
      `judge/tasks/${request.taskId}/prompt.txt`,
      codexPrompt(request, bundle.prompt, bundle.rubric),
      true,
    );
  }

  await write(
    'README.md',
    '# Persiapan kalibrasi EVAL-02 v2\n\nPaket offline; belum ada penilaian atau sesi model baru. Manusia dan judge memakai rubric serta reference overlay yang sama. Identitas mode dan transcript mapping hanya di private. Jangan membagikan direktori parent kepada penilai/judge.\n\nInstrumen v1 dan hasil historis dipertahankan. CLI judge/import v1 terikat pada v1 dan tidak boleh dipakai untuk mengimpor paket ini. Aktivasi eksekusi/impor v2 dan attestasi penilai ditetapkan pada task kalibrasi berikutnya dengan manifest/scope baru; paket prompt ini hanya bahan persiapan.\n\nKunci rating manusia dengan kondisi paparan yang sebenarnya sebelum hasil judge v2 dibuka. ADR telah melihat hasil v1, sehingga penilaian ulang ADR harus dilaporkan sebagai post-disclosure. Sesi baru, usage, biaya dan ICC belum tersedia; tidak ada otorisasi inference baru.\n',
    true,
  );
  await writeFile(resolve(target, 'bindings.json'), JSON.stringify(bindings, null, 2) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });

  return bundle.summary;
}
