# main-043

Status peneliti: PENDING. Family: lesson-family:na-adjective-core-usage.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/id.

Alasan complexity: Perpindahan keterangan waktu tidak mengubah makna.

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
        "skillCode": "n5_na_adjective_predicate",
        "title": "Predikat Kata Sifat na",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000086"
  },
  "question": {
    "skillCode": "n5_na_adjective_predicate",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Jalan ini sepi pada malam hari.",
    "referenceAnswer": "この道は夜、静かです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "よる、このみちはしずかです。",
    "normalizedKanji": "夜、この道は静かです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Perpindahan keterangan waktu tidak mengubah makna.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Perpindahan keterangan waktu tidak mengubah makna.",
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
      "夜、この道は静かです。",
      "よる、このみちはしずかです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id

{"skillCode":"n5_na_adjective_predicate","ALL":"Gunakan bentuk dasar kata sifat dengan です untuk pernyataan sopan: この町は静かです berarti ‘Kota ini tenang.’ Pernyataan biasa dengan だ adalah この町は静かだ. Jangan menambahkan な sebelum だ atau です. Dalam percakapan santai, bentuk dasar dapat berdiri sendiri; sertakan だ jika latihan meminta bentuk dengan だ.話題は ＋ な形容詞の語幹 ＋ だ／です。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id

{"canonical":{"grammar":{"pattern":"NA Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Predikat Kata Sifat na","description":"Deskripsikan topik dengan kata sifat na yang diikuti だ atau です.","grammar":{"meaning":"Deskripsikan topik dengan kata sifat na yang diikuti だ atau です."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
