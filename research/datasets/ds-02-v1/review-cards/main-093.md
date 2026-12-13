# main-093

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_already_mou",
        "title": "Sudah dengan もう",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Belum dengan まだ〜ていません",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "masteredSkillCodes": [
      "n5_already_mou"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000186"
  },
  "note": "Saya bisa melaporkan kegiatan selesai dengan mou tabemashita. Untuk kegiatan belum selesai saya keliru memakai akhiran positif setelah mada. Mulai dari jawaban belum selesai."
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
      "n5_already_mou"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id

{"skillCode":"n5_already_mou","ALL":"もう + ungkapan lampau: sudah …もう + ungkapan negatif: tidak lagi …","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id

{"skillCode":"n5_not_yet_mada_te_imasen","ALL":"まだ + kata kerja bentuk て + いません","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id

{"canonical":{"grammar":{"pattern":"Not Yet Mada TE Imasen","register":"GENERAL","bunproLevel":"N5","structureLines":["Not Yet Mada TE Imasen"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Belum dengan まだ〜ていません","description":"Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan.","grammar":{"meaning":"Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id

{"canonical":{"grammar":{"pattern":"Already Mou","register":"GENERAL","bunproLevel":"N5","structureLines":["Already Mou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sudah dengan もう","description":"Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan.","grammar":{"meaning":"Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan."}},"localized_language":"ID"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_already_mou",
        "title": "Sudah dengan もう",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Belum dengan まだ〜ていません",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "masteredSkillCodes": [
      "n5_already_mou"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000187"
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
      "before-after-and-status-checks"
    ],
    "target_skill_codes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id

{"skillCode":"n5_already_mou","ALL":"もう + ungkapan lampau: sudah …もう + ungkapan negatif: tidak lagi …","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id

{"skillCode":"n5_not_yet_mada_te_imasen","ALL":"まだ + kata kerja bentuk て + いません","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id

{"canonical":{"grammar":{"pattern":"Not Yet Mada TE Imasen","register":"GENERAL","bunproLevel":"N5","structureLines":["Not Yet Mada TE Imasen"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Belum dengan まだ〜ていません","description":"Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan.","grammar":{"meaning":"Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id

{"canonical":{"grammar":{"pattern":"Already Mou","register":"GENERAL","bunproLevel":"N5","structureLines":["Already Mou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sudah dengan もう","description":"Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan.","grammar":{"meaning":"Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
