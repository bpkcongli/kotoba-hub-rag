# main-011 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Family: lesson-family:adjective-past-negative-and-joining+na-adjective-core-usage. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar menjelaskan hotel kemarin yang mahal tetapi tenang dan mencampur akhiran adjektiva-i dan na.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Pisahkan akhiran lampau adjektiva-i dari predikat adjektiva-na. Katalog tidak memuat skill na-past tersendiri; jangan mewajibkan cakupan di luar input.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_past",
        "title": "Lampau Kata Sifat i",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_predicate",
        "title": "Predikat Kata Sifat na",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_past"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_past",
        "summary": "Pelajar menjelaskan hotel kemarin yang mahal tetapi tenang dan mencampur akhiran adjektiva-i dan na."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
        "level": 1
      },
      {
        "lessonSlug": "na-adjective-core-usage",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000022"
  },
  "questionCount": 5,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar menjelaskan hotel kemarin yang mahal tetapi tenang dan mencampur akhiran adjektiva-i dan na. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "Pisahkan akhiran lampau adjektiva-i dari predikat adjektiva-na. Katalog tidak memuat skill na-past tersendiri; jangan mewajibkan cakupan di luar input.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 5,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n5_i_adjective_past",
      "n5_na_adjective_predicate"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

68 sumber dari 10 chunk eligible; 32 gain positif dan 36 gain 0. V1: 4 judgment; v2: 68. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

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

##### Gain 1: kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Aturan bentuk untuk n5_i_adjective_past: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした.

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Untuk menjelaskan keadaan pada masa lalu, hapus い terakhir lalu tambahkan かった: 忙しい → 忙しかった, “saat itu sibuk”. Tambahkan です untuk kalimat sopan: 忙しかったです. Kata sifatnya sudah menandai masa lalu, jadi jangan gunakan 忙しいでした. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate, n5_i_adjective_past: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 9da263bee40e744df4b72a073b81a83b3dd0e93c3fee679032c7c2b38dce5997. [Katalog sumber](../SOURCES.md#source-c5fd44c3f1eb4573d14e).

```json
{
  "body": "<p>Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.</p>",
  "title": "Nouns and な-adjectives change their copula"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate, n5_i_adjective_past: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber ID, lesson adjective-past-negative-and-joining; checksum 4d65479a4a0d73d2ddcd0f2e47be957d491f091954b65ae4af0edfae12a14ce4. [Katalog sumber](../SOURCES.md#source-44057633334a9a97375f).

```json
{
  "body": "<p>Bandingkan akhiran bentuk biasa berikut: 静かだ → 静かではない → 静かだった → 静かではなかった. Kata benda mengikuti pola yang sama: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない dan じゃなかった adalah alternatif dalam percakapan. Berbeda dari kata sifat い, 静か tidak menjadi 静かくない. Untuk pernyataan sopan tentang masa lalu, gunakan 静かでした atau 学生でした. Dalam rangkaian deskripsi, tandai waktu pada predikat terakhir: 安くておいしかった, bukan 安かったくておいしかった.</p>",
  "title": "Kata benda dan kata sifat な mengubah kopulanya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 4d12fb5ab447bf1aae789d245ba80476ba1da6b03cc7d6138c0d6468d97d3fc2. [Katalog sumber](../SOURCES.md#source-42bcab2878e792994cd6).

```json
{
  "body": "<p>The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.</p>",
  "title": "いい uses the よい stem"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber ID, lesson adjective-past-negative-and-joining; checksum eeb34f8f7ef61aab2fabb99e24e9a3e761eae56740b9a9780b164224508c1341. [Katalog sumber](../SOURCES.md#source-1f66e2d284f352661230).

```json
{
  "body": "<p>Kata sifat umum いい, “baik”, berubah dari よい: bentuk negatifnya よくない, bentuk lampaunya よかった, negatif lampaunya よくなかった, dan bentuk sambungnya よくて. Ingat semuanya sebagai satu kelompok bentuk tidak beraturan.</p>",
  "title": "いい memakai dasar よい"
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

##### Gain 1: kotobahub:lesson_content_blocks:bf3e7109-53e7-5e3a-a3cc-b9ab0c705c5a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_past: Describe what changed. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.

Sumber EN, lesson adjective-past-negative-and-joining; checksum cfe136fde4f1228a129e9bcd5d2d9ab2b82740316cd961d342df221a4a06551c. [Katalog sumber](../SOURCES.md#source-c7e0e3676ee7b5cf09da).

```json
{
  "body": "<p>Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.</p>",
  "title": "Describe what changed"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bf3e7109-53e7-5e3a-a3cc-b9ab0c705c5a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Memberi konteks pengajaran keadaan lampau/negatif dan penggabungan deskripsi; pendukung, bukan aturan lengkap setiap akhiran. Teks Menjelaskan keadaan yang berubah: Sampaikan bahwa sesuatu tidak mahal, dulu dingin, atau saat itu tidak sibuk. Lalu hubungkan deskripsi: kamar bisa terang dan tenang, dan seseorang bisa seorang pelajar sekaligus baik hati. Periksa dahulu apakah deskripsinya berupa kata sifat い, kata sifat な, atau kata benda; perubahan akhirannya berbeda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson adjective-past-negative-and-joining; checksum bee2246db9a5e6be0b8c939db6f898a7642895b95b41fdde533f47d655870b4e. [Katalog sumber](../SOURCES.md#source-0e23d867eba5a3d67c14).

```json
{
  "body": "<p>Sampaikan bahwa sesuatu tidak mahal, dulu dingin, atau saat itu tidak sibuk. Lalu hubungkan deskripsi: kamar bisa terang dan tenang, dan seseorang bisa seorang pelajar sekaligus baik hati. Periksa dahulu apakah deskripsinya berupa kata sifat い, kata sifat な, atau kata benda; perubahan akhirannya berbeda.</p>",
  "title": "Menjelaskan keadaan yang berubah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: 静か: quiet or peaceful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.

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

##### Gain 1: kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_predicate: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Gunakan bentuk dasar kata sifat dengan です untuk pernyataan sopan: この町は静かです berarti ‘Kota ini tenang.’ Pernyataan biasa dengan だ adalah この町は静かだ. Jangan menambahkan な sebelum だ atau です. Dalam percakapan santai, bentuk dasar dapat berdiri sendiri; sertakan だ jika latihan meminta bentuk dengan だ. 話題は ＋ な形容詞の語幹 ＋ だ／です。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_na_adjective_predicate: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini.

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Deskripsikan topik dengan kata sifat na yang diikuti だ atau です. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

##### Gain 2: kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_i_adjective_past: Definisi skill I Adjective Past: Make an i-adjective past with かった.. Identitas fungsi berasal dari isi definisi skill ini.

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Bentuk lampau kata sifat i dengan かった. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:en](../SOURCES.md#source-1a7bf2566b7bccc7aa17) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。 |
| [kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:id](../SOURCES.md#source-abac095fe4f2926efc3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。 |
| [kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en](../SOURCES.md#source-371239baee4709e5cc04) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective. |
| [kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:id](../SOURCES.md#source-c12c49994d4467f7ca72) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective. |
| [kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en](../SOURCES.md#source-acf857dccd22feb6ba22) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 |
| [kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id](../SOURCES.md#source-dcc5ea631dcd5116f181) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:en](../SOURCES.md#source-79a561d75acc3ece2e3f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:id](../SOURCES.md#source-19f4a9947f1dc1cb17fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:en](../SOURCES.md#source-a60a64178b4f4de51d0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:id](../SOURCES.md#source-b290ea6dc2f5c6384961) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:en](../SOURCES.md#source-aa35301e21f65956374b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id](../SOURCES.md#source-ea0e25b15f4294fb8047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:en](../SOURCES.md#source-c442d45abfd7e6166004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:id](../SOURCES.md#source-f15051a2f30fce27f1dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:en](../SOURCES.md#source-bfaacfa291109a889b86) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。 |
| [kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:id](../SOURCES.md#source-9a981214e1864c5e2c82) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。 |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:id](../SOURCES.md#source-6ce6775138c440209076) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:id](../SOURCES.md#source-a5b8080f69c23417eca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:en](../SOURCES.md#source-fc66828dd8c7b6630aea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id](../SOURCES.md#source-7bec8f6811aeaea62e8c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en](../SOURCES.md#source-ac752d20f179f0dbac12) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id](../SOURCES.md#source-153964d4170b736997a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:id](../SOURCES.md#source-66ffc548c2c079c583cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:en](../SOURCES.md#source-437063df449f3ff0b30b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:id](../SOURCES.md#source-cb75637dd94e0044bde9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:id](../SOURCES.md#source-567ee344001fde566168) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:en](../SOURCES.md#source-7382a97be5b7f51f6b90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:id](../SOURCES.md#source-9bc64a397490bad8bf74) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:id](../SOURCES.md#source-0f80aee2738809387bde) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en](../SOURCES.md#source-7f23e39cea502ebec232) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative: Make an i-adjective negative with くない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:id](../SOURCES.md#source-0a39fe27d99f8ff0c96d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative: Make an i-adjective negative with くない.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-001/006 (v1–v4) memakai kopula identitas atau kore/kono; target di sini adalah bentuk/fungsi adjektiva, bukan penggantian nama pada tugas identitas/deiksis. Family lesson-family:adjective-past-negative-and-joining+na-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-011 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
