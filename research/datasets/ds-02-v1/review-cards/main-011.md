# main-011

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining+na-adjective-core-usage.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar menjelaskan hotel kemarin yang mahal tetapi tenang dan mencampur akhiran adjektiva-i dan na.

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
        "skillCode": "n5_i_adjective_past",
        "title": "Lampau Kata Sifat i",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_predicate",
        "title": "Predikat Kata Sifat na",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_past"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_past",
        "summary": "Pelajar menjelaskan hotel kemarin yang mahal tetapi tenang dan mencampur akhiran adjektiva-i dan na."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
        "level": 1
      },
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000022"
  },
  "questionCount": 5,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menjelaskan hotel kemarin yang mahal tetapi tenang dan mencampur akhiran adjektiva-i dan na. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n5_i_adjective_past",
      "n5_na_adjective_predicate"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:id

{"skillCode":"n5_i_adjective_past","ALL":"Untuk menjelaskan keadaan pada masa lalu, hapus い terakhir lalu tambahkan かった: 忙しい → 忙しかった, “saat itu sibuk”. Tambahkan です untuk kalimat sopan: 忙しかったです. Kata sifatnya sudah menandai masa lalu, jadi jangan gunakan 忙しいでした.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id

{"skillCode":"n5_na_adjective_predicate","ALL":"Gunakan bentuk dasar kata sifat dengan です untuk pernyataan sopan: この町は静かです berarti ‘Kota ini tenang.’ Pernyataan biasa dengan だ adalah この町は静かだ. Jangan menambahkan な sebelum だ atau です. Dalam percakapan santai, bentuk dasar dapat berdiri sendiri; sertakan だ jika latihan meminta bentuk dengan だ.話題は ＋ な形容詞の語幹 ＋ だ／です。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id

{"canonical":{"grammar":{"pattern":"NA Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Predikat Kata Sifat na","description":"Deskripsikan topik dengan kata sifat na yang diikuti だ atau です.","grammar":{"meaning":"Deskripsikan topik dengan kata sifat na yang diikuti だ atau です."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:id

{"canonical":{"grammar":{"pattern":"I Adjective Past","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Past"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Lampau Kata Sifat i","description":"Bentuk lampau kata sifat i dengan かった.","grammar":{"meaning":"Bentuk lampau kata sifat i dengan かった."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
