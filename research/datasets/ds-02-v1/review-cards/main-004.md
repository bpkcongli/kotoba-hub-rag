# main-004

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar memakai verba lampau sebelum 前に saat menjelaskan cuci tangan sebelum makan.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_before_mae_ni"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_before_mae_ni",
        "summary": "Pelajar memakai verba lampau sebelum 前に saat menjelaskan cuci tangan sebelum makan."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "ARRANGE_TOKEN"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000008"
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

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar memakai verba lampau sebelum 前に saat menjelaskan cuci tangan sebelum makan. Satu target langsung dengan constraint terbatas.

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
      "n5_before_mae_ni"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

{"skillCode":"n5_before_mae_ni","ALL":"Kata kerja bentuk kamus + まえに + kegiatan yang lebih duluKata benda + のまえに + kegiatan yang lebih dulu","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sebelum dengan 前に","description":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
