# main-074

Status peneliti: PENDING. Family: lesson-family:obligation-and-better-not+reasons-and-soft-explanations.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Alasan complexity: Sebab, saran negatif, waktu dan dua instruksi positif semua benar; cakupan polaritas dan antarklausa perlu diperiksa.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Saran dengan ないほうがいい",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Alasan dengan node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "obligation-and-better-not",
        "level": 1
      },
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000148"
  },
  "question": {
    "skillCode": "n5_advice_nai_hou_ga_ii",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Karena kamu demam, sebaiknya tidak pergi ke sekolah hari ini. Minumlah air dan beristirahatlah di rumah.",
    "referenceAnswer": "熱があるので、今日は学校に行かないほうがいいです。水を飲んで、家で休んでください。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ねつがあるので、きょうはがっこうにいかないほうがいいです。みずをのんで、いえでやすんでください。",
    "normalizedKanji": "熱があるので、今日は学校に行かないほうがいいです。水を飲んで、家で休んでください。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Sebab, saran negatif, waktu dan dua instruksi positif semua benar; cakupan polaritas dan antarklausa perlu diperiksa.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Sebab, saran negatif, waktu dan dua instruksi positif semua benar; cakupan polaritas dan antarklausa perlu diperiksa.",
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
      "熱があるので、今日は学校に行かないほうがいいです。水を飲んで、家で休んでください。",
      "ねつがあるので、きょうはがっこうにいかないほうがいいです。みずをのんで、いえでやすんでください。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:id

{"skillCode":"n5_advice_nai_hou_ga_ii","ALL":null,"POLITE":"Kata kerja bentuk ない + ほうがいいです.","STANDARD":"Kata kerja bentuk ない + ほうがいい. 泳がない → 泳がないほうがいい."}

- Gain usulan 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:id

{"canonical":{"grammar":{"pattern":"Advice Nai Hou GA II","register":"GENERAL","bunproLevel":"N5","structureLines":["Advice Nai Hou GA II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Saran dengan ないほうがいい","description":"Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan.","grammar":{"meaning":"Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
