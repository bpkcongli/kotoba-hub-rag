# main-052

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks+requests-permission-and-prohibition.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Permintaan benar tetapi urutan utama dibalik menjadi sesudah makan; perlu memeriksa relasi waktu dan permintaan.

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
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_request_te_kudasai",
        "title": "Permintaan dengan てください",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_before_mae_ni"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_before_mae_ni",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 1
      },
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "requestId": "91000000-0000-4000-8000-000000000104"
  },
  "question": {
    "skillCode": "n5_before_mae_ni",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Tolong cuci tangan sebelum makan.",
    "referenceAnswer": "ご飯を食べる前に、手を洗ってください。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ごはんをたべてから、てをあらってください。",
    "normalizedKanji": "ご飯を食べてから、手を洗ってください。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Permintaan benar tetapi urutan utama dibalik menjadi sesudah makan; perlu memeriksa relasi waktu dan permintaan.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Permintaan benar tetapi urutan utama dibalik menjadi sesudah makan; perlu memeriksa relasi waktu dan permintaan.",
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
      "ご飯を食べてから、手を洗ってください。",
      "ごはんをたべてから、てをあらってください。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

{"skillCode":"n5_before_mae_ni","ALL":"Kata kerja bentuk kamus + まえに + kegiatan yang lebih duluKata benda + のまえに + kegiatan yang lebih dulu","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sebelum dengan 前に","description":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
