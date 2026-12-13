# main-119

Status peneliti: PENDING. Family: lesson-family:after-before-and-order-of-actions+gratitude-and-unintended-outcome.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/id.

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
        "skillCode": "n4_ta_tokoro_da",
        "title": "Baru Saja Selesai",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_shimau"
    ],
    "masteredSkillCodes": [
      "n4_ta_tokoro_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_shimau",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
        "level": 3
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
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
    "requestId": "91000000-0000-4000-8000-000000000238"
  },
  "note": "Saya menulis pesan tentang pekerjaan baru selesai dan kesalahan yang disesali. Saya bisa memakai ta tokoro da untuk tugas yang baru selesai. Setelah tak sengaja menghapus berkas atau menghabiskan camilan sebelum tamu tiba, saya belum alami memakai te shimau. Saya mengulang pola baru selesai saat bermaksud menyesal atau habis seluruhnya. Ajarkan te shimau dahulu. Tidak semua tindakan selesai disesali: pertahankan beda kebaruan, penyelesaian penuh, dan penyesalan daripada menyamakan semua ungkapan selesai. Kemampuan ta tokoro da tetap ada, sedangkan pola lain perlu pengulangan dasar."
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
      "n4_ta_tokoro_da"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:id

{"skillCode":"n4_te_shimau","ALL":"Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:id

{"skillCode":"n4_ta_tokoro_da","ALL":null,"POLITE":"Kata kerja bentukた + ところです着いたところです","STANDARD":"Kata kerja bentukた + ところだ着いたところだ"}

- Gain usulan 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:id

{"skillCode":"n4_te_shimau","ALL":"～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:id

{"canonical":{"grammar":{"pattern":"TE Shimau","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Shimau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hasil Tindakan dengan てしまう","description":"Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan.","grammar":{"meaning":"Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:id

{"canonical":{"grammar":{"pattern":"TA Tokoro DA","register":"GENERAL","bunproLevel":"N4","structureLines":["TA Tokoro DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Baru Saja Selesai","description":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ.","grammar":{"meaning":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ."}},"localized_language":"ID"}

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
        "skillCode": "n4_ta_tokoro_da",
        "title": "Baru Saja Selesai",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_shimau"
    ],
    "masteredSkillCodes": [
      "n4_ta_tokoro_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_shimau",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
        "level": 3
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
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
    "requestId": "91000000-0000-4000-8000-000000000239"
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
      "gratitude-and-unintended-outcome"
    ],
    "target_skill_codes": [
      "n4_te_shimau"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:id

{"skillCode":"n4_te_shimau","ALL":"Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:id

{"skillCode":"n4_ta_tokoro_da","ALL":null,"POLITE":"Kata kerja bentukた + ところです着いたところです","STANDARD":"Kata kerja bentukた + ところだ着いたところだ"}

- Gain usulan 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:id

{"skillCode":"n4_te_shimau","ALL":"～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:id

{"canonical":{"grammar":{"pattern":"TE Shimau","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Shimau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hasil Tindakan dengan てしまう","description":"Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan.","grammar":{"meaning":"Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:id

{"canonical":{"grammar":{"pattern":"TA Tokoro DA","register":"GENERAL","bunproLevel":"N4","structureLines":["TA Tokoro DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Baru Saja Selesai","description":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ.","grammar":{"meaning":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
