import { randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { type Mode, type Operation, type Outcome, absent } from '@eval/metric';
import { qualityComponents } from '@eval/quality';
import { pendingRatings } from '@eval02/assessment';
import {
  datasetRoot,
  hash,
  loadCalibrationSettings,
  loadPilot,
  loadPilotReadiness,
  readJson,
  root,
  verifyBindings,
} from '@eval02/package';
import { blindReview, modes, selectReview } from '@eval02/sampling';
import { Ajv } from 'ajv';
import type { Requests } from '@/contracts/types';
import { generationInput } from '@/modules/rag/application/generation/input';
import { validateOutput } from '@/modules/rag/application/generation/schema';

export interface ReviewPacket {
  readonly reviewId: string;
  readonly operation: Operation;
  readonly domainInput: unknown;
  readonly domainOutput: unknown;
  readonly suppliedEvidence: readonly {
    readonly id: string;
    readonly origin: 'DOMAIN_INPUT' | 'SELECTED_CONTEXT';
    readonly content: unknown;
  }[];
  readonly evaluatorReference: unknown;
}

interface Transcript {
  readonly instructions: string;
  readonly input: string;
}

export interface PacketInput {
  readonly schemaVersion: 'eval-02-output-import-v1';
  readonly provenance: 'OBSERVED_OUTPUTS' | 'SYNTHETIC_TEST';
  readonly datasetSha256: string;
  readonly transcriptAttestation: 'ACTUAL_GENERATOR_MESSAGES_WITHOUT_RECONSTRUCTION';
  readonly observations: readonly {
    readonly caseId: string;
    readonly mode: Mode;
    readonly repetition: 1;
    readonly operation: Operation;
    readonly outcome: Outcome;
    readonly domainOutput: unknown;
    readonly transcript: Transcript | null;
    readonly transcriptSha256: string | null;
  }[];
}

export function strictObject(properties: Record<string, unknown>) {
  return {
    type: 'object',
    additionalProperties: false,
    required: Object.keys(properties),
    properties,
  };
}

const operations = ['generate', 'evaluate', 'normalize', 'recommend'];
const hex = { type: 'string', pattern: '^[a-f0-9]{64}$' };
const text = { type: 'string', minLength: 1, maxLength: 500000 };

export const packetSchema = strictObject({
  reviewId: hex,
  operation: { enum: operations },
  domainInput: { type: 'object' },
  domainOutput: { type: 'object' },
  suppliedEvidence: {
    type: 'array',
    minItems: 2,
    maxItems: 256,
    items: strictObject({
      id: { type: 'string', pattern: '^(input|instructions|context-[0-9]+)$' },
      origin: { enum: ['DOMAIN_INPUT', 'SELECTED_CONTEXT'] },
      content: {},
    }),
  },
  evaluatorReference: { type: 'object' },
});

const ajv = new Ajv({ strict: true, allErrors: true });
const packetValidator = ajv.compile<ReviewPacket>(packetSchema);
const inputValidator = ajv.compile<PacketInput>(
  strictObject({
    schemaVersion: { const: 'eval-02-output-import-v1' },
    provenance: { enum: ['OBSERVED_OUTPUTS', 'SYNTHETIC_TEST'] },
    datasetSha256: hex,
    transcriptAttestation: { const: 'ACTUAL_GENERATOR_MESSAGES_WITHOUT_RECONSTRUCTION' },
    observations: {
      type: 'array',
      maxItems: 96,
      items: strictObject({
        caseId: { type: 'string', pattern: '^pilot-[0-9]{3}$' },
        mode: { enum: modes },
        repetition: { const: 1 },
        operation: { enum: operations },
        outcome: {
          enum: [
            'DOMAIN_VALID_SUCCESS',
            'EXPECTED_REJECTION',
            'FAILED',
            'TIMEOUT',
            'UNKNOWN',
            'NOT_EXECUTED',
          ],
        },
        domainOutput: { type: ['object', 'null'] },
        transcript: {
          anyOf: [strictObject({ instructions: text, input: text }), { type: 'null' }],
        },
        transcriptSha256: { anyOf: [hex, { type: 'null' }] },
      }),
    },
  }),
);

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function validateReviewPacket(raw: unknown): ReviewPacket {
  if (!packetValidator(raw)) {
    throw new Error('Packet tidak sesuai schema strict');
  }

  const ids = raw.suppliedEvidence.map((row) => row.id);
  const input = raw.suppliedEvidence.find((row) => row.id === 'input');
  const instructions = raw.suppliedEvidence.find((row) => row.id === 'instructions');

  if (
    new Set(ids).size !== ids.length ||
    input?.origin !== 'DOMAIN_INPUT' ||
    instructions?.origin !== 'DOMAIN_INPUT' ||
    typeof instructions.content !== 'string' ||
    !instructions.content.trim() ||
    !isDeepStrictEqual(input.content, raw.domainInput) ||
    raw.suppliedEvidence.some(
      (row) => row.id.startsWith('context-') && row.origin !== 'SELECTED_CONTEXT',
    )
  ) {
    throw new Error('Identitas atau isi supplied evidence tidak cocok');
  }

  return structuredClone(raw);
}

// Input is the exact generationInput() JSON, not reconstructed evidence from qrels.
function splitTranscript(transcript: Transcript, request: Requests[Operation], mode: Mode) {
  const raw: unknown = JSON.parse(transcript.input);

  if (!object(raw) || !Array.isArray(raw.evidence) || raw.evidence.length > 254) {
    throw new Error('Transcript input tidak memiliki evidence aktual');
  }

  const evidence = raw.evidence.map((value: unknown) => {
    if (
      !object(value) ||
      Object.keys(value).sort().join(',') !== 'chunkId,sourceId,text' ||
      typeof value.sourceId !== 'string' ||
      !value.sourceId ||
      typeof value.chunkId !== 'string' ||
      !value.chunkId ||
      typeof value.text !== 'string' ||
      !value.text.trim()
    ) {
      throw new Error('Selected context transcript tidak valid');
    }

    return { sourceId: value.sourceId, chunkId: value.chunkId, text: value.text };
  });

  if (mode === 'LLM_ONLY' && evidence.length) {
    throw new Error('LLM_ONLY tidak boleh memiliki selected context');
  }

  // generationInput accepts Evidence; only sourceId/chunkId/text affect serialization.
  const expected: unknown = JSON.parse(
    generationInput(
      request,
      evidence.map((row) => ({
        ...row,
        score: 0,
        scoreType: 'transcript',
      })),
    ),
  );

  if (!isDeepStrictEqual(raw, expected)) {
    throw new Error('Transcript tidak cocok dengan domain input DS-01/serializer generator');
  }

  const { evidence: _evidence, ...domainInput } = raw;
  void _evidence;
  const suppliedEvidence: ReviewPacket['suppliedEvidence'] = [
    { id: 'input', origin: 'DOMAIN_INPUT', content: domainInput },
    { id: 'instructions', origin: 'DOMAIN_INPUT', content: transcript.instructions },
    ...evidence.map((row, index) => ({
      id: `context-${index + 1}`,
      origin: 'SELECTED_CONTEXT' as const,
      content: row.text,
    })),
  ];

  return { domainInput, suppliedEvidence, evidence };
}

export async function buildReviewPackets(raw: unknown) {
  await verifyBindings();

  if (
    !inputValidator(raw) ||
    raw.datasetSha256 !== hash(await readFile(`${datasetRoot}/pilot.json`))
  ) {
    throw new Error('Import output atau binding dataset tidak valid');
  }

  const pilot = await loadPilot();
  const settings = await loadCalibrationSettings();
  const units = selectReview(
    pilot.cases.map((row) => ({
      caseId: row.case_id,
      split: row.split,
      useCase: row.evaluation.use_case,
      complexity: row.evaluation.complexity,
      operations: row.evaluation.required_operations,
    })),
    'pilot',
    settings.pilotSeed,
  );
  const secret = randomBytes(32).toString('hex');
  const mapping = blindReview(units, secret);
  const key = (row: { caseId: string; mode: Mode; repetition: number; operation: Operation }) =>
    JSON.stringify([row.caseId, row.mode, row.repetition, row.operation]);
  const observed = new Map(raw.observations.map((row) => [key(row), row]));

  if (
    observed.size !== raw.observations.length ||
    raw.observations.some(
      (row) =>
        !units.some(
          (unit) =>
            unit.caseId === row.caseId &&
            unit.mode === row.mode &&
            unit.operations.includes(row.operation),
        ),
    )
  ) {
    throw new Error('Observasi duplikat atau di luar jadwal pilot');
  }

  const packets: ReviewPacket[] = [];
  const privateRows: {
    reviewId: string;
    operation: Operation;
    caseId: string;
    mode: Mode;
    repetition: number;
    outcome: Outcome;
    transcriptSha256: string | null;
    evidenceMapping: unknown;
  }[] = [];
  const reviews = mapping.map((unit) => ({
    reviewId: unit.reviewId,
    children: unit.operations.map((operation) => {
      const item = pilot.cases.find((row) => row.case_id === unit.caseId);
      const child = item?.runtime_input.operations.find((row) => row.operation === operation);
      const reference = item?.evaluation.references.find((row) => row.operation === operation);
      const observation = observed.get(key({ ...unit, operation }));
      const outcome = observation?.outcome ?? 'NOT_EXECUTED';

      if (!child || !reference) {
        throw new Error('Required child/reference DS-01 hilang');
      }

      if (
        outcome === 'EXPECTED_REJECTION' &&
        !item?.evaluation.operations.some(
          (row) => row.child_id === child.child_id && row.expected_outcome === 'EXPECTED_REJECTION',
        )
      ) {
        throw new Error('Expected rejection tidak sesuai expectation DS-01');
      }

      let packet: ReviewPacket | null = null;
      let evidenceMapping: unknown = null;

      if (outcome === 'DOMAIN_VALID_SUCCESS' && observation) {
        if (
          !observation.transcript ||
          observation.transcriptSha256 !== hash(JSON.stringify(observation.transcript))
        ) {
          throw new Error('Success memerlukan transcript aktual beserta hash yang cocok');
        }

        const request = { payload: child.payload } as Requests[Operation];
        const split = splitTranscript(observation.transcript, request, unit.mode);

        if (validateOutput(operation, request, observation.domainOutput) !== null) {
          throw new Error('Output success gagal schema/domain validation');
        }

        packet = validateReviewPacket({
          reviewId: unit.reviewId,
          operation,
          domainInput: split.domainInput,
          domainOutput: observation.domainOutput,
          suppliedEvidence: split.suppliedEvidence,
          evaluatorReference: {
            requirements: reference.requirements,
            reference: reference.reference,
          },
        });
        evidenceMapping = split.evidence;
        packets.push(packet);
      } else if (
        observation &&
        (observation.domainOutput !== null ||
          observation.transcript !== null ||
          observation.transcriptSha256 !== null)
      ) {
        throw new Error(
          'Non-success harus tanpa output/transcript; simpan detail kegagalan pada arsip runtime',
        );
      }

      privateRows.push({
        reviewId: unit.reviewId,
        operation,
        caseId: unit.caseId,
        mode: unit.mode,
        repetition: unit.repetition,
        outcome,
        transcriptSha256: observation?.transcriptSha256 ?? null,
        evidenceMapping,
      });
      const ratings = packet
        ? pendingRatings()
        : Object.fromEntries(
            Object.keys(pendingRatings()).map((name) => [
              name,
              absent(
                outcome === 'EXPECTED_REJECTION' ? 'EXPECTED_REJECTION' : 'OUTPUT_UNAVAILABLE',
                outcome === 'EXPECTED_REJECTION' ? 'NOT_APPLICABLE' : 'NOT_EVALUABLE',
              ),
            ]),
          );

      return {
        operation,
        packetStatus: packet ? 'READY_FOR_RATING' : 'OUTPUT_UNAVAILABLE',
        packet,
        ratings: packet ? ratings : pendingRatings(),
        claims: [],
        rationale: Object.fromEntries(qualityComponents.map((name) => [name, ''])),
        notes: '',
        // Outcome-specific N/A/NE is private until ratings are frozen.
        privateRatings: ratings,
      };
    }),
  }));
  const humanReviews = reviews.map((row) => ({
    ...row,
    children: row.children.map(({ privateRatings: _privateRatings, ...child }) => {
      void _privateRatings;
      return child;
    }),
  }));

  return {
    packets,
    humanSheet: {
      schemaVersion: 'eval-02-human-review-v1',
      provenance: raw.provenance,
      humanRaterId: null,
      frozenAt: null,
      reviews: humanReviews,
    },
    privateIdentity: {
      secret,
      mapping: privateRows,
      unavailableRatings: reviews.map((row) => ({
        reviewId: row.reviewId,
        children: row.children.map((child) => ({
          operation: child.operation,
          ratings: child.privateRatings,
        })),
      })),
    },
    summary: {
      schemaVersion: 'eval-02-review-bundle-v1',
      provenance: raw.provenance,
      inputSha256: hash(JSON.stringify(raw)),
      datasetSha256: raw.datasetSha256,
      rubricSha256: hash(await readFile(`${root}/rubric.json`)),
      judgeConfigSha256: hash(await readFile(`${root}/judge-config.json`)),
      protocolSha256: hash(await readFile(`${root}/protocol.json`)),
      parentUnits: mapping.length,
      childSlots: privateRows.length,
      observedSlots: observed.size,
      scoreableSlots: packets.length,
      unavailableSlots: privateRows.length - packets.length,
      observedHumanRatings: 0,
      observedJudgeRatings: 0,
      providerCalls: 0,
      blindingLimitation:
        'Domain text/context may reveal treatment; transcript provenance is exporter attestation, not independently verified.',
      ...(await loadPilotReadiness(pilot)),
      pilotRunAuthorized: false,
      paidExecutionAuthorized: false,
      finalCalibrationApproved: false,
    },
  };
}

export async function writeReviewPackets(inputPath: string, directory: string) {
  const bundle = await buildReviewPackets(await readJson(inputPath));
  const target = resolve(directory);
  await mkdir(target, { mode: 0o700 });

  for (const child of ['human', 'judge', 'private']) {
    await mkdir(resolve(target, child), { mode: 0o700 });
  }

  const files: Record<string, unknown> = {
    'summary.json': bundle.summary,
    'private/identity-key.json': bundle.privateIdentity,
    'human/rating-sheet.json': bundle.humanSheet,
    'human/rubric.json': await readJson(`${root}/rubric.json`),
    'judge/packets.json': { schemaVersion: 'eval-02-judge-packets-v1', packets: bundle.packets },
  };
  const bindings: Record<string, string> = {};

  for (const [name, value] of Object.entries(files)) {
    const body = JSON.stringify(value, null, 2) + '\n';
    await writeFile(resolve(target, name), body, { flag: 'wx', mode: 0o600 });
    bindings[name] = hash(body);
  }

  // JSON code fences keep learner content inert in Markdown; use a fence longer than any input run.
  const content = JSON.stringify(bundle.humanSheet, null, 2);
  const fence = '`'.repeat(
    Math.max(3, ...[...content.matchAll(/`+/g)].map((match) => match[0].length + 1)),
  );
  const markdown = `# Paket penilaian manusia\n\nNilai secara mandiri memakai rubric.json. Jangan membuka direktori judge atau private. Isi rating-sheet.json, claims dan notes; setiap rating memakai status/value/numerator/denominator/reason. Kunci rating sebelum membuka hasil judge. Output tidak tersedia tidak diberi skor semantik.\n\n${fence}json\n${content}\n${fence}\n`;
  await writeFile(resolve(target, 'human/review.md'), markdown, { flag: 'wx', mode: 0o600 });
  bindings['human/review.md'] = hash(markdown);
  await writeFile(resolve(target, 'bindings.json'), JSON.stringify(bindings, null, 2) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });

  return bundle.summary;
}
