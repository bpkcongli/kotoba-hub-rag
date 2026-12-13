# main-048

Status peneliti: PENDING. Family: lesson-family:plans-intentions-and-trying.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/en.

Alasan complexity: Unsur mencoba hilang; kegiatan memakai dan tata bahasa benar.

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
        "skillCode": "n4_te_miru",
        "title": "TE Miru",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_miru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_te_miru",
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
    "requestId": "91000000-0000-4000-8000-000000000096"
  },
  "question": {
    "skillCode": "n4_te_miru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I will try on this coat.",
    "referenceAnswer": "このコートを着てみます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このコートをきます。",
    "normalizedKanji": "このコートを着ます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Unsur mencoba hilang; kegiatan memakai dan tata bahasa benar.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Unsur mencoba hilang; kegiatan memakai dan tata bahasa benar.",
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
      "このコートを着ます。",
      "このコートをきます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:en

{"skillCode":"n4_te_miru","ALL":"Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:en

{"canonical":{"grammar":{"pattern":"TE Miru","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Miru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Miru","description":"Practice the te miru pattern in the context of the lesson objective.","grammar":{"meaning":"Try an action to see what it is like or what happens, using the te-form followed by みる."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
