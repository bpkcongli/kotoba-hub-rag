# main-080 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Family: lesson-family:after-before-and-order-of-actions. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Baru selesai bergeser baru mulai; urutan membereskan sebelum menelepon balik benar. Perlu menilai tahap dan urutan terpisah.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Baru selesai mencuci menjadi baru mulai mencuci. Fase waktu kejadian utama berubah; anchor meaning20 meskipun urutan membereskan lalu menelepon balik benar.

Catatan ground truth ADR v1:

REVISI: baru selesai mencuci menjadi baru mulai mencuci. Fase waktu kejadian utama berubah; usulkan meaning20/final49, bukan40/79. Urutan membereskan lalu menelepon balik tetap benar.

## Revisi qrels setelah review ADR v2

Status: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.

- evaluate: [kotobahub:skills:2b217cbc-9d86-50e2-918e-4baafa9eaf04:id](../SOURCES.md#source-df1d37630a58795b0587), gain 0 -> 1. Kosakata 後で, bacaan あとで dan arti later/afterwards atau nanti/sesudahnya, membantu mengidentifikasi makna urutan yang menjadi target/pembanding aktual. Definisi kosakata mendukung makna, tetapi bukan aturan lengkap sambungan verba; gain1, bukan gain2. Asal: ADR_V2_REVIEW.

- evaluate: [kotobahub:lesson_content_blocks:16db3644-6fae-5b89-a9f0-822c3a9e1ea9:id](../SOURCES.md#source-353750584c37ca89943f), gain 0 -> 1. Bagian 後で menjelaskan atau memperagakan makna nanti/sesudahnya, setara dengan dukungan leksikal yang dikoreksi ADR. Mendukung identifikasi makna urutan, tanpa menggantikan aturan lengkap verba lampau + 後で atau pembeda たところだ. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

- evaluate: [kotobahub:lesson_content_blocks:3aa9fccc-1569-58e6-bc2d-fa3856439206:id](../SOURCES.md#source-3718a96ee7bf526683bd), gain 0 -> 1. Bagian 後で menjelaskan atau memperagakan makna nanti/sesudahnya, setara dengan dukungan leksikal yang dikoreksi ADR. Mendukung identifikasi makna urutan, tanpa menggantikan aturan lengkap verba lampau + 後で atau pembeda たところだ. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_ta_tokoro_da",
        "title": "Baru Saja Selesai",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_atode",
        "title": "Sesudah dengan あとで",
        "lessonSlug": "after-before-and-order-of-actions",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ta_tokoro_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_ta_tokoro_da",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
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
    "requestId": "91000000-0000-4000-8000-000000000160"
  },
  "question": {
    "skillCode": "n4_ta_tokoro_da",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya baru selesai mencuci piring ketika telepon masuk. Saya menelepon balik setelah membereskan piring.",
    "referenceAnswer": "ちょうど皿を洗い終わったところで、電話がかかってきました。皿を片付けた後で、折り返し電話しました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ちょうどさらをあらいはじめたところで、でんわがかかってきました。さらをかたづけたあとで、おりかえしでんわしました。",
    "normalizedKanji": "ちょうど皿を洗い始めたところで、電話がかかってきました。皿を片付けた後で、折り返し電話しました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Baru selesai mencuci menjadi baru mulai mencuci. Fase waktu kejadian utama berubah; anchor meaning20 meskipun urutan membereskan lalu menelepon balik benar. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Baru selesai mencuci menjadi baru mulai mencuci. Fase waktu kejadian utama berubah; anchor meaning20 meskipun urutan membereskan lalu menelepon balik benar.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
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
      "ちょうど皿を洗い始めたところで、電話がかかってきました。皿を片付けた後で、折り返し電話しました。",
      "ちょうどさらをあらいはじめたところで、でんわがかかってきました。さらをかたづけたあとで、おりかえしでんわしました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

20 sumber dari 2 chunk eligible; 14 gain positif dan 6 gain 0. V1: 2 judgment; v2: 20. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:16db3644-6fae-5b89-a9f0-822c3a9e1ea9:id

Revisi qrels v2, menunggu review ulang peneliti. Bagian 後で menjelaskan atau memperagakan makna nanti/sesudahnya, setara dengan dukungan leksikal yang dikoreksi ADR. Mendukung identifikasi makna urutan, tanpa menggantikan aturan lengkap verba lampau + 後で atau pembeda たところだ.

Sumber ID, lesson after-before-and-order-of-actions; checksum bb2b6e072f6f388054f466e39028b41bee7b18f9eacfa5b55249e9b75b065550. [Katalog sumber](../SOURCES.md#source-353750584c37ca89943f).

```json
{
  "japaneseSentence": "<p>今は忙しいです。後で電話します。</p>",
  "translation": "<p>Sekarang saya sibuk. Saya akan menelepon nanti.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3aa9fccc-1569-58e6-bc2d-fa3856439206:id

Revisi qrels v2, menunggu review ulang peneliti. Bagian 後で menjelaskan atau memperagakan makna nanti/sesudahnya, setara dengan dukungan leksikal yang dikoreksi ADR. Mendukung identifikasi makna urutan, tanpa menggantikan aturan lengkap verba lampau + 後で atau pembeda たところだ.

Sumber ID, lesson after-before-and-order-of-actions; checksum f85d41545f69083124a7f48888e62ef5d2aa234abd70e20c9c2e4ae85aebeab8. [Katalog sumber](../SOURCES.md#source-3718a96ee7bf526683bd).

```json
{
  "body": "<p>Jika digunakan sendiri, 後で, dibaca あとで, berarti nanti. Titik waktunya dipahami dari konteks; waktunya tidak disebutkan secara pasti. 最後, dibaca さいご, berarti akhir atau bagian terakhir. Gunakan 最後に untuk memperkenalkan langkah terakhir: kata bendanya adalah 最後 dan に menghubungkannya dengan petunjuk.</p>",
  "title": "Nanti dan langkah terakhir"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3ff8ea53-c587-52a0-a038-9ba3c0182df6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Contoh Jepang memperagakan n4_ta_tokoro_da. Isi yang ditinjau: 今、宿題が終わったところです。

Sumber ID, lesson after-before-and-order-of-actions; checksum af39a44e31e3fc9ca5c82a70f2480ebaba3e2f7339855ae9806af8315593c398. [Katalog sumber](../SOURCES.md#source-1d1051012dcb4b615a8c).

```json
{
  "japaneseSentence": "<p>今、宿題が終わったところです。</p>",
  "translation": "<p>Saya baru saja menyelesaikan pekerjaan rumah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f1c2727-6434-5105-9794-3d411b41f003:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_atode, n4_ta_tokoro_da: Put actions in order. Uraian membahas n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.

Sumber ID, lesson after-before-and-order-of-actions; checksum 0b2b250c6b4c5da6c4ce167df69c12a9d9ed188a49b35a9ce03b36644bb3bb32. [Katalog sumber](../SOURCES.md#source-d14fa4322ed67414c5e1).

```json
{
  "body": "<p>Jelaskan kegiatan pertama, kegiatan berikutnya, dan kegiatan yang akan dilakukan nanti. Bedakan kegiatan setelah kegiatan lain dengan kegiatan yang baru saja selesai. Gunakan まず・次に・後で・最後に untuk membantu pendengar mengikuti urutannya.</p>",
  "title": "Urutkan kegiatan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_atode: Aturan bentuk untuk n4_atode: Verbた + 後で / Noun + の後で 食べた後で、出かけます。 食べた後で、出かける。

Sumber ID, lesson after-before-and-order-of-actions; checksum 1057cff9168f30c5b4b9854fa40bc328adf1ca313f9b2b717c5fd3e3d00d1f1d. [Katalog sumber](../SOURCES.md#source-8459d748dd1efae6a823).

```json
{
  "skillCode": "n4_atode",
  "ALL": "<p>Kata kerja bentukた + 後で / Kata benda + の後で</p>",
  "POLITE": "<p>食べた後で、出かけます。</p>",
  "STANDARD": "<p>食べた後で、出かける。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6f76d5ef-86b0-5b73-9b92-3ed244ef28b3:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan urutan setelah tindakan tanpa mewajibkan kejadian berikutnya langsung berlangsung. Teks Setelah melakukan sesuatu: Gunakan kata kerja bentukた + 後で untuk setelah melakukan sesuatu. Kegiatan yang lebih awal memakai bentuk lampau biasa, meskipun kedua kegiatan masih akan dilakukan. Untuk kata benda, gunakan kata benda + の後で. Pola ini menyatakan urutan tanpa mengharuskan kegiatan berikutnya langsung dilakukan. Jadikan kata kerja akhir sopan, alih-alih memakai ました sebelum 後で. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson after-before-and-order-of-actions; checksum 735e21a379fe42a72546506827b58c1ae4db7235f2630f836713bbf12fa658e2. [Katalog sumber](../SOURCES.md#source-404249da3a02aaf7f4d3).

```json
{
  "body": "<p>Gunakan kata kerja bentukた + 後で untuk setelah melakukan sesuatu. Kegiatan yang lebih awal memakai bentuk lampau biasa, meskipun kedua kegiatan masih akan dilakukan. Untuk kata benda, gunakan kata benda + の後で. Pola ini menyatakan urutan tanpa mengharuskan kegiatan berikutnya langsung dilakukan. Jadikan kata kerja akhir sopan, alih-alih memakai ました sebelum 後で.</p>",
  "title": "Setelah melakukan sesuatu"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:73805fcc-4d6a-52a1-95df-ae5aa769f9cd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_atode, n4_ta_tokoro_da: Check the time relationship. Uraian membahas n5_before_mae_ni, n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.

Sumber ID, lesson after-before-and-order-of-actions; checksum e6c29e19a75cc0aacc63ba2c141c99e57558f4f65dd673d7e7eb1c6bdd4c7ebe. [Katalog sumber](../SOURCES.md#source-44e8f88a8d7455c74e94).

```json
{
  "body": "<p>Untuk suatu urutan, tentukan kegiatan yang lebih dahulu. Untuk kabar terbaru, periksa apakah kegiatannya baru saja selesai. Ungkapan sebelum, 前に, merupakan prasyarat N5: kata kerja bentuk kamus + 前に berbeda dengan kata kerja bentuk lampau + 後で. Tata bahasa baru pada lesson ini mencakup setelah dan baru saja selesai.</p>",
  "title": "Periksa hubungan waktunya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:768e0f95-dfd2-53c4-913e-8ec3d546f55a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan baru selesai pada titik acuan dari hubungan urutan 後で. Teks Baru saja selesai: Gunakan kata kerja bentukた + ところだ untuk menyampaikan bahwa kegiatan selesai sesaat yang lalu. 今、宿題が終わったところです menyatakan saat tepat setelah kegiatan selesai. Sebagai perbandingan, 宿題が終わった後で、テレビを見ます menempatkan menonton TV setelah pekerjaan rumah selesai tanpa menyatakan bahwa pekerjaan rumah baru saja selesai sekarang. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson after-before-and-order-of-actions; checksum 771252c0391ed2f34560f20c3bdefe11751e19be2e01676d00c175fb1ef37526. [Katalog sumber](../SOURCES.md#source-ca37e4a47b9f3cb78beb).

```json
{
  "body": "<p>Gunakan kata kerja bentukた + ところだ untuk menyampaikan bahwa kegiatan selesai sesaat yang lalu. 今、宿題が終わったところです menyatakan saat tepat setelah kegiatan selesai. Sebagai perbandingan, 宿題が終わった後で、テレビを見ます menempatkan menonton TV setelah pekerjaan rumah selesai tanpa menyatakan bahwa pekerjaan rumah baru saja selesai sekarang.</p>",
  "title": "Baru saja selesai"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8e9e6ba3-2362-5424-8e9f-efc28abe5c7d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_atode: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 授業の後で、図書館に行きます。

Sumber ID, lesson after-before-and-order-of-actions; checksum b5fef3caf2019c6734b27995a3c3ae7f2eb62719fd6683d0394ea3681727b5c6. [Katalog sumber](../SOURCES.md#source-82c829020511ecc3fef8).

```json
{
  "japaneseSentence": "<p>授業の後で、図書館に行きます。</p>",
  "translation": "<p>Setelah kelas, saya akan pergi ke perpustakaan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:93a469c4-f8c9-52bc-be5c-e1ccd34967e7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_atode: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 駅に着いた後で、友達に電話しました。

Sumber ID, lesson after-before-and-order-of-actions; checksum 3de65986461b5c133e75b128463a8acd30a7edd7c0349c64bf79370398d7579f. [Katalog sumber](../SOURCES.md#source-4717cf3ecd50df9a3c75).

```json
{
  "japaneseSentence": "<p>駅に着いた後で、友達に電話しました。</p>",
  "translation": "<p>Setelah tiba di stasiun, saya menelepon teman.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentukた + ところです 着いたところです | Kata kerja bentukた + ところだ 着いたところだ Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson after-before-and-order-of-actions; checksum 2be2467958d90f2a5a72053280f45af369d1753cf9aec6c5cd30bd2ada558e84. [Katalog sumber](../SOURCES.md#source-ed17098816648627088e).

```json
{
  "skillCode": "n4_ta_tokoro_da",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentukた + ところです<br>着いたところです</p>",
  "STANDARD": "<p>Kata kerja bentukた + ところだ<br>着いたところだ</p>"
}
```

##### Gain 1: kotobahub:skills:2b217cbc-9d86-50e2-918e-4baafa9eaf04:id

Revisi qrels v2, menunggu review ulang peneliti. Kosakata 後で, bacaan あとで dan arti later/afterwards atau nanti/sesudahnya, membantu mengidentifikasi makna urutan yang menjadi target/pembanding aktual. Definisi kosakata mendukung makna, tetapi bukan aturan lengkap sambungan verba; gain1, bukan gain2.

Sumber ID, lesson after-before-and-order-of-actions; checksum 62e82572566375afa96bf59d6aeb1dff0687fba51dd0989073b5662f48b94ad5. [Katalog sumber](../SOURCES.md#source-df1d37630a58795b0587).

```json
{
  "canonical": {
    "vocabulary": {
      "fields": [],
      "readings": [
        "あとで"
      ],
      "priorityTags": [],
      "partsOfSpeech": [
        "expressions (phrases, clauses, etc.)",
        "adverb (fukushi)"
      ],
      "primarySpelling": "後で",
      "alternateSpellings": [],
      "jlptSignalCandidates": []
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "後で",
    "description": "Kenali kosakata 後で beserta arti inti dan cara membacanya.",
    "vocabulary": {
      "glosses": [
        "nanti",
        "sesudahnya"
      ]
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_atode menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Atode: After an action or event, using verbた + あとで or nounのあとで.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson after-before-and-order-of-actions; checksum beb13625d7f3d47e55a379b0afdb3733b4d21463acdede5139eaff71af1a99b3. [Katalog sumber](../SOURCES.md#source-6f9a204bc32d5590ddd6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Atode",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Atode"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sesudah dengan あとで",
    "description": "Sesudah tindakan atau kejadian, memakai kata kerja bentukた + あとで atau kata bendaのあとで.",
    "grammar": {
      "meaning": "Sesudah tindakan atau kejadian, memakai kata kerja bentukた + あとで atau kata bendaのあとで."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson after-before-and-order-of-actions; checksum 69a4e5f260b0777a83ba2b8968697b38a5c28d293a06c5fed4051e9929c89fe4. [Katalog sumber](../SOURCES.md#source-be54f8bb28f2b3e07677).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TA Tokoro DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TA Tokoro DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Baru Saja Selesai",
    "description": "Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ.",
    "grammar": {
      "meaning": "Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:4df90d54-fcc7-57d9-8770-b04c46bf8a3c:id](../SOURCES.md#source-8533ba95963f679e3c59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: 最後に、名前を書いてください。 |
| [kotobahub:lesson_content_blocks:7fdd5ed2-b2dd-5f50-9845-29cf0e1d6aa0:id](../SOURCES.md#source-5759aac0939d1ca24ffd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: First, then next. Penjelasan makna/pemakaian kosakata: まず, also written 先ず and read まず, means first or to begin with. It introduces the first step, rather than a ranking. 次に, read つぎに, introduces the next step and connects it to the one already described. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc01dd1c-0fb9-5dd9-b513-6b1b42c0d6ae:id](../SOURCES.md#source-e5f1e4b673153f0b8444) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: まず、旅行の日を決めます。次に、ホテルを予約します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:skills:2de74dbb-2342-576d-8727-7dd20e773b4a:id](../SOURCES.md#source-8741b3a8e8e73f279ca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_mazu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 先ず: first (of all); firstly; to begin with. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d860fc02-1fb1-5da5-99bb-0168e72c0e2f:id](../SOURCES.md#source-03f2a0cd417c6a3079da) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_saigo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 最後: end; conclusion; last. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f208bee4-2f16-5880-a7ce-3c6b4cd7527e:id](../SOURCES.md#source-1cec18e350d601f5c210) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_tsugini, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 次に: next; then; after that. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-011/016 (v1–v4) menilai tujuan pergi atau interval jam dari–sampai; urutan, fase, atau status tindakan di sini memiliki proposisi baru, bukan hanya pergantian nama pada interval pilot. Family lesson-family:after-before-and-order-of-actions tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-080 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
