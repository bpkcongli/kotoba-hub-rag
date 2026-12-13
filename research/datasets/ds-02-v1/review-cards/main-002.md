# main-002

Status peneliti: PENDING. Family: lesson-family:na-adjective-core-usage.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar menghilangkan な saat menjelaskan kamar yang tenang sebelum nomina.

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
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "Kata Sifat na Sebelum Kata Benda",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Pelajar menghilangkan な saat menjelaskan kamar yang tenang sebelum nomina."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000004"
  },
  "questionCount": 3,
  "difficultyBand": "REMEDIAL",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar menghilangkan な saat menjelaskan kamar yang tenang sebelum nomina. Satu target langsung dengan constraint terbatas.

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
    "difficulty_band": "REMEDIAL",
    "allowed_skill_codes": [
      "n5_na_adjective_noun_modifier"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id

{"skillCode":"n5_na_adjective_noun_modifier","ALL":"Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat.な形容詞の語幹 ＋ な ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id

{"canonical":{"grammar":{"pattern":"NA Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kata Sifat na Sebelum Kata Benda","description":"Deskripsikan kata benda dengan kata sifat na yang diikuti な.","grammar":{"meaning":"Deskripsikan kata benda dengan kata sifat na yang diikuti な."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
