# main-056

Status peneliti: PENDING. Family: lesson-family:plans-intentions-and-trying+preparation-result-state-and-movement.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/id.

Alasan complexity: Persiapan yang akan dilakukan berubah menjadi kegiatan berlangsung; perlu memeriksa jadwal, waktu dan aspek.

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
        "skillCode": "n4_teoku",
        "title": "Persiapan dengan ておく",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teoku"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_teoku",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
        "level": 1
      },
      {
        "lessonSlug": "plans-intentions-and-trying",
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
    "requestId": "91000000-0000-4000-8000-000000000112"
  },
  "question": {
    "skillCode": "n4_teoku",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Rapat dijadwalkan besok, jadi saya akan menggandakan materi hari ini sebagai persiapan.",
    "referenceAnswer": "明日は会議の予定なので、今日資料をコピーしておきます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "あしたはかいぎのよていなので、きょうしりょうをコピーしています。",
    "normalizedKanji": "明日は会議の予定なので、今日資料をコピーしています。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Persiapan yang akan dilakukan berubah menjadi kegiatan berlangsung; perlu memeriksa jadwal, waktu dan aspek.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Persiapan yang akan dilakukan berubah menjadi kegiatan berlangsung; perlu memeriksa jadwal, waktu dan aspek.",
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
      "明日は会議の予定なので、今日資料をコピーしています。",
      "あしたはかいぎのよていなので、きょうしりょうをコピーしています。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:id

{"skillCode":"n4_teoku","ALL":null,"POLITE":"Kata kerja bentuk te + おきます読んでおきます","STANDARD":"Kata kerja bentuk te + おく読む → 読んでおく"}

- Gain usulan 2: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:id

{"canonical":{"grammar":{"pattern":"Teoku","register":"GENERAL","bunproLevel":"N4","structureLines":["Teoku"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Persiapan dengan ておく","description":"Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく.","grammar":{"meaning":"Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
