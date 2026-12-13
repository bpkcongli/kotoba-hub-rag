# main-063

Status peneliti: PENDING. Family: lesson-family:giving-and-receiving-basics.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Usia saudara laki-laki tidak ditentukan; adik sah meskipun referensi kakak. Pola penerimaan langsung.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_receiving_morau"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_receiving_morau",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000126"
  },
  "question": {
    "skillCode": "n5_receiving_morau",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya menerima surat dari saudara laki-laki saya.",
    "referenceAnswer": "兄から手紙をもらいました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "おとうとからてがみをもらいました。",
    "normalizedKanji": "弟から手紙をもらいました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Usia saudara laki-laki tidak ditentukan; adik sah meskipun referensi kakak. Pola penerimaan langsung.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Usia saudara laki-laki tidak ditentukan; adik sah meskipun referensi kakak. Pola penerimaan langsung.",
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
      "弟から手紙をもらいました。",
      "おとうとからてがみをもらいました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:id

{"skillCode":"n5_receiving_morau","ALL":null,"POLITE":"わたしは友だちに／から本をもらいます。","STANDARD":"わたしは友だちに／から本をもらう。"}

- Gain usulan 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:id

{"canonical":{"grammar":{"pattern":"Receiving Morau","register":"GENERAL","bunproLevel":"N5","structureLines":["Receiving Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Receiving Morau","description":"Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi.","grammar":{"meaning":"Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
