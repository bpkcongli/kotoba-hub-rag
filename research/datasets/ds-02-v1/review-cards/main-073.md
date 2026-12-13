# main-073

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Lokasi izin dan larangan tertukar, instruksi kamera benar; perlu memeriksa polaritas dua lokasi serta urutan masuk.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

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
        "title": "Prohibition TE WA Ikenai",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Permission TE MO II",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000146"
  },
  "question": {
    "skillCode": "n5_prohibition_te_wa_ikenai",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "You may take photos in the garden, but not inside the building. Put your camera in your bag before entering.",
    "referenceAnswer": "庭では写真を撮ってもいいですが、建物の中では撮ってはいけません。入る前にカメラをかばんに入れてください。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "にわではしゃしんをとってはいけませんが、たてもののなかではとってもいいです。はいるまえにカメラをかばんにいれてください。",
    "normalizedKanji": "庭では写真を撮ってはいけませんが、建物の中では撮ってもいいです。入る前にカメラをかばんに入れてください。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Lokasi izin dan larangan tertukar, instruksi kamera benar; perlu memeriksa polaritas dua lokasi serta urutan masuk.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Lokasi izin dan larangan tertukar, instruksi kamera benar; perlu memeriksa polaritas dua lokasi serta urutan masuk.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 49,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 20,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "庭では写真を撮ってはいけませんが、建物の中では撮ってもいいです。入る前にカメラをかばんに入れてください。",
      "にわではしゃしんをとってはいけませんが、たてもののなかではとってもいいです。はいるまえにカメラをかばんにいれてください。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":null,"STANDARD":"Verb te-form + はいけない"}

- Gain usulan 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

{"skillCode":"n5_prohibition_te_wa_ikenai","ALL":null,"POLITE":"Verb te-form + はいけませんしてはいけません; よんではいけません","STANDARD":null}

- Gain usulan 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

{"canonical":{"grammar":{"pattern":"Prohibition TE WA Ikenai","register":"GENERAL","bunproLevel":"N5","structureLines":["Prohibition TE WA Ikenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Prohibition TE WA Ikenai","description":"Use verb te-form + はいけない to say that an action must not be done.","grammar":{"meaning":"Use verb te-form + はいけない to say that an action must not be done."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
