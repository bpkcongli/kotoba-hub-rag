# main-046

Status peneliti: PENDING. Family: lesson-family:ability-and-potential.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/en.

Alasan complexity: Parafrasa kemampuan dengan ことができる diterima; bentuk referensi tidak eksklusif.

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
        "skillCode": "n4_potential_form",
        "title": "Potential Form",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_potential_form"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_potential_form",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000092"
  },
  "question": {
    "skillCode": "n4_potential_form",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I can read these kanji.",
    "referenceAnswer": "この漢字が読めます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このかんじをよむことができます。",
    "normalizedKanji": "この漢字を読むことができます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Parafrasa kemampuan dengan ことができる diterima; bentuk referensi tidak eksklusif.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Parafrasa kemampuan dengan ことができる diterima; bentuk referensi tidak eksklusif.",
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
      "この漢字を読むことができます。",
      "このかんじをよむことができます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:d8aafeab-d472-5a2d-b03b-1ee50e54fb0d:en

{"skillCode":"n4_potential_form","ALL":"Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:e755a88e-6c78-5c96-9337-486e6da43760:en

{"canonical":{"grammar":{"pattern":"Potential Form","register":"GENERAL","bunproLevel":"N4","structureLines":["Potential Form"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Potential Form","description":"Practice the potential form pattern in the context of the lesson objective.","grammar":{"meaning":"Say that someone can do an action by changing the verb to its potential form."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
