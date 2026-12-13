# main-027

Status peneliti: PENDING. Family: lesson-family:despite-limits-and-extremes+only-except-and-not-much.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar menafsirkan jumlah tersisa yang sedikit sebagai pernyataan berlimpah yang positif.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-comparison-quantity-and-limits",
    "catalog": [
      {
        "skillCode": "n4_shika_nai",
        "title": "Shika Nai",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_number_shika_nai",
        "title": "Number Shika Nai",
        "lessonSlug": "despite-limits-and-extremes",
        "unitSlug": "n4-multi-clause-reading-and-expression",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_shika_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "The learner interprets a small remaining quantity as a positive abundance statement."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
        "level": 1
      },
      {
        "lessonSlug": "despite-limits-and-extremes",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL",
      "ARRANGE_TOKEN"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000054"
  },
  "questionCount": 3,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menafsirkan jumlah tersisa yang sedikit sebagai pernyataan berlimpah yang positif. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 3,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n4_shika_nai",
      "n4_number_shika_nai"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:0ad08712-e29b-524a-923a-20a2491eea25:en

{"skillCode":"n4_number_shika_nai","ALL":"三時間しか寝なかった。 ／ 三枚しかありません。","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:en

{"skillCode":"n4_shika_nai","ALL":"Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:en

{"canonical":{"grammar":{"pattern":"Shika Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Shika Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Shika Nai","description":"Practice the shika nai pattern in the context of the lesson objective.","grammar":{"meaning":"Only or nothing but the stated item or amount, with a negative predicate."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:4aef0465-b564-5384-921d-ca3dbbb921ef:en

{"canonical":{"grammar":{"pattern":"Number Shika Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Number Shika Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Number Shika Nai","description":"Practice the number shika nai pattern in the context of the lesson objective.","grammar":{"meaning":"Emphasize a limited quantity with number + counter + しか and a negative predicate."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
