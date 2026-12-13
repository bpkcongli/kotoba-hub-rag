# main-079

Status peneliti: PENDING. Family: lesson-family:causative-and-passive.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Pemberi perintah dan pekerja tertukar pada klausa kausatif; penerima pujian pada pasif benar. Peran dan waktu harus ditelusuri.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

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
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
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
    "requestId": "91000000-0000-4000-8000-000000000158"
  },
  "question": {
    "skillCode": "n4_passive_form",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Yesterday my manager made me work overtime, but today I was praised for finishing the report.",
    "referenceAnswer": "昨日は上司が私に残業させましたが、今日は私はレポートを仕上げて褒められました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "きのうはわたしがじょうしにざんぎょうさせましたが、きょうはわたしはレポートをしあげてほめられました。",
    "normalizedKanji": "昨日は私が上司に残業させましたが、今日は私はレポートを仕上げて褒められました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Pemberi perintah dan pekerja tertukar pada klausa kausatif; penerima pujian pada pasif benar. Peran dan waktu harus ditelusuri.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pemberi perintah dan pekerja tertukar pada klausa kausatif; penerima pujian pada pasif benar. Peran dan waktu harus ditelusuri.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 79,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 40,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "昨日は私が上司に残業させましたが、今日は私はレポートを仕上げて褒められました。",
      "きのうはわたしがじょうしにざんぎょうさせましたが、きょうはわたしはレポートをしあげてほめられました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:64d4a6a4-e101-5457-8f36-65fe1eea7ecf:en

{"skillCode":"n4_passive_form","ALL":"For a godan verb, change the final u-row sound to its a-row counterpart and add れる: 読む → 読まれる. A final う becomes われる: 買う → 買われる. For an ichidan verb, replace る with られる: 食べる → 食べられる. The irregular forms are する → される and 来る → 来られる（こられる）. These forms then conjugate as ichidan verbs.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:b5cac2aa-0a05-5a42-a3e7-36c9a5e9697a:en

{"canonical":{"grammar":{"pattern":"Passive Form","register":"GENERAL","bunproLevel":"N4","structureLines":["Passive Form"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Passive Form","description":"Practice the passive form pattern in the context of the lesson objective.","grammar":{"meaning":"Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
