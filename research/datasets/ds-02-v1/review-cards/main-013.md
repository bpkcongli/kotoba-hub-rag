# main-013

Status peneliti: PENDING. Family: lesson-family:before-after-and-status-checks+ongoing-state-and-sequencing.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar membalik urutan membeli bahan, memasak, dan membersihkan sebelum pergi.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_kara_sequence",
        "title": "Urutan kegiatan dengan てから",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_kara_sequence"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "Pelajar membalik urutan membeli bahan, memasak, dan membersihkan sebelum pergi."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ongoing-state-and-sequencing",
        "level": 1
      },
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000026"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar membalik urutan membeli bahan, memasak, dan membersihkan sebelum pergi. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n5_te_kara_sequence",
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

- Gain usulan 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:id

{"skillCode":"n5_te_kara_sequence","ALL":null,"POLITE":"Pertahankan bentuk te + から; buat kata kerja terakhir sopan: 読んでから返します.","STANDARD":"Tindakan pertama dalam bentuk te + から + tindakan kedua. 読む → 読んでから."}

- Gain usulan 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

{"canonical":{"grammar":{"pattern":"Before Mae NI","register":"GENERAL","bunproLevel":"N5","structureLines":["Before Mae NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sebelum dengan 前に","description":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.","grammar":{"meaning":"Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:id

{"canonical":{"grammar":{"pattern":"TE Kara Sequence","register":"GENERAL","bunproLevel":"N5","structureLines":["TE Kara Sequence"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Urutan kegiatan dengan てから","description":"Gunakan bentuk te verba + から untuk memperjelas bahwa kegiatan kedua dilakukan setelah kegiatan pertama.","grammar":{"meaning":"Gunakan bentuk te verba + から untuk memperjelas bahwa kegiatan kedua dilakukan setelah kegiatan pertama."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
