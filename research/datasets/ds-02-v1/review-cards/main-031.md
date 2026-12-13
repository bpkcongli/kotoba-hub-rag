# main-031

Status peneliti: PENDING. Family: lesson-family:i-adjective-core-usage+na-adjective-core-usage.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Alasan complexity: Dalam latihan campuran panjang, pelajar mempertahankan pangkal adjektiva tetapi berulang kali menukar akhiran atributif dan predikat.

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
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "Kata Sifat i Sebelum Kata Benda",
        "lessonSlug": "i-adjective-core-usage",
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
      "n5_i_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "summary": "Dalam latihan campuran panjang, pelajar mempertahankan pangkal adjektiva tetapi berulang kali menukar akhiran atributif dan predikat."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 1
      },
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
      "ARRANGE_TOKEN",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000062"
  },
  "questionCount": 20,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Dalam latihan campuran panjang, pelajar mempertahankan pangkal adjektiva tetapi berulang kali menukar akhiran atributif dan predikat. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 20,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_i_adjective_noun_modifier",
      "n5_na_adjective_predicate"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:id

{"skillCode":"n5_i_adjective_noun_modifier","ALL":"Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’い形容詞 ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id

{"skillCode":"n5_na_adjective_predicate","ALL":"Gunakan bentuk dasar kata sifat dengan です untuk pernyataan sopan: この町は静かです berarti ‘Kota ini tenang.’ Pernyataan biasa dengan だ adalah この町は静かだ. Jangan menambahkan な sebelum だ atau です. Dalam percakapan santai, bentuk dasar dapat berdiri sendiri; sertakan だ jika latihan meminta bentuk dengan だ.話題は ＋ な形容詞の語幹 ＋ だ／です。","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:id

{"canonical":{"grammar":{"pattern":"I Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kata Sifat i Sebelum Kata Benda","description":"Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya.","grammar":{"meaning":"Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id

{"canonical":{"grammar":{"pattern":"NA Adjective Predicate","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Predicate"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Predikat Kata Sifat na","description":"Deskripsikan topik dengan kata sifat na yang diikuti だ atau です.","grammar":{"meaning":"Deskripsikan topik dengan kata sifat na yang diikuti だ atau です."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
