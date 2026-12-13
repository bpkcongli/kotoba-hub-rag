# main-100

Status peneliti: PENDING. Family: lesson-family:giving-receiving-core.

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
    "currentUnitSlug": "n4-giving-receiving-and-favors",
    "catalog": [
      {
        "skillCode": "n4_te_kureru",
        "title": "TE Kureru",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_morau",
        "title": "TE Morau",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_morau"
    ],
    "masteredSkillCodes": [
      "n4_te_kureru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_morau",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-receiving-core",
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
    "requestId": "91000000-0000-4000-8000-000000000200"
  },
  "note": "I can describe someone helping me with te kureru. Retelling it with te morau, I mix up the participants. Practise the receiving perspective first."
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
      "n4_te_kureru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:en

{"skillCode":"n4_te_morau","ALL":"Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:en

{"skillCode":"n4_te_kureru","ALL":"Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:en

{"canonical":{"grammar":{"pattern":"TE Kureru","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Kureru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Kureru","description":"Practice the te kureru pattern in the context of the lesson objective.","grammar":{"meaning":"Describe someone doing an action for you or someone close to you with the te-form followed by くれる."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:en

{"canonical":{"grammar":{"pattern":"TE Morau","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Morau","description":"Practice the te morau pattern in the context of the lesson objective.","grammar":{"meaning":"Describe receiving an action or service from someone with the te-form followed by もらう."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-giving-receiving-and-favors",
    "catalog": [
      {
        "skillCode": "n4_te_kureru",
        "title": "TE Kureru",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_morau",
        "title": "TE Morau",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_morau"
    ],
    "masteredSkillCodes": [
      "n4_te_kureru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_morau",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-receiving-core",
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
    "requestId": "91000000-0000-4000-8000-000000000201"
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
      "giving-receiving-core"
    ],
    "target_skill_codes": [
      "n4_te_morau"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:en

{"skillCode":"n4_te_morau","ALL":"Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:en

{"skillCode":"n4_te_kureru","ALL":"Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:en

{"canonical":{"grammar":{"pattern":"TE Kureru","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Kureru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Kureru","description":"Practice the te kureru pattern in the context of the lesson objective.","grammar":{"meaning":"Describe someone doing an action for you or someone close to you with the te-form followed by くれる."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:en

{"canonical":{"grammar":{"pattern":"TE Morau","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Morau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Morau","description":"Practice the te morau pattern in the context of the lesson objective.","grammar":{"meaning":"Describe receiving an action or service from someone with the te-form followed by もらう."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
