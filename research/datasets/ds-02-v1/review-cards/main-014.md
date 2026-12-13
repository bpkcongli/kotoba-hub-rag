# main-014

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar tertukar antara permintaan menutup pintu perpustakaan dan aturan larangan makan.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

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
        "title": "Request TE Kudasai",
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
      "n5_request_te_kudasai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_request_te_kudasai",
        "summary": "The learner confuses a library request to close a door with its rule against eating."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000028"
  },
  "questionCount": 4,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar tertukar antara permintaan menutup pintu perpustakaan dan aturan larangan makan. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n5_request_te_kudasai",
      "n5_prohibition_te_wa_ikenai"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":null,"STANDARD":"Verb te-form + はいけない"}

- Gain usulan 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":"Verb te-form + はいけませんしてはいけません; よんではいけません","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:en

{"skillCode":"n5_request_te_kudasai","ALL":null,"POLITE":"Verb te-form + くださいかく → かいてください; よむ → よんでください","STANDARD":null}

- Gain usulan 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

{"canonical":{"grammar":{"pattern":"Prohibition TE WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Prohibition TE WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Prohibition TE WA Ikenai","description":"Use verb te-form + はいけない to say that an action must not be done.","grammar":{"meaning":"Use verb te-form + はいけない to say that an action must not be done."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:en

{"canonical":{"grammar":{"pattern":"Request TE Kudasai","register":"GENERAL","bunproLevel":"N5","structureLines":["Request TE Kudasai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Request TE Kudasai","description":"Use verb te-form + ください to ask someone to do something.","grammar":{"meaning":"Use verb te-form + ください to ask someone to do something."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
