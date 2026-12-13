# main-057

Status peneliti: PENDING. Family: lesson-family:preparation-result-state-and-movement.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Alasan complexity: Dua keadaan hasil benar tetapi klausa sebab hilang; kelengkapan dan grammar diperiksa terpisah.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_tearu",
        "title": "Tearu",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tearu"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tearu",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000114"
  },
  "question": {
    "skillCode": "n4_tearu",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Because guests are coming, the windows have been opened and name cards have been placed on the seats.",
    "referenceAnswer": "お客さんが来るので、窓が開けてあって、席に名札が置いてあります。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "まどがあけてあって、せきになふだがおいてあります。",
    "normalizedKanji": "窓が開けてあって、席に名札が置いてあります。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Dua keadaan hasil benar tetapi klausa sebab hilang; kelengkapan dan grammar diperiksa terpisah.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Dua keadaan hasil benar tetapi klausa sebab hilang; kelengkapan dan grammar diperiksa terpisah.",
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
      "窓が開けてあって、席に名札が置いてあります。",
      "まどがあけてあって、せきになふだがおいてあります。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en

{"skillCode":"n4_tearu","ALL":null,"POLITE":"Transitive verbて + あります地図が貼ってあります","STANDARD":"Transitive verbて + ある地図が貼ってある"}

- Gain usulan 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en

{"canonical":{"grammar":{"pattern":"Tearu","register":"GENERAL","bunproLevel":"N4","structureLines":["Tearu"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tearu","description":"Practice the tearu pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a state resulting from an intentional action using a transitive verb in the te-form + ある."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
