# main-115 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/id.

Family: lesson-family:giving-and-receiving-basics. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Ageru untuk kalimat baru didukung; mempertahankan pemberi sebagai subjek pada morau menunjukkan kelemahan viewpoint menerima. Klaim kosakata benda tidak perlu ditambah.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_receiving_morau"
    ],
    "masteredSkillCodes": [
      "n5_giving_ageru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_receiving_morau",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000230"
  },
  "note": "Saya menulis catatan harian tentang hadiah di acara kelas. Saya bisa menjelaskan memberi buku dengan ageru dalam kalimat baru. Saat menjelaskan menerima pena saya mempertahankan pemberi sebagai subjek lalu menambah morau sehingga perannya kacau. Beberapa orang bertukar benda berbeda tetapi saya tidak membutuhkan pelajaran kosakata benda. Mulai dari siapa menerima dari siapa. Pertahankan contoh dasar sampai saya bisa mengganti sudut pandang tanpa mengubah arah hadiah. Kalimat memberi yang berhasil tetap klaim positif, tetapi menerima tetap kelemahan meskipun topiknya sama."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Ageru untuk kalimat baru didukung; mempertahankan pemberi sebagai subjek pada morau menunjukkan kelemahan viewpoint menerima. Klaim kosakata benda tidak perlu ditambah.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_giving_ageru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

44 sumber dari 4 chunk eligible; 20 gain positif dan 24 gain 0. V1: 4 judgment; v2: 44. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Aturan bentuk untuk n5_receiving_morau: わたしは友だちに／から本をもらいます。 わたしは友だちに／から本をもらう。

Sumber EN, lesson giving-and-receiving-basics; checksum 699d02989225660891a5260554176cf9230fb477f9af81099be7ce75c69c2343. [Katalog sumber](../SOURCES.md#source-e18e9581c91be1d553de).

```json
{
  "skillCode": "n5_receiving_morau",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに／から本をもらいます。</p>",
  "STANDARD": "<p>わたしは友だちに／から本をもらう。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: わたしは友だちに／から本をもらいます。 | わたしは友だちに／から本をもらう。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson giving-and-receiving-basics; checksum 699d02989225660891a5260554176cf9230fb477f9af81099be7ce75c69c2343. [Katalog sumber](../SOURCES.md#source-076b46a54316d00e7e8c).

```json
{
  "skillCode": "n5_receiving_morau",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに／から本をもらいます。</p>",
  "STANDARD": "<p>わたしは友だちに／から本をもらう。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:20490670-635a-5c70-8c92-e4e4525c0710:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Change the viewpoint. Uraian membahas n5_receiving_morau, n5_receiving_kureru. Isi yang ditinjau: With もらう, the receiver is marked by は or が; the giver is marked by に or から. The gift still takes を. 貰う is read もらう. Compare 友だちがわたしに本をくれます and わたしは友だちから本をもらいます: the same transfer, with a different subject.

Sumber EN, lesson giving-and-receiving-basics; checksum 9fd3f7d4c1cbf831b58768d38a2209edc4f15cb70b9b0ee46bdb9b17360c5c49. [Katalog sumber](../SOURCES.md#source-a50c7337f652484334de).

```json
{
  "body": "<p>With もらう, the receiver is marked by は or が; the giver is marked by に or から. The gift still takes を. 貰う is read もらう. Compare 友だちがわたしに本をくれます and わたしは友だちから本をもらいます: the same transfer, with a different subject.</p>",
  "title": "Change the viewpoint"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:20490670-635a-5c70-8c92-e4e4525c0710:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menyatakan penerima sebagai subjek serta pemberi dengan に/から, disertai pembandingan sudut pandang. Teks Mengubah sudut pandang: Dengan もらう, penerima ditandai は atau が; pemberi ditandai に atau から. Hadiahnya tetap memakai を. 貰う dibaca もらう. Bandingkan 友だちがわたしに本をくれます dan わたしは友だちから本をもらいます: pemberiannya sama, tetapi subjeknya berbeda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson giving-and-receiving-basics; checksum d6ad7fbb9feeb00ee68ff29ef46f8de18d13668d9520b823f98f50e0f64dea15. [Katalog sumber](../SOURCES.md#source-d32722a16a8778cd2312).

```json
{
  "body": "<p>Dengan もらう, penerima ditandai は atau が; pemberi ditandai に atau から. Hadiahnya tetap memakai を. 貰う dibaca もらう. Bandingkan 友だちがわたしに本をくれます dan わたしは友だちから本をもらいます: pemberiannya sama, tetapi subjeknya berbeda.</p>",
  "title": "Mengubah sudut pandang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2887084a-1079-541c-ad6a-1e654d402c2b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Contoh Jepang memperagakan n5_receiving_morau. Isi yang ditinjau: わたしは友だちからプレゼントをもらいます。

Sumber EN, lesson giving-and-receiving-basics; checksum 151d395f872936c69c114243942926bde06cfd383d8cccd31d884ceaaf0b7949. [Katalog sumber](../SOURCES.md#source-17a08fc592d2a84263d6).

```json
{
  "japaneseSentence": "<p>わたしは友だちからプレゼントをもらいます。</p>",
  "translation": "<p>I receive a present from a friend.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2887084a-1079-541c-ad6a-1e654d402c2b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Contoh Jepang memperagakan n5_receiving_morau. Isi yang ditinjau: わたしは友だちからプレゼントをもらいます。

Sumber ID, lesson giving-and-receiving-basics; checksum d69ed028abfdbd4bb8ef8a05b54b9b1331dc6a7860d9b9c07bfdb2657bc27367. [Katalog sumber](../SOURCES.md#source-82bc4952a1f47ec2c476).

```json
{
  "japaneseSentence": "<p>わたしは友だちからプレゼントをもらいます。</p>",
  "translation": "<p>Saya menerima hadiah dari seorang teman.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ddba819-957d-5f38-a1d3-e8fa9f3d5fce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Follow the direction of the gift. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.

Sumber EN, lesson giving-and-receiving-basics; checksum 3305e1580938415eabfbac825fbb90ee94c53d960a6d30ee6755da6cf886dcc2. [Katalog sumber](../SOURCES.md#source-a36c06a02035a1be5ee3).

```json
{
  "body": "<p>あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.</p>",
  "title": "Follow the direction of the gift"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ddba819-957d-5f38-a1d3-e8fa9f3d5fce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Follow the direction of the gift. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.

Sumber ID, lesson giving-and-receiving-basics; checksum 8eccc88904dd8ffe685e1a9bf7f70be1007c9f26193e6b76f46037dbf2b1254f. [Katalog sumber](../SOURCES.md#source-5f0f884981322004fdee).

```json
{
  "body": "<p>あげる dan くれる sama-sama berarti memberi, tetapi memakai sudut pandang berbeda. もらう berarti menerima. Tentukan pemberi, penerima, dan bendanya sebelum memilih verba. Di sini kita melatih pemberian benda; bentuk te untuk melakukan sesuatu bagi orang lain diajarkan terpisah.</p>",
  "title": "Mengikuti arah pemberian"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:80cd49fc-0b7b-501a-ba13-1188e7e00005:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Gifts and help. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.

Sumber EN, lesson giving-and-receiving-basics; checksum abc38d2d881e1b0a115f880dad5ebf18a00f24a3f431af53cc8d7c2be0198c9d. [Katalog sumber](../SOURCES.md#source-b08ff428f90a328ead90).

```json
{
  "body": "<p>プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.</p>",
  "title": "Gifts and help"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:80cd49fc-0b7b-501a-ba13-1188e7e00005:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Gifts and help. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.

Sumber ID, lesson giving-and-receiving-basics; checksum 924c918c2172c83447eb1d35759e3a629a9e6def1af5b5de26100cd9bfa8c542. [Katalog sumber](../SOURCES.md#source-9798221711078eea41c6).

```json
{
  "body": "<p>プレゼント berarti hadiah atau pemberian. 手伝う（てつだう） berarti membantu atau menolong: 友だちを手伝います. Orang yang dibantu memakai を di sini. Bentuk sopannya adalah 手伝います; bentuk sopan verba pemberian dan penerimaan adalah あげます, くれます, dan もらいます. Bentuk lampau sopannya adalah あげました, くれました, dan もらいました. Bentuk negatif lampau sopan もらう adalah もらいませんでした.</p>",
  "title": "Hadiah dan bantuan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e2eb705f-22ea-54f7-a0ed-f314db5a8b5f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Contoh Jepang memperagakan n5_giving_ageru. Isi yang ditinjau: わたしは友だちにプレゼントをあげます。

Sumber EN, lesson giving-and-receiving-basics; checksum 0b09f70d1ccbe1ee5e0eb6b2dc786f59a28bfbe3b2a0b25d7ca0b189ff4f56ea. [Katalog sumber](../SOURCES.md#source-a7da744107b0ecc32c92).

```json
{
  "japaneseSentence": "<p>わたしは友だちにプレゼントをあげます。</p>",
  "translation": "<p>I give a present to a friend.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e2eb705f-22ea-54f7-a0ed-f314db5a8b5f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Contoh Jepang memperagakan n5_giving_ageru. Isi yang ditinjau: わたしは友だちにプレゼントをあげます。

Sumber ID, lesson giving-and-receiving-basics; checksum 9d11074d275e458a6338fc45f4c9934d11ab287b58f501b8f0233eb3715abc31. [Katalog sumber](../SOURCES.md#source-b57705fd127cda6c9e54).

```json
{
  "japaneseSentence": "<p>わたしは友だちにプレゼントをあげます。</p>",
  "translation": "<p>Saya memberi hadiah kepada seorang teman.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f467d26b-ff85-5ac2-ac03-0c039810b5ef:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: The giver is the subject. Uraian membahas n5_giving_ageru. Isi yang ditinjau: With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status.

Sumber EN, lesson giving-and-receiving-basics; checksum 4f5b27c8b2e9dfbb78b45238f9e75518f850c6f0c65056ca208862b1c3b2f3ec. [Katalog sumber](../SOURCES.md#source-b59e829e472c6e1d2221).

```json
{
  "body": "<p>With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status.</p>",
  "title": "The giver is the subject"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f467d26b-ff85-5ac2-ac03-0c039810b5ef:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menyatakan pemberi sebagai subjek, penerima dengan に, dan hadiah dengan を. Teks Pemberi sebagai subjek: Dengan あげる, pemberi ditandai は atau が, penerima ditandai に, dan hadiah ditandai を. Gunakan untuk memberi kepada orang lain, atau untuk pemberian antara orang lain dari sudut pandang pemberi. Bentuk dasar ini tidak menggantikan verba memberi dalam ragam hormat saat berbicara dengan sopan kepada orang yang berkedudukan lebih tinggi. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson giving-and-receiving-basics; checksum 7b201342b6fba06901ac74ca5bc662edf6cdd085500ac82a71c7694c40cb3b52. [Katalog sumber](../SOURCES.md#source-cf6b8560ea5c835f938e).

```json
{
  "body": "<p>Dengan あげる, pemberi ditandai は atau が, penerima ditandai に, dan hadiah ditandai を. Gunakan untuk memberi kepada orang lain, atau untuk pemberian antara orang lain dari sudut pandang pemberi. Bentuk dasar ini tidak menggantikan verba memberi dalam ragam hormat saat berbicara dengan sopan kepada orang yang berkedudukan lebih tinggi.</p>",
  "title": "Pemberi sebagai subjek"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Aturan bentuk untuk n5_giving_ageru: わたしは友だちに本をあげます。 わたしは友だちに本をあげる。

Sumber EN, lesson giving-and-receiving-basics; checksum e1ef64258ff5c0af9f78627d3ab7945da18bda13016990dc615625aba4b9ca5d. [Katalog sumber](../SOURCES.md#source-e797453c0627c1b9eaf4).

```json
{
  "skillCode": "n5_giving_ageru",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに本をあげます。</p>",
  "STANDARD": "<p>わたしは友だちに本をあげる。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: わたしは友だちに本をあげます。 | わたしは友だちに本をあげる。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson giving-and-receiving-basics; checksum e1ef64258ff5c0af9f78627d3ab7945da18bda13016990dc615625aba4b9ca5d. [Katalog sumber](../SOURCES.md#source-8f0798d7508cefcdfd64).

```json
{
  "skillCode": "n5_giving_ageru",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに本をあげます。</p>",
  "STANDARD": "<p>わたしは友だちに本をあげる。</p>"
}
```

##### Gain 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_giving_ageru: Definisi skill Giving Ageru: Describe giving to someone else from the giver's viewpoint with あげる.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson giving-and-receiving-basics; checksum 59df9266b9c3e3f167bf9ab60e4aeb609013e47f10a297c108ec2b6d01b758bf. [Katalog sumber](../SOURCES.md#source-9a52f1732ed75cb78f34).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Giving Ageru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Giving Ageru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Giving Ageru",
    "description": "Describe giving to someone else from the giver's viewpoint with あげる.",
    "grammar": {
      "meaning": "Describe giving to someone else from the giver's viewpoint with あげる."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson giving-and-receiving-basics; checksum 03cb5ac55839de132a4c8791f3dd1af718425af4ada0294f82fcae0a969b2fb8. [Katalog sumber](../SOURCES.md#source-516b10d93e1683632be6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Giving Ageru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Giving Ageru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Giving Ageru",
    "description": "Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる.",
    "grammar": {
      "meaning": "Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_receiving_morau: Definisi skill Receiving Morau: Use もらう from the receiver's viewpoint; に or から marks the giver.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson giving-and-receiving-basics; checksum 5fdf345d3dd84ede7c7c7aa37b03761a8ca0fe36a6d98cd2148d3e1895fe8f01. [Katalog sumber](../SOURCES.md#source-fc57042eea8e509f494c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Receiving Morau",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Receiving Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Receiving Morau",
    "description": "Use もらう from the receiver's viewpoint; に or から marks the giver.",
    "grammar": {
      "meaning": "Use もらう from the receiver's viewpoint; に or から marks the giver."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson giving-and-receiving-basics; checksum 8d959eca813a3b4784c837afe0c43b94db3dcad66b2aa7fdfd3edc32df0b314b. [Katalog sumber](../SOURCES.md#source-cf54c35550a31667f422).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Receiving Morau",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Receiving Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Receiving Morau",
    "description": "Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi.",
    "grammar": {
      "meaning": "Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:7f8ea4c8-17c4-56d8-b025-6e94ceae528c:en](../SOURCES.md#source-1277376f2ebc6c83fff8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: A separate meaning: raise. Penjelasan makna/pemakaian kosakata: The vocabulary item 上げる（あげる） in this lesson keeps the dictionary meaning raise or move something higher . 手を上げます means raise a hand. The grammar pattern あげる above means give. The context distinguishes these meanings; do not translate every 上げる as give. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7f8ea4c8-17c4-56d8-b025-6e94ceae528c:id](../SOURCES.md#source-2e14422054413d6a3727) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: A separate meaning: raise. Penjelasan makna/pemakaian kosakata: The vocabulary item 上げる（あげる） in this lesson keeps the dictionary meaning raise or move something higher . 手を上げます means raise a hand. The grammar pattern あげる above means give. The context distinguishes these meanings; do not translate every 上げる as give. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bb7ba7a7-f0d6-55b0-8f1f-9b0a3b19bbf1:en](../SOURCES.md#source-f786930d4063db09b632) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは手を上げます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bb7ba7a7-f0d6-55b0-8f1f-9b0a3b19bbf1:id](../SOURCES.md#source-f4ae093969c1d08bfddf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは手を上げます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:cbd6f846-a72c-5bea-8d7f-5a03243827e5:en](../SOURCES.md#source-7e527d4279a5c17282ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_kureru. Isi yang ditinjau: 友だちがわたしにプレゼントをくれます。 |
| [kotobahub:lesson_content_blocks:cbd6f846-a72c-5bea-8d7f-5a03243827e5:id](../SOURCES.md#source-fdb480509aa0ca624294) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_kureru. Isi yang ditinjau: 友だちがわたしにプレゼントをくれます。 |
| [kotobahub:lesson_content_blocks:da5aa3e3-dfa0-5dec-bfa6-3b179c70eab6:en](../SOURCES.md#source-2f195881ad34ed52c993) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは友だちを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:da5aa3e3-dfa0-5dec-bfa6-3b179c70eab6:id](../SOURCES.md#source-09a6113db58c85c34878) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは友だちを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e06e8e8f-93b4-579e-8757-dc37dc62961a:en](../SOURCES.md#source-7ded576675bc12fa33e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_kureru: 友だちはわたしに本をくれます。 友だちはわたしに本をくれる。 |
| [kotobahub:lesson_content_blocks:e06e8e8f-93b4-579e-8757-dc37dc62961a:id](../SOURCES.md#source-591b87fda54b28b67ab5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_kureru: 友だちはわたしに本をくれます。 友だちはわたしに本をくれる。 |
| [kotobahub:lesson_content_blocks:e6da994d-bb1a-5d36-86c8-85045171f81f:en](../SOURCES.md#source-78d4b086dc3aeb1fa8c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Giving toward the speaker. Uraian membahas n5_receiving_kureru. Isi yang ditinjau: Use くれる when someone gives to you or someone you view as close to you, such as your family. The giver is still the subject. Do not use くれる for your own giving to someone else. 呉れる is a dictionary spelling; くれる is usual in these sentences. |
| [kotobahub:lesson_content_blocks:e6da994d-bb1a-5d36-86c8-85045171f81f:id](../SOURCES.md#source-32443885cf72b7be3622) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Giving toward the speaker. Uraian membahas n5_receiving_kureru. Isi yang ditinjau: Use くれる when someone gives to you or someone you view as close to you, such as your family. The giver is still the subject. Do not use くれる for your own giving to someone else. 呉れる is a dictionary spelling; くれる is usual in these sentences. |
| [kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:en](../SOURCES.md#source-06cd0ee13e2a9c9cea80) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_morau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貰う: to receive; to take; to accept. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:id](../SOURCES.md#source-ac25200bd746b7cf416b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_morau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貰う: to receive; to take; to accept. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:28c219a4-5318-5b42-a1dd-7be9f59dd6e7:en](../SOURCES.md#source-0f4d3e54398eedb8af0b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_purezento, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata プレゼント: present; gift. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:28c219a4-5318-5b42-a1dd-7be9f59dd6e7:id](../SOURCES.md#source-edde2871b8746ca84f94) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_purezento, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata プレゼント: present; gift. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:92e550ee-38af-5b5d-98ce-d26edacd1123:en](../SOURCES.md#source-5fe97802351b8128a4cc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Kureru: Use くれる when someone gives to the speaker or someone close to the speaker; the subject is the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:92e550ee-38af-5b5d-98ce-d26edacd1123:id](../SOURCES.md#source-53f46946a3f6fe33a1ee) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Kureru: Use くれる when someone gives to the speaker or someone close to the speaker; the subject is the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9de27088-a317-5d51-afb2-a04dfccc5796:en](../SOURCES.md#source-aa30d8848fc819cc2e21) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上げる: to raise; to elevate; to move something (to a higher place). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9de27088-a317-5d51-afb2-a04dfccc5796:id](../SOURCES.md#source-958f50604dba6a167f48) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上げる: to raise; to elevate; to move something (to a higher place). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b28d181e-1a1d-5fae-b7ba-57c3e1a9f956:en](../SOURCES.md#source-f613e52f4885e8d31ea5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b28d181e-1a1d-5fae-b7ba-57c3e1a9f956:id](../SOURCES.md#source-9f0b1406d369445cd580) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f217dfda-e065-5eef-86c7-bd7bf5fe5dce:en](../SOURCES.md#source-c81d2215ba29db9929b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 呉れる: to give; to let (one) have; to do for one. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f217dfda-e065-5eef-86c7-bd7bf5fe5dce:id](../SOURCES.md#source-17e2986f4a22575b5ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 呉れる: to give; to let (one) have; to do for one. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_receiving_morau"
    ],
    "masteredSkillCodes": [
      "n5_giving_ageru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_receiving_morau",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000231"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Snapshot awal memberi satu lesson/fokus yang langsung; panjang dan ambiguitas note tidak menjadi input recommend. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "recommend",
  "requirements": [
    "Ageru untuk kalimat baru didukung; mempertahankan pemberi sebagai subjek pada morau menunjukkan kelemahan viewpoint menerima. Klaim kosakata benda tidak perlu ditambah.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "giving-and-receiving-basics"
    ],
    "target_skill_codes": [
      "n5_receiving_morau"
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

44 sumber dari 4 chunk eligible; 20 gain positif dan 24 gain 0. V1: 4 judgment; v2: 44. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Aturan bentuk untuk n5_receiving_morau: わたしは友だちに／から本をもらいます。 わたしは友だちに／から本をもらう。

Sumber EN, lesson giving-and-receiving-basics; checksum 699d02989225660891a5260554176cf9230fb477f9af81099be7ce75c69c2343. [Katalog sumber](../SOURCES.md#source-e18e9581c91be1d553de).

```json
{
  "skillCode": "n5_receiving_morau",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに／から本をもらいます。</p>",
  "STANDARD": "<p>わたしは友だちに／から本をもらう。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: わたしは友だちに／から本をもらいます。 | わたしは友だちに／から本をもらう。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson giving-and-receiving-basics; checksum 699d02989225660891a5260554176cf9230fb477f9af81099be7ce75c69c2343. [Katalog sumber](../SOURCES.md#source-076b46a54316d00e7e8c).

```json
{
  "skillCode": "n5_receiving_morau",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに／から本をもらいます。</p>",
  "STANDARD": "<p>わたしは友だちに／から本をもらう。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:20490670-635a-5c70-8c92-e4e4525c0710:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Change the viewpoint. Uraian membahas n5_receiving_morau, n5_receiving_kureru. Isi yang ditinjau: With もらう, the receiver is marked by は or が; the giver is marked by に or から. The gift still takes を. 貰う is read もらう. Compare 友だちがわたしに本をくれます and わたしは友だちから本をもらいます: the same transfer, with a different subject.

Sumber EN, lesson giving-and-receiving-basics; checksum 9fd3f7d4c1cbf831b58768d38a2209edc4f15cb70b9b0ee46bdb9b17360c5c49. [Katalog sumber](../SOURCES.md#source-a50c7337f652484334de).

```json
{
  "body": "<p>With もらう, the receiver is marked by は or が; the giver is marked by に or から. The gift still takes を. 貰う is read もらう. Compare 友だちがわたしに本をくれます and わたしは友だちから本をもらいます: the same transfer, with a different subject.</p>",
  "title": "Change the viewpoint"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:20490670-635a-5c70-8c92-e4e4525c0710:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menyatakan penerima sebagai subjek serta pemberi dengan に/から, disertai pembandingan sudut pandang. Teks Mengubah sudut pandang: Dengan もらう, penerima ditandai は atau が; pemberi ditandai に atau から. Hadiahnya tetap memakai を. 貰う dibaca もらう. Bandingkan 友だちがわたしに本をくれます dan わたしは友だちから本をもらいます: pemberiannya sama, tetapi subjeknya berbeda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson giving-and-receiving-basics; checksum d6ad7fbb9feeb00ee68ff29ef46f8de18d13668d9520b823f98f50e0f64dea15. [Katalog sumber](../SOURCES.md#source-d32722a16a8778cd2312).

```json
{
  "body": "<p>Dengan もらう, penerima ditandai は atau が; pemberi ditandai に atau から. Hadiahnya tetap memakai を. 貰う dibaca もらう. Bandingkan 友だちがわたしに本をくれます dan わたしは友だちから本をもらいます: pemberiannya sama, tetapi subjeknya berbeda.</p>",
  "title": "Mengubah sudut pandang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2887084a-1079-541c-ad6a-1e654d402c2b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Contoh Jepang memperagakan n5_receiving_morau. Isi yang ditinjau: わたしは友だちからプレゼントをもらいます。

Sumber EN, lesson giving-and-receiving-basics; checksum 151d395f872936c69c114243942926bde06cfd383d8cccd31d884ceaaf0b7949. [Katalog sumber](../SOURCES.md#source-17a08fc592d2a84263d6).

```json
{
  "japaneseSentence": "<p>わたしは友だちからプレゼントをもらいます。</p>",
  "translation": "<p>I receive a present from a friend.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2887084a-1079-541c-ad6a-1e654d402c2b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Contoh Jepang memperagakan n5_receiving_morau. Isi yang ditinjau: わたしは友だちからプレゼントをもらいます。

Sumber ID, lesson giving-and-receiving-basics; checksum d69ed028abfdbd4bb8ef8a05b54b9b1331dc6a7860d9b9c07bfdb2657bc27367. [Katalog sumber](../SOURCES.md#source-82bc4952a1f47ec2c476).

```json
{
  "japaneseSentence": "<p>わたしは友だちからプレゼントをもらいます。</p>",
  "translation": "<p>Saya menerima hadiah dari seorang teman.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ddba819-957d-5f38-a1d3-e8fa9f3d5fce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Follow the direction of the gift. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.

Sumber EN, lesson giving-and-receiving-basics; checksum 3305e1580938415eabfbac825fbb90ee94c53d960a6d30ee6755da6cf886dcc2. [Katalog sumber](../SOURCES.md#source-a36c06a02035a1be5ee3).

```json
{
  "body": "<p>あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.</p>",
  "title": "Follow the direction of the gift"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ddba819-957d-5f38-a1d3-e8fa9f3d5fce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Follow the direction of the gift. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.

Sumber ID, lesson giving-and-receiving-basics; checksum 8eccc88904dd8ffe685e1a9bf7f70be1007c9f26193e6b76f46037dbf2b1254f. [Katalog sumber](../SOURCES.md#source-5f0f884981322004fdee).

```json
{
  "body": "<p>あげる dan くれる sama-sama berarti memberi, tetapi memakai sudut pandang berbeda. もらう berarti menerima. Tentukan pemberi, penerima, dan bendanya sebelum memilih verba. Di sini kita melatih pemberian benda; bentuk te untuk melakukan sesuatu bagi orang lain diajarkan terpisah.</p>",
  "title": "Mengikuti arah pemberian"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:80cd49fc-0b7b-501a-ba13-1188e7e00005:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Gifts and help. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.

Sumber EN, lesson giving-and-receiving-basics; checksum abc38d2d881e1b0a115f880dad5ebf18a00f24a3f431af53cc8d7c2be0198c9d. [Katalog sumber](../SOURCES.md#source-b08ff428f90a328ead90).

```json
{
  "body": "<p>プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.</p>",
  "title": "Gifts and help"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:80cd49fc-0b7b-501a-ba13-1188e7e00005:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru, n5_receiving_morau: Gifts and help. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.

Sumber ID, lesson giving-and-receiving-basics; checksum 924c918c2172c83447eb1d35759e3a629a9e6def1af5b5de26100cd9bfa8c542. [Katalog sumber](../SOURCES.md#source-9798221711078eea41c6).

```json
{
  "body": "<p>プレゼント berarti hadiah atau pemberian. 手伝う（てつだう） berarti membantu atau menolong: 友だちを手伝います. Orang yang dibantu memakai を di sini. Bentuk sopannya adalah 手伝います; bentuk sopan verba pemberian dan penerimaan adalah あげます, くれます, dan もらいます. Bentuk lampau sopannya adalah あげました, くれました, dan もらいました. Bentuk negatif lampau sopan もらう adalah もらいませんでした.</p>",
  "title": "Hadiah dan bantuan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e2eb705f-22ea-54f7-a0ed-f314db5a8b5f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Contoh Jepang memperagakan n5_giving_ageru. Isi yang ditinjau: わたしは友だちにプレゼントをあげます。

Sumber EN, lesson giving-and-receiving-basics; checksum 0b09f70d1ccbe1ee5e0eb6b2dc786f59a28bfbe3b2a0b25d7ca0b189ff4f56ea. [Katalog sumber](../SOURCES.md#source-a7da744107b0ecc32c92).

```json
{
  "japaneseSentence": "<p>わたしは友だちにプレゼントをあげます。</p>",
  "translation": "<p>I give a present to a friend.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e2eb705f-22ea-54f7-a0ed-f314db5a8b5f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Contoh Jepang memperagakan n5_giving_ageru. Isi yang ditinjau: わたしは友だちにプレゼントをあげます。

Sumber ID, lesson giving-and-receiving-basics; checksum 9d11074d275e458a6338fc45f4c9934d11ab287b58f501b8f0233eb3715abc31. [Katalog sumber](../SOURCES.md#source-b57705fd127cda6c9e54).

```json
{
  "japaneseSentence": "<p>わたしは友だちにプレゼントをあげます。</p>",
  "translation": "<p>Saya memberi hadiah kepada seorang teman.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f467d26b-ff85-5ac2-ac03-0c039810b5ef:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: The giver is the subject. Uraian membahas n5_giving_ageru. Isi yang ditinjau: With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status.

Sumber EN, lesson giving-and-receiving-basics; checksum 4f5b27c8b2e9dfbb78b45238f9e75518f850c6f0c65056ca208862b1c3b2f3ec. [Katalog sumber](../SOURCES.md#source-b59e829e472c6e1d2221).

```json
{
  "body": "<p>With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status.</p>",
  "title": "The giver is the subject"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f467d26b-ff85-5ac2-ac03-0c039810b5ef:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menyatakan pemberi sebagai subjek, penerima dengan に, dan hadiah dengan を. Teks Pemberi sebagai subjek: Dengan あげる, pemberi ditandai は atau が, penerima ditandai に, dan hadiah ditandai を. Gunakan untuk memberi kepada orang lain, atau untuk pemberian antara orang lain dari sudut pandang pemberi. Bentuk dasar ini tidak menggantikan verba memberi dalam ragam hormat saat berbicara dengan sopan kepada orang yang berkedudukan lebih tinggi. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson giving-and-receiving-basics; checksum 7b201342b6fba06901ac74ca5bc662edf6cdd085500ac82a71c7694c40cb3b52. [Katalog sumber](../SOURCES.md#source-cf6b8560ea5c835f938e).

```json
{
  "body": "<p>Dengan あげる, pemberi ditandai は atau が, penerima ditandai に, dan hadiah ditandai を. Gunakan untuk memberi kepada orang lain, atau untuk pemberian antara orang lain dari sudut pandang pemberi. Bentuk dasar ini tidak menggantikan verba memberi dalam ragam hormat saat berbicara dengan sopan kepada orang yang berkedudukan lebih tinggi.</p>",
  "title": "Pemberi sebagai subjek"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Aturan bentuk untuk n5_giving_ageru: わたしは友だちに本をあげます。 わたしは友だちに本をあげる。

Sumber EN, lesson giving-and-receiving-basics; checksum e1ef64258ff5c0af9f78627d3ab7945da18bda13016990dc615625aba4b9ca5d. [Katalog sumber](../SOURCES.md#source-e797453c0627c1b9eaf4).

```json
{
  "skillCode": "n5_giving_ageru",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに本をあげます。</p>",
  "STANDARD": "<p>わたしは友だちに本をあげる。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: わたしは友だちに本をあげます。 | わたしは友だちに本をあげる。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson giving-and-receiving-basics; checksum e1ef64258ff5c0af9f78627d3ab7945da18bda13016990dc615625aba4b9ca5d. [Katalog sumber](../SOURCES.md#source-8f0798d7508cefcdfd64).

```json
{
  "skillCode": "n5_giving_ageru",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに本をあげます。</p>",
  "STANDARD": "<p>わたしは友だちに本をあげる。</p>"
}
```

##### Gain 1: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_giving_ageru menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Giving Ageru: Describe giving to someone else from the giver's viewpoint with あげる.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson giving-and-receiving-basics; checksum 59df9266b9c3e3f167bf9ab60e4aeb609013e47f10a297c108ec2b6d01b758bf. [Katalog sumber](../SOURCES.md#source-9a52f1732ed75cb78f34).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Giving Ageru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Giving Ageru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Giving Ageru",
    "description": "Describe giving to someone else from the giver's viewpoint with あげる.",
    "grammar": {
      "meaning": "Describe giving to someone else from the giver's viewpoint with あげる."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson giving-and-receiving-basics; checksum 03cb5ac55839de132a4c8791f3dd1af718425af4ada0294f82fcae0a969b2fb8. [Katalog sumber](../SOURCES.md#source-516b10d93e1683632be6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Giving Ageru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Giving Ageru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Giving Ageru",
    "description": "Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる.",
    "grammar": {
      "meaning": "Jelaskan pemberian kepada orang lain dari sudut pandang pemberi dengan あげる."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_receiving_morau: Definisi skill Receiving Morau: Use もらう from the receiver's viewpoint; に or から marks the giver.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson giving-and-receiving-basics; checksum 5fdf345d3dd84ede7c7c7aa37b03761a8ca0fe36a6d98cd2148d3e1895fe8f01. [Katalog sumber](../SOURCES.md#source-fc57042eea8e509f494c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Receiving Morau",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Receiving Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Receiving Morau",
    "description": "Use もらう from the receiver's viewpoint; に or から marks the giver.",
    "grammar": {
      "meaning": "Use もらう from the receiver's viewpoint; に or から marks the giver."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson giving-and-receiving-basics; checksum 8d959eca813a3b4784c837afe0c43b94db3dcad66b2aa7fdfd3edc32df0b314b. [Katalog sumber](../SOURCES.md#source-cf54c35550a31667f422).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Receiving Morau",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Receiving Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Receiving Morau",
    "description": "Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi.",
    "grammar": {
      "meaning": "Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:7f8ea4c8-17c4-56d8-b025-6e94ceae528c:en](../SOURCES.md#source-1277376f2ebc6c83fff8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: A separate meaning: raise. Penjelasan makna/pemakaian kosakata: The vocabulary item 上げる（あげる） in this lesson keeps the dictionary meaning raise or move something higher . 手を上げます means raise a hand. The grammar pattern あげる above means give. The context distinguishes these meanings; do not translate every 上げる as give. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7f8ea4c8-17c4-56d8-b025-6e94ceae528c:id](../SOURCES.md#source-2e14422054413d6a3727) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: A separate meaning: raise. Penjelasan makna/pemakaian kosakata: The vocabulary item 上げる（あげる） in this lesson keeps the dictionary meaning raise or move something higher . 手を上げます means raise a hand. The grammar pattern あげる above means give. The context distinguishes these meanings; do not translate every 上げる as give. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bb7ba7a7-f0d6-55b0-8f1f-9b0a3b19bbf1:en](../SOURCES.md#source-f786930d4063db09b632) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは手を上げます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bb7ba7a7-f0d6-55b0-8f1f-9b0a3b19bbf1:id](../SOURCES.md#source-f4ae093969c1d08bfddf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは手を上げます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:cbd6f846-a72c-5bea-8d7f-5a03243827e5:en](../SOURCES.md#source-7e527d4279a5c17282ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_kureru. Isi yang ditinjau: 友だちがわたしにプレゼントをくれます。 |
| [kotobahub:lesson_content_blocks:cbd6f846-a72c-5bea-8d7f-5a03243827e5:id](../SOURCES.md#source-fdb480509aa0ca624294) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_kureru. Isi yang ditinjau: 友だちがわたしにプレゼントをくれます。 |
| [kotobahub:lesson_content_blocks:da5aa3e3-dfa0-5dec-bfa6-3b179c70eab6:en](../SOURCES.md#source-2f195881ad34ed52c993) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは友だちを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:da5aa3e3-dfa0-5dec-bfa6-3b179c70eab6:id](../SOURCES.md#source-09a6113db58c85c34878) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは友だちを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e06e8e8f-93b4-579e-8757-dc37dc62961a:en](../SOURCES.md#source-7ded576675bc12fa33e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_kureru: 友だちはわたしに本をくれます。 友だちはわたしに本をくれる。 |
| [kotobahub:lesson_content_blocks:e06e8e8f-93b4-579e-8757-dc37dc62961a:id](../SOURCES.md#source-591b87fda54b28b67ab5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_kureru: 友だちはわたしに本をくれます。 友だちはわたしに本をくれる。 |
| [kotobahub:lesson_content_blocks:e6da994d-bb1a-5d36-86c8-85045171f81f:en](../SOURCES.md#source-78d4b086dc3aeb1fa8c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Giving toward the speaker. Uraian membahas n5_receiving_kureru. Isi yang ditinjau: Use くれる when someone gives to you or someone you view as close to you, such as your family. The giver is still the subject. Do not use くれる for your own giving to someone else. 呉れる is a dictionary spelling; くれる is usual in these sentences. |
| [kotobahub:lesson_content_blocks:e6da994d-bb1a-5d36-86c8-85045171f81f:id](../SOURCES.md#source-32443885cf72b7be3622) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Giving toward the speaker. Uraian membahas n5_receiving_kureru. Isi yang ditinjau: Use くれる when someone gives to you or someone you view as close to you, such as your family. The giver is still the subject. Do not use くれる for your own giving to someone else. 呉れる is a dictionary spelling; くれる is usual in these sentences. |
| [kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:en](../SOURCES.md#source-06cd0ee13e2a9c9cea80) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_morau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貰う: to receive; to take; to accept. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:id](../SOURCES.md#source-ac25200bd746b7cf416b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_morau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貰う: to receive; to take; to accept. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:28c219a4-5318-5b42-a1dd-7be9f59dd6e7:en](../SOURCES.md#source-0f4d3e54398eedb8af0b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_purezento, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata プレゼント: present; gift. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:28c219a4-5318-5b42-a1dd-7be9f59dd6e7:id](../SOURCES.md#source-edde2871b8746ca84f94) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_purezento, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata プレゼント: present; gift. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:92e550ee-38af-5b5d-98ce-d26edacd1123:en](../SOURCES.md#source-5fe97802351b8128a4cc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Kureru: Use くれる when someone gives to the speaker or someone close to the speaker; the subject is the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:92e550ee-38af-5b5d-98ce-d26edacd1123:id](../SOURCES.md#source-53f46946a3f6fe33a1ee) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Kureru: Use くれる when someone gives to the speaker or someone close to the speaker; the subject is the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9de27088-a317-5d51-afb2-a04dfccc5796:en](../SOURCES.md#source-aa30d8848fc819cc2e21) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上げる: to raise; to elevate; to move something (to a higher place). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9de27088-a317-5d51-afb2-a04dfccc5796:id](../SOURCES.md#source-958f50604dba6a167f48) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上げる: to raise; to elevate; to move something (to a higher place). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b28d181e-1a1d-5fae-b7ba-57c3e1a9f956:en](../SOURCES.md#source-f613e52f4885e8d31ea5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b28d181e-1a1d-5fae-b7ba-57c3e1a9f956:id](../SOURCES.md#source-9f0b1406d369445cd580) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f217dfda-e065-5eef-86c7-bd7bf5fe5dce:en](../SOURCES.md#source-c81d2215ba29db9929b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 呉れる: to give; to let (one) have; to do for one. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f217dfda-e065-5eef-86c7-bd7bf5fe5dce:id](../SOURCES.md#source-17e2986f4a22575b5ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 呉れる: to give; to let (one) have; to do for one. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:giving-and-receiving-basics tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-115 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
