# main-097

Status peneliti: PENDING. Family: lesson-family:plans-intentions-and-trying.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/id.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_you_to_omou",
        "title": "Niat dengan Bentuk Volisional dan と思う",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_you_to_omou"
    ],
    "masteredSkillCodes": [
      "n4_yotei_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_you_to_omou",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "plans-intentions-and-trying",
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
    "requestId": "91000000-0000-4000-8000-000000000194"
  },
  "note": "Saya bisa menjelaskan perjalanan terjadwal dengan yotei da. Untuk niat pribadi yang belum terjadwal saya belum bisa membentuk volisional sebelum to omou. Utamakan niat pribadi."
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
      "n4_yotei_da"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:id

{"skillCode":"n4_you_to_omou","ALL":"Bentuk volisional + と思う / と思っています. Ichidan: ganti る dengan よう, seperti 食べる → 食べよう. Godan: ubah bunyi u terakhir ke baris o lalu tambahkan う, seperti 行く → 行こう, 話す → 話そう. Tidak beraturan: する → しよう; 来る → 来よう（こよう）.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:id

{"skillCode":"n4_yotei_da","ALL":"Kata kerja bentuk biasa nonlampau + 予定だ / 予定です; kata benda + の予定だ / の予定です. Rencana pada masa lalu: 予定だった / 予定でした.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:id

{"canonical":{"grammar":{"pattern":"Yotei DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Yotei DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rencana dengan 予定だ","description":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ.","grammar":{"meaning":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:id

{"canonical":{"grammar":{"pattern":"You TO Omou","register":"GENERAL","bunproLevel":"N4","structureLines":["You TO Omou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Niat dengan Bentuk Volisional dan と思う","description":"Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う.","grammar":{"meaning":"Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う."}},"localized_language":"ID"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_you_to_omou",
        "title": "Niat dengan Bentuk Volisional dan と思う",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_you_to_omou"
    ],
    "masteredSkillCodes": [
      "n4_yotei_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_you_to_omou",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "plans-intentions-and-trying",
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
    "requestId": "91000000-0000-4000-8000-000000000195"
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
      "plans-intentions-and-trying"
    ],
    "target_skill_codes": [
      "n4_you_to_omou"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:id

{"skillCode":"n4_you_to_omou","ALL":"Bentuk volisional + と思う / と思っています. Ichidan: ganti る dengan よう, seperti 食べる → 食べよう. Godan: ubah bunyi u terakhir ke baris o lalu tambahkan う, seperti 行く → 行こう, 話す → 話そう. Tidak beraturan: する → しよう; 来る → 来よう（こよう）.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:id

{"skillCode":"n4_yotei_da","ALL":"Kata kerja bentuk biasa nonlampau + 予定だ / 予定です; kata benda + の予定だ / の予定です. Rencana pada masa lalu: 予定だった / 予定でした.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:id

{"canonical":{"grammar":{"pattern":"Yotei DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Yotei DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rencana dengan 予定だ","description":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ.","grammar":{"meaning":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:id

{"canonical":{"grammar":{"pattern":"You TO Omou","register":"GENERAL","bunproLevel":"N4","structureLines":["You TO Omou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Niat dengan Bentuk Volisional dan と思う","description":"Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う.","grammar":{"meaning":"Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
