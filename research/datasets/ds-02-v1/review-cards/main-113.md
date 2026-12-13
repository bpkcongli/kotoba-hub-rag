# main-113

Status peneliti: PENDING. Family: lesson-family:obligation-and-better-not+requests-permission-and-prohibition.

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
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Larangan dengan てはいけない",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Saran dengan ないほうがいい",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 3
      },
      {
        "lessonSlug": "obligation-and-better-not",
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
    "requestId": "91000000-0000-4000-8000-000000000226"
  },
  "note": "Saya membantu menulis panduan pengunjung. Saya bisa menyatakan larangan nyata dengan te wa ikenai, misalnya tidak memasuki ruangan tertutup. Kepada teman yang begadang sebelum perjalanan saya memakai larangan keras yang sama padahal maksudnya saran. Mulai dari nai hou ga ii dan perjelas perbedaan kekuatannya. Sebagian aturan memang larangan, jadi jangan lunakkan semuanya. Saya perlu latihan dasar memilih maksud saran sambil mempertahankan larangan yang sudah bisa saya ungkapkan. Menulis panduan tidak membuktikan penguasaan semua kalimat di dalamnya."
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
      "n5_prohibition_te_wa_ikenai"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:id

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":null,"STANDARD":"Bentuk te kata kerja + はいけない"}

- Gain usulan 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:id

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":"Bentuk te kata kerja + はいけませんしてはいけません; よんではいけません","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:id

{"skillCode":"n5_advice_nai_hou_ga_ii","ALL":null,"POLITE":"Kata kerja bentuk ない + ほうがいいです.","STANDARD":"Kata kerja bentuk ない + ほうがいい. 泳がない → 泳がないほうがいい."}

- Gain usulan 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:id

{"canonical":{"grammar":{"pattern":"Advice Nai Hou GA II","register":"GENERAL","bunproLevel":"N5","structureLines":["Advice Nai Hou GA II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Saran dengan ないほうがいい","description":"Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan.","grammar":{"meaning":"Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:id

{"canonical":{"grammar":{"pattern":"Prohibition TE WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Prohibition TE WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Larangan dengan てはいけない","description":"Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan.","grammar":{"meaning":"Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan."}},"localized_language":"ID"}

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
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Larangan dengan てはいけない",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Saran dengan ないほうがいい",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 3
      },
      {
        "lessonSlug": "obligation-and-better-not",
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
    "requestId": "91000000-0000-4000-8000-000000000227"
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
      "obligation-and-better-not"
    ],
    "target_skill_codes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:id

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":null,"STANDARD":"Bentuk te kata kerja + はいけない"}

- Gain usulan 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:id

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":"Bentuk te kata kerja + はいけませんしてはいけません; よんではいけません","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:id

{"skillCode":"n5_advice_nai_hou_ga_ii","ALL":null,"POLITE":"Kata kerja bentuk ない + ほうがいいです.","STANDARD":"Kata kerja bentuk ない + ほうがいい. 泳がない → 泳がないほうがいい."}

- Gain usulan 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:id

{"canonical":{"grammar":{"pattern":"Advice Nai Hou GA II","register":"GENERAL","bunproLevel":"N5","structureLines":["Advice Nai Hou GA II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Saran dengan ないほうがいい","description":"Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan.","grammar":{"meaning":"Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:id

{"canonical":{"grammar":{"pattern":"Prohibition TE WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Prohibition TE WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Larangan dengan てはいけない","description":"Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan.","grammar":{"meaning":"Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
