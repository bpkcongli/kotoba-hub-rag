# main-053 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Family: lesson-family:existence-of-things-and-people. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Jumlah dan lokasi jelas tetapi ある dan いる tertukar pada dua klausa; perlu pemeriksaan objek hidup dan tidak hidup.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

ある/いる tertukar pada dua klausa, tetapi referen, jumlah dan lokasi masih dapat dipahami. Dua penggantian verba memulihkan kalimat; naturalness5 sesuai kejanggalan yang dapat dipahami, bukan rekonstruksi besar naturalness0. Grammar10 untuk beberapa kesalahan tetap; usulan skor75 menunggu peneliti.

Catatan ground truth ADR v1:

PERLU ADJUDIKASI: ある/いる tertukar pada kedua klausa. Grammar10 masuk akal untuk beberapa kesalahan, tetapi naturalness0 mensyaratkan rekonstruksi besar; dua penggantian verba dapat memulihkan kalimat. Pertimbangkan naturalness5 sehingga final75 (bukan70), dengan meaning60/grammar10 tetap, atau beri rationale anchor yang eksplisit.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_existence_iru",
        "title": "Existence Iru",
        "lessonSlug": "existence-of-things-and-people",
        "unitSlug": "n5-movement-existence-and-location",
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
      "n5_existence_iru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_existence_iru",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "existence-of-things-and-people",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000106"
  },
  "question": {
    "skillCode": "n5_existence_iru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "There are two cats under the desk and one book on the desk.",
    "referenceAnswer": "机の下に猫が二匹います。机の上に本が一冊あります。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "つくえのしたにねこがにひきあります。つくえのうえにほんがいっさついます。",
    "normalizedKanji": "机の下に猫が二匹あります。机の上に本が一冊います。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. ある/いる tertukar pada dua klausa, tetapi referen, jumlah dan lokasi masih dapat dipahami. Dua penggantian verba memulihkan kalimat; naturalness5 sesuai kejanggalan yang dapat dipahami, bukan rekonstruksi besar naturalness0. Grammar10 untuk beberapa kesalahan tetap; usulan skor75 menunggu peneliti. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "ある/いる tertukar pada dua klausa, tetapi referen, jumlah dan lokasi masih dapat dipahami. Dua penggantian verba memulihkan kalimat; naturalness5 sesuai kejanggalan yang dapat dipahami, bukan rekonstruksi besar naturalness0. Grammar10 untuk beberapa kesalahan tetap; usulan skor75 menunggu peneliti.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 75,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 60,
      "grammar": 10,
      "naturalness": 5
    },
    "equivalent_submitted_answers": [
      "机の下に猫が二匹あります。机の上に本が一冊います。",
      "つくえのしたにねこがにひきあります。つくえのうえにほんがいっさついます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

20 sumber dari 2 chunk eligible; 10 gain positif dan 10 gain 0. V1: 2 judgment; v2: 20. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:13c0d17a-2ac5-550f-8160-af0ff115361f:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ひと・どうぶつがいます。／ばしょにひと・どうぶつがいます。 | ひと・どうぶつがいる。／ばしょにひと・どうぶつがいる。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson existence-of-things-and-people; checksum 3d322ca86ba29bda19a031f81372feaefad6df821bd4378ddb28abf69415dbbe. [Katalog sumber](../SOURCES.md#source-7692d310fa3838bdf029).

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

##### Gain 1: kotobahub:lesson_content_blocks:38f0e717-f045-5022-a3d7-c19e7cd6b2ce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru: Contoh Jepang memperagakan n5_existence_aru. Isi yang ditinjau: この教室にテレビはありません。

Sumber EN, lesson existence-of-things-and-people; checksum 230d60a9b5fb6e5c15b0b1f6688bf148d7661a767d57956092f0f56dad3426a4. [Katalog sumber](../SOURCES.md#source-2aefcc3c542fca744ff2).

```json
{
  "japaneseSentence": "<p>この教室にテレビはありません。</p>",
  "translation": "<p>There is no television in this classroom.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:42047bf6-6f00-524c-b295-1903e9c0aaf3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_existence_aru, n5_existence_iru: Locate a person or thing. Uraian membahas n5_existence_aru, n5_existence_iru. Isi yang ditinjau: に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.

Sumber EN, lesson existence-of-things-and-people; checksum d2cecd5666e02d7e3371b0c6bc68dd7e1d9a963c73dca8967a513acc3c42a17d. [Katalog sumber](../SOURCES.md#source-6dbb10adf8586f3718d4).

```json
{
  "body": "<p>に marks the location, and が marks who or what is there: 家にねこがいます. To say where a known thing is, it can be the topic: 駅は学校のまえにあります. A plant uses ある even though it is alive.</p>",
  "title": "Locate a person or thing"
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

##### Gain 1: kotobahub:lesson_content_blocks:e22e0bf2-6451-568d-8c92-ed68518961b4:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan ある untuk benda/tumbuhan dari いる untuk orang/hewan, tepat untuk diagnosis kesalahan verba keberadaan. Teks Say what is there: Use ある for things and plants, and いる for people and animals. Both describe existence. They do not identify something in the way です does. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson existence-of-things-and-people; checksum bb52609f3e0022012ac706f6772c7b81b076c55720530373bc6bfc952e483c7d. [Katalog sumber](../SOURCES.md#source-898f2f506d3c5263db4d).

```json
{
  "body": "<p>Use <strong>ある</strong> for things and plants, and <strong>いる</strong> for people and animals. Both describe existence. They do not identify something in the way です does.</p>",
  "title": "Say what is there"
}
```

##### Gain 2: kotobahub:skills:83d96297-5c72-579b-b3a0-b2ce1387cdce:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use いる for the existence of people and animals. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:47e82053-801c-54d3-8648-9e38295c1dbf:en](../SOURCES.md#source-76e77695b9712d68a00b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Places around home and school. Penjelasan makna/pemakaian kosakata: 家（いえ） means house or home; 学校（がっこう） means school; 教室（きょうしつ） means classroom. 図書館（としょかん） is a library, and 駅（えき） is a train station. The less common reading ずしょかん for 図書館 is also recorded in the dictionary. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4b0751a2-2883-50b5-90fd-dcd3fbdce78b:en](../SOURCES.md#source-beb6bfb03ed47027aa30) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_noun_ga_aru. Isi yang ditinjau: あれは図書館がある学校です。 |
| [kotobahub:lesson_content_blocks:89ea13ef-58c8-5fbc-9b2e-c7767bdaac50:en](../SOURCES.md#source-a304dfc603262a898577) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_noun_ga_aru: にわがある家。／にわのある家。 |
| [kotobahub:lesson_content_blocks:de1e414d-2b8a-579d-b5a6-8c4677a51b30:en](../SOURCES.md#source-3be497cf4ffde2cafce9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Describe a place by what it has. Uraian membahas n5_noun_ga_aru. Isi yang ditinjau: Put the plain phrase noun + がある before another noun: にわがある家 means a house with a garden. The entire phrase describes 家. Use ある, not あります, directly before the noun. In this pattern の can replace が: にわのある家. |
| [kotobahub:skills:0b74dde6-a963-50a3-9f02-279cd356e347:en](../SOURCES.md#source-580b0703784624c1fa0f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_eki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 駅: railway station; train station; staging post on a highway (in pre-modern Japan). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:11bca24c-f0a4-5bb5-8bfa-80714b9948b6:en](../SOURCES.md#source-fc8795901eaf3a48d9ac) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_kyoushitsu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教室: classroom; lecture room; department (in a university). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:37a33673-4ac6-5e21-8bf6-5299bd965755:en](../SOURCES.md#source-eeb4548731755f451ae9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_toshokan, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 図書館: library. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:870ac218-1399-5773-95a9-74e8bc42a331:en](../SOURCES.md#source-a32ffded5ea6cda16212) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_ie, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 家: house; residence; dwelling. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9ddd069c-4c74-58fe-9796-0957715b719a:en](../SOURCES.md#source-04b622bbe6408434b888) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_home_school_locations_gakkou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 学校: school. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a883a4f9-a516-5b47-99b5-b0b561432e91:en](../SOURCES.md#source-dd6fb9eb3d325028a14c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_noun_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Noun GA Aru: Place noun + がある before another noun to describe what it has.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:existence-of-things-and-people tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-053 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
