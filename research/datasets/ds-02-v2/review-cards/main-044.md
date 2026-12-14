# main-044 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Family: lesson-family:na-adjective-core-usage. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Makna jelas tetapi modifier memerlukan な, bukan の; pengurangan grammar dan naturalness perlu konfirmasi peneliti.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

便利の辞書 salah secara lokal, seharusnya 便利な辞書. Meaning 60, grammar 20, naturalness 5 memberi 85 dan is_correct=true sesuai threshold80; benar berarti lolos ambang, bukan tanpa kesalahan.

## Revisi qrels setelah review ADR v2

Status: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.

- evaluate: [kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en](../SOURCES.md#source-905a463ec13729c9ba68), gain 0 -> 1. Definisi 便利 (べんり), convenient/handy/useful, termasuk kategori adjectival noun, membantu memverifikasi makna useful dan kelas kata pada jawaban 便利の辞書. Tetap memerlukan aturan modifier な untuk koreksi grammar; gain1. Asal: ADR_V2_REVIEW.

- evaluate: [kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en](../SOURCES.md#source-9356eae8c096e639dd4c), gain 0 -> 1. Contoh この駅は便利です dan terjemahan convenient mendukung makna leksikal 便利 yang benar-benar dipakai pada jawaban 便利の辞書. Seperti definisi kosakata yang dikoreksi ADR, dukungannya parsial; koreksi penghubung tetap memerlukan aturan な. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "NA Adjective Noun Modifier",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000088"
  },
  "question": {
    "skillCode": "n5_na_adjective_noun_modifier",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "This is a useful dictionary.",
    "referenceAnswer": "これは便利な辞書です。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "これはべんりのじしょです。",
    "normalizedKanji": "これは便利の辞書です。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Makna jelas tetapi modifier memerlukan な, bukan の; pengurangan grammar dan naturalness perlu konfirmasi peneliti. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "便利の辞書 salah secara lokal, seharusnya 便利な辞書. Meaning 60, grammar 20, naturalness 5 memberi 85 dan is_correct=true sesuai threshold80; benar berarti lolos ambang, bukan tanpa kesalahan.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Makna jelas tetapi modifier memerlukan な, bukan の; pengurangan grammar dan naturalness perlu konfirmasi peneliti.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 85,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 20,
      "naturalness": 5
    },
    "equivalent_submitted_answers": [
      "これは便利の辞書です。",
      "これはべんりのじしょです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

17 sumber dari 2 chunk eligible; 11 gain positif dan 6 gain 0. V1: 2 judgment; v2: 17. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:291d76cb-3755-5839-89b9-e901194dd8d9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: きれい: pretty or clean. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.

Sumber EN, lesson na-adjective-core-usage; checksum b990910737f66388b0c51656acbe51754002052e895f51120967593f91c93036. [Katalog sumber](../SOURCES.md#source-ad9a488aabb46d4d4dd3).

```json
{
  "body": "<p>きれい（綺麗） describes beauty or cleanliness: きれいな花 is ‘a pretty flower,’ while 部屋はきれいです can mean ‘The room is clean.’ Although its reading ends in い, it is a な-adjective: use きれいな before a noun and きれいです as a polite predicate.</p>",
  "title": "きれい: pretty or clean"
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

##### Gain 1: kotobahub:lesson_content_blocks:899d218c-e0ac-5151-a07f-7a96b5301f83:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 有名: famous. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’

Sumber EN, lesson na-adjective-core-usage; checksum 8644c8998a5a50bf0036a22d8356b9ca580292ee8381f90cba17317a2a407948. [Katalog sumber](../SOURCES.md#source-9b88c559dff8192de327).

```json
{
  "body": "<p>有名（ゆうめい） describes someone or something known by many people. 有名な店 is ‘a famous shop.’ 店は有名です means ‘The shop is famous.’</p>",
  "title": "有名: famous"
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

##### Gain 1: kotobahub:lesson_content_blocks:d7ff88ca-734d-573c-94ab-93464c002efd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: Contoh Jepang memperagakan n5_na_adjective_noun_modifier. Isi yang ditinjau: これは有名な店です。

Sumber EN, lesson na-adjective-core-usage; checksum 42afa5a4ea8607bf2cd2e7d6879cf9f3e0a07fe241aaf93f89177eb91e6e668a. [Katalog sumber](../SOURCES.md#source-bfaacfa291109a889b86).

```json
{
  "japaneseSentence": "<p>これは有名な店です。</p>",
  "translation": "<p>This is a famous shop.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:e77e7080-3947-5834-ab30-f749cd1f75bc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_na_adjective_noun_modifier: 便利: convenient or useful. Uraian membahas n5_na_adjective_noun_modifier, n5_na_adjective_predicate. Isi yang ditinjau: 便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.

Sumber EN, lesson na-adjective-core-usage; checksum 9e0e3401500bff4e45703db1ba7c43bce99af2c101b08049dc1b35caf513aa5f. [Katalog sumber](../SOURCES.md#source-a2407b7883b0eae7e19a).

```json
{
  "body": "<p>便利（べんり） describes something that makes a task or daily life easier. 便利な道具 means ‘a useful tool,’ and この駅は便利です means ‘This station is convenient.’ Choose ‘useful’ or ‘convenient’ to fit the situation.</p>",
  "title": "便利: convenient or useful"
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

##### Gain 1: kotobahub:lesson_content_blocks:f41562fe-d53f-5583-b00f-535639e213b8:en

Revisi qrels v2, menunggu review ulang peneliti. Contoh この駅は便利です dan terjemahan convenient mendukung makna leksikal 便利 yang benar-benar dipakai pada jawaban 便利の辞書. Seperti definisi kosakata yang dikoreksi ADR, dukungannya parsial; koreksi penghubung tetap memerlukan aturan な.

Sumber EN, lesson na-adjective-core-usage; checksum 8af6c9af12b52fd6a461c95573121afde8a24dbf03c5f748db44e83263180492. [Katalog sumber](../SOURCES.md#source-9356eae8c096e639dd4c).

```json
{
  "japaneseSentence": "<p>この駅は便利です。</p>",
  "translation": "<p>This station is convenient.</p>"
}
```

##### Gain 1: kotobahub:skills:0a797f11-700a-58a7-9561-f84a156e0e10:en

Revisi qrels v2, menunggu review ulang peneliti. Definisi 便利 (べんり), convenient/handy/useful, termasuk kategori adjectival noun, membantu memverifikasi makna useful dan kelas kata pada jawaban 便利の辞書. Tetap memerlukan aturan modifier な untuk koreksi grammar; gain1.

Sumber EN, lesson na-adjective-core-usage; checksum 01d8f92c1b22dc1049f1223b05aa3fc6cda9325d062fb6a0689ca2363b7aee8d. [Katalog sumber](../SOURCES.md#source-905a463ec13729c9ba68).

```json
{
  "canonical": {
    "vocabulary": {
      "fields": [],
      "readings": [
        "べんり"
      ],
      "priorityTags": [
        "ichi1",
        "news1",
        "nf06"
      ],
      "partsOfSpeech": [
        "adjectival nouns or quasi-adjectives (keiyodoshi)"
      ],
      "primarySpelling": "便利",
      "alternateSpellings": [],
      "commonnessRankBucket": "VERY_COMMON",
      "jlptSignalCandidates": [
        {
          "level": "N5",
          "scope": "VOCABULARY",
          "provider": "YOMITAN_JLPT_VOCAB",
          "confidence": "HEURISTIC"
        }
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "便利",
    "description": "Recognize and recall the vocabulary item 「便利」 with its core meaning and reading.",
    "vocabulary": {
      "glosses": [
        "convenient",
        "handy",
        "useful"
      ]
    }
  },
  "localized_language": "EN"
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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:ed5c7db3-3f0f-53dc-a53c-0244392bd256:en](../SOURCES.md#source-1083af55e0f5941b201b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_na_adjective_predicate: Use the adjective stem with です for a polite statement: この町は静かです means ‘This town is quiet.’ Its plain statement with だ is この町は静かだ. Do not add な before だ or です. In casual conversation the stem may stand alone; include だ when an exercise requests だ style. 話題は ＋ な形容詞の語幹 ＋ だ／です。 |
| [kotobahub:skills:2107833a-6c7f-56b9-9708-87741fd7b3ad:en](../SOURCES.md#source-b5d35a47d6a9611724b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_yuumei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 有名: famous; well-known. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5ed44a97-0195-5c29-990d-224f03f157b8:en](../SOURCES.md#source-8d96d9cd2660a97b82ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_genki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 元気: lively; full of spirit; energetic. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:706265a9-bf98-5242-a658-30c73c312967:en](../SOURCES.md#source-7b4fa92477ddadf75cc1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NA Adjective Predicate: Describe a topic with a na-adjective followed by だ or です.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9070586f-5750-50ca-9875-1bbea1b58a40:en](../SOURCES.md#source-0f92156cbf789966fc59) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_kirei, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 綺麗: pretty; lovely; beautiful. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b65263e3-f783-5e66-9684-7d0c06edcf06:en](../SOURCES.md#source-7b4cd3270add20ea8ca9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_na_adjective_inventory_basic_shizuka, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 静か: quiet; silent; slow. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:na-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-044 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
