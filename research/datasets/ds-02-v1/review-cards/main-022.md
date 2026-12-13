# main-022

Status peneliti: PENDING. Family: lesson-family:becoming-and-evaluating.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar tertukar antara memilih minuman dan menjelaskan perubahan suhu.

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
        "skillCode": "n5_choice_ni_suru",
        "title": "Pilihan dengan ni suru",
        "lessonSlug": "becoming-and-evaluating",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_becoming_ni_naru_ku_naru",
        "title": "Perubahan dengan ni naru dan ku naru",
        "lessonSlug": "becoming-and-evaluating",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_choice_ni_suru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_choice_ni_suru",
        "summary": "Pelajar tertukar antara memilih minuman dan menjelaskan perubahan suhu."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL",
      "SHORT_FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000044"
  },
  "questionCount": 4,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar tertukar antara memilih minuman dan menjelaskan perubahan suhu. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n5_choice_ni_suru",
      "n5_becoming_ni_naru_ku_naru"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:0c841af7-050d-5881-8c1f-912dc49db0e9:id

{"skillCode":"n5_becoming_ni_naru_ku_naru","ALL":"Kata benda / kata sifat na + に + なる; kata sifat i: hilangkan い terakhir, lalu tambahkan く + なる.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:id

{"skillCode":"n5_choice_ni_suru","ALL":"Kata benda yang dipilih + に + する.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:id

{"canonical":{"grammar":{"pattern":"Choice NI Suru","register":"GENERAL","bunproLevel":"N5","structureLines":["Choice NI Suru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Pilihan dengan ni suru","description":"Gunakan kata benda ditambah ni suru untuk menentukan pilihan.","grammar":{"meaning":"Gunakan kata benda ditambah ni suru untuk menentukan pilihan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:ed1f1cc7-a462-5705-93b0-ba5a2d6beb7c:id

{"canonical":{"grammar":{"pattern":"Becoming NI Naru KU Naru","register":"GENERAL","bunproLevel":"N5","structureLines":["Becoming NI Naru KU Naru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Perubahan dengan ni naru dan ku naru","description":"Gunakan ni naru setelah kata benda atau kata sifat na dan ku naru pada kata sifat i untuk menjelaskan perubahan.","grammar":{"meaning":"Gunakan ni naru setelah kata benda atau kata sifat na dan ku naru pada kata sifat i untuk menjelaskan perubahan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
