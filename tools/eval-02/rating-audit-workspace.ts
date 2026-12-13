import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseHumanSheet, validateHumanRatings } from '@eval02/human-rating';
import { loadJudgeBundle } from '@eval02/judge-run';
import { hash, readJson } from '@eval02/package';
import { strictObject } from '@eval02/packets';
import {
  buildHumanImpactAudit,
  type AuditOverride,
  type IdentityPair,
} from '@eval02/rating-impact';
import { realignmentRoot, verifyRealignmentInstrument } from '@eval02/realignment';
import { Ajv } from 'ajv';

export interface ImpactPolicy {
  readonly schemaVersion: 'eval-02-human-rating-impact-policy-v1';
  readonly sourceHumanSheet: string;
  readonly sourceHumanSheetSha256: string;
  readonly sourceRaterId: string;
  readonly sourceBundle: string;
  readonly targetBundle: string;
  readonly targetRubricSha256: string;
  readonly overrides: readonly AuditOverride[];
}

const text = { type: 'string', minLength: 1 };
const sha = { type: 'string', pattern: '^[a-f0-9]{64}$' };
const ajv = new Ajv({ strict: true, allErrors: true });
const validatePolicy = ajv.compile<ImpactPolicy>({
  type: 'object',
  required: [
    'schemaVersion',
    'sourceHumanSheet',
    'sourceHumanSheetSha256',
    'sourceRaterId',
    'sourceBundle',
    'targetBundle',
    'targetRubricSha256',
    'overrides',
  ],
  properties: {
    schemaVersion: { const: 'eval-02-human-rating-impact-policy-v1' },
    sourceHumanSheet: text,
    sourceHumanSheetSha256: sha,
    sourceRaterId: text,
    sourceBundle: text,
    targetBundle: text,
    targetRubricSha256: sha,
    overrides: {
      type: 'array',
      items: strictObject({
        sourceReviewId: sha,
        operation: { const: 'generate' },
        component: { const: 'answer_correctness' },
        category: { const: 'REVISE' },
        ruleId: text,
        sourceRationaleSha256: sha,
        reason: text,
      }),
    },
  },
});

type Identity = Awaited<ReturnType<typeof loadJudgeBundle>>['identity'][number];
const validateIdentities = ajv.compile<readonly Identity[]>({
  type: 'array',
  minItems: 96,
  maxItems: 96,
  items: {
    type: 'object',
    required: ['reviewId', 'operation', 'caseId', 'mode', 'repetition', 'outcome'],
    properties: {
      reviewId: sha,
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

function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw !== null && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

export async function loadHumanAuditSources() {
  await verifyRealignmentInstrument();

  const rawPolicy = await readJson(`${realignmentRoot}/human-rating-audit-policy.json`);

  assert.ok(validatePolicy(rawPolicy), 'Policy audit tidak valid');

  const policy = rawPolicy;
  const sourceBytes = await readFile(policy.sourceHumanSheet);

  assert.equal(hash(sourceBytes), policy.sourceHumanSheetSha256, 'Arsip manusia v1 berubah');
  assert.equal(
    hash(await readFile(`${realignmentRoot}/rubric.json`)),
    policy.targetRubricSha256,
    'Rubric v2 berbeda dari scope audit',
  );

  const sourceBundle = await loadJudgeBundle(policy.sourceBundle);
  const source = parseHumanSheet(await readJson(policy.sourceHumanSheet));
  const originalTemplate = await readJson(resolve(policy.sourceBundle, 'human/rating-sheet.json'));
  const validated = validateHumanRatings(source, originalTemplate, sourceBundle);

  assert.equal(source.humanRaterId, policy.sourceRaterId);
  assert.equal(validated.observedAssessments, 87);

  const freezePath = resolve(policy.sourceHumanSheet, '..', 'freeze.json');
  const freeze = object(await readJson(freezePath));

  assert.equal(freeze.frozenSheetSha256, policy.sourceHumanSheetSha256);
  assert.equal(freeze.humanFrozenBeforeJudgeDisclosure, true);
  assert.equal(freeze.recordedAt, source.frozenAt);

  const target = parseHumanSheet(
    await readJson(resolve(policy.targetBundle, 'human/rating-sheet.json')),
  );
  const baseBindingsBytes = await readFile(resolve(policy.targetBundle, 'bindings.json'));
  const baseBindings = object(JSON.parse(baseBindingsBytes.toString()) as unknown);

  for (const path of [
    'summary.json',
    'human/rating-sheet.json',
    'human/rubric.json',
    'private/identity-key.json',
    'judge/packets.json',
  ]) {
    assert.equal(
      hash(await readFile(resolve(policy.targetBundle, path))),
      baseBindings[path],
      `Template v2 berubah: ${path}`,
    );
  }

  const baseSummary = object(await readJson(resolve(policy.targetBundle, 'summary.json')));
  const historicalManifest = `${realignmentRoot}/history/before-rating-audit-20261213/manifest.json`;

  assert.equal(baseSummary.instrumentManifestSha256, hash(await readFile(historicalManifest)));
  assert.equal(baseSummary.rubricSha256, policy.targetRubricSha256);

  const targetIdentity = object(
    await readJson(resolve(policy.targetBundle, 'private/identity-key.json')),
  ).mapping;

  assert.ok(validateIdentities(targetIdentity), 'Mapping tujuan tidak valid');

  const key = (row: Identity) =>
    JSON.stringify([row.caseId, row.mode, row.repetition, row.operation]);
  const sourceMap = new Map(sourceBundle.identity.map((row) => [key(row), row]));
  const pairs: IdentityPair[] = targetIdentity.map((row) => {
    const old = sourceMap.get(key(row));

    assert.ok(old && old.outcome === row.outcome, 'Join case/mode/repetition/outcome tidak cocok');

    return { sourceReviewId: old.reviewId, targetReviewId: row.reviewId, operation: row.operation };
  });

  assert.equal(new Set(targetIdentity.map(key)).size, 96);

  return {
    policy,
    source,
    target,
    pairs,
    targetIdentity,
    sourceBundle,
    baseBindingsSha256: hash(baseBindingsBytes),
    freezePath,
  };
}

function fenced(value: unknown): string {
  const body = JSON.stringify(value, null, 2);
  const fence = '`'.repeat(
    Math.max(3, ...[...body.matchAll(/`+/g)].map((match) => match[0].length + 1)),
  );

  return `${fence}json\n${body}\n${fence}\n`;
}

export async function writeHumanAudit(directory: string) {
  const loaded = await loadHumanAuditSources();
  const overlay = await readJson(`${realignmentRoot}/reference-overrides.json`);
  const audit = buildHumanImpactAudit(
    loaded.source,
    loaded.target,
    loaded.pairs,
    overlay,
    loaded.policy.overrides,
  );
  const counts = { RETAINABLE: 0, CONFIRM: 0, REVISE: 0 };
  const byOperation = Object.fromEntries(
    ['generate', 'evaluate', 'normalize', 'recommend'].map((name) => [
      name,
      { RETAINABLE: 0, CONFIRM: 0, REVISE: 0 },
    ]),
  );

  for (const row of audit.rows) {
    counts[row.category] += 1;
    const group = byOperation[row.operation];

    assert.ok(group);

    group[row.category] += 1;
  }

  assert.equal(audit.rows.length, 609);

  const recordedAt = new Date().toISOString();
  const summary = {
    schemaVersion: 'eval-02-human-rating-impact-summary-v1',
    task: 'EVAL-02B',
    status: 'AI_ASSISTED_IMPACT_AUDIT_NOT_NEW_HUMAN_RATINGS',
    recordedAt,
    sourceHumanRaterId: loaded.source.humanRaterId,
    sourceHumanFrozenAt: loaded.source.frozenAt,
    originalHumanBeforeV1Disclosure: true,
    auditAfterV1Disclosure: true,
    newHumanReviewObserved: false,
    policySha256: hash(await readFile(`${realignmentRoot}/human-rating-audit-policy.json`)),
    instrumentManifestSha256: hash(await readFile(`${realignmentRoot}/manifest.json`)),
    sourceHumanSheetSha256: loaded.policy.sourceHumanSheetSha256,
    sourceV2BundleBindingsSha256: loaded.baseBindingsSha256,
    parents: 72,
    childSlots: 96,
    scoreableChildren: 87,
    unavailableChildren: 9,
    auditedComponentPositions: audit.rows.length,
    sourceNumericPositions: audit.rows.filter((row) => row.sourceRating.status === 'OK').length,
    sourceNotApplicablePositions: audit.rows.filter(
      (row) => row.sourceRating.status === 'NOT_APPLICABLE',
    ).length,
    sourceNotEvaluablePositions: audit.rows.filter(
      (row) => row.sourceRating.status === 'NOT_EVALUABLE',
    ).length,
    unavailablePositionsExcluded: 63,
    counts,
    byOperation,
    pendingComponentActions: counts.CONFIRM + counts.REVISE,
    prefilledNumericScores: audit.rows.filter(
      (row) => row.category === 'RETAINABLE' && row.sourceRating.status === 'OK',
    ).length,
    judgeScoresRead: false,
    iccUsedForSelection: false,
    sourceScoresAltered: false,
    finalCalibrationApproved: false,
    paidExecutionAuthorized: false,
    judgeSessionsExecuted: 0,
    icc: null,
    ci95: null,
  };
  const target = resolve(directory);

  await mkdir(target, { mode: 0o700 });

  for (const name of ['human', 'human/working', 'human/reading', 'private']) {
    await mkdir(resolve(target, name), { mode: 0o700 });
  }

  const bindings: Record<string, string> = {};
  const write = async (name: string, value: unknown, plain = false) => {
    const body = plain && typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n';

    await writeFile(resolve(target, name), body, { flag: 'wx', mode: 0o600 });
    bindings[name] = hash(body);
  };

  await write('summary.json', summary);
  await write('human/audit.json', {
    schemaVersion: 'eval-02-human-rating-impact-audit-v1',
    sourceHumanSheetSha256: loaded.policy.sourceHumanSheetSha256,
    recordedAt,
    rows: audit.rows,
  });
  await write('human/source-assessments.json', audit.sourceAssessments);
  await write('human/rating-sheet.template.json', loaded.target);
  await write('human/working/rating-sheet.json', audit.working);
  await write('human/working/review-decisions.json', {
    schemaVersion: 'eval-02-human-impact-review-decisions-v1',
    reviewerId: null,
    reviewedAt: null,
    rubricReviewApproved: null,
    carryForwardApproved: null,
    exposure: 'POST_DISCLOSURE_OF_V1_JUDGE_SCORES',
    actions: audit.rows.map((row) => ({
      actionId: row.actionId,
      decision: row.category === 'RETAINABLE' ? 'PROPOSED_CARRY_FORWARD' : null,
    })),
  });
  await write('private/provenance.json', {
    sourceHumanSheet: loaded.policy.sourceHumanSheet,
    sourceHumanSheetSha256: loaded.policy.sourceHumanSheetSha256,
    sourceFreezeRecord: loaded.freezePath,
    sourceFreezeRecordSha256: hash(await readFile(loaded.freezePath)),
    sourceBundle: loaded.policy.sourceBundle,
    targetBaseBundle: loaded.policy.targetBundle,
    pairs: loaded.pairs,
    targetIdentity: loaded.targetIdentity,
  });
  await write('human/rubric.json', await readFile(`${realignmentRoot}/rubric.json`, 'utf8'), true);
  await write(
    'human/scoring-guide.md',
    await readFile(`${realignmentRoot}/scoring-guide.md`, 'utf8'),
    true,
  );
  await write(
    'human/assessment.schema.json',
    await readFile('tools/eval-02/judge-response.schema.json', 'utf8'),
    true,
  );

  const index = [
    '# Daftar pemeriksaan rating manusia v2',
    '',
    `Dapat dipertahankan: ${counts.RETAINABLE}; perlu dikonfirmasi: ${counts.CONFIRM}; perlu direvisi: ${counts.REVISE}. Jumlah tersebut adalah posisi komponen, termasuk N/A/NE, bukan jumlah output.`,
    '',
    'Mulai dari START_HERE.md. Kerjakan komponen CONFIRM/REVISE; komponen RETAINABLE sudah disalin sebagai usulan dan memerlukan persetujuan global Anda.',
    '',
  ];
  const queue = [
    '# Komponen yang membutuhkan pemeriksaan',
    '',
    '| Halaman | Operasi | Komponen | Kategori |',
    '| --- | --- | --- | --- |',
  ];
  const csv = ['reviewId,operation,component,category,sourceStatus,sourceValue,ruleId'];

  for (const [position, review] of loaded.target.reviews.entries()) {
    const name = `${String(position + 1).padStart(3, '0')}-${review.reviewId.slice(0, 12)}.md`;
    const rows = audit.rows.filter((row) => row.reviewId === review.reviewId);
    const pending = rows.filter((row) => row.category !== 'RETAINABLE');
    const contents = {
      reviewId: review.reviewId,
      children: review.children,
      audit: rows,
      sourceAssessments: Object.fromEntries(
        review.children
          .filter((child) => child.packet)
          .map((child) => [
            `${review.reviewId}-${child.operation}`,
            audit.sourceAssessments[`${review.reviewId}-${child.operation}`],
          ]),
      ),
    };

    await write(
      `human/reading/${name}`,
      `# Review ${position + 1}\n\n${pending.length} komponen memerlukan pemeriksaan. sourceRating/sourceRationale/inventaris adalah catatan v1, bukan kriteria v2 atau skor baru. Gunakan packet v2 pada children.\n\n${fenced(contents)}`,
      true,
    );

    if (pending.length > 0) {
      index.push(`- [Review ${position + 1}](reading/${name}): ${pending.length} komponen.`);
    }

    for (const row of rows) {
      csv.push(
        [
          row.reviewId,
          row.operation,
          row.component,
          row.category,
          row.sourceRating.status,
          row.sourceRating.value ?? '',
          row.ruleId,
        ].join(','),
      );

      if (row.category !== 'RETAINABLE') {
        queue.push(
          `| [Review ${position + 1}](reading/${name}) | ${row.operation} | ${row.component} | ${row.category} |`,
        );
      }
    }
  }

  await write('human/index.md', index.join('\n') + '\n', true);
  await write('human/queue.md', queue.join('\n') + '\n', true);
  await write('human/audit.csv', csv.join('\n') + '\n', true);
  await write(
    'human/START_HERE.md',
    `# Mulai pemeriksaan rating v2\n\nAudit ini memakai rating manusia ADR v1, tanpa skor Codex. Ada ${summary.pendingComponentActions} komponen untuk Anda periksa; ${counts.RETAINABLE} posisi dapat dibawa sebagai usulan, termasuk N/A/NE yang sah. Tidak ada skor pengganti yang dibuat agent.\n\n1. Baca rubric.json dan scoring-guide.md, khususnya aturan klaim, evidence, batch dan band recommend.\n2. Buka queue.md atau index.md. Baca packet v2 serta alasan audit. Source rating/rationale/claims adalah referensi historis v1.\n3. Pada working/review-decisions.json, isi KEEP_V1 untuk CONFIRM bila rating, rationale dan inventaris lama sudah sesuai v2. Jika perlu diubah, pilih REPLACE lalu isi komponen/rationale pada working/rating-sheet.json. Untuk faithfulness, isi inventaris claims final juga.\n4. REVISE memerlukan REPLACE: perbaikan dapat mengenai inventaris/alasan meskipun angka akhirnya sama. Jangan mengubah angka semata agar sama dengan Codex.\n5. RETAINABLE sudah disalin persis sebagai usulan, bukan sign-off. Jika Anda menolaknya, pilih REPLACE pada action terkait dan isi penggantinya. Setelah meninjau kebijakan serta usulan carry-forward, isi rubricReviewApproved dan carryForwardApproved secara nyata.\n6. Setelah selesai, isi reviewerId dengan ADR dan reviewedAt dengan waktu aktual persetujuan review. Penilaian tetap satu manusia yang sama; jangan mencampur penilai baru dalam satu desain fixed-human. Anda sudah melihat hasil judge v1, sehingga review baru dicatat post-disclosure. Rating v1 yang diteruskan tetap mempunyai provenance event awalnya sendiri.\n7. Jangan mengisi humanRaterId/frozenAt pada lembar kerja sebagai klaim penguncian. Command resolve memvalidasi hasil dan membuat salinan reviewed yang belum frozen. Freeze/blinding v2 tetap tahap terpisah sebelum hasil judge v2 dibuka.\n\nValidator tidak dapat membuktikan review manusia atau kebenaran semantik dari checkbox; peneliti memegang keputusan akhir. Sembilan unavailable child tetap tanpa skor. Jangan membuka private atau hasil judge saat memeriksa. Tidak ada sesi model, ICC atau biaya baru dalam audit ini.\n`,
    true,
  );
  await writeFile(resolve(target, 'bindings.json'), JSON.stringify(bindings, null, 2) + '\n', {
    flag: 'wx',
    mode: 0o600,
  });

  return summary;
}
