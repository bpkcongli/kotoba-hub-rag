# main-072

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Alasan complexity: Rencana belum selesai berubah sudah selesai; urutan lokal benar tetapi status global dan waktu salah.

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
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Belum dengan まだ〜ていません",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000144"
  },
  "question": {
    "skillCode": "n5_not_yet_mada_te_imasen",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya belum mengirim email itu. Sebelum mengirimnya saya akan memperlihatkannya kepada guru, lalu mengirimnya.",
    "referenceAnswer": "まだメールを送っていません。送る前に先生に見せて、それから送ります。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "もうメールをおくりました。おくるまえにせんせいにみせました。",
    "normalizedKanji": "もうメールを送りました。送る前に先生に見せました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Rencana belum selesai berubah sudah selesai; urutan lokal benar tetapi status global dan waktu salah.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Rencana belum selesai berubah sudah selesai; urutan lokal benar tetapi status global dan waktu salah.",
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
      "もうメールを送りました。送る前に先生に見せました。",
      "もうメールをおくりました。おくるまえにせんせいにみせました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id

{"skillCode":"n5_not_yet_mada_te_imasen","ALL":"まだ + kata kerja bentuk て + いません","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id

{"canonical":{"grammar":{"pattern":"Not Yet Mada TE Imasen","register":"GENERAL","bunproLevel":"N5","structureLines":["Not Yet Mada TE Imasen"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Belum dengan まだ〜ていません","description":"Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan.","grammar":{"meaning":"Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
