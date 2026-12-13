# main-029

Status peneliti: PENDING. Family: lesson-family:ease-difficulty-and-emotional-signals.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar tertukar antara label yang sulit dibaca dan aturan yang melarang membacanya.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nikui"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nikui",
        "summary": "The learner confuses a hard-to-read label with a rule forbidding reading it."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000058"
  },
  "questionCount": 3,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar tertukar antara label yang sulit dibaca dan aturan yang melarang membacanya. Satu target langsung dengan constraint terbatas.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 3,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n4_nikui"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:en

{"skillCode":"n4_nikui","ALL":"Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:en

{"canonical":{"grammar":{"pattern":"Nikui","register":"GENERAL","bunproLevel":"N4","structureLines":["Nikui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nikui","description":"Practice the nikui pattern in the context of the lesson objective.","grammar":{"meaning":"Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
