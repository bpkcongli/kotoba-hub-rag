# main-067

Status peneliti: PENDING. Family: lesson-family:if-when-and-possible-cases.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Alasan complexity: Pelaku selesai dapat Yui atau Hana pada dua locale; referensi tidak membatasi satu rujukan. Syarat dan peran perlu diperiksa.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_ba_conditional",
        "title": "Syarat dengan ば",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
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
    "requestId": "91000000-0000-4000-8000-000000000134"
  },
  "question": {
    "skillCode": "n4_ba_conditional",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Jika Yui membantu Hana, dia akan selesai lebih awal.",
    "referenceAnswer": "ユイさんがハナさんを手伝えば、ユイさんは早く終わります。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ユイさんがハナさんをてつだえば、ハナさんははやくおわります。",
    "normalizedKanji": "ユイさんがハナさんを手伝えば、ハナさんは早く終わります。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Pelaku selesai dapat Yui atau Hana pada dua locale; referensi tidak membatasi satu rujukan. Syarat dan peran perlu diperiksa.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pelaku selesai dapat Yui atau Hana pada dua locale; referensi tidak membatasi satu rujukan. Syarat dan peran perlu diperiksa.",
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
      "ユイさんがハナさんを手伝えば、ハナさんは早く終わります。",
      "ユイさんがハナさんをてつだえば、ハナさんははやくおわります。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:id

{"skillCode":"n4_ba_conditional","ALL":"ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;.","POLITE":"この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan.","STANDARD":"この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya."}

- Gain usulan 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:id

{"canonical":{"grammar":{"pattern":"BA Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["BA Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Syarat dengan ば","description":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif.","grammar":{"meaning":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
