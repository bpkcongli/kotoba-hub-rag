# main-051

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining+i-adjective-core-usage.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Alasan complexity: Tiga sifat pada dua objek; murah berubah menjadi mahal sedangkan sifat lain dan konjugasi benar.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_adjective_te_joining",
        "title": "Adjective TE Joining",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_i_adjective_predicate",
        "title": "I Adjective Predicate",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_adjective_te_joining"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_adjective_te_joining",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
        "level": 1
      },
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000102"
  },
  "question": {
    "skillCode": "n5_adjective_te_joining",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "This apartment is new and cheap, and the rooms are spacious.",
    "referenceAnswer": "このアパートは新しくて安いです。部屋も広いです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このアパートはあたらしくてたかいです。へやもひろいです。",
    "normalizedKanji": "このアパートは新しくて高いです。部屋も広いです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Tiga sifat pada dua objek; murah berubah menjadi mahal sedangkan sifat lain dan konjugasi benar.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Tiga sifat pada dua objek; murah berubah menjadi mahal sedangkan sifat lain dan konjugasi benar.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 79,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 40,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "このアパートは新しくて高いです。部屋も広いです。",
      "このアパートはあたらしくてたかいです。へやもひろいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:en

{"skillCode":"n5_adjective_te_joining","ALL":"When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:en

{"canonical":{"grammar":{"pattern":"Adjective TE Joining","register":"GENERAL","bunproLevel":"N5","structureLines":["Adjective TE Joining"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Adjective TE Joining","description":"Practice the adjective te joining pattern in the context of the lesson objective.","grammar":{"meaning":"Join a description to the next phrase using an i-adjective in くて."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
