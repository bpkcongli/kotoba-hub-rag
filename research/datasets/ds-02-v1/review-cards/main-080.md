# main-080

Status peneliti: PENDING. Family: lesson-family:after-before-and-order-of-actions.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Alasan complexity: Baru selesai bergeser baru mulai; urutan membereskan sebelum menelepon balik benar. Perlu menilai tahap dan urutan terpisah.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_ta_tokoro_da",
        "title": "Baru Saja Selesai",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_atode",
        "title": "Sesudah dengan あとで",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ta_tokoro_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_ta_tokoro_da",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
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
    "requestId": "91000000-0000-4000-8000-000000000160"
  },
  "question": {
    "skillCode": "n4_ta_tokoro_da",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya baru selesai mencuci piring ketika telepon masuk. Saya menelepon balik setelah membereskan piring.",
    "referenceAnswer": "ちょうど皿を洗い終わったところで、電話がかかってきました。皿を片付けた後で、折り返し電話しました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ちょうどさらをあらいはじめたところで、でんわがかかってきました。さらをかたづけたあとで、おりかえしでんわしました。",
    "normalizedKanji": "ちょうど皿を洗い始めたところで、電話がかかってきました。皿を片付けた後で、折り返し電話しました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Baru selesai bergeser baru mulai; urutan membereskan sebelum menelepon balik benar. Perlu menilai tahap dan urutan terpisah.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Baru selesai bergeser baru mulai; urutan membereskan sebelum menelepon balik benar. Perlu menilai tahap dan urutan terpisah.",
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
      "ちょうど皿を洗い始めたところで、電話がかかってきました。皿を片付けた後で、折り返し電話しました。",
      "ちょうどさらをあらいはじめたところで、でんわがかかってきました。さらをかたづけたあとで、おりかえしでんわしました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:id

{"skillCode":"n4_ta_tokoro_da","ALL":null,"POLITE":"Kata kerja bentukた + ところです着いたところです","STANDARD":"Kata kerja bentukた + ところだ着いたところだ"}

- Gain usulan 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:id

{"canonical":{"grammar":{"pattern":"TA Tokoro DA","register":"GENERAL","bunproLevel":"N4","structureLines":["TA Tokoro DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Baru Saja Selesai","description":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ.","grammar":{"meaning":"Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
