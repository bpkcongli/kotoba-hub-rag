# main-098

Status peneliti: PENDING. Family: lesson-family:while-during-and-in-the-middle.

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
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_nagara",
        "title": "Nagara",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiru_aida_ni",
        "title": "Teiru Aida NI",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiru_aida_ni"
    ],
    "masteredSkillCodes": [
      "n4_nagara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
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
    "requestId": "91000000-0000-4000-8000-000000000196"
  },
  "note": "I can use nagara for one person listening to music while studying. I struggle with another event during an activity, especially with a different actor. Focus on te iru aida ni."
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
      "n4_nagara"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:en

{"skillCode":"n4_teiru_aida_ni","ALL":"Verbている + 間に","POLITE":"寝ている間に、夕飯を作りました。","STANDARD":"寝ている間に、夕飯を作った。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:en

{"skillCode":"n4_nagara","ALL":"Verb stem + ながら","POLITE":"飲みながら、話しました。","STANDARD":"飲みながら、話した。"}

- Gain usulan 2: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:en

{"canonical":{"grammar":{"pattern":"Nagara","register":"GENERAL","bunproLevel":"N4","structureLines":["Nagara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nagara","description":"Practice the nagara pattern in the context of the lesson objective.","grammar":{"meaning":"One person performs two actions at the same time; attach ながら to the verb stem."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:en

{"canonical":{"grammar":{"pattern":"Teiru Aida NI","register":"GENERAL","bunproLevel":"N4","structureLines":["Teiru Aida NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Teiru Aida NI","description":"Practice the teiru aida ni pattern in the context of the lesson objective.","grammar":{"meaning":"An event occurs within the duration of another ongoing action, using ている間に."}},"localized_language":"EN"}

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
        "skillCode": "n4_nagara",
        "title": "Nagara",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiru_aida_ni",
        "title": "Teiru Aida NI",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiru_aida_ni"
    ],
    "masteredSkillCodes": [
      "n4_nagara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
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
    "requestId": "91000000-0000-4000-8000-000000000197"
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
      "while-during-and-in-the-middle"
    ],
    "target_skill_codes": [
      "n4_teiru_aida_ni"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:en

{"skillCode":"n4_teiru_aida_ni","ALL":"Verbている + 間に","POLITE":"寝ている間に、夕飯を作りました。","STANDARD":"寝ている間に、夕飯を作った。"}

- Gain usulan 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:en

{"skillCode":"n4_nagara","ALL":"Verb stem + ながら","POLITE":"飲みながら、話しました。","STANDARD":"飲みながら、話した。"}

- Gain usulan 2: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:en

{"canonical":{"grammar":{"pattern":"Nagara","register":"GENERAL","bunproLevel":"N4","structureLines":["Nagara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nagara","description":"Practice the nagara pattern in the context of the lesson objective.","grammar":{"meaning":"One person performs two actions at the same time; attach ながら to the verb stem."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:en

{"canonical":{"grammar":{"pattern":"Teiru Aida NI","register":"GENERAL","bunproLevel":"N4","structureLines":["Teiru Aida NI"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Teiru Aida NI","description":"Practice the teiru aida ni pattern in the context of the lesson objective.","grammar":{"meaning":"An event occurs within the duration of another ongoing action, using ている間に."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
