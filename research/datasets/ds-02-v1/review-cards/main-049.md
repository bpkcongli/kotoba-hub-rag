# main-049

Status peneliti: PENDING. Family: lesson-family:plans-intentions-and-trying.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/id.

Alasan complexity: Rencana, tujuan dan waktu sesuai.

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
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_yotei_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_yotei_da",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000098"
  },
  "question": {
    "skillCode": "n4_yotei_da",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya berencana bepergian ke Osaka bulan depan.",
    "referenceAnswer": "来月、大阪へ旅行する予定です。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "らいげつ、おおさかへりょこうするよていです。",
    "normalizedKanji": "来月、大阪へ旅行する予定です。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Rencana, tujuan dan waktu sesuai.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Rencana, tujuan dan waktu sesuai.",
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
      "来月、大阪へ旅行する予定です。",
      "らいげつ、おおさかへりょこうするよていです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:id

{"skillCode":"n4_yotei_da","ALL":"Kata kerja bentuk biasa nonlampau + 予定だ / 予定です; kata benda + の予定だ / の予定です. Rencana pada masa lalu: 予定だった / 予定でした.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:id

{"canonical":{"grammar":{"pattern":"Yotei DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Yotei DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rencana dengan 予定だ","description":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ.","grammar":{"meaning":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
