# main-106

Status peneliti: PENDING. Family: lesson-family:becoming-seeming-and-looking.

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
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_sou",
        "title": "Kesan dengan そう",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_sou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_sou",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000212"
  },
  "note": "Saya pernah melihat sou untuk makanan tampak enak dan untuk melaporkan perkataan orang. Saya belum tahu cara membentuk keduanya. Jangan anggap saya menguasainya."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:id

{"skillCode":"n4_sou","ALL":"そう untuk kesan menggambarkan sesuatu yang tampak atau tanda bahwa peristiwa mungkin terjadi. Hubungkan dengan pangkal verba: 降ります → 降りそうです. Untuk adjektiva-i, hilangkan い terakhir: おいしい → おいしそうです. Untuk adjektiva-na, gunakan bentuk dasar tanpa な atau だ: 元気そうです. いい／よい menjadi よさそうです. Pola kesan ini tidak langsung mengikuti nomina.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:id

{"canonical":{"grammar":{"pattern":"Sou","register":"GENERAL","bunproLevel":"N4","structureLines":["Sou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kesan dengan そう","description":"Sifat yang tampak atau kejadian yang diperkirakan dari tanda saat ini; そう mengikuti pangkal verba/adjektiva.","grammar":{"meaning":"Sifat yang tampak atau kejadian yang diperkirakan dari tanda saat ini; そう mengikuti pangkal verba/adjektiva."}},"localized_language":"ID"}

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
        "skillCode": "n4_sou",
        "title": "Kesan dengan そう",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_sou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_sou",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000213"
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
      "becoming-seeming-and-looking"
    ],
    "target_skill_codes": [
      "n4_sou"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:id

{"skillCode":"n4_sou","ALL":"そう untuk kesan menggambarkan sesuatu yang tampak atau tanda bahwa peristiwa mungkin terjadi. Hubungkan dengan pangkal verba: 降ります → 降りそうです. Untuk adjektiva-i, hilangkan い terakhir: おいしい → おいしそうです. Untuk adjektiva-na, gunakan bentuk dasar tanpa な atau だ: 元気そうです. いい／よい menjadi よさそうです. Pola kesan ini tidak langsung mengikuti nomina.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:id

{"canonical":{"grammar":{"pattern":"Sou","register":"GENERAL","bunproLevel":"N4","structureLines":["Sou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kesan dengan そう","description":"Sifat yang tampak atau kejadian yang diperkirakan dari tanda saat ini; そう mengikuti pangkal verba/adjektiva.","grammar":{"meaning":"Sifat yang tampak atau kejadian yang diperkirakan dari tanda saat ini; そう mengikuti pangkal verba/adjektiva."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
