# main-065

Status peneliti: PENDING. Family: lesson-family:becoming-and-evaluating.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Jenis teh tidak ditentukan; teh hitam merupakan pilihan sah. Tidak menganggap お茶 satu-satunya jawaban.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_choice_ni_suru",
        "title": "Pilihan dengan ni suru",
        "lessonSlug": "becoming-and-evaluating",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_choice_ni_suru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_choice_ni_suru",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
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
    "requestId": "91000000-0000-4000-8000-000000000130"
  },
  "question": {
    "skillCode": "n5_choice_ni_suru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Untuk minuman saya, saya akan memilih teh.",
    "referenceAnswer": "飲み物はお茶にします。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "のみものはこうちゃにします。",
    "normalizedKanji": "飲み物は紅茶にします。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Jenis teh tidak ditentukan; teh hitam merupakan pilihan sah. Tidak menganggap お茶 satu-satunya jawaban.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Jenis teh tidak ditentukan; teh hitam merupakan pilihan sah. Tidak menganggap お茶 satu-satunya jawaban.",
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
      "飲み物は紅茶にします。",
      "のみものはこうちゃにします。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:id

{"skillCode":"n5_choice_ni_suru","ALL":"Kata benda yang dipilih + に + する.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:id

{"canonical":{"grammar":{"pattern":"Choice NI Suru","register":"GENERAL","bunproLevel":"N5","structureLines":["Choice NI Suru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Pilihan dengan ni suru","description":"Gunakan kata benda ditambah ni suru untuk menentukan pilihan.","grammar":{"meaning":"Gunakan kata benda ditambah ni suru untuk menentukan pilihan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
