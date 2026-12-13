# main-019

Status peneliti: PENDING. Family: lesson-family:if-when-and-possible-cases+plans-intentions-and-trying.

Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar menggabungkan syarat cuaca dengan jadwal acara luar ruang tetapi menghilangkan hubungan syarat.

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
        "skillCode": "n4_tara_conditional",
        "title": "Jika atau Ketika dengan たら",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tara_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tara_conditional",
        "summary": "Pelajar menggabungkan syarat cuaca dengan jadwal acara luar ruang tetapi menghilangkan hubungan syarat."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
        "level": 1
      },
      {
        "lessonSlug": "plans-intentions-and-trying",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "ARRANGE_TOKEN",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000038"
  },
  "questionCount": 4,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menggabungkan syarat cuaca dengan jadwal acara luar ruang tetapi menghilangkan hubungan syarat. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n4_tara_conditional",
      "n4_yotei_da"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:id

{"skillCode":"n4_yotei_da","ALL":"Kata kerja bentuk biasa nonlampau + 予定だ / 予定です; kata benda + の予定だ / の予定です. Rencana pada masa lalu: 予定だった / 予定でした.","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:id

{"skillCode":"n4_tara_conditional","ALL":"Bentuk たら dari bentuk lampau biasa ditambah ら: 食べた → 食べたら. Untuk adjektiva い, gunakan 安かったら; untuk nomina atau adjektiva な, gunakan 学生だったら・暇だったら. Hasilnya mengikuti setelah syarat terpenuhi. Pola ini dapat menyatakan kemungkinan pada masa mendatang, ajakan, atau permintaan. Bentuk yang menyerupai lampau tidak otomatis menunjukkan waktu lampau: 明日、暇だったら berarti &quot;jika besok kamu senggang&quot;. Dalam cerita lampau, pola ini juga dapat memperkenalkan sesuatu yang ditemukan setelah kegiatan pertama: 家に帰ったら、手紙がありました。","POLITE":"昼ご飯を食べたら、出かけます。 Letakkan kesopanan pada verba akhir. Pertahankan bentuk biasa 食べたら sebelumnya, bukan menambahkan ら pada 食べました。","STANDARD":"昼ご飯を食べたら、出かける。 Kegiatan makan selesai dahulu, lalu pembicara pergi. Verba akhir 出かける membuat kalimat ini berbentuk biasa."}

- Gain usulan 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:id

{"canonical":{"grammar":{"pattern":"Tara Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["Tara Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Jika atau Ketika dengan たら","description":"Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau.","grammar":{"meaning":"Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:id

{"canonical":{"grammar":{"pattern":"Yotei DA","register":"GENERAL","bunproLevel":"N4","structureLines":["Yotei DA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Rencana dengan 予定だ","description":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ.","grammar":{"meaning":"Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
