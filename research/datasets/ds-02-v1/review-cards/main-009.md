# main-009

Status peneliti: PENDING. Family: lesson-family:ease-difficulty-and-emotional-signals.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar menambahkan やすい ke bentuk kamus, bukan pangkal verba.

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
        "skillCode": "n4_yasui",
        "title": "Yasui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_yasui"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_yasui",
        "summary": "The learner attaches やすい to the dictionary form rather than the verb stem."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "ARRANGE_TOKEN"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000018"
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

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar menambahkan やすい ke bentuk kamus, bukan pangkal verba. Satu target langsung dengan constraint terbatas.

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
      "n4_yasui"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:en

{"skillCode":"n4_yasui","ALL":"Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:en

{"canonical":{"grammar":{"pattern":"Yasui","register":"GENERAL","bunproLevel":"N4","structureLines":["Yasui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Yasui","description":"Practice the yasui pattern in the context of the lesson objective.","grammar":{"meaning":"Verb stem + やすい describes ease or a tendency for an event to happen."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
