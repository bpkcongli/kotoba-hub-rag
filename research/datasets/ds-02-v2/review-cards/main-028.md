# main-028 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Family: lesson-family:guessing-probability-and-uncertainty. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar menyatakan kemungkinan sebagai perkiraan berdasar bukti tentang kedatangan kereta.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

かもしれない menyatakan kemungkinan; はずだ ekspektasi berdasar alasan. Keduanya bukan probabilitas numerik dan dapat bertumpang tindih menurut konteks.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_kamoshirenai",
        "title": "Kemungkinan dengan かもしれない",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_hazu_da",
        "title": "Perkiraan Beralasan dengan はずだ",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_kamoshirenai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_kamoshirenai",
        "summary": "Pelajar menyatakan kemungkinan sebagai perkiraan berdasar bukti tentang kedatangan kereta."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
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
    "requestId": "91000000-0000-4000-8000-000000000056"
  },
  "questionCount": 4,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar menyatakan kemungkinan sebagai perkiraan berdasar bukti tentang kedatangan kereta. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "かもしれない menyatakan kemungkinan; はずだ ekspektasi berdasar alasan. Keduanya bukan probabilitas numerik dan dapat bertumpang tindih menurut konteks.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_kamoshirenai",
      "n4_hazu_da"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

52 sumber dari 6 chunk eligible; 26 gain positif dan 26 gain 0. V1: 4 judgment; v2: 52. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 6f4aba20046b324f3ef729ea534a81828e45f1f7bec5449e3dce65119c06213b. [Katalog sumber](../SOURCES.md#source-5b182a29a535eccb653f).

```json
{
  "body": "<p><strong>来ないはずだ</strong> means you expect someone not to come. The expected event is negative. <strong>来るはずがない</strong> rejects the possibility of that person coming.</p><p>The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.</p>",
  "title": "Notice where the negative goes"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 92282642eb6897784fa4e4c3e01362714e344ac687aec5e48ff28acbfd3aca7b. [Katalog sumber](../SOURCES.md#source-6d99360446734ef07486).

```json
{
  "body": "<p><strong>来ないはずだ</strong> berarti kamu memperkirakan seseorang tidak akan datang. Peristiwa yang diperkirakan berbentuk negatif. <strong>来るはずがない</strong> menolak kemungkinan orang itu datang.</p><p>Situasinya bisa bertumpang tindih, tetapi penekanannya berbeda: ketidakhadiran yang diperkirakan atau penilaian kuat bahwa kedatangannya tidak masuk akal.</p>",
  "title": "Perhatikan letak bentuk negatif"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Aturan bentuk untuk n4_kamoshirenai: Verb plain form / い-adjective plain form + かもしれない Noun / な-adjective stem + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Do not insert だ after an affirmative present noun or な-adjective.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum a94e99aac6481a31a64e72e0b3c5e9c525e8d2543966532fe7ca0d00c789f44f. [Katalog sumber](../SOURCES.md#source-5edb57c807bcf10e143b).

```json
{
  "skillCode": "n4_kamoshirenai",
  "ALL": "<p>Verb plain form / い-adjective plain form + <strong>かもしれない</strong></p><p>Noun / な-adjective stem + <strong>かもしれない</strong></p><p>行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない</p><p>Do not insert だ after an affirmative present noun or な-adjective.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk biasa / kata sifat い bentuk biasa + かもしれない Kata benda / dasar kata sifat な + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Jangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 011335143f3457214936deae1ed083bdb75006853881e7f70dd92ab6d8a3f11c. [Katalog sumber](../SOURCES.md#source-5f83daeb0e5a9e16641d).

```json
{
  "skillCode": "n4_kamoshirenai",
  "ALL": "<p>Kata kerja bentuk biasa / kata sifat い bentuk biasa + <strong>かもしれない</strong></p><p>Kata benda / dasar kata sifat な + <strong>かもしれない</strong></p><p>行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない</p><p>Jangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Aturan bentuk untuk n4_hazu_da: Verb plain form / い-adjective plain form + はずだ な-adjective stem + なはずだ ; noun + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Use はずです for a polite ending.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum bbdd08975c46ab721a42b9d4068b4e9c1729c7989077be61e2fd1e880abc40dd. [Katalog sumber](../SOURCES.md#source-f5047ebca3365563e255).

```json
{
  "skillCode": "n4_hazu_da",
  "ALL": "<p>Verb plain form / い-adjective plain form + <strong>はずだ</strong></p><p>な-adjective stem + <strong>なはずだ</strong>; noun + <strong>のはずだ</strong></p><p>来るはずだ・安いはずだ・静かなはずだ・休みのはずだ</p><p>Use はずです for a polite ending.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk biasa / kata sifat い bentuk biasa + はずだ Dasar kata sifat な + なはずだ ; kata benda + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Gunakan はずです untuk akhiran sopan. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum bbe6dd1570848413c1adf924e6cc537f90bf0a04e339ae93c73017f9a3bcb377. [Katalog sumber](../SOURCES.md#source-c49c43f678dedf4ed486).

```json
{
  "skillCode": "n4_hazu_da",
  "ALL": "<p>Kata kerja bentuk biasa / kata sifat い bentuk biasa + <strong>はずだ</strong></p><p>Dasar kata sifat な + <strong>なはずだ</strong>; kata benda + <strong>のはずだ</strong></p><p>来るはずだ・安いはずだ・静かなはずだ・休みのはずだ</p><p>Gunakan はずです untuk akhiran sopan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 00156a28ae6999a43a63e3f1573ef0b7ded5453604f474ba2cd915f6b859b412. [Katalog sumber](../SOURCES.md#source-9520c70f5e1fc335da72).

```json
{
  "body": "<p><strong>もしかしたら</strong> means “perhaps” or “maybe.” It often introduces a possibility followed by <strong>かもしれない</strong>. The spelling 若しかしたら exists, but kana is usual.</p>",
  "title": "もしかしたら: bring up a possibility"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum fc42cbaaf8dce2240eb19a5f3e028e30e621f53cc6c8b90601f5f33ba2296b5c. [Katalog sumber](../SOURCES.md#source-9732b0fff53e97c54def).

```json
{
  "body": "<p><strong>もしかしたら</strong> berarti “mungkin saja” atau “barangkali.” Kata ini sering memperkenalkan kemungkinan yang dilanjutkan dengan <strong>かもしれない</strong>. Penulisan 若しかしたら ada, tetapi biasanya digunakan kana.</p>",
  "title": "もしかしたら: ungkapkan kemungkinan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 624c6e21bf24ceb5d04d29ecf4d0f5a937e27b4246114cf08234c838279f1f9e. [Katalog sumber](../SOURCES.md#source-f776c87c2aaeb9cb33ca).

```json
{
  "japaneseSentence": "<p>今日は店が休みかもしれません。</p>",
  "translation": "<p>The shop might be closed today.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 10f66efbea5617db41be3b253d5c7ab43802e347a60e040c4102b2b802fb875f. [Katalog sumber](../SOURCES.md#source-b20469fbb9dcf2e22f7e).

```json
{
  "japaneseSentence": "<p>今日は店が休みかもしれません。</p>",
  "translation": "<p>Toko itu mungkin tutup hari ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Expect something because you have a reason. Uraian membahas n4_hazu_da. Isi yang ditinjau: Use はずだ when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six. This “should” describes an expectation. It does not tell someone what they ought to do.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 691d74a9c2ad70029f3a32159aa9d2d65881fa965a49302ddfde2f7afaaf5dfb. [Katalog sumber](../SOURCES.md#source-17c97927604e2c060b93).

```json
{
  "body": "<p>Use <strong>はずだ</strong> when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six.</p><p>This “should” describes an expectation. It does not tell someone what they ought to do.</p>",
  "title": "Expect something because you have a reason"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan harapan berdasarkan informasi/alasan, bukan kewajiban atau saran. Teks Perkirakan sesuatu karena ada alasannya: Gunakan はずだ ketika fakta, rencana, perhitungan, atau bukti lain memberi alasan untuk memperkirakan sesuatu. Jika jadwal menyebutkan kedatangan pukul enam, kamu bisa mengatakan kereta itu seharusnya tiba pukul enam. “Seharusnya” di sini menyatakan perkiraan, bukan kewajiban atau saran untuk seseorang. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 66dc6da3fad7977a0ecf4afc3f66f9ce0b5e66308ba50103295e26ff8b60c011. [Katalog sumber](../SOURCES.md#source-22cc1db35d73d72d8630).

```json
{
  "body": "<p>Gunakan <strong>はずだ</strong> ketika fakta, rencana, perhitungan, atau bukti lain memberi alasan untuk memperkirakan sesuatu. Jika jadwal menyebutkan kedatangan pukul enam, kamu bisa mengatakan kereta itu seharusnya tiba pukul enam.</p><p>“Seharusnya” di sini menyatakan perkiraan, bukan kewajiban atau saran untuk seseorang.</p>",
  "title": "Perkirakan sesuatu karena ada alasannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 2a2bddc2410562d64fee6413215bd599ae69fb7daec89714d7dbd72d3ae5a91d. [Katalog sumber](../SOURCES.md#source-183f7bf84cfb79b05e5e).

```json
{
  "japaneseSentence": "<p>ホームページに九時に開くと書いてあるので、店はもう開いているはずです。</p>",
  "translation": "<p>The website says it opens at nine, so the shop should already be open.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 0c9d9bdbfa7dc670a0bc711fde85a4e291967d3c08f975358926b096b37aa276. [Katalog sumber](../SOURCES.md#source-dacf3221c3b1ecfe1d1d).

```json
{
  "japaneseSentence": "<p>ホームページに九時に開くと書いてあるので、店はもう開いているはずです。</p>",
  "translation": "<p>Di situsnya tertulis buka pukul sembilan, jadi toko itu seharusnya sudah buka.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 5c5aa2832fae7f136a655c936f12cd15529f86de6793d96f17fb03b3cc985be6. [Katalog sumber](../SOURCES.md#source-56a2051ca55dff4d5f81).

```json
{
  "japaneseSentence": "<p>もしかしたら、田中さんは会議中かもしれません。</p>",
  "translation": "<p>Maybe Tanaka is in a meeting.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum f57f504218c45641879fdbcd676846844ba844de66ab7c3b92e81dedf4dc1267. [Katalog sumber](../SOURCES.md#source-0c4fdc02641722d161f0).

```json
{
  "japaneseSentence": "<p>もしかしたら、田中さんは会議中かもしれません。</p>",
  "translation": "<p>Barangkali Tanaka sedang rapat.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai, n4_hazu_da: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 9674c0310d682a30a9156cfa0173ba1e3f57999d4e4510952e4ce88c96e5ac78. [Katalog sumber](../SOURCES.md#source-f5301e611365668615ba).

```json
{
  "body": "<p><strong>かもしれない</strong> leaves a possibility open. <strong>はずだ</strong> gives an expectation supported by information or reasoning. <strong>はずがない</strong> strongly rejects a conclusion because it conflicts with what you know.</p><p>These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.</p>",
  "title": "Possibility, expectation, and disbelief"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai, n4_hazu_da: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 1fe05974efd10e13ee2b6e5dba0bfa1c2919bdbae91e1c92e9789f6f27a3e9bd. [Katalog sumber](../SOURCES.md#source-0f820c50dd4792118900).

```json
{
  "body": "<p><strong>かもしれない</strong> menyatakan kemungkinan yang masih terbuka. <strong>はずだ</strong> menyampaikan perkiraan berdasarkan informasi atau penalaran. <strong>はずがない</strong> menolak kesimpulan dengan tegas karena bertentangan dengan hal yang kamu ketahui.</p><p>Ungkapan ini menyampaikan penilaian penutur. Penilaian yang disampaikan dengan yakin pun bisa ternyata keliru.</p>",
  "title": "Kemungkinan, perkiraan, dan ketidakpercayaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Say that something might be true. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Use かもしれない when something is possible but you cannot state it as a fact. It can describe future events, present situations, or a possible explanation of what already happened. The polite form is かもしれません . Casual speech sometimes shortens it to かも .

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 376e58264cf0c1a3e0283427e8994b9a78da1041aea846c99e471e8bdbe12e10. [Katalog sumber](../SOURCES.md#source-1bc2ee64b0c1d2ddf174).

```json
{
  "body": "<p>Use <strong>かもしれない</strong> when something is possible but you cannot state it as a fact. It can describe future events, present situations, or a possible explanation of what already happened.</p><p>The polite form is <strong>かもしれません</strong>. Casual speech sometimes shortens it to <strong>かも</strong>.</p>",
  "title": "Say that something might be true"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kemungkinan tanpa pernyataan kepastian dan bentuk sopan かもしれません. Teks Nyatakan bahwa sesuatu mungkin benar: Gunakan かもしれない ketika sesuatu mungkin benar, tetapi belum dapat dinyatakan sebagai fakta. Bentuk ini bisa menjelaskan kejadian mendatang, keadaan sekarang, atau kemungkinan penjelasan kejadian yang sudah berlalu. Bentuk sopannya かもしれません . Dalam percakapan santai, bentuk ini kadang disingkat menjadi かも . Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 670d4d963f02bf1030795c91d34695864aa68235e56962219605c213a404a82b. [Katalog sumber](../SOURCES.md#source-3c38760869c01285315d).

```json
{
  "body": "<p>Gunakan <strong>かもしれない</strong> ketika sesuatu mungkin benar, tetapi belum dapat dinyatakan sebagai fakta. Bentuk ini bisa menjelaskan kejadian mendatang, keadaan sekarang, atau kemungkinan penjelasan kejadian yang sudah berlalu.</p><p>Bentuk sopannya <strong>かもしれません</strong>. Dalam percakapan santai, bentuk ini kadang disingkat menjadi <strong>かも</strong>.</p>",
  "title": "Nyatakan bahwa sesuatu mungkin benar"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum fadec53164aec0741726f07a9196f54f15bdf9216acd589be41bf194a553bdc6. [Katalog sumber](../SOURCES.md#source-597077c574ef9f0968ea).

```json
{
  "body": "<p>Put the event’s negative or past form before <strong>かもしれない</strong>: 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten.</p><p>休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement.</p>",
  "title": "The uncertain part can be negative or past"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 078bb74fe6412d028b6831edddcef8d3a3903c93ba6f2ef130fec822899e3c5b. [Katalog sumber](../SOURCES.md#source-2d65a6006fbd91f1f9f8).

```json
{
  "body": "<p>Letakkan bentuk negatif atau lampau sebelum <strong>かもしれない</strong>: 来ないかもしれない berarti seseorang mungkin tidak datang; 忘れたかもしれない berarti seseorang mungkin sudah lupa.</p><p>休みだったかもしれない dan 静かではないかもしれない mempertahankan waktu atau negasi di dalam pernyataan yang belum pasti.</p>",
  "title": "Hal yang belum pasti bisa negatif atau sudah terjadi"
}
```

##### Gain 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_hazu_da: Definisi skill Hazu DA: Express an expectation based on information or reasoning, rather than advice or obligation.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum fc924d748b9104da01f0090a5a0a397f737be51a0dbe0852d508d5495d170674. [Katalog sumber](../SOURCES.md#source-f02093def6d59401f898).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Hazu DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Hazu DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hazu DA",
    "description": "Practice the hazu da pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express an expectation based on information or reasoning, rather than advice or obligation."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 67950167a350934b6aeed7f905ce4dfaa5570e9e294d70a3f548e2945c43eb32. [Katalog sumber](../SOURCES.md#source-2fa0ed863556d40c9761).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Hazu DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Hazu DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Perkiraan Beralasan dengan はずだ",
    "description": "Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban.",
    "grammar": {
      "meaning": "Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_kamoshirenai: Definisi skill Kamoshirenai: Express that something may be true; omit declarative だ after a noun or na-adjective.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum c4d3adfc5f9172f3cfc015519deb1b48dfeabc75760971375e05d7e9d04c1f0b. [Katalog sumber](../SOURCES.md#source-a8d1cfae16165f0520e9).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Kamoshirenai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Kamoshirenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kamoshirenai",
    "description": "Practice the kamoshirenai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express that something may be true; omit declarative だ after a noun or na-adjective."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum f155ba77e643f8e125da0cca65d67178e2ebd00c7d1a443a55fef64c783cda3c. [Katalog sumber](../SOURCES.md#source-341f5d1152b8031903a3).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Kamoshirenai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Kamoshirenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kemungkinan dengan かもしれない",
    "description": "Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na.",
    "grammar": {
      "meaning": "Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:en](../SOURCES.md#source-cea3ffe66dd6d6f8029a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:id](../SOURCES.md#source-85640f9b44c92e932b00) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:en](../SOURCES.md#source-83caa71e0f5b28db2bb6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:id](../SOURCES.md#source-c8e99fdf2621d7f393d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:en](../SOURCES.md#source-e68c5d23159462a4b4e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:id](../SOURCES.md#source-d24311f8d419c233bc2c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:en](../SOURCES.md#source-25df650d7ae33b9f0e7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:id](../SOURCES.md#source-bc181641ba63fd952964) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:en](../SOURCES.md#source-e973be11f8c19644e5ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:id](../SOURCES.md#source-259159eb828aad14052b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:en](../SOURCES.md#source-afc87da15e2900c7e99b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:id](../SOURCES.md#source-55571317e727bc625e8a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:en](../SOURCES.md#source-e352e085d7cf157eb831) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:id](../SOURCES.md#source-d8e6f2ab2a090b92fea7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:en](../SOURCES.md#source-75d464232798c53e2aba) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:id](../SOURCES.md#source-8dad13d19cc5454a4815) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:en](../SOURCES.md#source-fcaadd44d25f1a5e2c0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:id](../SOURCES.md#source-3e3a40b025e6c637637d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:en](../SOURCES.md#source-2f8e316fac63dec13426) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:id](../SOURCES.md#source-98f894a7dd8c90392e67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:en](../SOURCES.md#source-de425ad28d9b7172ffb4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:id](../SOURCES.md#source-d50f8a7192a041093013) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:en](../SOURCES.md#source-7e30865381a62903b7dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:id](../SOURCES.md#source-0491a50d8e3436b95e10) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:en](../SOURCES.md#source-703d480fcf662f83b8fe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:id](../SOURCES.md#source-c692de6ab0c4da543378) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-003/004/005 (v1–v4) juga membandingkan pola atau beberapa skill, tetapi tujuan objek/teman/daftar, kutipan, dan negasi bentuk biasa berbeda dari kebutuhan latihan kasus ini. Family lesson-family:guessing-probability-and-uncertainty tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-028 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
