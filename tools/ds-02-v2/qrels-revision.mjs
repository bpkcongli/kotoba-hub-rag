import assert from 'node:assert/strict';
import { hash } from '../ds-02/dataset.mjs';

export function reviseQrels(dataset, resolutions, universes, sources, review, supplementary = []) {
  const decisions = new Map(review.cases.map((row) => [row.case_id, row]));
  const sourceMap = new Map(sources.map((row) => [row.source_id, row]));
  const changes = [];
  const cases = [];

  assert.equal(decisions.size, dataset.cases.length, 'Incomplete prior qrels review');

  for (const item of dataset.cases) {
    const decision = decisions.get(item.case_id);

    assert.equal(decision?.case_sha256, hash(JSON.stringify(item)), 'Stale prior qrels review');

    if (decision.status === 'APPROVED') continue;

    assert.equal(decision.status, 'NEEDS_REVISION');
    assert.equal(decision.ground_truth_approved, true);
    assert.equal(decision.split_semantics_approved, true);
    assert.equal(decision.qrels_approved, false);

    const explicit = [
      ...decision.notes.matchAll(
        /^- (generate|evaluate|normalize|recommend): (kotobahub:\S+); gain ([012]) -> ([012])\. (.+)$/gm,
      ),
    ].map((match) => ({
      case_id: item.case_id,
      operation: match[1],
      evidence_id: match[2],
      before: Number(match[3]),
      after: Number(match[4]),
      reason: match[5],
      origin: 'ADR_V2_REVIEW',
    }));

    assert.ok(explicit.length, `Missing concrete corrections: ${item.case_id}`);

    const rows = [
      ...explicit,
      ...supplementary
        .filter((row) => row.case_id === item.case_id)
        .map((row) => ({
          ...row,
          origin: 'AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT',
        })),
    ];
    const seen = new Set();

    for (const row of rows) {
      const key = `${row.operation}/${row.evidence_id}`;
      const label = item.evaluation.operations.find((op) => op.child_id === row.operation);
      const judgment = label?.qrels.find((qrel) => qrel.evidence_id === row.evidence_id);
      const scope = universes.entries.find(
        (entry) => entry.case_id === item.case_id && entry.operation === row.operation,
      );
      const source = sourceMap.get(row.evidence_id);

      assert.ok(!seen.has(key), 'Duplicate qrels correction');
      assert.ok(scope?.universe_source_ids.includes(row.evidence_id), 'Outside qrels universe');
      assert.ok(source?.ingestion_eligible && source.published, 'Ineligible corrected source');
      assert.equal(judgment?.gain, row.before, 'Prior gain mismatch');
      assert.ok([0, 1, 2].includes(row.after) && row.after !== row.before, 'Invalid revised gain');
      assert.ok(row.reason.trim().length > 30, 'Missing correction rationale');

      seen.add(key);
      judgment.gain = row.after;
      judgment.reason = `Revisi qrels v2, menunggu review ulang peneliti. ${row.reason}`;
      changes.push({ ...row, source_content_checksum: source.content_checksum });
    }

    const caseChanges = changes.filter((row) => row.case_id === item.case_id);
    const resolution = resolutions.find((row) => row.case_id === item.case_id);

    resolution.qrels_review_v2 = {
      prior_case_sha256: decision.case_sha256,
      status: 'PENDING_RESEARCHER_QRELS_REVIEW',
      changes: caseChanges,
    };
    cases.push({
      case_id: item.case_id,
      before_sha256: decision.case_sha256,
      after_sha256: hash(JSON.stringify(item)),
    });
  }

  assert.equal(
    changes.filter((row) => row.origin === 'AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT').length,
    supplementary.length,
    'Supplementary correction targets an unchanged case',
  );

  for (const scope of universes.entries) {
    const item = dataset.cases.find((row) => row.case_id === scope.case_id);
    const qrels = item.evaluation.operations.find((row) => row.child_id === scope.operation).qrels;

    scope.positive_count = qrels.filter((row) => row.gain > 0).length;
    scope.zero_count = qrels.filter((row) => row.gain === 0).length;
  }

  return {
    schema_version: 'ds02-qrels-revision-v1',
    status: 'REVISED_PENDING_RESEARCHER',
    prior_review: 'qrels-review-before-revision.json',
    supplementary,
    cases,
    changes,
    explicit_corrections: changes.filter((row) => row.origin === 'ADR_V2_REVIEW').length,
    supplementary_corrections: supplementary.length,
    approvals_preserved: review.cases.filter((row) => row.status === 'APPROVED').length,
  };
}

export function reopenQrelsReview(review, dataset) {
  const result = structuredClone(review);
  const items = new Map(dataset.cases.map((row) => [row.case_id, row]));

  result.status = 'PENDING';
  result.reviewer = null;
  result.reviewed_at = null;

  for (const decision of result.cases) {
    if (decision.status === 'APPROVED') continue;

    decision.case_sha256 = hash(JSON.stringify(items.get(decision.case_id)));
    decision.status = 'PENDING';
    decision.reviewer = null;
    decision.reviewed_at = null;
    decision.notes =
      'REVISI QRELS 14 Desember 2026: gain dan binding telah diperbarui; qrels menunggu review ulang. Approval ground truth dan split ADR diteruskan karena keduanya identik. Catatan ADR berikut merujuk kandidat sebelum revisi; salinan asli ada di qrels-review-before-revision.json, rincian perubahan ada di qrels-revision.json.\n\n' +
      decision.notes;
  }

  return result;
}
