# main-119 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/id.

Family: lesson-family:after-before-and-order-of-actions+gratitude-and-unintended-outcome. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Ta tokoro baru selesai didukung. Te shimau untuk penyesalan/penyelesaian penuh tetap weak; tidak semua selesai harus bermakna menyesal.

## normalize: input runtime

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
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_shimau"
    ],
    "masteredSkillCodes": [
      "n4_ta_tokoro_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_shimau",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
        "level": 3
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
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
    "requestId": "91000000-0000-4000-8000-000000000238"
  },
  "note": "Saya menulis pesan tentang pekerjaan baru selesai dan kesalahan yang disesali. Saya bisa memakai ta tokoro da untuk tugas yang baru selesai. Setelah tak sengaja menghapus berkas atau menghabiskan camilan sebelum tamu tiba, saya belum alami memakai te shimau. Saya mengulang pola baru selesai saat bermaksud menyesal atau habis seluruhnya. Ajarkan te shimau dahulu. Tidak semua tindakan selesai disesali: pertahankan beda kebaruan, penyelesaian penuh, dan penyesalan daripada menyamakan semua ungkapan selesai. Kemampuan ta tokoro da tetap ada, sedangkan pola lain perlu pengulangan dasar."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Ta tokoro baru selesai didukung. Te shimau untuk penyesalan/penyelesaian penuh tetap weak; tidak semua selesai harus bermakna menyesal.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_ta_tokoro_da"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

92 sumber dari 10 chunk eligible; 34 gain positif dan 58 gain 0. V1: 5 judgment; v2: 92. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Aturan bentuk untuk n4_te_shimau: Verb-て／で + しまう. Polite: ～てしまいます. Past: ～てしまった／～てしまいました. Preserve the verb's て／で form: 食べてしまう; 飲んでしまう.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum c00a90ec9ebe11378d55ee8697130431e6411f7c20534cb1ce011e382417546d. [Katalog sumber](../SOURCES.md#source-3d656b56b82f28210fc6).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>Verb-て／で + しまう. Polite: ～てしまいます. Past: ～てしまった／～てしまいました. Preserve the verb's て／で form: 食べてしまう; 飲んでしまう.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 1172e16927b0cfd05c9d7c6ed55661f6aa8271fc59d64ab758d8c5031e35be2a. [Katalog sumber](../SOURCES.md#source-a24b1de8f3fa6aa54edd).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:08f81906-75b9-5a21-bb49-e73f15b35667:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: An unwanted or unintended result. Uraian membahas n4_te_shimau. Isi yang ditinjau: Verb-て + しまう can present an action as unfortunate, unintended, or something the speaker regrets. Put tense and politeness on しまう: 忘れてしまいました describes something that has already happened. The feeling comes from the situation as well as the form; てしまう does not always mean that the action was accidental.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum b682fe9d06150b459e266049bb78d2280ecf14690e41cfe119d4cae8180633df. [Katalog sumber](../SOURCES.md#source-2b5a94126597b491f1b3).

```json
{
  "body": "<p>Verb-て + しまう can present an action as unfortunate, unintended, or something the speaker regrets. Put tense and politeness on しまう: 忘れてしまいました describes something that has already happened. The feeling comes from the situation as well as the form; てしまう does not always mean that the action was accidental.</p>",
  "title": "An unwanted or unintended result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:08f81906-75b9-5a21-bb49-e73f15b35667:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan hasil yang disayangkan/tidak disengaja tanpa menyatakan semua てしまう selalu berarti tidak sengaja. Teks Hasil yang tidak diinginkan atau tidak disengaja: Kata kerja bentuk て + しまう dapat menyampaikan tindakan yang disayangkan, tidak disengaja, atau disesali pembicara. Letakkan penanda waktu dan kesopanan pada しまう: 忘れてしまいました menyatakan kejadian yang sudah terjadi. Nuansanya ditentukan oleh situasi sekaligus bentuknya; てしまう tidak selalu berarti bahwa tindakannya tidak disengaja. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 9d07fd84aa1025e6b8af6302a07d1509e22b41ae0a09258e0bc62684afd32595. [Katalog sumber](../SOURCES.md#source-283bc29c0a355e78c72f).

```json
{
  "body": "<p>Kata kerja bentuk て + しまう dapat menyampaikan tindakan yang disayangkan, tidak disengaja, atau disesali pembicara. Letakkan penanda waktu dan kesopanan pada しまう: 忘れてしまいました menyatakan kejadian yang sudah terjadi. Nuansanya ditentukan oleh situasi sekaligus bentuknya; てしまう tidak selalu berarti bahwa tindakannya tidak disengaja.</p>",
  "title": "Hasil yang tidak diinginkan atau tidak disengaja"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3ff8ea53-c587-52a0-a038-9ba3c0182df6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Contoh Jepang memperagakan n4_ta_tokoro_da. Isi yang ditinjau: 今、宿題が終わったところです。

Sumber EN, lesson after-before-and-order-of-actions; checksum d487f2b2642f9102d850554460b5f328bd299373a3726f55dc8b4b28c563a825. [Katalog sumber](../SOURCES.md#source-d4ae434c63fb4b74c504).

```json
{
  "japaneseSentence": "<p>今、宿題が終わったところです。</p>",
  "translation": "<p>I have just finished my homework.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:4d129c96-413c-50c6-bf95-cc1068e34eec:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Finish something completely. Uraian membahas n4_te_shimau. Isi yang ditinjau: The same てしまう can emphasize completing an action. A sentence about finishing all your work before taking a break need not express regret. Look for context such as 全部, 今日中に, or a deliberate plan to finish: the speaker may be pleased to get the task done.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 3b8a1b5e9ac15c752660a83c26650746d9d58a05a7552a7d68d2ca23ac563647. [Katalog sumber](../SOURCES.md#source-a6db9cd1e22990335460).

```json
{
  "body": "<p>The same てしまう can emphasize completing an action. A sentence about finishing all your work before taking a break need not express regret. Look for context such as 全部, 今日中に, or a deliberate plan to finish: the speaker may be pleased to get the task done.</p>",
  "title": "Finish something completely"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4d129c96-413c-50c6-bf95-cc1068e34eec:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Finish something completely. Uraian membahas n4_te_shimau. Isi yang ditinjau: The same てしまう can emphasize completing an action. A sentence about finishing all your work before taking a break need not express regret. Look for context such as 全部, 今日中に, or a deliberate plan to finish: the speaker may be pleased to get the task done.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum a80fb2f5fc417a30110c4d062b9ea7af2cf74aa63655908a5cddcda912dc6278. [Katalog sumber](../SOURCES.md#source-617d6c98a36ae0aaa9be).

```json
{
  "body": "<p>Bentuk てしまう yang sama dapat menekankan penyelesaian suatu tindakan sampai tuntas. Kalimat tentang menyelesaikan semua pekerjaan sebelum beristirahat tidak harus menyatakan penyesalan. Perhatikan konteks seperti 全部, 今日中に, atau rencana yang disengaja untuk menuntaskan pekerjaan: pembicara mungkin justru senang dapat menyelesaikannya.</p>",
  "title": "Menyelesaikan sesuatu sampai tuntas"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f1c2727-6434-5105-9794-3d411b41f003:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Put actions in order. Uraian membahas n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.

Sumber EN, lesson after-before-and-order-of-actions; checksum a9071fcffa6270484a5c9574c20a90d5dc2308e2ed693c16f8f6172112129748. [Katalog sumber](../SOURCES.md#source-b427db0d9a161ed663c2).

```json
{
  "body": "<p>Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.</p>",
  "title": "Put actions in order"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f1c2727-6434-5105-9794-3d411b41f003:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Put actions in order. Uraian membahas n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.

Sumber ID, lesson after-before-and-order-of-actions; checksum 0b2b250c6b4c5da6c4ce167df69c12a9d9ed188a49b35a9ce03b36644bb3bb32. [Katalog sumber](../SOURCES.md#source-d14fa4322ed67414c5e1).

```json
{
  "body": "<p>Jelaskan kegiatan pertama, kegiatan berikutnya, dan kegiatan yang akan dilakukan nanti. Bedakan kegiatan setelah kegiatan lain dengan kegiatan yang baru saja selesai. Gunakan まず・次に・後で・最後に untuk membantu pendengar mengikuti urutannya.</p>",
  "title": "Urutkan kegiatan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:73805fcc-4d6a-52a1-95df-ae5aa769f9cd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Check the time relationship. Uraian membahas n5_before_mae_ni, n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.

Sumber EN, lesson after-before-and-order-of-actions; checksum 0c217c0122ec97741ac4107360c76ccbd940a3e1788f6d88672da8a0edf41c60. [Katalog sumber](../SOURCES.md#source-fb75a1fa83197f80e40d).

```json
{
  "body": "<p>For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.</p>",
  "title": "Check the time relationship"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:73805fcc-4d6a-52a1-95df-ae5aa769f9cd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Check the time relationship. Uraian membahas n5_before_mae_ni, n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.

Sumber ID, lesson after-before-and-order-of-actions; checksum e6c29e19a75cc0aacc63ba2c141c99e57558f4f65dd673d7e7eb1c6bdd4c7ebe. [Katalog sumber](../SOURCES.md#source-44e8f88a8d7455c74e94).

```json
{
  "body": "<p>Untuk suatu urutan, tentukan kegiatan yang lebih dahulu. Untuk kabar terbaru, periksa apakah kegiatannya baru saja selesai. Ungkapan sebelum, 前に, merupakan prasyarat N5: kata kerja bentuk kamus + 前に berbeda dengan kata kerja bentuk lampau + 後で. Tata bahasa baru pada lesson ini mencakup setelah dan baru saja selesai.</p>",
  "title": "Periksa hubungan waktunya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:768e0f95-dfd2-53c4-913e-8ec3d546f55a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Just finished. Uraian membahas n4_ta_tokoro_da, n4_atode. Isi yang ditinjau: Use verbた + ところだ to report an action that finished just a moment ago. 今、宿題が終わったところです reports the point just after completion. By comparison, 宿題が終わった後で、テレビを見ます puts watching TV after finishing homework without saying the homework finished just now.

Sumber EN, lesson after-before-and-order-of-actions; checksum 983ac7c8a9e9870e85e6b5e0a3088d21a545c9e3e6cc71564ba396d95a0879ad. [Katalog sumber](../SOURCES.md#source-9815b18f1c07631a5de8).

```json
{
  "body": "<p>Use verbた + ところだ to report an action that finished just a moment ago. 今、宿題が終わったところです reports the point just after completion. By comparison, 宿題が終わった後で、テレビを見ます puts watching TV after finishing homework without saying the homework finished just now.</p>",
  "title": "Just finished"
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

##### Gain 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Aturan bentuk untuk n4_ta_tokoro_da: Verbた + ところです 着いたところです Verbた + ところだ 着いたところだ

Sumber EN, lesson after-before-and-order-of-actions; checksum 04a7bb48a6c3bc06d705df9f94ed4d0d3a60fe077a6f3599eeff80ea27b2ff0c. [Katalog sumber](../SOURCES.md#source-8adab3ae4b7894bc2ed1).

```json
{
  "skillCode": "n4_ta_tokoro_da",
  "ALL": null,
  "POLITE": "<p>Verbた + ところです<br>着いたところです</p>",
  "STANDARD": "<p>Verbた + ところだ<br>着いたところだ</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Aturan bentuk untuk n4_te_shimau: ～てしまう → ～ちゃう; ～でしまう → ～じゃう. Past: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 2c45a6bef262ff5b67036aca0f431bb3496ce50e57114fbd1bed948b01acc440. [Katalog sumber](../SOURCES.md#source-d350b5b39b35cac731d5).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>～てしまう → ～ちゃう; ～でしまう → ～じゃう. Past: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum b131bc8101972a5a0b74291237af16f881f7bde794828327aef6861d1bd93db6. [Katalog sumber](../SOURCES.md#source-78486f7930a8cdf13f72).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d4309ebc-e0ec-554b-80a4-bab2bc2d5e52:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau, n5_reason_node. Isi yang ditinjau: 明日は休みたいので、今日中に仕事を全部やってしまいます。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 69d73c9f3ec4b40a10404a4e821194152a5e70e203d9b3963c00372e39d25721. [Katalog sumber](../SOURCES.md#source-dc826031792b615a865c).

```json
{
  "japaneseSentence": "<p>明日は休みたいので、今日中に仕事を全部やってしまいます。</p>",
  "translation": "<p>I want to take tomorrow off, so I will finish all my work today.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d4309ebc-e0ec-554b-80a4-bab2bc2d5e52:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau, n5_reason_node. Isi yang ditinjau: 明日は休みたいので、今日中に仕事を全部やってしまいます。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 7912afbbedab49ddb6f40ceb79b81e8f460e6e8d1d5c15b5744123a86547e701. [Katalog sumber](../SOURCES.md#source-7b467091d7339598728f).

```json
{
  "japaneseSentence": "<p>明日は休みたいので、今日中に仕事を全部やってしまいます。</p>",
  "translation": "<p>Saya ingin beristirahat besok, jadi saya akan menuntaskan semua pekerjaan hari ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d56fbf42-e78f-524b-b98f-f580384d7ba6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: 大切な切符をなくしてしまいました。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum cbb7dcc1812c347c4ebf37097caa94b3c8295b6f46e8c9e588f82cd6436fbfca. [Katalog sumber](../SOURCES.md#source-b538744ce0035c7efa77).

```json
{
  "japaneseSentence": "<p>大切な切符をなくしてしまいました。</p>",
  "translation": "<p>I unfortunately lost an important ticket.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d56fbf42-e78f-524b-b98f-f580384d7ba6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: 大切な切符をなくしてしまいました。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum eea7597676c8536cf1f5de02f599304bf1441ef57ff79cd733d95b066ab153aa. [Katalog sumber](../SOURCES.md#source-8aca49109ee55c999ce6).

```json
{
  "japaneseSentence": "<p>大切な切符をなくしてしまいました。</p>",
  "translation": "<p>Saya kehilangan tiket penting; saya sangat menyayangkannya.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de67ce9e-b541-5d79-bfa6-413edf7e40a1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Short forms in casual conversation. Uraian membahas n4_te_shimau. Isi yang ditinjau: In casual speech, てしまう becomes ちゃう, while でしまう becomes じゃう. The past forms are ちゃった and じゃった. Keep the distinction from the original verb form: 食べてしまった → 食べちゃった, but 飲んでしまった → 飲んじゃった. These are casual forms; use the full polite form when the situation calls for it.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 40161e4c645ab7a82cd99802e9b51cfbf76e53d26b4e763e421af7793f9aa911. [Katalog sumber](../SOURCES.md#source-6ab1859e1defda052a84).

```json
{
  "body": "<p>In casual speech, てしまう becomes ちゃう, while でしまう becomes じゃう. The past forms are ちゃった and じゃった. Keep the distinction from the original verb form: 食べてしまった → 食べちゃった, but 飲んでしまった → 飲んじゃった. These are casual forms; use the full polite form when the situation calls for it.</p>",
  "title": "Short forms in casual conversation"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de67ce9e-b541-5d79-bfa6-413edf7e40a1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Short forms in casual conversation. Uraian membahas n4_te_shimau. Isi yang ditinjau: In casual speech, てしまう becomes ちゃう, while でしまう becomes じゃう. The past forms are ちゃった and じゃった. Keep the distinction from the original verb form: 食べてしまった → 食べちゃった, but 飲んでしまった → 飲んじゃった. These are casual forms; use the full polite form when the situation calls for it.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 3caf8d58fca92b5b12dba690629f31378064faec1a69081973549e90d020871f. [Katalog sumber](../SOURCES.md#source-d286faf98053ddf55410).

```json
{
  "body": "<p>Dalam percakapan santai, てしまう menjadi ちゃう, sedangkan でしまう menjadi じゃう. Bentuk lampaunya adalah ちゃった dan じゃった. Pertahankan perbedaan dari bentuk kata kerja asalnya: 食べてしまった → 食べちゃった, tetapi 飲んでしまった → 飲んじゃった. Ini adalah bentuk santai; gunakan bentuk sopan lengkap ketika situasinya memerlukan kesopanan.</p>",
  "title": "Bentuk singkat dalam percakapan santai"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eb1a6571-7683-5208-9e79-c56eef314002:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Thank someone for help and explain what went wrong. Uraian membahas n4_te_kurete_arigatou, n4_te_shimau. Isi yang ditinjau: In this lesson, thank someone for an action that helped you, choose a suitable expression for thanks or an apology, and describe an action with てしまう. Pay attention to the situation: てしまう can express an unwanted result, but it can also mean finishing something completely.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 757e7bbb656c10a4d6d4087761db3240cdf55a173685b714479a7c0f75b54ae3. [Katalog sumber](../SOURCES.md#source-1df2cdd56ed46b3ed486).

```json
{
  "body": "<p>In this lesson, thank someone for an action that helped you, choose a suitable expression for thanks or an apology, and describe an action with てしまう. Pay attention to the situation: てしまう can express an unwanted result, but it can also mean finishing something completely.</p>",
  "title": "Thank someone for help and explain what went wrong"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eb1a6571-7683-5208-9e79-c56eef314002:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Thank someone for help and explain what went wrong. Uraian membahas n4_te_kurete_arigatou, n4_te_shimau. Isi yang ditinjau: In this lesson, thank someone for an action that helped you, choose a suitable expression for thanks or an apology, and describe an action with てしまう. Pay attention to the situation: てしまう can express an unwanted result, but it can also mean finishing something completely.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 21fa6716952ec84abdae7c2ae7b813c48e00b3fc6830554dea621e099bcb5c9b. [Katalog sumber](../SOURCES.md#source-dbc37c0fdb170cbb50d6).

```json
{
  "body": "<p>Dalam pelajaran ini, kamu akan berterima kasih atas tindakan yang membantumu, memilih ungkapan terima kasih atau permintaan maaf yang sesuai, dan menjelaskan tindakan dengan てしまう. Perhatikan situasinya: てしまう dapat menyatakan hasil yang tidak diinginkan, tetapi juga dapat berarti menyelesaikan sesuatu sampai tuntas.</p>",
  "title": "Berterima kasih atas bantuan dan menjelaskan kejadian yang tidak diinginkan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eefe22c6-8342-5898-a9e3-88fec29b39ad:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: ごめん。君のジュースを飲んじゃった。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 6bf0c8d94e97bab80dcc239d171030370d2cd4a818146d7b7b2206ef11211b56. [Katalog sumber](../SOURCES.md#source-329c4a1602b10fd76582).

```json
{
  "japaneseSentence": "<p>ごめん。君のジュースを飲んじゃった。</p>",
  "translation": "<p>Sorry. I drank your juice.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eefe22c6-8342-5898-a9e3-88fec29b39ad:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: ごめん。君のジュースを飲んじゃった。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 70ea6ff0200f7317a497f6c6cad9781ea9e2ce7cf00c5c4bd6f1a7a849fdb3b7. [Katalog sumber](../SOURCES.md#source-7fcbb5cd28c0f5a757e5).

```json
{
  "japaneseSentence": "<p>ごめん。君のジュースを飲んじゃった。</p>",
  "translation": "<p>Maaf. Aku telanjur meminum jusmu.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fb5518f8-7feb-5c53-beb6-7ae897670d35:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: すみません。足を踏んでしまいました。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 72132da0d9097e14a228e41705e0f2d001be11b224abb996ff6248ba847914a0. [Katalog sumber](../SOURCES.md#source-c0072711b73134b4ca97).

```json
{
  "japaneseSentence": "<p>すみません。足を踏んでしまいました。</p>",
  "translation": "<p>I'm sorry. I stepped on your foot.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fb5518f8-7feb-5c53-beb6-7ae897670d35:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: すみません。足を踏んでしまいました。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 3cf2b390464b52db07f5fef527e836d0d58d3439bd7b9932cbeada6b89c277a7. [Katalog sumber](../SOURCES.md#source-94610daf89ab0e24b72f).

```json
{
  "japaneseSentence": "<p>すみません。足を踏んでしまいました。</p>",
  "translation": "<p>Maaf. Saya tidak sengaja menginjak kaki Anda.</p>"
}
```

##### Gain 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_shimau: Definisi skill TE Shimau: Use てしまう for an unintended or regretted outcome, or to emphasize completing an action.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 01955778e6d37e842be244af02badc64cfde9e7ea5fda8ecfda393238e9b5dd7. [Katalog sumber](../SOURCES.md#source-eb69ac73a1bde27c460c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Shimau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Shimau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Shimau",
    "description": "Practice the te shimau pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Use てしまう for an unintended or regretted outcome, or to emphasize completing an action."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum a189a8fb78848ff59122e2e7b63fc3039d97376ab46ba726f95cee1c1cc0a9b5. [Katalog sumber](../SOURCES.md#source-4b357b448a12a33be773).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Shimau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Shimau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hasil Tindakan dengan てしまう",
    "description": "Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan.",
    "grammar": {
      "meaning": "Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_ta_tokoro_da: Definisi skill TA Tokoro DA: An action has just finished, using verbた + ところだ.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson after-before-and-order-of-actions; checksum 4dafe6397390b4434738fcc8131064a629cac82f86ba010963bccc5686819e8f. [Katalog sumber](../SOURCES.md#source-893d4e58773a4abbe2b3).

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
    "title": "TA Tokoro DA",
    "description": "Practice the ta tokoro da pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "An action has just finished, using verbた + ところだ."
    }
  },
  "localized_language": "EN"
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
| [kotobahub:lesson_content_blocks:16db3644-6fae-5b89-a9f0-822c3a9e1ea9:en](../SOURCES.md#source-f66f56eac7d249fca7bf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 今は忙しいです。後で電話します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:16db3644-6fae-5b89-a9f0-822c3a9e1ea9:id](../SOURCES.md#source-353750584c37ca89943f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 今は忙しいです。後で電話します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3477dc4c-4761-54ae-8f0f-68bfc398a3fc:en](../SOURCES.md#source-2071c6868d4bb23a80a8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 申し訳ありません: a formal apology. Penjelasan makna/pemakaian kosakata: 申し訳ありません（もうしわけありません） is a formal apology suited to a serious mistake or inconvenience, including a company's mistake when speaking to a customer. It can also carry apologetic gratitude when someone has taken on a burden for you; in this lesson's apology scenes, focus on acknowledging the mistake or inconvenience. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3477dc4c-4761-54ae-8f0f-68bfc398a3fc:id](../SOURCES.md#source-9c2d92ac13195b5f4efa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 申し訳ありません: a formal apology. Penjelasan makna/pemakaian kosakata: 申し訳ありません（もうしわけありません） is a formal apology suited to a serious mistake or inconvenience, including a company's mistake when speaking to a customer. It can also carry apologetic gratitude when someone has taken on a burden for you; in this lesson's apology scenes, focus on acknowledging the mistake or inconvenience. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3aa9fccc-1569-58e6-bc2d-fa3856439206:en](../SOURCES.md#source-4f4c60e6570060fa4bdb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Later and the final step. Penjelasan makna/pemakaian kosakata: Used on its own, 後で, read あとで, means later. The context supplies the starting point; it gives no exact time. 最後, read さいご, means the end or last part. Use 最後に to introduce the final step: the noun is 最後 and に connects it to the instruction. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3aa9fccc-1569-58e6-bc2d-fa3856439206:id](../SOURCES.md#source-3718a96ee7bf526683bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Later and the final step. Penjelasan makna/pemakaian kosakata: Used on its own, 後で, read あとで, means later. The context supplies the starting point; it gives no exact time. 最後, read さいご, means the end or last part. Use 最後に to introduce the final step: the noun is 最後 and に connects it to the instruction. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4df90d54-fcc7-57d9-8770-b04c46bf8a3c:en](../SOURCES.md#source-bb2d93237a35471ce8a3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: 最後に、名前を書いてください。 |
| [kotobahub:lesson_content_blocks:4df90d54-fcc7-57d9-8770-b04c46bf8a3c:id](../SOURCES.md#source-8533ba95963f679e3c59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: 最後に、名前を書いてください。 |
| [kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:en](../SOURCES.md#source-1efda9624f7a8a36e89c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_atode: Verbた + 後で / Noun + の後で 食べた後で、出かけます。 食べた後で、出かける。 |
| [kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:id](../SOURCES.md#source-8459d748dd1efae6a823) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_atode: Verbた + 後で / Noun + の後で 食べた後で、出かけます。 食べた後で、出かける。 |
| [kotobahub:lesson_content_blocks:6ea7beba-3dec-5f7c-bedd-096e1e90335d:en](../SOURCES.md#source-c4bae53dbd533409814f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: an everyday apology. Penjelasan makna/pemakaian kosakata: すみません, also written 済みません, can apologize for an everyday mistake or inconvenience. Use it here when you accidentally step on someone's foot or cause a small inconvenience. A short explanation can follow the apology. For a serious company error, the more formal 申し訳ありません is a better fit. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ea7beba-3dec-5f7c-bedd-096e1e90335d:id](../SOURCES.md#source-22e41ddf523f5104d783) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: an everyday apology. Penjelasan makna/pemakaian kosakata: すみません, also written 済みません, can apologize for an everyday mistake or inconvenience. Use it here when you accidentally step on someone's foot or cause a small inconvenience. A short explanation can follow the apology. For a serious company error, the more formal 申し訳ありません is a better fit. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ede12b6-102d-51b5-9482-ac1bd57ea5e9:en](../SOURCES.md#source-0fc1a603f5acedde48c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: こちらの手配に誤りがありました。申し訳ありません。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ede12b6-102d-51b5-9482-ac1bd57ea5e9:id](../SOURCES.md#source-ae95228a05a32d94f88e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: こちらの手配に誤りがありました。申し訳ありません。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6f76d5ef-86b0-5b73-9b92-3ed244ef28b3:en](../SOURCES.md#source-ab81eb585be48f34c098) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: After doing something. Uraian membahas n4_atode. Isi yang ditinjau: Use verbた + 後で for after doing something. The earlier action takes the plain past form even when both actions are still in the future. With a noun, use noun + の後で. This states order without requiring the next action to happen immediately. Make the final verb polite, rather than putting ました before 後で. |
| [kotobahub:lesson_content_blocks:6f76d5ef-86b0-5b73-9b92-3ed244ef28b3:id](../SOURCES.md#source-404249da3a02aaf7f4d3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: After doing something. Uraian membahas n4_atode. Isi yang ditinjau: Use verbた + 後で for after doing something. The earlier action takes the plain past form even when both actions are still in the future. With a noun, use noun + の後で. This states order without requiring the next action to happen immediately. Make the final verb polite, rather than putting ました before 後で. |
| [kotobahub:lesson_content_blocks:73d14fdd-6ef6-54fa-833d-37e69ed68ca8:en](../SOURCES.md#source-e1e61c3d59cedf7ab7b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 失礼します: acknowledge an interruption. Penjelasan makna/pemakaian kosakata: 失礼します（しつれいします） is a polite expression used when entering, leaving, or briefly interrupting, according to the situation. For example, after getting permission to enter a teacher's room, say 失礼します as you enter. It serves a different purpose from thanking someone for help. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:73d14fdd-6ef6-54fa-833d-37e69ed68ca8:id](../SOURCES.md#source-1c7b14fbf99368ed0707) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 失礼します: acknowledge an interruption. Penjelasan makna/pemakaian kosakata: 失礼します（しつれいします） is a polite expression used when entering, leaving, or briefly interrupting, according to the situation. For example, after getting permission to enter a teacher's room, say 失礼します as you enter. It serves a different purpose from thanking someone for help. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7fdd5ed2-b2dd-5f50-9845-29cf0e1d6aa0:en](../SOURCES.md#source-8a7dd8838e105f830392) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: First, then next. Penjelasan makna/pemakaian kosakata: まず, also written 先ず and read まず, means first or to begin with. It introduces the first step, rather than a ranking. 次に, read つぎに, introduces the next step and connects it to the one already described. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7fdd5ed2-b2dd-5f50-9845-29cf0e1d6aa0:id](../SOURCES.md#source-5759aac0939d1ca24ffd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: First, then next. Penjelasan makna/pemakaian kosakata: まず, also written 先ず and read まず, means first or to begin with. It introduces the first step, rather than a ranking. 次に, read つぎに, introduces the next step and connects it to the one already described. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:8e9e6ba3-2362-5424-8e9f-efc28abe5c7d:en](../SOURCES.md#source-7ea7e830e50c097168b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 授業の後で、図書館に行きます。 |
| [kotobahub:lesson_content_blocks:8e9e6ba3-2362-5424-8e9f-efc28abe5c7d:id](../SOURCES.md#source-82c829020511ecc3fef8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 授業の後で、図書館に行きます。 |
| [kotobahub:lesson_content_blocks:93a469c4-f8c9-52bc-be5c-e1ccd34967e7:en](../SOURCES.md#source-d42b206a9b42622b1d95) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 駅に着いた後で、友達に電話しました。 |
| [kotobahub:lesson_content_blocks:93a469c4-f8c9-52bc-be5c-e1ccd34967e7:id](../SOURCES.md#source-4717cf3ecd50df9a3c75) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 駅に着いた後で、友達に電話しました。 |
| [kotobahub:lesson_content_blocks:afa440b2-e416-5a30-933e-90c7e02e6088:en](../SOURCES.md#source-865c10dfaa11ca31b73f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurete_arigatou. Isi yang ditinjau: 遅くまで手伝ってくれて、ありがとうございます。 |
| [kotobahub:lesson_content_blocks:afa440b2-e416-5a30-933e-90c7e02e6088:id](../SOURCES.md#source-b06d2562a1a59d6305f4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurete_arigatou. Isi yang ditinjau: 遅くまで手伝ってくれて、ありがとうございます。 |
| [kotobahub:lesson_content_blocks:bc01dd1c-0fb9-5dd9-b513-6b1b42c0d6ae:en](../SOURCES.md#source-21c47a058e67e04b3f1b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: まず、旅行の日を決めます。次に、ホテルを予約します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc01dd1c-0fb9-5dd9-b513-6b1b42c0d6ae:id](../SOURCES.md#source-e5f1e4b673153f0b8444) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: まず、旅行の日を決めます。次に、ホテルを予約します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc95e82d-a004-539b-9e00-d72d46c7b58b:en](../SOURCES.md#source-ee5f5ed3dcb0f4c1fc33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: ありがとうございます: polite thanks. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: ありがとうございます is a polite thank-you. The vocabulary spelling 有難うございます has the same reading; the hiragana spelling is common. Use the expression to state your gratitude directly. When you also want to name an action that helped you, the pattern ～てくれてありがとうございます provides that detail. |
| [kotobahub:lesson_content_blocks:bc95e82d-a004-539b-9e00-d72d46c7b58b:id](../SOURCES.md#source-51a170582a52ce563377) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: ありがとうございます: polite thanks. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: ありがとうございます is a polite thank-you. The vocabulary spelling 有難うございます has the same reading; the hiragana spelling is common. Use the expression to state your gratitude directly. When you also want to name an action that helped you, the pattern ～てくれてありがとうございます provides that detail. |
| [kotobahub:lesson_content_blocks:e28553d8-d6d0-506c-8ea4-149f4cdff875:en](../SOURCES.md#source-ab91cf9a4ab7ed0b93b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: ありがとうございます。とてもうれしいです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e28553d8-d6d0-506c-8ea4-149f4cdff875:id](../SOURCES.md#source-8f5849ec99d756bd2fa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: ありがとうございます。とてもうれしいです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e5c6af57-df1f-5cb6-ba09-945811d8fbe6:en](../SOURCES.md#source-088f8bdbf1c4e845aeec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 失礼します。中に入ります。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e5c6af57-df1f-5cb6-ba09-945811d8fbe6:id](../SOURCES.md#source-2b61abef0ccf379914c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 失礼します。中に入ります。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e804d7e1-a085-5d47-aee2-e9c4c1100d56:en](../SOURCES.md#source-8625e7359e0e9fa29ce5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Thank someone for an action. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: Use a verb's て-form + くれてありがとう to thank someone directly for an action that benefited you or your group. Add ございます for a polite thank-you. This fits genuine help, such as someone carrying your bags or staying late to help you. For routine thanks without naming a helpful action, ありがとうございます is often enough. |
| [kotobahub:lesson_content_blocks:e804d7e1-a085-5d47-aee2-e9c4c1100d56:id](../SOURCES.md#source-4c7dff76e074c25409cc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Thank someone for an action. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: Use a verb's て-form + くれてありがとう to thank someone directly for an action that benefited you or your group. Add ございます for a polite thank-you. This fits genuine help, such as someone carrying your bags or staying late to help you. For routine thanks without naming a helpful action, ありがとうございます is often enough. |
| [kotobahub:lesson_content_blocks:f40f558f-a1c7-5af8-b41f-216c199b711a:en](../SOURCES.md#source-44e7a9f1f2a27c8647c1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_kurete_arigatou: Verb-て + くれてありがとう. Polite: verb-て + くれてありがとうございます. Polite past thank-you: verb-て + くれてありがとうございました. |
| [kotobahub:lesson_content_blocks:f40f558f-a1c7-5af8-b41f-216c199b711a:id](../SOURCES.md#source-c49745568dc64c823d1e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_kurete_arigatou: Verb-て + くれてありがとう. Polite: verb-て + くれてありがとうございます. Polite past thank-you: verb-て + くれてありがとうございました. |
| [kotobahub:skills:0e574517-ae96-5bf5-9b78-287c3f5691cf:en](../SOURCES.md#source-20a8d6b40c4a87022835) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_arigatougozaimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有難うございます: thank you. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e574517-ae96-5bf5-9b78-287c3f5691cf:id](../SOURCES.md#source-2a71944b68fef5da3ad7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_arigatougozaimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有難うございます: thank you. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2b217cbc-9d86-50e2-918e-4baafa9eaf04:en](../SOURCES.md#source-c91718f61e8c14475691) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 後で: later (on); afterwards. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2b217cbc-9d86-50e2-918e-4baafa9eaf04:id](../SOURCES.md#source-df1d37630a58795b0587) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 後で: later (on); afterwards. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2de74dbb-2342-576d-8727-7dd20e773b4a:en](../SOURCES.md#source-4731302379434c54a0f9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_mazu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 先ず: first (of all); firstly; to begin with. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2de74dbb-2342-576d-8727-7dd20e773b4a:id](../SOURCES.md#source-8741b3a8e8e73f279ca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_mazu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 先ず: first (of all); firstly; to begin with. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:en](../SOURCES.md#source-162bbdd1fbf97db72901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Atode: After an action or event, using verbた + あとで or nounのあとで.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:id](../SOURCES.md#source-6f9a204bc32d5590ddd6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Atode: After an action or event, using verbた + あとで or nounのあとで.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78ddc639-4940-566f-9d04-36bb3b881e2f:en](../SOURCES.md#source-565b06630b4a071d6319) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_moushiwakearimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 申し訳ありません: I'm sorry; (it's) inexcusable; thank you very much (for help, etc.). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78ddc639-4940-566f-9d04-36bb3b881e2f:id](../SOURCES.md#source-f014decd4d0ea2e9a265) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_moushiwakearimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 申し訳ありません: I'm sorry; (it's) inexcusable; thank you very much (for help, etc.). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a9c16845-04bf-5751-b5c4-e0e87778cbf4:en](../SOURCES.md#source-be6335e6b604ef9bb863) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurete Arigatou: Thank someone for an action that benefited you using てくれてありがとう.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a9c16845-04bf-5751-b5c4-e0e87778cbf4:id](../SOURCES.md#source-7194d1d755ea3105a175) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurete Arigatou: Thank someone for an action that benefited you using てくれてありがとう.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d860fc02-1fb1-5da5-99bb-0168e72c0e2f:en](../SOURCES.md#source-fad8f9c79ab94df41e45) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_saigo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 最後: end; conclusion; last. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d860fc02-1fb1-5da5-99bb-0168e72c0e2f:id](../SOURCES.md#source-03f2a0cd417c6a3079da) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_saigo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 最後: end; conclusion; last. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e5e80afd-03d5-5a71-bb9e-c61b5640ec0f:en](../SOURCES.md#source-c97554440efde0508c3b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_shitsureishimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 失礼します: excuse me; pardon me; I beg your pardon. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e5e80afd-03d5-5a71-bb9e-c61b5640ec0f:id](../SOURCES.md#source-f8f1575e9f3d2a7c20d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_shitsureishimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 失礼します: excuse me; pardon me; I beg your pardon. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f208bee4-2f16-5880-a7ce-3c6b4cd7527e:en](../SOURCES.md#source-eb84dc0e13bc57f45044) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_tsugini, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 次に: next; then; after that. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f208bee4-2f16-5880-a7ce-3c6b4cd7527e:id](../SOURCES.md#source-1cec18e350d601f5c210) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_tsugini, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 次に: next; then; after that. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fbb313aa-98ac-53f4-973c-608ba500df21:en](../SOURCES.md#source-29178d50ea685835ab2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fbb313aa-98ac-53f4-973c-608ba500df21:id](../SOURCES.md#source-a5e6f0b848e2957d1f2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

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
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_shimau"
    ],
    "masteredSkillCodes": [
      "n4_ta_tokoro_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_shimau",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "after-before-and-order-of-actions",
        "level": 3
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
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
    "requestId": "91000000-0000-4000-8000-000000000239"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Snapshot awal membutuhkan pemilihan prioritas lintas lesson berdasarkan weak/mastered skills; note tidak menjadi input recommend. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "recommend",
  "requirements": [
    "Ta tokoro baru selesai didukung. Te shimau untuk penyesalan/penyelesaian penuh tetap weak; tidak semua selesai harus bermakna menyesal.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "gratitude-and-unintended-outcome"
    ],
    "target_skill_codes": [
      "n4_te_shimau"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis non-eksklusif, bukan field request/kewajiban DTO. Nilai hanya dari snapshot recommend; alternatif pada allowed_difficulty_bands sah bila dibenarkan dari snapshot. Jangan mengambil preferensi note normalize.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis.",
    "allowed_difficulty_bands": [
      "REMEDIAL",
      "STANDARD"
    ]
  },
  "rubric_id": "recommend-v1"
}
```

### Qrels

92 sumber dari 10 chunk eligible; 34 gain positif dan 58 gain 0. V1: 5 judgment; v2: 92. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Aturan bentuk untuk n4_te_shimau: Verb-て／で + しまう. Polite: ～てしまいます. Past: ～てしまった／～てしまいました. Preserve the verb's て／で form: 食べてしまう; 飲んでしまう.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum c00a90ec9ebe11378d55ee8697130431e6411f7c20534cb1ce011e382417546d. [Katalog sumber](../SOURCES.md#source-3d656b56b82f28210fc6).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>Verb-て／で + しまう. Polite: ～てしまいます. Past: ～てしまった／～てしまいました. Preserve the verb's て／で form: 食べてしまう; 飲んでしまう.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:00684706-9c3d-5063-87b7-b74096b0fbdf:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 1172e16927b0cfd05c9d7c6ed55661f6aa8271fc59d64ab758d8c5031e35be2a. [Katalog sumber](../SOURCES.md#source-a24b1de8f3fa6aa54edd).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>Kata kerja bentuk て／で + しまう. Bentuk sopan: ～てしまいます. Bentuk lampau: ～てしまった／～てしまいました. Pertahankan bentuk て／で dari kata kerjanya: 食べてしまう; 飲んでしまう.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:08f81906-75b9-5a21-bb49-e73f15b35667:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: An unwanted or unintended result. Uraian membahas n4_te_shimau. Isi yang ditinjau: Verb-て + しまう can present an action as unfortunate, unintended, or something the speaker regrets. Put tense and politeness on しまう: 忘れてしまいました describes something that has already happened. The feeling comes from the situation as well as the form; てしまう does not always mean that the action was accidental.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum b682fe9d06150b459e266049bb78d2280ecf14690e41cfe119d4cae8180633df. [Katalog sumber](../SOURCES.md#source-2b5a94126597b491f1b3).

```json
{
  "body": "<p>Verb-て + しまう can present an action as unfortunate, unintended, or something the speaker regrets. Put tense and politeness on しまう: 忘れてしまいました describes something that has already happened. The feeling comes from the situation as well as the form; てしまう does not always mean that the action was accidental.</p>",
  "title": "An unwanted or unintended result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:08f81906-75b9-5a21-bb49-e73f15b35667:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan hasil yang disayangkan/tidak disengaja tanpa menyatakan semua てしまう selalu berarti tidak sengaja. Teks Hasil yang tidak diinginkan atau tidak disengaja: Kata kerja bentuk て + しまう dapat menyampaikan tindakan yang disayangkan, tidak disengaja, atau disesali pembicara. Letakkan penanda waktu dan kesopanan pada しまう: 忘れてしまいました menyatakan kejadian yang sudah terjadi. Nuansanya ditentukan oleh situasi sekaligus bentuknya; てしまう tidak selalu berarti bahwa tindakannya tidak disengaja. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 9d07fd84aa1025e6b8af6302a07d1509e22b41ae0a09258e0bc62684afd32595. [Katalog sumber](../SOURCES.md#source-283bc29c0a355e78c72f).

```json
{
  "body": "<p>Kata kerja bentuk て + しまう dapat menyampaikan tindakan yang disayangkan, tidak disengaja, atau disesali pembicara. Letakkan penanda waktu dan kesopanan pada しまう: 忘れてしまいました menyatakan kejadian yang sudah terjadi. Nuansanya ditentukan oleh situasi sekaligus bentuknya; てしまう tidak selalu berarti bahwa tindakannya tidak disengaja.</p>",
  "title": "Hasil yang tidak diinginkan atau tidak disengaja"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3ff8ea53-c587-52a0-a038-9ba3c0182df6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Contoh Jepang memperagakan n4_ta_tokoro_da. Isi yang ditinjau: 今、宿題が終わったところです。

Sumber EN, lesson after-before-and-order-of-actions; checksum d487f2b2642f9102d850554460b5f328bd299373a3726f55dc8b4b28c563a825. [Katalog sumber](../SOURCES.md#source-d4ae434c63fb4b74c504).

```json
{
  "japaneseSentence": "<p>今、宿題が終わったところです。</p>",
  "translation": "<p>I have just finished my homework.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:4d129c96-413c-50c6-bf95-cc1068e34eec:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Finish something completely. Uraian membahas n4_te_shimau. Isi yang ditinjau: The same てしまう can emphasize completing an action. A sentence about finishing all your work before taking a break need not express regret. Look for context such as 全部, 今日中に, or a deliberate plan to finish: the speaker may be pleased to get the task done.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 3b8a1b5e9ac15c752660a83c26650746d9d58a05a7552a7d68d2ca23ac563647. [Katalog sumber](../SOURCES.md#source-a6db9cd1e22990335460).

```json
{
  "body": "<p>The same てしまう can emphasize completing an action. A sentence about finishing all your work before taking a break need not express regret. Look for context such as 全部, 今日中に, or a deliberate plan to finish: the speaker may be pleased to get the task done.</p>",
  "title": "Finish something completely"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4d129c96-413c-50c6-bf95-cc1068e34eec:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Finish something completely. Uraian membahas n4_te_shimau. Isi yang ditinjau: The same てしまう can emphasize completing an action. A sentence about finishing all your work before taking a break need not express regret. Look for context such as 全部, 今日中に, or a deliberate plan to finish: the speaker may be pleased to get the task done.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum a80fb2f5fc417a30110c4d062b9ea7af2cf74aa63655908a5cddcda912dc6278. [Katalog sumber](../SOURCES.md#source-617d6c98a36ae0aaa9be).

```json
{
  "body": "<p>Bentuk てしまう yang sama dapat menekankan penyelesaian suatu tindakan sampai tuntas. Kalimat tentang menyelesaikan semua pekerjaan sebelum beristirahat tidak harus menyatakan penyesalan. Perhatikan konteks seperti 全部, 今日中に, atau rencana yang disengaja untuk menuntaskan pekerjaan: pembicara mungkin justru senang dapat menyelesaikannya.</p>",
  "title": "Menyelesaikan sesuatu sampai tuntas"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f1c2727-6434-5105-9794-3d411b41f003:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Put actions in order. Uraian membahas n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.

Sumber EN, lesson after-before-and-order-of-actions; checksum a9071fcffa6270484a5c9574c20a90d5dc2308e2ed693c16f8f6172112129748. [Katalog sumber](../SOURCES.md#source-b427db0d9a161ed663c2).

```json
{
  "body": "<p>Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.</p>",
  "title": "Put actions in order"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f1c2727-6434-5105-9794-3d411b41f003:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Put actions in order. Uraian membahas n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: Explain what happens first, what comes next, and what you will do later. Distinguish an action after another action from one that has just finished. Use まず・次に・後で・最後に to guide a listener through the order.

Sumber ID, lesson after-before-and-order-of-actions; checksum 0b2b250c6b4c5da6c4ce167df69c12a9d9ed188a49b35a9ce03b36644bb3bb32. [Katalog sumber](../SOURCES.md#source-d14fa4322ed67414c5e1).

```json
{
  "body": "<p>Jelaskan kegiatan pertama, kegiatan berikutnya, dan kegiatan yang akan dilakukan nanti. Bedakan kegiatan setelah kegiatan lain dengan kegiatan yang baru saja selesai. Gunakan まず・次に・後で・最後に untuk membantu pendengar mengikuti urutannya.</p>",
  "title": "Urutkan kegiatan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:73805fcc-4d6a-52a1-95df-ae5aa769f9cd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Check the time relationship. Uraian membahas n5_before_mae_ni, n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.

Sumber EN, lesson after-before-and-order-of-actions; checksum 0c217c0122ec97741ac4107360c76ccbd940a3e1788f6d88672da8a0edf41c60. [Katalog sumber](../SOURCES.md#source-fb75a1fa83197f80e40d).

```json
{
  "body": "<p>For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.</p>",
  "title": "Check the time relationship"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:73805fcc-4d6a-52a1-95df-ae5aa769f9cd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Check the time relationship. Uraian membahas n5_before_mae_ni, n4_atode, n4_ta_tokoro_da. Isi yang ditinjau: For a sequence, identify the earlier action. For a fresh update, check whether it finished just now. The before expression 前に is an N5 prerequisite: dictionary-form verb + 前に contrasts with past-form verb + 後で. This lesson’s new grammar covers after and just finished.

Sumber ID, lesson after-before-and-order-of-actions; checksum e6c29e19a75cc0aacc63ba2c141c99e57558f4f65dd673d7e7eb1c6bdd4c7ebe. [Katalog sumber](../SOURCES.md#source-44e8f88a8d7455c74e94).

```json
{
  "body": "<p>Untuk suatu urutan, tentukan kegiatan yang lebih dahulu. Untuk kabar terbaru, periksa apakah kegiatannya baru saja selesai. Ungkapan sebelum, 前に, merupakan prasyarat N5: kata kerja bentuk kamus + 前に berbeda dengan kata kerja bentuk lampau + 後で. Tata bahasa baru pada lesson ini mencakup setelah dan baru saja selesai.</p>",
  "title": "Periksa hubungan waktunya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:768e0f95-dfd2-53c4-913e-8ec3d546f55a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Just finished. Uraian membahas n4_ta_tokoro_da, n4_atode. Isi yang ditinjau: Use verbた + ところだ to report an action that finished just a moment ago. 今、宿題が終わったところです reports the point just after completion. By comparison, 宿題が終わった後で、テレビを見ます puts watching TV after finishing homework without saying the homework finished just now.

Sumber EN, lesson after-before-and-order-of-actions; checksum 983ac7c8a9e9870e85e6b5e0a3088d21a545c9e3e6cc71564ba396d95a0879ad. [Katalog sumber](../SOURCES.md#source-9815b18f1c07631a5de8).

```json
{
  "body": "<p>Use verbた + ところだ to report an action that finished just a moment ago. 今、宿題が終わったところです reports the point just after completion. By comparison, 宿題が終わった後で、テレビを見ます puts watching TV after finishing homework without saying the homework finished just now.</p>",
  "title": "Just finished"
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

##### Gain 1: kotobahub:lesson_content_blocks:b5e59bf0-0210-52e9-9629-b70866cb5456:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ta_tokoro_da: Aturan bentuk untuk n4_ta_tokoro_da: Verbた + ところです 着いたところです Verbた + ところだ 着いたところだ

Sumber EN, lesson after-before-and-order-of-actions; checksum 04a7bb48a6c3bc06d705df9f94ed4d0d3a60fe077a6f3599eeff80ea27b2ff0c. [Katalog sumber](../SOURCES.md#source-8adab3ae4b7894bc2ed1).

```json
{
  "skillCode": "n4_ta_tokoro_da",
  "ALL": null,
  "POLITE": "<p>Verbた + ところです<br>着いたところです</p>",
  "STANDARD": "<p>Verbた + ところだ<br>着いたところだ</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Aturan bentuk untuk n4_te_shimau: ～てしまう → ～ちゃう; ～でしまう → ～じゃう. Past: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 2c45a6bef262ff5b67036aca0f431bb3496ce50e57114fbd1bed948b01acc440. [Katalog sumber](../SOURCES.md#source-d350b5b39b35cac731d5).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>～てしまう → ～ちゃう; ～でしまう → ～じゃう. Past: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cba0be67-ec37-5a24-845e-258fef1ddb61:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum b131bc8101972a5a0b74291237af16f881f7bde794828327aef6861d1bd93db6. [Katalog sumber](../SOURCES.md#source-78486f7930a8cdf13f72).

```json
{
  "skillCode": "n4_te_shimau",
  "ALL": "<p>～てしまう → ～ちゃう; ～でしまう → ～じゃう. Bentuk lampau: ～てしまった → ～ちゃった; ～でしまった → ～じゃった.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d4309ebc-e0ec-554b-80a4-bab2bc2d5e52:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau, n5_reason_node. Isi yang ditinjau: 明日は休みたいので、今日中に仕事を全部やってしまいます。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 69d73c9f3ec4b40a10404a4e821194152a5e70e203d9b3963c00372e39d25721. [Katalog sumber](../SOURCES.md#source-dc826031792b615a865c).

```json
{
  "japaneseSentence": "<p>明日は休みたいので、今日中に仕事を全部やってしまいます。</p>",
  "translation": "<p>I want to take tomorrow off, so I will finish all my work today.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d4309ebc-e0ec-554b-80a4-bab2bc2d5e52:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau, n5_reason_node. Isi yang ditinjau: 明日は休みたいので、今日中に仕事を全部やってしまいます。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 7912afbbedab49ddb6f40ceb79b81e8f460e6e8d1d5c15b5744123a86547e701. [Katalog sumber](../SOURCES.md#source-7b467091d7339598728f).

```json
{
  "japaneseSentence": "<p>明日は休みたいので、今日中に仕事を全部やってしまいます。</p>",
  "translation": "<p>Saya ingin beristirahat besok, jadi saya akan menuntaskan semua pekerjaan hari ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d56fbf42-e78f-524b-b98f-f580384d7ba6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: 大切な切符をなくしてしまいました。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum cbb7dcc1812c347c4ebf37097caa94b3c8295b6f46e8c9e588f82cd6436fbfca. [Katalog sumber](../SOURCES.md#source-b538744ce0035c7efa77).

```json
{
  "japaneseSentence": "<p>大切な切符をなくしてしまいました。</p>",
  "translation": "<p>I unfortunately lost an important ticket.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d56fbf42-e78f-524b-b98f-f580384d7ba6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: 大切な切符をなくしてしまいました。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum eea7597676c8536cf1f5de02f599304bf1441ef57ff79cd733d95b066ab153aa. [Katalog sumber](../SOURCES.md#source-8aca49109ee55c999ce6).

```json
{
  "japaneseSentence": "<p>大切な切符をなくしてしまいました。</p>",
  "translation": "<p>Saya kehilangan tiket penting; saya sangat menyayangkannya.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de67ce9e-b541-5d79-bfa6-413edf7e40a1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Short forms in casual conversation. Uraian membahas n4_te_shimau. Isi yang ditinjau: In casual speech, てしまう becomes ちゃう, while でしまう becomes じゃう. The past forms are ちゃった and じゃった. Keep the distinction from the original verb form: 食べてしまった → 食べちゃった, but 飲んでしまった → 飲んじゃった. These are casual forms; use the full polite form when the situation calls for it.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 40161e4c645ab7a82cd99802e9b51cfbf76e53d26b4e763e421af7793f9aa911. [Katalog sumber](../SOURCES.md#source-6ab1859e1defda052a84).

```json
{
  "body": "<p>In casual speech, てしまう becomes ちゃう, while でしまう becomes じゃう. The past forms are ちゃった and じゃった. Keep the distinction from the original verb form: 食べてしまった → 食べちゃった, but 飲んでしまった → 飲んじゃった. These are casual forms; use the full polite form when the situation calls for it.</p>",
  "title": "Short forms in casual conversation"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de67ce9e-b541-5d79-bfa6-413edf7e40a1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Short forms in casual conversation. Uraian membahas n4_te_shimau. Isi yang ditinjau: In casual speech, てしまう becomes ちゃう, while でしまう becomes じゃう. The past forms are ちゃった and じゃった. Keep the distinction from the original verb form: 食べてしまった → 食べちゃった, but 飲んでしまった → 飲んじゃった. These are casual forms; use the full polite form when the situation calls for it.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 3caf8d58fca92b5b12dba690629f31378064faec1a69081973549e90d020871f. [Katalog sumber](../SOURCES.md#source-d286faf98053ddf55410).

```json
{
  "body": "<p>Dalam percakapan santai, てしまう menjadi ちゃう, sedangkan でしまう menjadi じゃう. Bentuk lampaunya adalah ちゃった dan じゃった. Pertahankan perbedaan dari bentuk kata kerja asalnya: 食べてしまった → 食べちゃった, tetapi 飲んでしまった → 飲んじゃった. Ini adalah bentuk santai; gunakan bentuk sopan lengkap ketika situasinya memerlukan kesopanan.</p>",
  "title": "Bentuk singkat dalam percakapan santai"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eb1a6571-7683-5208-9e79-c56eef314002:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Thank someone for help and explain what went wrong. Uraian membahas n4_te_kurete_arigatou, n4_te_shimau. Isi yang ditinjau: In this lesson, thank someone for an action that helped you, choose a suitable expression for thanks or an apology, and describe an action with てしまう. Pay attention to the situation: てしまう can express an unwanted result, but it can also mean finishing something completely.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 757e7bbb656c10a4d6d4087761db3240cdf55a173685b714479a7c0f75b54ae3. [Katalog sumber](../SOURCES.md#source-1df2cdd56ed46b3ed486).

```json
{
  "body": "<p>In this lesson, thank someone for an action that helped you, choose a suitable expression for thanks or an apology, and describe an action with てしまう. Pay attention to the situation: てしまう can express an unwanted result, but it can also mean finishing something completely.</p>",
  "title": "Thank someone for help and explain what went wrong"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eb1a6571-7683-5208-9e79-c56eef314002:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Thank someone for help and explain what went wrong. Uraian membahas n4_te_kurete_arigatou, n4_te_shimau. Isi yang ditinjau: In this lesson, thank someone for an action that helped you, choose a suitable expression for thanks or an apology, and describe an action with てしまう. Pay attention to the situation: てしまう can express an unwanted result, but it can also mean finishing something completely.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 21fa6716952ec84abdae7c2ae7b813c48e00b3fc6830554dea621e099bcb5c9b. [Katalog sumber](../SOURCES.md#source-dbc37c0fdb170cbb50d6).

```json
{
  "body": "<p>Dalam pelajaran ini, kamu akan berterima kasih atas tindakan yang membantumu, memilih ungkapan terima kasih atau permintaan maaf yang sesuai, dan menjelaskan tindakan dengan てしまう. Perhatikan situasinya: てしまう dapat menyatakan hasil yang tidak diinginkan, tetapi juga dapat berarti menyelesaikan sesuatu sampai tuntas.</p>",
  "title": "Berterima kasih atas bantuan dan menjelaskan kejadian yang tidak diinginkan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eefe22c6-8342-5898-a9e3-88fec29b39ad:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: ごめん。君のジュースを飲んじゃった。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 6bf0c8d94e97bab80dcc239d171030370d2cd4a818146d7b7b2206ef11211b56. [Katalog sumber](../SOURCES.md#source-329c4a1602b10fd76582).

```json
{
  "japaneseSentence": "<p>ごめん。君のジュースを飲んじゃった。</p>",
  "translation": "<p>Sorry. I drank your juice.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eefe22c6-8342-5898-a9e3-88fec29b39ad:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: ごめん。君のジュースを飲んじゃった。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 70ea6ff0200f7317a497f6c6cad9781ea9e2ce7cf00c5c4bd6f1a7a849fdb3b7. [Katalog sumber](../SOURCES.md#source-7fcbb5cd28c0f5a757e5).

```json
{
  "japaneseSentence": "<p>ごめん。君のジュースを飲んじゃった。</p>",
  "translation": "<p>Maaf. Aku telanjur meminum jusmu.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fb5518f8-7feb-5c53-beb6-7ae897670d35:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: すみません。足を踏んでしまいました。

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 72132da0d9097e14a228e41705e0f2d001be11b224abb996ff6248ba847914a0. [Katalog sumber](../SOURCES.md#source-c0072711b73134b4ca97).

```json
{
  "japaneseSentence": "<p>すみません。足を踏んでしまいました。</p>",
  "translation": "<p>I'm sorry. I stepped on your foot.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fb5518f8-7feb-5c53-beb6-7ae897670d35:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_shimau: Contoh Jepang memperagakan n4_te_shimau. Isi yang ditinjau: すみません。足を踏んでしまいました。

Sumber ID, lesson gratitude-and-unintended-outcome; checksum 3cf2b390464b52db07f5fef527e836d0d58d3439bd7b9932cbeada6b89c277a7. [Katalog sumber](../SOURCES.md#source-94610daf89ab0e24b72f).

```json
{
  "japaneseSentence": "<p>すみません。足を踏んでしまいました。</p>",
  "translation": "<p>Maaf. Saya tidak sengaja menginjak kaki Anda.</p>"
}
```

##### Gain 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_shimau: Definisi skill TE Shimau: Use てしまう for an unintended or regretted outcome, or to emphasize completing an action.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson gratitude-and-unintended-outcome; checksum 01955778e6d37e842be244af02badc64cfde9e7ea5fda8ecfda393238e9b5dd7. [Katalog sumber](../SOURCES.md#source-eb69ac73a1bde27c460c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Shimau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Shimau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Shimau",
    "description": "Practice the te shimau pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Use てしまう for an unintended or regretted outcome, or to emphasize completing an action."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6ad6404c-5c24-5f14-b983-16646488af17:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson gratitude-and-unintended-outcome; checksum a189a8fb78848ff59122e2e7b63fc3039d97376ab46ba726f95cee1c1cc0a9b5. [Katalog sumber](../SOURCES.md#source-4b357b448a12a33be773).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Shimau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Shimau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hasil Tindakan dengan てしまう",
    "description": "Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan.",
    "grammar": {
      "meaning": "Gunakan てしまう untuk hasil yang tidak disengaja atau disesali, atau untuk menekankan penyelesaian tindakan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_ta_tokoro_da menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill TA Tokoro DA: An action has just finished, using verbた + ところだ.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson after-before-and-order-of-actions; checksum 4dafe6397390b4434738fcc8131064a629cac82f86ba010963bccc5686819e8f. [Katalog sumber](../SOURCES.md#source-893d4e58773a4abbe2b3).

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
    "title": "TA Tokoro DA",
    "description": "Practice the ta tokoro da pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "An action has just finished, using verbた + ところだ."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:aaee5cbe-1d00-5f5b-a72c-0f98da50ea5d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Tindakan baru saja selesai, memakai kata kerja bentukた + ところだ. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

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
| [kotobahub:lesson_content_blocks:16db3644-6fae-5b89-a9f0-822c3a9e1ea9:en](../SOURCES.md#source-f66f56eac7d249fca7bf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 今は忙しいです。後で電話します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:16db3644-6fae-5b89-a9f0-822c3a9e1ea9:id](../SOURCES.md#source-353750584c37ca89943f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 今は忙しいです。後で電話します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3477dc4c-4761-54ae-8f0f-68bfc398a3fc:en](../SOURCES.md#source-2071c6868d4bb23a80a8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 申し訳ありません: a formal apology. Penjelasan makna/pemakaian kosakata: 申し訳ありません（もうしわけありません） is a formal apology suited to a serious mistake or inconvenience, including a company's mistake when speaking to a customer. It can also carry apologetic gratitude when someone has taken on a burden for you; in this lesson's apology scenes, focus on acknowledging the mistake or inconvenience. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3477dc4c-4761-54ae-8f0f-68bfc398a3fc:id](../SOURCES.md#source-9c2d92ac13195b5f4efa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 申し訳ありません: a formal apology. Penjelasan makna/pemakaian kosakata: 申し訳ありません（もうしわけありません） is a formal apology suited to a serious mistake or inconvenience, including a company's mistake when speaking to a customer. It can also carry apologetic gratitude when someone has taken on a burden for you; in this lesson's apology scenes, focus on acknowledging the mistake or inconvenience. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3aa9fccc-1569-58e6-bc2d-fa3856439206:en](../SOURCES.md#source-4f4c60e6570060fa4bdb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Later and the final step. Penjelasan makna/pemakaian kosakata: Used on its own, 後で, read あとで, means later. The context supplies the starting point; it gives no exact time. 最後, read さいご, means the end or last part. Use 最後に to introduce the final step: the noun is 最後 and に connects it to the instruction. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3aa9fccc-1569-58e6-bc2d-fa3856439206:id](../SOURCES.md#source-3718a96ee7bf526683bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Later and the final step. Penjelasan makna/pemakaian kosakata: Used on its own, 後で, read あとで, means later. The context supplies the starting point; it gives no exact time. 最後, read さいご, means the end or last part. Use 最後に to introduce the final step: the noun is 最後 and に connects it to the instruction. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4df90d54-fcc7-57d9-8770-b04c46bf8a3c:en](../SOURCES.md#source-bb2d93237a35471ce8a3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: 最後に、名前を書いてください。 |
| [kotobahub:lesson_content_blocks:4df90d54-fcc7-57d9-8770-b04c46bf8a3c:id](../SOURCES.md#source-8533ba95963f679e3c59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: 最後に、名前を書いてください。 |
| [kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:en](../SOURCES.md#source-1efda9624f7a8a36e89c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_atode: Verbた + 後で / Noun + の後で 食べた後で、出かけます。 食べた後で、出かける。 |
| [kotobahub:lesson_content_blocks:65324db3-1500-530f-afd6-2647f3ee72e1:id](../SOURCES.md#source-8459d748dd1efae6a823) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_atode: Verbた + 後で / Noun + の後で 食べた後で、出かけます。 食べた後で、出かける。 |
| [kotobahub:lesson_content_blocks:6ea7beba-3dec-5f7c-bedd-096e1e90335d:en](../SOURCES.md#source-c4bae53dbd533409814f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: an everyday apology. Penjelasan makna/pemakaian kosakata: すみません, also written 済みません, can apologize for an everyday mistake or inconvenience. Use it here when you accidentally step on someone's foot or cause a small inconvenience. A short explanation can follow the apology. For a serious company error, the more formal 申し訳ありません is a better fit. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ea7beba-3dec-5f7c-bedd-096e1e90335d:id](../SOURCES.md#source-22e41ddf523f5104d783) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: an everyday apology. Penjelasan makna/pemakaian kosakata: すみません, also written 済みません, can apologize for an everyday mistake or inconvenience. Use it here when you accidentally step on someone's foot or cause a small inconvenience. A short explanation can follow the apology. For a serious company error, the more formal 申し訳ありません is a better fit. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ede12b6-102d-51b5-9482-ac1bd57ea5e9:en](../SOURCES.md#source-0fc1a603f5acedde48c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: こちらの手配に誤りがありました。申し訳ありません。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ede12b6-102d-51b5-9482-ac1bd57ea5e9:id](../SOURCES.md#source-ae95228a05a32d94f88e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: こちらの手配に誤りがありました。申し訳ありません。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6f76d5ef-86b0-5b73-9b92-3ed244ef28b3:en](../SOURCES.md#source-ab81eb585be48f34c098) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: After doing something. Uraian membahas n4_atode. Isi yang ditinjau: Use verbた + 後で for after doing something. The earlier action takes the plain past form even when both actions are still in the future. With a noun, use noun + の後で. This states order without requiring the next action to happen immediately. Make the final verb polite, rather than putting ました before 後で. |
| [kotobahub:lesson_content_blocks:6f76d5ef-86b0-5b73-9b92-3ed244ef28b3:id](../SOURCES.md#source-404249da3a02aaf7f4d3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: After doing something. Uraian membahas n4_atode. Isi yang ditinjau: Use verbた + 後で for after doing something. The earlier action takes the plain past form even when both actions are still in the future. With a noun, use noun + の後で. This states order without requiring the next action to happen immediately. Make the final verb polite, rather than putting ました before 後で. |
| [kotobahub:lesson_content_blocks:73d14fdd-6ef6-54fa-833d-37e69ed68ca8:en](../SOURCES.md#source-e1e61c3d59cedf7ab7b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 失礼します: acknowledge an interruption. Penjelasan makna/pemakaian kosakata: 失礼します（しつれいします） is a polite expression used when entering, leaving, or briefly interrupting, according to the situation. For example, after getting permission to enter a teacher's room, say 失礼します as you enter. It serves a different purpose from thanking someone for help. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:73d14fdd-6ef6-54fa-833d-37e69ed68ca8:id](../SOURCES.md#source-1c7b14fbf99368ed0707) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 失礼します: acknowledge an interruption. Penjelasan makna/pemakaian kosakata: 失礼します（しつれいします） is a polite expression used when entering, leaving, or briefly interrupting, according to the situation. For example, after getting permission to enter a teacher's room, say 失礼します as you enter. It serves a different purpose from thanking someone for help. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7fdd5ed2-b2dd-5f50-9845-29cf0e1d6aa0:en](../SOURCES.md#source-8a7dd8838e105f830392) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: First, then next. Penjelasan makna/pemakaian kosakata: まず, also written 先ず and read まず, means first or to begin with. It introduces the first step, rather than a ranking. 次に, read つぎに, introduces the next step and connects it to the one already described. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7fdd5ed2-b2dd-5f50-9845-29cf0e1d6aa0:id](../SOURCES.md#source-5759aac0939d1ca24ffd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: First, then next. Penjelasan makna/pemakaian kosakata: まず, also written 先ず and read まず, means first or to begin with. It introduces the first step, rather than a ranking. 次に, read つぎに, introduces the next step and connects it to the one already described. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:8e9e6ba3-2362-5424-8e9f-efc28abe5c7d:en](../SOURCES.md#source-7ea7e830e50c097168b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 授業の後で、図書館に行きます。 |
| [kotobahub:lesson_content_blocks:8e9e6ba3-2362-5424-8e9f-efc28abe5c7d:id](../SOURCES.md#source-82c829020511ecc3fef8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 授業の後で、図書館に行きます。 |
| [kotobahub:lesson_content_blocks:93a469c4-f8c9-52bc-be5c-e1ccd34967e7:en](../SOURCES.md#source-d42b206a9b42622b1d95) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 駅に着いた後で、友達に電話しました。 |
| [kotobahub:lesson_content_blocks:93a469c4-f8c9-52bc-be5c-e1ccd34967e7:id](../SOURCES.md#source-4717cf3ecd50df9a3c75) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_atode. Isi yang ditinjau: 駅に着いた後で、友達に電話しました。 |
| [kotobahub:lesson_content_blocks:afa440b2-e416-5a30-933e-90c7e02e6088:en](../SOURCES.md#source-865c10dfaa11ca31b73f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurete_arigatou. Isi yang ditinjau: 遅くまで手伝ってくれて、ありがとうございます。 |
| [kotobahub:lesson_content_blocks:afa440b2-e416-5a30-933e-90c7e02e6088:id](../SOURCES.md#source-b06d2562a1a59d6305f4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurete_arigatou. Isi yang ditinjau: 遅くまで手伝ってくれて、ありがとうございます。 |
| [kotobahub:lesson_content_blocks:bc01dd1c-0fb9-5dd9-b513-6b1b42c0d6ae:en](../SOURCES.md#source-21c47a058e67e04b3f1b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: まず、旅行の日を決めます。次に、ホテルを予約します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc01dd1c-0fb9-5dd9-b513-6b1b42c0d6ae:id](../SOURCES.md#source-e5f1e4b673153f0b8444) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: まず、旅行の日を決めます。次に、ホテルを予約します。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc95e82d-a004-539b-9e00-d72d46c7b58b:en](../SOURCES.md#source-ee5f5ed3dcb0f4c1fc33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: ありがとうございます: polite thanks. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: ありがとうございます is a polite thank-you. The vocabulary spelling 有難うございます has the same reading; the hiragana spelling is common. Use the expression to state your gratitude directly. When you also want to name an action that helped you, the pattern ～てくれてありがとうございます provides that detail. |
| [kotobahub:lesson_content_blocks:bc95e82d-a004-539b-9e00-d72d46c7b58b:id](../SOURCES.md#source-51a170582a52ce563377) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: ありがとうございます: polite thanks. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: ありがとうございます is a polite thank-you. The vocabulary spelling 有難うございます has the same reading; the hiragana spelling is common. Use the expression to state your gratitude directly. When you also want to name an action that helped you, the pattern ～てくれてありがとうございます provides that detail. |
| [kotobahub:lesson_content_blocks:e28553d8-d6d0-506c-8ea4-149f4cdff875:en](../SOURCES.md#source-ab91cf9a4ab7ed0b93b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: ありがとうございます。とてもうれしいです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e28553d8-d6d0-506c-8ea4-149f4cdff875:id](../SOURCES.md#source-8f5849ec99d756bd2fa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: ありがとうございます。とてもうれしいです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e5c6af57-df1f-5cb6-ba09-945811d8fbe6:en](../SOURCES.md#source-088f8bdbf1c4e845aeec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 失礼します。中に入ります。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e5c6af57-df1f-5cb6-ba09-945811d8fbe6:id](../SOURCES.md#source-2b61abef0ccf379914c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 失礼します。中に入ります。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e804d7e1-a085-5d47-aee2-e9c4c1100d56:en](../SOURCES.md#source-8625e7359e0e9fa29ce5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Thank someone for an action. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: Use a verb's て-form + くれてありがとう to thank someone directly for an action that benefited you or your group. Add ございます for a polite thank-you. This fits genuine help, such as someone carrying your bags or staying late to help you. For routine thanks without naming a helpful action, ありがとうございます is often enough. |
| [kotobahub:lesson_content_blocks:e804d7e1-a085-5d47-aee2-e9c4c1100d56:id](../SOURCES.md#source-4c7dff76e074c25409cc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Thank someone for an action. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: Use a verb's て-form + くれてありがとう to thank someone directly for an action that benefited you or your group. Add ございます for a polite thank-you. This fits genuine help, such as someone carrying your bags or staying late to help you. For routine thanks without naming a helpful action, ありがとうございます is often enough. |
| [kotobahub:lesson_content_blocks:f40f558f-a1c7-5af8-b41f-216c199b711a:en](../SOURCES.md#source-44e7a9f1f2a27c8647c1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_kurete_arigatou: Verb-て + くれてありがとう. Polite: verb-て + くれてありがとうございます. Polite past thank-you: verb-て + くれてありがとうございました. |
| [kotobahub:lesson_content_blocks:f40f558f-a1c7-5af8-b41f-216c199b711a:id](../SOURCES.md#source-c49745568dc64c823d1e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_kurete_arigatou: Verb-て + くれてありがとう. Polite: verb-て + くれてありがとうございます. Polite past thank-you: verb-て + くれてありがとうございました. |
| [kotobahub:skills:0e574517-ae96-5bf5-9b78-287c3f5691cf:en](../SOURCES.md#source-20a8d6b40c4a87022835) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_arigatougozaimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有難うございます: thank you. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e574517-ae96-5bf5-9b78-287c3f5691cf:id](../SOURCES.md#source-2a71944b68fef5da3ad7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_arigatougozaimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有難うございます: thank you. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2b217cbc-9d86-50e2-918e-4baafa9eaf04:en](../SOURCES.md#source-c91718f61e8c14475691) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 後で: later (on); afterwards. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2b217cbc-9d86-50e2-918e-4baafa9eaf04:id](../SOURCES.md#source-df1d37630a58795b0587) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 後で: later (on); afterwards. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2de74dbb-2342-576d-8727-7dd20e773b4a:en](../SOURCES.md#source-4731302379434c54a0f9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_mazu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 先ず: first (of all); firstly; to begin with. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2de74dbb-2342-576d-8727-7dd20e773b4a:id](../SOURCES.md#source-8741b3a8e8e73f279ca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_mazu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 先ず: first (of all); firstly; to begin with. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:en](../SOURCES.md#source-162bbdd1fbf97db72901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Atode: After an action or event, using verbた + あとで or nounのあとで.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:77cf43e6-53df-5080-a69a-d12b15a66acf:id](../SOURCES.md#source-6f9a204bc32d5590ddd6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_atode, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Atode: After an action or event, using verbた + あとで or nounのあとで.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78ddc639-4940-566f-9d04-36bb3b881e2f:en](../SOURCES.md#source-565b06630b4a071d6319) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_moushiwakearimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 申し訳ありません: I'm sorry; (it's) inexcusable; thank you very much (for help, etc.). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78ddc639-4940-566f-9d04-36bb3b881e2f:id](../SOURCES.md#source-f014decd4d0ea2e9a265) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_moushiwakearimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 申し訳ありません: I'm sorry; (it's) inexcusable; thank you very much (for help, etc.). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a9c16845-04bf-5751-b5c4-e0e87778cbf4:en](../SOURCES.md#source-be6335e6b604ef9bb863) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurete Arigatou: Thank someone for an action that benefited you using てくれてありがとう.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a9c16845-04bf-5751-b5c4-e0e87778cbf4:id](../SOURCES.md#source-7194d1d755ea3105a175) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurete Arigatou: Thank someone for an action that benefited you using てくれてありがとう.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d860fc02-1fb1-5da5-99bb-0168e72c0e2f:en](../SOURCES.md#source-fad8f9c79ab94df41e45) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_saigo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 最後: end; conclusion; last. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d860fc02-1fb1-5da5-99bb-0168e72c0e2f:id](../SOURCES.md#source-03f2a0cd417c6a3079da) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_saigo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 最後: end; conclusion; last. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e5e80afd-03d5-5a71-bb9e-c61b5640ec0f:en](../SOURCES.md#source-c97554440efde0508c3b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_shitsureishimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 失礼します: excuse me; pardon me; I beg your pardon. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e5e80afd-03d5-5a71-bb9e-c61b5640ec0f:id](../SOURCES.md#source-f8f1575e9f3d2a7c20d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_shitsureishimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 失礼します: excuse me; pardon me; I beg your pardon. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f208bee4-2f16-5880-a7ce-3c6b4cd7527e:en](../SOURCES.md#source-eb84dc0e13bc57f45044) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_tsugini, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 次に: next; then; after that. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f208bee4-2f16-5880-a7ce-3c6b4cd7527e:id](../SOURCES.md#source-1cec18e350d601f5c210) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ordering_vocab_tsugini, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 次に: next; then; after that. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fbb313aa-98ac-53f4-973c-608ba500df21:en](../SOURCES.md#source-29178d50ea685835ab2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fbb313aa-98ac-53f4-973c-608ba500df21:id](../SOURCES.md#source-a5e6f0b848e2957d1f2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:after-before-and-order-of-actions+gratitude-and-unintended-outcome tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-119 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
