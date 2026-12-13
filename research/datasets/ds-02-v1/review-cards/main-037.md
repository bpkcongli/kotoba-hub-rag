# main-037

Status peneliti: PENDING. Family: lesson-family:advice-wishes-and-regret+gratitude-and-unintended-outcome.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar membedakan kesalahan tak disengaja, rasa lega setelah bertindak, dan penyesalan atas tindakan yang tidak dilakukan.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-giving-receiving-and-favors",
    "catalog": [
      {
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_yokatta",
        "title": "Syukur atau Lega dengan てよかった",
        "lessonSlug": "advice-wishes-and-regret",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_ba_yokatta",
        "title": "Penyesalan dengan ばよかった",
        "lessonSlug": "advice-wishes-and-regret",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_shimau"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_te_shimau",
        "summary": "Pelajar membedakan kesalahan tak disengaja, rasa lega setelah bertindak, dan penyesalan atas tindakan yang tidak dilakukan."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
        "level": 1
      },
      {
        "lessonSlug": "advice-wishes-and-regret",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000074"
  },
  "questionCount": 18,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar membedakan kesalahan tak disengaja, rasa lega setelah bertindak, dan penyesalan atas tindakan yang tidak dilakukan. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 18,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_te_shimau",
      "n4_te_yokatta",
      "n4_ba_yokatta"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:id

{"skillCode":"n4_te_shimau","ALL":"Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:adb02020-bb33-5887-99f5-f5fc9ac223cd:id

{"skillCode":"n4_ba_yokatta","ALL":"Verbaば + よかった melihat kembali pilihan lain yang kini diharapkan pembicara telah terjadi. Pola ini sering menyatakan penyesalan: seharusnya aku melakukannya, atau andai aku sudah melakukannya.Verba negatifば + よかった menyatakan penyesalan karena melakukan sesuatu: andai aku tidak melakukannya. Bentuk pengandaian negatif memakai なければ: 行く → 行かなければよかった.Kejadian pada bagian pengandaian adalah pilihan lain yang lebih diharapkan. Bacalah konteks untuk mengenali kejadian yang benar-benar berlangsung.","POLITE":"昨日、傘を持っていけばよかったです。Andai kemarin saya membawa payung.","STANDARD":"道を間違えた。出る前に地図を見ればよかった。Aku salah jalan. Seharusnya aku melihat peta sebelum berangkat.あの話をしなければよかった。Andai aku tidak membicarakan hal itu."}

- Gain usulan 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:id

{"skillCode":"n4_te_shimau","ALL":"～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:ff5cf227-70ab-552a-8af0-afc78ca87dc6:id

{"skillCode":"n4_te_yokatta","ALL":"Verbaて + よかった menyatakan rasa senang atau lega atas tindakan maupun kejadian nyata: aku senang hal itu terjadi. Akhiran lampau pada よかった menilai pengalaman tersebut.Untuk rasa lega bahwa sesuatu tidak terjadi, gunakan なくてよかった atau ないでよかった, sesuai kalimatnya. Misalnya, 忘れなくてよかった berarti merasa lega karena tidak lupa.Untuk adjektivaい, hilangkan い terakhir lalu tambahkan くて sebelum よかった. Untuk nomina atau adjektivaな, gunakan で sebelum よかった: 安くてよかった, 休みでよかった.","POLITE":"この授業を受けてよかったです。Saya senang telah mengikuti kelas ini.","STANDARD":"友達に会えてよかった。Aku senang bisa bertemu temanku.鍵をなくさなくてよかった。Aku lega tidak kehilangan kunci."}

- Gain usulan 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:id

{"canonical":{"grammar":{"pattern":"TE Shimau","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Shimau"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hasil Tindakan dengan てしまう","description":"Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan.","grammar":{"meaning":"Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:84978d4b-1b19-535f-8fc6-3b15e3f0aeff:id

{"canonical":{"grammar":{"pattern":"TE Yokatta","register":"GENERAL","bunproLevel":"N4","structureLines":["TE Yokatta"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Syukur atau Lega dengan てよかった","description":"Menyatakan rasa senang atau lega atas hal yang benar-benar terjadi, memakai てよかった atau bentuk negatifnya.","grammar":{"meaning":"Menyatakan rasa senang atau lega atas hal yang benar-benar terjadi, memakai てよかった atau bentuk negatifnya."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:f0356825-4542-5164-9bf6-efd4dd38e3a3:id

{"canonical":{"grammar":{"pattern":"BA Yokatta","register":"GENERAL","bunproLevel":"N4","structureLines":["BA Yokatta"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Penyesalan dengan ばよかった","description":"Menyesali pilihan lampau dengan menyatakan akan lebih baik jika tindakan dilakukan atau tidak dilakukan.","grammar":{"meaning":"Menyesali pilihan lampau dengan menyatakan akan lebih baik jika tindakan dilakukan atau tidak dilakukan."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
