# main-107

Status peneliti: PENDING. Family: lesson-family:becoming-seeming-and-looking+guessing-probability-and-uncertainty.

Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_hazu_da",
        "title": "Hazu DA",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_rashii",
        "title": "Rashii",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_hazu_da",
      "n4_rashii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_hazu_da",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n4_rashii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
        "level": 1
      },
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000214"
  },
  "note": "I alternate hazu da and rashii when translating apparently. I cannot explain my evidence, so correct answers may be accidental. I want to understand the difference."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:en

{"skillCode":"n4_rashii","ALL":"らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:en

{"skillCode":"n4_hazu_da","ALL":"Verb plain form / い-adjective plain form + はずだな-adjective stem + なはずだ; noun + のはずだ来るはずだ・安いはずだ・静かなはずだ・休みのはずだUse はずです for a polite ending.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:en

{"canonical":{"grammar":{"pattern":"Rashii","register":"GENERAL","bunproLevel":"N4","structureLines":["Rashii"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rashii","description":"Practice the rashii pattern in the context of the lesson objective.","grammar":{"meaning":"Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:en

{"canonical":{"grammar":{"pattern":"Hazu DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Hazu DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hazu DA","description":"Practice the hazu da pattern in the context of the lesson objective.","grammar":{"meaning":"Express an expectation based on information or reasoning, rather than advice or obligation."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_hazu_da",
        "title": "Hazu DA",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_rashii",
        "title": "Rashii",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_hazu_da",
      "n4_rashii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_hazu_da",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n4_rashii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
        "level": 1
      },
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000215"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Snapshot awal membutuhkan pemilihan prioritas lintas lesson berdasarkan weak/mastered skills; note tidak menjadi input recommend.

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
      "guessing-probability-and-uncertainty",
      "becoming-seeming-and-looking"
    ],
    "target_skill_codes": [
      "n4_hazu_da",
      "n4_rashii"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:en

{"skillCode":"n4_rashii","ALL":"らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:en

{"skillCode":"n4_hazu_da","ALL":"Verb plain form / い-adjective plain form + はずだな-adjective stem + なはずだ; noun + のはずだ来るはずだ・安いはずだ・静かなはずだ・休みのはずだUse はずです for a polite ending.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:en

{"canonical":{"grammar":{"pattern":"Rashii","register":"GENERAL","bunproLevel":"N4","structureLines":["Rashii"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rashii","description":"Practice the rashii pattern in the context of the lesson objective.","grammar":{"meaning":"Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:en

{"canonical":{"grammar":{"pattern":"Hazu DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Hazu DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hazu DA","description":"Practice the hazu da pattern in the context of the lesson objective.","grammar":{"meaning":"Express an expectation based on information or reasoning, rather than advice or obligation."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
