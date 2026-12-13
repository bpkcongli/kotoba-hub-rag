# main-060

Status peneliti: PENDING. Family: lesson-family:gratitude-and-unintended-outcome+while-during-and-in-the-middle.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/id.

Alasan complexity: Interval kegiatan, pelaku lain dan penyelesaian penuh sesuai; memerlukan pemeriksaan interval dan aspek.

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
        "skillCode": "n4_teiru_aida_ni",
        "title": "Kejadian Selama Aksi Lain",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiru_aida_ni"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
        "level": 1
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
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
    "requestId": "91000000-0000-4000-8000-000000000120"
  },
  "question": {
    "skillCode": "n4_teiru_aida_ni",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ketika saya sedang mencuci piring, adik laki-laki saya menghabiskan seluruh kuenya.",
    "referenceAnswer": "私が皿を洗っている間に、弟がケーキを全部食べてしまいました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "わたしがさらをあらっているあいだに、おとうとがケーキをぜんぶたべてしまいました。",
    "normalizedKanji": "私が皿を洗っている間に、弟がケーキを全部食べてしまいました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Interval kegiatan, pelaku lain dan penyelesaian penuh sesuai; memerlukan pemeriksaan interval dan aspek.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Interval kegiatan, pelaku lain dan penyelesaian penuh sesuai; memerlukan pemeriksaan interval dan aspek.",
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
      "私が皿を洗っている間に、弟がケーキを全部食べてしまいました。",
      "わたしがさらをあらっているあいだに、おとうとがケーキをぜんぶたべてしまいました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:id

{"skillCode":"n4_teiru_aida_ni","ALL":"Kata kerja bentukている + 間に","POLITE":"寝ている間に、夕飯を作りました。","STANDARD":"寝ている間に、夕飯を作った。"}

- Gain usulan 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:id

{"canonical":{"grammar":{"pattern":"Teiru Aida NI","register":"GENERAL","bunproLevel":"N4","structureLines":["Teiru Aida NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kejadian Selama Aksi Lain","description":"Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に.","grammar":{"meaning":"Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
