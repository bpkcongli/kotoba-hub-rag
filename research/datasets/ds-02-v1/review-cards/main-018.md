# main-018

Status peneliti: PENDING. Family: lesson-family:giving-receiving-core.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar menukar penolong dan penerima bantuan saat menjelaskan tetangga memperbaiki sepeda.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-giving-receiving-and-favors",
    "catalog": [
      {
        "skillCode": "n4_te_kureru",
        "title": "TE Kureru",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_morau",
        "title": "TE Morau",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_kureru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_te_kureru",
        "summary": "The learner changes the helper and beneficiary while describing a neighbor repairing a bicycle."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-receiving-core",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000036"
  },
  "questionCount": 5,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menukar penolong dan penerima bantuan saat menjelaskan tetangga memperbaiki sepeda. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 5,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_te_kureru",
      "n4_te_morau"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:en

{"skillCode":"n4_te_morau","ALL":"Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:en

{"skillCode":"n4_te_kureru","ALL":"Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:en

{"canonical":{"grammar":{"pattern":"TE Kureru","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Kureru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Kureru","description":"Practice the te kureru pattern in the context of the lesson objective.","grammar":{"meaning":"Describe someone doing an action for you or someone close to you with the te-form followed by くれる."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:en

{"canonical":{"grammar":{"pattern":"TE Morau","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Morau","description":"Practice the te morau pattern in the context of the lesson objective.","grammar":{"meaning":"Describe receiving an action or service from someone with the te-form followed by もらう."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
