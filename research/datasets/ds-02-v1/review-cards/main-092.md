# main-092

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/en.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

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
        "skillCode": "n5_i_adjective_past",
        "title": "I Adjective Past",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_i_adjective_negative",
        "title": "I Adjective Negative",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_negative"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_past"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_negative",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000184"
  },
  "note": "I can say yesterday was cold using samukatta desu. I wrongly add janai to samui for the negative. Correct the negative first and use the past only as a comparison."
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
      "n5_i_adjective_past"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en

{"skillCode":"n5_i_adjective_negative","ALL":"For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en

{"skillCode":"n5_i_adjective_past","ALL":"To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en

{"canonical":{"grammar":{"pattern":"I Adjective Past","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Past"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Past","description":"Practice the i adjective past pattern in the context of the lesson objective.","grammar":{"meaning":"Make an i-adjective past with かった."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en

{"canonical":{"grammar":{"pattern":"I Adjective Negative","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Negative"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Negative","description":"Practice the i adjective negative pattern in the context of the lesson objective.","grammar":{"meaning":"Make an i-adjective negative with くない."}},"localized_language":"EN"}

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
        "skillCode": "n5_i_adjective_past",
        "title": "I Adjective Past",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_i_adjective_negative",
        "title": "I Adjective Negative",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_negative"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_past"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_negative",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000185"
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
      "adjective-past-negative-and-joining"
    ],
    "target_skill_codes": [
      "n5_i_adjective_negative"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en

{"skillCode":"n5_i_adjective_negative","ALL":"For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en

{"skillCode":"n5_i_adjective_past","ALL":"To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en

{"canonical":{"grammar":{"pattern":"I Adjective Past","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Past"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Past","description":"Practice the i adjective past pattern in the context of the lesson objective.","grammar":{"meaning":"Make an i-adjective past with かった."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en

{"canonical":{"grammar":{"pattern":"I Adjective Negative","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Negative"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Negative","description":"Practice the i adjective negative pattern in the context of the lesson objective.","grammar":{"meaning":"Make an i-adjective negative with くない."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
