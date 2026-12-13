# main-041

Status peneliti: PENDING. Family: lesson-family:i-adjective-core-usage.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/id.

Alasan complexity: Predikat adjektiva-i, makna dan kesopanan sesuai.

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
        "skillCode": "n5_i_adjective_predicate",
        "title": "Predikat Kata Sifat i",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_predicate",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000082"
  },
  "question": {
    "skillCode": "n5_i_adjective_predicate",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ruangan ini dingin.",
    "referenceAnswer": "この部屋は寒いです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このへやはさむいです。",
    "normalizedKanji": "この部屋は寒いです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Predikat adjektiva-i, makna dan kesopanan sesuai.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Predikat adjektiva-i, makna dan kesopanan sesuai.",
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
      "この部屋は寒いです。",
      "このへやはさむいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:id

{"skillCode":"n5_i_adjective_predicate","ALL":"Kata sifat い dapat mengakhiri kalimat: このかばんは大きい berarti ‘Tas ini besar.’ Tambahkan です agar sopan: このかばんは大きいです. Pertahankan い di akhir kata. Jangan menambahkan だ setelah kata sifat い.話題は ＋ い形容詞（＋です）。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:id

{"canonical":{"grammar":{"pattern":"I Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Predikat Kata Sifat i","description":"Deskripsikan topik dengan kata sifat i di akhir kalimat.","grammar":{"meaning":"Deskripsikan topik dengan kata sifat i di akhir kalimat."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
