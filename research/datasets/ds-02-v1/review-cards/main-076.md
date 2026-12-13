# main-076

Status peneliti: PENDING. Family: lesson-family:gratitude-and-unintended-outcome+guessing-probability-and-uncertainty.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Alasan complexity: Ekspektasi, hasil pasif tidak diinginkan, dan belum sampai kepada penutur harus dibedakan; semua makna sesuai.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_hazu_da",
        "title": "Perkiraan Beralasan dengan はずだ",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_hazu_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_hazu_da",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
        "level": 1
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000152"
  },
  "question": {
    "skillCode": "n4_hazu_da",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Paket seharusnya tiba kemarin, tetapi dikirim ke alamat lama saya dan masih belum sampai kepada saya.",
    "referenceAnswer": "荷物は昨日届いているはずですが、古い住所に送られてしまって、まだ私のところには届いていません。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "にもつはきのうとどいているはずですが、ふるいじゅうしょにおくられてしまって、まだわたしのところにはとどいていません。",
    "normalizedKanji": "荷物は昨日届いているはずですが、古い住所に送られてしまって、まだ私のところには届いていません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Ekspektasi, hasil pasif tidak diinginkan, dan belum sampai kepada penutur harus dibedakan; semua makna sesuai.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Ekspektasi, hasil pasif tidak diinginkan, dan belum sampai kepada penutur harus dibedakan; semua makna sesuai.",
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
      "荷物は昨日届いているはずですが、古い住所に送られてしまって、まだ私のところには届いていません。",
      "にもつはきのうとどいているはずですが、ふるいじゅうしょにおくられてしまって、まだわたしのところにはとどいていません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:id

{"skillCode":"n4_hazu_da","ALL":"Kata kerja bentuk biasa / kata sifat い bentuk biasa + はずだDasar kata sifat な + なはずだ; kata benda + のはずだ来るはずだ・安いはずだ・静かなはずだ・休みのはずだGunakan はずです untuk akhiran sopan.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:id

{"canonical":{"grammar":{"pattern":"Hazu DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Hazu DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Perkiraan Beralasan dengan はずだ","description":"Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban.","grammar":{"meaning":"Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
