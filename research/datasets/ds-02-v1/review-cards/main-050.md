# main-050

Status peneliti: PENDING. Family: lesson-family:plans-intentions-and-trying.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/en.

Alasan complexity: Niat dan waktu tindakan tersampaikan dengan volisional yang benar.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_you_to_omou",
        "title": "You TO Omou",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_you_to_omou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_you_to_omou",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "plans-intentions-and-trying",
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
    "requestId": "91000000-0000-4000-8000-000000000100"
  },
  "question": {
    "skillCode": "n4_you_to_omou",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I intend to clean my room this Sunday.",
    "referenceAnswer": "今週の日曜日に部屋を掃除しようと思っています。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "こんしゅうのにちようびにへやをそうじしようとおもっています。",
    "normalizedKanji": "今週の日曜日に部屋を掃除しようと思っています。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Niat dan waktu tindakan tersampaikan dengan volisional yang benar.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Niat dan waktu tindakan tersampaikan dengan volisional yang benar.",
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
      "今週の日曜日に部屋を掃除しようと思っています。",
      "こんしゅうのにちようびにへやをそうじしようとおもっています。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:en

{"skillCode":"n4_you_to_omou","ALL":"Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:en

{"canonical":{"grammar":{"pattern":"You TO Omou","register":"GENERAL","bunproLevel":"N4","structureLines":["You TO Omou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"You TO Omou","description":"Practice the you to omou pattern in the context of the lesson objective.","grammar":{"meaning":"Express an intention with a volitional-form verb followed by と思う."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
