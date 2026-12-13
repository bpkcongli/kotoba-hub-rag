# main-055

Status peneliti: PENDING. Family: lesson-family:ongoing-state-and-sequencing.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Alasan complexity: Tiga peristiwa dan dua hubungan urutan dipertahankan; bukan sekadar memeriksa adanya てから.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_kara_sequence",
        "title": "TE Kara Sequence",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_kara_sequence"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "requestId": "91000000-0000-4000-8000-000000000110"
  },
  "question": {
    "skillCode": "n5_te_kara_sequence",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "After getting home, I will call my mother, and then I will do my homework.",
    "referenceAnswer": "家に帰ってから、母に電話して、それから宿題をします。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "いえにかえってから、ははにでんわして、それからしゅくだいをします。",
    "normalizedKanji": "家に帰ってから、母に電話して、それから宿題をします。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Tiga peristiwa dan dua hubungan urutan dipertahankan; bukan sekadar memeriksa adanya てから.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Tiga peristiwa dan dua hubungan urutan dipertahankan; bukan sekadar memeriksa adanya てから.",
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
      "家に帰ってから、母に電話して、それから宿題をします。",
      "いえにかえってから、ははにでんわして、それからしゅくだいをします。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:en

{"skillCode":"n5_te_kara_sequence","ALL":null,"POLITE":"Keep te-form + から; make the final verb polite: 読んでから返します.","STANDARD":"First action in the te-form + から + second action. 読む → 読んでから."}

- Gain usulan 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:en

{"canonical":{"grammar":{"pattern":"TE Kara Sequence","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Kara Sequence"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Kara Sequence","description":"Use verb te-form + から to make clear that the second action follows the first.","grammar":{"meaning":"Use verb te-form + から to make clear that the second action follows the first."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
