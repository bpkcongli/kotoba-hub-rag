import { createHash, randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { type Operation } from '@eval/metric';
import { pendingRatings } from '@eval02/assessment';
import { blindReview, selectReview, type ReviewCase } from '@eval02/sampling';
import { Ajv } from 'ajv';
import addFormats from 'ajv-formats';
import type { Requests } from '@/contracts/types';

export const root = 'research/evaluation/eval-02-v1';
export const datasetRoot = 'research/datasets/ds-01-v4';
export const hash = (body: string | Buffer): string =>
  createHash('sha256').update(body).digest('hex');

export async function readJson(path: string): Promise<unknown> {
  const body = await readFile(path);

  if (body.byteLength > 32 * 1024 * 1024) {
    throw new Error('Artefak evaluasi melebihi 32 MiB');
  }

  return JSON.parse(body.toString('utf8')) as unknown;
}

function object(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Artefak harus object');
  }

  return raw as Record<string, unknown>;
}

export async function verifyBindings(): Promise<void> {
  const manifest = object(await readJson(`${root}/manifest.json`));

  for (const [path, expected] of Object.entries(object(manifest.files))) {
    if (typeof expected !== 'string' || expected !== hash(await readFile(path))) {
      throw new Error(`Binding EVAL-02 berubah: ${path}`);
    }
  }
}

export async function loadCalibrationSettings() {
  const protocol = object(await readJson(`${root}/protocol.json`));
  const pilot = object(protocol.pilot);
  const ci = object(object(protocol.icc).ci);

  if (
    pilot.repetitions !== 1 ||
    typeof pilot.seed !== 'string' ||
    !pilot.seed.trim() ||
    typeof ci.seed !== 'string' ||
    !ci.seed.trim() ||
    ci.replicates !== 10000
  ) {
    throw new Error('Konfigurasi instrumen EVAL-02 berubah; perlukan versi/policy yang eksplisit');
  }

  return { pilotSeed: pilot.seed, bootstrapSeed: ci.seed, bootstrapReplicates: ci.replicates };
}

export interface PilotDataset {
  readonly dataset_version: string;
  readonly cases: readonly {
    readonly case_id: string;
    readonly split: 'pilot';
    readonly runtime_input: {
      readonly operations: readonly {
        readonly child_id: string;
        readonly operation: Operation;
        readonly corpus_version: string;
        readonly payload: Requests[Operation]['payload'];
      }[];
    };
    readonly evaluation: {
      readonly use_case: ReviewCase['useCase'];
      readonly complexity: ReviewCase['complexity'];
      readonly required_operations: readonly Operation[];
      readonly operations: readonly {
        readonly child_id: string;
        readonly expected_outcome: string;
        readonly expected_route: 'FAST' | 'DEEP' | 'NONE';
      }[];
      readonly references: readonly {
        readonly operation: Operation;
        readonly requirements: readonly string[];
        readonly reference: unknown;
        readonly rubric_id: string;
      }[];
    };
  }[];
}

export async function loadPilot(): Promise<PilotDataset> {
  const ajv = new Ajv({ strict: true, allErrors: true });
  addFormats.default(ajv);

  for (const name of ['domain', 'contract']) {
    ajv.addSchema(object(await readJson(`contracts/v1/${name}.schema.json`)));
  }

  const validate = ajv.compile<PilotDataset>(
    object(await readJson(`${datasetRoot}/dataset.schema.json`)),
  );
  const raw = await readJson(`${datasetRoot}/pilot.json`);

  if (!validate(raw) || raw.dataset_version !== 'ds-01-pilot-v4') {
    throw new Error('Dataset pilot tidak sesuai schema atau versi EVAL-02');
  }

  return raw;
}

export function pilotReadiness(
  protocolRaw: unknown,
  reviewRaw: unknown,
  caseIds: readonly string[],
) {
  const protocol = object(protocolRaw);
  const review = object(reviewRaw);
  const rows = Array.isArray(review.cases) ? review.cases.map(object) : [];
  const approvedCases = rows.filter(
    (row) =>
      row.decision === 'APPROVED' &&
      typeof row.reviewer === 'string' &&
      row.reviewer.trim().length > 0 &&
      typeof row.reviewed_at === 'string' &&
      Number.isFinite(Date.parse(row.reviewed_at)),
  );
  const datasetApproved =
    review.status === 'APPROVED' &&
    caseIds.length > 0 &&
    rows.length === caseIds.length &&
    approvedCases.length === caseIds.length &&
    new Set(rows.map((row) => row.case_id)).size === caseIds.length &&
    rows.every((row) => caseIds.includes(String(row.case_id)));
  const approved = protocol.status === 'APPROVED_FOR_PILOT_CALIBRATION_PENDING';
  const decision =
    protocol.researcherDecision === null ? null : object(protocol.researcherDecision);

  if (
    approved &&
    (!datasetApproved ||
      decision?.status !== 'APPROVED_FOR_PILOT' ||
      typeof decision.reviewer !== 'string' ||
      !decision.reviewer.trim() ||
      typeof decision.date !== 'string' ||
      !Number.isFinite(Date.parse(decision.date)) ||
      protocol.humanValidation !== false ||
      protocol.mainFreezeReady !== false ||
      protocol.pilotRunAuthorized !== false ||
      protocol.paidExecutionAuthorized !== false)
  ) {
    throw new Error(
      'Persetujuan instrumen pilot memerlukan review lengkap dan batas otorisasi jelas',
    );
  }

  return {
    instrumentApproval: approved ? 'APPROVED_FOR_PILOT' : 'PENDING_RESEARCHER',
    datasetReview: datasetApproved ? 'APPROVED' : 'PENDING_RESEARCHER',
    approvedCases: approvedCases.length,
    decisionDate: approved ? decision?.date : null,
    repetitionDecision: object(protocol.pilot).repetitionStatus,
  };
}

export async function loadPilotReadiness(pilot: PilotDataset) {
  const protocol = object(await readJson(`${root}/protocol.json`));
  const readiness = pilotReadiness(
    protocol,
    await readJson(`${datasetRoot}/review.json`),
    pilot.cases.map((row) => row.case_id),
  );

  if (readiness.instrumentApproval === 'APPROVED_FOR_PILOT') {
    const amendment = protocol.datasetBindingAmendment
      ? object(protocol.datasetBindingAmendment)
      : null;

    if (protocol.datasetVersion !== pilot.dataset_version) {
      throw new Error('Binding versi dataset berbeda dari instrumen pilot');
    }

    if (amendment && amendment.datasetVersion !== pilot.dataset_version) {
      throw new Error('Amendemen dataset berbeda dari pilot aktif');
    }

    const bindings = object(
      amendment?.instrumentBindings ?? object(protocol.researcherDecision).instrumentBindings,
    );

    for (const [path, expected] of Object.entries(bindings)) {
      if (typeof expected !== 'string' || expected !== hash(await readFile(path))) {
        throw new Error(`Instrumen berbeda dari persetujuan pilot: ${path}`);
      }
    }
  }

  return readiness;
}

export async function preparePilot(directory: string) {
  await verifyBindings();

  const pilot = await loadPilot();
  const readiness = await loadPilotReadiness(pilot);
  const cases = pilot.cases.map((row) => ({
    caseId: row.case_id,
    split: row.split,
    useCase: row.evaluation.use_case,
    complexity: row.evaluation.complexity,
    operations: row.evaluation.required_operations,
  }));
  const settings = await loadCalibrationSettings();
  const units = selectReview(cases, 'pilot', settings.pilotSeed);
  const key = randomBytes(32).toString('hex');
  const mapping = blindReview(units, key);
  const sheet = mapping.map((row) => ({
    reviewId: row.reviewId,
    packetStatus: 'PENDING_OBSERVED_OUTPUT_AND_EVIDENCE',
    children: row.operations.map((operation) => ({
      operation,
      ratings: pendingRatings(),
      notes: '',
    })),
  }));
  const target = resolve(directory);

  // Exclusive creation prevents overwriting prior human ratings. Private files never go to reviewers.
  await mkdir(target, { mode: 0o700 });
  await mkdir(resolve(target, 'private'), { mode: 0o700 });
  await mkdir(resolve(target, 'human'), { mode: 0o700 });
  const write = async (name: string, value: unknown): Promise<void> => {
    await writeFile(resolve(target, name), JSON.stringify(value, null, 2) + '\n', {
      flag: 'wx',
      mode: 0o600,
    });
  };

  await write('private/identity-key.json', { secret: key, mapping });
  await write('human/rating-sheet.json', {
    schemaVersion: 'eval-02-human-sheet-template-v1',
    status: 'TEMPLATE_NOT_SCORED',
    humanRaterId: null,
    frozenAt: null,
    reviews: sheet,
  });

  const summary = {
    schemaVersion: 'eval-02-pilot-preparation-v1',
    status: 'OFFLINE_TEMPLATE_PENDING_OUTPUTS_AND_RATINGS',
    ...readiness,
    datasetVersion: pilot.dataset_version,
    datasetSha256: hash(await readFile(`${datasetRoot}/pilot.json`)),
    rubricSha256: hash(await readFile(`${root}/rubric.json`)),
    judgeConfigSha256: hash(await readFile(`${root}/judge-config.json`)),
    protocolSha256: hash(await readFile(`${root}/protocol.json`)),
    repetitions: 1,
    pilotRunAuthorized: false,
    paidExecutionAuthorized: false,
    cases: cases.length,
    parentUnits: units.length,
    childSlots: units.reduce((sum, row) => sum + row.operations.length, 0),
    observedOutputs: 0,
    humanRatings: 0,
    judgeRatings: 0,
    providerCalls: 0,
    finalCalibrationApproved: false,
  };
  await write('summary.json', summary);

  return summary;
}
