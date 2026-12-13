# main-116

Status peneliti: PENDING. Family: lesson-family:preparation-result-state-and-movement.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_teoku",
        "title": "Teoku",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_tearu",
        "title": "Tearu",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tearu"
    ],
    "masteredSkillCodes": [
      "n4_teoku"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_tearu",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000232"
  },
  "note": "I help prepare a classroom before an event. I can use te oku for arranging chairs or preparing handouts in advance. Next morning I want to describe the room as we find it, with chairs arranged and handouts placed on the desk, but I repeat the preparation sentence instead of te aru. I once thought te oku implied mastery of te aru; I withdraw that conclusion. Review the resulting state first and use preparation actions only as background. The event details and objects do not add independent grammar claims. I want accuracy at the basic level for the weak pattern."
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
      "n4_teoku"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en

{"skillCode":"n4_tearu","ALL":null,"POLITE":"Transitive verbて + あります地図が貼ってあります","STANDARD":"Transitive verbて + ある地図が貼ってある"}

- Gain usulan 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en

{"skillCode":"n4_teoku","ALL":null,"POLITE":"Verbて + おきます読んでおきます","STANDARD":"Verbて + おく読む → 読んでおく"}

- Gain usulan 2: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en

{"canonical":{"grammar":{"pattern":"Teoku","register":"GENERAL","bunproLevel":"N4","structureLines":["Teoku"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Teoku","description":"Practice the teoku pattern in the context of the lesson objective.","grammar":{"meaning":"Do something in preparation for later, or leave a state as it is, using the te-form + おく."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en

{"canonical":{"grammar":{"pattern":"Tearu","register":"GENERAL","bunproLevel":"N4","structureLines":["Tearu"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tearu","description":"Practice the tearu pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a state resulting from an intentional action using a transitive verb in the te-form + ある."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_teoku",
        "title": "Teoku",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_tearu",
        "title": "Tearu",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tearu"
    ],
    "masteredSkillCodes": [
      "n4_teoku"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_tearu",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000233"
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
      "preparation-result-state-and-movement"
    ],
    "target_skill_codes": [
      "n4_tearu"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en

{"skillCode":"n4_tearu","ALL":null,"POLITE":"Transitive verbて + あります地図が貼ってあります","STANDARD":"Transitive verbて + ある地図が貼ってある"}

- Gain usulan 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en

{"skillCode":"n4_teoku","ALL":null,"POLITE":"Verbて + おきます読んでおきます","STANDARD":"Verbて + おく読む → 読んでおく"}

- Gain usulan 2: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en

{"canonical":{"grammar":{"pattern":"Teoku","register":"GENERAL","bunproLevel":"N4","structureLines":["Teoku"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Teoku","description":"Practice the teoku pattern in the context of the lesson objective.","grammar":{"meaning":"Do something in preparation for later, or leave a state as it is, using the te-form + おく."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en

{"canonical":{"grammar":{"pattern":"Tearu","register":"GENERAL","bunproLevel":"N4","structureLines":["Tearu"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tearu","description":"Practice the tearu pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a state resulting from an intentional action using a transitive verb in the te-form + ある."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
