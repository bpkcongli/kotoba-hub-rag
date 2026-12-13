# main-085

Status peneliti: PENDING. Family: lesson-family:becoming-and-evaluating.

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
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_choice_ni_suru",
        "title": "Choice NI Suru",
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
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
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
    "requestId": "91000000-0000-4000-8000-000000000170"
  },
  "note": "When ordering a drink, I cannot yet say I have decided on tea using ni suru. Start with a basic lesson."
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
    "expected_claim_skill_codes": [],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:en

{"skillCode":"n5_choice_ni_suru","ALL":"Chosen noun + に + する.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:en

{"canonical":{"grammar":{"pattern":"Choice NI Suru","register":"GENERAL","bunproLevel":"N5","structureLines":["Choice NI Suru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Choice NI Suru","description":"Use noun plus ni suru to decide on an option.","grammar":{"meaning":"Use noun plus ni suru to decide on an option."}},"localized_language":"EN"}

## recommend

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
        "title": "Choice NI Suru",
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
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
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
    "requestId": "91000000-0000-4000-8000-000000000171"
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
      "becoming-and-evaluating"
    ],
    "target_skill_codes": [
      "n5_choice_ni_suru"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:en

{"skillCode":"n5_choice_ni_suru","ALL":"Chosen noun + に + する.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:en

{"canonical":{"grammar":{"pattern":"Choice NI Suru","register":"GENERAL","bunproLevel":"N5","structureLines":["Choice NI Suru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Choice NI Suru","description":"Use noun plus ni suru to decide on an option.","grammar":{"meaning":"Use noun plus ni suru to decide on an option."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
