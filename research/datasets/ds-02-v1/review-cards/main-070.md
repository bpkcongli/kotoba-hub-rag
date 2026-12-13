# main-070

Status peneliti: PENDING. Family: lesson-family:becoming-seeming-and-looking.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Alasan complexity: Register tidak ditentukan sumber; variasi kasual うまそうだ dapat diterima. Jangan memaksakan gaya sopan referensi; peneliti mengonfirmasi applicability register.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_sou",
        "title": "Sou",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_sou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_sou",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000140"
  },
  "question": {
    "skillCode": "n4_sou",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "That soup looks tasty.",
    "referenceAnswer": "そのスープはおいしそうです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "そのスープはうまそうだ。",
    "normalizedKanji": "そのスープはうまそうだ。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Register tidak ditentukan sumber; variasi kasual うまそうだ dapat diterima. Jangan memaksakan gaya sopan referensi; peneliti mengonfirmasi applicability register.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Register tidak ditentukan sumber; variasi kasual うまそうだ dapat diterima. Jangan memaksakan gaya sopan referensi; peneliti mengonfirmasi applicability register.",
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
      "そのスープはうまそうだ。",
      "そのスープはうまそうだ。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:en

{"skillCode":"n4_sou","ALL":"Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:en

{"canonical":{"grammar":{"pattern":"Sou","register":"GENERAL","bunproLevel":"N4","structureLines":["Sou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sou","description":"Practice the sou pattern in the context of the lesson objective.","grammar":{"meaning":"An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
