# main-101

Status peneliti: PENDING. Family: lesson-family:na-adjective-core-usage.

Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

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
        "skillCode": "n5_na_adjective_predicate",
        "title": "NA Adjective Predicate",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000202"
  },
  "note": "I remember seeing shizuka desu, but I do not know whether I could make a new sentence with another na-adjective. Start with an easy check."
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "normalize",
  "requirements": [
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en

{"skillCode":"n5_na_adjective_predicate","ALL":"Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style.話題は ＋ な形容詞の語幹 ＋ だ／です。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en

{"canonical":{"grammar":{"pattern":"NA Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"NA Adjective Predicate","description":"Practice the na adjective predicate pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a topic with a na-adjective followed by だ or です."}},"localized_language":"EN"}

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
        "skillCode": "n5_na_adjective_predicate",
        "title": "NA Adjective Predicate",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000203"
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
      "na-adjective-core-usage"
    ],
    "target_skill_codes": [
      "n5_na_adjective_predicate"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en

{"skillCode":"n5_na_adjective_predicate","ALL":"Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style.話題は ＋ な形容詞の語幹 ＋ だ／です。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en

{"canonical":{"grammar":{"pattern":"NA Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"NA Adjective Predicate","description":"Practice the na adjective predicate pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a topic with a na-adjective followed by だ or です."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
