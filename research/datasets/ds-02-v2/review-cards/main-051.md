# main-051 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Family: lesson-family:adjective-past-negative-and-joining+i-adjective-core-usage. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Tiga sifat pada dua objek; murah berubah menjadi mahal sedangkan sifat lain dan konjugasi benar.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Murah menjadi mahal membalik salah satu predikasi inti yang sejajar dengan baru dan luas. Anchor meaning20 berlaku walaupun informasi lain benar.

Catatan ground truth ADR v1:

REVISI: murah menjadi mahal membalik salah satu predikasi inti yang sejajar dengan baru dan luas. Anchor meaning40 mensyaratkan tidak ada pembalikan proposisi inti; usulkan meaning20/final49, bukan40/79.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_adjective_te_joining",
        "title": "Adjective TE Joining",
        "lessonSlug": "adjective-past-negative-and-joining",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_i_adjective_predicate",
        "title": "I Adjective Predicate",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_adjective_te_joining"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_adjective_te_joining",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "adjective-past-negative-and-joining",
        "level": 1
      },
      {
        "lessonSlug": "i-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000102"
  },
  "question": {
    "skillCode": "n5_adjective_te_joining",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "This apartment is new and cheap, and the rooms are spacious.",
    "referenceAnswer": "このアパートは新しくて安いです。部屋も広いです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このアパートはあたらしくてたかいです。へやもひろいです。",
    "normalizedKanji": "このアパートは新しくて高いです。部屋も広いです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Murah menjadi mahal membalik salah satu predikasi inti yang sejajar dengan baru dan luas. Anchor meaning20 berlaku walaupun informasi lain benar. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Murah menjadi mahal membalik salah satu predikasi inti yang sejajar dengan baru dan luas. Anchor meaning20 berlaku walaupun informasi lain benar.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 49,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 20,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "このアパートは新しくて高いです。部屋も広いです。",
      "このアパートはあたらしくてたかいです。へやもひろいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

17 sumber dari 3 chunk eligible; 7 gain positif dan 10 gain 0. V1: 2 judgment; v2: 17. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1430e530-d58e-5d4f-9454-98646282987d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_adjective_te_joining: Contoh Jepang memperagakan n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: 昨日の店は安くておいしかったです。

Sumber EN, lesson adjective-past-negative-and-joining; checksum ff0c367b467bf7768b9acd0f623ad62ff0dd867292d94ef48548b0840a23c17d. [Katalog sumber](../SOURCES.md#source-41c4bf987182b12a6dd1).

```json
{
  "japaneseSentence": "<p>昨日の店は安くておいしかったです。</p>",
  "translation": "<p>The restaurant we visited yesterday was inexpensive and its food was delicious.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5b185cb1-b72b-52f4-88fc-3996219f142b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_adjective_te_joining: Nouns and な-adjectives change their copula. Uraian membahas n5_na_adjective_predicate, n5_adjective_te_joining, n5_i_adjective_past. Isi yang ditinjau: Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 9da263bee40e744df4b72a073b81a83b3dd0e93c3fee679032c7c2b38dce5997. [Katalog sumber](../SOURCES.md#source-c5fd44c3f1eb4573d14e).

```json
{
  "body": "<p>Compare the plain endings: 静かだ → 静かではない → 静かだった → 静かではなかった. A noun follows the same pattern: 学生だ → 学生ではない → 学生だった → 学生ではなかった. じゃない and じゃなかった are conversational alternatives. Unlike an い-adjective, 静か does not become 静かくない. For polite past statements, use 静かでした or 学生でした. In a linked description, leave tense on the final predicate: 安くておいしかった, not 安かったくておいしかった.</p>",
  "title": "Nouns and な-adjectives change their copula"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6228e78f-d425-5484-a42e-d94f076e61c0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_adjective_te_joining: いい uses the よい stem. Uraian membahas n5_i_adjective_negative, n5_i_adjective_past, n5_i_adjective_negative_past, n5_adjective_te_joining. Isi yang ditinjau: The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 4d12fb5ab447bf1aae789d245ba80476ba1da6b03cc7d6138c0d6468d97d3fc2. [Katalog sumber](../SOURCES.md#source-42bcab2878e792994cd6).

```json
{
  "body": "<p>The common adjective いい, “good”, changes from よい: its negative is よくない, past is よかった, negative past is よくなかった, and joining form is よくて. Keep these together as one irregular family.</p>",
  "title": "いい uses the よい stem"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6d37bc77-f1ed-5d7f-bb1b-8ea12d2535e7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_adjective_te_joining: Contoh Jepang memperagakan n5_adjective_te_joining, n5_adjective_noun_de_joining. Isi yang ditinjau: 昨日の部屋は広くてきれいで静かでした。

Sumber EN, lesson adjective-past-negative-and-joining; checksum 89a8bf61c4a57f530665617c16539ea00a7cae468df0215f545f61671ba922eb. [Katalog sumber](../SOURCES.md#source-a60a64178b4f4de51d0e).

```json
{
  "japaneseSentence": "<p>昨日の部屋は広くてきれいで静かでした。</p>",
  "translation": "<p>The room we used yesterday was spacious, clean, and quiet.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8e23ab06-cbdf-5da7-8558-9c72bf98104a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 3f4eff0b5e4ae77d722fc77ac79405eea73439137c13aad3735b0f627deb21c0. [Katalog sumber](../SOURCES.md#source-aa35301e21f65956374b).

```json
{
  "skillCode": "n5_adjective_te_joining",
  "ALL": "<p>When another description follows, remove the final い and add くて: 明るい → 明るくて. この部屋は明るくて静かです means “This room is bright and quiet.” The first adjective uses a joining form; the sentence ends with the final description.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 2: kotobahub:skills:4fb42f36-7c1a-5eb3-bd8d-5f75b782b97c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Join a description to the next phrase using an i-adjective in くて. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson adjective-past-negative-and-joining; checksum 8f35fbb50fac67b1d1459b0eb325318ab3cbaa8888076fb4ef5ac32c2cbc04cf. [Katalog sumber](../SOURCES.md#source-fc66828dd8c7b6630aea).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Adjective TE Joining",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Adjective TE Joining"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Adjective TE Joining",
    "description": "Practice the adjective te joining pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Join a description to the next phrase using an i-adjective in くて."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:1073f740-d02b-5eb3-834c-c8c8acf4a37e:en](../SOURCES.md#source-1a7bf2566b7bccc7aa17) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_negative. Isi yang ditinjau: このかばんは重くないです。 |
| [kotobahub:lesson_content_blocks:393bf85b-59b5-51c7-ab84-35d4fbfccae2:en](../SOURCES.md#source-371239baee4709e5cc04) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative: For the plain negative of an い-adjective, remove its final い and add くない: 高い → 高くない, “not expensive”. For a polite sentence, add です after the completed form: 高くないです. Do not add じゃない directly to an い-adjective. |
| [kotobahub:lesson_content_blocks:559ee213-3ca1-5260-8f86-985e32f6beef:en](../SOURCES.md#source-79a561d75acc3ece2e3f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_negative_past: Remove the final い and add くなかった: 暑い → 暑くなかった, “was not hot”. You can also build it from the negative: 暑くない → 暑くなかった. Add です after the whole form when speaking politely. |
| [kotobahub:lesson_content_blocks:58c0aa84-fa59-5a87-9eb8-71677a8a665a:en](../SOURCES.md#source-d4b3bd5a4686d88a0eae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_i_adjective_past: To describe a past state, remove the final い and add かった: 忙しい → 忙しかった, “was busy”. Add です for a polite sentence: 忙しかったです. The adjective already marks the past, so do not use 忙しいでした. |
| [kotobahub:lesson_content_blocks:b5516de8-017a-53c1-8cb2-1ab89f37542b:en](../SOURCES.md#source-c442d45abfd7e6166004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_adjective_noun_de_joining: Attach で to a な-adjective stem or a noun: 静か → 静かで; 学生 → 学生で. この町は静かで便利です means “This town is quiet and convenient.” 兄は学生で親切です means “My older brother is a student and is kind.” This で connects descriptions; it does not mark the place where an action happens. きれい is a な-adjective despite ending in い, so use きれいで. |
| [kotobahub:lesson_content_blocks:e84158bb-9aca-5739-a5ae-8b89174cb259:en](../SOURCES.md#source-a55904e745c951ed2c07) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_i_adjective_past. Isi yang ditinjau: 昨日は寒かったです。 |
| [kotobahub:skills:76a7e25a-7e15-53d7-be7d-545ca32f2dba:en](../SOURCES.md#source-7c164bc75706f6d77bd0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Past: Make an i-adjective past with かった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:76fd343e-defa-5439-9fa8-286776859e70:en](../SOURCES.md#source-437063df449f3ff0b30b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_adjective_noun_de_joining, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Adjective Noun DE Joining: Join descriptions using a na-adjective or noun followed by で.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:aee89ad9-68c9-5dcd-95fe-b64e2d0751e7:en](../SOURCES.md#source-7382a97be5b7f51f6b90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative_past, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative Past: Express a past negative description with くなかった.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:dd7944fc-f7cb-5f03-9710-fdd16d6e903f:en](../SOURCES.md#source-7f23e39cea502ebec232) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill I Adjective Negative: Make an i-adjective negative with くない.. Identitas fungsi berasal dari isi definisi skill ini. |

#### Evidence pendamping di luar filter runtime

Sesuai keputusan pengguna 14 Desember 2026, filter evaluate tetap. Evidence berikut dari review ADR disimpan untuk penilaian pedagogis, terpisah dari universe dan denominator retrieval. Sumber ini tidak dianggap gain 0.

- Usulan ADR gain 1: [kotobahub:lesson_content_blocks:d657c41a-ca42-50f0-a323-1b8d5ea72570:en](../SOURCES.md#source-63c17eef97862d72d684). Membedakan posisi adjektiva-i sebagai predikat dan sebelum nomina; mendukung pemilihan konstruksi latihan. Teks Describe what something is like: Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

```json
{
  "body": "<p>Use an い-adjective to describe an object or a state. You can use it at the end of a sentence or put it directly before a noun.</p>",
  "title": "Describe what something is like"
}
```

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:adjective-past-negative-and-joining+i-adjective-core-usage tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-051 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
