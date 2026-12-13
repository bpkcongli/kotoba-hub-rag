# main-064

Status peneliti: PENDING. Family: lesson-family:reasons-and-soft-explanations.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Alasan complexity: Cakupan negasi dan sebab dapat berbeda tanpa konteks; pembacaan lazim hujan menyebabkan tidak keluar diterima.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_reason_kara",
        "title": "Reason Kara",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_kara"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_kara",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000128"
  },
  "question": {
    "skillCode": "n5_reason_kara",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I did not go out because of the rain.",
    "referenceAnswer": "雨が降っていたから、出かけませんでした。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "あめがふっていたから、でかけませんでした。",
    "normalizedKanji": "雨が降っていたから、出かけませんでした。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Cakupan negasi dan sebab dapat berbeda tanpa konteks; pembacaan lazim hujan menyebabkan tidak keluar diterima.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Cakupan negasi dan sebab dapat berbeda tanpa konteks; pembacaan lazim hujan menyebabkan tidak keluar diterima.",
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
      "雨が降っていたから、出かけませんでした。",
      "あめがふっていたから、でかけませんでした。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:en

{"skillCode":"n5_reason_kara","ALL":"Plain verb / i-adjective + から; noun / na-adjective + だから in the plain present affirmative. Polite reasons can end in ですから or ますから.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:en

{"canonical":{"grammar":{"pattern":"Reason Kara","register":"GENERAL","bunproLevel":"N5","structureLines":["Reason Kara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Reason Kara","description":"Give a reason before the result with kara.","grammar":{"meaning":"Give a reason before the result with kara."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
