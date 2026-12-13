# main-045

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/id.

Alasan complexity: Lampau adjektiva-i salah tetapi waktu dan makna jelas.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_past",
        "title": "Lampau Kata Sifat i",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_past"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_past",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000090"
  },
  "question": {
    "skillCode": "n5_i_adjective_past",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ujian kemarin sulit.",
    "referenceAnswer": "昨日の試験は難しかったです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "きのうのしけんはむずかしいでした。",
    "normalizedKanji": "昨日の試験は難しいでした。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Lampau adjektiva-i salah tetapi waktu dan makna jelas.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Lampau adjektiva-i salah tetapi waktu dan makna jelas.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 85,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 20,
      "naturalness": 5
    },
    "equivalent_submitted_answers": [
      "昨日の試験は難しいでした。",
      "きのうのしけんはむずかしいでした。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:id

{"skillCode":"n5_i_adjective_past","ALL":"Untuk menjelaskan keadaan pada masa lalu, hapus い terakhir lalu tambahkan かった: 忙しい → 忙しかった, “saat itu sibuk”. Tambahkan です untuk kalimat sopan: 忙しかったです. Kata sifatnya sudah menandai masa lalu, jadi jangan gunakan 忙しいでした.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:id

{"canonical":{"grammar":{"pattern":"I Adjective Past","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Past"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Lampau Kata Sifat i","description":"Bentuk lampau kata sifat i dengan かった.","grammar":{"meaning":"Bentuk lampau kata sifat i dengan かった."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
