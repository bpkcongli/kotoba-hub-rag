# main-016

Status peneliti: PENDING. Family: lesson-family:ability-and-potential.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar membandingkan dua cara menyatakan kemampuan berenang dan keliru mengonjugasikan bentuk potensial.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_potential_form",
        "title": "Potential Form",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Koto GA Dekiru",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_potential_form"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_potential_form",
        "summary": "The learner compares two ways of describing swimming ability and confuses potential conjugation."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000032"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar membandingkan dua cara menyatakan kemampuan berenang dan keliru mengonjugasikan bentuk potensial. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n4_potential_form",
      "n4_koto_ga_dekiru"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:en

{"skillCode":"n4_koto_ga_dekiru","ALL":"Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:d8aafeab-d472-5a2d-b03b-1ee50e54fb0d:en

{"skillCode":"n4_potential_form","ALL":"Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:en

{"canonical":{"grammar":{"pattern":"Koto GA Dekiru","register":"GENERAL","bunproLevel":"N4","structureLines":["Koto GA Dekiru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Koto GA Dekiru","description":"Practice the koto ga dekiru pattern in the context of the lesson objective.","grammar":{"meaning":"Use a dictionary-form verb followed by ことができる to express ability or possibility."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:e755a88e-6c78-5c96-9337-486e6da43760:en

{"canonical":{"grammar":{"pattern":"Potential Form","register":"GENERAL","bunproLevel":"N4","structureLines":["Potential Form"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Potential Form","description":"Practice the potential form pattern in the context of the lesson objective.","grammar":{"meaning":"Say that someone can do an action by changing the verb to its potential form."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
