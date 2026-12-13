# main-078 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Family: lesson-family:only-except-and-not-much. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Tiga cakupan pembatasan uang, jumlah sayur, dan daftar barang sesuai; negasi tidak boleh digeneralisasi ke semua klausa.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

しか+negatif membatasi uang; あまり+negatif membatasi sayur; air satu botol dan roti merupakan daftar yang dapat dibeli. 100 didukung; jangan menyebarkan negasi ke semua klausa.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-comparison-quantity-and-limits",
    "catalog": [
      {
        "skillCode": "n4_shika_nai",
        "title": "Hanya dengan しか dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_amari_nai",
        "title": "Tidak Terlalu dengan あまり dan Bentuk Negatif",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_shika_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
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
    "requestId": "91000000-0000-4000-8000-000000000156"
  },
  "question": {
    "skillCode": "n4_shika_nai",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Uang saya tinggal seribu yen, jadi saya tidak bisa membeli banyak sayuran. Saya hanya bisa membeli satu botol air dan roti.",
    "referenceAnswer": "千円しか残っていないので、野菜はあまり買えません。水を一本とパンだけ買えます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "せんえんしかのこっていないので、やさいはあまりかえません。みずをいっぽんとパンだけかえます。",
    "normalizedKanji": "千円しか残っていないので、野菜はあまり買えません。水を一本とパンだけ買えます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Tiga cakupan pembatasan uang, jumlah sayur, dan daftar barang sesuai; negasi tidak boleh digeneralisasi ke semua klausa. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "しか+negatif membatasi uang; あまり+negatif membatasi sayur; air satu botol dan roti merupakan daftar yang dapat dibeli. 100 didukung; jangan menyebarkan negasi ke semua klausa.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Tiga cakupan pembatasan uang, jumlah sayur, dan daftar barang sesuai; negasi tidak boleh digeneralisasi ke semua klausa.",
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
      "千円しか残っていないので、野菜はあまり買えません。水を一本とパンだけ買えます。",
      "せんえんしかのこっていないので、やさいはあまりかえません。みずをいっぽんとパンだけかえます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

23 sumber dari 3 chunk eligible; 12 gain positif dan 11 gain 0. V1: 2 judgment; v2: 23. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber ID, lesson only-except-and-not-much; checksum 2c223344effa93add8c98700a64ba3386534290aa74f07b01c989c682e204887. [Katalog sumber](../SOURCES.md#source-2614dd8ac639d8172902).

```json
{
  "body": "<p>Jika batasnya mencakup arah atau titik asal, pertahankan partikelnya sebelum しか: 内側からしか berarti hanya dari dalam. Setelah itu, periksa akhiran negatifnya. Pada ほとんど, akhiran juga mengubah apakah maknanya hampir semua atau hampir tidak ada.</p>",
  "title": "Periksa partikel dan akhiran"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1cb923eb-9aa7-5c41-809d-ba40bf5d249d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Contoh Jepang memperagakan n4_amari_nai, n5_i_adjective_negative. Isi yang ditinjau: この映画はあまりおもしろくありません。

Sumber ID, lesson only-except-and-not-much; checksum 977254a5a3f8eb18c522882c5714877229860e12c53ee738463750cb74a7e47b. [Katalog sumber](../SOURCES.md#source-dbf7a5af9911fe0876a1).

```json
{
  "japaneseSentence": "<p>この映画はあまりおもしろくありません。</p>",
  "translation": "<p>Film ini tidak terlalu menarik.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b4881ca-674f-52fd-9f18-a167a0e2472b:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan cakupan pembatasan しか, ketergantungan pada konteks, dan perbedaan syarat negatif dengan だけ. Teks Apa yang termasuk dalam batasnya?: しか mengecualikan pilihan di luar unsur yang diikutinya. Bentuk ini sering menampilkan jumlah atau pilihan tersebut sebagai terbatas, tetapi kontekslah yang menentukan apakah keterbatasan itu menjadi masalah. だけ juga dapat berarti hanya, tetapi tidak mewajibkan akhiran negatif; jangan menukar keduanya tanpa menyesuaikan bagian kalimat yang lain. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson only-except-and-not-much; checksum 7871d192525841c597cc49c2cb638742b599a0311364b7575ea0490120e9f78b. [Katalog sumber](../SOURCES.md#source-8cd3bc3264dd496655e9).

```json
{
  "body": "<p>しか mengecualikan pilihan di luar unsur yang diikutinya. Bentuk ini sering menampilkan jumlah atau pilihan tersebut sebagai terbatas, tetapi kontekslah yang menentukan apakah keterbatasan itu menjadi masalah. だけ juga dapat berarti hanya, tetapi tidak mewajibkan akhiran negatif; jangan menukar keduanya tanpa menyesuaikan bagian kalimat yang lain.</p>",
  "title": "Apa yang termasuk dalam batasnya?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:598af600-0fc1-5df7-8f43-68260f42c07a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_number_shika_nai, n5_existence_aru. Isi yang ditinjau: 財布に百円しかありません。

Sumber ID, lesson only-except-and-not-much; checksum 54f411c5bcff615c091a1b1ac06d96cd129f36e9560aeb9613d295c7a8aa1e95. [Katalog sumber](../SOURCES.md#source-48287f474f8b72986149).

```json
{
  "japaneseSentence": "<p>財布に百円しかありません。</p>",
  "translation": "<p>Di dompet saya hanya ada seratus yen.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:72915798-bf2a-58ca-8870-754303f1d676:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Contoh Jepang memperagakan n4_amari_nai. Isi yang ditinjau: コーヒーはあまり飲みません。

Sumber ID, lesson only-except-and-not-much; checksum d6e9d8ccd1383c39dd75a3ed8a1b604fc825b6d875ea0f2eb5f73da15511b6fd. [Katalog sumber](../SOURCES.md#source-6757dbef6f653de19e17).

```json
{
  "japaneseSentence": "<p>コーヒーはあまり飲みません。</p>",
  "translation": "<p>Saya tidak terlalu sering minum kopi.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8cd6e0ca-12cd-5d8d-acb8-5b59cf34b6cd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_potential_form. Isi yang ditinjau: このドアは内側からしか開けられません。

Sumber ID, lesson only-except-and-not-much; checksum f26d2fd10ef64a7a4a6ac93944b5f695461cac03be65316c133580ef65ef497b. [Katalog sumber](../SOURCES.md#source-d9a3babef7af4744f914).

```json
{
  "japaneseSentence": "<p>このドアは内側からしか開けられません。</p>",
  "translation": "<p>Pintu ini hanya dapat dibuka dari dalam.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9a0df37d-8b27-5e59-b7f4-b9134846cb06:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai, n4_amari_nai: Describe limits and small amounts. Uraian membahas n4_shika_nai, n4_amari_nai, n4_sukoshi_mo_nai, n4_zenzen, n4_hotondo. Isi yang ditinjau: Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.

Sumber ID, lesson only-except-and-not-much; checksum 0b8886d1c4897dff547f96a92b934a033f81a050e5478fffe453b1eead2ff111. [Katalog sumber](../SOURCES.md#source-4485d035d7147e7e80c6).

```json
{
  "body": "<p>Gunakan しか dengan akhiran negatif untuk membatasi hal yang tersedia atau mungkin dilakukan. あまり dengan bentuk negatif menyatakan jumlah, tingkat, atau frekuensi yang rendah. 少しも dan 全然 dengan bentuk negatif menyatakan ketiadaan sepenuhnya, sedangkan makna ほとんど bergantung pada bentuk positif atau negatif kalimatnya.</p>",
  "title": "Menyatakan batas dan jumlah yang sedikit"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Aturan bentuk untuk n4_amari_nai: あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant.

Sumber ID, lesson only-except-and-not-much; checksum 1f20826d94cd18b0cbbda8d3943a4ea5dcbf9675884eedba6316766f7c588550. [Katalog sumber](../SOURCES.md#source-3d49e2a69b8afffed7dd).

```json
{
  "skillCode": "n4_amari_nai",
  "ALL": "<p>あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c48f3336-7f96-571d-bbb3-69508db539a5:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan kadar/frekuensi rendah dari hampir nol dan tidak ada sama sekali, tanpa persentase palsu. Teks Sedikit, hampir tidak ada, atau tidak ada?: あまり飲まない menyatakan bahwa jumlah atau frekuensi minumnya rendah. ほとんど飲まない mendekatkannya pada nol. 少しも飲まない dan 全然飲まない menyangkalnya sepenuhnya dalam situasi yang dibicarakan. Perbedaan ini berguna, tetapi tidak menetapkan persentase angka yang tetap. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson only-except-and-not-much; checksum ea586b7fe020c86e594488a18715b427809d7870983f07ee8c072193beffd75e. [Katalog sumber](../SOURCES.md#source-21d942d14c0cf6b2f7e9).

```json
{
  "body": "<p>あまり飲まない menyatakan bahwa jumlah atau frekuensi minumnya rendah. ほとんど飲まない mendekatkannya pada nol. 少しも飲まない dan 全然飲まない menyangkalnya sepenuhnya dalam situasi yang dibicarakan. Perbedaan ini berguna, tetapi tidak menetapkan persentase angka yang tetap.</p>",
  "title": "Sedikit, hampir tidak ada, atau tidak ada?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Letakkan しか setelah benda atau jumlah yang dibatasi, lalu gunakan predikat negatif: 百円しかありません berarti hanya ada seratus yen. Akhiran negatif wajib digunakan, walaupun maknanya diterjemahkan dengan hanya. Bentuk negatif biasa maupun bentuk negatif sopan seperti ません dapat digunakan. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson only-except-and-not-much; checksum 109f2fcb248c150224877610fbac01512666ed1eddd0c5158c24d818924fe49f. [Katalog sumber](../SOURCES.md#source-516e776d03495220b660).

```json
{
  "skillCode": "n4_shika_nai",
  "ALL": "<p>Letakkan しか setelah benda atau jumlah yang dibatasi, lalu gunakan predikat negatif: 百円しかありません berarti hanya ada seratus yen. Akhiran negatif wajib digunakan, walaupun maknanya diterjemahkan dengan hanya. Bentuk negatif biasa maupun bentuk negatif sopan seperti ません dapat digunakan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson only-except-and-not-much; checksum b8ffd6129fbc832777c2b6aa2b0fa13dab1e0e19e8e817d739472258c090eda9. [Katalog sumber](../SOURCES.md#source-7ff593b17399a232feef).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Shika Nai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Shika Nai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hanya dengan しか dan Bentuk Negatif",
    "description": "Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif.",
    "grammar": {
      "meaning": "Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_amari_nai menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Amari Nai: Not very much or not often, using あまり with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson only-except-and-not-much; checksum aa463a305e71d39a525740a5a2cebb9d2640ce13c2981a49a7bcb3c689f29632. [Katalog sumber](../SOURCES.md#source-4fd354de5c859606d403).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Amari Nai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Amari Nai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tidak Terlalu dengan あまり dan Bentuk Negatif",
    "description": "Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif.",
    "grammar": {
      "meaning": "Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:id](../SOURCES.md#source-fb84a0f2b174c6315cb2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:id](../SOURCES.md#source-a7c77d63190fcaeb0a18) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:id](../SOURCES.md#source-9ffefb40fbf381dbcd6c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:id](../SOURCES.md#source-184eeca72cffae072976) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:id](../SOURCES.md#source-605b83572d343bf49d91) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:id](../SOURCES.md#source-be4fa6285cadc7038e33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:id](../SOURCES.md#source-7f59ca9af323692a946b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:id](../SOURCES.md#source-39d238f16ebb8d1c45e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:id](../SOURCES.md#source-043251d753457747e6a7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:id](../SOURCES.md#source-1040e382dd967e5b387b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:id](../SOURCES.md#source-d7ce3a02fae190832d44) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:only-except-and-not-much tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-078 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
