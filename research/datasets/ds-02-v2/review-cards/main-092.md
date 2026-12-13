# main-092 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/en.

Family: lesson-family:adjective-past-negative-and-joining. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Samukatta desu mendukung i-past; penggunaan janai untuk samui tetap kelemahan i-negative. Rekomendasi weak negative REMEDIAL tepat.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_past",
        "title": "I Adjective Past",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_i_adjective_negative",
        "title": "I Adjective Negative",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_negative"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_past"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_negative",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000184"
  },
  "note": "I can say yesterday was cold using samukatta desu. I wrongly add janai to samui for the negative. Correct the negative first and use the past only as a comparison."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Samukatta desu mendukung i-past; penggunaan janai untuk samui tetap kelemahan i-negative. Rekomendasi weak negative REMEDIAL tepat.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_i_adjective_past"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

34 sumber dari 6 chunk eligible; 20 gain positif dan 14 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum 1b507c102f2180d8426212b464349616663d212f8fa96f94581a186c30883685. [Katalog sumber](../SOURCES.md#source-1a7bf2566b7bccc7aa17).

```json
{
  "japaneseSentence": "<p>このかばんは重くないです。</p>",
  "translation": "<p>This bag is not heavy.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。

Sumber ID, lesson adjective-past-negative-and-joining; checksum 1b4317e239312298fe86ccec76a825498fbd17e5576ca0dddf4be46c69235a83. [Katalog sumber](../SOURCES.md#source-abac095fe4f2926efc3c).

```json
{
  "japaneseSentence": "<p>このかばんは重くないです。</p>",
  "translation": "<p>Tas ini tidak berat.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum ff0c367b467bf7768b9acd0f623ad62ff0dd867292d94ef48548b0840a23c17d. [Katalog sumber](../SOURCES.md#source-41c4bf987182b12a6dd1).

```json
{
  "japaneseSentence": "<p>昨日の店は安くておいしかったです。</p>",
  "translation": "<p>The restaurant we visited yesterday was inexpensive and its food was delicious.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。

Sumber ID, lesson adjective-past-negative-and-joining; checksum 2f57357c3a5f34fdb8463b1f2bbd2a023559f724ac5557cf425b72fd06d0559b. [Katalog sumber](../SOURCES.md#source-3478bea806d56ea6a3bb).

```json
{
  "japaneseSentence": "<p>昨日の店は安くておいしかったです。</p>",
  "translation": "<p>Restoran yang dikunjungi kemarin murah dan makanannya enak.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 08993223c8bebe36694cec8491b7741ed03e1a861e1fadba2f0146a2ae4f542b. [Katalog sumber](../SOURCES.md#source-371239baee4709e5cc04).

```json
{
  "skillCode": "n5_i_adjective_negative",
  "ALL": "<p>For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Aturan bentuk untuk n5_i_adjective_negative: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 5cd76606229339966cc87d7c87cf4bd127893acd8806d0a952fe842ef405c6c5. [Katalog sumber](../SOURCES.md#source-c12c49994d4467f7ca72).

```json
{
  "skillCode": "n5_i_adjective_negative",
  "ALL": "<p>Untuk bentuk negatif biasa kata sifat い, hapus い terakhir lalu tambahkan くない: 高い → 高くない, “tidak mahal”. Untuk kalimat sopan, tambahkan です setelah bentuknya selesai: 高くないです. Jangan langsung menambahkan じゃない pada kata sifat い.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 0e7b275f2c6c04ef459837f9f1b37eaf16b1ac37394c105c977d44f077c895ac. [Katalog sumber](../SOURCES.md#source-d4b3bd5a4686d88a0eae).

```json
{
  "skillCode": "n5_i_adjective_past",
  "ALL": "<p>To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Aturan bentuk untuk n5_i_adjective_past: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 58bbfe186779fe9312fd9e7091af3495ea81f2c95f2deff240aaf78b51c56040. [Katalog sumber](../SOURCES.md#source-596fc32ce07f14e2cb03).

```json
{
  "skillCode": "n5_i_adjective_past",
  "ALL": "<p>Untuk menjelaskan keadaan pada masa lalu, hapus い terakhir lalu tambahkan かった: 忙しい → 忙しかった, “saat itu sibuk”. Tambahkan です untuk kalimat sopan: 忙しかったです. Kata sifatnya sudah menandai masa lalu, jadi jangan gunakan 忙しいでした.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 9da263bee40e744df4b72a073b81a83b3dd0e93c3fee679032c7c2b38dce5997. [Katalog sumber](../SOURCES.md#source-c5fd44c3f1eb4573d14e).

```json
{
  "body": "<p>Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.</p>",
  "title": "Nouns and な-adjectives change their copula"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 4d65479a4a0d73d2ddcd0f2e47be957d491f091954b65ae4af0edfae12a14ce4. [Katalog sumber](../SOURCES.md#source-44057633334a9a97375f).

```json
{
  "body": "<p>Bandingkan akhiran bentuk biasa berikut: 静かだ → 静かではない → 静かだった → 静かではなかった. Kata benda mengikuti pola yang sama: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない dan じゃなかった adalah alternatif dalam percakapan. Berbeda dari kata sifat い, 静か tidak menjadi 静かくない. Untuk pernyataan sopan tentang masa lalu, gunakan 静かでした atau 学生でした. Dalam rangkaian deskripsi, tandai waktu pada predikat terakhir: 安くておいしかった, bukan 安かったくておいしかった.</p>",
  "title": "Kata benda dan kata sifat な mengubah kopulanya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative, n5_i_adjective_past: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 4d12fb5ab447bf1aae789d245ba80476ba1da6b03cc7d6138c0d6468d97d3fc2. [Katalog sumber](../SOURCES.md#source-42bcab2878e792994cd6).

```json
{
  "body": "<p>The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.</p>",
  "title": "いい uses the よい stem"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative, n5_i_adjective_past: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber ID, lesson adjective-past-negative-and-joining; checksum eeb34f8f7ef61aab2fabb99e24e9a3e761eae56740b9a9780b164224508c1341. [Katalog sumber](../SOURCES.md#source-1f66e2d284f352661230).

```json
{
  "body": "<p>Kata sifat umum いい, “baik”, berubah dari よい: bentuk negatifnya よくない, bentuk lampaunya よかった, negatif lampaunya よくなかった, dan bentuk sambungnya よくて. Ingat semuanya sebagai satu kelompok bentuk tidak beraturan.</p>",
  "title": "いい memakai dasar よい"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bf3e7109-53e7-5e3a-a3cc-b9ab0c705c5a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Memberi konteks pengajaran keadaan lampau/negatif dan penggabungan deskripsi; pendukung, bukan aturan lengkap setiap akhiran. Teks Describe what changed: Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson adjective-past-negative-and-joining; checksum cfe136fde4f1228a129e9bcd5d2d9ab2b82740316cd961d342df221a4a06551c. [Katalog sumber](../SOURCES.md#source-c7e0e3676ee7b5cf09da).

```json
{
  "body": "<p>Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.</p>",
  "title": "Describe what changed"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bf3e7109-53e7-5e3a-a3cc-b9ab0c705c5a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative, n5_i_adjective_past: Describe what changed. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.

Sumber ID, lesson adjective-past-negative-and-joining; checksum bee2246db9a5e6be0b8c939db6f898a7642895b95b41fdde533f47d655870b4e. [Katalog sumber](../SOURCES.md#source-0e23d867eba5a3d67c14).

```json
{
  "body": "<p>Sampaikan bahwa sesuatu tidak mahal, dulu dingin, atau saat itu tidak sibuk. Lalu hubungkan deskripsi: kamar bisa terang dan tenang, dan seseorang bisa seorang pelajar sekaligus baik hati. Periksa dahulu apakah deskripsinya berupa kata sifat い, kata sifat な, atau kata benda; perubahan akhirannya berbeda.</p>",
  "title": "Menjelaskan keadaan yang berubah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum 06986e274d6eeb4d907b334f2151fde8ee1ed47af6651cb9dd3efadad487ddba. [Katalog sumber](../SOURCES.md#source-a55904e745c951ed2c07).

```json
{
  "japaneseSentence": "<p>昨日は寒かったです。</p>",
  "translation": "<p>It was cold yesterday.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。

Sumber ID, lesson adjective-past-negative-and-joining; checksum 1982c1638e65593543dc51dab4b8355f837544fccaec9238cd4739a5f9ce4e09. [Katalog sumber](../SOURCES.md#source-6d45fed5d648d1bc766e).

```json
{
  "japaneseSentence": "<p>昨日は寒かったです。</p>",
  "translation": "<p>Kemarin dingin.</p>"
}
```

##### Gain 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Make an i-adjective past with かった. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson adjective-past-negative-and-joining; checksum d84424365b9c9d0c655401da2694d606504660fa11dd4b5d7c01df1ff1f659be. [Katalog sumber](../SOURCES.md#source-7c164bc75706f6d77bd0).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Past",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Past"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "I Adjective Past",
    "description": "Practice the i adjective past pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Make an i-adjective past with かった."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_i_adjective_past: Definisi skill I Adjective Past: Make an i-adjective past with かった.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 4fb1e7338e63f94bcd83dfddedd06e135e1d6321af54025e0787ea23a7903236. [Katalog sumber](../SOURCES.md#source-74435b5054c94a65dc2d).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Past",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Past"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Lampau Kata Sifat i",
    "description": "Bentuk lampau kata sifat i dengan かった.",
    "grammar": {
      "meaning": "Bentuk lampau kata sifat i dengan かった."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Make an i-adjective negative with くない. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson adjective-past-negative-and-joining; checksum fdad78a2355c1589b42759c7ecf1807976dfcd0fa961e8939bc67783ee03d5c3. [Katalog sumber](../SOURCES.md#source-7f23e39cea502ebec232).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Negative",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Negative"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "I Adjective Negative",
    "description": "Practice the i adjective negative pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Make an i-adjective negative with くない."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_i_adjective_negative: Definisi skill I Adjective Negative: Make an i-adjective negative with くない.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 1a73107a80862d7b53377451057004cc9ed594f3afb47cae83d8afc22efcf131. [Katalog sumber](../SOURCES.md#source-0a39fe27d99f8ff0c96d).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Negative",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Negative"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Negatif Kata Sifat i",
    "description": "Bentuk negatif kata sifat i dengan くない.",
    "grammar": {
      "meaning": "Bentuk negatif kata sifat i dengan くない."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:en](../SOURCES.md#source-79a561d75acc3ece2e3f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:id](../SOURCES.md#source-19f4a9947f1dc1cb17fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:en](../SOURCES.md#source-a60a64178b4f4de51d0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:id](../SOURCES.md#source-b290ea6dc2f5c6384961) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:en](../SOURCES.md#source-aa35301e21f65956374b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id](../SOURCES.md#source-ea0e25b15f4294fb8047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:en](../SOURCES.md#source-c442d45abfd7e6166004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:id](../SOURCES.md#source-f15051a2f30fce27f1dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:en](../SOURCES.md#source-fc66828dd8c7b6630aea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id](../SOURCES.md#source-7bec8f6811aeaea62e8c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:en](../SOURCES.md#source-437063df449f3ff0b30b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:id](../SOURCES.md#source-cb75637dd94e0044bde9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:en](../SOURCES.md#source-7382a97be5b7f51f6b90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:id](../SOURCES.md#source-9bc64a397490bad8bf74) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_past",
        "title": "I Adjective Past",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_i_adjective_negative",
        "title": "I Adjective Negative",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_negative"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_past"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_negative",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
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
    "requestId": "91000000-0000-4000-8000-000000000185"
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
    "Samukatta desu mendukung i-past; penggunaan janai untuk samui tetap kelemahan i-negative. Rekomendasi weak negative REMEDIAL tepat.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "adjective-past-negative-and-joining"
    ],
    "target_skill_codes": [
      "n5_i_adjective_negative"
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

34 sumber dari 6 chunk eligible; 20 gain positif dan 14 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum 1b507c102f2180d8426212b464349616663d212f8fa96f94581a186c30883685. [Katalog sumber](../SOURCES.md#source-1a7bf2566b7bccc7aa17).

```json
{
  "japaneseSentence": "<p>このかばんは重くないです。</p>",
  "translation": "<p>This bag is not heavy.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。

Sumber ID, lesson adjective-past-negative-and-joining; checksum 1b4317e239312298fe86ccec76a825498fbd17e5576ca0dddf4be46c69235a83. [Katalog sumber](../SOURCES.md#source-abac095fe4f2926efc3c).

```json
{
  "japaneseSentence": "<p>このかばんは重くないです。</p>",
  "translation": "<p>Tas ini tidak berat.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum ff0c367b467bf7768b9acd0f623ad62ff0dd867292d94ef48548b0840a23c17d. [Katalog sumber](../SOURCES.md#source-41c4bf987182b12a6dd1).

```json
{
  "japaneseSentence": "<p>昨日の店は安くておいしかったです。</p>",
  "translation": "<p>The restaurant we visited yesterday was inexpensive and its food was delicious.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。

Sumber ID, lesson adjective-past-negative-and-joining; checksum 2f57357c3a5f34fdb8463b1f2bbd2a023559f724ac5557cf425b72fd06d0559b. [Katalog sumber](../SOURCES.md#source-3478bea806d56ea6a3bb).

```json
{
  "japaneseSentence": "<p>昨日の店は安くておいしかったです。</p>",
  "translation": "<p>Restoran yang dikunjungi kemarin murah dan makanannya enak.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 08993223c8bebe36694cec8491b7741ed03e1a861e1fadba2f0146a2ae4f542b. [Katalog sumber](../SOURCES.md#source-371239baee4709e5cc04).

```json
{
  "skillCode": "n5_i_adjective_negative",
  "ALL": "<p>For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Aturan bentuk untuk n5_i_adjective_negative: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 5cd76606229339966cc87d7c87cf4bd127893acd8806d0a952fe842ef405c6c5. [Katalog sumber](../SOURCES.md#source-c12c49994d4467f7ca72).

```json
{
  "skillCode": "n5_i_adjective_negative",
  "ALL": "<p>Untuk bentuk negatif biasa kata sifat い, hapus い terakhir lalu tambahkan くない: 高い → 高くない, “tidak mahal”. Untuk kalimat sopan, tambahkan です setelah bentuknya selesai: 高くないです. Jangan langsung menambahkan じゃない pada kata sifat い.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 0e7b275f2c6c04ef459837f9f1b37eaf16b1ac37394c105c977d44f077c895ac. [Katalog sumber](../SOURCES.md#source-d4b3bd5a4686d88a0eae).

```json
{
  "skillCode": "n5_i_adjective_past",
  "ALL": "<p>To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Aturan bentuk untuk n5_i_adjective_past: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 58bbfe186779fe9312fd9e7091af3495ea81f2c95f2deff240aaf78b51c56040. [Katalog sumber](../SOURCES.md#source-596fc32ce07f14e2cb03).

```json
{
  "skillCode": "n5_i_adjective_past",
  "ALL": "<p>Untuk menjelaskan keadaan pada masa lalu, hapus い terakhir lalu tambahkan かった: 忙しい → 忙しかった, “saat itu sibuk”. Tambahkan です untuk kalimat sopan: 忙しかったです. Kata sifatnya sudah menandai masa lalu, jadi jangan gunakan 忙しいでした.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 9da263bee40e744df4b72a073b81a83b3dd0e93c3fee679032c7c2b38dce5997. [Katalog sumber](../SOURCES.md#source-c5fd44c3f1eb4573d14e).

```json
{
  "body": "<p>Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.</p>",
  "title": "Nouns and な-adjectives change their copula"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 4d65479a4a0d73d2ddcd0f2e47be957d491f091954b65ae4af0edfae12a14ce4. [Katalog sumber](../SOURCES.md#source-44057633334a9a97375f).

```json
{
  "body": "<p>Bandingkan akhiran bentuk biasa berikut: 静かだ → 静かではない → 静かだった → 静かではなかった. Kata benda mengikuti pola yang sama: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない dan じゃなかった adalah alternatif dalam percakapan. Berbeda dari kata sifat い, 静か tidak menjadi 静かくない. Untuk pernyataan sopan tentang masa lalu, gunakan 静かでした atau 学生でした. Dalam rangkaian deskripsi, tandai waktu pada predikat terakhir: 安くておいしかった, bukan 安かったくておいしかった.</p>",
  "title": "Kata benda dan kata sifat な mengubah kopulanya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative, n5_i_adjective_past: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 4d12fb5ab447bf1aae789d245ba80476ba1da6b03cc7d6138c0d6468d97d3fc2. [Katalog sumber](../SOURCES.md#source-42bcab2878e792994cd6).

```json
{
  "body": "<p>The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.</p>",
  "title": "いい uses the よい stem"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative, n5_i_adjective_past: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber ID, lesson adjective-past-negative-and-joining; checksum eeb34f8f7ef61aab2fabb99e24e9a3e761eae56740b9a9780b164224508c1341. [Katalog sumber](../SOURCES.md#source-1f66e2d284f352661230).

```json
{
  "body": "<p>Kata sifat umum いい, “baik”, berubah dari よい: bentuk negatifnya よくない, bentuk lampaunya よかった, negatif lampaunya よくなかった, dan bentuk sambungnya よくて. Ingat semuanya sebagai satu kelompok bentuk tidak beraturan.</p>",
  "title": "いい memakai dasar よい"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bf3e7109-53e7-5e3a-a3cc-b9ab0c705c5a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Memberi konteks pengajaran keadaan lampau/negatif dan penggabungan deskripsi; pendukung, bukan aturan lengkap setiap akhiran. Teks Describe what changed: Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson adjective-past-negative-and-joining; checksum cfe136fde4f1228a129e9bcd5d2d9ab2b82740316cd961d342df221a4a06551c. [Katalog sumber](../SOURCES.md#source-c7e0e3676ee7b5cf09da).

```json
{
  "body": "<p>Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.</p>",
  "title": "Describe what changed"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bf3e7109-53e7-5e3a-a3cc-b9ab0c705c5a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative, n5_i_adjective_past: Describe what changed. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.

Sumber ID, lesson adjective-past-negative-and-joining; checksum bee2246db9a5e6be0b8c939db6f898a7642895b95b41fdde533f47d655870b4e. [Katalog sumber](../SOURCES.md#source-0e23d867eba5a3d67c14).

```json
{
  "body": "<p>Sampaikan bahwa sesuatu tidak mahal, dulu dingin, atau saat itu tidak sibuk. Lalu hubungkan deskripsi: kamar bisa terang dan tenang, dan seseorang bisa seorang pelajar sekaligus baik hati. Periksa dahulu apakah deskripsinya berupa kata sifat い, kata sifat な, atau kata benda; perubahan akhirannya berbeda.</p>",
  "title": "Menjelaskan keadaan yang berubah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum 06986e274d6eeb4d907b334f2151fde8ee1ed47af6651cb9dd3efadad487ddba. [Katalog sumber](../SOURCES.md#source-a55904e745c951ed2c07).

```json
{
  "japaneseSentence": "<p>昨日は寒かったです。</p>",
  "translation": "<p>It was cold yesterday.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。

Sumber ID, lesson adjective-past-negative-and-joining; checksum 1982c1638e65593543dc51dab4b8355f837544fccaec9238cd4739a5f9ce4e09. [Katalog sumber](../SOURCES.md#source-6d45fed5d648d1bc766e).

```json
{
  "japaneseSentence": "<p>昨日は寒かったです。</p>",
  "translation": "<p>Kemarin dingin.</p>"
}
```

##### Gain 1: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Make an i-adjective past with かった. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson adjective-past-negative-and-joining; checksum d84424365b9c9d0c655401da2694d606504660fa11dd4b5d7c01df1ff1f659be. [Katalog sumber](../SOURCES.md#source-7c164bc75706f6d77bd0).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Past",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Past"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "I Adjective Past",
    "description": "Practice the i adjective past pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Make an i-adjective past with かった."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_i_adjective_past menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill I Adjective Past: Make an i-adjective past with かった.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 4fb1e7338e63f94bcd83dfddedd06e135e1d6321af54025e0787ea23a7903236. [Katalog sumber](../SOURCES.md#source-74435b5054c94a65dc2d).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Past",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Past"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Lampau Kata Sifat i",
    "description": "Bentuk lampau kata sifat i dengan かった.",
    "grammar": {
      "meaning": "Bentuk lampau kata sifat i dengan かった."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Make an i-adjective negative with くない. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson adjective-past-negative-and-joining; checksum fdad78a2355c1589b42759c7ecf1807976dfcd0fa961e8939bc67783ee03d5c3. [Katalog sumber](../SOURCES.md#source-7f23e39cea502ebec232).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Negative",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Negative"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "I Adjective Negative",
    "description": "Practice the i adjective negative pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Make an i-adjective negative with くない."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_i_adjective_negative: Definisi skill I Adjective Negative: Make an i-adjective negative with くない.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 1a73107a80862d7b53377451057004cc9ed594f3afb47cae83d8afc22efcf131. [Katalog sumber](../SOURCES.md#source-0a39fe27d99f8ff0c96d).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Negative",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Negative"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Negatif Kata Sifat i",
    "description": "Bentuk negatif kata sifat i dengan くない.",
    "grammar": {
      "meaning": "Bentuk negatif kata sifat i dengan くない."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:en](../SOURCES.md#source-79a561d75acc3ece2e3f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:id](../SOURCES.md#source-19f4a9947f1dc1cb17fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:en](../SOURCES.md#source-a60a64178b4f4de51d0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:id](../SOURCES.md#source-b290ea6dc2f5c6384961) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:en](../SOURCES.md#source-aa35301e21f65956374b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id](../SOURCES.md#source-ea0e25b15f4294fb8047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:en](../SOURCES.md#source-c442d45abfd7e6166004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:id](../SOURCES.md#source-f15051a2f30fce27f1dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:en](../SOURCES.md#source-fc66828dd8c7b6630aea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id](../SOURCES.md#source-7bec8f6811aeaea62e8c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:en](../SOURCES.md#source-437063df449f3ff0b30b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:id](../SOURCES.md#source-cb75637dd94e0044bde9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:en](../SOURCES.md#source-7382a97be5b7f51f6b90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:id](../SOURCES.md#source-9bc64a397490bad8bf74) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:adjective-past-negative-and-joining tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-092 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
