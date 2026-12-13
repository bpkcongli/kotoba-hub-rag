# main-068

Status peneliti: PENDING. Family: lesson-family:if-when-and-possible-cases.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Alasan complexity: Rujukan she/dia terbuka pada dua pelaku; pembacaan Yui tertawa sah. Kondisional hasil dan rujukan diperiksa bersama.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_to_conditional",
        "title": "TO Conditional",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_to_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_to_conditional",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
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
    "requestId": "91000000-0000-4000-8000-000000000136"
  },
  "question": {
    "skillCode": "n4_to_conditional",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "When Haru calls Yui, she laughs.",
    "referenceAnswer": "ハルさんがユイさんに電話すると、ハルさんは笑います。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ハルさんがユイさんにでんわすると、ユイさんはわらいます。",
    "normalizedKanji": "ハルさんがユイさんに電話すると、ユイさんは笑います。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Rujukan she/dia terbuka pada dua pelaku; pembacaan Yui tertawa sah. Kondisional hasil dan rujukan diperiksa bersama.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Rujukan she/dia terbuka pada dua pelaku; pembacaan Yui tertawa sah. Kondisional hasil dan rujukan diperiksa bersama.",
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
      "ハルさんがユイさんに電話すると、ユイさんは笑います。",
      "ハルさんがユイさんにでんわすると、ユイさんはわらいます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:en

{"skillCode":"n4_to_conditional","ALL":"Conditional と often connects a situation to a natural, automatic, or recurring consequence: 春になると、暖かくなります。 Attach it to a plain nonpast verb or い-adjective. After a noun or な-adjective, include だ: 子どもだと・静かだと. This use describes the result that follows in that situation. It does not mean every real-world result is guaranteed. Do not use this result pattern for a request or an invitation such as &quot;please call&quot; or &quot;let&#x27;s go&quot;.","POLITE":"このボタンを押すと、ドアが開きます。 Keep plain 押す before と; the final 開きます makes the sentence polite.","STANDARD":"このボタンを押すと、ドアが開く。 The door opening is the automatic result of pressing this button."}

- Gain usulan 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:en

{"canonical":{"grammar":{"pattern":"TO Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["TO Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TO Conditional","description":"Practice the to conditional pattern in the context of the lesson objective.","grammar":{"meaning":"Link a condition to an expected, automatic or recurring result with と."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
