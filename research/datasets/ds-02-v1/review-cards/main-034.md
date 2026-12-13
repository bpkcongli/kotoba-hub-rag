# main-034

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining+existence-of-things-and-people+na-adjective-core-usage.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar menjelaskan benda yang tersedia dan sifat negatif ruangan dalam latihan padat dengan tiga pola target.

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
        "skillCode": "n5_i_adjective_negative",
        "title": "I Adjective Negative",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "NA Adjective Noun Modifier",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_negative"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_negative",
        "summary": "The learner describes a room's available objects and negative qualities in a dense exercise with three target patterns."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
        "level": 1
      },
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 3
      },
      {
        "lessonSlug": "existence-of-things-and-people",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000068"
  },
  "questionCount": 16,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menjelaskan benda yang tersedia dan sifat negatif ruangan dalam latihan padat dengan tiga pola target. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 16,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_i_adjective_negative",
      "n5_na_adjective_noun_modifier",
      "n5_existence_aru"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en

{"skillCode":"n5_i_adjective_negative","ALL":"For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en

{"skillCode":"n5_na_adjective_noun_modifier","ALL":"Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です.な形容詞の語幹 ＋ な ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:en

{"skillCode":"n5_existence_aru","ALL":null,"POLITE":"ものがあります。／ばしょにものがあります。","STANDARD":"ものがある。／ばしょにものがある。"}

- Gain usulan 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en

{"canonical":{"grammar":{"pattern":"NA Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"NA Adjective Noun Modifier","description":"Practice the na adjective noun modifier pattern in the context of the lesson objective.","grammar":{"meaning":"Describe a noun with a na-adjective followed by な."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:en

{"canonical":{"grammar":{"pattern":"Existence Aru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Aru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Aru","description":"Use ある for the existence of things, including plants and objects.","grammar":{"meaning":"Use ある for the existence of things, including plants and objects."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en

{"canonical":{"grammar":{"pattern":"I Adjective Negative","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Negative"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"I Adjective Negative","description":"Practice the i adjective negative pattern in the context of the lesson objective.","grammar":{"meaning":"Make an i-adjective negative with くない."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
