# main-035

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Alasan complexity: Pelajar membedakan permintaan sopan agar tidak menyentuh pameran dari izin memotret di tempat yang sama.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_request_negative_naide_kudasai",
        "title": "Permintaan negatif dengan ないでください",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Izin dengan てもいい",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_request_negative_naide_kudasai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_request_negative_naide_kudasai",
        "summary": "Pelajar membedakan permintaan sopan agar tidak menyentuh pameran dari izin memotret di tempat yang sama."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000070"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar membedakan permintaan sopan agar tidak menyentuh pameran dari izin memotret di tempat yang sama. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n5_request_negative_naide_kudasai",
      "n5_permission_te_mo_ii"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:id

{"skillCode":"n5_permission_te_mo_ii","ALL":null,"POLITE":"Memberi izin: bentuk te kata kerja + もいいですMeminta izin: bentuk te kata kerja + もいいですか","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:id

{"skillCode":"n5_permission_te_mo_ii","ALL":"Bentuk te kata kerja + もいい","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:id

{"skillCode":"n5_request_negative_naide_kudasai","ALL":null,"POLITE":"Bentuk negatif biasa kata kerja yang berakhir dengan ない + でくださいかく → かかないでください; する → しないでください","STANDARD":null}

- Gain usulan 2: kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:id

{"canonical":{"grammar":{"pattern":"Request Negative Naide Kudasai","register":"GENERAL","bunproLevel":"N5","structureLines":["Request Negative Naide Kudasai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Permintaan negatif dengan ないでください","description":"Gunakan bentuk nai verba + でください untuk meminta seseorang tidak melakukan sesuatu.","grammar":{"meaning":"Gunakan bentuk nai verba + でください untuk meminta seseorang tidak melakukan sesuatu."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:id

{"canonical":{"grammar":{"pattern":"Permission TE MO II","register":"GENERAL","bunproLevel":"N5","structureLines":["Permission TE MO II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Izin dengan てもいい","description":"Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan.","grammar":{"meaning":"Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
