# main-044

Status peneliti: PENDING. Family: lesson-family:na-adjective-core-usage.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Alasan complexity: Makna jelas tetapi modifier memerlukan な, bukan の; pengurangan grammar dan naturalness perlu konfirmasi peneliti.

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
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "NA Adjective Noun Modifier",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000088"
  },
  "question": {
    "skillCode": "n5_na_adjective_noun_modifier",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "This is a useful dictionary.",
    "referenceAnswer": "これは便利な辞書です。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "これはべんりのじしょです。",
    "normalizedKanji": "これは便利の辞書です。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Makna jelas tetapi modifier memerlukan な, bukan の; pengurangan grammar dan naturalness perlu konfirmasi peneliti.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Makna jelas tetapi modifier memerlukan な, bukan の; pengurangan grammar dan naturalness perlu konfirmasi peneliti.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 85,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 20,
      "naturalness": 5
    },
    "equivalent_submitted_answers": [
      "これは便利の辞書です。",
      "これはべんりのじしょです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en

{"skillCode":"n5_na_adjective_noun_modifier","ALL":"Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です.な形容詞の語幹 ＋ な ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en

{"canonical":{"grammar":{"pattern":"NA Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"NA Adjective Noun Modifier","description":"Practice the na adjective noun modifier pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a noun with a na-adjective followed by な."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
