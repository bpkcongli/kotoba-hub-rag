# main-096 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/en.

Family: lesson-family:ability-and-potential. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

ことができる dapat dikuasai tanpa konjugasi potensial. Klaim hanya koto_ga_dekiru dan fokus weak potential sesuai snapshot.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Koto GA Dekiru",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_potential_form",
        "title": "Potential Form",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_potential_form"
    ],
    "masteredSkillCodes": [
      "n4_koto_ga_dekiru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_potential_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000192"
  },
  "note": "I can express ability with dictionary-form verbs and koto ga dekiru. I still make mistakes changing the verb into its potential form. Concentrate on that conjugation."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "ことができる dapat dikuasai tanpa konjugasi potensial. Klaim hanya koto_ga_dekiru dan fokus weak potential sesuai snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_koto_ga_dekiru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

41 sumber dari 5 chunk eligible; 22 gain positif dan 19 gain 0. V1: 4 judgment; v2: 41. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1d5ee6ee-b725-5ce5-b26a-69299d47d6b3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 今日は来られません。

Sumber EN, lesson ability-and-potential; checksum 76874dbf3bfbcc732687ca24ff0623c3416b7d725da3ecb1bf871fd51e23e7a2. [Katalog sumber](../SOURCES.md#source-b4eec1fab651f5e39db2).

```json
{
  "japaneseSentence": "<p>今日は来られません。</p>",
  "translation": "<p>I cannot come today.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1d5ee6ee-b725-5ce5-b26a-69299d47d6b3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 今日は来られません。

Sumber ID, lesson ability-and-potential; checksum 5655c8d457780c8cae7a069fd0fbe833a9fd5f599978e7f28d6f239aa63f6e38. [Katalog sumber](../SOURCES.md#source-a2e83e0a4cf464c09839).

```json
{
  "japaneseSentence": "<p>今日は来られません。</p>",
  "translation": "<p>Saya tidak bisa datang hari ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2b75bb85-a239-5b29-8a8b-db62e02cada6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form, n4_koto_ga_dekiru: What you can do. Uraian membahas n4_potential_form, n4_koto_ga_dekiru. Isi yang ditinjau: Describe what someone can do, then talk about skills and interests. Practise potential verb forms and ことができる, and learn words for being skilled, finding something difficult, feeling proud, and having a hobby.

Sumber EN, lesson ability-and-potential; checksum e85d2d31f474581cb8453f74d22120d568f6902b49199984c2081032b3a017e0. [Katalog sumber](../SOURCES.md#source-af5921c3d4fc15bb40b6).

```json
{
  "body": "<p>Describe what someone can do, then talk about skills and interests. Practise potential verb forms and ことができる, and learn words for being skilled, finding something difficult, feeling proud, and having a hobby.</p>",
  "title": "What you can do"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2b75bb85-a239-5b29-8a8b-db62e02cada6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form, n4_koto_ga_dekiru: What you can do. Uraian membahas n4_potential_form, n4_koto_ga_dekiru. Isi yang ditinjau: Describe what someone can do, then talk about skills and interests. Practise potential verb forms and ことができる, and learn words for being skilled, finding something difficult, feeling proud, and having a hobby.

Sumber ID, lesson ability-and-potential; checksum 326b8adafda96b799b1769c7cc84061bc6c99838b6c733df03e171183f4e11b1. [Katalog sumber](../SOURCES.md#source-931e69344900916dbae9).

```json
{
  "body": "<p>Jelaskan apa yang dapat dilakukan seseorang, lalu bicarakan kemampuan dan minat. Latih bentuk potensial kata kerja dan ことができる, serta pelajari kata untuk menyatakan kemahiran, kesulitan, rasa bangga, dan hobi.</p>",
  "title": "Apa yang bisa kamu lakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2bd4fbc0-415e-5606-bc0a-fb244b267e35:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan verba bentuk kamus + ことができる dan perubahan tense/negasi pada できる. Teks Another way to express ability: Dictionary-form verb + ことができる is another way to say that someone can do an action. Keep the verb in its dictionary form and change できる for tense, politeness, or negation: 書くことができます, 書くことができません. This construction uses こと, not の. An activity noun can also appear directly before ができる, as in 料理ができます. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ability-and-potential; checksum 69149dd2de7a9c0f7c05e8968b2bc70d68c417d5ff9b64bbc59bc4d89286e19d. [Katalog sumber](../SOURCES.md#source-74ede75edc87b15a558b).

```json
{
  "body": "<p>Dictionary-form verb + ことができる is another way to say that someone can do an action. Keep the verb in its dictionary form and change できる for tense, politeness, or negation: 書くことができます, 書くことができません. This construction uses こと, not の. An activity noun can also appear directly before ができる, as in 料理ができます.</p>",
  "title": "Another way to express ability"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2bd4fbc0-415e-5606-bc0a-fb244b267e35:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Another way to express ability. Uraian membahas n4_koto_ga_dekiru. Isi yang ditinjau: Dictionary-form verb + ことができる is another way to say that someone can do an action. Keep the verb in its dictionary form and change できる for tense, politeness, or negation: 書くことができます, 書くことができません. This construction uses こと, not の. An activity noun can also appear directly before ができる, as in 料理ができます.

Sumber ID, lesson ability-and-potential; checksum cc2568a802a1c6b01f61e8ce1d8e167d62d5f7ceac0cdcdacb4f62290a064428. [Katalog sumber](../SOURCES.md#source-93580b2237ce9134bbc7).

```json
{
  "body": "<p>Kata kerja bentuk kamus + ことができる adalah cara lain untuk menyatakan kemampuan melakukan tindakan. Pertahankan kata kerja dalam bentuk kamus, lalu ubah できる sesuai waktu, kesopanan, atau negasi: 書くことができます, 書くことができません. Pola ini menggunakan こと, bukan の. Nomina kegiatan juga dapat langsung diikuti ができる, seperti 料理ができます.</p>",
  "title": "Cara lain menyatakan kemampuan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6665939a-bb64-5c34-a44e-cbfcfaa6991c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan konjugasi potensial, bentuk tidak beraturan, serta が/を pada objek kemampuan. Teks Make a potential verb: A potential verb expresses being able to do an action. For ichidan verbs, replace the final る with られる: 食べる → 食べられる. For godan verbs, change the final sound to the e-row and add る: 読む → 読める, 話す → 話せる. The irregular forms are する → できる and 来る → 来られる（こられる）. Potential verbs then conjugate like ichidan verbs: 読める → 読めない → 読めます. Both が and を can mark what you can do with a potential verb; the examples here use が. Use が with standalone できる, as in 料理ができる. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ability-and-potential; checksum d93c66b59221c7b71aa03679a337f1c37a011c7256ed6c7863b680e4ba302497. [Katalog sumber](../SOURCES.md#source-09031e300046bbf03711).

```json
{
  "body": "<p>A potential verb expresses being able to do an action. For ichidan verbs, replace the final る with られる: 食べる → 食べられる. For godan verbs, change the final sound to the e-row and add る: 読む → 読める, 話す → 話せる. The irregular forms are する → できる and 来る → 来られる（こられる）. Potential verbs then conjugate like ichidan verbs: 読める → 読めない → 読めます. Both が and を can mark what you can do with a potential verb; the examples here use が. Use が with standalone できる, as in 料理ができる.</p>",
  "title": "Make a potential verb"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6665939a-bb64-5c34-a44e-cbfcfaa6991c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Make a potential verb. Uraian membahas n4_potential_form. Isi yang ditinjau: A potential verb expresses being able to do an action. For ichidan verbs, replace the final る with られる: 食べる → 食べられる. For godan verbs, change the final sound to the e-row and add る: 読む → 読める, 話す → 話せる. The irregular forms are する → できる and 来る → 来られる（こられる）. Potential verbs then conjugate like ichidan verbs: 読める → 読めない → 読めます. Both が and を can mark what you can do with a potential verb; the examples here use が. Use が with standalone できる, as in 料理ができる.

Sumber ID, lesson ability-and-potential; checksum fe2326ad274fca4b756ebcb02c3c3c488bbd97821d27f5fa3bea575c77e4b571. [Katalog sumber](../SOURCES.md#source-99711a012cbcb307ab57).

```json
{
  "body": "<p>Kata kerja potensial menyatakan kemampuan melakukan suatu tindakan. Untuk kata kerja ichidan, ganti る terakhir dengan られる: 食べる → 食べられる. Untuk kata kerja godan, ubah bunyi terakhir ke baris e lalu tambahkan る: 読む → 読める, 話す → 話せる. Bentuk tidak beraturannya adalah する → できる dan 来る → 来られる（こられる）. Selanjutnya, kata kerja potensial berkonjugasi seperti kata kerja ichidan: 読める → 読めない → 読めます. Baik が maupun を dapat menandai hal yang bisa dilakukan dengan kata kerja potensial; contoh di sini memakai が. Gunakan が dengan できる yang berdiri sendiri, seperti 料理ができる.</p>",
  "title": "Membentuk kata kerja potensial"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8127d8df-b86a-5538-a101-3efe14d3fe92:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Contoh Jepang memperagakan n4_koto_ga_dekiru. Isi yang ditinjau: 私は日本語でメールを書くことができます。

Sumber EN, lesson ability-and-potential; checksum ea4690b313b27b917e97838cabdd36bbde5d42cdc12cf65088d1936a29396679. [Katalog sumber](../SOURCES.md#source-9b1e08f498d1bbff3625).

```json
{
  "japaneseSentence": "<p>私は日本語でメールを書くことができます。</p>",
  "translation": "<p>I can write emails in Japanese.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8127d8df-b86a-5538-a101-3efe14d3fe92:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Contoh Jepang memperagakan n4_koto_ga_dekiru. Isi yang ditinjau: 私は日本語でメールを書くことができます。

Sumber ID, lesson ability-and-potential; checksum 4d620c9c6ef608f160eda55e1bd70977b0ecaba2c33a7091414f6bf892f66714. [Katalog sumber](../SOURCES.md#source-b3e21e75f140bbfcb73f).

```json
{
  "japaneseSentence": "<p>私は日本語でメールを書くことができます。</p>",
  "translation": "<p>Saya bisa menulis surel dalam bahasa Jepang.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b83172de-ef19-5810-9420-8ec42044d51c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 私はこの漢字が読めます。

Sumber EN, lesson ability-and-potential; checksum 755c06682cab45a2fb57c081f498b8715855c45c52984e57a6117dce27b8ca8c. [Katalog sumber](../SOURCES.md#source-58c98af72343990603eb).

```json
{
  "japaneseSentence": "<p>私はこの漢字が読めます。</p>",
  "translation": "<p>I can read this kanji.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b83172de-ef19-5810-9420-8ec42044d51c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 私はこの漢字が読めます。

Sumber ID, lesson ability-and-potential; checksum 07ab101827f38f402a6f0b76bdb76124c8f3b1b14ef13f0c73454b11825c1371. [Katalog sumber](../SOURCES.md#source-17780ba05baa2ce47402).

```json
{
  "japaneseSentence": "<p>私はこの漢字が読めます。</p>",
  "translation": "<p>Saya bisa membaca kanji ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ability-and-potential; checksum 2c57f88bfb9b1a384df5de94839ecc5ef24fdc5774d26818d2d69fc39f3f407b. [Katalog sumber](../SOURCES.md#source-f2bfd086b2167fd21e25).

```json
{
  "skillCode": "n4_koto_ga_dekiru",
  "ALL": "<p>Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Aturan bentuk untuk n4_koto_ga_dekiru: Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる.

Sumber ID, lesson ability-and-potential; checksum 0c0d1ea1edcaff94672afec1e19f17bd9e9ea93adcb1a5fe7d01aa710547a1df. [Katalog sumber](../SOURCES.md#source-e9fa12c065078ce412c3).

```json
{
  "skillCode": "n4_koto_ga_dekiru",
  "ALL": "<p>Kata kerja bentuk kamus + ことができる. Bentuk sopan: 書くことができます. Negatif sopan: 書くことができません. Nomina kegiatan + ができる: 料理ができる.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d8aafeab-d472-5a2d-b03b-1ee50e54fb0d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ability-and-potential; checksum 8b4cb74b8e1a1be3f771a09f70f91365e0a1b699c1f61921a1191c8a0c5b042a. [Katalog sumber](../SOURCES.md#source-6087132dc1b180d60a8f).

```json
{
  "skillCode": "n4_potential_form",
  "ALL": "<p>Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d8aafeab-d472-5a2d-b03b-1ee50e54fb0d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Aturan bentuk untuk n4_potential_form: Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech.

Sumber ID, lesson ability-and-potential; checksum d71173df6a57f25d2efea7e9716968a9b598b78227df7c7df9520d26b9ce0dd2. [Katalog sumber](../SOURCES.md#source-0e0e37964e12d663a93d).

```json
{
  "skillCode": "n4_potential_form",
  "ALL": "<p>Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; tidak beraturan: する → できる, 来る → こられる. Bentuk biasa: 読める / 読めない. Bentuk sopan: 読めます / 読めません / 読めませんでした. Gunakan bentuk lengkap られる dalam latihan ini; bentuk singkat seperti 食べれる muncul dalam percakapan kasual.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ff8cb0e0-eb8a-58e7-be6f-c8ba23f4c8ec:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Being skilled: 上手. Uraian membahas n4_potential_form. Isi yang ditinjau: 上手（じょうず）means skilled or proficient. Use an activity + が上手です to say that someone does it well. 上手 describes skill, whereas a potential verb simply says that the action is possible.

Sumber EN, lesson ability-and-potential; checksum 06a1098f3844cd2ee8dabff88d63ab8d3241235c3cf6a0ea8f11c329390ac865. [Katalog sumber](../SOURCES.md#source-16b95aed0daf74b3e05d).

```json
{
  "body": "<p>上手（じょうず）means skilled or proficient. Use an activity + が上手です to say that someone does it well. 上手 describes skill, whereas a potential verb simply says that the action is possible.</p>",
  "title": "Being skilled: 上手"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ff8cb0e0-eb8a-58e7-be6f-c8ba23f4c8ec:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Being skilled: 上手. Uraian membahas n4_potential_form. Isi yang ditinjau: 上手（じょうず）means skilled or proficient. Use an activity + が上手です to say that someone does it well. 上手 describes skill, whereas a potential verb simply says that the action is possible.

Sumber ID, lesson ability-and-potential; checksum 7d5eff60969328d1f201ca38afbb78dbea7ad748d0db512a7ca9d523c93110eb. [Katalog sumber](../SOURCES.md#source-7357be75d08b019bbb70).

```json
{
  "body": "<p>上手（じょうず）berarti mahir atau terampil. Gunakan kegiatan + が上手です untuk menyatakan bahwa seseorang melakukannya dengan baik. 上手 menjelaskan tingkat kemahiran, sedangkan kata kerja potensial hanya menyatakan bahwa tindakan tersebut dapat dilakukan.</p>",
  "title": "Kemahiran: 上手"
}
```

##### Gain 2: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use a dictionary-form verb followed by ことができる to express ability or possibility. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ability-and-potential; checksum 598a31a3d1068d2a12d96b6a34fd4814aefa5533f9b13dd13ce0dd2539a8d77f. [Katalog sumber](../SOURCES.md#source-65f18a1cac91853b9767).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Koto GA Dekiru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Koto GA Dekiru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Koto GA Dekiru",
    "description": "Practice the koto ga dekiru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Use a dictionary-form verb followed by ことができる to express ability or possibility."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_koto_ga_dekiru: Definisi skill Koto GA Dekiru: Use a dictionary-form verb followed by ことができる to express ability or possibility.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ability-and-potential; checksum 256ef636e0d6a20bca9b294150de93e8df139e6242ac82383837a8ed8756487c. [Katalog sumber](../SOURCES.md#source-8f17c5337ba242f84261).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Koto GA Dekiru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Koto GA Dekiru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kemampuan dengan ことができる",
    "description": "Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan.",
    "grammar": {
      "meaning": "Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:e755a88e-6c78-5c96-9337-486e6da43760:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Say that someone can do an action by changing the verb to its potential form. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ability-and-potential; checksum 5387cd64cd0fc71a9f0a1d11503654f48240335d2cfc297f77e01c62c3b11b41. [Katalog sumber](../SOURCES.md#source-0a1f28e79f72829065bf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Potential Form",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Potential Form"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Potential Form",
    "description": "Practice the potential form pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Say that someone can do an action by changing the verb to its potential form."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:e755a88e-6c78-5c96-9337-486e6da43760:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_potential_form: Definisi skill Potential Form: Say that someone can do an action by changing the verb to its potential form.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ability-and-potential; checksum 998a1d70389cdf96903c9b21604c5c4091583bd66e43daaed32b1126d8861f9d. [Katalog sumber](../SOURCES.md#source-2d6ea9b445c9425d7e27).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Potential Form",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Potential Form"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Bentuk Potensial",
    "description": "Nyatakan bahwa seseorang dapat melakukan tindakan dengan mengubah kata kerjanya ke bentuk potensial.",
    "grammar": {
      "meaning": "Nyatakan bahwa seseorang dapat melakukan tindakan dengan mengubah kata kerjanya ke bentuk potensial."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:23eebf25-7fae-5f21-9395-46bc10ae13b8:en](../SOURCES.md#source-8d9c1c2b40cb3da3aa9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私の趣味は読書です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:23eebf25-7fae-5f21-9395-46bc10ae13b8:id](../SOURCES.md#source-98218e3061a32e845403) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私の趣味は読書です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:33fc1912-97c9-5ab4-83df-dab9f17103f7:en](../SOURCES.md#source-8135f7441354b4f1fad6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: 弟は得意な顔で賞状を見せました。 |
| [kotobahub:lesson_content_blocks:33fc1912-97c9-5ab4-83df-dab9f17103f7:id](../SOURCES.md#source-b0d79db6e6458adf2fdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: 弟は得意な顔で賞状を見せました。 |
| [kotobahub:lesson_content_blocks:a48decdb-1038-5dbd-8a86-a01d0eba546b:en](../SOURCES.md#source-4f52d0ca3559e2411a6e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Feeling proud: 得意. Uraian membahas n5_na_adjective_noun_modifier. Isi yang ditinjau: 得意（とくい）can express pride or satisfaction after an achievement. 得意な顔 describes a proud, pleased look. Here, な connects 得意 to the noun 顔. 賞状 means a certificate of achievement. |
| [kotobahub:lesson_content_blocks:a48decdb-1038-5dbd-8a86-a01d0eba546b:id](../SOURCES.md#source-2daea98d92ae6a1e8e87) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Feeling proud: 得意. Uraian membahas n5_na_adjective_noun_modifier. Isi yang ditinjau: 得意（とくい）can express pride or satisfaction after an achievement. 得意な顔 describes a proud, pleased look. Here, な connects 得意 to the noun 顔. 賞状 means a certificate of achievement. |
| [kotobahub:lesson_content_blocks:a54c6e50-6ecd-5f10-86c5-e32ebfd57b9b:en](../SOURCES.md#source-f4ce449e3f06b280e237) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は歌が苦手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a54c6e50-6ecd-5f10-86c5-e32ebfd57b9b:id](../SOURCES.md#source-158556dae55105fb1920) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は歌が苦手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c63db895-5a60-563b-bd68-2586c1e5f38e:en](../SOURCES.md#source-b0a1bb3bdbdae43b3eb0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Finding something difficult: 苦手. Penjelasan makna/pemakaian kosakata: 苦手（にがて）can describe something you are not good at. An activity + が苦手です identifies the activity you find difficult. It does not necessarily mean that you cannot do it at all. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c63db895-5a60-563b-bd68-2586c1e5f38e:id](../SOURCES.md#source-d98bbe9b1d6c729161d6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Finding something difficult: 苦手. Penjelasan makna/pemakaian kosakata: 苦手（にがて）can describe something you are not good at. An activity + が苦手です identifies the activity you find difficult. It does not necessarily mean that you cannot do it at all. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:dd1a9b8e-6087-5370-a0f3-92f7fe7e2315:en](../SOURCES.md#source-2bf1e571e4517875a65a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Talking about hobbies: 趣味. Penjelasan makna/pemakaian kosakata: 趣味（しゅみ）means a hobby or pastime. Use 趣味は〜です to name something you enjoy doing in your free time. A hobby tells us about an interest; it does not by itself say how skilled the person is. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:dd1a9b8e-6087-5370-a0f3-92f7fe7e2315:id](../SOURCES.md#source-ddd3cbb3930b17263937) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Talking about hobbies: 趣味. Penjelasan makna/pemakaian kosakata: 趣味（しゅみ）means a hobby or pastime. Use 趣味は〜です to name something you enjoy doing in your free time. A hobby tells us about an interest; it does not by itself say how skilled the person is. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:df9a5ed9-a19e-5ee9-bd73-f5841886d0b8:en](../SOURCES.md#source-2233a2d4f6b252df4b23) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 兄は料理が上手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:df9a5ed9-a19e-5ee9-bd73-f5841886d0b8:id](../SOURCES.md#source-db4d872d0e833b4404b6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 兄は料理が上手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:skills:35fec8ee-1e76-503a-b2c7-55e580adc34a:en](../SOURCES.md#source-007f5ba39f7dd0843ab6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_nigate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 苦手: poor (at); weak (in); not very good (at). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:35fec8ee-1e76-503a-b2c7-55e580adc34a:id](../SOURCES.md#source-5435c164027d22bd3117) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_nigate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 苦手: poor (at); weak (in); not very good (at). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6b8abdc4-8944-53ec-91a3-69f602894268:en](../SOURCES.md#source-0c9e9ed835e362f871fe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_tokui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 得意: satisfaction; pride; triumph. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ec4c4e9-552a-5910-8464-f367b0b81282:en](../SOURCES.md#source-6585a2628304c982ac67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_shumi, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 趣味: hobby; pastime; tastes. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:eb3a3661-bdae-55ba-8761-ac3523ed5d06:en](../SOURCES.md#source-ed4ee197469dd1d8b252) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上手: skillful; skilled; proficient. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_koto_ga_dekiru",
        "title": "Koto GA Dekiru",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_potential_form",
        "title": "Potential Form",
        "lessonSlug": "ability-and-potential",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_potential_form"
    ],
    "masteredSkillCodes": [
      "n4_koto_ga_dekiru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_potential_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ability-and-potential",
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
    "requestId": "91000000-0000-4000-8000-000000000193"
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
    "ことができる dapat dikuasai tanpa konjugasi potensial. Klaim hanya koto_ga_dekiru dan fokus weak potential sesuai snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "ability-and-potential"
    ],
    "target_skill_codes": [
      "n4_potential_form"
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

41 sumber dari 5 chunk eligible; 22 gain positif dan 19 gain 0. V1: 4 judgment; v2: 41. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1d5ee6ee-b725-5ce5-b26a-69299d47d6b3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 今日は来られません。

Sumber EN, lesson ability-and-potential; checksum 76874dbf3bfbcc732687ca24ff0623c3416b7d725da3ecb1bf871fd51e23e7a2. [Katalog sumber](../SOURCES.md#source-b4eec1fab651f5e39db2).

```json
{
  "japaneseSentence": "<p>今日は来られません。</p>",
  "translation": "<p>I cannot come today.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1d5ee6ee-b725-5ce5-b26a-69299d47d6b3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 今日は来られません。

Sumber ID, lesson ability-and-potential; checksum 5655c8d457780c8cae7a069fd0fbe833a9fd5f599978e7f28d6f239aa63f6e38. [Katalog sumber](../SOURCES.md#source-a2e83e0a4cf464c09839).

```json
{
  "japaneseSentence": "<p>今日は来られません。</p>",
  "translation": "<p>Saya tidak bisa datang hari ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2b75bb85-a239-5b29-8a8b-db62e02cada6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form, n4_koto_ga_dekiru: What you can do. Uraian membahas n4_potential_form, n4_koto_ga_dekiru. Isi yang ditinjau: Describe what someone can do, then talk about skills and interests. Practise potential verb forms and ことができる, and learn words for being skilled, finding something difficult, feeling proud, and having a hobby.

Sumber EN, lesson ability-and-potential; checksum e85d2d31f474581cb8453f74d22120d568f6902b49199984c2081032b3a017e0. [Katalog sumber](../SOURCES.md#source-af5921c3d4fc15bb40b6).

```json
{
  "body": "<p>Describe what someone can do, then talk about skills and interests. Practise potential verb forms and ことができる, and learn words for being skilled, finding something difficult, feeling proud, and having a hobby.</p>",
  "title": "What you can do"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2b75bb85-a239-5b29-8a8b-db62e02cada6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form, n4_koto_ga_dekiru: What you can do. Uraian membahas n4_potential_form, n4_koto_ga_dekiru. Isi yang ditinjau: Describe what someone can do, then talk about skills and interests. Practise potential verb forms and ことができる, and learn words for being skilled, finding something difficult, feeling proud, and having a hobby.

Sumber ID, lesson ability-and-potential; checksum 326b8adafda96b799b1769c7cc84061bc6c99838b6c733df03e171183f4e11b1. [Katalog sumber](../SOURCES.md#source-931e69344900916dbae9).

```json
{
  "body": "<p>Jelaskan apa yang dapat dilakukan seseorang, lalu bicarakan kemampuan dan minat. Latih bentuk potensial kata kerja dan ことができる, serta pelajari kata untuk menyatakan kemahiran, kesulitan, rasa bangga, dan hobi.</p>",
  "title": "Apa yang bisa kamu lakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2bd4fbc0-415e-5606-bc0a-fb244b267e35:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan verba bentuk kamus + ことができる dan perubahan tense/negasi pada できる. Teks Another way to express ability: Dictionary-form verb + ことができる is another way to say that someone can do an action. Keep the verb in its dictionary form and change できる for tense, politeness, or negation: 書くことができます, 書くことができません. This construction uses こと, not の. An activity noun can also appear directly before ができる, as in 料理ができます. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ability-and-potential; checksum 69149dd2de7a9c0f7c05e8968b2bc70d68c417d5ff9b64bbc59bc4d89286e19d. [Katalog sumber](../SOURCES.md#source-74ede75edc87b15a558b).

```json
{
  "body": "<p>Dictionary-form verb + ことができる is another way to say that someone can do an action. Keep the verb in its dictionary form and change できる for tense, politeness, or negation: 書くことができます, 書くことができません. This construction uses こと, not の. An activity noun can also appear directly before ができる, as in 料理ができます.</p>",
  "title": "Another way to express ability"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2bd4fbc0-415e-5606-bc0a-fb244b267e35:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Another way to express ability. Uraian membahas n4_koto_ga_dekiru. Isi yang ditinjau: Dictionary-form verb + ことができる is another way to say that someone can do an action. Keep the verb in its dictionary form and change できる for tense, politeness, or negation: 書くことができます, 書くことができません. This construction uses こと, not の. An activity noun can also appear directly before ができる, as in 料理ができます.

Sumber ID, lesson ability-and-potential; checksum cc2568a802a1c6b01f61e8ce1d8e167d62d5f7ceac0cdcdacb4f62290a064428. [Katalog sumber](../SOURCES.md#source-93580b2237ce9134bbc7).

```json
{
  "body": "<p>Kata kerja bentuk kamus + ことができる adalah cara lain untuk menyatakan kemampuan melakukan tindakan. Pertahankan kata kerja dalam bentuk kamus, lalu ubah できる sesuai waktu, kesopanan, atau negasi: 書くことができます, 書くことができません. Pola ini menggunakan こと, bukan の. Nomina kegiatan juga dapat langsung diikuti ができる, seperti 料理ができます.</p>",
  "title": "Cara lain menyatakan kemampuan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6665939a-bb64-5c34-a44e-cbfcfaa6991c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan konjugasi potensial, bentuk tidak beraturan, serta が/を pada objek kemampuan. Teks Make a potential verb: A potential verb expresses being able to do an action. For ichidan verbs, replace the final る with られる: 食べる → 食べられる. For godan verbs, change the final sound to the e-row and add る: 読む → 読める, 話す → 話せる. The irregular forms are する → できる and 来る → 来られる（こられる）. Potential verbs then conjugate like ichidan verbs: 読める → 読めない → 読めます. Both が and を can mark what you can do with a potential verb; the examples here use が. Use が with standalone できる, as in 料理ができる. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ability-and-potential; checksum d93c66b59221c7b71aa03679a337f1c37a011c7256ed6c7863b680e4ba302497. [Katalog sumber](../SOURCES.md#source-09031e300046bbf03711).

```json
{
  "body": "<p>A potential verb expresses being able to do an action. For ichidan verbs, replace the final る with られる: 食べる → 食べられる. For godan verbs, change the final sound to the e-row and add る: 読む → 読める, 話す → 話せる. The irregular forms are する → できる and 来る → 来られる（こられる）. Potential verbs then conjugate like ichidan verbs: 読める → 読めない → 読めます. Both が and を can mark what you can do with a potential verb; the examples here use が. Use が with standalone できる, as in 料理ができる.</p>",
  "title": "Make a potential verb"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6665939a-bb64-5c34-a44e-cbfcfaa6991c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Make a potential verb. Uraian membahas n4_potential_form. Isi yang ditinjau: A potential verb expresses being able to do an action. For ichidan verbs, replace the final る with られる: 食べる → 食べられる. For godan verbs, change the final sound to the e-row and add る: 読む → 読める, 話す → 話せる. The irregular forms are する → できる and 来る → 来られる（こられる）. Potential verbs then conjugate like ichidan verbs: 読める → 読めない → 読めます. Both が and を can mark what you can do with a potential verb; the examples here use が. Use が with standalone できる, as in 料理ができる.

Sumber ID, lesson ability-and-potential; checksum fe2326ad274fca4b756ebcb02c3c3c488bbd97821d27f5fa3bea575c77e4b571. [Katalog sumber](../SOURCES.md#source-99711a012cbcb307ab57).

```json
{
  "body": "<p>Kata kerja potensial menyatakan kemampuan melakukan suatu tindakan. Untuk kata kerja ichidan, ganti る terakhir dengan られる: 食べる → 食べられる. Untuk kata kerja godan, ubah bunyi terakhir ke baris e lalu tambahkan る: 読む → 読める, 話す → 話せる. Bentuk tidak beraturannya adalah する → できる dan 来る → 来られる（こられる）. Selanjutnya, kata kerja potensial berkonjugasi seperti kata kerja ichidan: 読める → 読めない → 読めます. Baik が maupun を dapat menandai hal yang bisa dilakukan dengan kata kerja potensial; contoh di sini memakai が. Gunakan が dengan できる yang berdiri sendiri, seperti 料理ができる.</p>",
  "title": "Membentuk kata kerja potensial"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8127d8df-b86a-5538-a101-3efe14d3fe92:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Contoh Jepang memperagakan n4_koto_ga_dekiru. Isi yang ditinjau: 私は日本語でメールを書くことができます。

Sumber EN, lesson ability-and-potential; checksum ea4690b313b27b917e97838cabdd36bbde5d42cdc12cf65088d1936a29396679. [Katalog sumber](../SOURCES.md#source-9b1e08f498d1bbff3625).

```json
{
  "japaneseSentence": "<p>私は日本語でメールを書くことができます。</p>",
  "translation": "<p>I can write emails in Japanese.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8127d8df-b86a-5538-a101-3efe14d3fe92:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Contoh Jepang memperagakan n4_koto_ga_dekiru. Isi yang ditinjau: 私は日本語でメールを書くことができます。

Sumber ID, lesson ability-and-potential; checksum 4d620c9c6ef608f160eda55e1bd70977b0ecaba2c33a7091414f6bf892f66714. [Katalog sumber](../SOURCES.md#source-b3e21e75f140bbfcb73f).

```json
{
  "japaneseSentence": "<p>私は日本語でメールを書くことができます。</p>",
  "translation": "<p>Saya bisa menulis surel dalam bahasa Jepang.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b83172de-ef19-5810-9420-8ec42044d51c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 私はこの漢字が読めます。

Sumber EN, lesson ability-and-potential; checksum 755c06682cab45a2fb57c081f498b8715855c45c52984e57a6117dce27b8ca8c. [Katalog sumber](../SOURCES.md#source-58c98af72343990603eb).

```json
{
  "japaneseSentence": "<p>私はこの漢字が読めます。</p>",
  "translation": "<p>I can read this kanji.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b83172de-ef19-5810-9420-8ec42044d51c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Contoh Jepang memperagakan n4_potential_form. Isi yang ditinjau: 私はこの漢字が読めます。

Sumber ID, lesson ability-and-potential; checksum 07ab101827f38f402a6f0b76bdb76124c8f3b1b14ef13f0c73454b11825c1371. [Katalog sumber](../SOURCES.md#source-17780ba05baa2ce47402).

```json
{
  "japaneseSentence": "<p>私はこの漢字が読めます。</p>",
  "translation": "<p>Saya bisa membaca kanji ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ability-and-potential; checksum 2c57f88bfb9b1a384df5de94839ecc5ef24fdc5774d26818d2d69fc39f3f407b. [Katalog sumber](../SOURCES.md#source-f2bfd086b2167fd21e25).

```json
{
  "skillCode": "n4_koto_ga_dekiru",
  "ALL": "<p>Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ca88af41-9a3d-59db-964d-77b72214fe25:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_koto_ga_dekiru: Aturan bentuk untuk n4_koto_ga_dekiru: Dictionary-form verb + ことができる. Polite: 書くことができます. Polite negative: 書くことができません. Activity noun + ができる: 料理ができる.

Sumber ID, lesson ability-and-potential; checksum 0c0d1ea1edcaff94672afec1e19f17bd9e9ea93adcb1a5fe7d01aa710547a1df. [Katalog sumber](../SOURCES.md#source-e9fa12c065078ce412c3).

```json
{
  "skillCode": "n4_koto_ga_dekiru",
  "ALL": "<p>Kata kerja bentuk kamus + ことができる. Bentuk sopan: 書くことができます. Negatif sopan: 書くことができません. Nomina kegiatan + ができる: 料理ができる.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d8aafeab-d472-5a2d-b03b-1ee50e54fb0d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ability-and-potential; checksum 8b4cb74b8e1a1be3f771a09f70f91365e0a1b699c1f61921a1191c8a0c5b042a. [Katalog sumber](../SOURCES.md#source-6087132dc1b180d60a8f).

```json
{
  "skillCode": "n4_potential_form",
  "ALL": "<p>Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d8aafeab-d472-5a2d-b03b-1ee50e54fb0d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Aturan bentuk untuk n4_potential_form: Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; irregular: する → できる, 来る → こられる. Plain: 読める / 読めない. Polite: 読めます / 読めません / 読めませんでした. Use the full られる form in these exercises; shorter forms such as 食べれる occur in casual speech.

Sumber ID, lesson ability-and-potential; checksum d71173df6a57f25d2efea7e9716968a9b598b78227df7c7df9520d26b9ce0dd2. [Katalog sumber](../SOURCES.md#source-0e0e37964e12d663a93d).

```json
{
  "skillCode": "n4_potential_form",
  "ALL": "<p>Ichidan: 食べる → 食べられる; godan: 読む → 読める, 話す → 話せる; tidak beraturan: する → できる, 来る → こられる. Bentuk biasa: 読める / 読めない. Bentuk sopan: 読めます / 読めません / 読めませんでした. Gunakan bentuk lengkap られる dalam latihan ini; bentuk singkat seperti 食べれる muncul dalam percakapan kasual.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ff8cb0e0-eb8a-58e7-be6f-c8ba23f4c8ec:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Being skilled: 上手. Uraian membahas n4_potential_form. Isi yang ditinjau: 上手（じょうず）means skilled or proficient. Use an activity + が上手です to say that someone does it well. 上手 describes skill, whereas a potential verb simply says that the action is possible.

Sumber EN, lesson ability-and-potential; checksum 06a1098f3844cd2ee8dabff88d63ab8d3241235c3cf6a0ea8f11c329390ac865. [Katalog sumber](../SOURCES.md#source-16b95aed0daf74b3e05d).

```json
{
  "body": "<p>上手（じょうず）means skilled or proficient. Use an activity + が上手です to say that someone does it well. 上手 describes skill, whereas a potential verb simply says that the action is possible.</p>",
  "title": "Being skilled: 上手"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ff8cb0e0-eb8a-58e7-be6f-c8ba23f4c8ec:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_potential_form: Being skilled: 上手. Uraian membahas n4_potential_form. Isi yang ditinjau: 上手（じょうず）means skilled or proficient. Use an activity + が上手です to say that someone does it well. 上手 describes skill, whereas a potential verb simply says that the action is possible.

Sumber ID, lesson ability-and-potential; checksum 7d5eff60969328d1f201ca38afbb78dbea7ad748d0db512a7ca9d523c93110eb. [Katalog sumber](../SOURCES.md#source-7357be75d08b019bbb70).

```json
{
  "body": "<p>上手（じょうず）berarti mahir atau terampil. Gunakan kegiatan + が上手です untuk menyatakan bahwa seseorang melakukannya dengan baik. 上手 menjelaskan tingkat kemahiran, sedangkan kata kerja potensial hanya menyatakan bahwa tindakan tersebut dapat dilakukan.</p>",
  "title": "Kemahiran: 上手"
}
```

##### Gain 1: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Use a dictionary-form verb followed by ことができる to express ability or possibility. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson ability-and-potential; checksum 598a31a3d1068d2a12d96b6a34fd4814aefa5533f9b13dd13ce0dd2539a8d77f. [Katalog sumber](../SOURCES.md#source-65f18a1cac91853b9767).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Koto GA Dekiru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Koto GA Dekiru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Koto GA Dekiru",
    "description": "Practice the koto ga dekiru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Use a dictionary-form verb followed by ことができる to express ability or possibility."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:492bbb14-80a6-52ef-8b8c-fc791563c246:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_koto_ga_dekiru menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Koto GA Dekiru: Use a dictionary-form verb followed by ことができる to express ability or possibility.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ability-and-potential; checksum 256ef636e0d6a20bca9b294150de93e8df139e6242ac82383837a8ed8756487c. [Katalog sumber](../SOURCES.md#source-8f17c5337ba242f84261).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Koto GA Dekiru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Koto GA Dekiru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kemampuan dengan ことができる",
    "description": "Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan.",
    "grammar": {
      "meaning": "Gunakan kata kerja bentuk kamus diikuti ことができる untuk menyatakan kemampuan atau kemungkinan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:e755a88e-6c78-5c96-9337-486e6da43760:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Say that someone can do an action by changing the verb to its potential form. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ability-and-potential; checksum 5387cd64cd0fc71a9f0a1d11503654f48240335d2cfc297f77e01c62c3b11b41. [Katalog sumber](../SOURCES.md#source-0a1f28e79f72829065bf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Potential Form",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Potential Form"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Potential Form",
    "description": "Practice the potential form pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Say that someone can do an action by changing the verb to its potential form."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:e755a88e-6c78-5c96-9337-486e6da43760:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_potential_form: Definisi skill Potential Form: Say that someone can do an action by changing the verb to its potential form.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ability-and-potential; checksum 998a1d70389cdf96903c9b21604c5c4091583bd66e43daaed32b1126d8861f9d. [Katalog sumber](../SOURCES.md#source-2d6ea9b445c9425d7e27).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Potential Form",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Potential Form"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Bentuk Potensial",
    "description": "Nyatakan bahwa seseorang dapat melakukan tindakan dengan mengubah kata kerjanya ke bentuk potensial.",
    "grammar": {
      "meaning": "Nyatakan bahwa seseorang dapat melakukan tindakan dengan mengubah kata kerjanya ke bentuk potensial."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:23eebf25-7fae-5f21-9395-46bc10ae13b8:en](../SOURCES.md#source-8d9c1c2b40cb3da3aa9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私の趣味は読書です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:23eebf25-7fae-5f21-9395-46bc10ae13b8:id](../SOURCES.md#source-98218e3061a32e845403) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私の趣味は読書です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:33fc1912-97c9-5ab4-83df-dab9f17103f7:en](../SOURCES.md#source-8135f7441354b4f1fad6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: 弟は得意な顔で賞状を見せました。 |
| [kotobahub:lesson_content_blocks:33fc1912-97c9-5ab4-83df-dab9f17103f7:id](../SOURCES.md#source-b0d79db6e6458adf2fdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: 弟は得意な顔で賞状を見せました。 |
| [kotobahub:lesson_content_blocks:a48decdb-1038-5dbd-8a86-a01d0eba546b:en](../SOURCES.md#source-4f52d0ca3559e2411a6e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Feeling proud: 得意. Uraian membahas n5_na_adjective_noun_modifier. Isi yang ditinjau: 得意（とくい）can express pride or satisfaction after an achievement. 得意な顔 describes a proud, pleased look. Here, な connects 得意 to the noun 顔. 賞状 means a certificate of achievement. |
| [kotobahub:lesson_content_blocks:a48decdb-1038-5dbd-8a86-a01d0eba546b:id](../SOURCES.md#source-2daea98d92ae6a1e8e87) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Feeling proud: 得意. Uraian membahas n5_na_adjective_noun_modifier. Isi yang ditinjau: 得意（とくい）can express pride or satisfaction after an achievement. 得意な顔 describes a proud, pleased look. Here, な connects 得意 to the noun 顔. 賞状 means a certificate of achievement. |
| [kotobahub:lesson_content_blocks:a54c6e50-6ecd-5f10-86c5-e32ebfd57b9b:en](../SOURCES.md#source-f4ce449e3f06b280e237) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は歌が苦手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a54c6e50-6ecd-5f10-86c5-e32ebfd57b9b:id](../SOURCES.md#source-158556dae55105fb1920) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は歌が苦手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c63db895-5a60-563b-bd68-2586c1e5f38e:en](../SOURCES.md#source-b0a1bb3bdbdae43b3eb0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Finding something difficult: 苦手. Penjelasan makna/pemakaian kosakata: 苦手（にがて）can describe something you are not good at. An activity + が苦手です identifies the activity you find difficult. It does not necessarily mean that you cannot do it at all. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c63db895-5a60-563b-bd68-2586c1e5f38e:id](../SOURCES.md#source-d98bbe9b1d6c729161d6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Finding something difficult: 苦手. Penjelasan makna/pemakaian kosakata: 苦手（にがて）can describe something you are not good at. An activity + が苦手です identifies the activity you find difficult. It does not necessarily mean that you cannot do it at all. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:dd1a9b8e-6087-5370-a0f3-92f7fe7e2315:en](../SOURCES.md#source-2bf1e571e4517875a65a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Talking about hobbies: 趣味. Penjelasan makna/pemakaian kosakata: 趣味（しゅみ）means a hobby or pastime. Use 趣味は〜です to name something you enjoy doing in your free time. A hobby tells us about an interest; it does not by itself say how skilled the person is. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:dd1a9b8e-6087-5370-a0f3-92f7fe7e2315:id](../SOURCES.md#source-ddd3cbb3930b17263937) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Talking about hobbies: 趣味. Penjelasan makna/pemakaian kosakata: 趣味（しゅみ）means a hobby or pastime. Use 趣味は〜です to name something you enjoy doing in your free time. A hobby tells us about an interest; it does not by itself say how skilled the person is. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:df9a5ed9-a19e-5ee9-bd73-f5841886d0b8:en](../SOURCES.md#source-2233a2d4f6b252df4b23) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 兄は料理が上手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:df9a5ed9-a19e-5ee9-bd73-f5841886d0b8:id](../SOURCES.md#source-db4d872d0e833b4404b6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 兄は料理が上手です。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:skills:35fec8ee-1e76-503a-b2c7-55e580adc34a:en](../SOURCES.md#source-007f5ba39f7dd0843ab6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_nigate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 苦手: poor (at); weak (in); not very good (at). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:35fec8ee-1e76-503a-b2c7-55e580adc34a:id](../SOURCES.md#source-5435c164027d22bd3117) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_nigate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 苦手: poor (at); weak (in); not very good (at). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6b8abdc4-8944-53ec-91a3-69f602894268:en](../SOURCES.md#source-0c9e9ed835e362f871fe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_tokui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 得意: satisfaction; pride; triumph. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ec4c4e9-552a-5910-8464-f367b0b81282:en](../SOURCES.md#source-6585a2628304c982ac67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_shumi, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 趣味: hobby; pastime; tastes. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:eb3a3661-bdae-55ba-8761-ac3523ed5d06:en](../SOURCES.md#source-ed4ee197469dd1d8b252) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_capability_context_vocab_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上手: skillful; skilled; proficient. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:ability-and-potential tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-096 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
