import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hash, pilotPaths, readJson, validateSchema } from '../ds-02/dataset.mjs';
import { auditDataset } from './audit.mjs';
import {
  chunkPath,
  directory,
  expandQrels,
  loadInputs,
  preparationPath,
  previousDirectory,
  reviseCases,
  revisedSchema,
} from './revision.mjs';

export const jsonBytes = (value) => JSON.stringify(value, null, 2) + '\n';
export const sourceAnchor = (id) => `source-${hash(id).slice(0, 20)}`;
const escapeCell = (value) => value.replaceAll('|', '&#124;').replaceAll('\n', ' ');
const sourceText = (source) => JSON.stringify(source.content, null, 2);

export function createReview(dataset) {
  return {
    schema_version: 'ds-02-researcher-review-v2',
    status: 'PENDING',
    reviewer: null,
    reviewed_at: null,
    quota_and_extreme_design_approved: false,
    family_dependence_decision: { status: 'PENDING', decision: null, rationale: null },
    cases: dataset.cases.map((item) => ({
      case_id: item.case_id,
      case_sha256: hash(JSON.stringify(item)),
      status: 'PENDING',
      reviewer: null,
      reviewed_at: null,
      ground_truth_approved: false,
      qrels_approved: false,
      split_semantics_approved: false,
      notes: '',
    })),
  };
}

export function renderCard(item, resolution, universes, sourceMap) {
  const e = item.evaluation;
  let text = `# ${item.case_id} (DS-02 v2)\n\nStatus: PENDING review peneliti. Use case: ${e.use_case}; complexity: ${e.complexity}; level/locale: ${e.level}/${e.locale}.\n\nFamily: ${item.family_id}. Primary: ${e.primary_eligibility_status}.\n\nAlasan complexity: ${e.complexity_rationale}\n\n[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)\n\n## Tanggapan review sebelumnya\n\n${resolution.ground_truth_response}\n\nCatatan ground truth ADR v1:\n\n${resolution.researcher_ground_truth_note}\n`;

  if (resolution.qrels_review_v2) {
    text +=
      '\n## Revisi qrels setelah review ADR v2\n\nStatus: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.\n';

    for (const row of resolution.qrels_review_v2.changes) {
      text += `\n- ${row.operation}: [${row.evidence_id}](../SOURCES.md#${sourceAnchor(row.evidence_id)}), gain ${row.before} -> ${row.after}. ${row.reason} Asal: ${row.origin}.\n`;
    }
  }

  for (const [index, child] of item.runtime_input.operations.entries()) {
    const label = e.operations[index];
    const scope = universes.entries.find(
      (row) => row.case_id === item.case_id && row.operation === child.operation,
    );
    const change = resolution.qrels_changes[index];
    text += `\n## ${child.operation}: input runtime\n\n\`\`\`json\n${JSON.stringify(child.payload, null, 2)}\n\`\`\`\n\nExpected: ${label.expected_outcome}. Route usulan: ${label.expected_route}. ${label.route_rationale}\n\n### Ground truth\n\nReference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.\n\n\`\`\`json\n${JSON.stringify(e.references[index], null, 2)}\n\`\`\`\n\n### Qrels\n\n${scope.source_count} sumber dari ${scope.eligible_chunk_ids.length} chunk eligible; ${scope.positive_count} gain positif dan ${scope.zero_count} gain 0. V1: ${change.before} judgment; v2: ${change.after}. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.\n\nGain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.\n\nFilter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). ${scope.filter.language ? `Evaluate memakai locale ${scope.filter.language} dan skill utama soal.` : 'Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil.'} Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.\n\n#### Evidence gain positif\n`;

    for (const qrel of label.qrels.filter((row) => row.gain > 0)) {
      const source = sourceMap.get(qrel.evidence_id);
      text += `\n##### Gain ${qrel.gain}: ${qrel.evidence_id}\n\n${qrel.reason}\n\nSumber ${source.locale}, lesson ${source.lesson_slug}; checksum ${source.content_checksum}. [Katalog sumber](../SOURCES.md#${sourceAnchor(source.source_id)}).\n\n\`\`\`json\n${sourceText(source)}\n\`\`\`\n`;
    }

    text +=
      '\n#### Evidence gain 0\n\nTeks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.\n\n| Sumber | Alasan usulan gain 0 |\n| --- | --- |\n';

    for (const qrel of label.qrels.filter((row) => row.gain === 0)) {
      text += `| [${qrel.evidence_id}](../SOURCES.md#${sourceAnchor(qrel.evidence_id)}) | ${escapeCell(qrel.reason)} |\n`;
    }

    if (change.researcher_additions_outside_runtime.length) {
      text +=
        '\n#### Evidence pendamping di luar filter runtime\n\nSesuai keputusan pengguna 14 Desember 2026, filter evaluate tetap. Evidence berikut dari review ADR disimpan untuk penilaian pedagogis, terpisah dari universe dan denominator retrieval. Sumber ini tidak dianggap gain 0.\n';

      for (const row of change.researcher_additions_outside_runtime) {
        const source = sourceMap.get(row.evidence_id);
        text += `\n- Usulan ADR gain ${row.gain}: [${row.evidence_id}](../SOURCES.md#${sourceAnchor(row.evidence_id)}). ${row.reason}\n\n\`\`\`json\n${sourceText(source)}\n\`\`\`\n`;
      }
    }
  }

  text += `\n## Split semantics\n\nCatatan ADR v1:\n\n${resolution.prior_split_note}\n\nTanggapan v2:\n\n${resolution.split_response}\n\nAudit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.\n\nMain tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.\n\n## Keputusan peneliti\n\nIsi baris ${item.case_id} pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.\n`;

  return text;
}

export async function build(target = directory) {
  const inputs = await loadInputs();
  const { dataset, resolutions } = reviseCases(inputs);
  const schema = revisedSchema(inputs.schema);
  const universes = expandQrels(inputs, dataset, resolutions);
  const [profiles, quota, plan, previousManifest] = await Promise.all(
    ['profiles.json', 'quota-decision.json', 'human-review-plan.json', 'manifest.json'].map(
      (name) => readJson(`${previousDirectory}/${name}`),
    ),
  );
  profiles.schema_version = 'ds-02-profiles-v2';

  const evidence = structuredClone(inputs.evidence);
  evidence.schema_version = 'ds-02-evidence-v2';
  evidence.gain_definition[0] =
    'Isi sumber tidak membantu kebutuhan kasus ini, meskipun ikut terambil dari chunk eligible; berlaku lintas locale bila filter mengizinkan.';
  evidence.qrels_status = 'COMPLETE_AI_PROPOSALS_PENDING_RESEARCHER';
  evidence.universe_policy =
    'qrels-universes.json: semua source IDs pada semua chunk silabus yang lolos filter aktual, bukan hanya top-k atau metadata skill individual.';
  plan.schema_version = 'ds-02-human-review-plan-v2';
  plan.dataset_sha256 = hash(jsonBytes(dataset));

  const revisionReport = {
    schema_version: 'ds02-revisions-v2',
    prior_review_sha256: hash(inputs.reviewBytes),
    status: 'PENDING_RESEARCHER',
    source_clarifications: 5,
    assessment_corrections: 9,
    cases: resolutions,
  };
  const inheritedBindingDrift = [];

  for (const [path, expected] of Object.entries(previousManifest.files)) {
    const actual = hash(await readFile(path));

    if (actual !== expected) {
      inheritedBindingDrift.push({
        path,
        historical_manifest_sha256: expected,
        current_sha256: actual,
      });
    }
  }

  const inheritedAudit = {
    schema_version: 'ds02-inherited-binding-audit-v1',
    status: inheritedBindingDrift.length
      ? 'HISTORICAL_V1_BINDINGS_STALE_NEW_V2_BINDINGS_EXPLICIT'
      : 'HISTORICAL_V1_BINDINGS_MATCH',
    historical_manifest: `${previousDirectory}/manifest.json`,
    historical_manifest_sha256: hash(await readFile(`${previousDirectory}/manifest.json`)),
    action:
      'Preserve historical v1 unchanged; bind current inputs explicitly in v2. This is not a repair of historical v1 verification.',
    files: inheritedBindingDrift,
  };
  const sourceMap = new Map(inputs.sources.map((row) => [row.source_id, row]));
  const used = [
    ...new Set([
      ...universes.entries.flatMap((row) => row.universe_source_ids),
      ...resolutions.flatMap((row) =>
        row.qrels_changes.flatMap((change) =>
          change.researcher_additions_outside_runtime.map((s) => s.evidence_id),
        ),
      ),
    ]),
  ].sort();
  let sourceCatalog =
    '# Sumber evidence DS-02 v2\n\nKonten asli dari snapshot DATA-01 v3, dengan eligibility pada inventory audit yang terikat hash. EN dan ID ditampilkan sesuai sumber; alasan topik bersama disusun dari teks EN dan perlu dicek kesepadanan ID oleh peneliti. Database live tidak dibaca.\n';

  for (const id of used) {
    const source = sourceMap.get(id);
    sourceCatalog += `\n<a id="${sourceAnchor(id)}"></a>\n\n## ${id}\n\nLesson: ${source.lesson_slug}; locale: ${source.locale}; type: ${source.content_type}; content checksum: ${source.content_checksum}.\n\n\`\`\`json\n${sourceText(source)}\n\`\`\`\n`;
  }

  await validateSchema(dataset, schema);
  auditDataset(dataset, inputs, universes, quota);

  const contents = {
    'main.json': dataset,
    'dataset.schema.json': schema,
    'profiles.json': profiles,
    'quota-decision.json': quota,
    'human-review-plan.json': plan,
    'evidence-map.json': evidence,
    'qrels-universes.json': universes,
    'revisions.json': revisionReport,
    'inherited-binding-drift.json': inheritedAudit,
    'review.json': createReview(dataset),
  };
  await mkdir(target);
  await mkdir(resolve(target, 'review-cards'));

  for (const [name, value] of Object.entries(contents)) {
    await writeFile(resolve(target, name), jsonBytes(value), { flag: 'wx' });
  }

  await writeFile(resolve(target, 'prior-review.json'), inputs.reviewBytes, { flag: 'wx' });
  await writeFile(resolve(target, 'SOURCES.md'), sourceCatalog, { flag: 'wx' });
  let index =
    '# DS-02 v2: review 120 kartu yang direvisi\n\nStatus: PENDING review peneliti, belum freeze. [Laporan revisi](../../../docs/research/DS-02-v2-revision.md). Review ADR v1 disalin utuh ke [prior-review.json](prior-review.json); respons per kasus ada pada [revisions.json](revisions.json).\n\nQrels mencakup seluruh sumber dari chunk eligible sesuai filter runtime. Semua gain termasuk 0 memiliki alasan usulan; kelengkapan teknis tidak mengesahkan relevansinya. Delapan tambahan ADR di luar filter evaluate disimpan pada kartu, sesuai keputusan pengguna untuk mempertahankan filter. Tidak ada inference atau mutasi database.\n\nPeriksa ground truth, setiap gain, kompleksitas/route, dan split semantics. Mulai dari kartu, buka teks gain 0 pada [SOURCES.md](SOURCES.md), lalu isi [review.json](review.json). Approval v1 tidak dibawa ke v2. Jalankan npm run ds02:v2:check setelah anotasi.\n\nPersetujuan global memerlukan 120 keputusan, kuota locale/desain ekstrem dan keputusan family dengan rationale. Review 120 kartu ini adalah review dataset sebelum main. [Sampling 20%](human-review-plan.json) tetap rencana 360 parent/480 child keluaran main, tanpa rating.\n\n';

  for (const [n, item] of dataset.cases.entries()) {
    index += `- [${item.case_id}](review-cards/${item.case_id}.md): ${item.evaluation.use_case}/${item.evaluation.complexity}, ${item.evaluation.level}/${item.evaluation.locale}\n`;
    await writeFile(
      resolve(target, `review-cards/${item.case_id}.md`),
      renderCard(item, resolutions[n], universes, sourceMap),
      { flag: 'wx' },
    );
  }

  await writeFile(resolve(target, 'REVIEW.md'), index, { flag: 'wx' });
  const bound = [
    ...Object.keys(contents)
      .filter((name) => name !== 'review.json')
      .map((name) => resolve(target, name)),
    ...['prior-review.json', 'SOURCES.md', 'REVIEW.md'].map((name) => resolve(target, name)),
    ...dataset.cases.map((item) => resolve(target, `review-cards/${item.case_id}.md`)),
    ...Object.keys(previousManifest.files),
    `${previousDirectory}/manifest.json`,
    ...pilotPaths,
    chunkPath,
    preparationPath,
    'research/rubrics/uc-02-v3/bundle.json',
    'artifacts/uc-02/preparation-v3/source-map.jsonl',
    'research/rubrics/uc-02-v3/guidance-en.json',
    'research/rubrics/uc-02-v3/guidance-id.json',
    'research/rubrics/uc-02-v3/index-manifest.json',
    'src/modules/rag/application/pipelines/retrieval-plan.ts',
    'src/modules/knowledge/interface/secondary/qdrant/knowledge-filter.ts',
    'src/modules/rag/application/generation/grading.ts',
    'src/modules/knowledge/interface/secondary/corpus/rubric-loader.ts',
    'tools/eval-01/retrieval.ts',
    ...[
      'revision.mjs',
      'audit.mjs',
      'build.mjs',
      'verify.mjs',
      'dataset.test.mjs',
      'case-revisions.json',
      'evidence-topics.json',
    ].map((name) => `tools/ds-02-v2/${name}`),
  ];
  const files = Object.fromEntries(
    await Promise.all(
      [...new Set(bound)].map(async (path) => [
        path.startsWith(`${process.cwd()}/`) ? path.slice(process.cwd().length + 1) : path,
        hash(await readFile(path)),
      ]),
    ),
  );

  assert.equal(
    hash(await readFile(`${previousDirectory}/review.json`)),
    hash(inputs.reviewBytes),
    'Researcher review changed during build',
  );

  const manifest = {
    schema_version: 'ds-02-manifest-v2',
    dataset_version: dataset.dataset_version,
    task: 'DS-02',
    status: 'REVISED_CANDIDATE_PENDING_RESEARCHER_REVIEW',
    recorded_at: new Date().toISOString(),
    experiment_frozen: false,
    researcher_signoff: 'PENDING',
    prior_review_sha256: hash(inputs.reviewBytes),
    inherited_binding_drift: 'inherited-binding-drift.json',
    inherited_binding_drift_count: inheritedBindingDrift.length,
    qrels_status: 'COMPLETE_PROPOSALS_NOT_HUMAN_VALIDATED',
    final_retrieval_metrics_allowed: false,
    judge_instrument: 'eval-02-v2',
    corpus_binding: 'uc-02-rubric-v3',
    runtime_or_runner_defaults_changed: false,
    main_execution_authorized: false,
    paid_calls: 0,
    database_writes: 0,
    database_reads: 0,
    review_workspace: 'review.json',
    files,
  };
  await writeFile(resolve(target, 'manifest.json'), jsonBytes(manifest), { flag: 'wx' });

  return {
    target,
    cases: dataset.cases.length,
    judgments: universes.entries.reduce((sum, row) => sum + row.source_count, 0),
    status: manifest.status,
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await build(process.argv[2])));
}
