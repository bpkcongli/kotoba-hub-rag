# main-095

Status peneliti: PENDING. Family: lesson-family:likes-dislikes-skill-and-comparison.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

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
      "n5_naka_de_ichiban"
    ],
    "masteredSkillCodes": [
      "n5_yori_no_hou_ga"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_naka_de_ichiban",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000190"
  },
  "note": "Saya bisa membandingkan dua rute kereta dengan yori dan no hou ga. Saya bingung memilih yang termurah dari tiga rute. Bantu naka de ichiban dahulu."
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "normalize",
  "requirements": [
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_yori_no_hou_ga"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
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

## recommend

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
      "n5_naka_de_ichiban"
    ],
    "masteredSkillCodes": [
      "n5_yori_no_hou_ga"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_naka_de_ichiban",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000191"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Snapshot awal memberi satu lesson/fokus yang langsung; panjang dan ambiguitas note tidak menjadi input recommend.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "recommend",
  "requirements": [
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "likes-dislikes-skill-and-comparison"
    ],
    "target_skill_codes": [
      "n5_naka_de_ichiban"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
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
