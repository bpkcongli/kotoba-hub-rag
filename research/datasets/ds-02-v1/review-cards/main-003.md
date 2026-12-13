# main-003

Status peneliti: PENDING. Family: lesson-family:existence-of-things-and-people.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar memakai ある untuk orang yang menunggu di ruang kelas.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "The learner uses ある for a person waiting in a classroom."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000006"
  },
  "questionCount": 2,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar memakai ある untuk orang yang menunggu di ruang kelas. Satu target langsung dengan constraint terbatas.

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
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n5_existence_iru"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:en

{"skillCode":"n5_existence_iru","ALL":null,"POLITE":"ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。","STANDARD":"ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。"}

- Gain usulan 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:en

{"canonical":{"grammar":{"pattern":"Existence Iru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Iru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Iru","description":"Use いる for the existence of people and animals.","grammar":{"meaning":"Use いる for the existence of people and animals."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
