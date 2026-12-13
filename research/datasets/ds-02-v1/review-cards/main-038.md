# main-038

Status peneliti: PENDING. Family: lesson-family:after-before-and-order-of-actions+while-during-and-in-the-middle.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar membedakan peristiwa setelah makan, yang baru selesai, dan yang masih berlangsung dalam jadwal padat.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_atode",
        "title": "Atode",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_ta_tokoro_da",
        "title": "TA Tokoro DA",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiru_tokoro_da",
        "title": "Teiru Tokoro DA",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_atode"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_atode",
        "summary": "The learner distinguishes an event after a meal, one just completed, and one still in progress in a packed schedule."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
        "level": 1
      },
      {
        "lessonSlug": "while-during-and-in-the-middle",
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
    "requestId": "91000000-0000-4000-8000-000000000076"
  },
  "questionCount": 20,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar membedakan peristiwa setelah makan, yang baru selesai, dan yang masih berlangsung dalam jadwal padat. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 20,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_atode",
      "n4_ta_tokoro_da",
      "n4_teiru_tokoro_da"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:en

{"skillCode":"n4_teiru_tokoro_da","ALL":null,"POLITE":"Verbている + ところです / ところでした","STANDARD":"Verbている + ところだ / ところだった"}

- Gain usulan 1: kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:en

{"skillCode":"n4_atode","ALL":"Verbた + 後で / Noun + の後で","POLITE":"食べた後で、出かけます。","STANDARD":"食べた後で、出かける。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:en

{"skillCode":"n4_ta_tokoro_da","ALL":null,"POLITE":"Verbた + ところです着いたところです","STANDARD":"Verbた + ところだ着いたところだ"}

- Gain usulan 2: kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:en

{"canonical":{"grammar":{"pattern":"Atode","register":"GENERAL","bunproLevel":"N4","structureLines":["Atode"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Atode","description":"Practice the atode pattern in the context of the lesson objective.","grammar":{"meaning":"After an action or event, using verbた + あとで or nounのあとで."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:en

{"canonical":{"grammar":{"pattern":"Teiru Tokoro DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Teiru Tokoro DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Teiru Tokoro DA","description":"Practice the teiru tokoro da pattern in the context of the lesson objective.","grammar":{"meaning":"Be in the middle of doing something right now, using ているところだ."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:en

{"canonical":{"grammar":{"pattern":"TA Tokoro DA","register":"GENERAL","bunproLevel":"N4","structureLines":["TA Tokoro DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TA Tokoro DA","description":"Practice the ta tokoro da pattern in the context of the lesson objective.","grammar":{"meaning":"An action has just finished, using verbた + ところだ."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
