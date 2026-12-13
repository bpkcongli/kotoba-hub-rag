# main-026

Status peneliti: PENDING. Family: lesson-family:becoming-seeming-and-looking.

Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar mencampur tanda hujan yang terlihat dengan informasi yang disimpulkan dari laporan orang lain.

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
        "skillCode": "n4_sou",
        "title": "Kesan dengan そう",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_rashii",
        "title": "Informasi Tidak Langsung dengan らしい",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_sou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_sou",
        "summary": "Pelajar mencampur tanda hujan yang terlihat dengan informasi yang disimpulkan dari laporan orang lain."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000052"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar mencampur tanda hujan yang terlihat dengan informasi yang disimpulkan dari laporan orang lain. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n4_sou",
      "n4_rashii"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:id

{"skillCode":"n4_sou","ALL":"そう untuk kesan menggambarkan sesuatu yang tampak atau tanda bahwa peristiwa mungkin terjadi. Hubungkan dengan pangkal verba: 降ります → 降りそうです. Untuk adjektiva-i, hilangkan い terakhir: おいしい → おいしそうです. Untuk adjektiva-na, gunakan bentuk dasar tanpa な atau だ: 元気そうです. いい／よい menjadi よさそうです. Pola kesan ini tidak langsung mengikuti nomina.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:id

{"skillCode":"n4_rashii","ALL":"らしい menyampaikan informasi yang tampaknya benar berdasarkan sesuatu yang didengar, dibaca, dilihat, atau disimpulkan dari petunjuk lain. Dugaan itu tidak dinyatakan sebagai kepastian. Hubungkan dengan verba bentuk biasa atau adjektiva-i, atau langsung dengan nomina maupun bentuk dasar adjektiva-na: 休むらしいです; 休まないらしいです; 静からしいです. Jangan sisipkan だ nonlampau setelah nomina atau adjektiva-na sebelum らしい.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:id

{"canonical":{"grammar":{"pattern":"Sou","register":"GENERAL","bunproLevel":"N4","structureLines":["Sou"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kesan dengan そう","description":"Sifat yang tampak atau kejadian yang diperkirakan dari tanda saat ini; そう mengikuti pangkal verba/adjektiva.","grammar":{"meaning":"Sifat yang tampak atau kejadian yang diperkirakan dari tanda saat ini; そう mengikuti pangkal verba/adjektiva."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:id

{"canonical":{"grammar":{"pattern":"Rashii","register":"GENERAL","bunproLevel":"N4","structureLines":["Rashii"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Informasi Tidak Langsung dengan らしい","description":"Tampaknya, berdasarkan informasi atau tanda; bedakan dari nomina + らしい yang berarti khas kategori tersebut.","grammar":{"meaning":"Tampaknya, berdasarkan informasi atau tanda; bedakan dari nomina + らしい yang berarti khas kategori tersebut."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
