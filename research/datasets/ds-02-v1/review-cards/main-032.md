# main-032

Status peneliti: PENDING. Family: lesson-family:obligation-and-better-not.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar perlu membedakan saran tidak berolahraga saat sakit dari aturan wajib pemeriksaan kesehatan.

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
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Advice Nai Hou GA II",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_obligation_nakute_wa_ikenai",
        "title": "Obligation Nakute WA Ikenai",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "The learner must distinguish advice against exercising while ill from a rule requiring a health check."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "obligation-and-better-not",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000064"
  },
  "questionCount": 18,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar perlu membedakan saran tidak berolahraga saat sakit dari aturan wajib pemeriksaan kesehatan. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 18,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_advice_nai_hou_ga_ii",
      "n5_obligation_nakute_wa_ikenai"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:en

{"skillCode":"n5_advice_nai_hou_ga_ii","ALL":null,"POLITE":"Verb in the ない form + ほうがいいです.","STANDARD":"Verb in the ない form + ほうがいい. 泳がない → 泳がないほうがいい."}

- Gain usulan 1: kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:en

{"skillCode":"n5_obligation_nakute_wa_ikenai","ALL":null,"POLITE":"Use なくてはいけません for a polite ending.","STANDARD":"Verb in the ない form: replace ない with なくてはいけない."}

- Gain usulan 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:en

{"canonical":{"grammar":{"pattern":"Advice Nai Hou GA II","register":"GENERAL","bunproLevel":"N5","structureLines":["Advice Nai Hou GA II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Advice Nai Hou GA II","description":"Use a verb's nai-form + ほうがいい to advise that it is better not to do the action.","grammar":{"meaning":"Use a verb's nai-form + ほうがいい to advise that it is better not to do the action."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:en

{"canonical":{"grammar":{"pattern":"Obligation Nakute WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Obligation Nakute WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Obligation Nakute WA Ikenai","description":"Replace a verb's negative ない with なくてはいけない to say that the action must be done.","grammar":{"meaning":"Replace a verb's negative ない with なくてはいけない to say that the action must be done."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
