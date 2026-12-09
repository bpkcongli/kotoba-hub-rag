import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { absent, type Mode, type Operation, type Outcome } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import {
  codexPrompt,
  codexResponseSchema,
  hexSchema,
  JUDGE_MODEL,
  makeCodexRequest,
  taskIdSchema,
  validateCodexResponse,
} from '@eval02/judge';
import { datasetRoot, hash, readJson, root, verifyBindings } from '@eval02/package';
import { strictObject, validateReviewPacket } from '@eval02/packets';
import { Ajv } from 'ajv';

function object(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Artefak judge harus object');
  }

  return value as Record<string, unknown>;
}

interface Identity {
  readonly reviewId: string;
  readonly operation: Operation;
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: number;
  readonly outcome: Outcome;
}

const ajv = new Ajv({ strict: true, allErrors: true });
const validateIdentity = ajv.compile<readonly Identity[]>({
  type: 'array',
  minItems: 96,
  maxItems: 96,
  items: {
    type: 'object',
    required: ['reviewId', 'operation', 'caseId', 'mode', 'repetition', 'outcome'],
    properties: {
      reviewId: hexSchema,
      operation: { enum: ['generate', 'evaluate', 'normalize', 'recommend'] },
      caseId: { type: 'string', pattern: '^pilot-[0-9]{3}$' },
      mode: { enum: ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] },
      repetition: { const: 1 },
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
    },
  },
});

export async function loadJudgeBundle(directory: string) {
  await verifyBindings();

  const target = resolve(directory);
  const bindingBytes = await readFile(resolve(target, 'bindings.json'));
  const bindings = object(JSON.parse(bindingBytes.toString()) as unknown);

  for (const path of ['summary.json', 'judge/packets.json', 'private/identity-key.json']) {
    if (bindings[path] !== hash(await readFile(resolve(target, path)))) {
      throw new Error('Binding paket berubah: ' + path);
    }
  }

  const summary = object(await readJson(resolve(target, 'summary.json')));
  const configuration = object(await readJson(`${root}/judge-config.json`));
  const sessionPolicy = object(configuration.sessionPolicy);

  for (const [field, path] of Object.entries({
    datasetSha256: `${datasetRoot}/pilot.json`,
    rubricSha256: `${root}/rubric.json`,
    judgeConfigSha256: `${root}/judge-config.json`,
    protocolSha256: `${root}/protocol.json`,
  })) {
    if (summary[field] !== hash(await readFile(path))) {
      throw new Error('Binding konfigurasi paket stale: ' + field);
    }
  }

  if (
    configuration.model !== JUDGE_MODEL ||
    configuration.provider !== 'openai' ||
    configuration.client !== 'CODEX' ||
    configuration.executionMode !== 'MANUAL_SEPARATE_CODEX_SESSION' ||
    configuration.endpoint !== null ||
    configuration.sdkRetries !== null ||
    configuration.applicationRetries !== 0 ||
    configuration.providerRetriesObservable !== false ||
    sessionPolicy.newSessionPerPacket !== true ||
    sessionPolicy.externalToolsAllowed !== false ||
    sessionPolicy.repositoryContextAllowed !== false ||
    sessionPolicy.humanScoresAllowed !== false ||
    object(configuration.parameters).reasoningEffort !== 'medium' ||
    configuration.providerFallback !== false ||
    configuration.modeFallback !== false
  ) {
    throw new Error('Judge harus Codex GPT-6.1 Sol pada sesi terpisah');
  }

  const raw = object(await readJson(resolve(target, 'judge/packets.json')));

  if (
    raw.schemaVersion !== 'eval-02-judge-packets-v1' ||
    !Array.isArray(raw.packets) ||
    Object.keys(raw).sort().join(',') !== 'packets,schemaVersion'
  ) {
    throw new Error('Bundle judge tidak valid');
  }

  const packets = raw.packets.map((value: unknown) => validateReviewPacket(value));
  const key = (row: { reviewId: string; operation: string }) => `${row.reviewId}-${row.operation}`;
  const identity = object(await readJson(resolve(target, 'private/identity-key.json'))).mapping;

  if (
    !validateIdentity(identity) ||
    new Set(identity.map(key)).size !== 96 ||
    packets.length > 96 ||
    new Set(packets.map(key)).size !== packets.length ||
    packets.some(
      (packet) =>
        !identity.some((row) => key(row) === key(packet) && row.outcome === 'DOMAIN_VALID_SUCCESS'),
    ) ||
    identity.filter((row) => row.outcome === 'DOMAIN_VALID_SUCCESS').length !== packets.length
  ) {
    throw new Error('Paket judge/identitas privat tidak cocok dengan jadwal');
  }

  const prompt = await readFile(`${root}/judge-prompt.txt`, 'utf8');
  const rubric = await readJson(`${root}/rubric.json`);
  const requestBindings = {
    judgeConfigSha256: hash(await readFile(`${root}/judge-config.json`)),
    promptSha256: hash(prompt),
    rubricSha256: hash(await readFile(`${root}/rubric.json`)),
  };
  const requests = packets.map((packet) => makeCodexRequest(packet, requestBindings));

  return {
    summary,
    configuration,
    identity,
    requests,
    prompt,
    rubric,
    bundleSha256: hash(bindingBytes),
  };
}

export async function planJudge(directory: string) {
  const loaded = await loadJudgeBundle(directory);

  return {
    schemaVersion: 'eval-02-codex-plan-v1',
    bundleSha256: loaded.bundleSha256,
    provenance: loaded.summary.provenance,
    scoreableSlots: loaded.requests.length,
    client: 'CODEX',
    executionMode: 'MANUAL_SEPARATE_CODEX_SESSION',
    model: JUDGE_MODEL,
    reasoningEffort: 'medium',
    toolingProviderCalls: 0,
    usage: null,
    costUsd: null,
    nextStep:
      'Export task files, assess each in a separate Codex session, then import operator-recorded submissions.',
  };
}

export async function exportCodexJudge(directory: string, outputDirectory: string) {
  const loaded = await loadJudgeBundle(directory);
  const target = resolve(outputDirectory);
  await mkdir(target, { mode: 0o700 });
  const files: Record<string, string> = {};
  const write = async (name: string, value: unknown, plain = false) => {
    const body = plain && typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n';
    await writeFile(resolve(target, name), body, { flag: 'wx', mode: 0o600 });
    files[name] = hash(body);
  };

  for (const request of loaded.requests) {
    await mkdir(resolve(target, request.taskId), { mode: 0o700 });
    await write(`${request.taskId}/request.json`, request);
    await write(`${request.taskId}/packet.json`, request.packet);
    await write(`${request.taskId}/rubric.json`, loaded.rubric);
    await write(`${request.taskId}/response.schema.json`, codexResponseSchema);
    await write(
      `${request.taskId}/prompt.txt`,
      codexPrompt(request, loaded.prompt, loaded.rubric),
      true,
    );
  }

  await write('submissions.schema.json', codexSubmissionSchema);

  await write(
    'README.md',
    '# Judge melalui Codex\n\nBuka satu sesi Codex baru per task; pilih GPT-6.1 Sol dan reasoning medium. Gunakan workspace kosong tanpa repository atau instruksi tambahan. Berikan hanya prompt.txt dari SATU folder task; prompt sudah memuat rubric, packet dan schema. Jangan berikan direktori parent, private, human, hasil judge lain, dataset atau percakapan implementasi ini. Jangan jalankan tool/web/subagent. Simpan JSON mentah dari final response.\n\nOperator mencatat metadata sesi pada salinan submission-template.json: pilih SCORED lalu tempel objek respons ke response, isi session yang benar-benar diamati. Model tidak mengisi metadata sesi. Pilihan model/isolasi sesi tetap attestasi operator, bukan bukti serving. Jangan memperbaiki skor atau rerun diam-diam; simpan riwayat seluruh percobaan. Penggunaan internal/retry/biaya yang tidak tersedia tetap null. Jika operator juga penilai manusia, nilai dan kunci lembar manusia SEBELUM menjalankan sesi Codex karena responsnya akan terlihat. Judge boleh lebih dahulu hanya bila operator lain merahasiakan hasilnya dari penilai.\n',
    true,
  );

  const template = {
    schemaVersion: 'eval-02-codex-submissions-v1',
    provenance: loaded.summary.provenance,
    submissions: loaded.requests.map((request) => ({
      taskId: request.taskId,
      requestSha256: request.requestSha256,
      status: 'NOT_EXECUTED',
      response: null,
      session: null,
    })),
  };
  await writeFile(
    resolve(target, 'submission-template.json'),
    JSON.stringify(template, null, 2) + '\n',
    { flag: 'wx', mode: 0o600 },
  );
  const manifest = {
    schemaVersion: 'eval-02-codex-export-v1',
    createdAt: new Date().toISOString(),
    bundleSha256: loaded.bundleSha256,
    provenance: loaded.summary.provenance,
    judgeConfigSha256: loaded.summary.judgeConfigSha256,
    instrumentManifestSha256: hash(await readFile(`${root}/manifest.json`)),
    tasks: loaded.requests.map((request) => ({
      taskId: request.taskId,
      requestSha256: request.requestSha256,
    })),
    files,
    toolingProviderCalls: 0,
    usage: null,
    costUsd: null,
    finalCalibrationApproved: false,
  };
  const manifestBody = JSON.stringify(manifest, null, 2) + '\n';
  await writeFile(resolve(target, 'manifest.json'), manifestBody, {
    flag: 'wx',
    mode: 0o600,
  });

  return {
    client: 'CODEX',
    model: JUDGE_MODEL,
    exportedTasks: loaded.requests.length,
    toolingProviderCalls: 0,
    usage: null,
    costUsd: null,
    manifestSha256: hash(manifestBody),
  };
}

interface SessionRecord {
  readonly model: typeof JUDGE_MODEL;
  readonly reasoningEffort: 'medium';
  readonly sessionReference: string;
  readonly referenceKind: 'CLIENT_SESSION_ID' | 'OPERATOR_LABEL';
  readonly modelSelectionEvidence: string;
  readonly clientVersion: string | null;
  readonly contextIsolated: true;
  readonly externalToolsUsed: false;
  readonly usage: null;
  readonly costUsd: null;
}

interface Submissions {
  readonly schemaVersion: 'eval-02-codex-submissions-v1';
  readonly provenance: 'OBSERVED_OUTPUTS' | 'SYNTHETIC_TEST';
  readonly submissions: readonly {
    readonly taskId: string;
    readonly requestSha256: string;
    readonly status: 'SCORED' | 'FAILED' | 'UNKNOWN' | 'NOT_EXECUTED';
    readonly response: unknown;
    readonly session: SessionRecord | null;
  }[];
}

const sessionSchema = strictObject({
  model: { const: JUDGE_MODEL },
  reasoningEffort: { const: 'medium' },
  sessionReference: { type: 'string', minLength: 1, maxLength: 1000 },
  referenceKind: { enum: ['CLIENT_SESSION_ID', 'OPERATOR_LABEL'] },
  modelSelectionEvidence: { type: 'string', minLength: 1, maxLength: 4000 },
  clientVersion: { type: ['string', 'null'] },
  contextIsolated: { const: true },
  externalToolsUsed: { const: false },
  usage: { type: 'null' },
  costUsd: { type: 'null' },
});

export const codexSubmissionSchema = strictObject({
  schemaVersion: { const: 'eval-02-codex-submissions-v1' },
  provenance: { enum: ['OBSERVED_OUTPUTS', 'SYNTHETIC_TEST'] },
  submissions: {
    type: 'array',
    maxItems: 96,
    items: strictObject({
      taskId: taskIdSchema,
      requestSha256: hexSchema,
      status: { enum: ['SCORED', 'FAILED', 'UNKNOWN', 'NOT_EXECUTED'] },
      response: {},
      session: { anyOf: [sessionSchema, { type: 'null' }] },
    }),
  },
});

const validateSubmissions = ajv.compile<Submissions>(codexSubmissionSchema);

export async function importCodexJudge(
  directory: string,
  exportDirectory: string,
  submissionsPath: string,
  outputDirectory: string,
) {
  const loaded = await loadJudgeBundle(directory);
  const exported = object(await readJson(resolve(exportDirectory, 'manifest.json')));

  if (
    exported.schemaVersion !== 'eval-02-codex-export-v1' ||
    exported.bundleSha256 !== loaded.bundleSha256 ||
    exported.judgeConfigSha256 !== loaded.summary.judgeConfigSha256 ||
    exported.provenance !== loaded.summary.provenance ||
    JSON.stringify(exported.tasks) !==
      JSON.stringify(
        loaded.requests.map((row) => ({ taskId: row.taskId, requestSha256: row.requestSha256 })),
      )
  ) {
    throw new Error('Ekspor Codex tidak cocok dengan paket/model/config aktif');
  }

  const bindings = object(exported.files);
  const expectedFiles = [
    'README.md',
    'submissions.schema.json',
    ...loaded.requests.flatMap((row) =>
      ['request.json', 'packet.json', 'rubric.json', 'response.schema.json', 'prompt.txt'].map(
        (name) => `${row.taskId}/${name}`,
      ),
    ),
  ];

  if (Object.keys(bindings).sort().join('\n') !== expectedFiles.sort().join('\n')) {
    throw new Error('Daftar berkas ekspor Codex tidak valid');
  }

  for (const path of expectedFiles) {
    if (bindings[path] !== hash(await readFile(resolve(exportDirectory, path)))) {
      throw new Error('Berkas ekspor Codex berubah: ' + path);
    }
  }

  // Rebuild expected task content as well as checking the exported hash inventory.
  // Rehashing an altered prompt/packet must not make it eligible for import.
  for (const request of loaded.requests) {
    const expected: Record<string, unknown> = {
      'request.json': request,
      'packet.json': request.packet,
      'rubric.json': loaded.rubric,
      'response.schema.json': codexResponseSchema,
      'prompt.txt': codexPrompt(request, loaded.prompt, loaded.rubric),
    };

    for (const [name, value] of Object.entries(expected)) {
      const body =
        name === 'prompt.txt' && typeof value === 'string'
          ? value
          : JSON.stringify(value, null, 2) + '\n';

      if (hash(await readFile(resolve(exportDirectory, request.taskId, name))) !== hash(body)) {
        throw new Error('Konten task Codex berubah dari paket/config yang terikat');
      }
    }
  }

  const source = await readFile(submissionsPath);
  const raw = await readJson(submissionsPath);

  if (
    !validateSubmissions(raw) ||
    raw.provenance !== loaded.summary.provenance ||
    new Set(raw.submissions.map((row) => row.taskId)).size !== raw.submissions.length
  ) {
    throw new Error('Submission Codex tidak valid/duplikat atau provenance tidak cocok');
  }

  const sessionReferences = raw.submissions.flatMap((row) =>
    row.session ? [row.session.sessionReference] : [],
  );

  if (new Set(sessionReferences).size !== sessionReferences.length) {
    throw new Error('Setiap task harus memakai sesi Codex terpisah');
  }

  for (const row of raw.submissions) {
    const request = loaded.requests.find((request) => request.taskId === row.taskId);

    if (
      !request ||
      request.requestSha256 !== row.requestSha256 ||
      (row.status === 'SCORED' && (row.session === null || row.response === null)) ||
      (row.status !== 'SCORED' && row.response !== null) ||
      (row.status === 'NOT_EXECUTED' && row.session !== null)
    ) {
      throw new Error('Submission tidak terikat task atau status/session/response bertentangan');
    }
  }

  const results = loaded.identity.map((identity) => {
    const taskId = `${identity.reviewId}-${identity.operation}`;
    const request = loaded.requests.find((row) => row.taskId === taskId);
    const submission = raw.submissions.find((row) => row.taskId === taskId);
    let status: string = request ? (submission?.status ?? 'NOT_IMPORTED') : 'OUTPUT_UNAVAILABLE';
    let validationError: string | null = null;
    let quality: ReturnType<typeof validateCodexResponse> | null = null;

    if (request && submission?.status === 'SCORED') {
      try {
        quality = validateCodexResponse(submission.response, request, identity);
      } catch (error) {
        status = 'INVALID_RESPONSE';
        validationError = error instanceof Error ? error.message : 'Assessment tidak valid';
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

    return {
      ...identity,
      taskId,
      status,
      validationError,
      ratings,
      quality,
      session: submission?.session ?? null,
      // Client-internal inference/retries are not observable from a manual submission.
      underlyingModelCalls: null,
      providerRetries: null,
      usage: null,
      costUsd: null,
      servedModelRevision: null,
      modelSelectionVerification: 'OPERATOR_ATTESTATION_NOT_PROVIDER_ATTESTATION',
    };
  });

  const report = {
    schemaVersion: 'eval-02-codex-import-v1',
    phase: 'JUDGE',
    client: 'CODEX',
    model: JUDGE_MODEL,
    provenance: raw.provenance,
    bundleSha256: loaded.bundleSha256,
    exportManifestSha256: hash(await readFile(resolve(exportDirectory, 'manifest.json'))),
    submissionsSha256: hash(source),
    recordedSessions: sessionReferences.length,
    validationInstrumentManifestSha256: hash(await readFile(`${root}/manifest.json`)),
    scheduledChildSlots: results.length,
    scoreableSlots: loaded.requests.length,
    acceptedAssessments: results.filter((row) => row.quality !== null).length,
    invalidAssessments: results.filter((row) => row.status === 'INVALID_RESPONSE').length,
    unimportedScoreableSlots: results.filter((row) => row.status === 'NOT_IMPORTED').length,
    toolingProviderCalls: 0,
    underlyingModelCalls: null,
    usage: null,
    estimatedCostUsd: null,
    reportedCostUsd: null,
    finalCalibrationApproved: false,
    results,
  };

  const target = resolve(outputDirectory);
  await mkdir(target, { mode: 0o700 });
  await writeFile(resolve(target, 'submissions.json'), source, { flag: 'wx', mode: 0o600 });
  await writeFile(resolve(target, 'report.json'), JSON.stringify(report, null, 2) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });

  return report;
}
