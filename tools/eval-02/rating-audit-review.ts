import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { parseHumanSheet, validateHumanRatings, type HumanSheet } from '@eval02/human-rating';
import { makeCodexRequest } from '@eval02/judge';
import { hash, readJson } from '@eval02/package';
import { strictObject } from '@eval02/packets';
import { loadHumanAuditSources } from '@eval02/rating-audit-workspace';
import {
  buildHumanImpactAudit,
  type ImpactRow,
  type SourceAssessment,
} from '@eval02/rating-impact';
import { realignmentRoot } from '@eval02/realignment';
import { Ajv } from 'ajv';

interface ReviewDecisions {
  readonly schemaVersion: 'eval-02-human-impact-review-decisions-v1';
  readonly reviewerId: string | null;
  readonly reviewedAt: string | null;
  readonly rubricReviewApproved: boolean | null;
  readonly carryForwardApproved: boolean | null;
  readonly exposure: 'POST_DISCLOSURE_OF_V1_JUDGE_SCORES';
  readonly actions: readonly {
    readonly actionId: string;
    readonly decision: 'PROPOSED_CARRY_FORWARD' | 'KEEP_V1' | 'REPLACE' | null;
  }[];
}

const validateDecisions = new Ajv({ strict: true, allErrors: true }).compile<ReviewDecisions>(
  strictObject({
    schemaVersion: { const: 'eval-02-human-impact-review-decisions-v1' },
    reviewerId: { type: ['string', 'null'] },
    reviewedAt: { type: ['string', 'null'] },
    rubricReviewApproved: { type: ['boolean', 'null'] },
    carryForwardApproved: { type: ['boolean', 'null'] },
    exposure: { const: 'POST_DISCLOSURE_OF_V1_JUDGE_SCORES' },
    actions: {
      type: 'array',
      items: strictObject({
        actionId: { type: 'string', minLength: 1 },
        decision: { enum: ['PROPOSED_CARRY_FORWARD', 'KEEP_V1', 'REPLACE', null] },
      }),
    },
  }),
);

function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw !== null && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

export function reviewDecisionStatus(raw: unknown, rows: readonly ImpactRow[]) {
  assert.ok(validateDecisions(raw), 'Bentuk keputusan review tidak valid');

  const actions = new Map(raw.actions.map((row) => [row.actionId, row.decision]));

  assert.equal(actions.size, rows.length, 'Keputusan duplikat atau slot hilang');
  assert.equal(raw.actions.length, rows.length);
  assert.ok(
    rows.every((row) => actions.has(row.actionId)),
    'Keputusan di luar audit',
  );

  for (const row of rows) {
    const action = actions.get(row.actionId);

    assert.ok(
      row.category === 'RETAINABLE' || action !== 'PROPOSED_CARRY_FORWARD',
      'Komponen pending tidak boleh dibawa otomatis',
    );
    assert.ok(
      row.category !== 'REVISE' || action !== 'KEEP_V1',
      'REVISE membutuhkan perbaikan, bukan KEEP_V1',
    );
  }

  return {
    decisions: raw,
    pendingActions: rows.filter((row) => actions.get(row.actionId) === null).length,
    globalApprovalPresent: raw.rubricReviewApproved === true && raw.carryForwardApproved === true,
  };
}

function inventorySignature(claims: SourceAssessment['claims']): string {
  return JSON.stringify(
    claims
      .map((claim) =>
        JSON.stringify([
          claim.outputPointer,
          claim.verdict,
          [...claim.suppliedEvidenceIds].sort(),
          claim.reason,
        ]),
      )
      .sort(),
  );
}

export function materializeHumanReview(
  workingRaw: unknown,
  templateRaw: unknown,
  rows: readonly ImpactRow[],
  sources: Readonly<Record<string, SourceAssessment>>,
  decisionsRaw: unknown,
  expectedReviewer: string,
) {
  const working = parseHumanSheet(workingRaw);
  const template = parseHumanSheet(templateRaw);
  const status = reviewDecisionStatus(decisionsRaw, rows);
  const choices = status.decisions;

  assert.equal(status.pendingActions, 0, 'Masih ada keputusan review yang kosong');
  assert.ok(
    status.globalApprovalPresent,
    'Review rubric dan carry-forward belum disetujui peneliti',
  );
  assert.equal(
    choices.reviewerId,
    expectedReviewer,
    'Carry-forward memerlukan penilai manusia yang sama; penilai baru memerlukan desain terpisah',
  );
  assert.ok(
    choices.reviewedAt &&
      /^\d{4}-\d{2}-\d{2}T/u.test(choices.reviewedAt) &&
      Number.isFinite(Date.parse(choices.reviewedAt)),
    'Waktu review aktual diperlukan',
  );
  assert.equal(
    working.humanRaterId,
    null,
    'Lembar kerja belum boleh mengklaim identitas/freeze baru',
  );
  assert.equal(working.frozenAt, null, 'Resolve menghasilkan reviewed sheet, bukan freeze');
  assert.equal(working.provenance, template.provenance);
  assert.deepEqual(
    working.reviews.map((row) => [
      row.reviewId,
      row.children.map((child) => [child.operation, child.packetStatus, child.packet]),
    ]),
    template.reviews.map((row) => [
      row.reviewId,
      row.children.map((child) => [child.operation, child.packetStatus, child.packet]),
    ]),
  );

  const effective = structuredClone(working);
  const provenance = rows.map((row) => {
    const child = effective.reviews
      .find((item) => item.reviewId === row.reviewId)
      ?.children.find((item) => item.operation === row.operation);
    const source = sources[`${row.reviewId}-${row.operation}`];
    const action = choices.actions.find((item) => item.actionId === row.actionId)?.decision;

    assert.ok(child && source && action);

    if (action === 'PROPOSED_CARRY_FORWARD') {
      assert.equal(row.category, 'RETAINABLE');
      assert.deepEqual(
        child.ratings[row.component],
        source.ratings[row.component],
        'Perubahan retained memerlukan REPLACE eksplisit',
      );
      assert.equal(child.rationale[row.component], source.rationale[row.component]);

      if (row.component === 'faithfulness') {
        assert.deepEqual(
          child.claims,
          source.claims,
          'Faithfulness dan inventaris harus dibawa bersama',
        );
      }
    } else if (action === 'KEEP_V1') {
      Object.assign(child.ratings, {
        [row.component]: structuredClone(source.ratings[row.component]),
      });
      Object.assign(child.rationale, { [row.component]: source.rationale[row.component] });

      if (row.component === 'faithfulness') {
        Object.assign(child, { claims: structuredClone(source.claims) });
      }
    } else {
      assert.ok(child.rationale[row.component].trim(), 'REPLACE memerlukan rationale manusia');
      assert.notEqual(
        child.ratings[row.component].reason,
        'RATING_NOT_COLLECTED',
        'REPLACE belum mengisi rating',
      );

      if (row.category === 'REVISE') {
        const inventoryChanged =
          row.component === 'faithfulness' &&
          inventorySignature(child.claims) !== inventorySignature(source.claims);
        const scoreChanged = !isDeepStrictEqual(
          child.ratings[row.component],
          source.ratings[row.component],
        );
        const reasonChanged = child.rationale[row.component] !== source.rationale[row.component];

        assert.ok(
          inventoryChanged || scoreChanged || reasonChanged,
          'REVISE belum mengubah inventaris, rationale atau rating',
        );

        if (row.component === 'faithfulness') {
          assert.ok(
            inventoryChanged,
            'Revisi inventaris tidak cukup hanya mengganti ID atau urutan klaim',
          );
        }
      }
    }

    return {
      actionId: row.actionId,
      category: row.category,
      action,
      sourceReviewId: row.sourceReviewId,
      sourceRating: row.sourceRating,
      reviewedRating: child.ratings[row.component],
      reviewedBy: choices.reviewerId,
      reviewedAt: choices.reviewedAt,
      reviewExposure: choices.exposure,
      originalEventPreserved: true,
    };
  });

  return {
    sheet: { ...effective, humanRaterId: choices.reviewerId, frozenAt: null } satisfies HumanSheet,
    provenance,
  };
}

export async function inspectHumanAudit(directory: string, outputDirectory?: string) {
  const loaded = await loadHumanAuditSources();
  const target = resolve(directory);
  const bindings = object(await readJson(resolve(target, 'bindings.json')));

  for (const [path, expected] of Object.entries(bindings)) {
    if (!path.startsWith('human/working/')) {
      assert.equal(
        hash(await readFile(resolve(target, path))),
        expected,
        `Bahan audit berubah: ${path}`,
      );
    }
  }

  const summary = object(await readJson(resolve(target, 'summary.json')));

  assert.equal(
    summary.instrumentManifestSha256,
    hash(await readFile(`${realignmentRoot}/manifest.json`)),
  );
  assert.equal(summary.sourceHumanSheetSha256, loaded.policy.sourceHumanSheetSha256);

  const audit = buildHumanImpactAudit(
    loaded.source,
    loaded.target,
    loaded.pairs,
    await readJson(`${realignmentRoot}/reference-overrides.json`),
    loaded.policy.overrides,
  );
  const stored = object(await readJson(resolve(target, 'human/audit.json')));

  assert.deepEqual(stored.rows, audit.rows, 'Klasifikasi audit tidak cocok dengan sumber');

  const choices = await readJson(resolve(target, 'human/working/review-decisions.json'));
  const status = reviewDecisionStatus(choices, audit.rows);

  if (!outputDirectory) {
    return {
      status: 'HUMAN_REVIEW_PENDING_UNTIL_RESOLVED',
      componentPositions: audit.rows.length,
      pendingActions: status.pendingActions,
      globalApprovalPresent: status.globalApprovalPresent,
      newHumanRatingsApproved: false,
      finalCalibrationApproved: false,
    };
  }

  assert.ok(
    typeof summary.recordedAt === 'string' &&
      status.decisions.reviewedAt &&
      Date.parse(status.decisions.reviewedAt) >= Date.parse(summary.recordedAt),
    'Waktu review tidak boleh memakai timestamp frozen v1 atau mendahului audit',
  );

  const result = materializeHumanReview(
    await readJson(resolve(target, 'human/working/rating-sheet.json')),
    loaded.target,
    audit.rows,
    audit.sourceAssessments,
    choices,
    loaded.policy.sourceRaterId,
  );
  const requestBindings = {
    judgeConfigSha256: hash(await readFile(`${realignmentRoot}/judge-config.json`)),
    promptSha256: hash(await readFile(`${realignmentRoot}/judge-prompt.txt`)),
    rubricSha256: hash(await readFile(`${realignmentRoot}/rubric.json`)),
  };
  const requests = loaded.target.reviews.flatMap((review) =>
    review.children.flatMap((child) =>
      child.packet ? [makeCodexRequest(child.packet, requestBindings)] : [],
    ),
  );
  const valid = validateHumanRatings(
    result.sheet,
    loaded.target,
    {
      summary: { provenance: loaded.target.provenance },
      identity: loaded.targetIdentity,
      requests,
    },
    false,
  );

  assert.equal(valid.observedAssessments, 87);

  const output = resolve(outputDirectory);
  await mkdir(output, { mode: 0o700 });
  await writeFile(
    resolve(output, 'reviewed-rating-sheet.json'),
    JSON.stringify(result.sheet, null, 2) + '\n',
    { flag: 'wx', mode: 0o600 },
  );
  await writeFile(
    resolve(output, 'review-provenance.json'),
    JSON.stringify(
      {
        status: 'REVIEWED_POST_DISCLOSURE_V1_NOT_FROZEN_FOR_V2',
        sourceHumanSheetSha256: loaded.policy.sourceHumanSheetSha256,
        decisionsSha256: hash(
          await readFile(resolve(target, 'human/working/review-decisions.json')),
        ),
        provenance: result.provenance,
        finalCalibrationApproved: false,
      },
      null,
      2,
    ) + '\n',
    { flag: 'wx', mode: 0o600 },
  );

  return {
    status: 'REVIEWED_NOT_FROZEN',
    observedAssessments: valid.observedAssessments,
    finalCalibrationApproved: false,
  };
}
