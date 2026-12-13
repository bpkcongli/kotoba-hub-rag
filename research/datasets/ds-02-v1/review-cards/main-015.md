# main-015

Status peneliti: PENDING. Family: lesson-family:giving-and-receiving-basics.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar mengubah sudut pandang saat menjelaskan pertukaran hadiah antara dua teman.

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
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_giving_ageru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_giving_ageru",
        "summary": "Pelajar mengubah sudut pandang saat menjelaskan pertukaran hadiah antara dua teman."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "ARRANGE_TOKEN"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000030"
  },
  "questionCount": 6,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar mengubah sudut pandang saat menjelaskan pertukaran hadiah antara dua teman. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 6,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_giving_ageru",
      "n5_receiving_morau"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:id

{"skillCode":"n5_receiving_morau","ALL":null,"POLITE":"わたしは友だちに／から本をもらいます。","STANDARD":"わたしは友だちに／から本をもらう。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:id

{"skillCode":"n5_giving_ageru","ALL":null,"POLITE":"わたしは友だちに本をあげます。","STANDARD":"わたしは友だちに本をあげる。"}

- Gain usulan 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:id

{"canonical":{"grammar":{"pattern":"Giving Ageru","register":"GENERAL","bunproLevel":"N5","structureLines":["Giving Ageru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Giving Ageru","description":"Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる.","grammar":{"meaning":"Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:id

{"canonical":{"grammar":{"pattern":"Receiving Morau","register":"GENERAL","bunproLevel":"N5","structureLines":["Receiving Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Receiving Morau","description":"Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi.","grammar":{"meaning":"Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
