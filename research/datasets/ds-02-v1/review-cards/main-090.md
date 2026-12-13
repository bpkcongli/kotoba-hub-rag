# main-090

Status peneliti: PENDING. Family: lesson-family:ease-difficulty-and-emotional-signals.

Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N4/id.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_yasui",
        "title": "Mudah Dilakukan dengan やすい",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n4_yasui"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000180"
  },
  "note": "Saya bisa menjelaskan pena yang mudah dipakai menulis dengan kaki-yasui. Saya ingin latihan biasa dengan verba lain."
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
      "n4_yasui"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:id

{"skillCode":"n4_yasui","ALL":"Tambahkan やすい pada pangkal bentuk ます verba: 書きます → 書きやすい; 食べます → 食べやすい. Artinya tindakan mudah dilakukan atau sesuatu mudah terjadi. Hasilnya berperilaku sebagai adjektiva-i: 書きやすかった berarti dahulu mudah dipakai untuk menulis. Akhiran ini berbeda dari 安い, murah.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:id

{"canonical":{"grammar":{"pattern":"Yasui","register":"GENERAL","bunproLevel":"N4","structureLines":["Yasui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Mudah Dilakukan dengan やすい","description":"Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi.","grammar":{"meaning":"Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi."}},"localized_language":"ID"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_yasui",
        "title": "Mudah Dilakukan dengan やすい",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n4_yasui"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000181"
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
      "ease-difficulty-and-emotional-signals"
    ],
    "target_skill_codes": [
      "n4_yasui"
    ],
    "difficulty_band": "STANDARD",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:id

{"skillCode":"n4_yasui","ALL":"Tambahkan やすい pada pangkal bentuk ます verba: 書きます → 書きやすい; 食べます → 食べやすい. Artinya tindakan mudah dilakukan atau sesuatu mudah terjadi. Hasilnya berperilaku sebagai adjektiva-i: 書きやすかった berarti dahulu mudah dipakai untuk menulis. Akhiran ini berbeda dari 安い, murah.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:id

{"canonical":{"grammar":{"pattern":"Yasui","register":"GENERAL","bunproLevel":"N4","structureLines":["Yasui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Mudah Dilakukan dengan やすい","description":"Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi.","grammar":{"meaning":"Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
