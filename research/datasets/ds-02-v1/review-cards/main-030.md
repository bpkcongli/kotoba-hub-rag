# main-030

Status peneliti: PENDING. Family: lesson-family:preparation-result-state-and-movement.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar mengubah sudut pandang antara membawa benda ke sini dan membawanya pergi.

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
        "skillCode": "n4_tekuru",
        "title": "Mendekat atau Berubah dengan てくる",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiku",
        "title": "Menjauh atau Berlanjut dengan ていく",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tekuru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tekuru",
        "summary": "Pelajar mengubah sudut pandang antara membawa benda ke sini dan membawanya pergi."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000060"
  },
  "questionCount": 4,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar mengubah sudut pandang antara membawa benda ke sini dan membawanya pergi. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_tekuru",
      "n4_teiku"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:id

{"skillCode":"n4_tekuru","ALL":null,"POLITE":"Kata kerja bentuk te + きます / きました走ってきます / 慣れてきました","STANDARD":"Kata kerja bentuk te + くる / きた走ってくる / 慣れてきた"}

- Gain usulan 1: kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:id

{"skillCode":"n4_teiku","ALL":null,"POLITE":"Kata kerja bentuk te + いきます増えていきます","STANDARD":"Kata kerja bentuk te + いく歩いていく"}

- Gain usulan 2: kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:id

{"canonical":{"grammar":{"pattern":"Tekuru","register":"GENERAL","bunproLevel":"N4","structureLines":["Tekuru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Mendekat atau Berubah dengan てくる","description":"Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる.","grammar":{"meaning":"Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:id

{"canonical":{"grammar":{"pattern":"Teiku","register":"GENERAL","bunproLevel":"N4","structureLines":["Teiku"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Menjauh atau Berlanjut dengan ていく","description":"Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく.","grammar":{"meaning":"Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
