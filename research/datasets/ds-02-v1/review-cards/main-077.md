# main-077

Status peneliti: PENDING. Family: lesson-family:becoming-seeming-and-looking+giving-receiving-core.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Alasan complexity: Sato berubah dari pelaku menjadi penerima jasa; evidensial dan batas pengetahuan benar, tetapi peran utama berubah.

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
        "skillCode": "n4_rashii",
        "title": "Rashii",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_kureru",
        "title": "TE Kureru",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_rashii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_rashii",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-seeming-and-looking",
        "level": 1
      },
      {
        "lessonSlug": "giving-receiving-core",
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
    "requestId": "91000000-0000-4000-8000-000000000154"
  },
  "question": {
    "skillCode": "n4_rashii",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Apparently Ms Sato repaired my bicycle for me while I was away. I have not seen the bicycle myself yet.",
    "referenceAnswer": "私が留守の間に、佐藤さんが自転車を直してくれたらしいです。私はその自転車をまだ自分では見ていません。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "わたしがるすのあいだに、さとうさんがじてんしゃをなおしてもらったらしいです。わたしはそのじてんしゃをまだじぶんではみていません。",
    "normalizedKanji": "私が留守の間に、佐藤さんが自転車を直してもらったらしいです。私はその自転車をまだ自分では見ていません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Sato berubah dari pelaku menjadi penerima jasa; evidensial dan batas pengetahuan benar, tetapi peran utama berubah.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Sato berubah dari pelaku menjadi penerima jasa; evidensial dan batas pengetahuan benar, tetapi peran utama berubah.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 49,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 20,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "私が留守の間に、佐藤さんが自転車を直してもらったらしいです。私はその自転車をまだ自分では見ていません。",
      "わたしがるすのあいだに、さとうさんがじてんしゃをなおしてもらったらしいです。わたしはそのじてんしゃをまだじぶんではみていません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:en

{"skillCode":"n4_rashii","ALL":"らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:en

{"canonical":{"grammar":{"pattern":"Rashii","register":"GENERAL","bunproLevel":"N4","structureLines":["Rashii"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rashii","description":"Practice the rashii pattern in the context of the lesson objective.","grammar":{"meaning":"Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
