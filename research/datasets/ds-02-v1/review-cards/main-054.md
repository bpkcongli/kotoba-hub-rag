# main-054

Status peneliti: PENDING. Family: lesson-family:ongoing-state-and-sequencing.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Klausa ibu benar, klausa ayah berubah negatif; dua pelaku dan status kegiatan perlu dinilai terpisah.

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
        "skillCode": "n5_te_iru_progressive",
        "title": "Kegiatan yang berlangsung dengan ている",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_iru_progressive"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "requestId": "91000000-0000-4000-8000-000000000108"
  },
  "question": {
    "skillCode": "n5_te_iru_progressive",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ibu saya sedang memasak sekarang dan ayah saya sedang membaca koran.",
    "referenceAnswer": "母は今料理をしています。父は新聞を読んでいます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "はははいまりょうりをしていますが、ちちはしんぶんをよみません。",
    "normalizedKanji": "母は今料理をしていますが、父は新聞を読みません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Klausa ibu benar, klausa ayah berubah negatif; dua pelaku dan status kegiatan perlu dinilai terpisah.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Klausa ibu benar, klausa ayah berubah negatif; dua pelaku dan status kegiatan perlu dinilai terpisah.",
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
      "母は今料理をしていますが、父は新聞を読みません。",
      "はははいまりょうりをしていますが、ちちはしんぶんをよみません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:id

{"skillCode":"n5_te_iru_progressive","ALL":null,"POLITE":"Bentuk te kata kerja + います. Negatif: 読んでいません; lampau: 読んでいました.","STANDARD":"Bentuk te kata kerja + いる. 今、本を読んでいる。 Negatif: 読んでいない; lampau: 読んでいた."}

- Gain usulan 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:id

{"canonical":{"grammar":{"pattern":"TE Iru Progressive","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Iru Progressive"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kegiatan yang berlangsung dengan ている","description":"Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu.","grammar":{"meaning":"Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
