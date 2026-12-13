# main-024

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar membaca dua deskripsi positif yang dihubungkan sebagai pertentangan, padahal hanya diminta penambahan.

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
        "skillCode": "n5_adjective_te_joining",
        "title": "Sambung Kata Sifat i",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_adjective_te_joining"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_adjective_te_joining",
        "summary": "Pelajar membaca dua deskripsi positif yang dihubungkan sebagai pertentangan, padahal hanya diminta penambahan."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "ARRANGE_TOKEN",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000048"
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

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar membaca dua deskripsi positif yang dihubungkan sebagai pertentangan, padahal hanya diminta penambahan. Satu target langsung dengan constraint terbatas.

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
      "n5_adjective_te_joining"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id

{"skillCode":"n5_adjective_te_joining","ALL":"Jika ada deskripsi lain setelahnya, hapus い terakhir lalu tambahkan くて: 明るい → 明るくて. この部屋は明るくて静かです berarti “Kamar ini terang dan tenang.” Kata sifat pertama memakai bentuk sambung; kalimat diakhiri dengan deskripsi terakhir.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id

{"canonical":{"grammar":{"pattern":"Adjective TE Joining","register":"GENERAL","bunproLevel":"N5","structureLines":["Adjective TE Joining"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sambung Kata Sifat i","description":"Hubungkan deskripsi dengan frasa berikutnya memakai kata sifat i dalam bentuk くて.","grammar":{"meaning":"Hubungkan deskripsi dengan frasa berikutnya memakai kata sifat i dalam bentuk くて."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
