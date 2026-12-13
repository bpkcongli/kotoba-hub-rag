# main-008

Status peneliti: PENDING. Family: lesson-family:preparation-result-state-and-movement.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar belum dapat menyatakan menyiapkan salinan sebelum rapat.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_teoku",
        "title": "Persiapan dengan ておく",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teoku"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_teoku",
        "summary": "Pelajar belum dapat menyatakan menyiapkan salinan sebelum rapat."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000016"
  },
  "questionCount": 2,
  "difficultyBand": "REMEDIAL",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar belum dapat menyatakan menyiapkan salinan sebelum rapat. Satu target langsung dengan constraint terbatas.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 2,
    "difficulty_band": "REMEDIAL",
    "allowed_skill_codes": [
      "n4_teoku"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:id

{"skillCode":"n4_teoku","ALL":null,"POLITE":"Kata kerja bentuk te + おきます読んでおきます","STANDARD":"Kata kerja bentuk te + おく読む → 読んでおく"}

- Gain usulan 2: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:id

{"canonical":{"grammar":{"pattern":"Teoku","register":"GENERAL","bunproLevel":"N4","structureLines":["Teoku"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Persiapan dengan ておく","description":"Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく.","grammar":{"meaning":"Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
