# main-058

Status peneliti: PENDING. Family: lesson-family:preparation-result-state-and-movement.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/id.

Alasan complexity: Dua arah aspek waktu benar tetapi suhu terbalik pada kedua klausa; bentuk dan makna harus dipisah.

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
        "skillCode": "n4_tekuru",
        "title": "Mendekat atau Berubah dengan てくる",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiku",
        "title": "Menjauh atau Berlanjut dengan ていく",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tekuru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tekuru",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000116"
  },
  "question": {
    "skillCode": "n4_tekuru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Sampai sekarang cuacanya berangsur makin dingin, dan mulai sekarang akan lebih dingin lagi.",
    "referenceAnswer": "今までだんだん寒くなってきました。これからもっと寒くなっていきます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "いままでだんだんあたたかくなってきました。これからもっとあたたかくなっていきます。",
    "normalizedKanji": "今までだんだん暖かくなってきました。これからもっと暖かくなっていきます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Dua arah aspek waktu benar tetapi suhu terbalik pada kedua klausa; bentuk dan makna harus dipisah.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Dua arah aspek waktu benar tetapi suhu terbalik pada kedua klausa; bentuk dan makna harus dipisah.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 49,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 20,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "今までだんだん暖かくなってきました。これからもっと暖かくなっていきます。",
      "いままでだんだんあたたかくなってきました。これからもっとあたたかくなっていきます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:id

{"skillCode":"n4_tekuru","ALL":null,"POLITE":"Kata kerja bentuk te + きます / きました走ってきます / 慣れてきました","STANDARD":"Kata kerja bentuk te + くる / きた走ってくる / 慣れてきた"}

- Gain usulan 2: kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:id

{"canonical":{"grammar":{"pattern":"Tekuru","register":"GENERAL","bunproLevel":"N4","structureLines":["Tekuru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Mendekat atau Berubah dengan てくる","description":"Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる.","grammar":{"meaning":"Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
