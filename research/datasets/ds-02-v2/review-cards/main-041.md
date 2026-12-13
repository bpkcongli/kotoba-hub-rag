# main-041 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/id.

Family: lesson-family:i-adjective-core-usage. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Predikat adjektiva-i, makna dan kesopanan sesuai.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Ruangan dingin diterjemahkan この部屋は寒いです; kana sesuai kanji dan assessment 60/30/10 = 100 didukung.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_predicate",
        "title": "Predikat Kata Sifat i",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_predicate"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_predicate",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000082"
  },
  "question": {
    "skillCode": "n5_i_adjective_predicate",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ruangan ini dingin.",
    "referenceAnswer": "この部屋は寒いです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このへやはさむいです。",
    "normalizedKanji": "この部屋は寒いです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Predikat adjektiva-i, makna dan kesopanan sesuai. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Ruangan dingin diterjemahkan この部屋は寒いです; kana sesuai kanji dan assessment 60/30/10 = 100 didukung.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Predikat adjektiva-i, makna dan kesopanan sesuai.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 100,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "この部屋は寒いです。",
      "このへやはさむいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

19 sumber dari 2 chunk eligible; 6 gain positif dan 13 gain 0. V1: 2 judgment; v2: 19. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:40e85258-68f2-57bf-94c8-3610332e6ec9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_predicate: おいしい: delicious or tasty. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.

Sumber ID, lesson i-adjective-core-usage; checksum 2bb13da2245317ace8fb9530bf4e90cab27a2acd583a4d3802423adffccc8538. [Katalog sumber](../SOURCES.md#source-82cb10f9f4e467ddd9ed).

```json
{
  "body": "<p>Gunakan おいしい（美味しい） untuk makanan atau minuman yang rasanya enak. おいしい料理 berarti ‘makanan yang lezat.’ この料理はおいしいです menjelaskan rasanya dengan sopan.</p>",
  "title": "おいしい: enak atau lezat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata sifat い dapat mengakhiri kalimat: このかばんは大きい berarti ‘Tas ini besar.’ Tambahkan です agar sopan: このかばんは大きいです. Pertahankan い di akhir kata. Jangan menambahkan だ setelah kata sifat い. 話題は ＋ い形容詞（＋です）。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson i-adjective-core-usage; checksum a9a174e45f7552255ebb7d9c94df1d27c635e39a42b717136d16f06c2b6077bb. [Katalog sumber](../SOURCES.md#source-6f11b083d945cac6f374).

```json
{
  "skillCode": "n5_i_adjective_predicate",
  "ALL": "<p>Kata sifat い dapat mengakhiri kalimat: このかばんは大きい berarti ‘Tas ini besar.’ Tambahkan です agar sopan: このかばんは大きいです. Pertahankan い di akhir kata. Jangan menambahkan だ setelah kata sifat い.</p><p>話題は ＋ い形容詞（＋です）。</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:e1508427-dbad-5d08-abb6-24dad756a372:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_predicate: Contoh Jepang memperagakan n5_i_adjective_predicate. Isi yang ditinjau: このりんごはおいしいです。

Sumber ID, lesson i-adjective-core-usage; checksum a8e12f7d3006dba545b45acd58d3c27252bf716d73005e6f68bc3e9c306e9126. [Katalog sumber](../SOURCES.md#source-f4e2d66392b7efe1e8f1).

```json
{
  "japaneseSentence": "<p>このりんごはおいしいです。</p>",
  "translation": "<p>Apel ini enak.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbe3e721-5fe8-5830-9552-aaa3e9fa3324:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_predicate: 大きい: big or large. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: 大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.

Sumber ID, lesson i-adjective-core-usage; checksum 6604e0fbd8b9e3d574fa04026b292d2ef713e64043ab1b5eb261b7a991745337. [Katalog sumber](../SOURCES.md#source-1f6ca30c93aa82f1335a).

```json
{
  "body": "<p>大きい（おおきい） menjelaskan ukuran yang besar. 大きいかばん berarti ‘tas besar,’ sedangkan このかばんは大きいです berarti ‘Tas ini besar.’ Pertahankan い di akhir kata pada kedua posisi.</p>",
  "title": "大きい: besar"
}
```

##### Gain 2: kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Deskripsikan topik dengan kata sifat i di akhir kalimat. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson i-adjective-core-usage; checksum 989967da1435722f9f3ee36985d4c34e55b054faf7764dc4de410e242ec26da1. [Katalog sumber](../SOURCES.md#source-31f907627b68e43e0b8d).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "I Adjective Predicate",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "I Adjective Predicate"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Predikat Kata Sifat i",
    "description": "Deskripsikan topik dengan kata sifat i di akhir kalimat.",
    "grammar": {
      "meaning": "Deskripsikan topik dengan kata sifat i di akhir kalimat."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:04a563f2-f4b4-5566-b2de-558b97fbe819:id](../SOURCES.md#source-45be301b72f58bacf04e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: いい: good. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: いい means ‘good,’ ‘excellent,’ or ‘fine,’ depending on the situation. いい店 is ‘a good shop.’ よい is also a valid base form with the same meaning. Both can describe a noun directly. |
| [kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:id](../SOURCES.md#source-6298a4b688e52ea25f2a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_noun_modifier: Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’ い形容詞 ＋ 名詞 |
| [kotobahub:lesson_content_blocks:835f97df-9bf9-58bb-b074-5254ad78586d:id](../SOURCES.md#source-4d768e5aa2f17b17fa1f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: 高い: expensive, high, or tall. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 高い（たかい） describes a high price, position, or height. 高い時計 usually means ‘an expensive watch,’ while 高い山 means ‘a high mountain.’ Use the noun and situation to choose the meaning. |
| [kotobahub:lesson_content_blocks:9f2b39f6-2545-53d0-95c3-60f97a949bfb:id](../SOURCES.md#source-adf4ec2b1929f8d2b22d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_noun_modifier. Isi yang ditinjau: これは安い時計です。 |
| [kotobahub:lesson_content_blocks:cbaf571a-294b-573b-a2c9-e76f7a302363:id](../SOURCES.md#source-697fc306f62f60af80b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: 安い: inexpensive. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: Use 安い（やすい） for a low price: 安いかばん means ‘an inexpensive bag.’ In this lesson, use 安い for cost. A low price does not by itself mean poor quality. |
| [kotobahub:lesson_content_blocks:dff07255-304d-506f-8a1e-af1cc1d98959:id](../SOURCES.md#source-7a4552d2f468faa430d0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: 小さい: small. Uraian membahas n5_i_adjective_noun_modifier. Isi yang ditinjau: 小さい（ちいさい） describes a small size and contrasts with 大きい. 小さい箱 means ‘a small box.’ Write the full reading ちいさい; both consecutive い are part of the word. |
| [kotobahub:skills:00c8e818-c2a4-5868-8236-1ee811a7b3d7:id](../SOURCES.md#source-0c990dcd5e4131f63791) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_yasui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 安い: cheap; inexpensive; calm. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e628b6e-c2f6-5b92-adbc-d1af639696b9:id](../SOURCES.md#source-e88adb28b389cf2fcc64) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata いい: good; excellent; fine. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:id](../SOURCES.md#source-9fa28c5c474076e988c5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_noun_modifier, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Noun Modifier: Describe a noun by placing an i-adjective directly before it.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48f8df1f-ed83-5fcf-9164-f3540eb6ae0b:id](../SOURCES.md#source-c301e5b9fc1cd214f63c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ookii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 大きい: big; large; great. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8f392041-8552-523c-b88e-60ad574735ea:id](../SOURCES.md#source-d9639a8f540338dcb3b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_oishii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 美味しい: good(-tasting); nice; delicious. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d5958da6-5632-513c-ada8-be09d499e070:id](../SOURCES.md#source-185ace8a2e157bcc5c87) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_chiisai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 小さい: small; little; tiny. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ee3149d4-40d7-5315-a40e-84feec06b470:id](../SOURCES.md#source-afbc423003dd55c2a17f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_takai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 高い: high; tall; expensive. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:i-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-041 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
