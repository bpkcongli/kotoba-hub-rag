# main-104

Status peneliti: PENDING. Family: lesson-family:reasons-and-soft-explanations.

Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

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
        "title": "Alasan dengan kara",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Alasan dengan node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_kara",
      "n5_reason_node"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_kara",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n5_reason_node",
        "summary": "Profil awal mencatat skill ini untuk diulang."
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000208"
  },
  "note": "Guru memuji satu kalimat alasan, tetapi saya lupa memakai kara atau node. Saya menyalin contoh utuh daripada memilih penghubung. Ulang perbedaannya."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:id

{"skillCode":"n5_reason_node","ALL":"Verba bentuk biasa / kata sifat i + ので; kata benda / kata sifat na + なので. Ganti だ positif nonlampau dengan な sebelum ので.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:id

{"skillCode":"n5_reason_kara","ALL":"Verba bentuk biasa / kata sifat i + から; kata benda / kata sifat na + だから pada bentuk biasa positif nonlampau. Alasan sopan dapat berakhir dengan ですから atau ますから.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:id

{"canonical":{"grammar":{"pattern":"Reason Node","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Node"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Alasan dengan node","description":"Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi.","grammar":{"meaning":"Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:id

{"canonical":{"grammar":{"pattern":"Reason Kara","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Kara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Alasan dengan kara","description":"Sampaikan alasan sebelum hasil dengan kara.","grammar":{"meaning":"Sampaikan alasan sebelum hasil dengan kara."}},"localized_language":"ID"}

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
        "title": "Alasan dengan kara",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Alasan dengan node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_kara",
      "n5_reason_node"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_kara",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n5_reason_node",
        "summary": "Profil awal mencatat skill ini untuk diulang."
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000209"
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
      "n5_reason_kara",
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

- Gain usulan 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:id

{"skillCode":"n5_reason_node","ALL":"Verba bentuk biasa / kata sifat i + ので; kata benda / kata sifat na + なので. Ganti だ positif nonlampau dengan な sebelum ので.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:id

{"skillCode":"n5_reason_kara","ALL":"Verba bentuk biasa / kata sifat i + から; kata benda / kata sifat na + だから pada bentuk biasa positif nonlampau. Alasan sopan dapat berakhir dengan ですから atau ますから.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:id

{"canonical":{"grammar":{"pattern":"Reason Node","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Node"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Alasan dengan node","description":"Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi.","grammar":{"meaning":"Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:id

{"canonical":{"grammar":{"pattern":"Reason Kara","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Kara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Alasan dengan kara","description":"Sampaikan alasan sebelum hasil dengan kara.","grammar":{"meaning":"Sampaikan alasan sebelum hasil dengan kara."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
