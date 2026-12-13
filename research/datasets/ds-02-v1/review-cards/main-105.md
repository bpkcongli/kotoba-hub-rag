# main-105

Status peneliti: PENDING. Family: lesson-family:giving-and-receiving-basics.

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
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_giving_ageru",
      "n5_receiving_morau"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_giving_ageru",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n5_receiving_morau",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000210"
  },
  "note": "I remember gift examples with ageru and morau but not whose viewpoint they used. I may have answered correctly by guessing. Review the participants."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:en

{"skillCode":"n5_receiving_morau","ALL":null,"POLITE":"わたしは友だちに／から本をもらいます。","STANDARD":"わたしは友だちに／から本をもらう。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:en

{"skillCode":"n5_giving_ageru","ALL":null,"POLITE":"わたしは友だちに本をあげます。","STANDARD":"わたしは友だちに本をあげる。"}

- Gain usulan 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:en

{"canonical":{"grammar":{"pattern":"Giving Ageru","register":"GENERAL","bunproLevel":"N5","structureLines":["Giving Ageru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Giving Ageru","description":"Describe giving to someone else from the giver's viewpoint with あげる.","grammar":{"meaning":"Describe giving to someone else from the giver's viewpoint with あげる."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:en

{"canonical":{"grammar":{"pattern":"Receiving Morau","register":"GENERAL","bunproLevel":"N5","structureLines":["Receiving Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Receiving Morau","description":"Use もらう from the receiver's viewpoint; に or から marks the giver.","grammar":{"meaning":"Use もらう from the receiver's viewpoint; に or から marks the giver."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_giving_ageru",
      "n5_receiving_morau"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_giving_ageru",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n5_receiving_morau",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000211"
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
      "giving-and-receiving-basics"
    ],
    "target_skill_codes": [
      "n5_giving_ageru",
      "n5_receiving_morau"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:en

{"skillCode":"n5_receiving_morau","ALL":null,"POLITE":"わたしは友だちに／から本をもらいます。","STANDARD":"わたしは友だちに／から本をもらう。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:en

{"skillCode":"n5_giving_ageru","ALL":null,"POLITE":"わたしは友だちに本をあげます。","STANDARD":"わたしは友だちに本をあげる。"}

- Gain usulan 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:en

{"canonical":{"grammar":{"pattern":"Giving Ageru","register":"GENERAL","bunproLevel":"N5","structureLines":["Giving Ageru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Giving Ageru","description":"Describe giving to someone else from the giver's viewpoint with あげる.","grammar":{"meaning":"Describe giving to someone else from the giver's viewpoint with あげる."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:en

{"canonical":{"grammar":{"pattern":"Receiving Morau","register":"GENERAL","bunproLevel":"N5","structureLines":["Receiving Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Receiving Morau","description":"Use もらう from the receiver's viewpoint; に or から marks the giver.","grammar":{"meaning":"Use もらう from the receiver's viewpoint; に or から marks the giver."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
