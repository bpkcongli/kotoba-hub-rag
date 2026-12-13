# main-066

Status peneliti: PENDING. Family: lesson-family:if-when-and-possible-cases.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Alasan complexity: She/dia dapat merujuk Anna atau Emi; perlu memisahkan klausa syarat dari dua pembacaan rujukan pelaku.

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
        "skillCode": "n4_tara_conditional",
        "title": "Tara Conditional",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tara_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tara_conditional",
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
    "requestId": "91000000-0000-4000-8000-000000000132"
  },
  "question": {
    "skillCode": "n4_tara_conditional",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "If Anna meets Emi tomorrow, she will call me.",
    "referenceAnswer": "明日アンナさんがエミさんに会ったら、アンナさんは私に電話します。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "あしたアンナさんがエミさんにあったら、エミさんはわたしにでんわします。",
    "normalizedKanji": "明日アンナさんがエミさんに会ったら、エミさんは私に電話します。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. She/dia dapat merujuk Anna atau Emi; perlu memisahkan klausa syarat dari dua pembacaan rujukan pelaku.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "She/dia dapat merujuk Anna atau Emi; perlu memisahkan klausa syarat dari dua pembacaan rujukan pelaku.",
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
      "明日アンナさんがエミさんに会ったら、エミさんは私に電話します。",
      "あしたアンナさんがエミさんにあったら、エミさんはわたしにでんわします。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:en

{"skillCode":"n4_tara_conditional","ALL":"Build たら from the plain past form plus ら: 食べた → 食べたら. For an い-adjective, use 安かったら; for a noun or な-adjective, use 学生だったら・暇だったら. The result follows once the condition is met. This can describe a future possibility, an invitation, or a request. The past-shaped form does not by itself put the situation in the past: 明日、暇だったら means &quot;if you are free tomorrow&quot;. In a past narrative, it can also introduce something discovered after the first action: 家に帰ったら、手紙がありました。","POLITE":"昼ご飯を食べたら、出かけます。 Put politeness on the final verb. Keep plain 食べたら before it, rather than attaching ら to 食べました。","STANDARD":"昼ご飯を食べたら、出かける。 First the eating finishes; then the speaker goes out. The final 出かける makes this a plain sentence."}

- Gain usulan 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:en

{"canonical":{"grammar":{"pattern":"Tara Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["Tara Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tara Conditional","description":"Practice the tara conditional pattern in the context of the lesson objective.","grammar":{"meaning":"If or when a condition is met, using a plain past form followed by ら; the condition need not refer to past time."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
