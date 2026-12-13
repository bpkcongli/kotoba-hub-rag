# main-094

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/en.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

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
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Permission TE MO II",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Prohibition TE WA Ikenai",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "masteredSkillCodes": [
      "n5_permission_te_mo_ii"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000188"
  },
  "note": "I can ask permission to take photos using te mo ii. I cannot reliably state a prohibition. For a museum visit I need to distinguish permission from a ban."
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
      "n5_permission_te_mo_ii"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":null,"STANDARD":"Verb te-form + はいけない"}

- Gain usulan 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en

{"skillCode":"n5_permission_te_mo_ii","ALL":null,"POLITE":"Give permission: verb te-form + もいいですAsk permission: verb te-form + もいいですか","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en

{"skillCode":"n5_permission_te_mo_ii","ALL":"Verb te-form + もいい","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":"Verb te-form + はいけませんしてはいけません; よんではいけません","STANDARD":null}

- Gain usulan 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en

{"canonical":{"grammar":{"pattern":"Permission TE MO II","register":"GENERAL","bunproLevel":"N5","structureLines":["Permission TE MO II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Permission TE MO II","description":"Use verb te-form + もいい to allow an action; add ですか to ask permission politely.","grammar":{"meaning":"Use verb te-form + もいい to allow an action; add ですか to ask permission politely."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

{"canonical":{"grammar":{"pattern":"Prohibition TE WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Prohibition TE WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Prohibition TE WA Ikenai","description":"Use verb te-form + はいけない to say that an action must not be done.","grammar":{"meaning":"Use verb te-form + はいけない to say that an action must not be done."}},"localized_language":"EN"}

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
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Permission TE MO II",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Prohibition TE WA Ikenai",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "masteredSkillCodes": [
      "n5_permission_te_mo_ii"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000189"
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
      "n5_prohibition_te_wa_ikenai"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":null,"STANDARD":"Verb te-form + はいけない"}

- Gain usulan 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en

{"skillCode":"n5_permission_te_mo_ii","ALL":null,"POLITE":"Give permission: verb te-form + もいいですAsk permission: verb te-form + もいいですか","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en

{"skillCode":"n5_permission_te_mo_ii","ALL":"Verb te-form + もいい","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":"Verb te-form + はいけませんしてはいけません; よんではいけません","STANDARD":null}

- Gain usulan 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en

{"canonical":{"grammar":{"pattern":"Permission TE MO II","register":"GENERAL","bunproLevel":"N5","structureLines":["Permission TE MO II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Permission TE MO II","description":"Use verb te-form + もいい to allow an action; add ですか to ask permission politely.","grammar":{"meaning":"Use verb te-form + もいい to allow an action; add ですか to ask permission politely."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

{"canonical":{"grammar":{"pattern":"Prohibition TE WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Prohibition TE WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Prohibition TE WA Ikenai","description":"Use verb te-form + はいけない to say that an action must not be done.","grammar":{"meaning":"Use verb te-form + はいけない to say that an action must not be done."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
