# main-036

Status peneliti: PENDING. Family: lesson-family:causative-and-passive.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar berulang kali menukar orang yang terkena tindakan dan orang yang menyuruh bertindak dalam latihan sudut pandang panjang.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_passive_form",
        "title": "Passive Form",
        "lessonSlug": "causative-and-passive",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_causative_form",
        "title": "Causative Form",
        "lessonSlug": "causative-and-passive",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_passive_form"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_passive_form",
        "summary": "The learner repeatedly swaps the affected person and the person making someone act across a long viewpoint exercise."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "ARRANGE_TOKEN"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000072"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar berulang kali menukar orang yang terkena tindakan dan orang yang menyuruh bertindak dalam latihan sudut pandang panjang. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n4_passive_form",
      "n4_causative_form"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:64d4a6a4-e101-5457-8f36-65fe1eea7ecf:en

{"skillCode":"n4_passive_form","ALL":"For a godan verb, change the final u-row sound to its a-row counterpart and add れる: 読む → 読まれる. A final う becomes われる: 買う → 買われる. For an ichidan verb, replace る with られる: 食べる → 食べられる. The irregular forms are する → される and 来る → 来られる（こられる）. These forms then conjugate as ichidan verbs.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:c41e2c8f-fd2c-510d-9896-c9f0e700a695:en

{"skillCode":"n4_causative_form","ALL":"For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:b5cac2aa-0a05-5a42-a3e7-36c9a5e9697a:en

{"canonical":{"grammar":{"pattern":"Passive Form","register":"GENERAL","bunproLevel":"N4","structureLines":["Passive Form"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Passive Form","description":"Practice the passive form pattern in the context of the lesson objective.","grammar":{"meaning":"Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:c284edba-cd64-5ca9-ba11-a2ddb2fdfbde:en

{"canonical":{"grammar":{"pattern":"Causative Form","register":"GENERAL","bunproLevel":"N4","structureLines":["Causative Form"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Causative Form","description":"Practice the causative form pattern in the context of the lesson objective.","grammar":{"meaning":"Make or let someone do an action; the situation determines whether it is compulsion or permission."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
