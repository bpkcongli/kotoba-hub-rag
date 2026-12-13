# main-034 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Family: lesson-family:adjective-past-negative-and-joining+existence-of-things-and-people+na-adjective-core-usage. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar menjelaskan benda yang tersedia dan sifat negatif ruangan dalam latihan padat dengan tiga pola target.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Bedakan negasi adjektiva-i, pewatas adjektiva-na, dan keberadaan benda; jawaban tiap soal tetap hanya memakai skill katalog yang sah.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_negative",
        "title": "I Adjective Negative",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "NA Adjective Noun Modifier",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_existence_aru",
        "title": "Existence Aru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_negative"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_negative",
        "summary": "The learner describes a room's available objects and negative qualities in a dense exercise with three target patterns."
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
      },
      {
        "lessonSlug": "existence-of-things-and-people",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000068"
  },
  "questionCount": 16,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar menjelaskan benda yang tersedia dan sifat negatif ruangan dalam latihan padat dengan tiga pola target. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "Bedakan negasi adjektiva-i, pewatas adjektiva-na, dan keberadaan benda; jawaban tiap soal tetap hanya memakai skill katalog yang sah.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 16,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_i_adjective_negative",
      "n5_na_adjective_noun_modifier",
      "n5_existence_aru"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

108 sumber dari 14 chunk eligible; 42 gain positif dan 66 gain 0. V1: 6 judgment; v2: 108. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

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

##### Gain 1: kotobahub:lesson_content_blocks:3b0f651c-8db2-5d2d-b415-14262669094b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Say what is absent. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular ない ; the negative of いる is いない. Do not use あらない.

Sumber EN, lesson existence-of-things-and-people; checksum 4231f00b0cfc05b0dbb191babc56c7b1af151d98ed1bc8ba44e288efb3f6db0f. [Katalog sumber](../SOURCES.md#source-3b3656c87de7bbd0657d).

```json
{
  "body": "<p>The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular <strong>ない</strong>; the negative of いる is いない. Do not use あらない.</p>",
  "title": "Say what is absent"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b0f651c-8db2-5d2d-b415-14262669094b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Say what is absent. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: The polite negatives are ありません and いません. In plain speech, the negative of ある is the irregular ない ; the negative of いる is いない. Do not use あらない.

Sumber ID, lesson existence-of-things-and-people; checksum 5cb8f004bac34492158abe7cba55c5c9edf9c379d652f8ba03b5610fa653aa58. [Katalog sumber](../SOURCES.md#source-ab58422f16b1e8820742).

```json
{
  "body": "<p>Bentuk negatif sopannya adalah ありません dan いません. Dalam ragam biasa, bentuk negatif ある tidak beraturan, yaitu <strong>ない</strong>; bentuk negatif いる adalah いない. Jangan memakai あらない.</p>",
  "title": "Menyatakan apa yang tidak ada"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber EN, lesson existence-of-things-and-people; checksum d2cecd5666e02d7e3371b0c6bc68dd7e1d9a963c73dca8967a513acc3c42a17d. [Katalog sumber](../SOURCES.md#source-6dbb10adf8586f3718d4).

```json
{
  "body": "<p>に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.</p>",
  "title": "Locate a person or thing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber ID, lesson existence-of-things-and-people; checksum a378f7410f059afd4113a9461bd7c10298ba5db894736118b32c4c77ea93e240. [Katalog sumber](../SOURCES.md#source-19413935dbcd7ee8e985).

```json
{
  "body": "<p>に menandai lokasi dan が menandai siapa atau apa yang ada di sana: 家にねこがいます. Untuk menyebut lokasi benda yang sudah diketahui, benda itu dapat menjadi topik: 駅は学校のまえにあります. Tumbuhan memakai ある meskipun hidup.</p>",
  "title": "Menunjukkan lokasi orang atau benda"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Aturan bentuk untuk n5_na_adjective_noun_modifier: Use な to connect the adjective stem to a following noun: 静かな町 means ‘a quiet town.’ Compare この町は静かです, ‘This town is quiet,’ with これは静かな町です, ‘This is a quiet town.’ な comes before the noun, not before sentence-ending です. な形容詞の語幹 ＋ な ＋ 名詞

Sumber ID, lesson na-adjective-core-usage; checksum 08717961652229030dd6bd98baa653acc51c468f79083d74cc161edbea4bc4b8. [Katalog sumber](../SOURCES.md#source-dcc5ea631dcd5116f181).

```json
{
  "skillCode": "n5_na_adjective_noun_modifier",
  "ALL": "<p>Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat.</p><p>な形容詞の語幹 ＋ な ＋ 名詞</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 4d12fb5ab447bf1aae789d245ba80476ba1da6b03cc7d6138c0d6468d97d3fc2. [Katalog sumber](../SOURCES.md#source-42bcab2878e792994cd6).

```json
{
  "body": "<p>The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.</p>",
  "title": "いい uses the よい stem"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber ID, lesson adjective-past-negative-and-joining; checksum eeb34f8f7ef61aab2fabb99e24e9a3e761eae56740b9a9780b164224508c1341. [Katalog sumber](../SOURCES.md#source-1f66e2d284f352661230).

```json
{
  "body": "<p>Kata sifat umum いい, “baik”, berubah dari よい: bentuk negatifnya よくない, bentuk lampaunya よかった, negatif lampaunya よくなかった, dan bentuk sambungnya よくて. Ingat semuanya sebagai satu kelompok bentuk tidak beraturan.</p>",
  "title": "いい memakai dasar よい"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78278de1-c75d-50dd-8b2e-b3f9e5e7f54e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ものがあります。／ばしょにものがあります。 | ものがある。／ばしょにものがある。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Aturan bentuk untuk n5_existence_aru: ものがあります。／ばしょにものがあります。 ものがある。／ばしょにものがある。

Sumber ID, lesson existence-of-things-and-people; checksum 7204b45c9e22ff51fea698949fbf7491fce9cd30e3a73c9263cf3960ea52508f. [Katalog sumber](../SOURCES.md#source-9c4a04d730ffc0578475).

```json
{
  "skillCode": "n5_existence_aru",
  "ALL": null,
  "POLITE": "<p>ものがあります。／ばしょにものがあります。</p>",
  "STANDARD": "<p>ものがある。／ばしょにものがある。</p>"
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

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_negative: Describe what changed. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: Say that something is not expensive, was cold, or was not busy. Then connect descriptions: a room can be bright and quiet, and a person can be a student and kind. First check whether the description is an い-adjective, a な-adjective, or a noun; their endings change differently.

Sumber ID, lesson adjective-past-negative-and-joining; checksum bee2246db9a5e6be0b8c939db6f898a7642895b95b41fdde533f47d655870b4e. [Katalog sumber](../SOURCES.md#source-0e23d867eba5a3d67c14).

```json
{
  "body": "<p>Sampaikan bahwa sesuatu tidak mahal, dulu dingin, atau saat itu tidak sibuk. Lalu hubungkan deskripsi: kamar bisa terang dan tenang, dan seseorang bisa seorang pelajar sekaligus baik hati. Periksa dahulu apakah deskripsinya berupa kata sifat い, kata sifat な, atau kata benda; perubahan akhirannya berbeda.</p>",
  "title": "Menjelaskan keadaan yang berubah"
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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Contoh 静かな部屋 versus 部屋は静かです menjelaskan kapan な digunakan dan kapan tidak. Teks 静か: quiet or peaceful: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson na-adjective-core-usage; checksum 75903c8ea4ef18feab01dc18ac835538075719c5eb00709b76eeb269de1f216c. [Katalog sumber](../SOURCES.md#source-054cdc346181ab016db5).

```json
{
  "body": "<p>静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.</p>",
  "title": "静か: quiet or peaceful"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:df575bff-f778-53d1-b6bf-7fae5c63ce75:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 静か: quiet or peaceful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 静か（しずか） describes somewhere quiet or peaceful. 静かな部屋 is ‘a quiet room.’ In a polite predicate, use 部屋は静かです. The stem is 静か; add connecting な only before the noun.

Sumber ID, lesson na-adjective-core-usage; checksum c8f57a2a5baa7f538be99b4d41abd522ac608c9add5a9f8780910e6f38d8e703. [Katalog sumber](../SOURCES.md#source-5deabb1f5bddd08bb2fd).

```json
{
  "body": "<p>静か（しずか） menjelaskan tempat yang tenang atau sunyi. 静かな部屋 berarti ‘kamar yang tenang.’ Sebagai predikat sopan, gunakan 部屋は静かです. Bentuk dasarnya adalah 静か; tambahkan な penghubung hanya sebelum kata benda.</p>",
  "title": "静か: tenang atau sunyi"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan ある untuk benda/tumbuhan dari いる untuk orang/hewan, tepat untuk diagnosis kesalahan verba keberadaan. Teks Say what is there: Use ある for things and plants, and いる for people and animals. Both describe existence. They do not identify something in the way です does. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson existence-of-things-and-people; checksum bb52609f3e0022012ac706f6772c7b81b076c55720530373bc6bfc952e483c7d. [Katalog sumber](../SOURCES.md#source-898f2f506d3c5263db4d).

```json
{
  "body": "<p>Use <strong>ある</strong> for things and plants, and <strong>いる</strong> for people and animals. Both describe existence. They do not identify something in the way です does.</p>",
  "title": "Say what is there"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Say what is there. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: Use ある for things and plants, and いる for people and animals. Both describe existence. They do not identify something in the way です does.

Sumber ID, lesson existence-of-things-and-people; checksum 23e742af1f8bc66a8ba2425739c19ead4c5df83e83529cd47c2e186447775963. [Katalog sumber](../SOURCES.md#source-b85cdfa96fadb19382e9).

```json
{
  "body": "<p>Gunakan <strong>ある</strong> untuk benda dan tumbuhan, serta <strong>いる</strong> untuk orang dan hewan. Keduanya menyatakan keberadaan, bukan mengidentifikasi sesuatu seperti です.</p>",
  "title": "Menyatakan apa yang ada"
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

##### Gain 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a noun with a na-adjective followed by な. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_na_adjective_noun_modifier: Definisi skill NA Adjective Noun Modifier: Describe a noun with a na-adjective followed by な.. Identitas fungsi berasal dari isi definisi skill ini.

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

##### Gain 2: kotobahub:skills:baa69d0b-9e38-5738-9ddd-2d1f339fc3bc:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use ある for the existence of things, including plants and objects. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_existence_aru: Definisi skill Existence Aru: Use ある for the existence of things, including plants and objects.. Identitas fungsi berasal dari isi definisi skill ini.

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
| [kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:en](../SOURCES.md#source-7692d310fa3838bdf029) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_existence_iru: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。 |
| [kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:id](../SOURCES.md#source-09cdcbadf159bce2a938) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_existence_iru: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。 |
| [kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:en](../SOURCES.md#source-41c4bf987182b12a6dd1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。 |
| [kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:id](../SOURCES.md#source-3478bea806d56ea6a3bb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。 |
| [kotobahub:lesson_content_blocks:1bbfa434-3e30-5eaa-a069-72fc9367f644:en](../SOURCES.md#source-1dc76610da858127c8b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_existence_iru. Isi yang ditinjau: 教室に先生がいます。 |
| [kotobahub:lesson_content_blocks:1bbfa434-3e30-5eaa-a069-72fc9367f644:id](../SOURCES.md#source-b226ae2ea585b09bdcaa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_existence_iru. Isi yang ditinjau: 教室に先生がいます。 |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:en](../SOURCES.md#source-76e77695b9712d68a00b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:id](../SOURCES.md#source-f97114f34838f2f30560) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:en](../SOURCES.md#source-beb6bfb03ed47027aa30) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:id](../SOURCES.md#source-9863f985315f362cd8aa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:en](../SOURCES.md#source-79a561d75acc3ece2e3f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:id](../SOURCES.md#source-19f4a9947f1dc1cb17fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en](../SOURCES.md#source-d4b3bd5a4686d88a0eae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_past: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした. |
| [kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:id](../SOURCES.md#source-596fc32ce07f14e2cb03) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_past: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした. |
| [kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:en](../SOURCES.md#source-c5fd44c3f1eb4573d14e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった. |
| [kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:id](../SOURCES.md#source-44057633334a9a97375f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった. |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:en](../SOURCES.md#source-a60a64178b4f4de51d0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:id](../SOURCES.md#source-b290ea6dc2f5c6384961) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:en](../SOURCES.md#source-a304dfc603262a898577) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:id](../SOURCES.md#source-8f75ac60a2373eb81901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:en](../SOURCES.md#source-aa35301e21f65956374b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:id](../SOURCES.md#source-ea0e25b15f4294fb8047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_te_joining: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:en](../SOURCES.md#source-c442d45abfd7e6166004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:id](../SOURCES.md#source-f15051a2f30fce27f1dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:en](../SOURCES.md#source-3be497cf4ffde2cafce9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:id](../SOURCES.md#source-2a882e2e11563607e4c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:en](../SOURCES.md#source-a55904e745c951ed2c07) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。 |
| [kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:id](../SOURCES.md#source-6d45fed5d648d1bc766e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。 |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en](../SOURCES.md#source-1083af55e0f5941b201b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:id](../SOURCES.md#source-ab549ef05006012e4323) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en](../SOURCES.md#source-9356eae8c096e639dd4c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。 |
| [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:id](../SOURCES.md#source-db3960eda8df4bafd918) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_na_adjective_predicate. Isi yang ditinjau: この駅は便利です。 |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:id](../SOURCES.md#source-6ce6775138c440209076) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_benri, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 便利: convenient; handy; useful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:en](../SOURCES.md#source-580b0703784624c1fa0f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:id](../SOURCES.md#source-e967434f68ae2479f087) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:en](../SOURCES.md#source-fc8795901eaf3a48d9ac) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:id](../SOURCES.md#source-8e1b2d208db9d8a48734) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:id](../SOURCES.md#source-a5b8080f69c23417eca1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:en](../SOURCES.md#source-eeb4548731755f451ae9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:id](../SOURCES.md#source-1f921faf92c76d88a77b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:en](../SOURCES.md#source-fc66828dd8c7b6630aea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:id](../SOURCES.md#source-7bec8f6811aeaea62e8c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_te_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective TE Joining: Join a description to the next phrase using an i-adjective in くて.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:id](../SOURCES.md#source-66ffc548c2c079c583cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en](../SOURCES.md#source-7b4fa92477ddadf75cc1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:id](../SOURCES.md#source-9207fb36e3ddc98c68fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en](../SOURCES.md#source-7c164bc75706f6d77bd0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Past: Make an i-adjective past with かった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:id](../SOURCES.md#source-74435b5054c94a65dc2d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Past: Make an i-adjective past with かった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:en](../SOURCES.md#source-437063df449f3ff0b30b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:id](../SOURCES.md#source-cb75637dd94e0044bde9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:en](../SOURCES.md#source-67a97123f21ebacc004f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Existence Iru: Use いる for the existence of people and animals.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:id](../SOURCES.md#source-dfdeef516e12bf6ea838) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Existence Iru: Use いる for the existence of people and animals.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:en](../SOURCES.md#source-a32ffded5ea6cda16212) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:id](../SOURCES.md#source-122f1fd5d9bb10813990) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:id](../SOURCES.md#source-567ee344001fde566168) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:en](../SOURCES.md#source-04b622bbe6408434b888) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:id](../SOURCES.md#source-f6e5524554aee2036c40) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:en](../SOURCES.md#source-dd6fb9eb3d325028a14c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:id](../SOURCES.md#source-35c424ac39caf016bcf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:en](../SOURCES.md#source-7382a97be5b7f51f6b90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:id](../SOURCES.md#source-9bc64a397490bad8bf74) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:id](../SOURCES.md#source-0f80aee2738809387bde) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-007 (v1–v4) juga menguji jumlah maksimum dan STRETCH, tetapi targetnya verba sopan/nonlampau/tujuan. Kesamaan beban 16–20 soal adalah dimensi desain bersama, bukan bukti tujuan latihan sama. Family lesson-family:adjective-past-negative-and-joining+existence-of-things-and-people+na-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-034 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
