# main-111 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/id.

Family: lesson-family:existence-of-things-and-people. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan aru untuk benda tetap positif; kelemahan iru untuk orang/hewan terpisah. Benda yang berbeda tidak menghasilkan klaim kosakata tambahan.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [
      "n5_existence_aru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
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
    "requestId": "91000000-0000-4000-8000-000000000222"
  },
  "note": "Saya sedang menjelaskan rumah bersama kepada pengunjung. Saya bisa memakai aru untuk meja, payung, dan buku. Beralih ke orang dan kucing masih sulit: saya mempertahankan aru dari kalimat sebelumnya. Benda yang berbeda bukan kemampuan tata bahasa terpisah. Utamakan iru untuk makhluk hidup dan pergantian subjek. Perabot cukup menjadi pembanding, bukan pengulangan penuh bagian yang sudah bisa. Saya ingin ketepatan dasar sebelum memperluas deskripsi ke seluruh kamar. Jumlah benda tidak menjadi klaim penguasaan skill kosakata tambahan."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan aru untuk benda tetap positif; kelemahan iru untuk orang/hewan terpisah. Benda yang berbeda tidak menghasilkan klaim kosakata tambahan.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_existence_aru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

40 sumber dari 4 chunk eligible; 20 gain positif dan 20 gain 0. V1: 4 judgment; v2: 40. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_iru: Aturan bentuk untuk n5_existence_iru: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。

Sumber EN, lesson existence-of-things-and-people; checksum 3d322ca86ba29bda19a031f81372feaefad6df821bd4378ddb28abf69415dbbe. [Katalog sumber](../SOURCES.md#source-7692d310fa3838bdf029).

```json
{
  "skillCode": "n5_existence_iru",
  "ALL": null,
  "POLITE": "<p>ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。</p>",
  "STANDARD": "<p>ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 | ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson existence-of-things-and-people; checksum 3d322ca86ba29bda19a031f81372feaefad6df821bd4378ddb28abf69415dbbe. [Katalog sumber](../SOURCES.md#source-09cdcbadf159bce2a938).

```json
{
  "skillCode": "n5_existence_iru",
  "ALL": null,
  "POLITE": "<p>ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。</p>",
  "STANDARD": "<p>ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1bbfa434-3e30-5eaa-a069-72fc9367f644:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_iru: Contoh Jepang memperagakan n5_existence_iru. Isi yang ditinjau: 教室に先生がいます。

Sumber EN, lesson existence-of-things-and-people; checksum 396671d5ff6e98a56d1c91582c20ecfd4eed71223d32f9b52ed4daccff529939. [Katalog sumber](../SOURCES.md#source-1dc76610da858127c8b8).

```json
{
  "japaneseSentence": "<p>教室に先生がいます。</p>",
  "translation": "<p>There is a teacher in the classroom.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1bbfa434-3e30-5eaa-a069-72fc9367f644:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_iru: Contoh Jepang memperagakan n5_existence_iru. Isi yang ditinjau: 教室に先生がいます。

Sumber ID, lesson existence-of-things-and-people; checksum 01cbdd1e66e06395d911e5f4eb8ab71c904e3688eebbcabb5c1735601e4bdb9a. [Katalog sumber](../SOURCES.md#source-b226ae2ea585b09bdcaa).

```json
{
  "japaneseSentence": "<p>教室に先生がいます。</p>",
  "translation": "<p>Ada guru di ruang kelas.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38f0e717-f045-5022-a3d7-c19e7cd6b2ce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: この教室にテレビはありません。

Sumber EN, lesson existence-of-things-and-people; checksum 230d60a9b5fb6e5c15b0b1f6688bf148d7661a767d57956092f0f56dad3426a4. [Katalog sumber](../SOURCES.md#source-2aefcc3c542fca744ff2).

```json
{
  "japaneseSentence": "<p>この教室にテレビはありません。</p>",
  "translation": "<p>There is no television in this classroom.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38f0e717-f045-5022-a3d7-c19e7cd6b2ce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: この教室にテレビはありません。

Sumber ID, lesson existence-of-things-and-people; checksum 51c8f2b9b70f1cd7749e4188f677c879bd36a21d8b63206734e79546dfc26a20. [Katalog sumber](../SOURCES.md#source-af1339f5b60e3d3312a3).

```json
{
  "japaneseSentence": "<p>この教室にテレビはありません。</p>",
  "translation": "<p>Tidak ada televisi di ruang kelas ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b0f651c-8db2-5d2d-b415-14262669094b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Say what is absent. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular ない ; the negative of いる is いない. Do not use あらない.

Sumber EN, lesson existence-of-things-and-people; checksum 4231f00b0cfc05b0dbb191babc56c7b1af151d98ed1bc8ba44e288efb3f6db0f. [Katalog sumber](../SOURCES.md#source-3b3656c87de7bbd0657d).

```json
{
  "body": "<p>The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular <strong>ない</strong>; the negative of いる is いない. Do not use あらない.</p>",
  "title": "Say what is absent"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b0f651c-8db2-5d2d-b415-14262669094b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Say what is absent. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular ない ; the negative of いる is いない. Do not use あらない.

Sumber ID, lesson existence-of-things-and-people; checksum 5cb8f004bac34492158abe7cba55c5c9edf9c379d652f8ba03b5610fa653aa58. [Katalog sumber](../SOURCES.md#source-ab58422f16b1e8820742).

```json
{
  "body": "<p>Bentuk negatif sopannya adalah ありません dan いません. Dalam ragam biasa, bentuk negatif ある tidak beraturan, yaitu <strong>ない</strong>; bentuk negatif いる adalah いない. Jangan memakai あらない.</p>",
  "title": "Menyatakan apa yang tidak ada"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber EN, lesson existence-of-things-and-people; checksum d2cecd5666e02d7e3371b0c6bc68dd7e1d9a963c73dca8967a513acc3c42a17d. [Katalog sumber](../SOURCES.md#source-6dbb10adf8586f3718d4).

```json
{
  "body": "<p>に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.</p>",
  "title": "Locate a person or thing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber ID, lesson existence-of-things-and-people; checksum a378f7410f059afd4113a9461bd7c10298ba5db894736118b32c4c77ea93e240. [Katalog sumber](../SOURCES.md#source-19413935dbcd7ee8e985).

```json
{
  "body": "<p>に menandai lokasi dan が menandai siapa atau apa yang ada di sana: 家にねこがいます. Untuk menyebut lokasi benda yang sudah diketahui, benda itu dapat menjadi topik: 駅は学校のまえにあります. Tumbuhan memakai ある meskipun hidup.</p>",
  "title": "Menunjukkan lokasi orang atau benda"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:571033d3-0cd8-55a7-a0e2-794bd27ee5a1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: 学校に図書館があります。

Sumber EN, lesson existence-of-things-and-people; checksum 21a60320596e398a8027b7e9253a07edf06c5cb05934adb13c764659bcd7fb38. [Katalog sumber](../SOURCES.md#source-c5a9ff445040adbb2186).

```json
{
  "japaneseSentence": "<p>学校に図書館があります。</p>",
  "translation": "<p>There is a library at the school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:571033d3-0cd8-55a7-a0e2-794bd27ee5a1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: 学校に図書館があります。

Sumber ID, lesson existence-of-things-and-people; checksum 6d793ec330ec5b3f28c93c2b5234a9bea1b7214b665336ed9dcabbe6e1b9bf91. [Katalog sumber](../SOURCES.md#source-a9c8f9b905215d31e9a9).

```json
{
  "japaneseSentence": "<p>学校に図書館があります。</p>",
  "translation": "<p>Ada perpustakaan di sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Aturan bentuk untuk n5_existence_aru: ものがあります。／ばしょにものがあります。 ものがある。／ばしょにものがある。

Sumber EN, lesson existence-of-things-and-people; checksum 7204b45c9e22ff51fea698949fbf7491fce9cd30e3a73c9263cf3960ea52508f. [Katalog sumber](../SOURCES.md#source-0ab665b6d3489b69ef21).

```json
{
  "skillCode": "n5_existence_aru",
  "ALL": null,
  "POLITE": "<p>ものがあります。／ばしょにものがあります。</p>",
  "STANDARD": "<p>ものがある。／ばしょにものがある。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ものがあります。／ばしょにものがあります。 | ものがある。／ばしょにものがある。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson existence-of-things-and-people; checksum 7204b45c9e22ff51fea698949fbf7491fce9cd30e3a73c9263cf3960ea52508f. [Katalog sumber](../SOURCES.md#source-9c4a04d730ffc0578475).

```json
{
  "skillCode": "n5_existence_aru",
  "ALL": null,
  "POLITE": "<p>ものがあります。／ばしょにものがあります。</p>",
  "STANDARD": "<p>ものがある。／ばしょにものがある。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Say what is there. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: Use ある for things and plants, and いる for people and animals. Both describe existence. They do not identify something in the way です does.

Sumber EN, lesson existence-of-things-and-people; checksum bb52609f3e0022012ac706f6772c7b81b076c55720530373bc6bfc952e483c7d. [Katalog sumber](../SOURCES.md#source-898f2f506d3c5263db4d).

```json
{
  "body": "<p>Use <strong>ある</strong> for things and plants, and <strong>いる</strong> for people and animals. Both describe existence. They do not identify something in the way です does.</p>",
  "title": "Say what is there"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan ある untuk benda/tumbuhan dari いる untuk orang/hewan, tepat untuk diagnosis kesalahan verba keberadaan. Teks Menyatakan apa yang ada: Gunakan ある untuk benda dan tumbuhan, serta いる untuk orang dan hewan. Keduanya menyatakan keberadaan, bukan mengidentifikasi sesuatu seperti です. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson existence-of-things-and-people; checksum 23e742af1f8bc66a8ba2425739c19ead4c5df83e83529cd47c2e186447775963. [Katalog sumber](../SOURCES.md#source-b85cdfa96fadb19382e9).

```json
{
  "body": "<p>Gunakan <strong>ある</strong> untuk benda dan tumbuhan, serta <strong>いる</strong> untuk orang dan hewan. Keduanya menyatakan keberadaan, bukan mengidentifikasi sesuatu seperti です.</p>",
  "title": "Menyatakan apa yang ada"
}
```

##### Gain 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_existence_iru: Definisi skill Existence Iru: Use いる for the existence of people and animals.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson existence-of-things-and-people; checksum 1cd875eb19c9b1c4e0de7ed0dfcfe735000c45da5f998f4ceb2f1430417f9eb2. [Katalog sumber](../SOURCES.md#source-67a97123f21ebacc004f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Iru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Iru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Iru",
    "description": "Use いる for the existence of people and animals.",
    "grammar": {
      "meaning": "Use いる for the existence of people and animals."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan いる untuk keberadaan orang dan hewan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson existence-of-things-and-people; checksum 7fa186b57338e28e6dab3d661423612f63ea6c20503a4c16a1b1984d4a75f727. [Katalog sumber](../SOURCES.md#source-dfdeef516e12bf6ea838).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Iru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Iru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Iru",
    "description": "Gunakan いる untuk keberadaan orang dan hewan.",
    "grammar": {
      "meaning": "Gunakan いる untuk keberadaan orang dan hewan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_existence_aru: Definisi skill Existence Aru: Use ある for the existence of things, including plants and objects.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson existence-of-things-and-people; checksum 381fd3aed83edc6c8d6f256d4b6c1a28d2b9f0b63830ba34eab2747b4cb6376f. [Katalog sumber](../SOURCES.md#source-37f78113d3eb448642a5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Aru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Aru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Aru",
    "description": "Use ある for the existence of things, including plants and objects.",
    "grammar": {
      "meaning": "Use ある for the existence of things, including plants and objects."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson existence-of-things-and-people; checksum 99ca49e4bdd08729b987ebcee9d08bb4d0286502f83afa9aeb21a35d6f28ee40. [Katalog sumber](../SOURCES.md#source-20e95b4e661dd41326d6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Aru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Aru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Aru",
    "description": "Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang.",
    "grammar": {
      "meaning": "Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:en](../SOURCES.md#source-76e77695b9712d68a00b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:id](../SOURCES.md#source-f97114f34838f2f30560) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:en](../SOURCES.md#source-beb6bfb03ed47027aa30) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:id](../SOURCES.md#source-9863f985315f362cd8aa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:en](../SOURCES.md#source-a304dfc603262a898577) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:id](../SOURCES.md#source-8f75ac60a2373eb81901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:en](../SOURCES.md#source-3be497cf4ffde2cafce9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:id](../SOURCES.md#source-2a882e2e11563607e4c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:en](../SOURCES.md#source-580b0703784624c1fa0f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:id](../SOURCES.md#source-e967434f68ae2479f087) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:en](../SOURCES.md#source-fc8795901eaf3a48d9ac) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:id](../SOURCES.md#source-8e1b2d208db9d8a48734) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:en](../SOURCES.md#source-eeb4548731755f451ae9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:id](../SOURCES.md#source-1f921faf92c76d88a77b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:en](../SOURCES.md#source-a32ffded5ea6cda16212) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:id](../SOURCES.md#source-122f1fd5d9bb10813990) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:en](../SOURCES.md#source-04b622bbe6408434b888) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:id](../SOURCES.md#source-f6e5524554aee2036c40) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:en](../SOURCES.md#source-dd6fb9eb3d325028a14c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:id](../SOURCES.md#source-35c424ac39caf016bcf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [
      "n5_existence_aru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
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
    "requestId": "91000000-0000-4000-8000-000000000223"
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
    "Kemampuan aru untuk benda tetap positif; kelemahan iru untuk orang/hewan terpisah. Benda yang berbeda tidak menghasilkan klaim kosakata tambahan.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "existence-of-things-and-people"
    ],
    "target_skill_codes": [
      "n5_existence_iru"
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

40 sumber dari 4 chunk eligible; 20 gain positif dan 20 gain 0. V1: 4 judgment; v2: 40. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_iru: Aturan bentuk untuk n5_existence_iru: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。

Sumber EN, lesson existence-of-things-and-people; checksum 3d322ca86ba29bda19a031f81372feaefad6df821bd4378ddb28abf69415dbbe. [Katalog sumber](../SOURCES.md#source-7692d310fa3838bdf029).

```json
{
  "skillCode": "n5_existence_iru",
  "ALL": null,
  "POLITE": "<p>ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。</p>",
  "STANDARD": "<p>ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 | ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson existence-of-things-and-people; checksum 3d322ca86ba29bda19a031f81372feaefad6df821bd4378ddb28abf69415dbbe. [Katalog sumber](../SOURCES.md#source-09cdcbadf159bce2a938).

```json
{
  "skillCode": "n5_existence_iru",
  "ALL": null,
  "POLITE": "<p>ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。</p>",
  "STANDARD": "<p>ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1bbfa434-3e30-5eaa-a069-72fc9367f644:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_iru: Contoh Jepang memperagakan n5_existence_iru. Isi yang ditinjau: 教室に先生がいます。

Sumber EN, lesson existence-of-things-and-people; checksum 396671d5ff6e98a56d1c91582c20ecfd4eed71223d32f9b52ed4daccff529939. [Katalog sumber](../SOURCES.md#source-1dc76610da858127c8b8).

```json
{
  "japaneseSentence": "<p>教室に先生がいます。</p>",
  "translation": "<p>There is a teacher in the classroom.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1bbfa434-3e30-5eaa-a069-72fc9367f644:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_iru: Contoh Jepang memperagakan n5_existence_iru. Isi yang ditinjau: 教室に先生がいます。

Sumber ID, lesson existence-of-things-and-people; checksum 01cbdd1e66e06395d911e5f4eb8ab71c904e3688eebbcabb5c1735601e4bdb9a. [Katalog sumber](../SOURCES.md#source-b226ae2ea585b09bdcaa).

```json
{
  "japaneseSentence": "<p>教室に先生がいます。</p>",
  "translation": "<p>Ada guru di ruang kelas.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38f0e717-f045-5022-a3d7-c19e7cd6b2ce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: この教室にテレビはありません。

Sumber EN, lesson existence-of-things-and-people; checksum 230d60a9b5fb6e5c15b0b1f6688bf148d7661a767d57956092f0f56dad3426a4. [Katalog sumber](../SOURCES.md#source-2aefcc3c542fca744ff2).

```json
{
  "japaneseSentence": "<p>この教室にテレビはありません。</p>",
  "translation": "<p>There is no television in this classroom.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38f0e717-f045-5022-a3d7-c19e7cd6b2ce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: この教室にテレビはありません。

Sumber ID, lesson existence-of-things-and-people; checksum 51c8f2b9b70f1cd7749e4188f677c879bd36a21d8b63206734e79546dfc26a20. [Katalog sumber](../SOURCES.md#source-af1339f5b60e3d3312a3).

```json
{
  "japaneseSentence": "<p>この教室にテレビはありません。</p>",
  "translation": "<p>Tidak ada televisi di ruang kelas ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b0f651c-8db2-5d2d-b415-14262669094b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Say what is absent. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular ない ; the negative of いる is いない. Do not use あらない.

Sumber EN, lesson existence-of-things-and-people; checksum 4231f00b0cfc05b0dbb191babc56c7b1af151d98ed1bc8ba44e288efb3f6db0f. [Katalog sumber](../SOURCES.md#source-3b3656c87de7bbd0657d).

```json
{
  "body": "<p>The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular <strong>ない</strong>; the negative of いる is いない. Do not use あらない.</p>",
  "title": "Say what is absent"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b0f651c-8db2-5d2d-b415-14262669094b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Say what is absent. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular ない ; the negative of いる is いない. Do not use あらない.

Sumber ID, lesson existence-of-things-and-people; checksum 5cb8f004bac34492158abe7cba55c5c9edf9c379d652f8ba03b5610fa653aa58. [Katalog sumber](../SOURCES.md#source-ab58422f16b1e8820742).

```json
{
  "body": "<p>Bentuk negatif sopannya adalah ありません dan いません. Dalam ragam biasa, bentuk negatif ある tidak beraturan, yaitu <strong>ない</strong>; bentuk negatif いる adalah いない. Jangan memakai あらない.</p>",
  "title": "Menyatakan apa yang tidak ada"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber EN, lesson existence-of-things-and-people; checksum d2cecd5666e02d7e3371b0c6bc68dd7e1d9a963c73dca8967a513acc3c42a17d. [Katalog sumber](../SOURCES.md#source-6dbb10adf8586f3718d4).

```json
{
  "body": "<p>に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.</p>",
  "title": "Locate a person or thing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber ID, lesson existence-of-things-and-people; checksum a378f7410f059afd4113a9461bd7c10298ba5db894736118b32c4c77ea93e240. [Katalog sumber](../SOURCES.md#source-19413935dbcd7ee8e985).

```json
{
  "body": "<p>に menandai lokasi dan が menandai siapa atau apa yang ada di sana: 家にねこがいます. Untuk menyebut lokasi benda yang sudah diketahui, benda itu dapat menjadi topik: 駅は学校のまえにあります. Tumbuhan memakai ある meskipun hidup.</p>",
  "title": "Menunjukkan lokasi orang atau benda"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:571033d3-0cd8-55a7-a0e2-794bd27ee5a1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: 学校に図書館があります。

Sumber EN, lesson existence-of-things-and-people; checksum 21a60320596e398a8027b7e9253a07edf06c5cb05934adb13c764659bcd7fb38. [Katalog sumber](../SOURCES.md#source-c5a9ff445040adbb2186).

```json
{
  "japaneseSentence": "<p>学校に図書館があります。</p>",
  "translation": "<p>There is a library at the school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:571033d3-0cd8-55a7-a0e2-794bd27ee5a1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: 学校に図書館があります。

Sumber ID, lesson existence-of-things-and-people; checksum 6d793ec330ec5b3f28c93c2b5234a9bea1b7214b665336ed9dcabbe6e1b9bf91. [Katalog sumber](../SOURCES.md#source-a9c8f9b905215d31e9a9).

```json
{
  "japaneseSentence": "<p>学校に図書館があります。</p>",
  "translation": "<p>Ada perpustakaan di sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Aturan bentuk untuk n5_existence_aru: ものがあります。／ばしょにものがあります。 ものがある。／ばしょにものがある。

Sumber EN, lesson existence-of-things-and-people; checksum 7204b45c9e22ff51fea698949fbf7491fce9cd30e3a73c9263cf3960ea52508f. [Katalog sumber](../SOURCES.md#source-0ab665b6d3489b69ef21).

```json
{
  "skillCode": "n5_existence_aru",
  "ALL": null,
  "POLITE": "<p>ものがあります。／ばしょにものがあります。</p>",
  "STANDARD": "<p>ものがある。／ばしょにものがある。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ものがあります。／ばしょにものがあります。 | ものがある。／ばしょにものがある。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson existence-of-things-and-people; checksum 7204b45c9e22ff51fea698949fbf7491fce9cd30e3a73c9263cf3960ea52508f. [Katalog sumber](../SOURCES.md#source-9c4a04d730ffc0578475).

```json
{
  "skillCode": "n5_existence_aru",
  "ALL": null,
  "POLITE": "<p>ものがあります。／ばしょにものがあります。</p>",
  "STANDARD": "<p>ものがある。／ばしょにものがある。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Say what is there. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: Use ある for things and plants, and いる for people and animals. Both describe existence. They do not identify something in the way です does.

Sumber EN, lesson existence-of-things-and-people; checksum bb52609f3e0022012ac706f6772c7b81b076c55720530373bc6bfc952e483c7d. [Katalog sumber](../SOURCES.md#source-898f2f506d3c5263db4d).

```json
{
  "body": "<p>Use <strong>ある</strong> for things and plants, and <strong>いる</strong> for people and animals. Both describe existence. They do not identify something in the way です does.</p>",
  "title": "Say what is there"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan ある untuk benda/tumbuhan dari いる untuk orang/hewan, tepat untuk diagnosis kesalahan verba keberadaan. Teks Menyatakan apa yang ada: Gunakan ある untuk benda dan tumbuhan, serta いる untuk orang dan hewan. Keduanya menyatakan keberadaan, bukan mengidentifikasi sesuatu seperti です. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson existence-of-things-and-people; checksum 23e742af1f8bc66a8ba2425739c19ead4c5df83e83529cd47c2e186447775963. [Katalog sumber](../SOURCES.md#source-b85cdfa96fadb19382e9).

```json
{
  "body": "<p>Gunakan <strong>ある</strong> untuk benda dan tumbuhan, serta <strong>いる</strong> untuk orang dan hewan. Keduanya menyatakan keberadaan, bukan mengidentifikasi sesuatu seperti です.</p>",
  "title": "Menyatakan apa yang ada"
}
```

##### Gain 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_existence_iru: Definisi skill Existence Iru: Use いる for the existence of people and animals.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson existence-of-things-and-people; checksum 1cd875eb19c9b1c4e0de7ed0dfcfe735000c45da5f998f4ceb2f1430417f9eb2. [Katalog sumber](../SOURCES.md#source-67a97123f21ebacc004f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Iru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Iru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Iru",
    "description": "Use いる for the existence of people and animals.",
    "grammar": {
      "meaning": "Use いる for the existence of people and animals."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan いる untuk keberadaan orang dan hewan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson existence-of-things-and-people; checksum 7fa186b57338e28e6dab3d661423612f63ea6c20503a4c16a1b1984d4a75f727. [Katalog sumber](../SOURCES.md#source-dfdeef516e12bf6ea838).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Iru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Iru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Iru",
    "description": "Gunakan いる untuk keberadaan orang dan hewan.",
    "grammar": {
      "meaning": "Gunakan いる untuk keberadaan orang dan hewan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_existence_aru menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Existence Aru: Use ある for the existence of things, including plants and objects.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson existence-of-things-and-people; checksum 381fd3aed83edc6c8d6f256d4b6c1a28d2b9f0b63830ba34eab2747b4cb6376f. [Katalog sumber](../SOURCES.md#source-37f78113d3eb448642a5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Aru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Aru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Aru",
    "description": "Use ある for the existence of things, including plants and objects.",
    "grammar": {
      "meaning": "Use ある for the existence of things, including plants and objects."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson existence-of-things-and-people; checksum 99ca49e4bdd08729b987ebcee9d08bb4d0286502f83afa9aeb21a35d6f28ee40. [Katalog sumber](../SOURCES.md#source-20e95b4e661dd41326d6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Existence Aru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Existence Aru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Existence Aru",
    "description": "Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang.",
    "grammar": {
      "meaning": "Gunakan ある untuk keberadaan benda, termasuk tumbuhan dan barang."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:en](../SOURCES.md#source-76e77695b9712d68a00b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:id](../SOURCES.md#source-f97114f34838f2f30560) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:en](../SOURCES.md#source-beb6bfb03ed47027aa30) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:id](../SOURCES.md#source-9863f985315f362cd8aa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:en](../SOURCES.md#source-a304dfc603262a898577) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:id](../SOURCES.md#source-8f75ac60a2373eb81901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:en](../SOURCES.md#source-3be497cf4ffde2cafce9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:id](../SOURCES.md#source-2a882e2e11563607e4c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:en](../SOURCES.md#source-580b0703784624c1fa0f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:id](../SOURCES.md#source-e967434f68ae2479f087) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:en](../SOURCES.md#source-fc8795901eaf3a48d9ac) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:id](../SOURCES.md#source-8e1b2d208db9d8a48734) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:en](../SOURCES.md#source-eeb4548731755f451ae9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:id](../SOURCES.md#source-1f921faf92c76d88a77b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:en](../SOURCES.md#source-a32ffded5ea6cda16212) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:id](../SOURCES.md#source-122f1fd5d9bb10813990) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:en](../SOURCES.md#source-04b622bbe6408434b888) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:id](../SOURCES.md#source-f6e5524554aee2036c40) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:en](../SOURCES.md#source-dd6fb9eb3d325028a14c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:id](../SOURCES.md#source-35c424ac39caf016bcf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:existence-of-things-and-people tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-111 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
