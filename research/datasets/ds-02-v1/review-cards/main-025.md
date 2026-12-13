# main-025

Status peneliti: PENDING. Family: lesson-family:ongoing-state-and-sequencing.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar menafsirkan setiap ている sebagai kegiatan berlangsung, termasuk pintu yang sudah terbuka.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_iru_progressive",
        "title": "TE Iru Progressive",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "title": "TE Iru Result State",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_iru_progressive"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "The learner interprets every ている as an action in progress, including an already open door."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ongoing-state-and-sequencing",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000050"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menafsirkan setiap ている sebagai kegiatan berlangsung, termasuk pintu yang sudah terbuka. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en

{"skillCode":"n5_te_iru_result_state","ALL":null,"POLITE":"Verb te-form + います: 開いています; 結婚しています.","STANDARD":"Verb of change in the te-form + いる: 開く → 開いている; 結婚する → 結婚している."}

- Gain usulan 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en

{"skillCode":"n5_te_iru_progressive","ALL":null,"POLITE":"Verb te-form + います. Negative: 読んでいません; past: 読んでいました.","STANDARD":"Verb te-form + いる. 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた."}

- Gain usulan 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en

{"canonical":{"grammar":{"pattern":"TE Iru Progressive","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Iru Progressive"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Iru Progressive","description":"Use verb te-form + いる for an action in progress when the verb and context support that meaning.","grammar":{"meaning":"Use verb te-form + いる for an action in progress when the verb and context support that meaning."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en

{"canonical":{"grammar":{"pattern":"TE Iru Result State","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Iru Result State"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Iru Result State","description":"Use verb te-form + いる with suitable change verbs for a state that continues after the change.","grammar":{"meaning":"Use verb te-form + いる with suitable change verbs for a state that continues after the change."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
