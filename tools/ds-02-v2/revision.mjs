import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { scoreAssessment } from '@/modules/rag/application/generation/grading';
import { retrievalPlan } from '@/modules/rag/application/pipelines/retrieval-plan';
import { loadRubricBundle } from '@/modules/knowledge/interface/secondary/corpus/rubric-loader';
import { hash, loadSources, materialize, readJson } from '../ds-02/dataset.mjs';

export const previousDirectory = 'research/datasets/ds-02-v1';
export const directory = 'research/datasets/ds-02-v2';
export const chunkPath = 'artifacts/uc-02/preparation-v3/chunks.jsonl';
export const preparationPath = 'research/rubrics/uc-02-v3/preparation-manifest.json';
export const isSyllabusChunk = (chunk) =>
  chunk.sourceIds.every((id) => !id.startsWith('kotobahub:rubric_guidance:'));
export const schedule = {
  requestId: '92000000-0000-4000-8000-000000000002',
  experimentId: 'ds02-v2-offline',
  repetition: 1,
  mode: 'ADAPTIVE',
  nowMs: Date.parse('2026-12-14T00:00:00Z'),
};

export async function loadInputs({ reviewPath = `${previousDirectory}/review.json` } = {}) {
  const [
    previous,
    reviewBytes,
    schema,
    sources,
    evidence,
    edits,
    topics,
    prep,
    chunkBytes,
    rubric,
  ] = await Promise.all([
    readJson(`${previousDirectory}/main.json`),
    readFile(reviewPath),
    readJson(`${previousDirectory}/dataset.schema.json`),
    loadSources(),
    readJson(`${previousDirectory}/evidence-map.json`),
    readJson('tools/ds-02-v2/case-revisions.json'),
    readJson('tools/ds-02-v2/evidence-topics.json'),
    readJson(preparationPath),
    readFile(chunkPath),
    loadRubricBundle('research/rubrics/uc-02-v3/bundle.json'),
  ]);

  assert.equal(hash(chunkBytes), prep.files['chunks.jsonl'].sha256, 'Chunk snapshot drift');

  const chunks = chunkBytes
    .toString('utf8')
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));

  assert.equal(chunks.length, prep.counts.chunks);

  const mapped = new Map(evidence.chunks.map((row) => [row.chunk_id, [...row.source_ids].sort()]));

  for (const chunk of chunks.filter(isSyllabusChunk)) {
    assert.deepEqual(
      [...chunk.sourceIds].sort(),
      mapped.get(chunk.chunkId),
      'Chunk/source mapping drift',
    );
  }

  const review = JSON.parse(reviewBytes.toString('utf8'));

  assert.equal(review.status, 'NEEDS_REVISION');
  assert.equal(review.cases.length, previous.cases.length);

  const decisions = new Map(review.cases.map((row) => [row.case_id, row]));

  for (const item of previous.cases) {
    assert.equal(
      decisions.get(item.case_id)?.case_sha256,
      hash(JSON.stringify(item)),
      'Review binding stale',
    );
  }

  return {
    previous,
    review,
    reviewBytes,
    schema,
    sources,
    evidence,
    edits,
    topics,
    chunks,
    rubric,
  };
}

export function runtimeScope(item, child, chunks, rubric) {
  const request = materialize(item, child.child_id, schedule);
  const { filter } = retrievalPlan(
    child.operation,
    request,
    child.operation === 'evaluate' ? rubric : undefined,
  );
  const eligible = chunks.filter(
    (chunk) =>
      isSyllabusChunk(chunk) &&
      chunk.corpusVersion === filter.corpusVersion &&
      chunk.jlptLevel === filter.targetLevel &&
      (filter.language === undefined || chunk.locale === filter.language) &&
      chunk.skillCodes.some((code) => filter.skillCodes.includes(code)),
  );

  return {
    filter,
    chunks: eligible,
    sourceIds: [...new Set(eligible.flatMap((chunk) => chunk.sourceIds))].sort(),
  };
}

export function reviewSections(notes) {
  assert.ok(notes.includes('GROUND TRUTH: ') && notes.includes('SPLIT SEMANTICS:'));

  return {
    groundTruth: notes.split('GROUND TRUTH: ')[1].split(' Acuan assessment')[0].trim(),
    split: notes.split('SPLIT SEMANTICS:')[1].trim(),
  };
}

export function reviewQrels(notes, operations) {
  const results = new Map();

  for (const operation of operations) {
    const section = notes.split(`\n\n${operation}:\n\n`)[1];

    assert.ok(section, `Missing qrel note section: ${operation}`);

    const text = section.split(
      /\n\n(?:generate|evaluate|normalize|recommend):\n\n|\n\nBatas qrels:/,
    )[0];
    const rows = [];

    for (const line of text.split('\n').filter((value) => value.startsWith('- '))) {
      const addition = line.match(
        /^- TAMBAHAN RELEVAN (kotobahub:[^,\s]+), rekomendasi gain([012]) \(pendukung\): (.*)$/,
      );
      const existing = line.match(/^- (kotobahub:\S+): gain usulan ([012]), ([012])\. (.*)$/);

      assert.ok(addition || existing, `Unparsed researcher qrel note: ${line.slice(0, 140)}`);

      rows.push(
        addition
          ? {
              evidence_id: addition[1],
              gain: Number(addition[2]),
              addition: true,
              reason: addition[3],
            }
          : {
              evidence_id: existing[1],
              previous_gain: Number(existing[2]),
              gain: Number(existing[3]),
              addition: false,
              reason: existing[4],
            },
      );
    }

    assert.ok(rows.length > 0);
    assert.equal(new Set(rows.map((row) => row.evidence_id)).size, rows.length);

    results.set(operation, rows);
  }

  return results;
}

export function revisedSchema(previous) {
  const schema = structuredClone(previous);
  schema.$id = 'https://kotobahub.invalid/research/ds-02-v2/dataset.schema.json';
  schema.properties.schema_version.enum = ['ds-02-dataset-v2'];
  schema.properties.dataset_version.enum = ['ds-02-main-v2'];
  const references =
    schema.properties.cases.items.properties.evaluation.properties.references.items.oneOf;
  const recommendation = references.find((row) =>
    row.properties.operation.enum.includes('recommend'),
  );
  recommendation.properties.reference.properties.allowed_difficulty_bands = {
    type: 'array',
    items: { enum: ['REMEDIAL', 'STANDARD', 'STRETCH'] },
    minItems: 1,
    uniqueItems: true,
  };

  return schema;
}

export function reviseCases(inputs) {
  const dataset = structuredClone(inputs.previous);
  dataset.schema_version = 'ds-02-dataset-v2';
  dataset.dataset_version = 'ds-02-main-v2';
  const decisions = new Map(inputs.review.cases.map((row) => [row.case_id, row]));
  const resolutions = [];

  for (const item of dataset.cases) {
    const row = decisions.get(item.case_id);
    const note = reviewSections(row.notes);
    const edit = inputs.edits.cases[item.case_id];
    const changes = [];

    if (edit?.source_en) {
      const child = item.runtime_input.operations[0];
      child.payload.question.sourceSentence = edit[`source_${item.evaluation.locale}`];
      child.payload.question.referenceAnswer = edit.reference;
      child.payload.userAnswer.normalizedKanji = edit.submitted;
      child.payload.userAnswer.normalizedKana = edit.kana;
      const reference = item.evaluation.references[0].reference;
      reference.equivalent_submitted_answers = [edit.submitted, edit.kana];
      item.evaluation.complexity_rationale = edit.rationale;
      changes.push('SOURCE_REFERENCE_SUBMITTED_CLARIFIED');
    }

    if (edit?.assessment) {
      const [meaning, grammar, naturalness] = edit.assessment;
      const reference = item.evaluation.references[0].reference;
      reference.assessment = { meaning, grammar, naturalness };
      const score = scoreAssessment(reference.assessment);
      reference.expected_numeric_score = score.numericScore;
      reference.expected_is_correct = score.isCorrect;
      changes.push('ASSESSMENT_ANCHOR_CORRECTED');
    }

    for (const reference of item.evaluation.references) {
      const explanation =
        reference.operation === 'normalize'
          ? note.groundTruth
          : (edit?.rationale ?? note.groundTruth);
      const policy =
        reference.operation === 'evaluate'
          ? 'Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.'
          : 'Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.';
      reference.requirements = [
        explanation,
        policy,
        ...reference.requirements.filter(() => reference.operation !== 'evaluate' || !edit),
      ];

      if (reference.operation === 'recommend') {
        const context = item.runtime_input.operations.find(
          (child) => child.operation === 'recommend',
        ).payload.context;
        reference.reference.allowed_difficulty_bands = context.weakSkillCodes.length
          ? ['REMEDIAL', 'STANDARD']
          : ['STANDARD', 'STRETCH'];
        reference.reference.difficulty_role =
          'Acuan pedagogis non-eksklusif, bukan field request/kewajiban DTO. Nilai hanya dari snapshot recommend; alternatif pada allowed_difficulty_bands sah bila dibenarkan dari snapshot. Jangan mengambil preferensi note normalize.';

        if (edit?.recommend_difficulty) {
          reference.reference.difficulty_band = edit.recommend_difficulty;
          changes.push('RECOMMEND_DIFFICULTY_NO_HIDDEN_NOTE');
        }
      }
    }

    for (const label of item.evaluation.operations) {
      label.route_rationale = `${edit?.rationale ?? label.route_rationale} Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.`;
    }

    item.semantic_signature = `${item.evaluation.use_case.toLowerCase()}:v2:${hash(JSON.stringify(item.runtime_input.operations)).slice(0, 24)}`;
    item.provenance.source =
      'Revisi kandidat DS-02 v2 berdasarkan review ADR terikat hash v1; source corpus tetap DATA-01 v3, bukan database live. Qrels/source scope mengikuti chunk runtime; seluruh perubahan menunggu review peneliti, tanpa hasil main.';
    const splitResponse =
      edit?.source_en && ['main-066', 'main-067', 'main-068'].includes(item.case_id)
        ? 'Input kini memakai ujaran eksplisit agar pronomina dapat ditentukan. Pola ujaran juga ada di pilot sebagai prasyarat; target utama tetap kondisional berbeda. Review split v1 tidak otomatis menerima sumber baru ini; bandingkan ulang proposisi dan tuntutan jawaban terhadap pilot.'
        : 'Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.';
    resolutions.push({
      case_id: item.case_id,
      prior_case_sha256: row.case_sha256,
      prior_review_notes_sha256: hash(row.notes),
      researcher_ground_truth_note: note.groundTruth,
      ground_truth_response:
        edit?.rationale ??
        'Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.',
      changes: [...changes, 'GROUND_TRUTH_GUIDANCE_EXPANDED', 'QRELS_UNIVERSE_AND_CONTENT_REVISED'],
      prior_split_note: note.split,
      split_response: splitResponse,
      approval: 'PENDING_RESEARCHER',
    });
  }

  return { dataset, resolutions };
}

export function proposeJudgment(source, topic, child, researcher) {
  assert.ok(topic, `Unreviewed source owner: ${source.source_row_id}`);

  const context = child.payload.context;
  // Retrieval eligibility and semantic usefulness differ for colocated supporting sources.
  const codes = context.catalog.map((row) => row.skillCode);
  const matches = topic.supported_skill_codes.filter((code) => codes.includes(code));
  let gain = matches.length ? 1 : 0;
  let reason = matches.length
    ? `Teks mendukung ${matches.join(', ')}: ${topic.rationale}`
    : `Teks membahas ${topic.supported_skill_codes.join(', ') || topic.kind.toLowerCase()}, bukan fungsi skill yang diperlukan pada operasi ini: ${topic.rationale}`;

  if (topic.kind === 'DEFINITION' && matches.length) {
    const weak = context.weakSkillCodes;
    const primary =
      child.operation === 'evaluate'
        ? matches.includes(child.payload.question.skillCode)
        : child.operation !== 'recommend' ||
          weak.length === 0 ||
          matches.some((code) => weak.includes(code));
    gain = primary ? 2 : 1;
    reason = primary
      ? `Definisi fungsi skill target utama ${matches.join(', ')}: ${topic.rationale}`
      : `Definisi skill pendamping ${matches.join(', ')} menjadi pembanding atau prasyarat, bukan target utama operasi ini: ${topic.rationale}`;
  }

  if (researcher) {
    gain = researcher.gain;
    reason = `Terapkan usulan gain ${gain} dari review ADR v1: ${researcher.reason}`;
  }

  return {
    evidence_id: source.source_id,
    gain,
    reason: `Usulan v2 menunggu adjudikasi peneliti. ${reason}`,
  };
}

export function expandQrels(inputs, dataset, resolutions) {
  const sourceMap = new Map(inputs.sources.map((row) => [row.source_id, row]));
  const topics = new Map(inputs.topics.entries.map((row) => [row.source_row_id, row]));

  assert.equal(topics.size, inputs.topics.entries.length, 'Duplicate source topic owner');

  const decisions = new Map(inputs.review.cases.map((row) => [row.case_id, row]));
  const scopes = [];

  for (const [index, item] of dataset.cases.entries()) {
    const judgments = reviewQrels(
      decisions.get(item.case_id).notes,
      item.evaluation.required_operations,
    );
    const changes = [];

    for (const [childIndex, child] of item.runtime_input.operations.entries()) {
      const scope = runtimeScope(item, child, inputs.chunks, inputs.rubric);
      const existing = new Map(
        inputs.previous.cases[index].evaluation.operations[childIndex].qrels.map((row) => [
          row.evidence_id,
          row,
        ]),
      );
      const reviewed = new Map(judgments.get(child.operation).map((row) => [row.evidence_id, row]));

      const outside = [...reviewed.values()].filter(
        (row) => !scope.sourceIds.includes(row.evidence_id),
      );

      for (const row of outside) {
        assert.ok(
          sourceMap.get(row.evidence_id)?.ingestion_eligible,
          'Unknown supplementary source',
        );
      }

      const qrels = scope.sourceIds.map((id) => {
        const source = sourceMap.get(id);
        assert.ok(source?.ingestion_eligible && source.published, `Ineligible source: ${id}`);

        return proposeJudgment(source, topics.get(source.source_row_id), child, reviewed.get(id));
      });
      item.evaluation.operations[childIndex].qrels = qrels;
      const added = qrels.filter((row) => !existing.has(row.evidence_id));
      const revised = qrels.filter(
        (row) => existing.has(row.evidence_id) && existing.get(row.evidence_id).gain !== row.gain,
      );
      changes.push({
        operation: child.operation,
        before: existing.size,
        after: qrels.length,
        added_positive: added.filter((row) => row.gain > 0).length,
        added_zero: added.filter((row) => row.gain === 0).length,
        gains_changed: revised.map((row) => ({
          evidence_id: row.evidence_id,
          before: existing.get(row.evidence_id).gain,
          after: row.gain,
        })),
        researcher_additions_applied: [...reviewed.values()].filter(
          (row) => row.addition && scope.sourceIds.includes(row.evidence_id),
        ).length,
        researcher_additions_outside_runtime: outside,
      });
      scopes.push({
        case_id: item.case_id,
        operation: child.operation,
        corpus_version: child.corpus_version,
        status: 'COMPLETE_PROPOSAL_PENDING_RESEARCHER',
        filter: scope.filter,
        eligible_chunk_ids: scope.chunks.map((row) => row.chunkId).sort(),
        universe_source_ids: scope.sourceIds,
        source_count: scope.sourceIds.length,
        judgment_count: qrels.length,
        positive_count: qrels.filter((row) => row.gain > 0).length,
        zero_count: qrels.filter((row) => row.gain === 0).length,
        excluded_official_guidance: true,
        unlisted_gain: null,
        unlisted_status: 'UNJUDGED',
      });
    }

    resolutions[index].qrels_changes = changes;
  }

  return {
    schema_version: 'ds02-qrels-universes-v2',
    status: 'COMPLETE_PROPOSALS_NOT_HUMAN_VALIDATED',
    scope_policy:
      'ALL_SYLLABUS_SOURCE_IDS_FROM_ALL_RUNTIME_ELIGIBLE_CHUNKS_NOT_TOP_K; evaluate locale filtered; other operations bilingual; guidance separate',
    outside_runtime_decision: {
      status: 'APPROVED_SCOPE_ONLY',
      source: 'EXPLICIT_USER_REPLY_2026-12-14',
      statement:
        'Pertahankan filter; review 8 evidence sebagai catatan di luar cakupan (disarankan)',
      content_approval: false,
    },
    entries: scopes,
  };
}
