# main-028

Status peneliti: PENDING. Family: lesson-family:guessing-probability-and-uncertainty.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar menyatakan kemungkinan sebagai perkiraan berdasar bukti tentang kedatangan kereta.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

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
      },
      {
        "skillCode": "n4_hazu_da",
        "title": "Perkiraan Beralasan dengan はずだ",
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
        "summary": "Pelajar menyatakan kemungkinan sebagai perkiraan berdasar bukti tentang kedatangan kereta."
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
    "requestId": "91000000-0000-4000-8000-000000000056"
  },
  "questionCount": 4,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menyatakan kemungkinan sebagai perkiraan berdasar bukti tentang kedatangan kereta. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_kamoshirenai",
      "n4_hazu_da"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id

{"skillCode":"n4_kamoshirenai","ALL":"Kata kerja bentuk biasa / kata sifat い bentuk biasa + かもしれないKata benda / dasar kata sifat な + かもしれない行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれないJangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:id

{"skillCode":"n4_hazu_da","ALL":"Kata kerja bentuk biasa / kata sifat い bentuk biasa + はずだDasar kata sifat な + なはずだ; kata benda + のはずだ来るはずだ・安いはずだ・静かなはずだ・休みのはずだGunakan はずです untuk akhiran sopan.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:id

{"canonical":{"grammar":{"pattern":"Hazu DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Hazu DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Perkiraan Beralasan dengan はずだ","description":"Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban.","grammar":{"meaning":"Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id

{"canonical":{"grammar":{"pattern":"Kamoshirenai","register":"GENERAL","bunproLevel":"N4","structureLines":["Kamoshirenai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kemungkinan dengan かもしれない","description":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na.","grammar":{"meaning":"Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
