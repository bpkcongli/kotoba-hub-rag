import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectReview } from '../eval-02/sampling.ts';
import {
  auditDataset,
  auditSplit,
  complexities,
  directory,
  hash,
  loadSources,
  pilotPaths,
  readJson,
  snapshot,
  useCases,
  validateSchema,
} from './dataset.mjs';

const seedPaths = ['practice', 'evaluation', 'onboarding'].map(
  (name) => `tools/ds-02/${name}-seeds.json`,
);
export const reviewSeed = 'eval-02-v1-main-review-proposed-20261130';

export function mainSchema(pilotSchema) {
  const schema = JSON.parse(JSON.stringify(pilotSchema));
  const properties = schema.properties;
  const item = properties.cases.items.properties;

  schema.$id = 'https://kotobahub.invalid/research/ds-02/dataset.schema.json';
  properties.schema_version.enum = ['ds-02-dataset-v1'];
  properties.dataset_version.enum = ['ds-02-main-v1'];
  properties.cases.minItems = 120;
  properties.cases.maxItems = 120;
  item.case_id.pattern = '^main-[0-9]{3}$';
  item.split.enum = ['main'];
  item.evaluation.properties.primary_eligibility_status.enum = [
    'CANDIDATE_PENDING_FREEZE',
    'EXCLUDED_ONBOARDING_Q_NA',
  ];
  item.evaluation.properties.operations.items.properties.qrels.items.properties.gain.minimum = 0;

  return schema;
}

function title(source) {
  return source.content.localized?.title ?? source.skill_codes[0];
}

function catalogRow(source) {
  return {
    skillCode: source.skill_codes[0],
    title: title(source),
    lessonSlug: source.lesson_slug,
    unitSlug: source.unit_slug,
    trackSlug: source.track_slug,
  };
}

function sourceText(source) {
  return JSON.stringify(source.content)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ');
}

export function createDataset(seedGroups, sources, evidenceMap) {
  const cases = [];
  const profiles = [];
  const mapped = new Set(evidenceMap.chunks.flatMap((chunk) => chunk.source_ids));
  const lookups = new Map(
    sources
      .filter((source) => source.source_table === 'skills')
      .map((source) => [`${source.skill_codes[0]}/${source.locale.toLowerCase()}`, source]),
  );

  for (const [groupIndex, seeds] of seedGroups.entries()) {
    assert.equal(seeds.length, 40);

    const useCase = useCases[groupIndex];

    for (const [complexityIndex, complexity] of complexities.entries()) {
      const cell = seeds.filter((seed) => seed.complexity === complexity);

      assert.equal(cell.length, 10);

      for (const [cellIndex, seed] of cell.entries()) {
        const number = cases.length + 1;
        const caseId = `main-${String(number).padStart(3, '0')}`;
        const codes = seed.skills ?? [seed.skill, ...(seed.support ? [seed.support] : [])];
        const locale = (cellIndex + groupIndex + complexityIndex) % 2 === 0 ? 'en' : 'id';
        const skillSources = codes.map((code) => {
          const source = lookups.get(`${code}/${locale}`);

          assert.ok(source, `Unknown skill ${code}/${locale}`);

          return source;
        });
        const level = `JLPT_${skillSources[0].jlpt_level}`;
        const catalog = skillSources.map(catalogRow);
        const weak = seed.weak ?? [codes[0]];
        const mastered = seed.claimed ?? [];
        const context = {
          targetLevel: level,
          currentLevel: level === 'JLPT_N5' ? 'BEGINNER' : 'JLPT_N5',
          currentUnitSlug: catalog[0].unitSlug,
          catalog,
          weakSkillCodes: weak,
          masteredSkillCodes: mastered,
          recentMistakes: weak.map((skillCode) => ({
            skillCode,
            summary:
              groupIndex === 0
                ? seed[locale]
                : groupIndex === 1
                  ? locale === 'en'
                    ? 'Synthetic learner is practising this catalog skill; the submitted answer is assessed separately.'
                    : 'Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah.'
                  : locale === 'en'
                    ? 'The initial profile records this skill for review.'
                    : 'Profil awal mencatat skill ini untuk diulang.',
          })),
          lessonUnderstanding: [...new Set(catalog.map((row) => row.lessonSlug))].map(
            (lessonSlug) => ({
              lessonSlug,
              level: catalog.some(
                (row) => row.lessonSlug === lessonSlug && weak.includes(row.skillCode),
              )
                ? 1
                : 3,
            }),
          ),
          allowedQuestionTypes:
            seed.types ??
            (groupIndex === 1
              ? ['FREE_RESPONSE']
              : ['SHORT_FREE_RESPONSE', 'SLOT_FILL', 'ARRANGE_TOKEN', 'FREE_RESPONSE']),
        };
        const difficulty = seed.difficulty ?? (complexity === 'EXTREME' ? 'STRETCH' : 'STANDARD');
        const operations =
          useCase === 'ONBOARDING'
            ? ['normalize', 'recommend']
            : useCase === 'PRACTICE_GENERATION'
              ? ['generate']
              : ['evaluate'];
        const children = [];
        const labels = [];
        const references = [];

        for (const [childIndex, operation] of operations.entries()) {
          const payload = {
            context,
            language: {
              instructionLocale: locale,
              feedbackLocale: locale,
              translationLocale: locale,
            },
            metadata: {
              requestId: `91000000-0000-4000-8000-${String(number * 2 + childIndex).padStart(12, '0')}`,
            },
          };
          let reference;
          let requirements;

          if (operation === 'generate') {
            payload.questionCount = seed.count;
            payload.difficultyBand = difficulty;
            payload.questionMix = { WEAK: 0.6, REINFORCEMENT: 0.3, STRETCH: 0.1 };
            reference = {
              question_count: seed.count,
              difficulty_band: difficulty,
              allowed_skill_codes: codes,
              answer_key_policy:
                'Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input.',
            };
            requirements = [
              'Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.',
              'Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin.',
            ];
          } else if (operation === 'evaluate') {
            payload.question = {
              skillCode: seed.skill,
              questionType: 'FREE_RESPONSE',
              promptLanguage: locale.toUpperCase(),
              answerLanguage: 'JA',
              sourceSentence: seed[`source_${locale}`],
              referenceAnswer: seed.reference,
            };
            payload.userAnswer = {
              rawInputRomaji: '',
              normalizedKana: seed.kana,
              normalizedKanji: seed.submitted,
            };
            const [meaning, grammar, naturalness] = seed.assessment;
            const score = Math.min(
              meaning + grammar + naturalness,
              { 0: 0, 20: 49, 40: 79, 60: 100 }[meaning],
              grammar <= 10 || naturalness === 0 ? 79 : 100,
            );
            reference = {
              expected_numeric_score: score,
              expected_is_correct: score >= 80,
              assessment: { meaning, grammar, naturalness },
              equivalent_submitted_answers: [seed.submitted, seed.kana],
              reference_answer_role: 'NON_EXHAUSTIVE_EXAMPLE',
            };
            requirements = [
              seed.reason,
              'Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif.',
            ];
          } else if (operation === 'normalize') {
            payload.note = seed[locale];
            reference = {
              expected_claim_skill_codes: seed.claimed,
              confidence_rule:
                'Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.',
              allow_additional_claims: false,
            };
            requirements = [
              'Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.',
              'Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru.',
            ];
          } else {
            const targets = weak.length ? weak : codes;
            reference = {
              allowed_lesson_slugs: [
                ...new Set(
                  catalog
                    .filter((row) => targets.includes(row.skillCode))
                    .map((row) => row.lessonSlug),
                ),
              ],
              target_skill_codes: targets,
              difficulty_band: difficulty,
              difficulty_role:
                'Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.',
              recommendation_policy:
                'Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis.',
            };
            requirements = [
              'Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.',
              'Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment.',
            ];
          }

          const targetCodes = operation === 'evaluate' ? [seed.skill] : codes;
          const qrelSources = sources.filter(
            (source) =>
              source.ingestion_eligible &&
              source.locale.toLowerCase() === locale &&
              `JLPT_${source.jlpt_level}` === level &&
              mapped.has(source.source_id) &&
              source.skill_codes.some((code) => targetCodes.includes(code)) &&
              (source.source_table === 'skills' || source.content_type === 'GRAMMAR_STRUCTURE'),
          );
          const route =
            operation === 'normalize' ? seed.nr : operation === 'recommend' ? seed.rr : seed.route;
          const rationale =
            groupIndex === 1
              ? seed.reason
              : groupIndex === 0
                ? `Kebutuhan latihan: ${seed.id} ${route === 'DEEP' ? 'Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.' : 'Satu target langsung dengan constraint terbatas.'}`
                : operation === 'recommend'
                  ? route === 'FAST'
                    ? 'Snapshot awal memberi satu lesson/fokus yang langsung; panjang dan ambiguitas note tidak menjadi input recommend.'
                    : 'Snapshot awal membutuhkan pemilihan prioritas lintas lesson berdasarkan weak/mastered skills; note tidak menjadi input recommend.'
                  : route === 'FAST'
                    ? 'Satu pernyataan kemampuan atau kesulitan eksplisit; evidence langsung.'
                    : 'Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note.';

          children.push({
            child_id: operation,
            operation,
            corpus_version: 'uc-02-rubric-v3',
            payload,
          });
          labels.push({
            child_id: operation,
            expected_outcome: 'DOMAIN_VALID_SUCCESS',
            error_code: null,
            expected_route: route,
            route_rationale: rationale,
            primary_eligible: useCase !== 'ONBOARDING',
            primary_eligibility_reason:
              useCase === 'ONBOARDING'
                ? 'Q parent onboarding null karena normalize difficulty N/A; tidak reweight. Komponen child tetap dapat dinilai.'
                : 'Kandidat kualitas empat komponen; daftar estimand final dikunci pada EXP-02, bukan berdasarkan hasil main.',
            retrieval_applicable: true,
            qrels: qrelSources.map((source) => ({
              evidence_id: source.source_id,
              gain: source.source_table === 'skills' ? 2 : 1,
              reason:
                source.source_table === 'skills'
                  ? 'Usulan definisi skill target; relevansi semantik/gain belum diadjudikasi peneliti.'
                  : 'Usulan struktur tata bahasa target; peneliti menilai kegunaan aktual terhadap kasus, bukan menerima metadata skill saja.',
            })),
            guidance_ref: operation === 'evaluate' ? `free-response-general-${locale}` : null,
          });
          references.push({ operation, requirements, reference, rubric_id: `${operation}-v1` });
        }

        const family = [...new Set(catalog.map((row) => row.lessonSlug))].sort().join('+');
        cases.push({
          case_id: caseId,
          split: 'main',
          profile_id: `ds02-synthetic-${String(number).padStart(3, '0')}`,
          family_id: `lesson-family:${family}`,
          semantic_signature: `${useCase.toLowerCase()}:${codes.slice().sort().join('+')}:${complexity.toLowerCase()}:${groupIndex === 1 ? hash(seed.reference).slice(0, 16) : hash(JSON.stringify(seed)).slice(0, 16)}`,
          provenance: {
            authorship: 'AI_ASSISTED',
            source:
              'DS-02 authoring berdasarkan snapshot DATA-01 v3; skill/lesson pilot dicadangkan. Draft konten dan label menunggu review peneliti; tidak memakai hasil main atau prediksi router.',
            personal_data: false,
          },
          runtime_input: { operations: children },
          evaluation: {
            use_case: useCase,
            complexity,
            complexity_rationale:
              groupIndex === 1
                ? seed.reason
                : groupIndex === 0
                  ? seed.id
                  : `${complexity === 'EXTREME' ? 'Catatan panjang dengan batas klaim dan riwayat' : complexity === 'AMBIGUOUS' ? 'Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan' : complexity === 'COMPLEX' ? 'Beberapa status kemampuan/target harus dipisahkan' : 'Satu kemampuan atau kesulitan eksplisit'}; label route per child terpisah dari kategori complexity.`,
            level,
            locale,
            pedagogical_difficulty: difficulty,
            expected_parent_outcome: 'DOMAIN_VALID_SUCCESS',
            required_operations: operations,
            dependency_plan: {
              order: operations,
              execution: 'SEQUENTIAL_ALWAYS',
              input_binding: 'FIXED_INPUTS_NO_CHAINING',
              continue_after_expected_rejection: true,
              parent_rule: 'ALL_CHILDREN_MATCH_EXPECTATIONS',
            },
            primary_eligible: useCase !== 'ONBOARDING',
            primary_eligibility_status:
              useCase === 'ONBOARDING' ? 'EXCLUDED_ONBOARDING_Q_NA' : 'CANDIDATE_PENDING_FREEZE',
            operations: labels,
            references,
            human_review: { status: 'PENDING', reviewer: null, reviewed_at: null },
          },
        });
        profiles.push({
          profile_id: cases.at(-1).profile_id,
          synthetic: true,
          personal_data: false,
          context,
        });
      }
    }
  }

  return {
    dataset: { schema_version: 'ds-02-dataset-v1', dataset_version: 'ds-02-main-v1', cases },
    profiles: { schema_version: 'ds-02-profiles-v1', profiles },
  };
}

export async function build(target = directory) {
  const sources = await loadSources();
  const seeds = await Promise.all(seedPaths.map(readJson));
  const evidenceMap = await readJson('research/datasets/ds-01-v4/evidence-map.json');
  const { dataset, profiles } = createDataset(seeds, sources, evidenceMap);
  const schema = mainSchema(await readJson('research/datasets/ds-01-v4/dataset.schema.json'));
  const recordedAt = new Date().toISOString();
  const quota = {
    recorded_at: recordedAt,
    levels: { JLPT_N5: 60, JLPT_N4: 60 },
    locales: { en: 60, id: 60 },
    researcher_level_decision: {
      status: 'APPROVED',
      source: 'EXPLICIT_USER_REPLY_IN_CURRENT_CONVERSATION',
      statement: '60 N5 / 60 N4, seimbang dan mudah dibagi per sel',
      scope: 'LEVEL_QUOTA_ONLY_NOT_CONTENT_OR_FREEZE_APPROVAL',
    },
    locale_decision: {
      status: 'PROPOSED_PENDING_RESEARCHER',
      rationale:
        'EN/ID seimbang per sel, diteruskan dari cakupan bilingual pilot; bukan persetujuan implisit.',
    },
    extreme_design: {
      status: 'PROPOSED_PENDING_RESEARCHER',
      expected_rejections: 0,
      rationale:
        'Kasus ekstrem valid: beban generation sampai20, catatan panjang dan penilaian multiklausa/viewpoint. Tidak menghapus failure aktual; seluruh outcome tetap dicatat.',
      all_request_error_denominator_unchanged: true,
    },
    repetitions: 5,
    modes: ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'],
    frozen: false,
  };
  const review = {
    schema_version: 'ds-02-researcher-review-v1',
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
  await validateSchema(dataset, schema);
  auditDataset(dataset, sources, evidenceMap, quota);
  auditSplit(dataset.cases, await Promise.all(pilotPaths.map(readJson)));

  const sample = selectReview(
    dataset.cases.map((item) => ({
      caseId: item.case_id,
      split: 'main',
      useCase: item.evaluation.use_case,
      complexity: item.evaluation.complexity,
      operations: item.evaluation.required_operations,
    })),
    'main',
    reviewSeed,
  );
  const schedule = {
    schema_version: 'ds-02-human-review-plan-v1',
    status: 'CANDIDATE_BOUND_TO_UNAPPROVED_DATASET_NOT_EXECUTION_PLAN',
    dataset_sha256: hash(JSON.stringify(dataset, null, 2) + '\n'),
    seed: reviewSeed,
    scheduled_parents: 1800,
    selected_parents: sample.length,
    selected_child_slots: sample.reduce((total, row) => total + row.operations.length, 0),
    selected_failures_replaced: false,
    units: sample,
  };
  const contents = {
    'main.json': dataset,
    'dataset.schema.json': schema,
    'profiles.json': profiles,
    'quota-decision.json': quota,
    'review.json': review,
    'evidence-map.json': evidenceMap,
    'human-review-plan.json': schedule,
  };
  await mkdir(target);

  for (const [name, content] of Object.entries(contents)) {
    await writeFile(resolve(target, name), JSON.stringify(content, null, 2) + '\n', { flag: 'wx' });
  }

  const sourceMap = new Map(sources.map((row) => [row.source_id, row]));
  let index =
    '# DS-02 — Review seluruh ground truth\n\nStatus: PENDING. Peneliti meninjau input, reference, skor, route, qrels dan overlap tiap kasus. Ini review dataset sebelum main, berbeda dari review 20% keluaran main.\n\nBaca [laporan DS-02](../../../docs/research/DS-02-main-dataset.md) dan [audit otomatis](verification.json). Isi keputusan pada [review.json](review.json), termasuk reviewer, waktu dan seluruh boolean per kasus. family_id berupa tuple lesson; periksa juga connectedLessonComponents dan duplicateChildSemanticGroups pada audit. Persetujuan global memerlukan keputusan family dengan rationale, persetujuan kuota locale/desain ekstrem, dan 120 persetujuan kasus. Jalankan npm run ds02:check setelah anotasi.\n\n';
  await mkdir(resolve(target, 'review-cards'));

  for (const item of dataset.cases) {
    const evaluation = item.evaluation;
    index += `- [${item.case_id}](review-cards/${item.case_id}.md): ${evaluation.use_case}/${evaluation.complexity}, ${evaluation.level}/${evaluation.locale}\n`;
    let card = `# ${item.case_id}\n\nStatus peneliti: PENDING. Family: ${item.family_id}.\n\nUse case: ${evaluation.use_case}; complexity: ${evaluation.complexity}; level/locale: ${evaluation.level}/${evaluation.locale}.\n\nAlasan complexity: ${evaluation.complexity_rationale}\n\nPrimary: ${evaluation.primary_eligibility_status}.\n`;

    for (const [index, child] of item.runtime_input.operations.entries()) {
      const label = evaluation.operations[index];
      card += `\n## ${child.operation}\n\nInput runtime:\n\n\`\`\`json\n${JSON.stringify(child.payload, null, 2)}\n\`\`\`\n\nExpected: ${label.expected_outcome}; route: ${label.expected_route}. ${label.route_rationale}\n\nReference evaluator (tidak dikirim ke runtime):\n\n\`\`\`json\n${JSON.stringify(evaluation.references[index], null, 2)}\n\`\`\`\n\nQrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.\n`;

      for (const qrel of label.qrels) {
        card += `\n- Gain usulan ${qrel.gain}: ${qrel.evidence_id}\n\n${sourceText(sourceMap.get(qrel.evidence_id))}\n`;
      }
    }

    card +=
      '\n## Keputusan peneliti\n\nCatat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.\n';
    await writeFile(resolve(target, `review-cards/${item.case_id}.md`), card, { flag: 'wx' });
  }

  await writeFile(resolve(target, 'REVIEW.md'), index, { flag: 'wx' });
  const bound = [
    ...Object.keys(contents)
      .filter((name) => name !== 'review.json')
      .map((name) => resolve(target, name)),
    resolve(target, 'REVIEW.md'),
    ...dataset.cases.map((item) => resolve(target, `review-cards/${item.case_id}.md`)),
    ...seedPaths,
    ...pilotPaths,
    snapshot,
    'research/corpus/data-01-v3/manifest.json',
    'research/corpus/data-01-v3/source-inventory.jsonl',
    'research/datasets/ds-01-v4/evidence-map.json',
    'research/datasets/ds-01-v4/dataset.schema.json',
    'research/evaluation/eval-02-v2/rubric.json',
    'research/evaluation/eval-02-v2/scoring-guide.md',
    'research/rubrics/uc-02-v3/policy.json',
    'research/evaluation/eval-01-v1/applicability.json',
    'docs/research/RES-01-protocol.md',
    'contracts/v1/domain.schema.json',
    'contracts/v1/contract.schema.json',
    'contracts/v1/http.schema.json',
    'tools/ds-01/dataset.mjs',
    'tools/ds-02/build.mjs',
    'tools/ds-02/dataset.mjs',
    'tools/ds-02/verify.mjs',
    'tools/ds-02/dataset.test.mjs',
    'tools/eval-02/sampling.ts',
    'src/modules/rag/application/validation.ts',
    'src/modules/rag/application/generation/schema.ts',
    'src/modules/rag/interface/primary/rest/http-contract.ts',
  ];
  const files = Object.fromEntries(
    await Promise.all(
      bound.map(async (path) => [
        path.startsWith(`${process.cwd()}/`) ? path.slice(process.cwd().length + 1) : path,
        hash(await readFile(path)),
      ]),
    ),
  );
  const manifest = {
    schema_version: 'ds-02-manifest-v1',
    dataset_version: dataset.dataset_version,
    task: 'DS-02',
    status: 'CANDIDATE_PENDING_RESEARCHER_REVIEW',
    recorded_at: recordedAt,
    experiment_frozen: false,
    researcher_signoff: 'PENDING',
    qrels_status: 'PROVISIONAL_DEFINITIONS_AND_STRUCTURES_UNLISTED_UNJUDGED',
    final_retrieval_metrics_allowed: false,
    judge_instrument: 'eval-02-v2',
    corpus_binding: 'uc-02-rubric-v3',
    runtime_or_runner_defaults_changed: false,
    main_execution_authorized: false,
    paid_calls: 0,
    database_writes: 0,
    review_workspace: 'review.json',
    files,
  };
  await writeFile(resolve(target, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', {
    flag: 'wx',
  });

  return { target, cases: dataset.cases.length, status: manifest.status };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await build(process.argv[2])));
}
