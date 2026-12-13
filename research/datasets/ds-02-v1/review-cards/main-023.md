# main-023

Status peneliti: PENDING. Family: lesson-family:reasons-and-soft-explanations.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar menganggap dua penghubung alasan selalu sama tanpa memperhatikan penjelasan sopan kepada staf.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_reason_kara",
        "title": "Reason Kara",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Reason Node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_kara"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_kara",
        "summary": "The learner treats both reason connectors as interchangeable without considering a polite explanation to staff."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000046"
  },
  "questionCount": 4,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menganggap dua penghubung alasan selalu sama tanpa memperhatikan penjelasan sopan kepada staf. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_reason_kara",
      "n5_reason_node"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:en

{"skillCode":"n5_reason_node","ALL":"Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:en

{"skillCode":"n5_reason_kara","ALL":"Plain verb / i-adjective + から; noun / na-adjective + だから in the plain present affirmative. Polite reasons can end in ですから or ますから.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:en

{"canonical":{"grammar":{"pattern":"Reason Node","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Node"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Reason Node","description":"Connect a reason to its result with node, often presenting it as background.","grammar":{"meaning":"Connect a reason to its result with node, often presenting it as background."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:en

{"canonical":{"grammar":{"pattern":"Reason Kara","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Kara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Reason Kara","description":"Give a reason before the result with kara.","grammar":{"meaning":"Give a reason before the result with kara."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
