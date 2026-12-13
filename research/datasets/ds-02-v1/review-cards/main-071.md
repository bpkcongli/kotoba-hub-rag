# main-071

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Makan siang berubah sudah selesai dan urutan belajar hilang; dua status penyelesaian serta ketergantungan waktu harus dinilai.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_already_mou",
        "title": "Already Mou",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Not Yet Mada TE Imasen",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_already_mou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_already_mou",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "requestId": "91000000-0000-4000-8000-000000000142"
  },
  "question": {
    "skillCode": "n5_already_mou",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I have already eaten breakfast, but I have not had lunch yet. I will eat lunch after studying.",
    "referenceAnswer": "もう朝ご飯を食べましたが、まだ昼ご飯を食べていません。勉強してから昼ご飯を食べます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "もうあさごはんをたべましたが、ひるごはんももうたべました。これからべんきょうします。",
    "normalizedKanji": "もう朝ご飯を食べましたが、昼ご飯ももう食べました。これから勉強します。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Makan siang berubah sudah selesai dan urutan belajar hilang; dua status penyelesaian serta ketergantungan waktu harus dinilai.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Makan siang berubah sudah selesai dan urutan belajar hilang; dua status penyelesaian serta ketergantungan waktu harus dinilai.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 49,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 20,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "もう朝ご飯を食べましたが、昼ご飯ももう食べました。これから勉強します。",
      "もうあさごはんをたべましたが、ひるごはんももうたべました。これからべんきょうします。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en

{"skillCode":"n5_already_mou","ALL":"もう + past phrase: already …もう + negative phrase: no longer / not … anymore","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en

{"canonical":{"grammar":{"pattern":"Already Mou","register":"GENERAL","bunproLevel":"N5","structureLines":["Already Mou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Already Mou","description":"Use もう with an affirmative past verb to say an action has already happened.","grammar":{"meaning":"Use もう with an affirmative past verb to say an action has already happened."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
