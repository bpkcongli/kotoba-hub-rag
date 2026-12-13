# main-053

Status peneliti: PENDING. Family: lesson-family:existence-of-things-and-people.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Alasan complexity: Jumlah dan lokasi jelas tetapi ある dan いる tertukar pada dua klausa; perlu pemeriksaan objek hidup dan tidak hidup.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000106"
  },
  "question": {
    "skillCode": "n5_existence_iru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "There are two cats under the desk and one book on the desk.",
    "referenceAnswer": "机の下に猫が二匹います。机の上に本が一冊あります。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "つくえのしたにねこがにひきあります。つくえのうえにほんがいっさついます。",
    "normalizedKanji": "机の下に猫が二匹あります。机の上に本が一冊います。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Jumlah dan lokasi jelas tetapi ある dan いる tertukar pada dua klausa; perlu pemeriksaan objek hidup dan tidak hidup.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Jumlah dan lokasi jelas tetapi ある dan いる tertukar pada dua klausa; perlu pemeriksaan objek hidup dan tidak hidup.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 70,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 60,
      "grammar": 10,
      "naturalness": 0
    },
    "equivalent_submitted_answers": [
      "机の下に猫が二匹あります。机の上に本が一冊います。",
      "つくえのしたにねこがにひきあります。つくえのうえにほんがいっさついます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:en

{"skillCode":"n5_existence_iru","ALL":null,"POLITE":"ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。","STANDARD":"ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。"}

- Gain usulan 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:en

{"canonical":{"grammar":{"pattern":"Existence Iru","register":"GENERAL","bunproLevel":"N5","structureLines":["Existence Iru"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Existence Iru","description":"Use いる for the existence of people and animals.","grammar":{"meaning":"Use いる for the existence of people and animals."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
