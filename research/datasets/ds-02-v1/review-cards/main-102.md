# main-102

Status peneliti: PENDING. Family: lesson-family:adjective-past-negative-and-joining.

Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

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
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000204"
  },
  "note": "Saya bisa mengulang ungkapan hafalan yang berarti murah dan enak. Saya tidak tahu bagian penghubung adjektiva dan belum pernah mengganti katanya. Saya perlu pelajaran dasar."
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
    "expected_claim_skill_codes": [],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id

{"skillCode":"n5_adjective_te_joining","ALL":"Jika ada deskripsi lain setelahnya, hapus い terakhir lalu tambahkan くて: 明るい → 明るくて. この部屋は明るくて静かです berarti “Kamar ini terang dan tenang.” Kata sifat pertama memakai bentuk sambung; kalimat diakhiri dengan deskripsi terakhir.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id

{"canonical":{"grammar":{"pattern":"Adjective TE Joining","register":"GENERAL","bunproLevel":"N5","structureLines":["Adjective TE Joining"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sambung Kata Sifat i","description":"Hubungkan deskripsi dengan frasa berikutnya memakai kata sifat i dalam bentuk くて.","grammar":{"meaning":"Hubungkan deskripsi dengan frasa berikutnya memakai kata sifat i dalam bentuk くて."}},"localized_language":"ID"}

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
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000205"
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
      "adjective-past-negative-and-joining"
    ],
    "target_skill_codes": [
      "n5_adjective_te_joining"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id

{"skillCode":"n5_adjective_te_joining","ALL":"Jika ada deskripsi lain setelahnya, hapus い terakhir lalu tambahkan くて: 明るい → 明るくて. この部屋は明るくて静かです berarti “Kamar ini terang dan tenang.” Kata sifat pertama memakai bentuk sambung; kalimat diakhiri dengan deskripsi terakhir.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id

{"canonical":{"grammar":{"pattern":"Adjective TE Joining","register":"GENERAL","bunproLevel":"N5","structureLines":["Adjective TE Joining"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Sambung Kata Sifat i","description":"Hubungkan deskripsi dengan frasa berikutnya memakai kata sifat i dalam bentuk くて.","grammar":{"meaning":"Hubungkan deskripsi dengan frasa berikutnya memakai kata sifat i dalam bentuk くて."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
