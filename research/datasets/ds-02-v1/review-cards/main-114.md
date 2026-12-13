# main-114

Status peneliti: PENDING. Family: lesson-family:reasons-and-soft-explanations.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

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
      "n5_reason_node"
    ],
    "masteredSkillCodes": [
      "n5_reason_kara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_node",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000228"
  },
  "note": "I used to claim mastery of kara and node after memorising two apologies. I withdraw that old claim. Today I can independently make new reason sentences with kara, but still copy node without knowing how it attaches to the preceding word. I am preparing explanations for classmates and a teacher. Review node first, with kara only for comparison. Use my present ability rather than my old self-rating or years of study. Familiarity with the topic is not the same as producing the weak pattern, and I want a basic review rather than a harder test."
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
    "expected_claim_skill_codes": [
      "n5_reason_kara"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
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
      "n5_reason_node"
    ],
    "masteredSkillCodes": [
      "n5_reason_kara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_node",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000229"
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
      "reasons-and-soft-explanations"
    ],
    "target_skill_codes": [
      "n5_reason_node"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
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
