# main-040

Status peneliti: PENDING. Family: lesson-family:necessity-prohibition-and-allowance+requests-and-help-in-context.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Pelajar memisahkan pendaftaran wajib, kehadiran opsional, dan permintaan sopan kepada penyelenggara acara.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_nakereba_naranai",
        "title": "Nakereba Naranai",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_nakutemo_ii",
        "title": "Nakutemo II",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_itadakemasenka",
        "title": "TE Itadakemasenka",
        "lessonSlug": "requests-and-help-in-context",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nakereba_naranai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nakereba_naranai",
        "summary": "The learner separates mandatory registration, optional attendance, and a polite request to an event organizer."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
        "level": 1
      },
      {
        "lessonSlug": "requests-and-help-in-context",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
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
    "requestId": "91000000-0000-4000-8000-000000000080"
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

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar memisahkan pendaftaran wajib, kehadiran opsional, dan permintaan sopan kepada penyelenggara acara. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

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
      "n4_nakereba_naranai",
      "n4_nakutemo_ii",
      "n4_te_itadakemasenka"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:en

{"skillCode":"n4_nakereba_naranai","ALL":"なければならない also means &quot;must&quot; or &quot;have to&quot;. Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations.","POLITE":"名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした.","STANDARD":"名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past."}

- Gain usulan 1: kotobahub:lesson_content_blocks:b410e9aa-4ef9-52fa-8225-4fa7f18f1008:en

{"skillCode":"n4_te_itadakemasenka","ALL":"Verb te-form + いただけませんか. 教える → 教えていただけませんか; 待つ → 待っていただけませんか.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:en

{"skillCode":"n4_nakutemo_ii","ALL":"Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going.","POLITE":"明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです.","STANDARD":"明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required."}

- Gain usulan 2: kotobahub:skills:c6d3d974-850d-5031-8df4-91b7a813756f:en

{"canonical":{"grammar":{"pattern":"TE Itadakemasenka","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Itadakemasenka"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"TE Itadakemasenka","description":"Practice the te itadakemasenka pattern in the context of the lesson objective.","grammar":{"meaning":"Make a polite request for another person's action with the te-form followed by いただけませんか."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:en

{"canonical":{"grammar":{"pattern":"Nakereba Naranai","register":"GENERAL","bunproLevel":"N4","structureLines":["Nakereba Naranai"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nakereba Naranai","description":"Practice the nakereba naranai pattern in the context of the lesson objective.","grammar":{"meaning":"Express an obligation with なければならない, often used in rules and formal writing."}},"localized_language":"EN"}

- Gain usulan 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:en

{"canonical":{"grammar":{"pattern":"Nakutemo II","register":"GENERAL","bunproLevel":"N4","structureLines":["Nakutemo II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nakutemo II","description":"Practice the nakutemo ii pattern in the context of the lesson objective.","grammar":{"meaning":"Say that an action is not required or that it is all right not to do it."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
