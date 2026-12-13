# main-096

Status peneliti: PENDING. Family: lesson-family:ability-and-potential.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/en.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Koto GA Dekiru",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_potential_form",
        "title": "Potential Form",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_potential_form"
    ],
    "masteredSkillCodes": [
      "n4_koto_ga_dekiru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_potential_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000192"
  },
  "note": "I can express ability with dictionary-form verbs and koto ga dekiru. I still make mistakes changing the verb into its potential form. Concentrate on that conjugation."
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
      "n4_koto_ga_dekiru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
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

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Koto GA Dekiru",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_potential_form",
        "title": "Potential Form",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_potential_form"
    ],
    "masteredSkillCodes": [
      "n4_koto_ga_dekiru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_potential_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000193"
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
      "ability-and-potential"
    ],
    "target_skill_codes": [
      "n4_potential_form"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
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
