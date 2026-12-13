# main-020

Status peneliti: PENDING. Family: lesson-family:while-during-and-in-the-middle.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar mencampur kegiatan orang yang sama dengan peristiwa selama kegiatan orang lain.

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
        "skillCode": "n4_nagara",
        "title": "Nagara",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiru_aida_ni",
        "title": "Teiru Aida NI",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nagara"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nagara",
        "summary": "The learner mixes actions by the same person with an event occurring during another person's activity."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000040"
  },
  "questionCount": 6,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar mencampur kegiatan orang yang sama dengan peristiwa selama kegiatan orang lain. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 6,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_nagara",
      "n4_teiru_aida_ni"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:en

{"skillCode":"n4_teiru_aida_ni","ALL":"Verbている + 間に","POLITE":"寝ている間に、夕飯を作りました。","STANDARD":"寝ている間に、夕飯を作った。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:en

{"skillCode":"n4_nagara","ALL":"Verb stem + ながら","POLITE":"飲みながら、話しました。","STANDARD":"飲みながら、話した。"}

- Gain usulan 2: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:en

{"canonical":{"grammar":{"pattern":"Nagara","register":"GENERAL","bunproLevel":"N4","structureLines":["Nagara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nagara","description":"Practice the nagara pattern in the context of the lesson objective.","grammar":{"meaning":"One person performs two actions at the same time; attach ながら to the verb stem."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:en

{"canonical":{"grammar":{"pattern":"Teiru Aida NI","register":"GENERAL","bunproLevel":"N4","structureLines":["Teiru Aida NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Teiru Aida NI","description":"Practice the teiru aida ni pattern in the context of the lesson objective.","grammar":{"meaning":"An event occurs within the duration of another ongoing action, using ている間に."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
