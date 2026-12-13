# main-069

Status peneliti: PENDING. Family: lesson-family:guessing-probability-and-uncertainty.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Alasan complexity: Sumber tidak menentukan pagi atau malam; kedua waktu sah. Pola kemungkinan cukup langsung, tidak memerlukan sintesis evidence tambahan.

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
        "skillCode": "n4_kamoshirenai",
        "title": "Kemungkinan dengan かもしれない",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_kamoshirenai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_kamoshirenai",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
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
    "requestId": "91000000-0000-4000-8000-000000000138"
  },
  "question": {
    "skillCode": "n4_kamoshirenai",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Penerbangan itu mungkin berangkat pukul delapan.",
    "referenceAnswer": "飛行機は朝八時に出発するかもしれません。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ひこうきはよるはちじにしゅっぱつするかもしれません。",
    "normalizedKanji": "飛行機は夜八時に出発するかもしれません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Sumber tidak menentukan pagi atau malam; kedua waktu sah. Pola kemungkinan cukup langsung, tidak memerlukan sintesis evidence tambahan.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Sumber tidak menentukan pagi atau malam; kedua waktu sah. Pola kemungkinan cukup langsung, tidak memerlukan sintesis evidence tambahan.",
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
      "飛行機は夜八時に出発するかもしれません。",
      "ひこうきはよるはちじにしゅっぱつするかもしれません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id

{"skillCode":"n4_kamoshirenai","ALL":"Kata kerja bentuk biasa / kata sifat い bentuk biasa + かもしれないKata benda / dasar kata sifat な + かもしれない行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれないJangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id

{"canonical":{"grammar":{"pattern":"Kamoshirenai","register":"GENERAL","bunproLevel":"N4","structureLines":["Kamoshirenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kemungkinan dengan かもしれない","description":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na.","grammar":{"meaning":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
