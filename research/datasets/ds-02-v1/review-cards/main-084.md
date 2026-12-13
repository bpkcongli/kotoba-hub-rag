# main-084

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks.

Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N5/id.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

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
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000168"
  },
  "note": "Saya bisa menjelaskan kegiatan sebelum tidur dengan neru mae ni. Saya ingin latihan lebih sulit untuk pola yang sama."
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
      "n5_before_mae_ni"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

{"skillCode":"n5_before_mae_ni","ALL":"Kata kerja bentuk kamus + まえに + kegiatan yang lebih duluKata benda + のまえに + kegiatan yang lebih dulu","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sebelum dengan 前に","description":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."}},"localized_language":"ID"}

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
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000169"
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
      "n5_before_mae_ni"
    ],
    "difficulty_band": "STRETCH",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

{"skillCode":"n5_before_mae_ni","ALL":"Kata kerja bentuk kamus + まえに + kegiatan yang lebih duluKata benda + のまえに + kegiatan yang lebih dulu","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sebelum dengan 前に","description":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
