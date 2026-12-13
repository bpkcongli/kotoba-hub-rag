# main-111

Status peneliti: PENDING. Family: lesson-family:existence-of-things-and-people.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/id.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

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
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [
      "n5_existence_aru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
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
    "requestId": "91000000-0000-4000-8000-000000000222"
  },
  "note": "Saya sedang menjelaskan rumah bersama kepada pengunjung. Saya bisa memakai aru untuk meja, payung, dan buku. Beralih ke orang dan kucing masih sulit: saya mempertahankan aru dari kalimat sebelumnya. Benda yang berbeda bukan kemampuan tata bahasa terpisah. Utamakan iru untuk makhluk hidup dan pergantian subjek. Perabot cukup menjadi pembanding, bukan pengulangan penuh bagian yang sudah bisa. Saya ingin ketepatan dasar sebelum memperluas deskripsi ke seluruh kamar. Jumlah benda tidak menjadi klaim penguasaan skill kosakata tambahan."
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
      "n5_existence_aru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:id

{"skillCode":"n5_existence_iru","ALL":null,"POLITE":"ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。","STANDARD":"ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:id

{"skillCode":"n5_existence_aru","ALL":null,"POLITE":"ものがあります。／ばしょにものがあります。","STANDARD":"ものがある。／ばしょにものがある。"}

- Gain usulan 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:id

{"canonical":{"grammar":{"pattern":"Existence Iru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Iru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Iru","description":"Gunakan いる untuk keberadaan orang dan hewan.","grammar":{"meaning":"Gunakan いる untuk keberadaan orang dan hewan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:id

{"canonical":{"grammar":{"pattern":"Existence Aru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Aru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Aru","description":"Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang.","grammar":{"meaning":"Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang."}},"localized_language":"ID"}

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
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [
      "n5_existence_aru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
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
    "requestId": "91000000-0000-4000-8000-000000000223"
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
      "existence-of-things-and-people"
    ],
    "target_skill_codes": [
      "n5_existence_iru"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:id

{"skillCode":"n5_existence_iru","ALL":null,"POLITE":"ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。","STANDARD":"ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:id

{"skillCode":"n5_existence_aru","ALL":null,"POLITE":"ものがあります。／ばしょにものがあります。","STANDARD":"ものがある。／ばしょにものがある。"}

- Gain usulan 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:id

{"canonical":{"grammar":{"pattern":"Existence Iru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Iru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Iru","description":"Gunakan いる untuk keberadaan orang dan hewan.","grammar":{"meaning":"Gunakan いる untuk keberadaan orang dan hewan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:id

{"canonical":{"grammar":{"pattern":"Existence Aru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Aru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Aru","description":"Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang.","grammar":{"meaning":"Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
