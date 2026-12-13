# main-088

Status peneliti: PENDING. Family: lesson-family:guessing-probability-and-uncertainty.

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
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_kamoshirenai",
        "title": "Kemungkinan dengan かもしれない",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n4_kamoshirenai"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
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
    "requestId": "91000000-0000-4000-8000-000000000176"
  },
  "note": "Saya bisa memakai kamoshirenai ketika memperkirakan mungkin hujan. Saya ingin prediksi tidak pasti yang lebih menantang."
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
      "n4_kamoshirenai"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id

{"skillCode":"n4_kamoshirenai","ALL":"Kata kerja bentuk biasa / kata sifat い bentuk biasa + かもしれないKata benda / dasar kata sifat な + かもしれない行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれないJangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id

{"canonical":{"grammar":{"pattern":"Kamoshirenai","register":"GENERAL","bunproLevel":"N4","structureLines":["Kamoshirenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kemungkinan dengan かもしれない","description":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na.","grammar":{"meaning":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na."}},"localized_language":"ID"}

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
        "skillCode": "n4_kamoshirenai",
        "title": "Kemungkinan dengan かもしれない",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n4_kamoshirenai"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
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
    "requestId": "91000000-0000-4000-8000-000000000177"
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
      "guessing-probability-and-uncertainty"
    ],
    "target_skill_codes": [
      "n4_kamoshirenai"
    ],
    "difficulty_band": "STRETCH",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id

{"skillCode":"n4_kamoshirenai","ALL":"Kata kerja bentuk biasa / kata sifat い bentuk biasa + かもしれないKata benda / dasar kata sifat な + かもしれない行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれないJangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id

{"canonical":{"grammar":{"pattern":"Kamoshirenai","register":"GENERAL","bunproLevel":"N4","structureLines":["Kamoshirenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kemungkinan dengan かもしれない","description":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na.","grammar":{"meaning":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
