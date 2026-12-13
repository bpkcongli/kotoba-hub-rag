# main-037 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Family: lesson-family:advice-wishes-and-regret+gratitude-and-unintended-outcome. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar membedakan kesalahan tak disengaja, rasa lega setelah bertindak, dan penyesalan atas tindakan yang tidak dilakukan.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Bedakan てしまう, てよかった, dan ばよかった dari fakta kejadian versus pilihan alternatif; jangan menganggap semua penyelesaian adalah penyesalan.

## generate: input runtime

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

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar membedakan kesalahan tak disengaja, rasa lega setelah bertindak, dan penyesalan atas tindakan yang tidak dilakukan. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "Bedakan てしまう, てよかった, dan ばよかった dari fakta kejadian versus pilihan alternatif; jangan menganggap semua penyelesaian adalah penyesalan.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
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

### Qrels

72 sumber dari 10 chunk eligible; 34 gain positif dan 38 gain 0. V1: 7 judgment; v2: 72. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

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

##### Gain 1: kotobahub:lesson_content_blocks:7c5fb53d-65f8-5650-a5e5-35255acf49d3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_yokatta, n4_te_yokatta: Offer advice and look back on a choice. Uraian membahas n4_tara_dou, n4_narubeku, n4_ba_yokatta, n4_te_yokatta. Isi yang ditinjau: Use たらどう to suggest an action, and なるべく to ask for effort within what is possible. When looking back, ばよかった expresses a choice you now wish you had made. てよかった expresses gladness or relief about what actually happened.

Sumber EN, lesson advice-wishes-and-regret; checksum 7e16327bcc524acaea9a7b6428b9e6d6498db6522becd8639bfc7423ee67051a. [Katalog sumber](../SOURCES.md#source-c972612b2a7273d8bb57).

```json
{
  "body": "<p>Use たらどう to suggest an action, and なるべく to ask for effort within what is possible. When looking back, ばよかった expresses a choice you now wish you had made. てよかった expresses gladness or relief about what actually happened.</p>",
  "title": "Offer advice and look back on a choice"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7c5fb53d-65f8-5650-a5e5-35255acf49d3:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan lega atas kejadian nyata dari penyesalan atas pilihan alternatif. Teks Memberi saran dan menilai kembali pilihan: Gunakan たらどう untuk menyarankan tindakan, dan なるべく untuk meminta upaya dalam batas yang memungkinkan. Saat melihat kembali masa lalu, ばよかった menyatakan pilihan yang kini kamu harap telah kamu ambil. てよかった menyatakan rasa senang atau lega atas hal yang benar-benar terjadi. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson advice-wishes-and-regret; checksum bbe291aeecdc81781c2a4df32d3360c25352054e2ea7a5ca3a229de65b156a8f. [Katalog sumber](../SOURCES.md#source-0d77b5b706c459add4b0).

```json
{
  "body": "<p>Gunakan たらどう untuk menyarankan tindakan, dan なるべく untuk meminta upaya dalam batas yang memungkinkan. Saat melihat kembali masa lalu, ばよかった menyatakan pilihan yang kini kamu harap telah kamu ambil. てよかった menyatakan rasa senang atau lega atas hal yang benar-benar terjadi.</p>",
  "title": "Memberi saran dan menilai kembali pilihan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:adb02020-bb33-5887-99f5-f5fc9ac223cd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_yokatta: Aturan bentuk untuk n4_ba_yokatta: Verbば + よかった looks back on a different choice that the speaker now wishes had happened. It often expresses regret: I should have done it, or I wish I had done it. Negative verbば + よかった expresses regret about doing something: I wish I had not done it. Form the negative conditional with なければ : 行く → 行かなければよかった. The event described by the conditional is the preferred alternative. Read the context to identify what actually happened. 昨日、傘を持っていけばよかったです。 I wish I had taken an umbrella yesterday. 道を間違えた。出る前に地図を見ればよかった。 I took the wrong way. I should have looked at the map before leaving. あの話をしなければよかった。 I wish I had not talked about that.

Sumber EN, lesson advice-wishes-and-regret; checksum fbd36ab567050d7613d26fa1841613e3f29366a20f9992fc915f8e0e874bfb51. [Katalog sumber](../SOURCES.md#source-4114d1c2111739369c33).

```json
{
  "skillCode": "n4_ba_yokatta",
  "ALL": "<p><strong>Verbば + よかった</strong> looks back on a different choice that the speaker now wishes had happened. It often expresses regret: I should have done it, or I wish I had done it.</p><p><strong>Negative verbば + よかった</strong> expresses regret about doing something: I wish I had not done it. Form the negative conditional with <strong>なければ</strong>: 行く → 行かなければよかった.</p><p>The event described by the conditional is the preferred alternative. Read the context to identify what actually happened.</p>",
  "POLITE": "<p>昨日、傘を持っていけばよかったです。<br>I wish I had taken an umbrella yesterday.</p>",
  "STANDARD": "<p>道を間違えた。出る前に地図を見ればよかった。<br>I took the wrong way. I should have looked at the map before leaving.</p><p>あの話をしなければよかった。<br>I wish I had not talked about that.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:adb02020-bb33-5887-99f5-f5fc9ac223cd:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verbaば + よかった melihat kembali pilihan lain yang kini diharapkan pembicara telah terjadi. Pola ini sering menyatakan penyesalan: seharusnya aku melakukannya, atau andai aku sudah melakukannya. Verba negatifば + よかった menyatakan penyesalan karena melakukan sesuatu: andai aku tidak melakukannya. Bentuk pengandaian negatif memakai なければ : 行く → 行かなければよかった. Kejadian pada bagian pengandaian adalah pilihan lain yang lebih diharapkan. Bacalah konteks untuk mengenali kejadian yang benar-benar berlangsung. | 昨日、傘を持っていけばよかったです。 Andai kemarin saya membawa payung. | 道を間違えた。出る前に地図を見ればよかった。 Aku salah jalan. Seharusnya aku melihat peta sebelum berangkat. あの話をしなければよかった。 Andai aku tidak membicarakan hal itu. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson advice-wishes-and-regret; checksum e72c43bc75061fd5c7660af9513d8c73da278577dcf84f4ab380fc314a1c70dc. [Katalog sumber](../SOURCES.md#source-80943c7017fa778499b0).

```json
{
  "skillCode": "n4_ba_yokatta",
  "ALL": "<p><strong>Verbaば + よかった</strong> melihat kembali pilihan lain yang kini diharapkan pembicara telah terjadi. Pola ini sering menyatakan penyesalan: seharusnya aku melakukannya, atau andai aku sudah melakukannya.</p><p><strong>Verba negatifば + よかった</strong> menyatakan penyesalan karena melakukan sesuatu: andai aku tidak melakukannya. Bentuk pengandaian negatif memakai <strong>なければ</strong>: 行く → 行かなければよかった.</p><p>Kejadian pada bagian pengandaian adalah pilihan lain yang lebih diharapkan. Bacalah konteks untuk mengenali kejadian yang benar-benar berlangsung.</p>",
  "POLITE": "<p>昨日、傘を持っていけばよかったです。<br>Andai kemarin saya membawa payung.</p>",
  "STANDARD": "<p>道を間違えた。出る前に地図を見ればよかった。<br>Aku salah jalan. Seharusnya aku melihat peta sebelum berangkat.</p><p>あの話をしなければよかった。<br>Andai aku tidak membicarakan hal itu.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:e86cd362-5a73-5949-875c-835fe1a9710b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_yokatta: Contoh Jepang memperagakan n4_te_yokatta. Isi yang ditinjau: 昨日は迷ったけれど、友達に相談してよかったです。

Sumber EN, lesson advice-wishes-and-regret; checksum 9bc8d055fd4e42154bc4ca614c40e43cd9780235daac3099a312e63e6f974ae5. [Katalog sumber](../SOURCES.md#source-6a235d1a7e847409199f).

```json
{
  "japaneseSentence": "<p>昨日は迷ったけれど、友達に相談してよかったです。</p>",
  "translation": "<p>I was unsure yesterday, but I am glad I talked to my friend.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e86cd362-5a73-5949-875c-835fe1a9710b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_yokatta: Contoh Jepang memperagakan n4_te_yokatta. Isi yang ditinjau: 昨日は迷ったけれど、友達に相談してよかったです。

Sumber ID, lesson advice-wishes-and-regret; checksum 8cb32549801f605769e2f0dd4b635787cfdbfb7893753877548759f1d46e3062. [Katalog sumber](../SOURCES.md#source-08b840d8915b2564935d).

```json
{
  "japaneseSentence": "<p>昨日は迷ったけれど、友達に相談してよかったです。</p>",
  "translation": "<p>Kemarin saya ragu, tetapi saya senang sudah berkonsultasi dengan teman.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:ff5cf227-70ab-552a-8af0-afc78ca87dc6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_yokatta: Aturan bentuk untuk n4_te_yokatta: Verbて + よかった expresses gladness or relief about an actual action or event: I am glad that it happened. The past ending in よかった evaluates that experience. For relief that something did not happen, use なくてよかった or ないでよかった , as appropriate to the sentence. For example, 忘れなくてよかった means being glad that you did not forget. For an い-adjective , remove its final い and add くて before よかった. For a noun or な-adjective , use で before よかった: 安くてよかった, 休みでよかった. この授業を受けてよかったです。 I am glad I took this class. 友達に会えてよかった。 I am glad I was able to see my friend. 鍵をなくさなくてよかった。 I am glad I did not lose my key.

Sumber EN, lesson advice-wishes-and-regret; checksum 34389016fc60866508a5c4f1d5c65d69e96c57ba88cc770715bacb76bf731092. [Katalog sumber](../SOURCES.md#source-0f9c87f9cd515f6c7d13).

```json
{
  "skillCode": "n4_te_yokatta",
  "ALL": "<p><strong>Verbて + よかった</strong> expresses gladness or relief about an actual action or event: I am glad that it happened. The past ending in よかった evaluates that experience.</p><p>For relief that something did not happen, use <strong>なくてよかった</strong> or <strong>ないでよかった</strong>, as appropriate to the sentence. For example, 忘れなくてよかった means being glad that you did not forget.</p><p>For an <strong>い-adjective</strong>, remove its final <strong>い</strong> and add <strong>くて</strong> before よかった. For a <strong>noun or な-adjective</strong>, use <strong>で</strong> before よかった: 安くてよかった, 休みでよかった.</p>",
  "POLITE": "<p>この授業を受けてよかったです。<br>I am glad I took this class.</p>",
  "STANDARD": "<p>友達に会えてよかった。<br>I am glad I was able to see my friend.</p><p>鍵をなくさなくてよかった。<br>I am glad I did not lose my key.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ff5cf227-70ab-552a-8af0-afc78ca87dc6:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verbaて + よかった menyatakan rasa senang atau lega atas tindakan maupun kejadian nyata: aku senang hal itu terjadi. Akhiran lampau pada よかった menilai pengalaman tersebut. Untuk rasa lega bahwa sesuatu tidak terjadi, gunakan なくてよかった atau ないでよかった , sesuai kalimatnya. Misalnya, 忘れなくてよかった berarti merasa lega karena tidak lupa. Untuk adjektivaい , hilangkan い terakhir lalu tambahkan くて sebelum よかった. Untuk nomina atau adjektivaな , gunakan で sebelum よかった: 安くてよかった, 休みでよかった. | この授業を受けてよかったです。 Saya senang telah mengikuti kelas ini. | 友達に会えてよかった。 Aku senang bisa bertemu temanku. 鍵をなくさなくてよかった。 Aku lega tidak kehilangan kunci. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson advice-wishes-and-regret; checksum 2c22d432610de4d927953d3f6c1eba41540ad9c1aeda0c6faee8d2f03c2f2132. [Katalog sumber](../SOURCES.md#source-a8aabfd094283679839d).

```json
{
  "skillCode": "n4_te_yokatta",
  "ALL": "<p><strong>Verbaて + よかった</strong> menyatakan rasa senang atau lega atas tindakan maupun kejadian nyata: aku senang hal itu terjadi. Akhiran lampau pada よかった menilai pengalaman tersebut.</p><p>Untuk rasa lega bahwa sesuatu tidak terjadi, gunakan <strong>なくてよかった</strong> atau <strong>ないでよかった</strong>, sesuai kalimatnya. Misalnya, 忘れなくてよかった berarti merasa lega karena tidak lupa.</p><p>Untuk <strong>adjektivaい</strong>, hilangkan <strong>い</strong> terakhir lalu tambahkan <strong>くて</strong> sebelum よかった. Untuk <strong>nomina atau adjektivaな</strong>, gunakan <strong>で</strong> sebelum よかった: 安くてよかった, 休みでよかった.</p>",
  "POLITE": "<p>この授業を受けてよかったです。<br>Saya senang telah mengikuti kelas ini.</p>",
  "STANDARD": "<p>友達に会えてよかった。<br>Aku senang bisa bertemu temanku.</p><p>鍵をなくさなくてよかった。<br>Aku lega tidak kehilangan kunci.</p>"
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

##### Gain 2: kotobahub:skills:84978d4b-1b19-535f-8fc6-3b15e3f0aeff:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_yokatta: Definisi skill TE Yokatta: Express being glad or relieved about what actually happened, using てよかった or a negative form.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson advice-wishes-and-regret; checksum 6db12c1b2f995f8e73c3267dae0a86da8b3fe1de635e4ee5143ce19af655247f. [Katalog sumber](../SOURCES.md#source-92138a822d0ba93c590f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Yokatta",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Yokatta"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Yokatta",
    "description": "Practice the te yokatta pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express being glad or relieved about what actually happened, using てよかった or a negative form."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:84978d4b-1b19-535f-8fc6-3b15e3f0aeff:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menyatakan rasa senang atau lega atas hal yang benar-benar terjadi, memakai てよかった atau bentuk negatifnya. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson advice-wishes-and-regret; checksum 3ebaddc44efe63b1ecda81dce8f01cf0152615c630e7941a4872da156a9e23dd. [Katalog sumber](../SOURCES.md#source-a260bea1f9cc8c968b6a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Yokatta",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Yokatta"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Syukur atau Lega dengan てよかった",
    "description": "Menyatakan rasa senang atau lega atas hal yang benar-benar terjadi, memakai てよかった atau bentuk negatifnya.",
    "grammar": {
      "meaning": "Menyatakan rasa senang atau lega atas hal yang benar-benar terjadi, memakai てよかった atau bentuk negatifnya."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:f0356825-4542-5164-9bf6-efd4dd38e3a3:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_ba_yokatta: Definisi skill BA Yokatta: Regret a past choice by saying it would have been good if an action had, or had not, been done.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson advice-wishes-and-regret; checksum 0c39759d12d8baca16ed80e343630a04d214400b3fd781abf81d184e2c267481. [Katalog sumber](../SOURCES.md#source-bb21551cc6da6989d0b2).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "BA Yokatta",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "BA Yokatta"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "BA Yokatta",
    "description": "Practice the ba yokatta pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Regret a past choice by saying it would have been good if an action had, or had not, been done."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:f0356825-4542-5164-9bf6-efd4dd38e3a3:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menyesali pilihan lampau dengan menyatakan akan lebih baik jika tindakan dilakukan atau tidak dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson advice-wishes-and-regret; checksum ca56bfb9fbafd755223b11426a32d210bf911a9206ed87dcf50afafa07e2a6e5. [Katalog sumber](../SOURCES.md#source-2527da1a812d8b1575bc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "BA Yokatta",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "BA Yokatta"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Penyesalan dengan ばよかった",
    "description": "Menyesali pilihan lampau dengan menyatakan akan lebih baik jika tindakan dilakukan atau tidak dilakukan.",
    "grammar": {
      "meaning": "Menyesali pilihan lampau dengan menyatakan akan lebih baik jika tindakan dilakukan atau tidak dilakukan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:3477dc4c-4761-54ae-8f0f-68bfc398a3fc:en](../SOURCES.md#source-2071c6868d4bb23a80a8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 申し訳ありません: a formal apology. Penjelasan makna/pemakaian kosakata: 申し訳ありません（もうしわけありません） is a formal apology suited to a serious mistake or inconvenience, including a company's mistake when speaking to a customer. It can also carry apologetic gratitude when someone has taken on a burden for you; in this lesson's apology scenes, focus on acknowledging the mistake or inconvenience. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:3477dc4c-4761-54ae-8f0f-68bfc398a3fc:id](../SOURCES.md#source-9c2d92ac13195b5f4efa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 申し訳ありません: a formal apology. Penjelasan makna/pemakaian kosakata: 申し訳ありません（もうしわけありません） is a formal apology suited to a serious mistake or inconvenience, including a company's mistake when speaking to a customer. It can also carry apologetic gratitude when someone has taken on a burden for you; in this lesson's apology scenes, focus on acknowledging the mistake or inconvenience. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:5dcc7daa-d0ba-5be0-bd26-d6026058d0d2:en](../SOURCES.md#source-233d3e4acb43e323a6c1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_narubeku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_narubeku: なるべく is an adverb meaning as much as possible or as far as possible. Put it before the action or phrase it modifies. It does not conjugate. It often describes a practical effort or request within what is possible. The precise aim comes from the following phrase: なるべく早く asks for an early time, while なるべく小さい声で asks for a low voice. 子どもが寝ているので、なるべく小さい声で話してください。 The child is sleeping, so please keep your voice as low as possible. 近い所へは、なるべく歩いて行く。 I walk to nearby places whenever possible. |
| [kotobahub:lesson_content_blocks:5dcc7daa-d0ba-5be0-bd26-d6026058d0d2:id](../SOURCES.md#source-173bd1fbcc3a663c001e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_narubeku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_narubeku: なるべく is an adverb meaning as much as possible or as far as possible. Put it before the action or phrase it modifies. It does not conjugate. It often describes a practical effort or request within what is possible. The precise aim comes from the following phrase: なるべく早く asks for an early time, while なるべく小さい声で asks for a low voice. 子どもが寝ているので、なるべく小さい声で話してください。 The child is sleeping, so please keep your voice as low as possible. 近い所へは、なるべく歩いて行く。 I walk to nearby places whenever possible. |
| [kotobahub:lesson_content_blocks:6ea7beba-3dec-5f7c-bedd-096e1e90335d:en](../SOURCES.md#source-c4bae53dbd533409814f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: an everyday apology. Penjelasan makna/pemakaian kosakata: すみません, also written 済みません, can apologize for an everyday mistake or inconvenience. Use it here when you accidentally step on someone's foot or cause a small inconvenience. A short explanation can follow the apology. For a serious company error, the more formal 申し訳ありません is a better fit. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ea7beba-3dec-5f7c-bedd-096e1e90335d:id](../SOURCES.md#source-22e41ddf523f5104d783) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: an everyday apology. Penjelasan makna/pemakaian kosakata: すみません, also written 済みません, can apologize for an everyday mistake or inconvenience. Use it here when you accidentally step on someone's foot or cause a small inconvenience. A short explanation can follow the apology. For a serious company error, the more formal 申し訳ありません is a better fit. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ede12b6-102d-51b5-9482-ac1bd57ea5e9:en](../SOURCES.md#source-0fc1a603f5acedde48c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: こちらの手配に誤りがありました。申し訳ありません。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6ede12b6-102d-51b5-9482-ac1bd57ea5e9:id](../SOURCES.md#source-ae95228a05a32d94f88e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: こちらの手配に誤りがありました。申し訳ありません。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:73d14fdd-6ef6-54fa-833d-37e69ed68ca8:en](../SOURCES.md#source-e1e61c3d59cedf7ab7b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 失礼します: acknowledge an interruption. Penjelasan makna/pemakaian kosakata: 失礼します（しつれいします） is a polite expression used when entering, leaving, or briefly interrupting, according to the situation. For example, after getting permission to enter a teacher's room, say 失礼します as you enter. It serves a different purpose from thanking someone for help. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:73d14fdd-6ef6-54fa-833d-37e69ed68ca8:id](../SOURCES.md#source-1c7b14fbf99368ed0707) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 失礼します: acknowledge an interruption. Penjelasan makna/pemakaian kosakata: 失礼します（しつれいします） is a polite expression used when entering, leaving, or briefly interrupting, according to the situation. For example, after getting permission to enter a teacher's room, say 失礼します as you enter. It serves a different purpose from thanking someone for help. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:afa440b2-e416-5a30-933e-90c7e02e6088:en](../SOURCES.md#source-865c10dfaa11ca31b73f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurete_arigatou. Isi yang ditinjau: 遅くまで手伝ってくれて、ありがとうございます。 |
| [kotobahub:lesson_content_blocks:afa440b2-e416-5a30-933e-90c7e02e6088:id](../SOURCES.md#source-b06d2562a1a59d6305f4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurete_arigatou. Isi yang ditinjau: 遅くまで手伝ってくれて、ありがとうございます。 |
| [kotobahub:lesson_content_blocks:bc95e82d-a004-539b-9e00-d72d46c7b58b:en](../SOURCES.md#source-ee5f5ed3dcb0f4c1fc33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: ありがとうございます: polite thanks. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: ありがとうございます is a polite thank-you. The vocabulary spelling 有難うございます has the same reading; the hiragana spelling is common. Use the expression to state your gratitude directly. When you also want to name an action that helped you, the pattern ～てくれてありがとうございます provides that detail. |
| [kotobahub:lesson_content_blocks:bc95e82d-a004-539b-9e00-d72d46c7b58b:id](../SOURCES.md#source-51a170582a52ce563377) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: ありがとうございます: polite thanks. Uraian membahas n4_te_kurete_arigatou. Isi yang ditinjau: ありがとうございます is a polite thank-you. The vocabulary spelling 有難うございます has the same reading; the hiragana spelling is common. Use the expression to state your gratitude directly. When you also want to name an action that helped you, the pattern ～てくれてありがとうございます provides that detail. |
| [kotobahub:lesson_content_blocks:c0982da2-b4f4-5f97-8954-36bd072cab98:en](../SOURCES.md#source-efd8a666bb7cc350967e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_dou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tara_dou: Verb past form + ら + どう suggests an action: how about doing it? For example, 休む becomes 休んだらどう. Here the past-shaped たら form presents the proposed action; it does not report that the action already happened. たらどうですか is polite, but the suggestion can still sound critical or intrusive depending on the situation and tone. Consider whether the listener wants advice. 分からないところは、先生に聞いたらどうですか。 How about asking the teacher about the parts you do not understand? 疲れているなら、少し休んだらどう？ If you are tired, how about taking a short rest? |
| [kotobahub:lesson_content_blocks:c0982da2-b4f4-5f97-8954-36bd072cab98:id](../SOURCES.md#source-7665a8171fbc451acd46) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_dou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tara_dou: Verb past form + ら + どう suggests an action: how about doing it? For example, 休む becomes 休んだらどう. Here the past-shaped たら form presents the proposed action; it does not report that the action already happened. たらどうですか is polite, but the suggestion can still sound critical or intrusive depending on the situation and tone. Consider whether the listener wants advice. 分からないところは、先生に聞いたらどうですか。 How about asking the teacher about the parts you do not understand? 疲れているなら、少し休んだらどう？ If you are tired, how about taking a short rest? |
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
| [kotobahub:skills:32d6a704-734b-56bf-85ea-e4cd401024f4:en](../SOURCES.md#source-d3a8164878dee2ddb522) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_narubeku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Narubeku: Use the adverb なるべく before an action to ask for or aim at doing it as far as possible.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:32d6a704-734b-56bf-85ea-e4cd401024f4:id](../SOURCES.md#source-4dcf7a03f692e05d9645) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_narubeku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Narubeku: Use the adverb なるべく before an action to ask for or aim at doing it as far as possible.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78ddc639-4940-566f-9d04-36bb3b881e2f:en](../SOURCES.md#source-565b06630b4a071d6319) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_moushiwakearimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 申し訳ありません: I'm sorry; (it's) inexcusable; thank you very much (for help, etc.). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78ddc639-4940-566f-9d04-36bb3b881e2f:id](../SOURCES.md#source-f014decd4d0ea2e9a265) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_moushiwakearimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 申し訳ありません: I'm sorry; (it's) inexcusable; thank you very much (for help, etc.). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a9c16845-04bf-5751-b5c4-e0e87778cbf4:en](../SOURCES.md#source-be6335e6b604ef9bb863) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurete Arigatou: Thank someone for an action that benefited you using てくれてありがとう.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a9c16845-04bf-5751-b5c4-e0e87778cbf4:id](../SOURCES.md#source-7194d1d755ea3105a175) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurete_arigatou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurete Arigatou: Thank someone for an action that benefited you using てくれてありがとう.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c41c74de-bdfe-5b63-be67-9a15a0838946:en](../SOURCES.md#source-29b01714c4bc44caa768) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_dou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tara Dou: Suggest that someone do something with a verb in the たら form plus どう; tone and relationship affect how it is received.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c41c74de-bdfe-5b63-be67-9a15a0838946:id](../SOURCES.md#source-8694a941a4caa09dce8b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_dou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tara Dou: Suggest that someone do something with a verb in the たら form plus どう; tone and relationship affect how it is received.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e5e80afd-03d5-5a71-bb9e-c61b5640ec0f:en](../SOURCES.md#source-c97554440efde0508c3b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_shitsureishimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 失礼します: excuse me; pardon me; I beg your pardon. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e5e80afd-03d5-5a71-bb9e-c61b5640ec0f:id](../SOURCES.md#source-f8f1575e9f3d2a7c20d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_shitsureishimasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 失礼します: excuse me; pardon me; I beg your pardon. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fbb313aa-98ac-53f4-973c-608ba500df21:en](../SOURCES.md#source-29178d50ea685835ab2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fbb313aa-98ac-53f4-973c-608ba500df21:id](../SOURCES.md#source-a5e6f0b848e2957d1f2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_service_and_apology_bundle_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-007 (v1–v4) juga menguji jumlah maksimum dan STRETCH, tetapi targetnya verba sopan/nonlampau/tujuan. Kesamaan beban 16–20 soal adalah dimensi desain bersama, bukan bukti tujuan latihan sama. Family lesson-family:advice-wishes-and-regret+gratitude-and-unintended-outcome tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-037 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
