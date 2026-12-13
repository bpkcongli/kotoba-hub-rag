# main-091 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/id.

Family: lesson-family:i-adjective-core-usage+na-adjective-core-usage. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Takai yama mendukung modifier-i; hilangnya na menolak klaim modifier-na. Prioritaskan weak modifier-na dari snapshot, bukan semua skill satu lesson.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "Kata Sifat i Sebelum Kata Benda",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "Kata Sifat na Sebelum Kata Benda",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_noun_modifier"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
      },
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000182"
  },
  "note": "Saya bisa menaruh adjektiva-i sebelum nomina, misalnya takai yama. Untuk adjektiva-na saya masih menghilangkan na. Utamakan perbedaan itu daripada mengulang yang sudah saya gunakan."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Takai yama mendukung modifier-i; hilangnya na menolak klaim modifier-na. Prioritaskan weak modifier-na dari snapshot, bukan semua skill satu lesson.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_i_adjective_noun_modifier"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

72 sumber dari 8 chunk eligible; 38 gain positif dan 34 gain 0. V1: 4 judgment; v2: 72. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:04a563f2-f4b4-5566-b2de-558b97fbe819:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: いい: good. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly.

Sumber EN, lesson i-adjective-core-usage; checksum 06ecb83f107a4b52e1840b822c6cb128849951fd5a33a3d20363a6657e8de8a7. [Katalog sumber](../SOURCES.md#source-3baeb3fc6c566de436dd).

```json
{
  "body": "<p>いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly.</p>",
  "title": "いい: good"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:04a563f2-f4b4-5566-b2de-558b97fbe819:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: いい: good. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly.

Sumber ID, lesson i-adjective-core-usage; checksum abdddf918f93f897fd7d1af2e30d8369c18b7fdd6eb3ee8b316c8e298b9b454b. [Katalog sumber](../SOURCES.md#source-45be301b72f58bacf04e).

```json
{
  "body": "<p>いい berarti ‘baik,’ ‘sangat baik,’ atau ‘bagus,’ sesuai konteks. いい店 berarti ‘toko yang bagus.’ よい juga merupakan bentuk dasar yang benar dengan makna yang sama. Keduanya dapat langsung menjelaskan kata benda.</p>",
  "title": "いい: baik atau bagus"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber EN, lesson na-adjective-core-usage; checksum b990910737f66388b0c51656acbe51754002052e895f51120967593f91c93036. [Katalog sumber](../SOURCES.md#source-ad9a488aabb46d4d4dd3).

```json
{
  "body": "<p>きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.</p>",
  "title": "きれい: pretty or clean"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber ID, lesson na-adjective-core-usage; checksum d0c5b99241ff8d62c8d55d0e79380bcbce2c81788e0be0d44fab9c3de546848b. [Katalog sumber](../SOURCES.md#source-b10486d370b492d50f25).

```json
{
  "body": "<p>きれい（綺麗） menjelaskan keindahan atau kebersihan: きれいな花 berarti ‘bunga yang cantik,’ sedangkan 部屋はきれいです dapat berarti ‘Kamarnya bersih.’ Meskipun bacaannya berakhir dengan い, kata ini termasuk kata sifat な: gunakan きれいな sebelum kata benda dan きれいです sebagai predikat sopan.</p>",
  "title": "きれい: cantik atau bersih"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40e85258-68f2-57bf-94c8-3610332e6ec9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: おいしい: delicious or tasty. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.

Sumber EN, lesson i-adjective-core-usage; checksum bd7716e236938fe6bc64bf1ecf253fed0d32a4a8847697c2e1ab9cae2c1220dc. [Katalog sumber](../SOURCES.md#source-7922245f1a0ec3c01788).

```json
{
  "body": "<p>Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.</p>",
  "title": "おいしい: delicious or tasty"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40e85258-68f2-57bf-94c8-3610332e6ec9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: おいしい: delicious or tasty. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.

Sumber ID, lesson i-adjective-core-usage; checksum 2bb13da2245317ace8fb9530bf4e90cab27a2acd583a4d3802423adffccc8538. [Katalog sumber](../SOURCES.md#source-82cb10f9f4e467ddd9ed).

```json
{
  "body": "<p>Gunakan おいしい（美味しい） untuk makanan atau minuman yang rasanya enak. おいしい料理 berarti ‘makanan yang lezat.’ この料理はおいしいです menjelaskan rasanya dengan sopan.</p>",
  "title": "おいしい: enak atau lezat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞

Sumber EN, lesson na-adjective-core-usage; checksum de4b2cddf23eaa14e94480a26923afac6c94686b216773b4919da62e67a69988. [Katalog sumber](../SOURCES.md#source-acf857dccd22feb6ba22).

```json
{
  "skillCode": "n5_na_adjective_noun_modifier",
  "ALL": "<p>Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です.</p><p>な形容詞の語幹 ＋ な ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat. な形容詞の語幹 ＋ な ＋ 名詞 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson na-adjective-core-usage; checksum 08717961652229030dd6bd98baa653acc51c468f79083d74cc161edbea4bc4b8. [Katalog sumber](../SOURCES.md#source-dcc5ea631dcd5116f181).

```json
{
  "skillCode": "n5_na_adjective_noun_modifier",
  "ALL": "<p>Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat.</p><p>な形容詞の語幹 ＋ な ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Aturan bentuk untuk n5_i_adjective_noun_modifier: Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’ い形容詞 ＋ 名詞

Sumber EN, lesson i-adjective-core-usage; checksum 9ee4e58829104944d02e0bd40bb14347ff1c62f592a3751c8cd0f7dd236b24f9. [Katalog sumber](../SOURCES.md#source-bda97b1d07cf74f271ea).

```json
{
  "skillCode": "n5_i_adjective_noun_modifier",
  "ALL": "<p>Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’</p><p>い形容詞 ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’ い形容詞 ＋ 名詞 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson i-adjective-core-usage; checksum eafa0e6e4e538e12e5451a0318ae7700658b6d7e89616441651ab937fdc261b1. [Katalog sumber](../SOURCES.md#source-6298a4b688e52ea25f2a).

```json
{
  "skillCode": "n5_i_adjective_noun_modifier",
  "ALL": "<p>Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’</p><p>い形容詞 ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:835f97df-9bf9-58bb-b074-5254ad78586d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 高い: expensive, high, or tall. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning.

Sumber EN, lesson i-adjective-core-usage; checksum f9af0bbc71b2add2fd14ed6f685dc8873435a97ade8c529f033b901949dd33ee. [Katalog sumber](../SOURCES.md#source-435f08f7caa90c5b5bb6).

```json
{
  "body": "<p>高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning.</p>",
  "title": "高い: expensive, high, or tall"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:835f97df-9bf9-58bb-b074-5254ad78586d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 高い: expensive, high, or tall. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning.

Sumber ID, lesson i-adjective-core-usage; checksum 969ddae940927a89cd8788e537e962f92ca68a83c9c7cb6fbd24cdff22f69f85. [Katalog sumber](../SOURCES.md#source-4d768e5aa2f17b17fa1f).

```json
{
  "body": "<p>高い（たかい） menjelaskan harga yang mahal, posisi yang tinggi, atau ukuran yang tinggi. 高い時計 biasanya berarti ‘jam tangan yang mahal,’ sedangkan 高い山 berarti ‘gunung yang tinggi.’ Perhatikan kata benda dan situasinya untuk menentukan makna.</p>",
  "title": "高い: mahal atau tinggi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber EN, lesson na-adjective-core-usage; checksum 8644c8998a5a50bf0036a22d8356b9ca580292ee8381f90cba17317a2a407948. [Katalog sumber](../SOURCES.md#source-9b88c559dff8192de327).

```json
{
  "body": "<p>有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’</p>",
  "title": "有名: famous"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber ID, lesson na-adjective-core-usage; checksum efcc40d8bd33e93f52ea72313b60e8c72b010b9456e2389d37763f6cfd1497c9. [Katalog sumber](../SOURCES.md#source-bc37c97c18cfe91ec37e).

```json
{
  "body": "<p>有名（ゆうめい） menjelaskan seseorang atau sesuatu yang dikenal banyak orang. 有名な店 berarti ‘toko yang terkenal.’ 店は有名です berarti ‘Toko itu terkenal.’</p>",
  "title": "有名: terkenal"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber EN, lesson na-adjective-core-usage; checksum ca2267c666ef40a7139a38610e034e0be9e3c1aa03dddfc27f97278aae99640e. [Katalog sumber](../SOURCES.md#source-ec37c28d95232bba9af6).

```json
{
  "body": "<p>元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.</p>",
  "title": "元気: healthy or energetic"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 248e8f27762415ff03fced0b726242302c7d7486e405d367ff42edec45b9e8a7. [Katalog sumber](../SOURCES.md#source-985f07dab4147b8274a3).

```json
{
  "body": "<p>元気（げんき） dapat menjelaskan seseorang yang sehat, lincah, atau bersemangat. 元気な子ども berarti ‘anak yang bersemangat.’ 子どもは元気です dapat menjelaskan bahwa anak itu sehat atau bersemangat, sesuai situasinya.</p>",
  "title": "元気: sehat atau bersemangat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9f2b39f6-2545-53d0-95c3-60f97a949bfb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Contoh Jepang memperagakan n5_i_adjective_noun_modifier. Isi yang ditinjau: これは安い時計です。

Sumber EN, lesson i-adjective-core-usage; checksum e3893db4ae0abb2c09cf016f2a58a544e3855497b59d1308232dcd1b0b0bdf5e. [Katalog sumber](../SOURCES.md#source-69250944605a671b3ea2).

```json
{
  "japaneseSentence": "<p>これは安い時計です。</p>",
  "translation": "<p>This is an inexpensive watch.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9f2b39f6-2545-53d0-95c3-60f97a949bfb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Contoh Jepang memperagakan n5_i_adjective_noun_modifier. Isi yang ditinjau: これは安い時計です。

Sumber ID, lesson i-adjective-core-usage; checksum e016bd83e03ae86fca18e2e3a827708968b95260e6c427ba6f8d293a6ff8a195. [Katalog sumber](../SOURCES.md#source-adf4ec2b1929f8d2b22d).

```json
{
  "japaneseSentence": "<p>これは安い時計です。</p>",
  "translation": "<p>Ini jam tangan yang murah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cbaf571a-294b-573b-a2c9-e76f7a302363:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 安い: inexpensive. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality.

Sumber EN, lesson i-adjective-core-usage; checksum 8b13d2acf91208bd5af0bf9ddeca805002b955f75c2e797c7356d7232c8f1f99. [Katalog sumber](../SOURCES.md#source-5082a205ad14201862b6).

```json
{
  "body": "<p>Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality.</p>",
  "title": "安い: inexpensive"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cbaf571a-294b-573b-a2c9-e76f7a302363:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 安い: inexpensive. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality.

Sumber ID, lesson i-adjective-core-usage; checksum 46a7135a1d79c617d11882017fe813e88ebf5c125af7c64e94cde5edb2292ec9. [Katalog sumber](../SOURCES.md#source-697fc306f62f60af80b0).

```json
{
  "body": "<p>Gunakan 安い（やすい） untuk harga yang rendah: 安いかばん berarti ‘tas yang murah.’ Dalam pelajaran ini, gunakan 安い untuk harga. Harga murah tidak dengan sendirinya berarti kualitasnya buruk.</p>",
  "title": "安い: murah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d657c41a-ca42-50f0-a323-1b8d5ea72570:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Describe what something is like. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun.

Sumber EN, lesson i-adjective-core-usage; checksum 7affd33a2ffd2dae2fd72a6ea6a1e9c89ca00cc109b8cde2da321c344f7a6653. [Katalog sumber](../SOURCES.md#source-63c17eef97862d72d684).

```json
{
  "body": "<p>Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun.</p>",
  "title": "Describe what something is like"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d657c41a-ca42-50f0-a323-1b8d5ea72570:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan posisi adjektiva-i sebagai predikat dan sebelum nomina; mendukung pemilihan konstruksi latihan. Teks Menjelaskan sifat sesuatu: Gunakan kata sifat い untuk menjelaskan benda atau keadaan. Kamu bisa menggunakannya di akhir kalimat atau tepat sebelum kata benda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson i-adjective-core-usage; checksum 38758ebb5097df761e69d0b4855902ad4d221e00a06d9747f78074a60337d2e5. [Katalog sumber](../SOURCES.md#source-348f208e559c3358ff38).

```json
{
  "body": "<p>Gunakan kata sifat い untuk menjelaskan benda atau keadaan. Kamu bisa menggunakannya di akhir kalimat atau tepat sebelum kata benda.</p>",
  "title": "Menjelaskan sifat sesuatu"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。

Sumber EN, lesson na-adjective-core-usage; checksum 42afa5a4ea8607bf2cd2e7d6879cf9f3e0a07fe241aaf93f89177eb91e6e668a. [Katalog sumber](../SOURCES.md#source-bfaacfa291109a889b86).

```json
{
  "japaneseSentence": "<p>これは有名な店です。</p>",
  "translation": "<p>This is a famous shop.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。

Sumber ID, lesson na-adjective-core-usage; checksum 57e8794ca8881eb0f7bf8e3fec769b9cf8427e15995ec3a890489f39791315ff. [Katalog sumber](../SOURCES.md#source-9a981214e1864c5e2c82).

```json
{
  "japaneseSentence": "<p>これは有名な店です。</p>",
  "translation": "<p>Ini toko yang terkenal.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 静か: quiet or peaceful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.

Sumber EN, lesson na-adjective-core-usage; checksum 75903c8ea4ef18feab01dc18ac835538075719c5eb00709b76eeb269de1f216c. [Katalog sumber](../SOURCES.md#source-054cdc346181ab016db5).

```json
{
  "body": "<p>静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.</p>",
  "title": "静か: quiet or peaceful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Contoh 静かな部屋 versus 部屋は静かです menjelaskan kapan な digunakan dan kapan tidak. Teks 静か: tenang atau sunyi: 静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson na-adjective-core-usage; checksum c8f57a2a5baa7f538be99b4d41abd522ac608c9add5a9f8780910e6f38d8e703. [Katalog sumber](../SOURCES.md#source-5deabb1f5bddd08bb2fd).

```json
{
  "body": "<p>静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda.</p>",
  "title": "静か: tenang atau sunyi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:dff07255-304d-506f-8a1e-af1cc1d98959:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 小さい: small. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word.

Sumber EN, lesson i-adjective-core-usage; checksum 09a621f85971370b2ef2b1ccfd0b1acac923507d3c02fd7904d64e4da3e079fc. [Katalog sumber](../SOURCES.md#source-1736ac06650b1618033d).

```json
{
  "body": "<p>小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word.</p>",
  "title": "小さい: small"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:dff07255-304d-506f-8a1e-af1cc1d98959:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 小さい: small. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word.

Sumber ID, lesson i-adjective-core-usage; checksum ad010b5cb03f56128fbdfa198109072f13f2e77697563a0bc61d1fdbc5d5b1dc. [Katalog sumber](../SOURCES.md#source-7a4552d2f468faa430d0).

```json
{
  "body": "<p>小さい（ちいさい） menjelaskan ukuran yang kecil dan berlawanan dengan 大きい. 小さい箱 berarti ‘kotak kecil.’ Tulis bacaan lengkap ちいさい; kedua い yang berurutan merupakan bagian dari kata ini.</p>",
  "title": "小さい: kecil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber EN, lesson na-adjective-core-usage; checksum 9e0e3401500bff4e45703db1ba7c43bce99af2c101b08049dc1b35caf513aa5f. [Katalog sumber](../SOURCES.md#source-a2407b7883b0eae7e19a).

```json
{
  "body": "<p>便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.</p>",
  "title": "便利: convenient or useful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 7311db538719ce6c1f35f079199da2b71e93312acd9745e661b503841699e691. [Katalog sumber](../SOURCES.md#source-396bb470d53e5f1f41da).

```json
{
  "body": "<p>便利（べんり） menjelaskan sesuatu yang memudahkan pekerjaan atau kehidupan sehari-hari. 便利な道具 berarti ‘alat yang berguna,’ sedangkan この駅は便利です berarti ‘Stasiun ini praktis.’ Pilih ‘berguna’ atau ‘praktis’ sesuai situasinya.</p>",
  "title": "便利: praktis atau berguna"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber EN, lesson na-adjective-core-usage; checksum a68eb2a7fb4d296e4d6ae54c601b53b1c3fb06a4466be68b0790a37faa3acffa. [Katalog sumber](../SOURCES.md#source-f3f41eb8c6bd2ecdabfc).

```json
{
  "body": "<p>Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.</p>",
  "title": "Describe people, places, and situations"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber ID, lesson na-adjective-core-usage; checksum 43f9e298ece3d466bbcdb8427a2c4ce9dfb579233823ab995488d75eaf351c23. [Katalog sumber](../SOURCES.md#source-cec269c3619249f5c9ba).

```json
{
  "body": "<p>Gunakan kata sifat な untuk menjelaskan seseorang atau sesuatu. Penghubungnya berubah sesuai posisinya: di akhir kalimat atau tepat sebelum kata benda.</p>",
  "title": "Menjelaskan orang, tempat, dan keadaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbe3e721-5fe8-5830-9552-aaa3e9fa3324:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 大きい: big or large. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: 大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.

Sumber EN, lesson i-adjective-core-usage; checksum 95ef3a9076a1e75de335e7803323660a9395a4e09d7167fd4b262e3854aa0bc4. [Katalog sumber](../SOURCES.md#source-daade429d69d17ea9b2e).

```json
{
  "body": "<p>大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.</p>",
  "title": "大きい: big or large"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbe3e721-5fe8-5830-9552-aaa3e9fa3324:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 大きい: big or large. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: 大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.

Sumber ID, lesson i-adjective-core-usage; checksum 6604e0fbd8b9e3d574fa04026b292d2ef713e64043ab1b5eb261b7a991745337. [Katalog sumber](../SOURCES.md#source-1f6ca30c93aa82f1335a).

```json
{
  "body": "<p>大きい（おおきい） menjelaskan ukuran yang besar. 大きいかばん berarti ‘tas besar,’ sedangkan このかばんは大きいです berarti ‘Tas ini besar.’ Pertahankan い di akhir kata pada kedua posisi.</p>",
  "title": "大きい: besar"
}
```

##### Gain 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_i_adjective_noun_modifier: Definisi skill I Adjective Noun Modifier: Describe a noun by placing an i-adjective directly before it.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson i-adjective-core-usage; checksum d4336b25b558b9f2da5285898276351da7604c043055b19f4dbbb630cc14c88c. [Katalog sumber](../SOURCES.md#source-f01a6437149056b1088f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "I Adjective Noun Modifier",
    "description": "Practice the i adjective noun modifier pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a noun by placing an i-adjective directly before it."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson i-adjective-core-usage; checksum b48fa156e5ce90c74c30551352c08bc9665b98d37afdd1fe6ecb2dae592c0f98. [Katalog sumber](../SOURCES.md#source-9fa28c5c474076e988c5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kata Sifat i Sebelum Kata Benda",
    "description": "Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya.",
    "grammar": {
      "meaning": "Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_na_adjective_noun_modifier: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson na-adjective-core-usage; checksum 5c451b2b39e9e4f05361857bd2bc509a910d742ee833a1e16613722326170ac1. [Katalog sumber](../SOURCES.md#source-ac752d20f179f0dbac12).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "NA Adjective Noun Modifier",
    "description": "Practice the na adjective noun modifier pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a noun with a na-adjective followed by な."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Deskripsikan kata benda dengan kata sifat na yang diikuti な. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson na-adjective-core-usage; checksum 0af4d17f1e25afdd26af1dfac63780216172a4884e26f71e9b781d20fac62158. [Katalog sumber](../SOURCES.md#source-153964d4170b736997a6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kata Sifat na Sebelum Kata Benda",
    "description": "Deskripsikan kata benda dengan kata sifat na yang diikuti な.",
    "grammar": {
      "meaning": "Deskripsikan kata benda dengan kata sifat na yang diikuti な."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:en](../SOURCES.md#source-dc1eeb7a5305f7dcb6e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_predicate: An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective. 話題は ＋ い形容詞（＋です）。 |
| [kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:id](../SOURCES.md#source-6f11b083d945cac6f374) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_predicate: An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective. 話題は ＋ い形容詞（＋です）。 |
| [kotobahub:lesson_content_blocks:e1508427-dbad-5d08-abb6-24dad756a372:en](../SOURCES.md#source-749b6193e3b2d2229412) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_predicate. Isi yang ditinjau: このりんごはおいしいです。 |
| [kotobahub:lesson_content_blocks:e1508427-dbad-5d08-abb6-24dad756a372:id](../SOURCES.md#source-f4e2d66392b7efe1e8f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_predicate. Isi yang ditinjau: このりんごはおいしいです。 |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en](../SOURCES.md#source-1083af55e0f5941b201b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id](../SOURCES.md#source-ab549ef05006012e4323) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en](../SOURCES.md#source-9356eae8c096e639dd4c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。 |
| [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:id](../SOURCES.md#source-db3960eda8df4bafd918) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。 |
| [kotobahub:skills:00c8e818-c2a4-5868-8236-1ee811a7b3d7:en](../SOURCES.md#source-c9d76742c855d5ef5fec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_yasui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 安い: cheap; inexpensive; calm. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:00c8e818-c2a4-5868-8236-1ee811a7b3d7:id](../SOURCES.md#source-0c990dcd5e4131f63791) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_yasui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 安い: cheap; inexpensive; calm. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:id](../SOURCES.md#source-6ce6775138c440209076) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e628b6e-c2f6-5b92-adbc-d1af639696b9:en](../SOURCES.md#source-0fee6c76b9c3952f2dcb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata いい: good; excellent; fine. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e628b6e-c2f6-5b92-adbc-d1af639696b9:id](../SOURCES.md#source-e88adb28b389cf2fcc64) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata いい: good; excellent; fine. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:id](../SOURCES.md#source-a5b8080f69c23417eca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48f8df1f-ed83-5fcf-9164-f3540eb6ae0b:en](../SOURCES.md#source-ec0f04361ec3c81caee6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ookii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 大きい: big; large; great. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48f8df1f-ed83-5fcf-9164-f3540eb6ae0b:id](../SOURCES.md#source-c301e5b9fc1cd214f63c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ookii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 大きい: big; large; great. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:id](../SOURCES.md#source-66ffc548c2c079c583cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en](../SOURCES.md#source-7b4fa92477ddadf75cc1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id](../SOURCES.md#source-9207fb36e3ddc98c68fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:en](../SOURCES.md#source-ee2de70e1585899de2d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Predicate: Describe a topic with an i-adjective at the end of a sentence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:id](../SOURCES.md#source-31f907627b68e43e0b8d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Predicate: Describe a topic with an i-adjective at the end of a sentence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8f392041-8552-523c-b88e-60ad574735ea:en](../SOURCES.md#source-5a532672bd806cbdc074) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_oishii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 美味しい: good(-tasting); nice; delicious. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8f392041-8552-523c-b88e-60ad574735ea:id](../SOURCES.md#source-d9639a8f540338dcb3b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_oishii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 美味しい: good(-tasting); nice; delicious. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:id](../SOURCES.md#source-567ee344001fde566168) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:id](../SOURCES.md#source-0f80aee2738809387bde) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d5958da6-5632-513c-ada8-be09d499e070:en](../SOURCES.md#source-f188fbcd5a4fa1c64e08) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_chiisai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 小さい: small; little; tiny. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d5958da6-5632-513c-ada8-be09d499e070:id](../SOURCES.md#source-185ace8a2e157bcc5c87) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_chiisai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 小さい: small; little; tiny. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ee3149d4-40d7-5315-a40e-84feec06b470:en](../SOURCES.md#source-4d080ce7ffb07c567e62) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_takai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 高い: high; tall; expensive. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ee3149d4-40d7-5315-a40e-84feec06b470:id](../SOURCES.md#source-afbc423003dd55c2a17f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_takai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 高い: high; tall; expensive. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "Kata Sifat i Sebelum Kata Benda",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "Kata Sifat na Sebelum Kata Benda",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_noun_modifier"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
      },
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000183"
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
    "Takai yama mendukung modifier-i; hilangnya na menolak klaim modifier-na. Prioritaskan weak modifier-na dari snapshot, bukan semua skill satu lesson.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "na-adjective-core-usage"
    ],
    "target_skill_codes": [
      "n5_na_adjective_noun_modifier"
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

72 sumber dari 8 chunk eligible; 38 gain positif dan 34 gain 0. V1: 4 judgment; v2: 72. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:04a563f2-f4b4-5566-b2de-558b97fbe819:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: いい: good. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly.

Sumber EN, lesson i-adjective-core-usage; checksum 06ecb83f107a4b52e1840b822c6cb128849951fd5a33a3d20363a6657e8de8a7. [Katalog sumber](../SOURCES.md#source-3baeb3fc6c566de436dd).

```json
{
  "body": "<p>いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly.</p>",
  "title": "いい: good"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:04a563f2-f4b4-5566-b2de-558b97fbe819:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: いい: good. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly.

Sumber ID, lesson i-adjective-core-usage; checksum abdddf918f93f897fd7d1af2e30d8369c18b7fdd6eb3ee8b316c8e298b9b454b. [Katalog sumber](../SOURCES.md#source-45be301b72f58bacf04e).

```json
{
  "body": "<p>いい berarti ‘baik,’ ‘sangat baik,’ atau ‘bagus,’ sesuai konteks. いい店 berarti ‘toko yang bagus.’ よい juga merupakan bentuk dasar yang benar dengan makna yang sama. Keduanya dapat langsung menjelaskan kata benda.</p>",
  "title": "いい: baik atau bagus"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber EN, lesson na-adjective-core-usage; checksum b990910737f66388b0c51656acbe51754002052e895f51120967593f91c93036. [Katalog sumber](../SOURCES.md#source-ad9a488aabb46d4d4dd3).

```json
{
  "body": "<p>きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.</p>",
  "title": "きれい: pretty or clean"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber ID, lesson na-adjective-core-usage; checksum d0c5b99241ff8d62c8d55d0e79380bcbce2c81788e0be0d44fab9c3de546848b. [Katalog sumber](../SOURCES.md#source-b10486d370b492d50f25).

```json
{
  "body": "<p>きれい（綺麗） menjelaskan keindahan atau kebersihan: きれいな花 berarti ‘bunga yang cantik,’ sedangkan 部屋はきれいです dapat berarti ‘Kamarnya bersih.’ Meskipun bacaannya berakhir dengan い, kata ini termasuk kata sifat な: gunakan きれいな sebelum kata benda dan きれいです sebagai predikat sopan.</p>",
  "title": "きれい: cantik atau bersih"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40e85258-68f2-57bf-94c8-3610332e6ec9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: おいしい: delicious or tasty. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.

Sumber EN, lesson i-adjective-core-usage; checksum bd7716e236938fe6bc64bf1ecf253fed0d32a4a8847697c2e1ab9cae2c1220dc. [Katalog sumber](../SOURCES.md#source-7922245f1a0ec3c01788).

```json
{
  "body": "<p>Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.</p>",
  "title": "おいしい: delicious or tasty"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40e85258-68f2-57bf-94c8-3610332e6ec9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: おいしい: delicious or tasty. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.

Sumber ID, lesson i-adjective-core-usage; checksum 2bb13da2245317ace8fb9530bf4e90cab27a2acd583a4d3802423adffccc8538. [Katalog sumber](../SOURCES.md#source-82cb10f9f4e467ddd9ed).

```json
{
  "body": "<p>Gunakan おいしい（美味しい） untuk makanan atau minuman yang rasanya enak. おいしい料理 berarti ‘makanan yang lezat.’ この料理はおいしいです menjelaskan rasanya dengan sopan.</p>",
  "title": "おいしい: enak atau lezat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞

Sumber EN, lesson na-adjective-core-usage; checksum de4b2cddf23eaa14e94480a26923afac6c94686b216773b4919da62e67a69988. [Katalog sumber](../SOURCES.md#source-acf857dccd22feb6ba22).

```json
{
  "skillCode": "n5_na_adjective_noun_modifier",
  "ALL": "<p>Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です.</p><p>な形容詞の語幹 ＋ な ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat. な形容詞の語幹 ＋ な ＋ 名詞 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson na-adjective-core-usage; checksum 08717961652229030dd6bd98baa653acc51c468f79083d74cc161edbea4bc4b8. [Katalog sumber](../SOURCES.md#source-dcc5ea631dcd5116f181).

```json
{
  "skillCode": "n5_na_adjective_noun_modifier",
  "ALL": "<p>Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat.</p><p>な形容詞の語幹 ＋ な ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Aturan bentuk untuk n5_i_adjective_noun_modifier: Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’ い形容詞 ＋ 名詞

Sumber EN, lesson i-adjective-core-usage; checksum 9ee4e58829104944d02e0bd40bb14347ff1c62f592a3751c8cd0f7dd236b24f9. [Katalog sumber](../SOURCES.md#source-bda97b1d07cf74f271ea).

```json
{
  "skillCode": "n5_i_adjective_noun_modifier",
  "ALL": "<p>Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’</p><p>い形容詞 ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’ い形容詞 ＋ 名詞 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson i-adjective-core-usage; checksum eafa0e6e4e538e12e5451a0318ae7700658b6d7e89616441651ab937fdc261b1. [Katalog sumber](../SOURCES.md#source-6298a4b688e52ea25f2a).

```json
{
  "skillCode": "n5_i_adjective_noun_modifier",
  "ALL": "<p>Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’</p><p>い形容詞 ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:835f97df-9bf9-58bb-b074-5254ad78586d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 高い: expensive, high, or tall. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning.

Sumber EN, lesson i-adjective-core-usage; checksum f9af0bbc71b2add2fd14ed6f685dc8873435a97ade8c529f033b901949dd33ee. [Katalog sumber](../SOURCES.md#source-435f08f7caa90c5b5bb6).

```json
{
  "body": "<p>高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning.</p>",
  "title": "高い: expensive, high, or tall"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:835f97df-9bf9-58bb-b074-5254ad78586d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 高い: expensive, high, or tall. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning.

Sumber ID, lesson i-adjective-core-usage; checksum 969ddae940927a89cd8788e537e962f92ca68a83c9c7cb6fbd24cdff22f69f85. [Katalog sumber](../SOURCES.md#source-4d768e5aa2f17b17fa1f).

```json
{
  "body": "<p>高い（たかい） menjelaskan harga yang mahal, posisi yang tinggi, atau ukuran yang tinggi. 高い時計 biasanya berarti ‘jam tangan yang mahal,’ sedangkan 高い山 berarti ‘gunung yang tinggi.’ Perhatikan kata benda dan situasinya untuk menentukan makna.</p>",
  "title": "高い: mahal atau tinggi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber EN, lesson na-adjective-core-usage; checksum 8644c8998a5a50bf0036a22d8356b9ca580292ee8381f90cba17317a2a407948. [Katalog sumber](../SOURCES.md#source-9b88c559dff8192de327).

```json
{
  "body": "<p>有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’</p>",
  "title": "有名: famous"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber ID, lesson na-adjective-core-usage; checksum efcc40d8bd33e93f52ea72313b60e8c72b010b9456e2389d37763f6cfd1497c9. [Katalog sumber](../SOURCES.md#source-bc37c97c18cfe91ec37e).

```json
{
  "body": "<p>有名（ゆうめい） menjelaskan seseorang atau sesuatu yang dikenal banyak orang. 有名な店 berarti ‘toko yang terkenal.’ 店は有名です berarti ‘Toko itu terkenal.’</p>",
  "title": "有名: terkenal"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber EN, lesson na-adjective-core-usage; checksum ca2267c666ef40a7139a38610e034e0be9e3c1aa03dddfc27f97278aae99640e. [Katalog sumber](../SOURCES.md#source-ec37c28d95232bba9af6).

```json
{
  "body": "<p>元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.</p>",
  "title": "元気: healthy or energetic"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 248e8f27762415ff03fced0b726242302c7d7486e405d367ff42edec45b9e8a7. [Katalog sumber](../SOURCES.md#source-985f07dab4147b8274a3).

```json
{
  "body": "<p>元気（げんき） dapat menjelaskan seseorang yang sehat, lincah, atau bersemangat. 元気な子ども berarti ‘anak yang bersemangat.’ 子どもは元気です dapat menjelaskan bahwa anak itu sehat atau bersemangat, sesuai situasinya.</p>",
  "title": "元気: sehat atau bersemangat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9f2b39f6-2545-53d0-95c3-60f97a949bfb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Contoh Jepang memperagakan n5_i_adjective_noun_modifier. Isi yang ditinjau: これは安い時計です。

Sumber EN, lesson i-adjective-core-usage; checksum e3893db4ae0abb2c09cf016f2a58a544e3855497b59d1308232dcd1b0b0bdf5e. [Katalog sumber](../SOURCES.md#source-69250944605a671b3ea2).

```json
{
  "japaneseSentence": "<p>これは安い時計です。</p>",
  "translation": "<p>This is an inexpensive watch.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9f2b39f6-2545-53d0-95c3-60f97a949bfb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Contoh Jepang memperagakan n5_i_adjective_noun_modifier. Isi yang ditinjau: これは安い時計です。

Sumber ID, lesson i-adjective-core-usage; checksum e016bd83e03ae86fca18e2e3a827708968b95260e6c427ba6f8d293a6ff8a195. [Katalog sumber](../SOURCES.md#source-adf4ec2b1929f8d2b22d).

```json
{
  "japaneseSentence": "<p>これは安い時計です。</p>",
  "translation": "<p>Ini jam tangan yang murah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cbaf571a-294b-573b-a2c9-e76f7a302363:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 安い: inexpensive. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality.

Sumber EN, lesson i-adjective-core-usage; checksum 8b13d2acf91208bd5af0bf9ddeca805002b955f75c2e797c7356d7232c8f1f99. [Katalog sumber](../SOURCES.md#source-5082a205ad14201862b6).

```json
{
  "body": "<p>Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality.</p>",
  "title": "安い: inexpensive"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cbaf571a-294b-573b-a2c9-e76f7a302363:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 安い: inexpensive. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality.

Sumber ID, lesson i-adjective-core-usage; checksum 46a7135a1d79c617d11882017fe813e88ebf5c125af7c64e94cde5edb2292ec9. [Katalog sumber](../SOURCES.md#source-697fc306f62f60af80b0).

```json
{
  "body": "<p>Gunakan 安い（やすい） untuk harga yang rendah: 安いかばん berarti ‘tas yang murah.’ Dalam pelajaran ini, gunakan 安い untuk harga. Harga murah tidak dengan sendirinya berarti kualitasnya buruk.</p>",
  "title": "安い: murah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d657c41a-ca42-50f0-a323-1b8d5ea72570:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Describe what something is like. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun.

Sumber EN, lesson i-adjective-core-usage; checksum 7affd33a2ffd2dae2fd72a6ea6a1e9c89ca00cc109b8cde2da321c344f7a6653. [Katalog sumber](../SOURCES.md#source-63c17eef97862d72d684).

```json
{
  "body": "<p>Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun.</p>",
  "title": "Describe what something is like"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d657c41a-ca42-50f0-a323-1b8d5ea72570:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan posisi adjektiva-i sebagai predikat dan sebelum nomina; mendukung pemilihan konstruksi latihan. Teks Menjelaskan sifat sesuatu: Gunakan kata sifat い untuk menjelaskan benda atau keadaan. Kamu bisa menggunakannya di akhir kalimat atau tepat sebelum kata benda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson i-adjective-core-usage; checksum 38758ebb5097df761e69d0b4855902ad4d221e00a06d9747f78074a60337d2e5. [Katalog sumber](../SOURCES.md#source-348f208e559c3358ff38).

```json
{
  "body": "<p>Gunakan kata sifat い untuk menjelaskan benda atau keadaan. Kamu bisa menggunakannya di akhir kalimat atau tepat sebelum kata benda.</p>",
  "title": "Menjelaskan sifat sesuatu"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。

Sumber EN, lesson na-adjective-core-usage; checksum 42afa5a4ea8607bf2cd2e7d6879cf9f3e0a07fe241aaf93f89177eb91e6e668a. [Katalog sumber](../SOURCES.md#source-bfaacfa291109a889b86).

```json
{
  "japaneseSentence": "<p>これは有名な店です。</p>",
  "translation": "<p>This is a famous shop.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。

Sumber ID, lesson na-adjective-core-usage; checksum 57e8794ca8881eb0f7bf8e3fec769b9cf8427e15995ec3a890489f39791315ff. [Katalog sumber](../SOURCES.md#source-9a981214e1864c5e2c82).

```json
{
  "japaneseSentence": "<p>これは有名な店です。</p>",
  "translation": "<p>Ini toko yang terkenal.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 静か: quiet or peaceful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.

Sumber EN, lesson na-adjective-core-usage; checksum 75903c8ea4ef18feab01dc18ac835538075719c5eb00709b76eeb269de1f216c. [Katalog sumber](../SOURCES.md#source-054cdc346181ab016db5).

```json
{
  "body": "<p>静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.</p>",
  "title": "静か: quiet or peaceful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Contoh 静かな部屋 versus 部屋は静かです menjelaskan kapan な digunakan dan kapan tidak. Teks 静か: tenang atau sunyi: 静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson na-adjective-core-usage; checksum c8f57a2a5baa7f538be99b4d41abd522ac608c9add5a9f8780910e6f38d8e703. [Katalog sumber](../SOURCES.md#source-5deabb1f5bddd08bb2fd).

```json
{
  "body": "<p>静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda.</p>",
  "title": "静か: tenang atau sunyi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:dff07255-304d-506f-8a1e-af1cc1d98959:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 小さい: small. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word.

Sumber EN, lesson i-adjective-core-usage; checksum 09a621f85971370b2ef2b1ccfd0b1acac923507d3c02fd7904d64e4da3e079fc. [Katalog sumber](../SOURCES.md#source-1736ac06650b1618033d).

```json
{
  "body": "<p>小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word.</p>",
  "title": "小さい: small"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:dff07255-304d-506f-8a1e-af1cc1d98959:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 小さい: small. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word.

Sumber ID, lesson i-adjective-core-usage; checksum ad010b5cb03f56128fbdfa198109072f13f2e77697563a0bc61d1fdbc5d5b1dc. [Katalog sumber](../SOURCES.md#source-7a4552d2f468faa430d0).

```json
{
  "body": "<p>小さい（ちいさい） menjelaskan ukuran yang kecil dan berlawanan dengan 大きい. 小さい箱 berarti ‘kotak kecil.’ Tulis bacaan lengkap ちいさい; kedua い yang berurutan merupakan bagian dari kata ini.</p>",
  "title": "小さい: kecil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber EN, lesson na-adjective-core-usage; checksum 9e0e3401500bff4e45703db1ba7c43bce99af2c101b08049dc1b35caf513aa5f. [Katalog sumber](../SOURCES.md#source-a2407b7883b0eae7e19a).

```json
{
  "body": "<p>便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.</p>",
  "title": "便利: convenient or useful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 7311db538719ce6c1f35f079199da2b71e93312acd9745e661b503841699e691. [Katalog sumber](../SOURCES.md#source-396bb470d53e5f1f41da).

```json
{
  "body": "<p>便利（べんり） menjelaskan sesuatu yang memudahkan pekerjaan atau kehidupan sehari-hari. 便利な道具 berarti ‘alat yang berguna,’ sedangkan この駅は便利です berarti ‘Stasiun ini praktis.’ Pilih ‘berguna’ atau ‘praktis’ sesuai situasinya.</p>",
  "title": "便利: praktis atau berguna"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber EN, lesson na-adjective-core-usage; checksum a68eb2a7fb4d296e4d6ae54c601b53b1c3fb06a4466be68b0790a37faa3acffa. [Katalog sumber](../SOURCES.md#source-f3f41eb8c6bd2ecdabfc).

```json
{
  "body": "<p>Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.</p>",
  "title": "Describe people, places, and situations"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber ID, lesson na-adjective-core-usage; checksum 43f9e298ece3d466bbcdb8427a2c4ce9dfb579233823ab995488d75eaf351c23. [Katalog sumber](../SOURCES.md#source-cec269c3619249f5c9ba).

```json
{
  "body": "<p>Gunakan kata sifat な untuk menjelaskan seseorang atau sesuatu. Penghubungnya berubah sesuai posisinya: di akhir kalimat atau tepat sebelum kata benda.</p>",
  "title": "Menjelaskan orang, tempat, dan keadaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbe3e721-5fe8-5830-9552-aaa3e9fa3324:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 大きい: big or large. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: 大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.

Sumber EN, lesson i-adjective-core-usage; checksum 95ef3a9076a1e75de335e7803323660a9395a4e09d7167fd4b262e3854aa0bc4. [Katalog sumber](../SOURCES.md#source-daade429d69d17ea9b2e).

```json
{
  "body": "<p>大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.</p>",
  "title": "大きい: big or large"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbe3e721-5fe8-5830-9552-aaa3e9fa3324:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 大きい: big or large. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: 大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.

Sumber ID, lesson i-adjective-core-usage; checksum 6604e0fbd8b9e3d574fa04026b292d2ef713e64043ab1b5eb261b7a991745337. [Katalog sumber](../SOURCES.md#source-1f6ca30c93aa82f1335a).

```json
{
  "body": "<p>大きい（おおきい） menjelaskan ukuran yang besar. 大きいかばん berarti ‘tas besar,’ sedangkan このかばんは大きいです berarti ‘Tas ini besar.’ Pertahankan い di akhir kata pada kedua posisi.</p>",
  "title": "大きい: besar"
}
```

##### Gain 1: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_i_adjective_noun_modifier menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill I Adjective Noun Modifier: Describe a noun by placing an i-adjective directly before it.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson i-adjective-core-usage; checksum d4336b25b558b9f2da5285898276351da7604c043055b19f4dbbb630cc14c88c. [Katalog sumber](../SOURCES.md#source-f01a6437149056b1088f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "I Adjective Noun Modifier",
    "description": "Practice the i adjective noun modifier pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a noun by placing an i-adjective directly before it."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson i-adjective-core-usage; checksum b48fa156e5ce90c74c30551352c08bc9665b98d37afdd1fe6ecb2dae592c0f98. [Katalog sumber](../SOURCES.md#source-9fa28c5c474076e988c5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kata Sifat i Sebelum Kata Benda",
    "description": "Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya.",
    "grammar": {
      "meaning": "Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_na_adjective_noun_modifier: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson na-adjective-core-usage; checksum 5c451b2b39e9e4f05361857bd2bc509a910d742ee833a1e16613722326170ac1. [Katalog sumber](../SOURCES.md#source-ac752d20f179f0dbac12).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "NA Adjective Noun Modifier",
    "description": "Practice the na adjective noun modifier pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a noun with a na-adjective followed by な."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Deskripsikan kata benda dengan kata sifat na yang diikuti な. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson na-adjective-core-usage; checksum 0af4d17f1e25afdd26af1dfac63780216172a4884e26f71e9b781d20fac62158. [Katalog sumber](../SOURCES.md#source-153964d4170b736997a6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Noun Modifier",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Noun Modifier"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kata Sifat na Sebelum Kata Benda",
    "description": "Deskripsikan kata benda dengan kata sifat na yang diikuti な.",
    "grammar": {
      "meaning": "Deskripsikan kata benda dengan kata sifat na yang diikuti な."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:en](../SOURCES.md#source-dc1eeb7a5305f7dcb6e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_predicate: An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective. 話題は ＋ い形容詞（＋です）。 |
| [kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:id](../SOURCES.md#source-6f11b083d945cac6f374) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_predicate: An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective. 話題は ＋ い形容詞（＋です）。 |
| [kotobahub:lesson_content_blocks:e1508427-dbad-5d08-abb6-24dad756a372:en](../SOURCES.md#source-749b6193e3b2d2229412) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_predicate. Isi yang ditinjau: このりんごはおいしいです。 |
| [kotobahub:lesson_content_blocks:e1508427-dbad-5d08-abb6-24dad756a372:id](../SOURCES.md#source-f4e2d66392b7efe1e8f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_predicate. Isi yang ditinjau: このりんごはおいしいです。 |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en](../SOURCES.md#source-1083af55e0f5941b201b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id](../SOURCES.md#source-ab549ef05006012e4323) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en](../SOURCES.md#source-9356eae8c096e639dd4c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。 |
| [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:id](../SOURCES.md#source-db3960eda8df4bafd918) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。 |
| [kotobahub:skills:00c8e818-c2a4-5868-8236-1ee811a7b3d7:en](../SOURCES.md#source-c9d76742c855d5ef5fec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_yasui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 安い: cheap; inexpensive; calm. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:00c8e818-c2a4-5868-8236-1ee811a7b3d7:id](../SOURCES.md#source-0c990dcd5e4131f63791) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_yasui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 安い: cheap; inexpensive; calm. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:id](../SOURCES.md#source-6ce6775138c440209076) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e628b6e-c2f6-5b92-adbc-d1af639696b9:en](../SOURCES.md#source-0fee6c76b9c3952f2dcb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata いい: good; excellent; fine. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e628b6e-c2f6-5b92-adbc-d1af639696b9:id](../SOURCES.md#source-e88adb28b389cf2fcc64) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata いい: good; excellent; fine. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:id](../SOURCES.md#source-a5b8080f69c23417eca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48f8df1f-ed83-5fcf-9164-f3540eb6ae0b:en](../SOURCES.md#source-ec0f04361ec3c81caee6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ookii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 大きい: big; large; great. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48f8df1f-ed83-5fcf-9164-f3540eb6ae0b:id](../SOURCES.md#source-c301e5b9fc1cd214f63c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ookii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 大きい: big; large; great. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:id](../SOURCES.md#source-66ffc548c2c079c583cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en](../SOURCES.md#source-7b4fa92477ddadf75cc1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id](../SOURCES.md#source-9207fb36e3ddc98c68fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:en](../SOURCES.md#source-ee2de70e1585899de2d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Predicate: Describe a topic with an i-adjective at the end of a sentence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:id](../SOURCES.md#source-31f907627b68e43e0b8d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Predicate: Describe a topic with an i-adjective at the end of a sentence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8f392041-8552-523c-b88e-60ad574735ea:en](../SOURCES.md#source-5a532672bd806cbdc074) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_oishii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 美味しい: good(-tasting); nice; delicious. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8f392041-8552-523c-b88e-60ad574735ea:id](../SOURCES.md#source-d9639a8f540338dcb3b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_oishii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 美味しい: good(-tasting); nice; delicious. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:id](../SOURCES.md#source-567ee344001fde566168) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:id](../SOURCES.md#source-0f80aee2738809387bde) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d5958da6-5632-513c-ada8-be09d499e070:en](../SOURCES.md#source-f188fbcd5a4fa1c64e08) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_chiisai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 小さい: small; little; tiny. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d5958da6-5632-513c-ada8-be09d499e070:id](../SOURCES.md#source-185ace8a2e157bcc5c87) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_chiisai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 小さい: small; little; tiny. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ee3149d4-40d7-5315-a40e-84feec06b470:en](../SOURCES.md#source-4d080ce7ffb07c567e62) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_takai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 高い: high; tall; expensive. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ee3149d4-40d7-5315-a40e-84feec06b470:id](../SOURCES.md#source-afbc423003dd55c2a17f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_takai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 高い: high; tall; expensive. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:i-adjective-core-usage+na-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-091 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
