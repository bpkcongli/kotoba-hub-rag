# main-075

Status peneliti: PENDING. Family: lesson-family:likes-dislikes-skill-and-comparison.

Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Alasan complexity: Pasangan merah-biru terbalik, superlatif hijau benar; hubungan tiga objek harus dinilai secara terpadu.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_yori_no_hou_ga",
        "title": "Yori NO Hou GA",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_naka_de_ichiban",
        "title": "Naka DE Ichiban",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_yori_no_hou_ga"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_yori_no_hou_ga",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "likes-dislikes-skill-and-comparison",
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
    "requestId": "91000000-0000-4000-8000-000000000150"
  },
  "question": {
    "skillCode": "n5_yori_no_hou_ga",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "The red bag is cheaper than the blue bag, but the green bag is the cheapest of the three.",
    "referenceAnswer": "青いかばんより赤いかばんのほうが安いです。でも、三つのかばんの中で緑のかばんが一番安いです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "あかいかばんよりあおいかばんのほうがやすいです。でも、みっつのかばんのなかでみどりのかばんがいちばんやすいです。",
    "normalizedKanji": "赤いかばんより青いかばんのほうが安いです。でも、三つのかばんの中で緑のかばんが一番安いです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Pasangan merah-biru terbalik, superlatif hijau benar; hubungan tiga objek harus dinilai secara terpadu.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pasangan merah-biru terbalik, superlatif hijau benar; hubungan tiga objek harus dinilai secara terpadu.",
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
      "赤いかばんより青いかばんのほうが安いです。でも、三つのかばんの中で緑のかばんが一番安いです。",
      "あかいかばんよりあおいかばんのほうがやすいです。でも、みっつのかばんのなかでみどりのかばんがいちばんやすいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:5692d0f1-17a9-56f6-8f31-609d896604ef:en

{"skillCode":"n5_yori_no_hou_ga","ALL":"AよりBのほうが followed by an adjective says that B has more of that quality than A. バスより電車のほうが速いです means “The train is faster than the bus.” You can also put B first: 電車のほうがバスより速いです. より marks the comparison standard; のほうが marks the side with more of the stated quality. 高い compares height or price in context, not general superiority.","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:1c2a793d-a115-51c5-9efb-60b239a8dca4:en

{"canonical":{"grammar":{"pattern":"Yori NO Hou GA","register":"GENERAL","bunproLevel":"N5","structureLines":["Yori NO Hou GA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Yori NO Hou GA","description":"Practice the yori no hou ga pattern in the context of the lesson objective.","grammar":{"meaning":"Compare two things using AよりBのほうが followed by a description of B."}},"localized_language":"EN"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
