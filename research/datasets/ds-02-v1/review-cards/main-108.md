# main-108

Status peneliti: PENDING. Family: lesson-family:only-except-and-not-much.

Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-comparison-quantity-and-limits",
    "catalog": [
      {
        "skillCode": "n4_shika_nai",
        "title": "Hanya dengan しか dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_amari_nai",
        "title": "Tidak Terlalu dengan あまり dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_shika_nai",
      "n4_amari_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_amari_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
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
    "requestId": "91000000-0000-4000-8000-000000000216"
  },
  "note": "Untuk waktu tersisa sedikit saya ingat akhiran negatif tetapi lupa shika atau amari. Saya belum membedakan hanya sedikit dan tidak terlalu banyak. Ulang kedua maknanya."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:id

{"skillCode":"n4_amari_nai","ALL":"あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:id

{"skillCode":"n4_shika_nai","ALL":"Letakkan しか setelah benda atau jumlah yang dibatasi, lalu gunakan predikat negatif: 百円しかありません berarti hanya ada seratus yen. Akhiran negatif wajib digunakan, walaupun maknanya diterjemahkan dengan hanya. Bentuk negatif biasa maupun bentuk negatif sopan seperti ません dapat digunakan.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:id

{"canonical":{"grammar":{"pattern":"Shika Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Shika Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hanya dengan しか dan Bentuk Negatif","description":"Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif.","grammar":{"meaning":"Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:id

{"canonical":{"grammar":{"pattern":"Amari Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Amari Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tidak Terlalu dengan あまり dan Bentuk Negatif","description":"Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif.","grammar":{"meaning":"Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif."}},"localized_language":"ID"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-comparison-quantity-and-limits",
    "catalog": [
      {
        "skillCode": "n4_shika_nai",
        "title": "Hanya dengan しか dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_amari_nai",
        "title": "Tidak Terlalu dengan あまり dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_shika_nai",
      "n4_amari_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_amari_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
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
    "requestId": "91000000-0000-4000-8000-000000000217"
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
      "only-except-and-not-much"
    ],
    "target_skill_codes": [
      "n4_shika_nai",
      "n4_amari_nai"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:id

{"skillCode":"n4_amari_nai","ALL":"あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:id

{"skillCode":"n4_shika_nai","ALL":"Letakkan しか setelah benda atau jumlah yang dibatasi, lalu gunakan predikat negatif: 百円しかありません berarti hanya ada seratus yen. Akhiran negatif wajib digunakan, walaupun maknanya diterjemahkan dengan hanya. Bentuk negatif biasa maupun bentuk negatif sopan seperti ません dapat digunakan.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:id

{"canonical":{"grammar":{"pattern":"Shika Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Shika Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hanya dengan しか dan Bentuk Negatif","description":"Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif.","grammar":{"meaning":"Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:id

{"canonical":{"grammar":{"pattern":"Amari Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Amari Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tidak Terlalu dengan あまり dan Bentuk Negatif","description":"Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif.","grammar":{"meaning":"Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
