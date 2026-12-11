import { readFile, writeFile } from 'node:fs/promises';
import { agreementReport, type AgreementRow } from '@eval02/icc';
import inputSchema from '@eval02/icc-input.schema.json' with { type: 'json' };
import {
  datasetRoot,
  hash,
  loadCalibrationSettings,
  loadPilot,
  preparePilot,
  readJson,
  root,
  verifyBindings,
} from '@eval02/package';
import { Ajv } from 'ajv';

interface AgreementInput {
  readonly schemaVersion: 'eval-02-agreement-input-v1';
  readonly phase: 'PILOT_CALIBRATION' | 'MAIN_AUDIT';
  readonly provenance: 'OBSERVED_RATINGS' | 'SYNTHETIC_TEST';
  readonly datasetSha256: string;
  readonly rubricSha256: string;
  readonly judgeConfigSha256: string;
  readonly humanRaterId: string;
  readonly humanFrozenBeforeJudgeDisclosure: boolean;
  readonly operation: string;
  readonly metric: string;
  readonly rows: readonly AgreementRow[];
}

const [action, input, output, ...extra] = process.argv.slice(2);

if (!input || extra.length) {
  throw new Error(
    'Gunakan eval02:prepare -- output-directory atau eval02:icc -- input.json output.json',
  );
}

if (action === 'prepare' && output === undefined) {
  console.log(JSON.stringify(await preparePilot(input), null, 2));
} else if (action === 'icc' && output !== undefined) {
  await verifyBindings();
  const validate = new Ajv({ strict: true, allErrors: true }).compile<AgreementInput>(inputSchema);
  const raw = await readJson(input);

  if (!validate(raw)) {
    throw new Error('Input agreement tidak sesuai schema strict');
  }

  if (
    raw.rubricSha256 !== hash(await readFile(`${root}/rubric.json`)) ||
    raw.judgeConfigSha256 !== hash(await readFile(`${root}/judge-config.json`)) ||
    !raw.humanFrozenBeforeJudgeDisclosure
  ) {
    throw new Error('Binding rubric/judge atau blinding rating manusia tidak cocok');
  }

  // Main audit consumes its frozen main dataset binding; this pilot tool cannot attest that binding.
  if (
    raw.phase !== 'PILOT_CALIBRATION' ||
    raw.datasetSha256 !== hash(await readFile(`${datasetRoot}/pilot.json`))
  ) {
    throw new Error(
      'CLI kalibrasi hanya menerima binding DS-01 v4 pilot; main memakai harness frozen',
    );
  }

  if (raw.metric === 'Q' && raw.operation !== 'PARENT') {
    throw new Error('ICC Q memakai unit parent, bukan skor child');
  }

  if (raw.provenance === 'OBSERVED_RATINGS') {
    const configured = new Ajv({ strict: true }).compile({
      type: 'object',
      required: ['status', 'provider', 'client', 'executionMode', 'model'],
      properties: {
        status: { enum: ['CONFIGURED_FOR_PILOT', 'MODEL_SELECTED_PENDING_CALIBRATION'] },
        provider: { type: 'string', minLength: 1 },
        client: { const: 'CODEX' },
        executionMode: { const: 'MANUAL_SEPARATE_CODEX_SESSION' },
        model: { const: 'gpt-6.1-sol' },
      },
    });

    if (!configured(await readJson(`${root}/judge-config.json`))) {
      throw new Error('Observed ratings memerlukan judge terkonfigurasi dan binding model aktual');
    }
  }

  const pilot = await loadPilot();

  if (
    raw.rows.some((row) => {
      const item = pilot.cases.find((item) => item.case_id === row.caseId);

      return (
        !item ||
        row.repetition !== 1 ||
        row.stratum !== `${item.evaluation.use_case}/${item.evaluation.complexity}` ||
        (raw.operation !== 'PARENT' &&
          !item.evaluation.required_operations.some((operation) => operation === raw.operation))
      );
    })
  ) {
    throw new Error('Agreement rows tidak cocok dengan case/operasi/stratum/repetition pilot');
  }

  const settings = await loadCalibrationSettings();
  const report = {
    schemaVersion: 'eval-02-agreement-report-v1',
    status: 'COMPUTATIONAL_REPORT_NOT_RESEARCHER_SIGNOFF',
    inputSha256: hash(await readFile(input)),
    phase: raw.phase,
    provenance: raw.provenance,
    operation: raw.operation,
    metric: raw.metric,
    humanRaterId: raw.humanRaterId,
    humanFrozenBeforeJudgeDisclosure: raw.humanFrozenBeforeJudgeDisclosure,
    bindings: {
      datasetSha256: raw.datasetSha256,
      rubricSha256: raw.rubricSha256,
      judgeConfigSha256: raw.judgeConfigSha256,
      protocolSha256: hash(await readFile(`${root}/protocol.json`)),
    },
    agreement: agreementReport(raw.rows, {
      seed: settings.bootstrapSeed,
      bootstrapReplicates: settings.bootstrapReplicates,
    }),
  };
  await writeFile(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  console.log(JSON.stringify(report, null, 2));
} else {
  throw new Error('Argumen EVAL-02 tidak valid');
}
