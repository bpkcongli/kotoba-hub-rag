# main-108 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Family: lesson-family:only-except-and-not-much. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Lupa shika/amari dan belum membedakan maknanya tidak menjadi klaim positif. Kedua weak skills perlu review, tanpa menyamakan hanya dengan tidak banyak.

## normalize: input runtime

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
      "n4_shika_nai",
      "n4_amari_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_amari_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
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
    "requestId": "91000000-0000-4000-8000-000000000216"
  },
  "note": "Untuk waktu tersisa sedikit saya ingat akhiran negatif tetapi lupa shika atau amari. Saya belum membedakan hanya sedikit dan tidak terlalu banyak. Ulang kedua maknanya."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Lupa shika/amari dan belum membedakan maknanya tidak menjadi klaim positif. Kedua weak skills perlu review, tanpa menyamakan hanya dengan tidak banyak.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

46 sumber dari 6 chunk eligible; 24 gain positif dan 22 gain 0. V1: 4 judgment; v2: 46. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber EN, lesson only-except-and-not-much; checksum 0bf3bf4c7760361515ae5371337e78232b0f57057119c9b9c8299d6524717b47. [Katalog sumber](../SOURCES.md#source-f90dd9694a7aad41972b).

```json
{
  "body": "<p>When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.</p>",
  "title": "Check the particle and the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber ID, lesson only-except-and-not-much; checksum 2c223344effa93add8c98700a64ba3386534290aa74f07b01c989c682e204887. [Katalog sumber](../SOURCES.md#source-2614dd8ac639d8172902).

```json
{
  "body": "<p>Jika batasnya mencakup arah atau titik asal, pertahankan partikelnya sebelum しか: 内側からしか berarti hanya dari dalam. Setelah itu, periksa akhiran negatifnya. Pada ほとんど, akhiran juga mengubah apakah maknanya hampir semua atau hampir tidak ada.</p>",
  "title": "Periksa partikel dan akhiran"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1cb923eb-9aa7-5c41-809d-ba40bf5d249d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Contoh Jepang memperagakan n4_amari_nai, n5_i_adjective_negative. Isi yang ditinjau: この映画はあまりおもしろくありません。

Sumber EN, lesson only-except-and-not-much; checksum 128fada7e567f85efc27d630ed188ef919d91676fe1e3027ef74c692a131ac75. [Katalog sumber](../SOURCES.md#source-0db361c23b0f4df5434c).

```json
{
  "japaneseSentence": "<p>この映画はあまりおもしろくありません。</p>",
  "translation": "<p>This film is not very interesting.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:3b4881ca-674f-52fd-9f18-a167a0e2472b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: What falls inside the limit?. Uraian membahas n4_shika_nai. Isi yang ditinjau: しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged.

Sumber EN, lesson only-except-and-not-much; checksum 90140633f5f60c86adb7f91d8095e1522c5bf19bef3d92ddc3f2ca14bb0b08cc. [Katalog sumber](../SOURCES.md#source-0ab501b7a0c2246a002d).

```json
{
  "body": "<p>しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged.</p>",
  "title": "What falls inside the limit?"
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

##### Gain 1: kotobahub:lesson_content_blocks:598af600-0fc1-5df7-8f43-68260f42c07a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_number_shika_nai, n5_existence_aru. Isi yang ditinjau: 財布に百円しかありません。

Sumber EN, lesson only-except-and-not-much; checksum 547a74b54d7d728f421bbd84e11a01472ca7c846c56776af23160e03689376cb. [Katalog sumber](../SOURCES.md#source-0e793fbfeed77aa9cf09).

```json
{
  "japaneseSentence": "<p>財布に百円しかありません。</p>",
  "translation": "<p>I have only one hundred yen in my wallet.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:72915798-bf2a-58ca-8870-754303f1d676:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Contoh Jepang memperagakan n4_amari_nai. Isi yang ditinjau: コーヒーはあまり飲みません。

Sumber EN, lesson only-except-and-not-much; checksum 73a10896340eecb436f667d437cac7b7b6660d59550b3d575dcf12db9b1a514f. [Katalog sumber](../SOURCES.md#source-fbb59e69ed366ed84338).

```json
{
  "japaneseSentence": "<p>コーヒーはあまり飲みません。</p>",
  "translation": "<p>I do not drink coffee very often.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:8cd6e0ca-12cd-5d8d-acb8-5b59cf34b6cd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_potential_form. Isi yang ditinjau: このドアは内側からしか開けられません。

Sumber EN, lesson only-except-and-not-much; checksum 1a9a5c37784e7c53768733eeef924b966d5b2a44947ffba6b145fdd405de6457. [Katalog sumber](../SOURCES.md#source-29b1f3cd1ecbbab4160d).

```json
{
  "japaneseSentence": "<p>このドアは内側からしか開けられません。</p>",
  "translation": "<p>This door can only be opened from the inside.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:9a0df37d-8b27-5e59-b7f4-b9134846cb06:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai, n4_amari_nai: Describe limits and small amounts. Uraian membahas n4_shika_nai, n4_amari_nai, n4_sukoshi_mo_nai, n4_zenzen, n4_hotondo. Isi yang ditinjau: Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.

Sumber EN, lesson only-except-and-not-much; checksum e26aaba4be1345b073a05d5d83e21c62d692141511a21ea3c0dbb32ba6facb5c. [Katalog sumber](../SOURCES.md#source-10afc15756a45fb0d5f1).

```json
{
  "body": "<p>Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.</p>",
  "title": "Describe limits and small amounts"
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

##### Gain 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Aturan bentuk untuk n4_amari_nai: あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant.

Sumber EN, lesson only-except-and-not-much; checksum 9c381b7dc4a02f64e7497d209ba121f8aec5d0d1d81e68b7f88c835596ccfb71. [Katalog sumber](../SOURCES.md#source-83c98e6a1a9af0ff0115).

```json
{
  "skillCode": "n4_amari_nai",
  "ALL": "<p>あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson only-except-and-not-much; checksum 1f20826d94cd18b0cbbda8d3943a4ea5dcbf9675884eedba6316766f7c588550. [Katalog sumber](../SOURCES.md#source-3d49e2a69b8afffed7dd).

```json
{
  "skillCode": "n4_amari_nai",
  "ALL": "<p>あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c48f3336-7f96-571d-bbb3-69508db539a5:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Low, almost none, or none?. Uraian membahas n4_amari_nai, n4_hotondo, n4_sukoshi_mo_nai, n4_zenzen. Isi yang ditinjau: あまり飲まない says the amount or frequency of drinking is low. ほとんど飲まない brings it close to zero. 少しも飲まない and 全然飲まない deny it completely in the situation being discussed. These are useful distinctions, but they do not assign a fixed numerical percentage.

Sumber EN, lesson only-except-and-not-much; checksum 949d8b4a07b005f8cde185f809ca83bcebe83d3221631911ebda38d1f791f221. [Katalog sumber](../SOURCES.md#source-a52fcd3faee49ffdfbdf).

```json
{
  "body": "<p>あまり飲まない says the amount or frequency of drinking is low. ほとんど飲まない brings it close to zero. 少しも飲まない and 全然飲まない deny it completely in the situation being discussed. These are useful distinctions, but they do not assign a fixed numerical percentage.</p>",
  "title": "Low, almost none, or none?"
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

##### Gain 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Aturan bentuk untuk n4_shika_nai: Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.

Sumber EN, lesson only-except-and-not-much; checksum c2d3fb52220f1f3adb54bb90be4fab4efbb9a53c17bea7d797e1c26ee09edf3c. [Katalog sumber](../SOURCES.md#source-11a1db8d5853747a5c9f).

```json
{
  "skillCode": "n4_shika_nai",
  "ALL": "<p>Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_shika_nai: Definisi skill Shika Nai: Only or nothing but the stated item or amount, with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson only-except-and-not-much; checksum 65b7e37a42cc0f12e09366e51e825b6398fc270a31b72af107a0ef566193316c. [Katalog sumber](../SOURCES.md#source-6cebdb5a48803dd7e0ee).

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
    "title": "Shika Nai",
    "description": "Practice the shika nai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Only or nothing but the stated item or amount, with a negative predicate."
    }
  },
  "localized_language": "EN"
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

##### Gain 2: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_amari_nai: Definisi skill Amari Nai: Not very much or not often, using あまり with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson only-except-and-not-much; checksum 3f8cbb46845ec15fd3798f3e033ab2e5fcbfebe2e55a8259521ffb1cb12ee943. [Katalog sumber](../SOURCES.md#source-6d3fd2f4d6d5d86f782f).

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
    "title": "Amari Nai",
    "description": "Practice the amari nai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Not very much or not often, using あまり with a negative predicate."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:en](../SOURCES.md#source-05d03299546fa28bd3da) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:id](../SOURCES.md#source-fb84a0f2b174c6315cb2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:en](../SOURCES.md#source-63d42ba0110ed75869c5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:id](../SOURCES.md#source-a7c77d63190fcaeb0a18) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:en](../SOURCES.md#source-8468b27143cde5fffa09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:id](../SOURCES.md#source-9ffefb40fbf381dbcd6c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:en](../SOURCES.md#source-80c06d7c67e7070cc7d5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:id](../SOURCES.md#source-184eeca72cffae072976) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:en](../SOURCES.md#source-382c3a451173fd083540) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:id](../SOURCES.md#source-605b83572d343bf49d91) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:en](../SOURCES.md#source-282c496e146edb704a0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:id](../SOURCES.md#source-be4fa6285cadc7038e33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:en](../SOURCES.md#source-fb8c4b41413991a9c44b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:id](../SOURCES.md#source-7f59ca9af323692a946b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:en](../SOURCES.md#source-2ed6a3dfb9d913fe765a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:id](../SOURCES.md#source-39d238f16ebb8d1c45e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:en](../SOURCES.md#source-e51fb7027850e13b4477) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:id](../SOURCES.md#source-043251d753457747e6a7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:en](../SOURCES.md#source-2ed5db3f0222ec0342f7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:id](../SOURCES.md#source-1040e382dd967e5b387b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:en](../SOURCES.md#source-bc5c4b585cf5f9cc21c7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:id](../SOURCES.md#source-d7ce3a02fae190832d44) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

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
      "n4_shika_nai",
      "n4_amari_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_amari_nai",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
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
    "requestId": "91000000-0000-4000-8000-000000000217"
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
    "Lupa shika/amari dan belum membedakan maknanya tidak menjadi klaim positif. Kedua weak skills perlu review, tanpa menyamakan hanya dengan tidak banyak.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "only-except-and-not-much"
    ],
    "target_skill_codes": [
      "n4_shika_nai",
      "n4_amari_nai"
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

46 sumber dari 6 chunk eligible; 24 gain positif dan 22 gain 0. V1: 4 judgment; v2: 46. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber EN, lesson only-except-and-not-much; checksum 0bf3bf4c7760361515ae5371337e78232b0f57057119c9b9c8299d6524717b47. [Katalog sumber](../SOURCES.md#source-f90dd9694a7aad41972b).

```json
{
  "body": "<p>When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.</p>",
  "title": "Check the particle and the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber ID, lesson only-except-and-not-much; checksum 2c223344effa93add8c98700a64ba3386534290aa74f07b01c989c682e204887. [Katalog sumber](../SOURCES.md#source-2614dd8ac639d8172902).

```json
{
  "body": "<p>Jika batasnya mencakup arah atau titik asal, pertahankan partikelnya sebelum しか: 内側からしか berarti hanya dari dalam. Setelah itu, periksa akhiran negatifnya. Pada ほとんど, akhiran juga mengubah apakah maknanya hampir semua atau hampir tidak ada.</p>",
  "title": "Periksa partikel dan akhiran"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1cb923eb-9aa7-5c41-809d-ba40bf5d249d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Contoh Jepang memperagakan n4_amari_nai, n5_i_adjective_negative. Isi yang ditinjau: この映画はあまりおもしろくありません。

Sumber EN, lesson only-except-and-not-much; checksum 128fada7e567f85efc27d630ed188ef919d91676fe1e3027ef74c692a131ac75. [Katalog sumber](../SOURCES.md#source-0db361c23b0f4df5434c).

```json
{
  "japaneseSentence": "<p>この映画はあまりおもしろくありません。</p>",
  "translation": "<p>This film is not very interesting.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:3b4881ca-674f-52fd-9f18-a167a0e2472b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: What falls inside the limit?. Uraian membahas n4_shika_nai. Isi yang ditinjau: しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged.

Sumber EN, lesson only-except-and-not-much; checksum 90140633f5f60c86adb7f91d8095e1522c5bf19bef3d92ddc3f2ca14bb0b08cc. [Katalog sumber](../SOURCES.md#source-0ab501b7a0c2246a002d).

```json
{
  "body": "<p>しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged.</p>",
  "title": "What falls inside the limit?"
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

##### Gain 1: kotobahub:lesson_content_blocks:598af600-0fc1-5df7-8f43-68260f42c07a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_number_shika_nai, n5_existence_aru. Isi yang ditinjau: 財布に百円しかありません。

Sumber EN, lesson only-except-and-not-much; checksum 547a74b54d7d728f421bbd84e11a01472ca7c846c56776af23160e03689376cb. [Katalog sumber](../SOURCES.md#source-0e793fbfeed77aa9cf09).

```json
{
  "japaneseSentence": "<p>財布に百円しかありません。</p>",
  "translation": "<p>I have only one hundred yen in my wallet.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:72915798-bf2a-58ca-8870-754303f1d676:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Contoh Jepang memperagakan n4_amari_nai. Isi yang ditinjau: コーヒーはあまり飲みません。

Sumber EN, lesson only-except-and-not-much; checksum 73a10896340eecb436f667d437cac7b7b6660d59550b3d575dcf12db9b1a514f. [Katalog sumber](../SOURCES.md#source-fbb59e69ed366ed84338).

```json
{
  "japaneseSentence": "<p>コーヒーはあまり飲みません。</p>",
  "translation": "<p>I do not drink coffee very often.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:8cd6e0ca-12cd-5d8d-acb8-5b59cf34b6cd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_potential_form. Isi yang ditinjau: このドアは内側からしか開けられません。

Sumber EN, lesson only-except-and-not-much; checksum 1a9a5c37784e7c53768733eeef924b966d5b2a44947ffba6b145fdd405de6457. [Katalog sumber](../SOURCES.md#source-29b1f3cd1ecbbab4160d).

```json
{
  "japaneseSentence": "<p>このドアは内側からしか開けられません。</p>",
  "translation": "<p>This door can only be opened from the inside.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:9a0df37d-8b27-5e59-b7f4-b9134846cb06:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai, n4_amari_nai: Describe limits and small amounts. Uraian membahas n4_shika_nai, n4_amari_nai, n4_sukoshi_mo_nai, n4_zenzen, n4_hotondo. Isi yang ditinjau: Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.

Sumber EN, lesson only-except-and-not-much; checksum e26aaba4be1345b073a05d5d83e21c62d692141511a21ea3c0dbb32ba6facb5c. [Katalog sumber](../SOURCES.md#source-10afc15756a45fb0d5f1).

```json
{
  "body": "<p>Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.</p>",
  "title": "Describe limits and small amounts"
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

##### Gain 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Aturan bentuk untuk n4_amari_nai: あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant.

Sumber EN, lesson only-except-and-not-much; checksum 9c381b7dc4a02f64e7497d209ba121f8aec5d0d1d81e68b7f88c835596ccfb71. [Katalog sumber](../SOURCES.md#source-83c98e6a1a9af0ff0115).

```json
{
  "skillCode": "n4_amari_nai",
  "ALL": "<p>あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson only-except-and-not-much; checksum 1f20826d94cd18b0cbbda8d3943a4ea5dcbf9675884eedba6316766f7c588550. [Katalog sumber](../SOURCES.md#source-3d49e2a69b8afffed7dd).

```json
{
  "skillCode": "n4_amari_nai",
  "ALL": "<p>あまり dengan bentuk negatif berarti tidak terlalu banyak, tidak terlalu, atau tidak terlalu sering. Gunakan bersama kata kerja atau kata sifat negatif: あまり飲まない, あまり高くない, atau あまり静かじゃない. Bentuk ini menyatakan tingkat yang rendah, bukan otomatis nol. あんまり adalah variasi dalam percakapan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c48f3336-7f96-571d-bbb3-69508db539a5:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_amari_nai: Low, almost none, or none?. Uraian membahas n4_amari_nai, n4_hotondo, n4_sukoshi_mo_nai, n4_zenzen. Isi yang ditinjau: あまり飲まない says the amount or frequency of drinking is low. ほとんど飲まない brings it close to zero. 少しも飲まない and 全然飲まない deny it completely in the situation being discussed. These are useful distinctions, but they do not assign a fixed numerical percentage.

Sumber EN, lesson only-except-and-not-much; checksum 949d8b4a07b005f8cde185f809ca83bcebe83d3221631911ebda38d1f791f221. [Katalog sumber](../SOURCES.md#source-a52fcd3faee49ffdfbdf).

```json
{
  "body": "<p>あまり飲まない says the amount or frequency of drinking is low. ほとんど飲まない brings it close to zero. 少しも飲まない and 全然飲まない deny it completely in the situation being discussed. These are useful distinctions, but they do not assign a fixed numerical percentage.</p>",
  "title": "Low, almost none, or none?"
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

##### Gain 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Aturan bentuk untuk n4_shika_nai: Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.

Sumber EN, lesson only-except-and-not-much; checksum c2d3fb52220f1f3adb54bb90be4fab4efbb9a53c17bea7d797e1c26ee09edf3c. [Katalog sumber](../SOURCES.md#source-11a1db8d5853747a5c9f).

```json
{
  "skillCode": "n4_shika_nai",
  "ALL": "<p>Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_shika_nai: Definisi skill Shika Nai: Only or nothing but the stated item or amount, with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson only-except-and-not-much; checksum 65b7e37a42cc0f12e09366e51e825b6398fc270a31b72af107a0ef566193316c. [Katalog sumber](../SOURCES.md#source-6cebdb5a48803dd7e0ee).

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
    "title": "Shika Nai",
    "description": "Practice the shika nai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Only or nothing but the stated item or amount, with a negative predicate."
    }
  },
  "localized_language": "EN"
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

##### Gain 2: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_amari_nai: Definisi skill Amari Nai: Not very much or not often, using あまり with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson only-except-and-not-much; checksum 3f8cbb46845ec15fd3798f3e033ab2e5fcbfebe2e55a8259521ffb1cb12ee943. [Katalog sumber](../SOURCES.md#source-6d3fd2f4d6d5d86f782f).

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
    "title": "Amari Nai",
    "description": "Practice the amari nai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Not very much or not often, using あまり with a negative predicate."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Tidak terlalu banyak atau tidak sering, memakai あまり dengan predikat negatif. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:en](../SOURCES.md#source-05d03299546fa28bd3da) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:id](../SOURCES.md#source-fb84a0f2b174c6315cb2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:en](../SOURCES.md#source-63d42ba0110ed75869c5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:id](../SOURCES.md#source-a7c77d63190fcaeb0a18) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:en](../SOURCES.md#source-8468b27143cde5fffa09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:id](../SOURCES.md#source-9ffefb40fbf381dbcd6c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:en](../SOURCES.md#source-80c06d7c67e7070cc7d5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:id](../SOURCES.md#source-184eeca72cffae072976) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:en](../SOURCES.md#source-382c3a451173fd083540) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:id](../SOURCES.md#source-605b83572d343bf49d91) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:en](../SOURCES.md#source-282c496e146edb704a0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:id](../SOURCES.md#source-be4fa6285cadc7038e33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:en](../SOURCES.md#source-fb8c4b41413991a9c44b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:id](../SOURCES.md#source-7f59ca9af323692a946b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:en](../SOURCES.md#source-2ed6a3dfb9d913fe765a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:id](../SOURCES.md#source-39d238f16ebb8d1c45e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:en](../SOURCES.md#source-e51fb7027850e13b4477) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:id](../SOURCES.md#source-043251d753457747e6a7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:en](../SOURCES.md#source-2ed5db3f0222ec0342f7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:id](../SOURCES.md#source-1040e382dd967e5b387b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:en](../SOURCES.md#source-bc5c4b585cf5f9cc21c7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:id](../SOURCES.md#source-d7ce3a02fae190832d44) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-021/022 (v1–v4) juga membatasi klaim dari pengenalan/negasi penguasaan; kasus ini memakai kebingungan bentuk yang berbeda. Pola penalaran penolakan klaim serupa, sehingga jangan mengklaim independensi dari kemiripan template saja. Family lesson-family:only-except-and-not-much tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-108 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
