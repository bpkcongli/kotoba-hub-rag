# main-103

Status peneliti: PENDING. Family: lesson-family:ongoing-state-and-sequencing.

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
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "summary": "The initial profile records this skill for review."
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
    "requestId": "91000000-0000-4000-8000-000000000206"
  },
  "note": "I thought te iru always meant an action happening now. A sentence about wearing glasses made me doubt that. I cannot confidently explain either use without notes."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en

{"skillCode":"n5_te_iru_result_state","ALL":null,"POLITE":"Verb te-form + います: 開いています; 結婚しています.","STANDARD":"Verb of change in the te-form + いる: 開く → 開いている; 結婚する → 結婚している."}

- Gain usulan 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en

{"skillCode":"n5_te_iru_progressive","ALL":null,"POLITE":"Verb te-form + います. Negative: 読んでいません; past: 読んでいました.","STANDARD":"Verb te-form + いる. 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた."}

- Gain usulan 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en

{"canonical":{"grammar":{"pattern":"TE Iru Progressive","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Iru Progressive"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Iru Progressive","description":"Use verb te-form + いる for an action in progress when the verb and context support that meaning.","grammar":{"meaning":"Use verb te-form + いる for an action in progress when the verb and context support that meaning."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en

{"canonical":{"grammar":{"pattern":"TE Iru Result State","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Iru Result State"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Iru Result State","description":"Use verb te-form + いる with suitable change verbs for a state that continues after the change.","grammar":{"meaning":"Use verb te-form + いる with suitable change verbs for a state that continues after the change."}},"localized_language":"EN"}

## recommend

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
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "summary": "The initial profile records this skill for review."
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
    "requestId": "91000000-0000-4000-8000-000000000207"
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
      "ongoing-state-and-sequencing"
    ],
    "target_skill_codes": [
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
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
