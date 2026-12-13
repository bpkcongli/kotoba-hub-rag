# main-085 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N5/en.

Family: lesson-family:becoming-and-evaluating. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Cannot yet menolak klaim にする. Claims=[] dan prioritas weak skill REMEDIAL didukung.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_choice_ni_suru",
        "title": "Choice NI Suru",
        "lessonSlug": "becoming-and-evaluating",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_choice_ni_suru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_choice_ni_suru",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000170"
  },
  "note": "When ordering a drink, I cannot yet say I have decided on tea using ni suru. Start with a basic lesson."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Satu pernyataan kemampuan atau kesulitan eksplisit; evidence langsung. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Cannot yet menolak klaim にする. Claims=[] dan prioritas weak skill REMEDIAL didukung.",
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

36 sumber dari 4 chunk eligible; 12 gain positif dan 24 gain 0. V1: 2 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:01c94596-efa6-5438-b3ad-67821af49583:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Check the meaning before the ending. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.

Sumber EN, lesson becoming-and-evaluating; checksum 0af672e3770165d8fd33a478d0df2b522320c5e7f54728f7cd6a67685f80a00f. [Katalog sumber](../SOURCES.md#source-8af0e585c2d4b2891f64).

```json
{
  "body": "<p>First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.</p>",
  "title": "Check the meaning before the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:01c94596-efa6-5438-b3ad-67821af49583:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Check the meaning before the ending. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.

Sumber ID, lesson becoming-and-evaluating; checksum 43d8084c568d9f1585022448b1a9903e2e8bb2b7a0e3c540f11b6f6d568d7b62. [Katalog sumber](../SOURCES.md#source-fe9726a7f2d69926a709).

```json
{
  "body": "<p>Tentukan dahulu apakah kalimatnya menjelaskan keadaan yang berubah, pilihan yang diambil, atau kadar yang berlebihan. Setelah itu, bentuk ungkapannya sesuai jenis kata. 高くなりました menyatakan harga yang menjadi lebih tinggi, sedangkan 高すぎます menyatakan harga yang melampaui batas yang dapat diterima.</p>",
  "title": "Periksa makna sebelum memilih bentuk"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:22705db3-2d73-5c8b-a36c-caae0918df5a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Contoh Jepang memperagakan n5_choice_ni_suru, n5_existence_aru. Isi yang ditinjau: コーヒーとおちゃがあります。わたしはおちゃにします。

Sumber EN, lesson becoming-and-evaluating; checksum 6e7938a25ee72c5adb1bc5d691d8e31dac53fc668c83b9fac6fc017e1fa6fabb. [Katalog sumber](../SOURCES.md#source-409ac085672adaabf5f1).

```json
{
  "japaneseSentence": "<p>コーヒーとおちゃがあります。わたしはおちゃにします。</p>",
  "translation": "<p>There is coffee and tea. I will have tea.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:22705db3-2d73-5c8b-a36c-caae0918df5a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Contoh Jepang memperagakan n5_choice_ni_suru, n5_existence_aru. Isi yang ditinjau: コーヒーとおちゃがあります。わたしはおちゃにします。

Sumber ID, lesson becoming-and-evaluating; checksum 84b8488102ba6ae25fc7147c3b21f69670bb67347d5eb8b365412c2fc307dd95. [Katalog sumber](../SOURCES.md#source-313ffc1b8262d7198451).

```json
{
  "japaneseSentence": "<p>コーヒーとおちゃがあります。わたしはおちゃにします。</p>",
  "translation": "<p>Ada kopi dan teh. Saya pilih teh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66553fd5-6e7b-5a54-b2f5-24c2b3d60e6e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bahwa nomina sebelum にする merupakan pilihan yang diambil, misalnya memilih teh. Teks Name the option you choose: When choosing between alternatives, にする follows the chosen item. おちゃにします means that the speaker chooses tea. In this use, にする expresses a decision. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson becoming-and-evaluating; checksum cc2fa65b40c735d61f351a954c1fb1d6f1e2dc0187188c047ed92a444599aa48. [Katalog sumber](../SOURCES.md#source-b4f068954a27db6c2d63).

```json
{
  "body": "<p>When choosing between alternatives, にする follows the chosen item. おちゃにします means that the speaker chooses tea. In this use, にする expresses a decision.</p>",
  "title": "Name the option you choose"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66553fd5-6e7b-5a54-b2f5-24c2b3d60e6e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Name the option you choose. Uraian membahas n5_choice_ni_suru. Isi yang ditinjau: When choosing between alternatives, にする follows the chosen item. おちゃにします means that the speaker chooses tea. In this use, にする expresses a decision.

Sumber ID, lesson becoming-and-evaluating; checksum fed6c565f31e06eccb86b35256ca5fbfc9c42352c39d379b643fd83ebd3ee3a2. [Katalog sumber](../SOURCES.md#source-7d13249f2c7df833b396).

```json
{
  "body": "<p>Saat memilih di antara beberapa pilihan, にする diletakkan setelah pilihan yang diambil. おちゃにします berarti penutur memilih teh. Dalam penggunaan ini, にする menyatakan keputusan.</p>",
  "title": "Sebutkan pilihan yang diambil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Chosen noun + に + する. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson becoming-and-evaluating; checksum ec7edefb8fe4331098b23267715993528eaf050f6546ef5dd47f8cea1e34ab54. [Katalog sumber](../SOURCES.md#source-77fdee87f43278a1a950).

```json
{
  "skillCode": "n5_choice_ni_suru",
  "ALL": "<p>Chosen noun + に + する.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Aturan bentuk untuk n5_choice_ni_suru: Chosen noun + に + する.

Sumber ID, lesson becoming-and-evaluating; checksum d659e25dee2dbd0135792beaf7c32707fdddeaa57762fdc57841ca4dd96bb2ea. [Katalog sumber](../SOURCES.md#source-9d2f8c39e825b18a1e15).

```json
{
  "skillCode": "n5_choice_ni_suru",
  "ALL": "<p>Kata benda yang dipilih + に + する.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:83d1b037-007c-589a-bb03-e1fa14c0c97a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: A change or a decision?. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.

Sumber EN, lesson becoming-and-evaluating; checksum f948e60b6c165e1ef77913de50f1e3a8bfb708f46cacd81b1c011cb9e178f1e2. [Katalog sumber](../SOURCES.md#source-872d7b620af4e5a77938).

```json
{
  "body": "<p>Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.</p>",
  "title": "A change or a decision?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:83d1b037-007c-589a-bb03-e1fa14c0c97a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: A change or a decision?. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.

Sumber ID, lesson becoming-and-evaluating; checksum d482e53f356a8b44cb3cdae21503a43446297c09f929b78e45703f87f788ca08. [Katalog sumber](../SOURCES.md#source-1d0b89bdf96f7c708720).

```json
{
  "body": "<p>Gunakan なる untuk menyatakan perubahan keadaan. Gunakan にする untuk menyatakan pilihan seseorang. Dengan すぎる, nyatakan tindakan atau sifat yang melampaui kadar yang sesuai.</p>",
  "title": "Perubahan atau keputusan?"
}
```

##### Gain 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use noun plus ni suru to decide on an option. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson becoming-and-evaluating; checksum 3c0391f7cb252f68bb55be0aae078c522e6a48c22ec72bf2eb26ea3001cf4526. [Katalog sumber](../SOURCES.md#source-d857f9ae621b7cf4c6ff).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Choice NI Suru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Choice NI Suru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Choice NI Suru",
    "description": "Use noun plus ni suru to decide on an option.",
    "grammar": {
      "meaning": "Use noun plus ni suru to decide on an option."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_choice_ni_suru: Definisi skill Choice NI Suru: Use noun plus ni suru to decide on an option.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson becoming-and-evaluating; checksum b1d980ab4b20988c601568b2f23cba521e4ff53249bc6d970461780c2c667a4c. [Katalog sumber](../SOURCES.md#source-5b81cc3811fdd5611c02).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Choice NI Suru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Choice NI Suru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Pilihan dengan ni suru",
    "description": "Gunakan kata benda ditambah ni suru untuk menentukan pilihan.",
    "grammar": {
      "meaning": "Gunakan kata benda ditambah ni suru untuk menentukan pilihan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0c4b70a9-4d2d-5050-ac1a-c4f17c5601a6:en](../SOURCES.md#source-ae44687e5d9d4d6ada84) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: More than is suitable. Uraian membahas n5_excess_sugiru. Isi yang ditinjau: すぎる means that an action or quality goes beyond a suitable amount. It does not simply mean 'very'. 食べます becomes 食べすぎる; 高い becomes 高すぎる; しずか becomes しずかすぎる. いい uses よすぎる. The result conjugates as an ichidan verb, a verb that drops its final る before endings: 食べすぎます, 食べすぎました, 食べすぎない. |
| [kotobahub:lesson_content_blocks:0c4b70a9-4d2d-5050-ac1a-c4f17c5601a6:id](../SOURCES.md#source-88dba20dce946346ec9c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: More than is suitable. Uraian membahas n5_excess_sugiru. Isi yang ditinjau: すぎる means that an action or quality goes beyond a suitable amount. It does not simply mean 'very'. 食べます becomes 食べすぎる; 高い becomes 高すぎる; しずか becomes しずかすぎる. いい uses よすぎる. The result conjugates as an ichidan verb, a verb that drops its final る before endings: 食べすぎます, 食べすぎました, 食べすぎない. |
| [kotobahub:lesson_content_blocks:0c841af7-050d-5881-8c1f-912dc49db0e9:en](../SOURCES.md#source-9b4ab47ff85d1f20c7a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_becoming_ni_naru_ku_naru: Noun / na-adjective + に + なる; i-adjective: remove the final い and add く + なる. |
| [kotobahub:lesson_content_blocks:0c841af7-050d-5881-8c1f-912dc49db0e9:id](../SOURCES.md#source-ad08182eeb721768720a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_becoming_ni_naru_ku_naru: Noun / na-adjective + に + なる; i-adjective: remove the final い and add く + なる. |
| [kotobahub:lesson_content_blocks:12807a48-0629-5e57-a2cd-66409386e207:en](../SOURCES.md#source-3cb74f764b3337b2da3a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このかばんは大きすぎます。 |
| [kotobahub:lesson_content_blocks:12807a48-0629-5e57-a2cd-66409386e207:id](../SOURCES.md#source-246474095b4afa8c4d81) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このかばんは大きすぎます。 |
| [kotobahub:lesson_content_blocks:2c85d3e9-facc-5589-bda0-f0668acd78d1:en](../SOURCES.md#source-b460e6ebe8c812ad9f0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: てんきがよくなりました。 |
| [kotobahub:lesson_content_blocks:2c85d3e9-facc-5589-bda0-f0668acd78d1:id](../SOURCES.md#source-a8b531e6af64a006a759) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: てんきがよくなりました。 |
| [kotobahub:lesson_content_blocks:540fa297-de83-57b5-8fb6-a6f8492d550b:en](../SOURCES.md#source-51a57c03d00632f12c3b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: きょうはさむくなりました。 |
| [kotobahub:lesson_content_blocks:540fa297-de83-57b5-8fb6-a6f8492d550b:id](../SOURCES.md#source-2d16e877afe8d93652ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: きょうはさむくなりました。 |
| [kotobahub:lesson_content_blocks:584fc368-6486-5378-93ef-7226dd78ece3:en](../SOURCES.md#source-66307d54bdd8e781154f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: きのうは食べすぎました。 |
| [kotobahub:lesson_content_blocks:584fc368-6486-5378-93ef-7226dd78ece3:id](../SOURCES.md#source-bde829cba6b82b0eead9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: きのうは食べすぎました。 |
| [kotobahub:lesson_content_blocks:89b56517-672d-5eb7-a7ec-cac46b3dce77:en](../SOURCES.md#source-97f63987b913b7a589ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このへやはしずかすぎます。 |
| [kotobahub:lesson_content_blocks:89b56517-672d-5eb7-a7ec-cac46b3dce77:id](../SOURCES.md#source-085e54c891cab55ff3c2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このへやはしずかすぎます。 |
| [kotobahub:lesson_content_blocks:8f6bd52e-1e70-553e-96ee-f4e779452a71:en](../SOURCES.md#source-8fb8a4b8e2edc6aa068f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Build the changed state. Uraian membahas n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: For nouns and na-adjectives, put に before なる: 先生になる, しずかになる. For i-adjectives, use the く form: さむい becomes さむくなる. The exception いい becomes よくなる. Conjugate なる to show time: なります, なりました. This describes a change without specifying who caused it. |
| [kotobahub:lesson_content_blocks:8f6bd52e-1e70-553e-96ee-f4e779452a71:id](../SOURCES.md#source-85c73002e6e978948f27) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Build the changed state. Uraian membahas n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: For nouns and na-adjectives, put に before なる: 先生になる, しずかになる. For i-adjectives, use the く form: さむい becomes さむくなる. The exception いい becomes よくなる. Conjugate なる to show time: なります, なりました. This describes a change without specifying who caused it. |
| [kotobahub:lesson_content_blocks:d5519764-8ade-51a5-a471-eb4abb4079d4:en](../SOURCES.md#source-9799f75eca4126701acf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: へやがしずかになりました。 |
| [kotobahub:lesson_content_blocks:d5519764-8ade-51a5-a471-eb4abb4079d4:id](../SOURCES.md#source-f2a138c634384d319d94) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: へやがしずかになりました。 |
| [kotobahub:lesson_content_blocks:ee5b8e27-f175-5bdf-96d4-f347fbd37f81:en](../SOURCES.md#source-771b3c7d086464c163df) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_excess_sugiru: Verb stem before ます + すぎる; i-adjective without final い + すぎる; na-adjective without な / だ + すぎる. |
| [kotobahub:lesson_content_blocks:ee5b8e27-f175-5bdf-96d4-f347fbd37f81:id](../SOURCES.md#source-37313a3a0843fff1dc51) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_excess_sugiru: Verb stem before ます + すぎる; i-adjective without final い + すぎる; na-adjective without な / だ + すぎる. |
| [kotobahub:skills:015d1dea-77e4-5909-87a7-6d2d03a7f0cf:en](../SOURCES.md#source-43094c6d9b2260195999) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Excess Sugiru: Add sugiru to a verb or adjective stem to say that an action or degree is excessive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:015d1dea-77e4-5909-87a7-6d2d03a7f0cf:id](../SOURCES.md#source-b3be62815f3b43f48505) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Excess Sugiru: Add sugiru to a verb or adjective stem to say that an action or degree is excessive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ed1f1cc7-a462-5705-93b0-ba5a2d6beb7c:en](../SOURCES.md#source-178ad55f4c82879e566d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Becoming NI Naru KU Naru: Use ni naru after nouns or na-adjectives and ku naru with i-adjectives to describe a change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ed1f1cc7-a462-5705-93b0-ba5a2d6beb7c:id](../SOURCES.md#source-dc5d606bdd72eea44fd1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Becoming NI Naru KU Naru: Use ni naru after nouns or na-adjectives and ku naru with i-adjectives to describe a change.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_choice_ni_suru",
        "title": "Choice NI Suru",
        "lessonSlug": "becoming-and-evaluating",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_choice_ni_suru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_choice_ni_suru",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000171"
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
    "Cannot yet menolak klaim にする. Claims=[] dan prioritas weak skill REMEDIAL didukung.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "becoming-and-evaluating"
    ],
    "target_skill_codes": [
      "n5_choice_ni_suru"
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

36 sumber dari 4 chunk eligible; 12 gain positif dan 24 gain 0. V1: 2 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:01c94596-efa6-5438-b3ad-67821af49583:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Check the meaning before the ending. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.

Sumber EN, lesson becoming-and-evaluating; checksum 0af672e3770165d8fd33a478d0df2b522320c5e7f54728f7cd6a67685f80a00f. [Katalog sumber](../SOURCES.md#source-8af0e585c2d4b2891f64).

```json
{
  "body": "<p>First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.</p>",
  "title": "Check the meaning before the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:01c94596-efa6-5438-b3ad-67821af49583:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Check the meaning before the ending. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.

Sumber ID, lesson becoming-and-evaluating; checksum 43d8084c568d9f1585022448b1a9903e2e8bb2b7a0e3c540f11b6f6d568d7b62. [Katalog sumber](../SOURCES.md#source-fe9726a7f2d69926a709).

```json
{
  "body": "<p>Tentukan dahulu apakah kalimatnya menjelaskan keadaan yang berubah, pilihan yang diambil, atau kadar yang berlebihan. Setelah itu, bentuk ungkapannya sesuai jenis kata. 高くなりました menyatakan harga yang menjadi lebih tinggi, sedangkan 高すぎます menyatakan harga yang melampaui batas yang dapat diterima.</p>",
  "title": "Periksa makna sebelum memilih bentuk"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:22705db3-2d73-5c8b-a36c-caae0918df5a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Contoh Jepang memperagakan n5_choice_ni_suru, n5_existence_aru. Isi yang ditinjau: コーヒーとおちゃがあります。わたしはおちゃにします。

Sumber EN, lesson becoming-and-evaluating; checksum 6e7938a25ee72c5adb1bc5d691d8e31dac53fc668c83b9fac6fc017e1fa6fabb. [Katalog sumber](../SOURCES.md#source-409ac085672adaabf5f1).

```json
{
  "japaneseSentence": "<p>コーヒーとおちゃがあります。わたしはおちゃにします。</p>",
  "translation": "<p>There is coffee and tea. I will have tea.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:22705db3-2d73-5c8b-a36c-caae0918df5a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Contoh Jepang memperagakan n5_choice_ni_suru, n5_existence_aru. Isi yang ditinjau: コーヒーとおちゃがあります。わたしはおちゃにします。

Sumber ID, lesson becoming-and-evaluating; checksum 84b8488102ba6ae25fc7147c3b21f69670bb67347d5eb8b365412c2fc307dd95. [Katalog sumber](../SOURCES.md#source-313ffc1b8262d7198451).

```json
{
  "japaneseSentence": "<p>コーヒーとおちゃがあります。わたしはおちゃにします。</p>",
  "translation": "<p>Ada kopi dan teh. Saya pilih teh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66553fd5-6e7b-5a54-b2f5-24c2b3d60e6e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bahwa nomina sebelum にする merupakan pilihan yang diambil, misalnya memilih teh. Teks Name the option you choose: When choosing between alternatives, にする follows the chosen item. おちゃにします means that the speaker chooses tea. In this use, にする expresses a decision. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson becoming-and-evaluating; checksum cc2fa65b40c735d61f351a954c1fb1d6f1e2dc0187188c047ed92a444599aa48. [Katalog sumber](../SOURCES.md#source-b4f068954a27db6c2d63).

```json
{
  "body": "<p>When choosing between alternatives, にする follows the chosen item. おちゃにします means that the speaker chooses tea. In this use, にする expresses a decision.</p>",
  "title": "Name the option you choose"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66553fd5-6e7b-5a54-b2f5-24c2b3d60e6e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Name the option you choose. Uraian membahas n5_choice_ni_suru. Isi yang ditinjau: When choosing between alternatives, にする follows the chosen item. おちゃにします means that the speaker chooses tea. In this use, にする expresses a decision.

Sumber ID, lesson becoming-and-evaluating; checksum fed6c565f31e06eccb86b35256ca5fbfc9c42352c39d379b643fd83ebd3ee3a2. [Katalog sumber](../SOURCES.md#source-7d13249f2c7df833b396).

```json
{
  "body": "<p>Saat memilih di antara beberapa pilihan, にする diletakkan setelah pilihan yang diambil. おちゃにします berarti penutur memilih teh. Dalam penggunaan ini, にする menyatakan keputusan.</p>",
  "title": "Sebutkan pilihan yang diambil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Chosen noun + に + する. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson becoming-and-evaluating; checksum ec7edefb8fe4331098b23267715993528eaf050f6546ef5dd47f8cea1e34ab54. [Katalog sumber](../SOURCES.md#source-77fdee87f43278a1a950).

```json
{
  "skillCode": "n5_choice_ni_suru",
  "ALL": "<p>Chosen noun + に + する.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Aturan bentuk untuk n5_choice_ni_suru: Chosen noun + に + する.

Sumber ID, lesson becoming-and-evaluating; checksum d659e25dee2dbd0135792beaf7c32707fdddeaa57762fdc57841ca4dd96bb2ea. [Katalog sumber](../SOURCES.md#source-9d2f8c39e825b18a1e15).

```json
{
  "skillCode": "n5_choice_ni_suru",
  "ALL": "<p>Kata benda yang dipilih + に + する.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:83d1b037-007c-589a-bb03-e1fa14c0c97a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: A change or a decision?. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.

Sumber EN, lesson becoming-and-evaluating; checksum f948e60b6c165e1ef77913de50f1e3a8bfb708f46cacd81b1c011cb9e178f1e2. [Katalog sumber](../SOURCES.md#source-872d7b620af4e5a77938).

```json
{
  "body": "<p>Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.</p>",
  "title": "A change or a decision?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:83d1b037-007c-589a-bb03-e1fa14c0c97a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: A change or a decision?. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.

Sumber ID, lesson becoming-and-evaluating; checksum d482e53f356a8b44cb3cdae21503a43446297c09f929b78e45703f87f788ca08. [Katalog sumber](../SOURCES.md#source-1d0b89bdf96f7c708720).

```json
{
  "body": "<p>Gunakan なる untuk menyatakan perubahan keadaan. Gunakan にする untuk menyatakan pilihan seseorang. Dengan すぎる, nyatakan tindakan atau sifat yang melampaui kadar yang sesuai.</p>",
  "title": "Perubahan atau keputusan?"
}
```

##### Gain 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use noun plus ni suru to decide on an option. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson becoming-and-evaluating; checksum 3c0391f7cb252f68bb55be0aae078c522e6a48c22ec72bf2eb26ea3001cf4526. [Katalog sumber](../SOURCES.md#source-d857f9ae621b7cf4c6ff).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Choice NI Suru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Choice NI Suru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Choice NI Suru",
    "description": "Use noun plus ni suru to decide on an option.",
    "grammar": {
      "meaning": "Use noun plus ni suru to decide on an option."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_choice_ni_suru: Definisi skill Choice NI Suru: Use noun plus ni suru to decide on an option.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson becoming-and-evaluating; checksum b1d980ab4b20988c601568b2f23cba521e4ff53249bc6d970461780c2c667a4c. [Katalog sumber](../SOURCES.md#source-5b81cc3811fdd5611c02).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Choice NI Suru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Choice NI Suru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Pilihan dengan ni suru",
    "description": "Gunakan kata benda ditambah ni suru untuk menentukan pilihan.",
    "grammar": {
      "meaning": "Gunakan kata benda ditambah ni suru untuk menentukan pilihan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0c4b70a9-4d2d-5050-ac1a-c4f17c5601a6:en](../SOURCES.md#source-ae44687e5d9d4d6ada84) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: More than is suitable. Uraian membahas n5_excess_sugiru. Isi yang ditinjau: すぎる means that an action or quality goes beyond a suitable amount. It does not simply mean 'very'. 食べます becomes 食べすぎる; 高い becomes 高すぎる; しずか becomes しずかすぎる. いい uses よすぎる. The result conjugates as an ichidan verb, a verb that drops its final る before endings: 食べすぎます, 食べすぎました, 食べすぎない. |
| [kotobahub:lesson_content_blocks:0c4b70a9-4d2d-5050-ac1a-c4f17c5601a6:id](../SOURCES.md#source-88dba20dce946346ec9c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: More than is suitable. Uraian membahas n5_excess_sugiru. Isi yang ditinjau: すぎる means that an action or quality goes beyond a suitable amount. It does not simply mean 'very'. 食べます becomes 食べすぎる; 高い becomes 高すぎる; しずか becomes しずかすぎる. いい uses よすぎる. The result conjugates as an ichidan verb, a verb that drops its final る before endings: 食べすぎます, 食べすぎました, 食べすぎない. |
| [kotobahub:lesson_content_blocks:0c841af7-050d-5881-8c1f-912dc49db0e9:en](../SOURCES.md#source-9b4ab47ff85d1f20c7a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_becoming_ni_naru_ku_naru: Noun / na-adjective + に + なる; i-adjective: remove the final い and add く + なる. |
| [kotobahub:lesson_content_blocks:0c841af7-050d-5881-8c1f-912dc49db0e9:id](../SOURCES.md#source-ad08182eeb721768720a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_becoming_ni_naru_ku_naru: Noun / na-adjective + に + なる; i-adjective: remove the final い and add く + なる. |
| [kotobahub:lesson_content_blocks:12807a48-0629-5e57-a2cd-66409386e207:en](../SOURCES.md#source-3cb74f764b3337b2da3a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このかばんは大きすぎます。 |
| [kotobahub:lesson_content_blocks:12807a48-0629-5e57-a2cd-66409386e207:id](../SOURCES.md#source-246474095b4afa8c4d81) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このかばんは大きすぎます。 |
| [kotobahub:lesson_content_blocks:2c85d3e9-facc-5589-bda0-f0668acd78d1:en](../SOURCES.md#source-b460e6ebe8c812ad9f0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: てんきがよくなりました。 |
| [kotobahub:lesson_content_blocks:2c85d3e9-facc-5589-bda0-f0668acd78d1:id](../SOURCES.md#source-a8b531e6af64a006a759) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: てんきがよくなりました。 |
| [kotobahub:lesson_content_blocks:540fa297-de83-57b5-8fb6-a6f8492d550b:en](../SOURCES.md#source-51a57c03d00632f12c3b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: きょうはさむくなりました。 |
| [kotobahub:lesson_content_blocks:540fa297-de83-57b5-8fb6-a6f8492d550b:id](../SOURCES.md#source-2d16e877afe8d93652ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: きょうはさむくなりました。 |
| [kotobahub:lesson_content_blocks:584fc368-6486-5378-93ef-7226dd78ece3:en](../SOURCES.md#source-66307d54bdd8e781154f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: きのうは食べすぎました。 |
| [kotobahub:lesson_content_blocks:584fc368-6486-5378-93ef-7226dd78ece3:id](../SOURCES.md#source-bde829cba6b82b0eead9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: きのうは食べすぎました。 |
| [kotobahub:lesson_content_blocks:89b56517-672d-5eb7-a7ec-cac46b3dce77:en](../SOURCES.md#source-97f63987b913b7a589ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このへやはしずかすぎます。 |
| [kotobahub:lesson_content_blocks:89b56517-672d-5eb7-a7ec-cac46b3dce77:id](../SOURCES.md#source-085e54c891cab55ff3c2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このへやはしずかすぎます。 |
| [kotobahub:lesson_content_blocks:8f6bd52e-1e70-553e-96ee-f4e779452a71:en](../SOURCES.md#source-8fb8a4b8e2edc6aa068f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Build the changed state. Uraian membahas n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: For nouns and na-adjectives, put に before なる: 先生になる, しずかになる. For i-adjectives, use the く form: さむい becomes さむくなる. The exception いい becomes よくなる. Conjugate なる to show time: なります, なりました. This describes a change without specifying who caused it. |
| [kotobahub:lesson_content_blocks:8f6bd52e-1e70-553e-96ee-f4e779452a71:id](../SOURCES.md#source-85c73002e6e978948f27) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Build the changed state. Uraian membahas n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: For nouns and na-adjectives, put に before なる: 先生になる, しずかになる. For i-adjectives, use the く form: さむい becomes さむくなる. The exception いい becomes よくなる. Conjugate なる to show time: なります, なりました. This describes a change without specifying who caused it. |
| [kotobahub:lesson_content_blocks:d5519764-8ade-51a5-a471-eb4abb4079d4:en](../SOURCES.md#source-9799f75eca4126701acf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: へやがしずかになりました。 |
| [kotobahub:lesson_content_blocks:d5519764-8ade-51a5-a471-eb4abb4079d4:id](../SOURCES.md#source-f2a138c634384d319d94) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: へやがしずかになりました。 |
| [kotobahub:lesson_content_blocks:ee5b8e27-f175-5bdf-96d4-f347fbd37f81:en](../SOURCES.md#source-771b3c7d086464c163df) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_excess_sugiru: Verb stem before ます + すぎる; i-adjective without final い + すぎる; na-adjective without な / だ + すぎる. |
| [kotobahub:lesson_content_blocks:ee5b8e27-f175-5bdf-96d4-f347fbd37f81:id](../SOURCES.md#source-37313a3a0843fff1dc51) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_excess_sugiru: Verb stem before ます + すぎる; i-adjective without final い + すぎる; na-adjective without な / だ + すぎる. |
| [kotobahub:skills:015d1dea-77e4-5909-87a7-6d2d03a7f0cf:en](../SOURCES.md#source-43094c6d9b2260195999) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Excess Sugiru: Add sugiru to a verb or adjective stem to say that an action or degree is excessive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:015d1dea-77e4-5909-87a7-6d2d03a7f0cf:id](../SOURCES.md#source-b3be62815f3b43f48505) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Excess Sugiru: Add sugiru to a verb or adjective stem to say that an action or degree is excessive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ed1f1cc7-a462-5705-93b0-ba5a2d6beb7c:en](../SOURCES.md#source-178ad55f4c82879e566d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Becoming NI Naru KU Naru: Use ni naru after nouns or na-adjectives and ku naru with i-adjectives to describe a change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ed1f1cc7-a462-5705-93b0-ba5a2d6beb7c:id](../SOURCES.md#source-dc5d606bdd72eea44fd1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Becoming NI Naru KU Naru: Use ni naru after nouns or na-adjectives and ku naru with i-adjectives to describe a change.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-017/018 (v1–v4) juga mengekstrak satu klaim, tetapi tentang are atau kepemilikan no; note ini menyatakan kemampuan/kelemahan pada pola berbeda, bukan contoh yang hanya diganti benda atau nama. Family lesson-family:becoming-and-evaluating tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-085 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
