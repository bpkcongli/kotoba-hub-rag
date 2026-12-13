# main-005

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Alasan complexity: Pelajar tertukar antara meminta izin memotret dan meminta orang lain memotret.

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
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Permission TE MO II",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_permission_te_mo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_permission_te_mo_ii",
        "summary": "The learner confuses asking permission to take a photograph with requesting that someone take it."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000010"
  },
  "questionCount": 2,
  "difficultyBand": "REMEDIAL",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar tertukar antara meminta izin memotret dan meminta orang lain memotret. Satu target langsung dengan constraint terbatas.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 2,
    "difficulty_band": "REMEDIAL",
    "allowed_skill_codes": [
      "n5_permission_te_mo_ii"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en

{"skillCode":"n5_permission_te_mo_ii","ALL":null,"POLITE":"Give permission: verb te-form + もいいですAsk permission: verb te-form + もいいですか","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en

{"skillCode":"n5_permission_te_mo_ii","ALL":"Verb te-form + もいい","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en

{"canonical":{"grammar":{"pattern":"Permission TE MO II","register":"GENERAL","bunproLevel":"N5","structureLines":["Permission TE MO II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Permission TE MO II","description":"Use verb te-form + もいい to allow an action; add ですか to ask permission politely.","grammar":{"meaning":"Use verb te-form + もいい to allow an action; add ですか to ask permission politely."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
