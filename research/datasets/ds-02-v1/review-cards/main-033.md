# main-033

Status peneliti: PENDING. Family: lesson-family:likes-dislikes-skill-and-comparison.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar membandingkan dua pilihan perjalanan lalu memilih satu dari kelompok lebih besar dan sering membalik perbandingan.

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
        "skillCode": "n5_yori_no_hou_ga",
        "title": "Perbandingan dengan より dan のほうが",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_naka_de_ichiban",
        "title": "Paling di Dalam Kelompok",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_yori_no_hou_ga"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_yori_no_hou_ga",
        "summary": "Pelajar membandingkan dua pilihan perjalanan lalu memilih satu dari kelompok lebih besar dan sering membalik perbandingan."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "ARRANGE_TOKEN",
      "SHORT_FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000066"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar membandingkan dua pilihan perjalanan lalu memilih satu dari kelompok lebih besar dan sering membalik perbandingan. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n5_yori_no_hou_ga",
      "n5_naka_de_ichiban"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:2212471d-46a5-5503-b3a1-ed50a6209c20:id

{"skillCode":"n5_naka_de_ichiban","ALL":"Gunakan kelompok + の中で + anggota + が + 一番 + kata sifat. 三人の中で姉が一番背が高いです berarti “Di antara tiga orang itu, kakak perempuan saya yang paling tinggi.” Sebutkan kelompoknya agar batas perbandingannya jelas. 一番 berarti tingkat tertinggi dari sifat yang disebutkan; 一番安い berarti “paling murah”, bukan “paling mahal”.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:5692d0f1-17a9-56f6-8f31-609d896604ef:id

{"skillCode":"n5_yori_no_hou_ga","ALL":"AよりBのほうが diikuti kata sifat menyatakan bahwa B memiliki sifat tersebut pada tingkat lebih tinggi daripada A. バスより電車のほうが速いです berarti “Kereta lebih cepat daripada bus.” B juga bisa diletakkan lebih dahulu: 電車のほうがバスより速いです. より menandai patokan perbandingan; のほうが menandai pihak yang memiliki tingkat sifat lebih tinggi. 高い membandingkan tinggi atau harga sesuai konteks, bukan keunggulan secara umum.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:1c2a793d-a115-51c5-9efb-60b239a8dca4:id

{"canonical":{"grammar":{"pattern":"Yori NO Hou GA","register":"GENERAL","bunproLevel":"N5","structureLines":["Yori NO Hou GA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Perbandingan dengan より dan のほうが","description":"Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B.","grammar":{"meaning":"Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:58187ee3-c2b0-54e5-b658-19e5834ce96b:id

{"canonical":{"grammar":{"pattern":"Naka DE Ichiban","register":"GENERAL","bunproLevel":"N5","structureLines":["Naka DE Ichiban"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Paling di Dalam Kelompok","description":"Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番.","grammar":{"meaning":"Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
