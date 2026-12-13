# main-047

Status peneliti: PENDING. Family: lesson-family:ability-and-potential.

Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/id.

Alasan complexity: Bentuk potensial ringkas mempertahankan kemampuan dan jarak.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Kemampuan dengan ことができる",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_koto_ga_dekiru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000094"
  },
  "question": {
    "skillCode": "n4_koto_ga_dekiru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya bisa berenang sejauh lima puluh meter.",
    "referenceAnswer": "五十メートル泳ぐことができます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ごじゅうメートルおよげます。",
    "normalizedKanji": "五十メートル泳げます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Bentuk potensial ringkas mempertahankan kemampuan dan jarak.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Bentuk potensial ringkas mempertahankan kemampuan dan jarak.",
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
      "五十メートル泳げます。",
      "ごじゅうメートルおよげます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:id

{"skillCode":"n4_koto_ga_dekiru","ALL":"Kata kerja bentuk kamus + ことができる. Bentuk sopan: 書くことができます. Negatif sopan: 書くことができません. Nomina kegiatan + ができる: 料理ができる.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:id

{"canonical":{"grammar":{"pattern":"Koto GA Dekiru","register":"GENERAL","bunproLevel":"N4","structureLines":["Koto GA Dekiru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kemampuan dengan ことができる","description":"Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
