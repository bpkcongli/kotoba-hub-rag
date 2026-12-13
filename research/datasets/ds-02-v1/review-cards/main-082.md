# main-082

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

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
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_request_te_kudasai",
        "title": "Permintaan dengan てください",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_request_te_kudasai"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "requestId": "91000000-0000-4000-8000-000000000164"
  },
  "note": "Saya bisa meminta seseorang membuka jendela dengan akete kudasai. Saya ingin lebih banyak latihan permintaan sopan."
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
      "n5_request_te_kudasai"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:id

{"skillCode":"n5_request_te_kudasai","ALL":null,"POLITE":"Bentuk te kata kerja + くださいかく → かいてください; よむ → よんでください","STANDARD":null}

- Gain usulan 2: kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:id

{"canonical":{"grammar":{"pattern":"Request TE Kudasai","register":"GENERAL","bunproLevel":"N5","structureLines":["Request TE Kudasai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Permintaan dengan てください","description":"Gunakan bentuk te verba + ください untuk meminta seseorang melakukan sesuatu.","grammar":{"meaning":"Gunakan bentuk te verba + ください untuk meminta seseorang melakukan sesuatu."}},"localized_language":"ID"}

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
        "skillCode": "n5_request_te_kudasai",
        "title": "Permintaan dengan てください",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_request_te_kudasai"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "requestId": "91000000-0000-4000-8000-000000000165"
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
      "requests-permission-and-prohibition"
    ],
    "target_skill_codes": [
      "n5_request_te_kudasai"
    ],
    "difficulty_band": "STANDARD",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:id

{"skillCode":"n5_request_te_kudasai","ALL":null,"POLITE":"Bentuk te kata kerja + くださいかく → かいてください; よむ → よんでください","STANDARD":null}

- Gain usulan 2: kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:id

{"canonical":{"grammar":{"pattern":"Request TE Kudasai","register":"GENERAL","bunproLevel":"N5","structureLines":["Request TE Kudasai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Permintaan dengan てください","description":"Gunakan bentuk te verba + ください untuk meminta seseorang melakukan sesuatu.","grammar":{"meaning":"Gunakan bentuk te verba + ください untuk meminta seseorang melakukan sesuatu."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
