# main-062

Status peneliti: PENDING. Family: lesson-family:giving-and-receiving-basics.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Alasan complexity: Usia saudara perempuan tidak disebut; adik maupun kakak sah. Arah pemberian tetap sama.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_giving_ageru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_giving_ageru",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000124"
  },
  "question": {
    "skillCode": "n5_giving_ageru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I gave my sister a small bag.",
    "referenceAnswer": "姉に小さいかばんをあげました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "いもうとにちいさいかばんをあげました。",
    "normalizedKanji": "妹に小さいかばんをあげました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Usia saudara perempuan tidak disebut; adik maupun kakak sah. Arah pemberian tetap sama.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Usia saudara perempuan tidak disebut; adik maupun kakak sah. Arah pemberian tetap sama.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 100,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "妹に小さいかばんをあげました。",
      "いもうとにちいさいかばんをあげました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:en

{"skillCode":"n5_giving_ageru","ALL":null,"POLITE":"わたしは友だちに本をあげます。","STANDARD":"わたしは友だちに本をあげる。"}

- Gain usulan 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:en

{"canonical":{"grammar":{"pattern":"Giving Ageru","register":"GENERAL","bunproLevel":"N5","structureLines":["Giving Ageru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Giving Ageru","description":"Describe giving to someone else from the giver's viewpoint with あげる.","grammar":{"meaning":"Describe giving to someone else from the giver's viewpoint with あげる."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
