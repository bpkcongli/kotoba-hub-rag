# main-059

Status peneliti: PENDING. Family: lesson-family:ease-difficulty-and-emotional-signals+while-during-and-in-the-middle.

Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Alasan complexity: Simultan berubah berurutan, tetapi alasan dan negasi membaca pesan benar; perlu menilai hubungan antarklausa.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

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
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nagara"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nagara",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
        "level": 1
      },
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000118"
  },
  "question": {
    "skillCode": "n4_nagara",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I cook while listening to the radio, but I do not read messages at the same time because it is hard to concentrate.",
    "referenceAnswer": "ラジオを聞きながら料理をしますが、集中しにくいので、同時にメッセージは読みません。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ラジオをきいてからりょうりをします。しゅうちゅうしにくいので、りょうりちゅうにメッセージはよみません。",
    "normalizedKanji": "ラジオを聞いてから料理をします。集中しにくいので、料理中にメッセージは読みません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Simultan berubah berurutan, tetapi alasan dan negasi membaca pesan benar; perlu menilai hubungan antarklausa.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Simultan berubah berurutan, tetapi alasan dan negasi membaca pesan benar; perlu menilai hubungan antarklausa.",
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
      "ラジオを聞いてから料理をします。集中しにくいので、料理中にメッセージは読みません。",
      "ラジオをきいてからりょうりをします。しゅうちゅうしにくいので、りょうりちゅうにメッセージはよみません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:en

{"skillCode":"n4_nagara","ALL":"Verb stem + ながら","POLITE":"飲みながら、話しました。","STANDARD":"飲みながら、話した。"}

- Gain usulan 2: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:en

{"canonical":{"grammar":{"pattern":"Nagara","register":"GENERAL","bunproLevel":"N4","structureLines":["Nagara"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Nagara","description":"Practice the nagara pattern in the context of the lesson objective.","grammar":{"meaning":"One person performs two actions at the same time; attach ながら to the verb stem."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
