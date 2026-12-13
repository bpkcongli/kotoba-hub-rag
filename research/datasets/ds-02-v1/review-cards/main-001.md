# main-001

Status peneliti: PENDING. Family: lesson-family:i-adjective-core-usage.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar kadang menambahkan な setelah adjektiva-i pada akhir kalimat.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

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
        "title": "I Adjective Predicate",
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
        "summary": "The learner sometimes puts な after an i-adjective at the end of a sentence."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000002"
  },
  "questionCount": 2,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar kadang menambahkan な setelah adjektiva-i pada akhir kalimat. Satu target langsung dengan constraint terbatas.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 2,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n5_i_adjective_predicate"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:en

{"skillCode":"n5_i_adjective_predicate","ALL":"An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective.話題は ＋ い形容詞（＋です）。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:en

{"canonical":{"grammar":{"pattern":"I Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Predicate","description":"Practice the i adjective predicate pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a topic with an i-adjective at the end of a sentence."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
