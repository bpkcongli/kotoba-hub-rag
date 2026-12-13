# main-042

Status peneliti: PENDING. Family: lesson-family:i-adjective-core-usage.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Alasan complexity: Ringan menggantikan berat; tindakan dan tujuan tetap benar, tata bahasa tetap valid.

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
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "I Adjective Noun Modifier",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000084"
  },
  "question": {
    "skillCode": "n5_i_adjective_noun_modifier",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I take a heavy bag to school.",
    "referenceAnswer": "学校へ重いかばんを持って行きます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "がっこうへかるいかばんをもっていきます。",
    "normalizedKanji": "学校へ軽いかばんを持って行きます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Ringan menggantikan berat; tindakan dan tujuan tetap benar, tata bahasa tetap valid.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Ringan menggantikan berat; tindakan dan tujuan tetap benar, tata bahasa tetap valid.",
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
      "学校へ軽いかばんを持って行きます。",
      "がっこうへかるいかばんをもっていきます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:en

{"skillCode":"n5_i_adjective_noun_modifier","ALL":"Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’い形容詞 ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:en

{"canonical":{"grammar":{"pattern":"I Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Noun Modifier","description":"Practice the i adjective noun modifier pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a noun by placing an i-adjective directly before it."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
