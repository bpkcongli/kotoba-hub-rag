# main-112

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks+ongoing-state-and-sequencing.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Before Mae NI",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_te_kara_sequence",
        "title": "TE Kara Sequence",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_kara_sequence"
    ],
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
      },
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "requestId": "91000000-0000-4000-8000-000000000224"
  },
  "note": "I need to explain a morning routine to a new colleague. I can use the dictionary form before mae ni. In practice I repeat checking the weather because I cannot say after checking it clearly. I know the intended order but cannot reliably form te kara. Teach that link first and keep the before-after contrast. I do not need a long review of mae ni, permission expressions or vocabulary for shoes and breakfast. My account contains many activities, but it is one problem about sequencing rather than a new ability for every activity."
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
      "n5_before_mae_ni"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en

{"skillCode":"n5_before_mae_ni","ALL":"Dictionary-form verb + まえに + earlier actionNoun + のまえに + earlier action","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:en

{"skillCode":"n5_te_kara_sequence","ALL":null,"POLITE":"Keep te-form + から; make the final verb polite: 読んでから返します.","STANDARD":"First action in the te-form + から + second action. 読む → 読んでから."}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Before Mae NI","description":"Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.","grammar":{"meaning":"Use a dictionary-form verb or a noun followed by の before 前に to say before an activity."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:en

{"canonical":{"grammar":{"pattern":"TE Kara Sequence","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Kara Sequence"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Kara Sequence","description":"Use verb te-form + から to make clear that the second action follows the first.","grammar":{"meaning":"Use verb te-form + から to make clear that the second action follows the first."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Before Mae NI",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_te_kara_sequence",
        "title": "TE Kara Sequence",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_kara_sequence"
    ],
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
      },
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "requestId": "91000000-0000-4000-8000-000000000225"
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
      "ongoing-state-and-sequencing"
    ],
    "target_skill_codes": [
      "n5_te_kara_sequence"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en

{"skillCode":"n5_before_mae_ni","ALL":"Dictionary-form verb + まえに + earlier actionNoun + のまえに + earlier action","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:en

{"skillCode":"n5_te_kara_sequence","ALL":null,"POLITE":"Keep te-form + から; make the final verb polite: 読んでから返します.","STANDARD":"First action in the te-form + から + second action. 読む → 読んでから."}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Before Mae NI","description":"Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.","grammar":{"meaning":"Use a dictionary-form verb or a noun followed by の before 前に to say before an activity."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:en

{"canonical":{"grammar":{"pattern":"TE Kara Sequence","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Kara Sequence"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Kara Sequence","description":"Use verb te-form + から to make clear that the second action follows the first.","grammar":{"meaning":"Use verb te-form + から to make clear that the second action follows the first."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
