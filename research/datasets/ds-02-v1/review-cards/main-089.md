# main-089

Status peneliti: PENDING. Family: lesson-family:necessity-prohibition-and-allowance.

Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N4/en.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_nakutemo_ii",
        "title": "Nakutemo II",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nakutemo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nakutemo_ii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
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
    "requestId": "91000000-0000-4000-8000-000000000178"
  },
  "note": "I cannot yet explain that someone does not have to bring a dictionary. Teach me nakutemo ii from the beginning."
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Satu pernyataan kemampuan atau kesulitan eksplisit; evidence langsung.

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

- Gain usulan 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:en

{"skillCode":"n4_nakutemo_ii","ALL":"Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going.","POLITE":"明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです.","STANDARD":"明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required."}

- Gain usulan 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:en

{"canonical":{"grammar":{"pattern":"Nakutemo II","register":"GENERAL","bunproLevel":"N4","structureLines":["Nakutemo II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nakutemo II","description":"Practice the nakutemo ii pattern in the context of the lesson objective.","grammar":{"meaning":"Say that an action is not required or that it is all right not to do it."}},"localized_language":"EN"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_nakutemo_ii",
        "title": "Nakutemo II",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nakutemo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nakutemo_ii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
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
    "requestId": "91000000-0000-4000-8000-000000000179"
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
      "necessity-prohibition-and-allowance"
    ],
    "target_skill_codes": [
      "n4_nakutemo_ii"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:en

{"skillCode":"n4_nakutemo_ii","ALL":"Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going.","POLITE":"明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです.","STANDARD":"明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required."}

- Gain usulan 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:en

{"canonical":{"grammar":{"pattern":"Nakutemo II","register":"GENERAL","bunproLevel":"N4","structureLines":["Nakutemo II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nakutemo II","description":"Practice the nakutemo ii pattern in the context of the lesson objective.","grammar":{"meaning":"Say that an action is not required or that it is all right not to do it."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
