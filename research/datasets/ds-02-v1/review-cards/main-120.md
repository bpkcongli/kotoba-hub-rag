# main-120

Status peneliti: PENDING. Family: lesson-family:causative-and-passive.

Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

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
      "n4_causative_form"
    ],
    "masteredSkillCodes": [
      "n4_passive_form"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_causative_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000240"
  },
  "note": "I practise stories about teacher-organised activities. I can form a passive and describe being affected in a new sentence. To say the teacher made a student read aloud, I choose the passive ending and lose who caused the action and who read. My old notebook says the passive-causative chapter was completed, but finishing it did not establish both abilities. Keep passive as comparison and begin with causative participants and form. I need basic accuracy before complicated stories. Do not turn every person or activity in my account into a separate skill claim."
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
      "n4_passive_form"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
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

## recommend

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
      "n4_causative_form"
    ],
    "masteredSkillCodes": [
      "n4_passive_form"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_causative_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000241"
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
      "causative-and-passive"
    ],
    "target_skill_codes": [
      "n4_causative_form"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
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
