# main-081

Status peneliti: PENDING. Family: lesson-family:i-adjective-core-usage.

Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N5/en.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_predicate",
        "title": "I Adjective Predicate",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_i_adjective_predicate"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
      "ARRANGE_TOKEN",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000162"
  },
  "note": "I can describe today's weather with an i-adjective, such as atsui desu. I want more practice at the same level."
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Satu pernyataan kemampuan atau kesulitan eksplisit; evidence langsung.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "normalize",
  "requirements": [
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_i_adjective_predicate"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:en

{"skillCode":"n5_i_adjective_predicate","ALL":"An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective.話題は ＋ い形容詞（＋です）。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:en

{"canonical":{"grammar":{"pattern":"I Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Predicate","description":"Practice the i adjective predicate pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a topic with an i-adjective at the end of a sentence."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_predicate",
        "title": "I Adjective Predicate",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_i_adjective_predicate"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
      "ARRANGE_TOKEN",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000163"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Snapshot awal memberi satu lesson/fokus yang langsung; panjang dan ambiguitas note tidak menjadi input recommend.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "recommend",
  "requirements": [
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "i-adjective-core-usage"
    ],
    "target_skill_codes": [
      "n5_i_adjective_predicate"
    ],
    "difficulty_band": "STANDARD",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:en

{"skillCode":"n5_i_adjective_predicate","ALL":"An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective.話題は ＋ い形容詞（＋です）。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:en

{"canonical":{"grammar":{"pattern":"I Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Predicate","description":"Practice the i adjective predicate pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a topic with an i-adjective at the end of a sentence."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
