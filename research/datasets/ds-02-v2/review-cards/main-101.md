# main-101 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Family: lesson-family:na-adjective-core-usage. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Mengingat shizuka desu tanpa mampu membuat kalimat baru belum mendukung klaim produktif. Claims=[] sesuai note dan fokus remedial.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "title": "NA Adjective Predicate",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000202"
  },
  "note": "I remember seeing shizuka desu, but I do not know whether I could make a new sentence with another na-adjective. Start with an easy check."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Mengingat shizuka desu tanpa mampu membuat kalimat baru belum mendukung klaim produktif. Claims=[] sesuai note dan fokus remedial.",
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

34 sumber dari 4 chunk eligible; 18 gain positif dan 16 gain 0. V1: 2 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber EN, lesson na-adjective-core-usage; checksum b990910737f66388b0c51656acbe51754002052e895f51120967593f91c93036. [Katalog sumber](../SOURCES.md#source-ad9a488aabb46d4d4dd3).

```json
{
  "body": "<p>きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.</p>",
  "title": "きれい: pretty or clean"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber ID, lesson na-adjective-core-usage; checksum d0c5b99241ff8d62c8d55d0e79380bcbce2c81788e0be0d44fab9c3de546848b. [Katalog sumber](../SOURCES.md#source-b10486d370b492d50f25).

```json
{
  "body": "<p>きれい（綺麗） menjelaskan keindahan atau kebersihan: きれいな花 berarti ‘bunga yang cantik,’ sedangkan 部屋はきれいです dapat berarti ‘Kamarnya bersih.’ Meskipun bacaannya berakhir dengan い, kata ini termasuk kata sifat な: gunakan きれいな sebelum kata benda dan きれいです sebagai predikat sopan.</p>",
  "title": "きれい: cantik atau bersih"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber EN, lesson na-adjective-core-usage; checksum 8644c8998a5a50bf0036a22d8356b9ca580292ee8381f90cba17317a2a407948. [Katalog sumber](../SOURCES.md#source-9b88c559dff8192de327).

```json
{
  "body": "<p>有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’</p>",
  "title": "有名: famous"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber ID, lesson na-adjective-core-usage; checksum efcc40d8bd33e93f52ea72313b60e8c72b010b9456e2389d37763f6cfd1497c9. [Katalog sumber](../SOURCES.md#source-bc37c97c18cfe91ec37e).

```json
{
  "body": "<p>有名（ゆうめい） menjelaskan seseorang atau sesuatu yang dikenal banyak orang. 有名な店 berarti ‘toko yang terkenal.’ 店は有名です berarti ‘Toko itu terkenal.’</p>",
  "title": "有名: terkenal"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber EN, lesson na-adjective-core-usage; checksum ca2267c666ef40a7139a38610e034e0be9e3c1aa03dddfc27f97278aae99640e. [Katalog sumber](../SOURCES.md#source-ec37c28d95232bba9af6).

```json
{
  "body": "<p>元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.</p>",
  "title": "元気: healthy or energetic"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 248e8f27762415ff03fced0b726242302c7d7486e405d367ff42edec45b9e8a7. [Katalog sumber](../SOURCES.md#source-985f07dab4147b8274a3).

```json
{
  "body": "<p>元気（げんき） dapat menjelaskan seseorang yang sehat, lincah, atau bersemangat. 元気な子ども berarti ‘anak yang bersemangat.’ 子どもは元気です dapat menjelaskan bahwa anak itu sehat atau bersemangat, sesuai situasinya.</p>",
  "title": "元気: sehat atau bersemangat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Contoh 静かな部屋 versus 部屋は静かです menjelaskan kapan な digunakan dan kapan tidak. Teks 静か: quiet or peaceful: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson na-adjective-core-usage; checksum 75903c8ea4ef18feab01dc18ac835538075719c5eb00709b76eeb269de1f216c. [Katalog sumber](../SOURCES.md#source-054cdc346181ab016db5).

```json
{
  "body": "<p>静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.</p>",
  "title": "静か: quiet or peaceful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 静か: quiet or peaceful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.

Sumber ID, lesson na-adjective-core-usage; checksum c8f57a2a5baa7f538be99b4d41abd522ac608c9add5a9f8780910e6f38d8e703. [Katalog sumber](../SOURCES.md#source-5deabb1f5bddd08bb2fd).

```json
{
  "body": "<p>静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda.</p>",
  "title": "静か: tenang atau sunyi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber EN, lesson na-adjective-core-usage; checksum 9e0e3401500bff4e45703db1ba7c43bce99af2c101b08049dc1b35caf513aa5f. [Katalog sumber](../SOURCES.md#source-a2407b7883b0eae7e19a).

```json
{
  "body": "<p>便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.</p>",
  "title": "便利: convenient or useful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 7311db538719ce6c1f35f079199da2b71e93312acd9745e661b503841699e691. [Katalog sumber](../SOURCES.md#source-396bb470d53e5f1f41da).

```json
{
  "body": "<p>便利（べんり） menjelaskan sesuatu yang memudahkan pekerjaan atau kehidupan sehari-hari. 便利な道具 berarti ‘alat yang berguna,’ sedangkan この駅は便利です berarti ‘Stasiun ini praktis.’ Pilih ‘berguna’ atau ‘praktis’ sesuai situasinya.</p>",
  "title": "便利: praktis atau berguna"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson na-adjective-core-usage; checksum 61a0c48d85fcc9c8a1bf7e40816c5b49213febb9945e523a9bc85b64a6e511a1. [Katalog sumber](../SOURCES.md#source-1083af55e0f5941b201b).

```json
{
  "skillCode": "n5_na_adjective_predicate",
  "ALL": "<p>Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style.</p><p>話題は ＋ な形容詞の語幹 ＋ だ／です。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。

Sumber ID, lesson na-adjective-core-usage; checksum 8f08a1b6bbb7a48a2fe0ba888deb66b59671541756c176072ecfa89678fa81ac. [Katalog sumber](../SOURCES.md#source-ab549ef05006012e4323).

```json
{
  "skillCode": "n5_na_adjective_predicate",
  "ALL": "<p>Gunakan bentuk dasar kata sifat dengan です untuk pernyataan sopan: この町は静かです berarti ‘Kota ini tenang.’ Pernyataan biasa dengan だ adalah この町は静かだ. Jangan menambahkan な sebelum だ atau です. Dalam percakapan santai, bentuk dasar dapat berdiri sendiri; sertakan だ jika latihan meminta bentuk dengan だ.</p><p>話題は ＋ な形容詞の語幹 ＋ だ／です。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber EN, lesson na-adjective-core-usage; checksum a68eb2a7fb4d296e4d6ae54c601b53b1c3fb06a4466be68b0790a37faa3acffa. [Katalog sumber](../SOURCES.md#source-f3f41eb8c6bd2ecdabfc).

```json
{
  "body": "<p>Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.</p>",
  "title": "Describe people, places, and situations"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber ID, lesson na-adjective-core-usage; checksum 43f9e298ece3d466bbcdb8427a2c4ce9dfb579233823ab995488d75eaf351c23. [Katalog sumber](../SOURCES.md#source-cec269c3619249f5c9ba).

```json
{
  "body": "<p>Gunakan kata sifat な untuk menjelaskan seseorang atau sesuatu. Penghubungnya berubah sesuai posisinya: di akhir kalimat atau tepat sebelum kata benda.</p>",
  "title": "Menjelaskan orang, tempat, dan keadaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。

Sumber EN, lesson na-adjective-core-usage; checksum 8af6c9af12b52fd6a461c95573121afde8a24dbf03c5f748db44e83263180492. [Katalog sumber](../SOURCES.md#source-9356eae8c096e639dd4c).

```json
{
  "japaneseSentence": "<p>この駅は便利です。</p>",
  "translation": "<p>This station is convenient.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。

Sumber ID, lesson na-adjective-core-usage; checksum 24244e3e014d0d3e66458c356a84520a4d22f6b4e9dd62e03f51938ef5ed71da. [Katalog sumber](../SOURCES.md#source-db3960eda8df4bafd918).

```json
{
  "japaneseSentence": "<p>この駅は便利です。</p>",
  "translation": "<p>Stasiun ini praktis.</p>"
}
```

##### Gain 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a topic with a na-adjective followed by だ or です. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson na-adjective-core-usage; checksum ff9a493e692cc4c7b0d7a76d04ff6b98da2f8facdf882895ebc6aa2327911d5f. [Katalog sumber](../SOURCES.md#source-7b4fa92477ddadf75cc1).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Predicate",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Predicate"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "NA Adjective Predicate",
    "description": "Practice the na adjective predicate pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a topic with a na-adjective followed by だ or です."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_na_adjective_predicate: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson na-adjective-core-usage; checksum 816df922945d78f3d0ece33cd740272ca407e6837c3155caf5b346c117a8c98b. [Katalog sumber](../SOURCES.md#source-9207fb36e3ddc98c68fc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Predicate",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Predicate"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Predikat Kata Sifat na",
    "description": "Deskripsikan topik dengan kata sifat na yang diikuti だ atau です.",
    "grammar": {
      "meaning": "Deskripsikan topik dengan kata sifat na yang diikuti だ atau です."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en](../SOURCES.md#source-acf857dccd22feb6ba22) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 |
| [kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id](../SOURCES.md#source-dcc5ea631dcd5116f181) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 |
| [kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:en](../SOURCES.md#source-bfaacfa291109a889b86) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。 |
| [kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:id](../SOURCES.md#source-9a981214e1864c5e2c82) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。 |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:id](../SOURCES.md#source-6ce6775138c440209076) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:id](../SOURCES.md#source-a5b8080f69c23417eca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en](../SOURCES.md#source-ac752d20f179f0dbac12) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id](../SOURCES.md#source-153964d4170b736997a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:id](../SOURCES.md#source-66ffc548c2c079c583cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:id](../SOURCES.md#source-567ee344001fde566168) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:id](../SOURCES.md#source-0f80aee2738809387bde) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "title": "NA Adjective Predicate",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_predicate",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000203"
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
    "Mengingat shizuka desu tanpa mampu membuat kalimat baru belum mendukung klaim produktif. Claims=[] sesuai note dan fokus remedial.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "na-adjective-core-usage"
    ],
    "target_skill_codes": [
      "n5_na_adjective_predicate"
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

34 sumber dari 4 chunk eligible; 18 gain positif dan 16 gain 0. V1: 2 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber EN, lesson na-adjective-core-usage; checksum b990910737f66388b0c51656acbe51754002052e895f51120967593f91c93036. [Katalog sumber](../SOURCES.md#source-ad9a488aabb46d4d4dd3).

```json
{
  "body": "<p>きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.</p>",
  "title": "きれい: pretty or clean"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber ID, lesson na-adjective-core-usage; checksum d0c5b99241ff8d62c8d55d0e79380bcbce2c81788e0be0d44fab9c3de546848b. [Katalog sumber](../SOURCES.md#source-b10486d370b492d50f25).

```json
{
  "body": "<p>きれい（綺麗） menjelaskan keindahan atau kebersihan: きれいな花 berarti ‘bunga yang cantik,’ sedangkan 部屋はきれいです dapat berarti ‘Kamarnya bersih.’ Meskipun bacaannya berakhir dengan い, kata ini termasuk kata sifat な: gunakan きれいな sebelum kata benda dan きれいです sebagai predikat sopan.</p>",
  "title": "きれい: cantik atau bersih"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber EN, lesson na-adjective-core-usage; checksum 8644c8998a5a50bf0036a22d8356b9ca580292ee8381f90cba17317a2a407948. [Katalog sumber](../SOURCES.md#source-9b88c559dff8192de327).

```json
{
  "body": "<p>有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’</p>",
  "title": "有名: famous"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber ID, lesson na-adjective-core-usage; checksum efcc40d8bd33e93f52ea72313b60e8c72b010b9456e2389d37763f6cfd1497c9. [Katalog sumber](../SOURCES.md#source-bc37c97c18cfe91ec37e).

```json
{
  "body": "<p>有名（ゆうめい） menjelaskan seseorang atau sesuatu yang dikenal banyak orang. 有名な店 berarti ‘toko yang terkenal.’ 店は有名です berarti ‘Toko itu terkenal.’</p>",
  "title": "有名: terkenal"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber EN, lesson na-adjective-core-usage; checksum ca2267c666ef40a7139a38610e034e0be9e3c1aa03dddfc27f97278aae99640e. [Katalog sumber](../SOURCES.md#source-ec37c28d95232bba9af6).

```json
{
  "body": "<p>元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.</p>",
  "title": "元気: healthy or energetic"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:94638551-7080-523d-af75-0a4312964d51:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 元気: healthy or energetic. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 元気（げんき） can describe someone who is well, lively, or energetic. 元気な子ども means ‘an energetic child.’ 子どもは元気です can describe the child as well or energetic, depending on the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 248e8f27762415ff03fced0b726242302c7d7486e405d367ff42edec45b9e8a7. [Katalog sumber](../SOURCES.md#source-985f07dab4147b8274a3).

```json
{
  "body": "<p>元気（げんき） dapat menjelaskan seseorang yang sehat, lincah, atau bersemangat. 元気な子ども berarti ‘anak yang bersemangat.’ 子どもは元気です dapat menjelaskan bahwa anak itu sehat atau bersemangat, sesuai situasinya.</p>",
  "title": "元気: sehat atau bersemangat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Contoh 静かな部屋 versus 部屋は静かです menjelaskan kapan な digunakan dan kapan tidak. Teks 静か: quiet or peaceful: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson na-adjective-core-usage; checksum 75903c8ea4ef18feab01dc18ac835538075719c5eb00709b76eeb269de1f216c. [Katalog sumber](../SOURCES.md#source-054cdc346181ab016db5).

```json
{
  "body": "<p>静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.</p>",
  "title": "静か: quiet or peaceful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 静か: quiet or peaceful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.

Sumber ID, lesson na-adjective-core-usage; checksum c8f57a2a5baa7f538be99b4d41abd522ac608c9add5a9f8780910e6f38d8e703. [Katalog sumber](../SOURCES.md#source-5deabb1f5bddd08bb2fd).

```json
{
  "body": "<p>静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda.</p>",
  "title": "静か: tenang atau sunyi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber EN, lesson na-adjective-core-usage; checksum 9e0e3401500bff4e45703db1ba7c43bce99af2c101b08049dc1b35caf513aa5f. [Katalog sumber](../SOURCES.md#source-a2407b7883b0eae7e19a).

```json
{
  "body": "<p>便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.</p>",
  "title": "便利: convenient or useful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber ID, lesson na-adjective-core-usage; checksum 7311db538719ce6c1f35f079199da2b71e93312acd9745e661b503841699e691. [Katalog sumber](../SOURCES.md#source-396bb470d53e5f1f41da).

```json
{
  "body": "<p>便利（べんり） menjelaskan sesuatu yang memudahkan pekerjaan atau kehidupan sehari-hari. 便利な道具 berarti ‘alat yang berguna,’ sedangkan この駅は便利です berarti ‘Stasiun ini praktis.’ Pilih ‘berguna’ atau ‘praktis’ sesuai situasinya.</p>",
  "title": "便利: praktis atau berguna"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson na-adjective-core-usage; checksum 61a0c48d85fcc9c8a1bf7e40816c5b49213febb9945e523a9bc85b64a6e511a1. [Katalog sumber](../SOURCES.md#source-1083af55e0f5941b201b).

```json
{
  "skillCode": "n5_na_adjective_predicate",
  "ALL": "<p>Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style.</p><p>話題は ＋ な形容詞の語幹 ＋ だ／です。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。

Sumber ID, lesson na-adjective-core-usage; checksum 8f08a1b6bbb7a48a2fe0ba888deb66b59671541756c176072ecfa89678fa81ac. [Katalog sumber](../SOURCES.md#source-ab549ef05006012e4323).

```json
{
  "skillCode": "n5_na_adjective_predicate",
  "ALL": "<p>Gunakan bentuk dasar kata sifat dengan です untuk pernyataan sopan: この町は静かです berarti ‘Kota ini tenang.’ Pernyataan biasa dengan だ adalah この町は静かだ. Jangan menambahkan な sebelum だ atau です. Dalam percakapan santai, bentuk dasar dapat berdiri sendiri; sertakan だ jika latihan meminta bentuk dengan だ.</p><p>話題は ＋ な形容詞の語幹 ＋ だ／です。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber EN, lesson na-adjective-core-usage; checksum a68eb2a7fb4d296e4d6ae54c601b53b1c3fb06a4466be68b0790a37faa3acffa. [Katalog sumber](../SOURCES.md#source-f3f41eb8c6bd2ecdabfc).

```json
{
  "body": "<p>Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.</p>",
  "title": "Describe people, places, and situations"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efbecb2e-5439-527b-bf1e-c437908901e6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Describe people, places, and situations. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: Use a な-adjective to describe someone or something. The connection changes with its position: at the end of a sentence or directly before a noun.

Sumber ID, lesson na-adjective-core-usage; checksum 43f9e298ece3d466bbcdb8427a2c4ce9dfb579233823ab995488d75eaf351c23. [Katalog sumber](../SOURCES.md#source-cec269c3619249f5c9ba).

```json
{
  "body": "<p>Gunakan kata sifat な untuk menjelaskan seseorang atau sesuatu. Penghubungnya berubah sesuai posisinya: di akhir kalimat atau tepat sebelum kata benda.</p>",
  "title": "Menjelaskan orang, tempat, dan keadaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。

Sumber EN, lesson na-adjective-core-usage; checksum 8af6c9af12b52fd6a461c95573121afde8a24dbf03c5f748db44e83263180492. [Katalog sumber](../SOURCES.md#source-9356eae8c096e639dd4c).

```json
{
  "japaneseSentence": "<p>この駅は便利です。</p>",
  "translation": "<p>This station is convenient.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。

Sumber ID, lesson na-adjective-core-usage; checksum 24244e3e014d0d3e66458c356a84520a4d22f6b4e9dd62e03f51938ef5ed71da. [Katalog sumber](../SOURCES.md#source-db3960eda8df4bafd918).

```json
{
  "japaneseSentence": "<p>この駅は便利です。</p>",
  "translation": "<p>Stasiun ini praktis.</p>"
}
```

##### Gain 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a topic with a na-adjective followed by だ or です. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson na-adjective-core-usage; checksum ff9a493e692cc4c7b0d7a76d04ff6b98da2f8facdf882895ebc6aa2327911d5f. [Katalog sumber](../SOURCES.md#source-7b4fa92477ddadf75cc1).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Predicate",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Predicate"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "NA Adjective Predicate",
    "description": "Practice the na adjective predicate pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a topic with a na-adjective followed by だ or です."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_na_adjective_predicate: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson na-adjective-core-usage; checksum 816df922945d78f3d0ece33cd740272ca407e6837c3155caf5b346c117a8c98b. [Katalog sumber](../SOURCES.md#source-9207fb36e3ddc98c68fc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "NA Adjective Predicate",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "NA Adjective Predicate"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Predikat Kata Sifat na",
    "description": "Deskripsikan topik dengan kata sifat na yang diikuti だ atau です.",
    "grammar": {
      "meaning": "Deskripsikan topik dengan kata sifat na yang diikuti だ atau です."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en](../SOURCES.md#source-acf857dccd22feb6ba22) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 |
| [kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id](../SOURCES.md#source-dcc5ea631dcd5116f181) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 |
| [kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:en](../SOURCES.md#source-bfaacfa291109a889b86) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。 |
| [kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:id](../SOURCES.md#source-9a981214e1864c5e2c82) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。 |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:id](../SOURCES.md#source-6ce6775138c440209076) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:id](../SOURCES.md#source-a5b8080f69c23417eca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en](../SOURCES.md#source-ac752d20f179f0dbac12) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id](../SOURCES.md#source-153964d4170b736997a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:id](../SOURCES.md#source-66ffc548c2c079c583cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:id](../SOURCES.md#source-567ee344001fde566168) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:id](../SOURCES.md#source-0f80aee2738809387bde) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-021/022 (v1–v4) juga membatasi klaim dari pengenalan/negasi penguasaan; kasus ini memakai kebingungan bentuk yang berbeda. Pola penalaran penolakan klaim serupa, sehingga jangan mengklaim independensi dari kemiripan template saja. Family lesson-family:na-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-101 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
