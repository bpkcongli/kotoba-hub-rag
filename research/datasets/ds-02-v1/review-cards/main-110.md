# main-110

Status peneliti: PENDING. Family: lesson-family:after-before-and-order-of-actions.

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
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_atode",
        "title": "Sesudah dengan あとで",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_ta_tokoro_da",
        "title": "Baru Saja Selesai",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_atode",
      "n4_ta_tokoro_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_atode",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_ta_tokoro_da",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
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
    "requestId": "91000000-0000-4000-8000-000000000220"
  },
  "note": "Saya ingat setelah selesai tetapi lupa kalimatnya memakai atode atau ta tokoro da. Mungkin saya mencampur urutan dengan kejadian yang baru terjadi. Bantu pisahkan keduanya."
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

- Gain usulan 1: kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:id

{"skillCode":"n4_atode","ALL":"Kata kerja bentukた + 後で / Kata benda + の後で","POLITE":"食べた後で、出かけます。","STANDARD":"食べた後で、出かける。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:id

{"skillCode":"n4_ta_tokoro_da","ALL":null,"POLITE":"Kata kerja bentukた + ところです着いたところです","STANDARD":"Kata kerja bentukた + ところだ着いたところだ"}

- Gain usulan 2: kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:id

{"canonical":{"grammar":{"pattern":"Atode","register":"GENERAL","bunproLevel":"N4","structureLines":["Atode"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sesudah dengan あとで","description":"Sesudah tindakan atau kejadian, memakai kata kerja bentukた + あとで atau kata bendaのあとで.","grammar":{"meaning":"Sesudah tindakan atau kejadian, memakai kata kerja bentukた + あとで atau kata bendaのあとで."}},"localized_language":"ID"}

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
        "skillCode": "n4_atode",
        "title": "Sesudah dengan あとで",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_ta_tokoro_da",
        "title": "Baru Saja Selesai",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_atode",
      "n4_ta_tokoro_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_atode",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_ta_tokoro_da",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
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
    "requestId": "91000000-0000-4000-8000-000000000221"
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
      "after-before-and-order-of-actions"
    ],
    "target_skill_codes": [
      "n4_atode",
      "n4_ta_tokoro_da"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:id

{"skillCode":"n4_atode","ALL":"Kata kerja bentukた + 後で / Kata benda + の後で","POLITE":"食べた後で、出かけます。","STANDARD":"食べた後で、出かける。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:id

{"skillCode":"n4_ta_tokoro_da","ALL":null,"POLITE":"Kata kerja bentukた + ところです着いたところです","STANDARD":"Kata kerja bentukた + ところだ着いたところだ"}

- Gain usulan 2: kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:id

{"canonical":{"grammar":{"pattern":"Atode","register":"GENERAL","bunproLevel":"N4","structureLines":["Atode"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sesudah dengan あとで","description":"Sesudah tindakan atau kejadian, memakai kata kerja bentukた + あとで atau kata bendaのあとで.","grammar":{"meaning":"Sesudah tindakan atau kejadian, memakai kata kerja bentukた + あとで atau kata bendaのあとで."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:id

{"canonical":{"grammar":{"pattern":"TA Tokoro DA","register":"GENERAL","bunproLevel":"N4","structureLines":["TA Tokoro DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Baru Saja Selesai","description":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ.","grammar":{"meaning":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
