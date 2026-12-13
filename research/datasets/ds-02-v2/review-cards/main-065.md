# main-065 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Family: lesson-family:becoming-and-evaluating. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Jenis teh tidak ditentukan; teh hitam merupakan pilihan sah. Tidak menganggap お茶 satu-satunya jawaban.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Teh generik tidak membatasi jenis; 紅茶 adalah pilihan jenis teh yang sah, sehingga100 dapat diterima. Jangan menganggap お茶 wajib verbatim.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_choice_ni_suru",
        "title": "Pilihan dengan ni suru",
        "lessonSlug": "becoming-and-evaluating",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_choice_ni_suru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_choice_ni_suru",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-and-evaluating",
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
    "requestId": "91000000-0000-4000-8000-000000000130"
  },
  "question": {
    "skillCode": "n5_choice_ni_suru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Untuk minuman saya, saya akan memilih teh.",
    "referenceAnswer": "飲み物はお茶にします。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "のみものはこうちゃにします。",
    "normalizedKanji": "飲み物は紅茶にします。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Jenis teh tidak ditentukan; teh hitam merupakan pilihan sah. Tidak menganggap お茶 satu-satunya jawaban. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Teh generik tidak membatasi jenis; 紅茶 adalah pilihan jenis teh yang sah, sehingga100 dapat diterima. Jangan menganggap お茶 wajib verbatim.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Jenis teh tidak ditentukan; teh hitam merupakan pilihan sah. Tidak menganggap お茶 satu-satunya jawaban.",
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
      "飲み物は紅茶にします。",
      "のみものはこうちゃにします。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

18 sumber dari 2 chunk eligible; 6 gain positif dan 12 gain 0. V1: 2 judgment; v2: 18. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:01c94596-efa6-5438-b3ad-67821af49583:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Check the meaning before the ending. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: First decide whether the sentence describes a changed state, a selected option, or an excessive amount. Then build the expression from the word type. 高くなりました reports a change in price, while 高すぎます says the price is beyond an acceptable level.

Sumber ID, lesson becoming-and-evaluating; checksum 43d8084c568d9f1585022448b1a9903e2e8bb2b7a0e3c540f11b6f6d568d7b62. [Katalog sumber](../SOURCES.md#source-fe9726a7f2d69926a709).

```json
{
  "body": "<p>Tentukan dahulu apakah kalimatnya menjelaskan keadaan yang berubah, pilihan yang diambil, atau kadar yang berlebihan. Setelah itu, bentuk ungkapannya sesuai jenis kata. 高くなりました menyatakan harga yang menjadi lebih tinggi, sedangkan 高すぎます menyatakan harga yang melampaui batas yang dapat diterima.</p>",
  "title": "Periksa makna sebelum memilih bentuk"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:22705db3-2d73-5c8b-a36c-caae0918df5a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: Contoh Jepang memperagakan n5_choice_ni_suru, n5_existence_aru. Isi yang ditinjau: コーヒーとおちゃがあります。わたしはおちゃにします。

Sumber ID, lesson becoming-and-evaluating; checksum 84b8488102ba6ae25fc7147c3b21f69670bb67347d5eb8b365412c2fc307dd95. [Katalog sumber](../SOURCES.md#source-313ffc1b8262d7198451).

```json
{
  "japaneseSentence": "<p>コーヒーとおちゃがあります。わたしはおちゃにします。</p>",
  "translation": "<p>Ada kopi dan teh. Saya pilih teh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:66553fd5-6e7b-5a54-b2f5-24c2b3d60e6e:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bahwa nomina sebelum にする merupakan pilihan yang diambil, misalnya memilih teh. Teks Sebutkan pilihan yang diambil: Saat memilih di antara beberapa pilihan, にする diletakkan setelah pilihan yang diambil. おちゃにします berarti penutur memilih teh. Dalam penggunaan ini, にする menyatakan keputusan. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson becoming-and-evaluating; checksum fed6c565f31e06eccb86b35256ca5fbfc9c42352c39d379b643fd83ebd3ee3a2. [Katalog sumber](../SOURCES.md#source-7d13249f2c7df833b396).

```json
{
  "body": "<p>Saat memilih di antara beberapa pilihan, にする diletakkan setelah pilihan yang diambil. おちゃにします berarti penutur memilih teh. Dalam penggunaan ini, にする menyatakan keputusan.</p>",
  "title": "Sebutkan pilihan yang diambil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:783bc876-62b7-58e3-b1cf-8c7782d13106:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata benda yang dipilih + に + する. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson becoming-and-evaluating; checksum d659e25dee2dbd0135792beaf7c32707fdddeaa57762fdc57841ca4dd96bb2ea. [Katalog sumber](../SOURCES.md#source-9d2f8c39e825b18a1e15).

```json
{
  "skillCode": "n5_choice_ni_suru",
  "ALL": "<p>Kata benda yang dipilih + に + する.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:83d1b037-007c-589a-bb03-e1fa14c0c97a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_choice_ni_suru: A change or a decision?. Uraian membahas n5_becoming_ni_naru_ku_naru, n5_choice_ni_suru, n5_excess_sugiru. Isi yang ditinjau: Use なる to describe a change in state. Use にする to say which option someone chooses. With すぎる, say that an action or quality goes beyond a suitable amount.

Sumber ID, lesson becoming-and-evaluating; checksum d482e53f356a8b44cb3cdae21503a43446297c09f929b78e45703f87f788ca08. [Katalog sumber](../SOURCES.md#source-1d0b89bdf96f7c708720).

```json
{
  "body": "<p>Gunakan なる untuk menyatakan perubahan keadaan. Gunakan にする untuk menyatakan pilihan seseorang. Dengan すぎる, nyatakan tindakan atau sifat yang melampaui kadar yang sesuai.</p>",
  "title": "Perubahan atau keputusan?"
}
```

##### Gain 2: kotobahub:skills:4b32e2b6-e2fd-5830-9a5e-f41cda60df19:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan kata benda ditambah ni suru untuk menentukan pilihan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson becoming-and-evaluating; checksum b1d980ab4b20988c601568b2f23cba521e4ff53249bc6d970461780c2c667a4c. [Katalog sumber](../SOURCES.md#source-5b81cc3811fdd5611c02).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Choice NI Suru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Choice NI Suru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Pilihan dengan ni suru",
    "description": "Gunakan kata benda ditambah ni suru untuk menentukan pilihan.",
    "grammar": {
      "meaning": "Gunakan kata benda ditambah ni suru untuk menentukan pilihan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0c4b70a9-4d2d-5050-ac1a-c4f17c5601a6:id](../SOURCES.md#source-88dba20dce946346ec9c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: More than is suitable. Uraian membahas n5_excess_sugiru. Isi yang ditinjau: すぎる means that an action or quality goes beyond a suitable amount. It does not simply mean 'very'. 食べます becomes 食べすぎる; 高い becomes 高すぎる; しずか becomes しずかすぎる. いい uses よすぎる. The result conjugates as an ichidan verb, a verb that drops its final る before endings: 食べすぎます, 食べすぎました, 食べすぎない. |
| [kotobahub:lesson_content_blocks:0c841af7-050d-5881-8c1f-912dc49db0e9:id](../SOURCES.md#source-ad08182eeb721768720a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_becoming_ni_naru_ku_naru: Noun / na-adjective + に + なる; i-adjective: remove the final い and add く + なる. |
| [kotobahub:lesson_content_blocks:12807a48-0629-5e57-a2cd-66409386e207:id](../SOURCES.md#source-246474095b4afa8c4d81) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このかばんは大きすぎます。 |
| [kotobahub:lesson_content_blocks:2c85d3e9-facc-5589-bda0-f0668acd78d1:id](../SOURCES.md#source-a8b531e6af64a006a759) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: てんきがよくなりました。 |
| [kotobahub:lesson_content_blocks:540fa297-de83-57b5-8fb6-a6f8492d550b:id](../SOURCES.md#source-2d16e877afe8d93652ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: きょうはさむくなりました。 |
| [kotobahub:lesson_content_blocks:584fc368-6486-5378-93ef-7226dd78ece3:id](../SOURCES.md#source-bde829cba6b82b0eead9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: きのうは食べすぎました。 |
| [kotobahub:lesson_content_blocks:89b56517-672d-5eb7-a7ec-cac46b3dce77:id](../SOURCES.md#source-085e54c891cab55ff3c2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_excess_sugiru. Isi yang ditinjau: このへやはしずかすぎます。 |
| [kotobahub:lesson_content_blocks:8f6bd52e-1e70-553e-96ee-f4e779452a71:id](../SOURCES.md#source-85c73002e6e978948f27) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Build the changed state. Uraian membahas n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: For nouns and na-adjectives, put に before なる: 先生になる, しずかになる. For i-adjectives, use the く form: さむい becomes さむくなる. The exception いい becomes よくなる. Conjugate なる to show time: なります, なりました. This describes a change without specifying who caused it. |
| [kotobahub:lesson_content_blocks:d5519764-8ade-51a5-a471-eb4abb4079d4:id](../SOURCES.md#source-f2a138c634384d319d94) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: へやがしずかになりました。 |
| [kotobahub:lesson_content_blocks:ee5b8e27-f175-5bdf-96d4-f347fbd37f81:id](../SOURCES.md#source-37313a3a0843fff1dc51) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_excess_sugiru: Verb stem before ます + すぎる; i-adjective without final い + すぎる; na-adjective without な / だ + すぎる. |
| [kotobahub:skills:015d1dea-77e4-5909-87a7-6d2d03a7f0cf:id](../SOURCES.md#source-b3be62815f3b43f48505) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_excess_sugiru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Excess Sugiru: Add sugiru to a verb or adjective stem to say that an action or degree is excessive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ed1f1cc7-a462-5705-93b0-ba5a2d6beb7c:id](../SOURCES.md#source-dc5d606bdd72eea44fd1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Becoming NI Naru KU Naru: Use ni naru after nouns or na-adjectives and ku naru with i-adjectives to describe a change.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:becoming-and-evaluating tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-065 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
