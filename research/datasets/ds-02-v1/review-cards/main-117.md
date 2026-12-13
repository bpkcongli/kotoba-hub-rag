# main-117

Status peneliti: PENDING. Family: lesson-family:preparation-result-state-and-movement.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/id.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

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
      "n4_teiku"
    ],
    "masteredSkillCodes": [
      "n4_tekuru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiku",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000234"
  },
  "note": "Saya merefleksikan kebiasaan belajar. Saya bisa memakai te kuru untuk perubahan sampai sekarang dan membuat contoh baru tentang perlahan memahami kelas. Untuk perubahan yang berlanjut mulai sekarang, saya otomatis mengulang te kuru dan belum konsisten memilih te iku. Pelajaran ini tentang perubahan temporal, bukan gerak fisik datang atau pergi. Mulai dari pola menuju masa depan dan gunakan perubahan sampai sekarang sebagai pembanding. Riwayat belajar hanya konteks, bukan bukti semua kemampuan dalam kelas. Pertahankan pengulangan dasar sampai saya tepat menelusuri titik acuan."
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
      "n4_tekuru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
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

## recommend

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
      "n4_teiku"
    ],
    "masteredSkillCodes": [
      "n4_tekuru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiku",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000235"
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
      "preparation-result-state-and-movement"
    ],
    "target_skill_codes": [
      "n4_teiku"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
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
