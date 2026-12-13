# main-006

Status peneliti: PENDING. Family: lesson-family:ability-and-potential.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar memakai verba sopan sebelum ことができる saat menjelaskan kemampuan memasak.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Kemampuan dengan ことができる",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_koto_ga_dekiru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "summary": "Pelajar memakai verba sopan sebelum ことができる saat menjelaskan kemampuan memasak."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000012"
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

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar memakai verba sopan sebelum ことができる saat menjelaskan kemampuan memasak. Satu target langsung dengan constraint terbatas.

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
      "n4_koto_ga_dekiru"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:id

{"skillCode":"n4_koto_ga_dekiru","ALL":"Kata kerja bentuk kamus + ことができる. Bentuk sopan: 書くことができます. Negatif sopan: 書くことができません. Nomina kegiatan + ができる: 料理ができる.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:id

{"canonical":{"grammar":{"pattern":"Koto GA Dekiru","register":"GENERAL","bunproLevel":"N4","structureLines":["Koto GA Dekiru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kemampuan dengan ことができる","description":"Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
