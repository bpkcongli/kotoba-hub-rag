# main-021

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar menyebut tugas sudah selesai sekaligus belum selesai dalam jawaban latihan berbeda.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Not Yet Mada TE Imasen",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_already_mou",
        "title": "Already Mou",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "summary": "The learner reports a task as both already finished and not yet finished in separate practice answers."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "requestId": "91000000-0000-4000-8000-000000000042"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menyebut tugas sudah selesai sekaligus belum selesai dalam jawaban latihan berbeda. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n5_not_yet_mada_te_imasen",
      "n5_already_mou"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en

{"skillCode":"n5_already_mou","ALL":"もう + past phrase: already …もう + negative phrase: no longer / not … anymore","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en

{"skillCode":"n5_not_yet_mada_te_imasen","ALL":"まだ + verb in て form + いません","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en

{"canonical":{"grammar":{"pattern":"Not Yet Mada TE Imasen","register":"GENERAL","bunproLevel":"N5","structureLines":["Not Yet Mada TE Imasen"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Not Yet Mada TE Imasen","description":"Use まだ with the negative ている form to say an expected action has not happened yet.","grammar":{"meaning":"Use まだ with the negative ている form to say an expected action has not happened yet."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en

{"canonical":{"grammar":{"pattern":"Already Mou","register":"GENERAL","bunproLevel":"N5","structureLines":["Already Mou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Already Mou","description":"Use もう with an affirmative past verb to say an action has already happened.","grammar":{"meaning":"Use もう with an affirmative past verb to say an action has already happened."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
