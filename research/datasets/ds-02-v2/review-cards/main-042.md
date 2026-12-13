# main-042 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N5/en.

Family: lesson-family:i-adjective-core-usage. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Ringan menggantikan berat; tindakan dan tujuan tetap benar, tata bahasa tetap valid.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Pesan utama yang dinilai adalah membawa tas ke sekolah; berat/ringan diperlakukan sebagai modifier pendukung, bukan predikasi inti sejajar seperti murah/mahal pada main-051. Meaning40 dan skor79 dipertahankan dengan batas interpretasi ini untuk diperiksa peneliti.

Catatan ground truth ADR v1:

軽い mengganti 重い. Meaning 40/final 79 dapat dipertahankan bila berat tas ditetapkan sebagai detail pendukung dan tindakan membawa ke sekolah sebagai pesan utama; nyatakan batas ini agar konsisten dengan predikasi harga pada main-051.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "I Adjective Noun Modifier",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_i_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000084"
  },
  "question": {
    "skillCode": "n5_i_adjective_noun_modifier",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I take a heavy bag to school.",
    "referenceAnswer": "学校へ重いかばんを持って行きます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "がっこうへかるいかばんをもっていきます。",
    "normalizedKanji": "学校へ軽いかばんを持って行きます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Pesan utama yang dinilai adalah membawa tas ke sekolah; berat/ringan diperlakukan sebagai modifier pendukung, bukan predikasi inti sejajar seperti murah/mahal pada main-051. Meaning40 dan skor79 dipertahankan dengan batas interpretasi ini untuk diperiksa peneliti. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pesan utama yang dinilai adalah membawa tas ke sekolah; berat/ringan diperlakukan sebagai modifier pendukung, bukan predikasi inti sejajar seperti murah/mahal pada main-051. Meaning40 dan skor79 dipertahankan dengan batas interpretasi ini untuk diperiksa peneliti.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 79,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 40,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "学校へ軽いかばんを持って行きます。",
      "がっこうへかるいかばんをもっていきます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

19 sumber dari 2 chunk eligible; 10 gain positif dan 9 gain 0. V1: 2 judgment; v2: 19. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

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

##### Gain 1: kotobahub:lesson_content_blocks:40e85258-68f2-57bf-94c8-3610332e6ec9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: おいしい: delicious or tasty. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.

Sumber EN, lesson i-adjective-core-usage; checksum bd7716e236938fe6bc64bf1ecf253fed0d32a4a8847697c2e1ab9cae2c1220dc. [Katalog sumber](../SOURCES.md#source-7922245f1a0ec3c01788).

```json
{
  "body": "<p>Use おいしい（美味しい） for food or drink that tastes good. おいしい料理 means ‘delicious food.’ この料理はおいしいです describes its taste politely.</p>",
  "title": "おいしい: delicious or tasty"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’ い形容詞 ＋ 名詞 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson i-adjective-core-usage; checksum 9ee4e58829104944d02e0bd40bb14347ff1c62f592a3751c8cd0f7dd236b24f9. [Katalog sumber](../SOURCES.md#source-bda97b1d07cf74f271ea).

```json
{
  "skillCode": "n5_i_adjective_noun_modifier",
  "ALL": "<p>Keep the adjective unchanged directly before a noun: 小さいかばん means ‘a small bag.’ Do not insert な or の. Compare このかばんは小さいです, ‘This bag is small,’ with これは小さいかばんです, ‘This is a small bag.’</p><p>い形容詞 ＋ 名詞</p>",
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

##### Gain 1: kotobahub:lesson_content_blocks:9f2b39f6-2545-53d0-95c3-60f97a949bfb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: Contoh Jepang memperagakan n5_i_adjective_noun_modifier. Isi yang ditinjau: これは安い時計です。

Sumber EN, lesson i-adjective-core-usage; checksum e3893db4ae0abb2c09cf016f2a58a544e3855497b59d1308232dcd1b0b0bdf5e. [Katalog sumber](../SOURCES.md#source-69250944605a671b3ea2).

```json
{
  "japaneseSentence": "<p>これは安い時計です。</p>",
  "translation": "<p>This is an inexpensive watch.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:d657c41a-ca42-50f0-a323-1b8d5ea72570:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan posisi adjektiva-i sebagai predikat dan sebelum nomina; mendukung pemilihan konstruksi latihan. Teks Describe what something is like: Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson i-adjective-core-usage; checksum 7affd33a2ffd2dae2fd72a6ea6a1e9c89ca00cc109b8cde2da321c344f7a6653. [Katalog sumber](../SOURCES.md#source-63c17eef97862d72d684).

```json
{
  "body": "<p>Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun.</p>",
  "title": "Describe what something is like"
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

##### Gain 1: kotobahub:lesson_content_blocks:fbe3e721-5fe8-5830-9552-aaa3e9fa3324:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_i_adjective_noun_modifier: 大きい: big or large. Uraian membahas n5_i_adjective_noun_modifier, n5_i_adjective_predicate. Isi yang ditinjau: 大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.

Sumber EN, lesson i-adjective-core-usage; checksum 95ef3a9076a1e75de335e7803323660a9395a4e09d7167fd4b262e3854aa0bc4. [Katalog sumber](../SOURCES.md#source-daade429d69d17ea9b2e).

```json
{
  "body": "<p>大きい（おおきい） describes a large size. 大きいかばん is ‘a big bag,’ and このかばんは大きいです means ‘This bag is big.’ Keep the final い in both positions.</p>",
  "title": "大きい: big or large"
}
```

##### Gain 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a noun by placing an i-adjective directly before it. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:5d7ce520-2912-5ddb-92fe-78ad44567646:en](../SOURCES.md#source-dc1eeb7a5305f7dcb6e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_predicate: An い-adjective can finish a sentence by itself: このかばんは大きい means ‘This bag is big.’ Add です to make it polite: このかばんは大きいです. Keep the final い. Do not put だ after an い-adjective. 話題は ＋ い形容詞（＋です）。 |
| [kotobahub:lesson_content_blocks:e1508427-dbad-5d08-abb6-24dad756a372:en](../SOURCES.md#source-749b6193e3b2d2229412) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_predicate. Isi yang ditinjau: このりんごはおいしいです。 |
| [kotobahub:skills:00c8e818-c2a4-5868-8236-1ee811a7b3d7:en](../SOURCES.md#source-c9d76742c855d5ef5fec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_yasui, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 安い: cheap; inexpensive; calm. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e628b6e-c2f6-5b92-adbc-d1af639696b9:en](../SOURCES.md#source-0fee6c76b9c3952f2dcb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata いい: good; excellent; fine. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48f8df1f-ed83-5fcf-9164-f3540eb6ae0b:en](../SOURCES.md#source-ec0f04361ec3c81caee6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_ookii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 大きい: big; large; great. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8d35b5cf-1e2d-54d1-9cdd-d0c6a05143f0:en](../SOURCES.md#source-ee2de70e1585899de2d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Predicate: Describe a topic with an i-adjective at the end of a sentence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8f392041-8552-523c-b88e-60ad574735ea:en](../SOURCES.md#source-5a532672bd806cbdc074) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_oishii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 美味しい: good(-tasting); nice; delicious. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d5958da6-5632-513c-ada8-be09d499e070:en](../SOURCES.md#source-f188fbcd5a4fa1c64e08) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_chiisai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 小さい: small; little; tiny. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ee3149d4-40d7-5315-a40e-84feec06b470:en](../SOURCES.md#source-4d080ce7ffb07c567e62) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_inventory_basic_takai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 高い: high; tall; expensive. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:i-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-042 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
