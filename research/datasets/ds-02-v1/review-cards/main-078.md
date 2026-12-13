# main-078

Status peneliti: PENDING. Family: lesson-family:only-except-and-not-much.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Alasan complexity: Tiga cakupan pembatasan uang, jumlah sayur, dan daftar barang sesuai; negasi tidak boleh digeneralisasi ke semua klausa.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-comparison-quantity-and-limits",
    "catalog": [
      {
        "skillCode": "n4_shika_nai",
        "title": "Hanya dengan しか dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_amari_nai",
        "title": "Tidak Terlalu dengan あまり dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_shika_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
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
    "requestId": "91000000-0000-4000-8000-000000000156"
  },
  "question": {
    "skillCode": "n4_shika_nai",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Uang saya tinggal seribu yen, jadi saya tidak bisa membeli banyak sayuran. Saya hanya bisa membeli satu botol air dan roti.",
    "referenceAnswer": "千円しか残っていないので、野菜はあまり買えません。水を一本とパンだけ買えます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "せんえんしかのこっていないので、やさいはあまりかえません。みずをいっぽんとパンだけかえます。",
    "normalizedKanji": "千円しか残っていないので、野菜はあまり買えません。水を一本とパンだけ買えます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Tiga cakupan pembatasan uang, jumlah sayur, dan daftar barang sesuai; negasi tidak boleh digeneralisasi ke semua klausa.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Tiga cakupan pembatasan uang, jumlah sayur, dan daftar barang sesuai; negasi tidak boleh digeneralisasi ke semua klausa.",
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
      "千円しか残っていないので、野菜はあまり買えません。水を一本とパンだけ買えます。",
      "せんえんしかのこっていないので、やさいはあまりかえません。みずをいっぽんとパンだけかえます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:id

{"skillCode":"n4_shika_nai","ALL":"Letakkan しか setelah benda atau jumlah yang dibatasi, lalu gunakan predikat negatif: 百円しかありません berarti hanya ada seratus yen. Akhiran negatif wajib digunakan, walaupun maknanya diterjemahkan dengan hanya. Bentuk negatif biasa maupun bentuk negatif sopan seperti ません dapat digunakan.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:id

{"canonical":{"grammar":{"pattern":"Shika Nai","register":"GENERAL","bunproLevel":"N4","structureLines":["Shika Nai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hanya dengan しか dan Bentuk Negatif","description":"Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif.","grammar":{"meaning":"Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
