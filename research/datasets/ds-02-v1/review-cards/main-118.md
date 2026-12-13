# main-118

Status peneliti: PENDING. Family: lesson-family:ease-difficulty-and-emotional-signals.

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
        "skillCode": "n4_yasui",
        "title": "Yasui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nikui"
    ],
    "masteredSkillCodes": [
      "n4_yasui"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_nikui",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000236"
  },
  "note": "I am comparing tools for a club. I can form yasui with a verb stem to describe an easy-to-write-with pen. For a difficult tool I add a general word for difficult after the whole verb instead of nikui. My old sheet marked both mastered because they shared a chapter, but that rating was too generous. Use my current description and teach nikui first. Tool prices are context; I want grammar practice, not shopping advice. Knowing an easy action does not establish the contrasting difficult-action form, and I want basic construction before harder comparisons."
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
      "n4_yasui"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:en

{"skillCode":"n4_yasui","ALL":"Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:en

{"skillCode":"n4_nikui","ALL":"Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:en

{"canonical":{"grammar":{"pattern":"Nikui","register":"GENERAL","bunproLevel":"N4","structureLines":["Nikui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nikui","description":"Practice the nikui pattern in the context of the lesson objective.","grammar":{"meaning":"Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:en

{"canonical":{"grammar":{"pattern":"Yasui","register":"GENERAL","bunproLevel":"N4","structureLines":["Yasui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Yasui","description":"Practice the yasui pattern in the context of the lesson objective.","grammar":{"meaning":"Verb stem + やすい describes ease or a tendency for an event to happen."}},"localized_language":"EN"}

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
        "skillCode": "n4_yasui",
        "title": "Yasui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nikui"
    ],
    "masteredSkillCodes": [
      "n4_yasui"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_nikui",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000237"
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
      "ease-difficulty-and-emotional-signals"
    ],
    "target_skill_codes": [
      "n4_nikui"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:en

{"skillCode":"n4_yasui","ALL":"Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:en

{"skillCode":"n4_nikui","ALL":"Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:en

{"canonical":{"grammar":{"pattern":"Nikui","register":"GENERAL","bunproLevel":"N4","structureLines":["Nikui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nikui","description":"Practice the nikui pattern in the context of the lesson objective.","grammar":{"meaning":"Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:en

{"canonical":{"grammar":{"pattern":"Yasui","register":"GENERAL","bunproLevel":"N4","structureLines":["Yasui"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Yasui","description":"Practice the yasui pattern in the context of the lesson objective.","grammar":{"meaning":"Verb stem + やすい describes ease or a tendency for an event to happen."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
