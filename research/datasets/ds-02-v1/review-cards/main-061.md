# main-061

Status peneliti: PENDING. Family: lesson-family:requests-permission-and-prohibition.

Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Alasan complexity: Can/bisa dapat berarti izin atau kemampuan; pembacaan izin sah tanpa konteks pembatas. Jangan memaksakan satu arti referensi.

Primary: CANDIDATE_PENDING_FREEZE.

## evaluate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Izin dengan てもいい",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_permission_te_mo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_permission_te_mo_ii",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000122"
  },
  "question": {
    "skillCode": "n5_permission_te_mo_ii",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Kamu bisa duduk di sini.",
    "referenceAnswer": "ここに座ってもいいです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ここにすわってもいいです。",
    "normalizedKanji": "ここに座ってもいいです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Can/bisa dapat berarti izin atau kemampuan; pembacaan izin sah tanpa konteks pembatas. Jangan memaksakan satu arti referensi.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "evaluate",
  "requirements": [
    "Can/bisa dapat berarti izin atau kemampuan; pembacaan izin sah tanpa konteks pembatas. Jangan memaksakan satu arti referensi.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 100,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "ここに座ってもいいです。",
      "ここにすわってもいいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:id

{"skillCode":"n5_permission_te_mo_ii","ALL":null,"POLITE":"Memberi izin: bentuk te kata kerja + もいいですMeminta izin: bentuk te kata kerja + もいいですか","STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:id

{"skillCode":"n5_permission_te_mo_ii","ALL":"Bentuk te kata kerja + もいい","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:id

{"canonical":{"grammar":{"pattern":"Permission TE MO II","register":"GENERAL","bunproLevel":"N5","structureLines":["Permission TE MO II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Izin dengan てもいい","description":"Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan.","grammar":{"meaning":"Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
