# main-032 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Family: lesson-family:obligation-and-better-not. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar perlu membedakan saran tidak berolahraga saat sakit dari aturan wajib pemeriksaan kesehatan.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Saran tidak berolahraga berbeda dari kewajiban pemeriksaan; pertahankan polaritas dan kekuatan pragmatis masing-masing.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Advice Nai Hou GA II",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_obligation_nakute_wa_ikenai",
        "title": "Obligation Nakute WA Ikenai",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "The learner must distinguish advice against exercising while ill from a rule requiring a health check."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "obligation-and-better-not",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000064"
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

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar perlu membedakan saran tidak berolahraga saat sakit dari aturan wajib pemeriksaan kesehatan. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "Saran tidak berolahraga berbeda dari kewajiban pemeriksaan; pertahankan polaritas dan kekuatan pragmatis masing-masing.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 18,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_advice_nai_hou_ga_ii",
      "n5_obligation_nakute_wa_ikenai"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

34 sumber dari 4 chunk eligible; 20 gain positif dan 14 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan saran agar tidak bertindak dari kewajiban/larangan aturan. Teks Advising someone to avoid an action: Use a verb in the ない form + ほうがいい for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson obligation-and-better-not; checksum c024e21312f0a94640cf272f0a7b001f84d713ee89f835f9d06c5f99ad5e3743. [Katalog sumber](../SOURCES.md#source-a57aa65baf1c369d3fce).

```json
{
  "body": "<p>Use a verb in the <strong>ない form + ほうがいい</strong> for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite.</p>",
  "title": "Advising someone to avoid an action"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Advising someone to avoid an action. Uraian membahas n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use a verb in the ない form + ほうがいい for “it is better not to.” Keep ない: 買わないほうがいい advises against buying. This is advice, not a statement that the action is compulsory or forbidden by a rule. It can sound direct, so consider your relationship with the listener. Add です to make the ending polite.

Sumber ID, lesson obligation-and-better-not; checksum d77a4f1ba0327c1a8d914db1d097b4eaf70926754c96425cac7edee25610375c. [Katalog sumber](../SOURCES.md#source-44ade37a8d1d177d8387).

```json
{
  "body": "<p>Gunakan kata kerja <strong>bentuk ない + ほうがいい</strong> untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan.</p>",
  "title": "Menyarankan agar suatu tindakan dihindari"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。

Sumber EN, lesson obligation-and-better-not; checksum b2886a2216b5b3df356e2e2452c00992031806a883ccd8b38e5d63b204905b1b. [Katalog sumber](../SOURCES.md#source-3b3b912807fe1e21f726).

```json
{
  "japaneseSentence": "<p>今日は図書館の本を返さなくてはいけません。</p>",
  "translation": "<p>I have to return the library book today.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。

Sumber ID, lesson obligation-and-better-not; checksum 4a16434d1a7466d424f55392e6bfe55aac46877bd15eba2413b7af9a06fde444. [Katalog sumber](../SOURCES.md#source-26bf0287def9335b0a09).

```json
{
  "japaneseSentence": "<p>今日は図書館の本を返さなくてはいけません。</p>",
  "translation": "<p>Saya harus mengembalikan buku perpustakaan hari ini.</p>"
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

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai, n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber EN, lesson obligation-and-better-not; checksum c592fab5b47d392516d193d3653ded5cb31851f2216d1c4ba37dfb4a6ab015d7. [Katalog sumber](../SOURCES.md#source-aa356b6a4dad9fd34d23).

```json
{
  "body": "<p>Use obligation forms to say an action is necessary: you have to go, study, or return something. Use <strong>ないほうがいい</strong> to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.</p>",
  "title": "Saying what you have to do"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78e23b78-a15a-5da5-8dbc-b20f06c314c3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai, n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber ID, lesson obligation-and-better-not; checksum d9d0222e8f592630738b0b426da0a4e4188f5e27aef59e318b5c4c3f8a82e3c2. [Katalog sumber](../SOURCES.md#source-641d6454aecfe7c97d70).

```json
{
  "body": "<p>Gunakan bentuk kewajiban untuk mengatakan bahwa suatu tindakan perlu dilakukan: harus pergi, belajar, atau mengembalikan sesuatu. Gunakan <strong>ないほうがいい</strong> untuk menyarankan agar suatu tindakan dihindari. Kewajiban menyatakan tindakan harus dilakukan; saran negatif menyatakan lebih baik menghindarinya. Ungkapan santai tidak membuat kewajiban menjadi pilihan bebas.</p>",
  "title": "Mengatakan apa yang harus dilakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb in the ない form + ほうがいいです . | Verb in the ない form + ほうがいい . 泳がない → 泳がないほうがいい. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Aturan bentuk untuk n5_advice_nai_hou_ga_ii: Verb in the ない form + ほうがいいです . Verb in the ない form + ほうがいい . 泳がない → 泳がないほうがいい.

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan dua bagian negatif yang menghasilkan makna wajib, berbeda dari larangan. Teks Keep both negatives: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”). Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson obligation-and-better-not; checksum 4993a565575f02ce635bbb37cedace5e641d9ae9fe40686d5d6cbe7fca27e095. [Katalog sumber](../SOURCES.md#source-ddb3e6174f018bbaa89a).

```json
{
  "body": "<p><strong>なくてはいけない</strong> says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).</p>",
  "title": "Keep both negatives"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c51a471d-8caf-5f57-8fdf-449991ebf8bb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai: Keep both negatives. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”).

Sumber ID, lesson obligation-and-better-not; checksum 2544a23cfdc126fb95118f2f3e74776f1080e0e5a8a871d644cf83a2f16f3a48. [Katalog sumber](../SOURCES.md#source-887a4e00a5612f42d5e9).

```json
{
  "body": "<p><strong>なくてはいけない</strong> berarti “harus melakukan”. Ganti ない di akhir kata kerja negatif dengan なくて, lalu tambahkan はいけない: 読まない → 読まなくてはいけない. Secara harfiah, tidak melakukan tindakan itu tidak dapat diterima. Pertahankan akhiran negatif pada いけない. Bandingkan 食べてはいけない (“tidak boleh makan”) dengan 食べなくてはいけない (“harus makan”).</p>",
  "title": "Pertahankan kedua bagian negatif"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Use なくてはいけません for a polite ending. | Verb in the ない form: replace ない with なくてはいけない . Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson obligation-and-better-not; checksum cb934c8fcefa73078fa264695498ce0df9ac9aac64b0b29b3c0f1f7596312573. [Katalog sumber](../SOURCES.md#source-c292d24928a1f835b008).

```json
{
  "skillCode": "n5_obligation_nakute_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Use <strong>なくてはいけません</strong> for a polite ending.</p>",
  "STANDARD": "<p>Verb in the ない form: replace ない with <strong>なくてはいけない</strong>.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai: Aturan bentuk untuk n5_obligation_nakute_wa_ikenai: Use なくてはいけません for a polite ending. Verb in the ない form: replace ない with なくてはいけない .

Sumber ID, lesson obligation-and-better-not; checksum e42c2e5d41e6a4a450dddefc9bf17ecec15ba885a39a7da7fabbcaa8676bc3ef. [Katalog sumber](../SOURCES.md#source-4deb9e9097c6c611ace3).

```json
{
  "skillCode": "n5_obligation_nakute_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Gunakan <strong>なくてはいけません</strong> untuk akhiran sopan.</p>",
  "STANDARD": "<p>Kata kerja bentuk ない: ganti ない dengan <strong>なくてはいけない</strong>.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission.

Sumber EN, lesson obligation-and-better-not; checksum 51000fb460f7b71a25950fc08b5f2a80ca2678bdc49ea2308935e1780122b796. [Katalog sumber](../SOURCES.md#source-5af068735c97e5a13a41).

```json
{
  "body": "<p><strong>なくてはならない</strong> also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission.</p>",
  "title": "Another full obligation form"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_obligation_nakute_wa_ikenai: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission.

Sumber ID, lesson obligation-and-better-not; checksum 27111cd27b42ff776043abc1a4b92c10b253b44003caa4de8aac2d2df1032a63. [Katalog sumber](../SOURCES.md#source-c01e590dc56f781ccee7).

```json
{
  "body": "<p><strong>なくてはならない</strong> juga berarti “harus melakukan”. Pembentukannya sama, tetapi diakhiri dengan ならない. Bentuk ini sering muncul dalam aturan dan tulisan formal; いけない juga umum dalam percakapan sehari-hari. Ini merupakan kecenderungan: kedua bentuk dapat menyatakan kewajiban yang sama. Jangan menganggap ならない sebagai tindakan lain atau sebagai izin.</p>",
  "title": "Bentuk kewajiban lengkap lainnya"
}
```

##### Gain 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use a verb's nai-form + ほうがいい to advise that it is better not to do the action. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_advice_nai_hou_ga_ii: Definisi skill Advice Nai Hou GA II: Use a verb's nai-form + ほうがいい to advise that it is better not to do the action.. Identitas fungsi berasal dari isi definisi skill ini.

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

##### Gain 2: kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Replace a verb's negative ない with なくてはいけない to say that the action must be done. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson obligation-and-better-not; checksum 1c44ac7b6f71c2f233c6215d02c9be52c4901a3d7e8855a70f574c91eb4840f9. [Katalog sumber](../SOURCES.md#source-8fdcc1e158443d0efb37).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Obligation Nakute WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Obligation Nakute WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Obligation Nakute WA Ikenai",
    "description": "Replace a verb's negative ない with なくてはいけない to say that the action must be done.",
    "grammar": {
      "meaning": "Replace a verb's negative ない with なくてはいけない to say that the action must be done."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_obligation_nakute_wa_ikenai: Definisi skill Obligation Nakute WA Ikenai: Replace a verb's negative ない with なくてはいけない to say that the action must be done.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson obligation-and-better-not; checksum 7131df7c4bb3c1533b17b2dc4f10914e829604b3784c08bcf55a6e453c8147f6. [Katalog sumber](../SOURCES.md#source-fcd31108657e721e0f47).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Obligation Nakute WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Obligation Nakute WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kewajiban dengan なくてはいけない",
    "description": "Ganti ない pada bentuk negatif verba dengan なくてはいけない untuk menyatakan bahwa kegiatan itu harus dilakukan.",
    "grammar": {
      "meaning": "Ganti ない pada bentuk negatif verba dengan なくてはいけない untuk menyatakan bahwa kegiatan itu harus dilakukan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:en](../SOURCES.md#source-6a1ba52bd896120f596d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:id](../SOURCES.md#source-553ab8026748792766c0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:en](../SOURCES.md#source-75916b99dcd4a519e3f6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:id](../SOURCES.md#source-1c2d013c069479e1b38b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:en](../SOURCES.md#source-31e9644d54d2d747675b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:id](../SOURCES.md#source-3f0d53fc876977024aeb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:en](../SOURCES.md#source-efe2a9120ea4b7218f32) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:id](../SOURCES.md#source-341c01c6bf6207bcc0c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:en](../SOURCES.md#source-8d9896b98b461c9202a1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:id](../SOURCES.md#source-91f20e3282f88fb8bccf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:en](../SOURCES.md#source-8da70dfc5dd9b16532a5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:id](../SOURCES.md#source-54995ca8b2ac032c8ba9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:en](../SOURCES.md#source-dc64ee7ac18e44ff7f59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:id](../SOURCES.md#source-7b64d30010a4ec68e436) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-007 (v1–v4) juga menguji jumlah maksimum dan STRETCH, tetapi targetnya verba sopan/nonlampau/tujuan. Kesamaan beban 16–20 soal adalah dimensi desain bersama, bukan bukti tujuan latihan sama. Family lesson-family:obligation-and-better-not tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-032 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
