# main-113 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/id.

Family: lesson-family:obligation-and-better-not+requests-permission-and-prohibition. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Larangan てはいけない didukung; penggunaannya untuk saran menunjukkan kelemahan ないほうがいい. Jangan melunakkan larangan nyata atau menganggap penulisan panduan bukti semua skill.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Larangan dengan てはいけない",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Saran dengan ないほうがいい",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 3
      },
      {
        "lessonSlug": "obligation-and-better-not",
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
    "requestId": "91000000-0000-4000-8000-000000000226"
  },
  "note": "Saya membantu menulis panduan pengunjung. Saya bisa menyatakan larangan nyata dengan te wa ikenai, misalnya tidak memasuki ruangan tertutup. Kepada teman yang begadang sebelum perjalanan saya memakai larangan keras yang sama padahal maksudnya saran. Mulai dari nai hou ga ii dan perjelas perbedaan kekuatannya. Sebagian aturan memang larangan, jadi jangan lunakkan semuanya. Saya perlu latihan dasar memilih maksud saran sambil mempertahankan larangan yang sudah bisa saya ungkapkan. Menulis panduan tidak membuktikan penguasaan semua kalimat di dalamnya."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Larangan てはいけない didukung; penggunaannya untuk saran menunjukkan kelemahan ないほうがいい. Jangan melunakkan larangan nyata atau menganggap penulisan panduan bukti semua skill.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

74 sumber dari 12 chunk eligible; 26 gain positif dan 48 gain 0. V1: 5 judgment; v2: 74. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけない

Sumber EN, lesson requests-permission-and-prohibition; checksum a6e3893024bd62df220f90bb1fa4305f179a9f547bf891971b36ba556defb411. [Katalog sumber](../SOURCES.md#source-a587b459e7540b30de55).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": null,
  "STANDARD": "<p>Verb te-form + はいけない</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk te kata kerja + はいけない Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum 5a3de29f2382c42fe0f7dd3b72278ceeecab9e1582bf430889b03aa7e3f779dc. [Katalog sumber](../SOURCES.md#source-d81a493c59b0e7c62b93).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": null,
  "STANDARD": "<p>Bentuk te kata kerja + はいけない</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Advising someone to avoid an action. Uraian membahas n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use a verb in the ない form + ほうがいい for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite.

Sumber EN, lesson obligation-and-better-not; checksum c024e21312f0a94640cf272f0a7b001f84d713ee89f835f9d06c5f99ad5e3743. [Katalog sumber](../SOURCES.md#source-a57aa65baf1c369d3fce).

```json
{
  "body": "<p>Use a verb in the <strong>ない form + ほうがいい</strong> for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite.</p>",
  "title": "Advising someone to avoid an action"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan saran agar tidak bertindak dari kewajiban/larangan aturan. Teks Menyarankan agar suatu tindakan dihindari: Gunakan kata kerja bentuk ない + ほうがいい untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson obligation-and-better-not; checksum d77a4f1ba0327c1a8d914db1d097b4eaf70926754c96425cac7edee25610375c. [Katalog sumber](../SOURCES.md#source-44ade37a8d1d177d8387).

```json
{
  "body": "<p>Gunakan kata kerja <strong>bentuk ない + ほうがいい</strong> untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan.</p>",
  "title": "Menyarankan agar suatu tindakan dihindari"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber EN, lesson requests-permission-and-prohibition; checksum 307f0a2141ff8f54a51ef804b78ba4ed4e387071d1cf40f253fc4ccd4c730d35. [Katalog sumber](../SOURCES.md#source-99361380a822b66f1fc7).

```json
{
  "body": "<p>かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write.</p><p>First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.</p>",
  "title": "Check who is being asked to act"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber ID, lesson requests-permission-and-prohibition; checksum 9371204df58b83e374d3a72ee621112183d7b913c9213a5a88986e543b11f2ce. [Katalog sumber](../SOURCES.md#source-2df038bcab985a6cc022).

```json
{
  "body": "<p>かいてください meminta lawan bicara menulis. かいてもいいですか meminta izin untuk menulis. かいてはいけません melarang menulis. かかないでください meminta lawan bicara tidak menulis.</p><p>Tentukan dahulu apakah kalimat meminta tindakan, meminta atau memberi izin, menyatakan aturan, atau meminta orang tidak bertindak. Lalu bentuk kata kerjanya dan tambahkan akhiran yang sesuai. Dalam kuis, petunjuk Jepang dapat menentukan pola lengkap agar bentuk jawabannya pasti.</p>",
  "title": "Periksa siapa yang diminta bertindak"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。

Sumber EN, lesson requests-permission-and-prohibition; checksum 7c5896874488849b5c8bc15a9353fd7232fb1293c446762a75a3490ad83dc935. [Katalog sumber](../SOURCES.md#source-23fa216f6659f6e5b278).

```json
{
  "japaneseSentence": "<p>ここでたってはいけません。</p>",
  "translation": "<p>You must not stand up here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。

Sumber ID, lesson requests-permission-and-prohibition; checksum d9f82da5894f63b34bfc5d23778b5c52ff10b8c6d77e3fbfdb7545c7659f0d0b. [Katalog sumber](../SOURCES.md#source-d37091bfb954df8faf5c).

```json
{
  "japaneseSentence": "<p>ここでたってはいけません。</p>",
  "translation": "<p>Tidak boleh berdiri di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Say an action is not allowed. Uraian membahas n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Use te-form + はいけない for “must not.” The polite ending is はいけません : たってはいけません means “you must not stand up.” Keep は; it is part of this pattern. This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません.

Sumber EN, lesson requests-permission-and-prohibition; checksum 525c7c02049982ac4461155680a3b697f31ee532fed621d2a3f40362bf6861dc. [Katalog sumber](../SOURCES.md#source-01e4a92756ffa24660a1).

```json
{
  "body": "<p>Use te-form + <strong>はいけない</strong> for “must not.” The polite ending is <strong>はいけません</strong>: たってはいけません means “you must not stand up.” Keep は; it is part of this pattern.</p><p>This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません.</p>",
  "title": "Say an action is not allowed"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan larangan, bukan ketidakmampuan, dan perubahan て/で sebelum はいけない. Teks Menyatakan tindakan tidak diperbolehkan: Gunakan bentuk te + はいけない untuk “tidak boleh.” Akhiran sopannya はいけません : たってはいけません berarti “tidak boleh berdiri.” Pertahankan は; partikel ini bagian dari pola tersebut. Pola ini menyatakan aturan atau pembatasan. Artinya bukan tidak mampu bertindak. Untuk bentuk yang berakhir dengan で, gunakan では: よんではいけません, “tidak boleh membacanya.” Untuk する, gunakan してはいけません. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson requests-permission-and-prohibition; checksum e35e8d86e111f82070c8c98d2fcbd68925ff8fab7b7257caa1a3a4acd4c42392. [Katalog sumber](../SOURCES.md#source-9fdabbc68dd657e90b40).

```json
{
  "body": "<p>Gunakan bentuk te + <strong>はいけない</strong> untuk “tidak boleh.” Akhiran sopannya <strong>はいけません</strong>: たってはいけません berarti “tidak boleh berdiri.” Pertahankan は; partikel ini bagian dari pola tersebut.</p><p>Pola ini menyatakan aturan atau pembatasan. Artinya bukan tidak mampu bertindak. Untuk bentuk yang berakhir dengan で, gunakan では: よんではいけません, “tidak boleh membacanya.” Untuk する, gunakan してはいけません.</p>",
  "title": "Menyatakan tindakan tidak diperbolehkan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38e72bc1-cf12-56ec-b4c9-f9c044ab18c5:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Contoh Jepang memperagakan n5_advice_nai_hou_ga_ii. Isi yang ditinjau: 今日は雨です。自転車で行かないほうがいいです。

Sumber EN, lesson obligation-and-better-not; checksum 030b34d63aa5f6ed301e75bf9927618737d8b0c981156bd22bc0b6e6d3b760e7. [Katalog sumber](../SOURCES.md#source-f45533c1236a3921183d).

```json
{
  "japaneseSentence": "<p>今日は雨です。自転車で行かないほうがいいです。</p>",
  "translation": "<p>It is rainy today. It would be better not to go by bicycle.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38e72bc1-cf12-56ec-b4c9-f9c044ab18c5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Contoh Jepang memperagakan n5_advice_nai_hou_ga_ii. Isi yang ditinjau: 今日は雨です。自転車で行かないほうがいいです。

Sumber ID, lesson obligation-and-better-not; checksum 6728ebc729ada93a90fc16ed73e10ac42e73e41de485d46ddc8fa9f7fcf34256. [Katalog sumber](../SOURCES.md#source-660d89c771df9cbbe27b).

```json
{
  "japaneseSentence": "<p>今日は雨です。自転車で行かないほうがいいです。</p>",
  "translation": "<p>Hari ini hujan. Sebaiknya jangan pergi naik sepeda.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78e23b78-a15a-5da5-8dbc-b20f06c314c3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber EN, lesson obligation-and-better-not; checksum c592fab5b47d392516d193d3653ded5cb31851f2216d1c4ba37dfb4a6ab015d7. [Katalog sumber](../SOURCES.md#source-aa356b6a4dad9fd34d23).

```json
{
  "body": "<p>Use obligation forms to say an action is necessary: you have to go, study, or return something. Use <strong>ないほうがいい</strong> to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.</p>",
  "title": "Saying what you have to do"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78e23b78-a15a-5da5-8dbc-b20f06c314c3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber ID, lesson obligation-and-better-not; checksum d9d0222e8f592630738b0b426da0a4e4188f5e27aef59e318b5c4c3f8a82e3c2. [Katalog sumber](../SOURCES.md#source-641d6454aecfe7c97d70).

```json
{
  "body": "<p>Gunakan bentuk kewajiban untuk mengatakan bahwa suatu tindakan perlu dilakukan: harus pergi, belajar, atau mengembalikan sesuatu. Gunakan <strong>ないほうがいい</strong> untuk menyarankan agar suatu tindakan dihindari. Kewajiban menyatakan tindakan harus dilakukan; saran negatif menyatakan lebih baik menghindarinya. Ungkapan santai tidak membuat kewajiban menjadi pilihan bebas.</p>",
  "title": "Mengatakan apa yang harus dilakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけません してはいけません; よんではいけません

Sumber EN, lesson requests-permission-and-prohibition; checksum 9dc0c984b9d82e541d8a75991b130a4316c693f778733c5eb6a5366096a7b124. [Katalog sumber](../SOURCES.md#source-a425e0f786759dc22142).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Verb te-form + はいけません</p><p>してはいけません; よんではいけません</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk te kata kerja + はいけません してはいけません; よんではいけません Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum efc2b546b786f3626cd3c85168821a61dd2708242a7dfa95370b8d24863f8e40. [Katalog sumber](../SOURCES.md#source-41f06e96557bc0d1481e).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + はいけません</p><p>してはいけません; よんではいけません</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Aturan bentuk untuk n5_advice_nai_hou_ga_ii: Verb in the ない form + ほうがいいです . Verb in the ない form + ほうがいい . 泳がない → 泳がないほうがいい.

Sumber EN, lesson obligation-and-better-not; checksum 3d8a526498b07e4fdd3364b422fdbc523d75f69b851f2dcf7c2fba0450bd28e3. [Katalog sumber](../SOURCES.md#source-d21d77f5381e91a465f5).

```json
{
  "skillCode": "n5_advice_nai_hou_ga_ii",
  "ALL": null,
  "POLITE": "<p>Verb in the ない form + <strong>ほうがいいです</strong>.</p>",
  "STANDARD": "<p>Verb in the ない form + <strong>ほうがいい</strong>. 泳がない → 泳がないほうがいい.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk ない + ほうがいいです . | Kata kerja bentuk ない + ほうがいい . 泳がない → 泳がないほうがいい. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson obligation-and-better-not; checksum adaa2b0267fd7947591da85972a6a777407c6ff74b1da2be96cf81cdd8738041. [Katalog sumber](../SOURCES.md#source-591b3775968e57fa1bfc).

```json
{
  "skillCode": "n5_advice_nai_hou_ga_ii",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk ない + <strong>ほうがいいです</strong>.</p>",
  "STANDARD": "<p>Kata kerja bentuk ない + <strong>ほうがいい</strong>. 泳がない → 泳がないほうがいい.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c51a471d-8caf-5f57-8fdf-449991ebf8bb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Keep both negatives. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).

Sumber EN, lesson obligation-and-better-not; checksum 4993a565575f02ce635bbb37cedace5e641d9ae9fe40686d5d6cbe7fca27e095. [Katalog sumber](../SOURCES.md#source-ddb3e6174f018bbaa89a).

```json
{
  "body": "<p><strong>なくてはいけない</strong> says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).</p>",
  "title": "Keep both negatives"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c51a471d-8caf-5f57-8fdf-449991ebf8bb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Keep both negatives. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).

Sumber ID, lesson obligation-and-better-not; checksum 2544a23cfdc126fb95118f2f3e74776f1080e0e5a8a871d644cf83a2f16f3a48. [Katalog sumber](../SOURCES.md#source-887a4e00a5612f42d5e9).

```json
{
  "body": "<p><strong>なくてはいけない</strong> berarti “harus melakukan”. Ganti ない di akhir kata kerja negatif dengan なくて, lalu tambahkan はいけない: 読まない → 読まなくてはいけない. Secara harfiah, tidak melakukan tindakan itu tidak dapat diterima. Pertahankan akhiran negatif pada いけない. Bandingkan 食べてはいけない (“tidak boleh makan”) dengan 食べなくてはいけない (“harus makan”).</p>",
  "title": "Pertahankan kedua bagian negatif"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber EN, lesson requests-permission-and-prohibition; checksum 64bef998981294dbe817e6aed09649120ad3b08b855ca99078e19c7c259e8b29. [Katalog sumber](../SOURCES.md#source-9bc9c2e040562c1bc481).

```json
{
  "body": "<p>Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait.</p><p>Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.</p>",
  "title": "Ask, allow and set limits"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber ID, lesson requests-permission-and-prohibition; checksum 812ab55bccd847a2753817cc7667a64b7dc97cc355794d3ae12e009003917c37. [Katalog sumber](../SOURCES.md#source-6e99c1e066bc7773b901).

```json
{
  "body": "<p>Gunakan akhiran berbeda sesuai tujuan: まってください meminta orang menunggu; まってもいいですか menanyakan apakah boleh menunggu; まってはいけません menyatakan bahwa menunggu tidak diperbolehkan; またないでください meminta orang agar tidak menunggu.</p><p>Mulai dari bentuk kata kerja, lalu pilih akhiran sesuai makna. Permintaan meminta orang melakukan tindakan. Pertanyaan izin menanyakan apakah kamu boleh bertindak.</p>",
  "title": "Meminta, memberi izin, dan membatasi"
}
```

##### Gain 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_advice_nai_hou_ga_ii: Definisi skill Advice Nai Hou GA II: Use a verb's nai-form + ほうがいい to advise that it is better not to do the action.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson obligation-and-better-not; checksum 91867e5a4ef470abe19f96539371a8538f7a79df0ce1c17884be96113df3d741. [Katalog sumber](../SOURCES.md#source-5ae9a634679f0d7b5caf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Advice Nai Hou GA II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Advice Nai Hou GA II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Advice Nai Hou GA II",
    "description": "Use a verb's nai-form + ほうがいい to advise that it is better not to do the action.",
    "grammar": {
      "meaning": "Use a verb's nai-form + ほうがいい to advise that it is better not to do the action."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson obligation-and-better-not; checksum 1e8bb7ebd213deca8d64a237100eea7a977615998bd521073c78da7caa05f463. [Katalog sumber](../SOURCES.md#source-8cdd829c4565035fa68e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Advice Nai Hou GA II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Advice Nai Hou GA II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Saran dengan ないほうがいい",
    "description": "Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan.",
    "grammar": {
      "meaning": "Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_prohibition_te_wa_ikenai: Definisi skill Prohibition TE WA Ikenai: Use verb te-form + はいけない to say that an action must not be done.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson requests-permission-and-prohibition; checksum 6a761d20816d0761229d992b56ddf78bb2d0b29551f124d4c739779cf1097c53. [Katalog sumber](../SOURCES.md#source-43a6be92972de2b6d6a8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Prohibition TE WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Prohibition TE WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Prohibition TE WA Ikenai",
    "description": "Use verb te-form + はいけない to say that an action must not be done.",
    "grammar": {
      "meaning": "Use verb te-form + はいけない to say that an action must not be done."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson requests-permission-and-prohibition; checksum 52d5d90b914cecdd99cc54c574c556787ac5b67176486f8807f2fd178f4e4f4a. [Katalog sumber](../SOURCES.md#source-4baf7e63962fd5a929f8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Prohibition TE WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Prohibition TE WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Larangan dengan てはいけない",
    "description": "Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:en](../SOURCES.md#source-3b3b912807fe1e21f726) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。 |
| [kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:id](../SOURCES.md#source-26bf0287def9335b0a09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。 |
| [kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en](../SOURCES.md#source-ee0ece783b9bc584951e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Give permission: verb te-form + もいいです Ask permission: verb te-form + もいいですか |
| [kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:id](../SOURCES.md#source-c97396e59e5c37cb718f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Give permission: verb te-form + もいいです Ask permission: verb te-form + もいいですか |
| [kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:en](../SOURCES.md#source-08b93d0c467c0ab8c1d2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません. |
| [kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:id](../SOURCES.md#source-bfc53ca88ff9b2e4946a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:en](../SOURCES.md#source-1f03bd6ecbd755b03d2f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:id](../SOURCES.md#source-5923f41ee4926a8a3ff5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en](../SOURCES.md#source-4d94056c8f58fd399fdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Verb te-form + もいい |
| [kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:id](../SOURCES.md#source-f901bd0dcb33097ddfe5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Verb te-form + もいい |
| [kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:en](../SOURCES.md#source-e7035836d75a3ba6d09b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。 |
| [kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:id](../SOURCES.md#source-3af609b4cb36ad220cc9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。 |
| [kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:en](../SOURCES.md#source-2905347af9aa64ea5213) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Ask for or give permission. Uraian membahas n5_permission_te_mo_ii. Isi yang ditinjau: Add もいい to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?” Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission. In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified. |
| [kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:id](../SOURCES.md#source-adbb56cc862cd725b1d3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Ask for or give permission. Uraian membahas n5_permission_te_mo_ii. Isi yang ditinjau: Add もいい to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?” Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission. In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified. |
| [kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:en](../SOURCES.md#source-7310639a423ffae471aa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。 |
| [kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:id](../SOURCES.md#source-ee584d64d848854f77b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。 |
| [kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:en](../SOURCES.md#source-ff13dcfb7ac9af747d85) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください |
| [kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:id](../SOURCES.md#source-84af105537df9a5710d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:en](../SOURCES.md#source-6a1ba52bd896120f596d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:id](../SOURCES.md#source-553ab8026748792766c0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:en](../SOURCES.md#source-75916b99dcd4a519e3f6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:id](../SOURCES.md#source-1c2d013c069479e1b38b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:en](../SOURCES.md#source-f45f7e7c0b7d771e6240) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:id](../SOURCES.md#source-5f850724520db57b7d7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:en](../SOURCES.md#source-c292d24928a1f835b008) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_ikenai: Use なくてはいけません for a polite ending. Verb in the ない form: replace ない with なくてはいけない . |
| [kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:id](../SOURCES.md#source-4deb9e9097c6c611ace3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_ikenai: Use なくてはいけません for a polite ending. Verb in the ない form: replace ない with なくてはいけない . |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:en](../SOURCES.md#source-31e9644d54d2d747675b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:id](../SOURCES.md#source-3f0d53fc876977024aeb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:en](../SOURCES.md#source-d6a2ec2579ae62ea2c9e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:id](../SOURCES.md#source-914f0e291fd5fa740b65) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:en](../SOURCES.md#source-efe2a9120ea4b7218f32) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:id](../SOURCES.md#source-341c01c6bf6207bcc0c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:en](../SOURCES.md#source-5af068735c97e5a13a41) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission. |
| [kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:id](../SOURCES.md#source-c01e590dc56f781ccee7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission. |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:en](../SOURCES.md#source-8d9896b98b461c9202a1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:id](../SOURCES.md#source-91f20e3282f88fb8bccf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:en](../SOURCES.md#source-1df4473d230ee8ad0499) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:id](../SOURCES.md#source-6154e9fb2f2bb0b5beb1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en](../SOURCES.md#source-b57c8d654544c95e0e50) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Permission TE MO II: Use verb te-form + もいい to allow an action; add ですか to ask permission politely.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:id](../SOURCES.md#source-71dba2e46e15a71e8502) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Permission TE MO II: Use verb te-form + もいい to allow an action; add ですか to ask permission politely.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:en](../SOURCES.md#source-dc85ff4e98581e6a7ebd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:id](../SOURCES.md#source-6bc12e1e8757178e4229) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:en](../SOURCES.md#source-8da70dfc5dd9b16532a5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:id](../SOURCES.md#source-54995ca8b2ac032c8ba9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:en](../SOURCES.md#source-8fdcc1e158443d0efb37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Ikenai: Replace a verb's negative ない with なくてはいけない to say that the action must be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:id](../SOURCES.md#source-fcd31108657e721e0f47) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Ikenai: Replace a verb's negative ない with なくてはいけない to say that the action must be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:en](../SOURCES.md#source-dc64ee7ac18e44ff7f59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:id](../SOURCES.md#source-7b64d30010a4ec68e436) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Larangan dengan てはいけない",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Saran dengan ないほうがいい",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 3
      },
      {
        "lessonSlug": "obligation-and-better-not",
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
    "requestId": "91000000-0000-4000-8000-000000000227"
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
    "Larangan てはいけない didukung; penggunaannya untuk saran menunjukkan kelemahan ないほうがいい. Jangan melunakkan larangan nyata atau menganggap penulisan panduan bukti semua skill.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "obligation-and-better-not"
    ],
    "target_skill_codes": [
      "n5_advice_nai_hou_ga_ii"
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

74 sumber dari 12 chunk eligible; 26 gain positif dan 48 gain 0. V1: 5 judgment; v2: 74. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけない

Sumber EN, lesson requests-permission-and-prohibition; checksum a6e3893024bd62df220f90bb1fa4305f179a9f547bf891971b36ba556defb411. [Katalog sumber](../SOURCES.md#source-a587b459e7540b30de55).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": null,
  "STANDARD": "<p>Verb te-form + はいけない</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk te kata kerja + はいけない Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum 5a3de29f2382c42fe0f7dd3b72278ceeecab9e1582bf430889b03aa7e3f779dc. [Katalog sumber](../SOURCES.md#source-d81a493c59b0e7c62b93).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": null,
  "STANDARD": "<p>Bentuk te kata kerja + はいけない</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Advising someone to avoid an action. Uraian membahas n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use a verb in the ない form + ほうがいい for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite.

Sumber EN, lesson obligation-and-better-not; checksum c024e21312f0a94640cf272f0a7b001f84d713ee89f835f9d06c5f99ad5e3743. [Katalog sumber](../SOURCES.md#source-a57aa65baf1c369d3fce).

```json
{
  "body": "<p>Use a verb in the <strong>ない form + ほうがいい</strong> for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite.</p>",
  "title": "Advising someone to avoid an action"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan saran agar tidak bertindak dari kewajiban/larangan aturan. Teks Menyarankan agar suatu tindakan dihindari: Gunakan kata kerja bentuk ない + ほうがいい untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson obligation-and-better-not; checksum d77a4f1ba0327c1a8d914db1d097b4eaf70926754c96425cac7edee25610375c. [Katalog sumber](../SOURCES.md#source-44ade37a8d1d177d8387).

```json
{
  "body": "<p>Gunakan kata kerja <strong>bentuk ない + ほうがいい</strong> untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan.</p>",
  "title": "Menyarankan agar suatu tindakan dihindari"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber EN, lesson requests-permission-and-prohibition; checksum 307f0a2141ff8f54a51ef804b78ba4ed4e387071d1cf40f253fc4ccd4c730d35. [Katalog sumber](../SOURCES.md#source-99361380a822b66f1fc7).

```json
{
  "body": "<p>かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write.</p><p>First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.</p>",
  "title": "Check who is being asked to act"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber ID, lesson requests-permission-and-prohibition; checksum 9371204df58b83e374d3a72ee621112183d7b913c9213a5a88986e543b11f2ce. [Katalog sumber](../SOURCES.md#source-2df038bcab985a6cc022).

```json
{
  "body": "<p>かいてください meminta lawan bicara menulis. かいてもいいですか meminta izin untuk menulis. かいてはいけません melarang menulis. かかないでください meminta lawan bicara tidak menulis.</p><p>Tentukan dahulu apakah kalimat meminta tindakan, meminta atau memberi izin, menyatakan aturan, atau meminta orang tidak bertindak. Lalu bentuk kata kerjanya dan tambahkan akhiran yang sesuai. Dalam kuis, petunjuk Jepang dapat menentukan pola lengkap agar bentuk jawabannya pasti.</p>",
  "title": "Periksa siapa yang diminta bertindak"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。

Sumber EN, lesson requests-permission-and-prohibition; checksum 7c5896874488849b5c8bc15a9353fd7232fb1293c446762a75a3490ad83dc935. [Katalog sumber](../SOURCES.md#source-23fa216f6659f6e5b278).

```json
{
  "japaneseSentence": "<p>ここでたってはいけません。</p>",
  "translation": "<p>You must not stand up here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。

Sumber ID, lesson requests-permission-and-prohibition; checksum d9f82da5894f63b34bfc5d23778b5c52ff10b8c6d77e3fbfdb7545c7659f0d0b. [Katalog sumber](../SOURCES.md#source-d37091bfb954df8faf5c).

```json
{
  "japaneseSentence": "<p>ここでたってはいけません。</p>",
  "translation": "<p>Tidak boleh berdiri di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Say an action is not allowed. Uraian membahas n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Use te-form + はいけない for “must not.” The polite ending is はいけません : たってはいけません means “you must not stand up.” Keep は; it is part of this pattern. This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません.

Sumber EN, lesson requests-permission-and-prohibition; checksum 525c7c02049982ac4461155680a3b697f31ee532fed621d2a3f40362bf6861dc. [Katalog sumber](../SOURCES.md#source-01e4a92756ffa24660a1).

```json
{
  "body": "<p>Use te-form + <strong>はいけない</strong> for “must not.” The polite ending is <strong>はいけません</strong>: たってはいけません means “you must not stand up.” Keep は; it is part of this pattern.</p><p>This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません.</p>",
  "title": "Say an action is not allowed"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan larangan, bukan ketidakmampuan, dan perubahan て/で sebelum はいけない. Teks Menyatakan tindakan tidak diperbolehkan: Gunakan bentuk te + はいけない untuk “tidak boleh.” Akhiran sopannya はいけません : たってはいけません berarti “tidak boleh berdiri.” Pertahankan は; partikel ini bagian dari pola tersebut. Pola ini menyatakan aturan atau pembatasan. Artinya bukan tidak mampu bertindak. Untuk bentuk yang berakhir dengan で, gunakan では: よんではいけません, “tidak boleh membacanya.” Untuk する, gunakan してはいけません. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson requests-permission-and-prohibition; checksum e35e8d86e111f82070c8c98d2fcbd68925ff8fab7b7257caa1a3a4acd4c42392. [Katalog sumber](../SOURCES.md#source-9fdabbc68dd657e90b40).

```json
{
  "body": "<p>Gunakan bentuk te + <strong>はいけない</strong> untuk “tidak boleh.” Akhiran sopannya <strong>はいけません</strong>: たってはいけません berarti “tidak boleh berdiri.” Pertahankan は; partikel ini bagian dari pola tersebut.</p><p>Pola ini menyatakan aturan atau pembatasan. Artinya bukan tidak mampu bertindak. Untuk bentuk yang berakhir dengan で, gunakan では: よんではいけません, “tidak boleh membacanya.” Untuk する, gunakan してはいけません.</p>",
  "title": "Menyatakan tindakan tidak diperbolehkan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38e72bc1-cf12-56ec-b4c9-f9c044ab18c5:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Contoh Jepang memperagakan n5_advice_nai_hou_ga_ii. Isi yang ditinjau: 今日は雨です。自転車で行かないほうがいいです。

Sumber EN, lesson obligation-and-better-not; checksum 030b34d63aa5f6ed301e75bf9927618737d8b0c981156bd22bc0b6e6d3b760e7. [Katalog sumber](../SOURCES.md#source-f45533c1236a3921183d).

```json
{
  "japaneseSentence": "<p>今日は雨です。自転車で行かないほうがいいです。</p>",
  "translation": "<p>It is rainy today. It would be better not to go by bicycle.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38e72bc1-cf12-56ec-b4c9-f9c044ab18c5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Contoh Jepang memperagakan n5_advice_nai_hou_ga_ii. Isi yang ditinjau: 今日は雨です。自転車で行かないほうがいいです。

Sumber ID, lesson obligation-and-better-not; checksum 6728ebc729ada93a90fc16ed73e10ac42e73e41de485d46ddc8fa9f7fcf34256. [Katalog sumber](../SOURCES.md#source-660d89c771df9cbbe27b).

```json
{
  "japaneseSentence": "<p>今日は雨です。自転車で行かないほうがいいです。</p>",
  "translation": "<p>Hari ini hujan. Sebaiknya jangan pergi naik sepeda.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78e23b78-a15a-5da5-8dbc-b20f06c314c3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber EN, lesson obligation-and-better-not; checksum c592fab5b47d392516d193d3653ded5cb31851f2216d1c4ba37dfb4a6ab015d7. [Katalog sumber](../SOURCES.md#source-aa356b6a4dad9fd34d23).

```json
{
  "body": "<p>Use obligation forms to say an action is necessary: you have to go, study, or return something. Use <strong>ないほうがいい</strong> to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.</p>",
  "title": "Saying what you have to do"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78e23b78-a15a-5da5-8dbc-b20f06c314c3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber ID, lesson obligation-and-better-not; checksum d9d0222e8f592630738b0b426da0a4e4188f5e27aef59e318b5c4c3f8a82e3c2. [Katalog sumber](../SOURCES.md#source-641d6454aecfe7c97d70).

```json
{
  "body": "<p>Gunakan bentuk kewajiban untuk mengatakan bahwa suatu tindakan perlu dilakukan: harus pergi, belajar, atau mengembalikan sesuatu. Gunakan <strong>ないほうがいい</strong> untuk menyarankan agar suatu tindakan dihindari. Kewajiban menyatakan tindakan harus dilakukan; saran negatif menyatakan lebih baik menghindarinya. Ungkapan santai tidak membuat kewajiban menjadi pilihan bebas.</p>",
  "title": "Mengatakan apa yang harus dilakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけません してはいけません; よんではいけません

Sumber EN, lesson requests-permission-and-prohibition; checksum 9dc0c984b9d82e541d8a75991b130a4316c693f778733c5eb6a5366096a7b124. [Katalog sumber](../SOURCES.md#source-a425e0f786759dc22142).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Verb te-form + はいけません</p><p>してはいけません; よんではいけません</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk te kata kerja + はいけません してはいけません; よんではいけません Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum efc2b546b786f3626cd3c85168821a61dd2708242a7dfa95370b8d24863f8e40. [Katalog sumber](../SOURCES.md#source-41f06e96557bc0d1481e).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + はいけません</p><p>してはいけません; よんではいけません</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Aturan bentuk untuk n5_advice_nai_hou_ga_ii: Verb in the ない form + ほうがいいです . Verb in the ない form + ほうがいい . 泳がない → 泳がないほうがいい.

Sumber EN, lesson obligation-and-better-not; checksum 3d8a526498b07e4fdd3364b422fdbc523d75f69b851f2dcf7c2fba0450bd28e3. [Katalog sumber](../SOURCES.md#source-d21d77f5381e91a465f5).

```json
{
  "skillCode": "n5_advice_nai_hou_ga_ii",
  "ALL": null,
  "POLITE": "<p>Verb in the ない form + <strong>ほうがいいです</strong>.</p>",
  "STANDARD": "<p>Verb in the ない form + <strong>ほうがいい</strong>. 泳がない → 泳がないほうがいい.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk ない + ほうがいいです . | Kata kerja bentuk ない + ほうがいい . 泳がない → 泳がないほうがいい. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson obligation-and-better-not; checksum adaa2b0267fd7947591da85972a6a777407c6ff74b1da2be96cf81cdd8738041. [Katalog sumber](../SOURCES.md#source-591b3775968e57fa1bfc).

```json
{
  "skillCode": "n5_advice_nai_hou_ga_ii",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk ない + <strong>ほうがいいです</strong>.</p>",
  "STANDARD": "<p>Kata kerja bentuk ない + <strong>ほうがいい</strong>. 泳がない → 泳がないほうがいい.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c51a471d-8caf-5f57-8fdf-449991ebf8bb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Keep both negatives. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).

Sumber EN, lesson obligation-and-better-not; checksum 4993a565575f02ce635bbb37cedace5e641d9ae9fe40686d5d6cbe7fca27e095. [Katalog sumber](../SOURCES.md#source-ddb3e6174f018bbaa89a).

```json
{
  "body": "<p><strong>なくてはいけない</strong> says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).</p>",
  "title": "Keep both negatives"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c51a471d-8caf-5f57-8fdf-449991ebf8bb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Keep both negatives. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).

Sumber ID, lesson obligation-and-better-not; checksum 2544a23cfdc126fb95118f2f3e74776f1080e0e5a8a871d644cf83a2f16f3a48. [Katalog sumber](../SOURCES.md#source-887a4e00a5612f42d5e9).

```json
{
  "body": "<p><strong>なくてはいけない</strong> berarti “harus melakukan”. Ganti ない di akhir kata kerja negatif dengan なくて, lalu tambahkan はいけない: 読まない → 読まなくてはいけない. Secara harfiah, tidak melakukan tindakan itu tidak dapat diterima. Pertahankan akhiran negatif pada いけない. Bandingkan 食べてはいけない (“tidak boleh makan”) dengan 食べなくてはいけない (“harus makan”).</p>",
  "title": "Pertahankan kedua bagian negatif"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber EN, lesson requests-permission-and-prohibition; checksum 64bef998981294dbe817e6aed09649120ad3b08b855ca99078e19c7c259e8b29. [Katalog sumber](../SOURCES.md#source-9bc9c2e040562c1bc481).

```json
{
  "body": "<p>Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait.</p><p>Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.</p>",
  "title": "Ask, allow and set limits"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber ID, lesson requests-permission-and-prohibition; checksum 812ab55bccd847a2753817cc7667a64b7dc97cc355794d3ae12e009003917c37. [Katalog sumber](../SOURCES.md#source-6e99c1e066bc7773b901).

```json
{
  "body": "<p>Gunakan akhiran berbeda sesuai tujuan: まってください meminta orang menunggu; まってもいいですか menanyakan apakah boleh menunggu; まってはいけません menyatakan bahwa menunggu tidak diperbolehkan; またないでください meminta orang agar tidak menunggu.</p><p>Mulai dari bentuk kata kerja, lalu pilih akhiran sesuai makna. Permintaan meminta orang melakukan tindakan. Pertanyaan izin menanyakan apakah kamu boleh bertindak.</p>",
  "title": "Meminta, memberi izin, dan membatasi"
}
```

##### Gain 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_advice_nai_hou_ga_ii: Definisi skill Advice Nai Hou GA II: Use a verb's nai-form + ほうがいい to advise that it is better not to do the action.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson obligation-and-better-not; checksum 91867e5a4ef470abe19f96539371a8538f7a79df0ce1c17884be96113df3d741. [Katalog sumber](../SOURCES.md#source-5ae9a634679f0d7b5caf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Advice Nai Hou GA II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Advice Nai Hou GA II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Advice Nai Hou GA II",
    "description": "Use a verb's nai-form + ほうがいい to advise that it is better not to do the action.",
    "grammar": {
      "meaning": "Use a verb's nai-form + ほうがいい to advise that it is better not to do the action."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson obligation-and-better-not; checksum 1e8bb7ebd213deca8d64a237100eea7a977615998bd521073c78da7caa05f463. [Katalog sumber](../SOURCES.md#source-8cdd829c4565035fa68e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Advice Nai Hou GA II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Advice Nai Hou GA II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Saran dengan ないほうがいい",
    "description": "Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan.",
    "grammar": {
      "meaning": "Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_prohibition_te_wa_ikenai menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Prohibition TE WA Ikenai: Use verb te-form + はいけない to say that an action must not be done.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson requests-permission-and-prohibition; checksum 6a761d20816d0761229d992b56ddf78bb2d0b29551f124d4c739779cf1097c53. [Katalog sumber](../SOURCES.md#source-43a6be92972de2b6d6a8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Prohibition TE WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Prohibition TE WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Prohibition TE WA Ikenai",
    "description": "Use verb te-form + はいけない to say that an action must not be done.",
    "grammar": {
      "meaning": "Use verb te-form + はいけない to say that an action must not be done."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson requests-permission-and-prohibition; checksum 52d5d90b914cecdd99cc54c574c556787ac5b67176486f8807f2fd178f4e4f4a. [Katalog sumber](../SOURCES.md#source-4baf7e63962fd5a929f8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Prohibition TE WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Prohibition TE WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Larangan dengan てはいけない",
    "description": "Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + はいけない untuk menyatakan bahwa suatu kegiatan tidak boleh dilakukan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:en](../SOURCES.md#source-3b3b912807fe1e21f726) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。 |
| [kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:id](../SOURCES.md#source-26bf0287def9335b0a09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。 |
| [kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en](../SOURCES.md#source-ee0ece783b9bc584951e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Give permission: verb te-form + もいいです Ask permission: verb te-form + もいいですか |
| [kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:id](../SOURCES.md#source-c97396e59e5c37cb718f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Give permission: verb te-form + もいいです Ask permission: verb te-form + もいいですか |
| [kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:en](../SOURCES.md#source-08b93d0c467c0ab8c1d2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません. |
| [kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:id](../SOURCES.md#source-bfc53ca88ff9b2e4946a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:en](../SOURCES.md#source-1f03bd6ecbd755b03d2f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:id](../SOURCES.md#source-5923f41ee4926a8a3ff5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en](../SOURCES.md#source-4d94056c8f58fd399fdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Verb te-form + もいい |
| [kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:id](../SOURCES.md#source-f901bd0dcb33097ddfe5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_permission_te_mo_ii: Verb te-form + もいい |
| [kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:en](../SOURCES.md#source-e7035836d75a3ba6d09b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。 |
| [kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:id](../SOURCES.md#source-3af609b4cb36ad220cc9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。 |
| [kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:en](../SOURCES.md#source-2905347af9aa64ea5213) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Ask for or give permission. Uraian membahas n5_permission_te_mo_ii. Isi yang ditinjau: Add もいい to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?” Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission. In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified. |
| [kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:id](../SOURCES.md#source-adbb56cc862cd725b1d3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Ask for or give permission. Uraian membahas n5_permission_te_mo_ii. Isi yang ditinjau: Add もいい to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?” Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission. In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified. |
| [kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:en](../SOURCES.md#source-7310639a423ffae471aa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。 |
| [kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:id](../SOURCES.md#source-ee584d64d848854f77b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。 |
| [kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:en](../SOURCES.md#source-ff13dcfb7ac9af747d85) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください |
| [kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:id](../SOURCES.md#source-84af105537df9a5710d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:en](../SOURCES.md#source-6a1ba52bd896120f596d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:id](../SOURCES.md#source-553ab8026748792766c0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:en](../SOURCES.md#source-75916b99dcd4a519e3f6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:id](../SOURCES.md#source-1c2d013c069479e1b38b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:en](../SOURCES.md#source-f45f7e7c0b7d771e6240) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:id](../SOURCES.md#source-5f850724520db57b7d7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:en](../SOURCES.md#source-c292d24928a1f835b008) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_ikenai: Use なくてはいけません for a polite ending. Verb in the ない form: replace ない with なくてはいけない . |
| [kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:id](../SOURCES.md#source-4deb9e9097c6c611ace3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_ikenai: Use なくてはいけません for a polite ending. Verb in the ない form: replace ない with なくてはいけない . |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:en](../SOURCES.md#source-31e9644d54d2d747675b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:id](../SOURCES.md#source-3f0d53fc876977024aeb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:en](../SOURCES.md#source-d6a2ec2579ae62ea2c9e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:id](../SOURCES.md#source-914f0e291fd5fa740b65) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:en](../SOURCES.md#source-efe2a9120ea4b7218f32) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:id](../SOURCES.md#source-341c01c6bf6207bcc0c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:en](../SOURCES.md#source-5af068735c97e5a13a41) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission. |
| [kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:id](../SOURCES.md#source-c01e590dc56f781ccee7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission. |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:en](../SOURCES.md#source-8d9896b98b461c9202a1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:id](../SOURCES.md#source-91f20e3282f88fb8bccf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:en](../SOURCES.md#source-1df4473d230ee8ad0499) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:id](../SOURCES.md#source-6154e9fb2f2bb0b5beb1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en](../SOURCES.md#source-b57c8d654544c95e0e50) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Permission TE MO II: Use verb te-form + もいい to allow an action; add ですか to ask permission politely.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:id](../SOURCES.md#source-71dba2e46e15a71e8502) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_permission_te_mo_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Permission TE MO II: Use verb te-form + もいい to allow an action; add ですか to ask permission politely.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:en](../SOURCES.md#source-dc85ff4e98581e6a7ebd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:id](../SOURCES.md#source-6bc12e1e8757178e4229) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:en](../SOURCES.md#source-8da70dfc5dd9b16532a5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:id](../SOURCES.md#source-54995ca8b2ac032c8ba9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:en](../SOURCES.md#source-8fdcc1e158443d0efb37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Ikenai: Replace a verb's negative ない with なくてはいけない to say that the action must be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:id](../SOURCES.md#source-fcd31108657e721e0f47) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Ikenai: Replace a verb's negative ない with なくてはいけない to say that the action must be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:en](../SOURCES.md#source-dc64ee7ac18e44ff7f59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:id](../SOURCES.md#source-7b64d30010a4ec68e436) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:obligation-and-better-not+requests-permission-and-prohibition tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-113 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
