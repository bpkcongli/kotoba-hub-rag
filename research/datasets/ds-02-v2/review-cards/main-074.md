# main-074 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Family: lesson-family:obligation-and-better-not+reasons-and-soft-explanations. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Sebab, saran negatif, waktu dan dua instruksi positif semua benar; cakupan polaritas dan antarklausa perlu diperiksa.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Demam, saran tidak sekolah hari ini, minum air, dan istirahat di rumah terjaga. 100 didukung.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "title": "Saran dengan ないほうがいい",
        "lessonSlug": "obligation-and-better-not",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Alasan dengan node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_advice_nai_hou_ga_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_advice_nai_hou_ga_ii",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "obligation-and-better-not",
        "level": 1
      },
      {
        "lessonSlug": "reasons-and-soft-explanations",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000148"
  },
  "question": {
    "skillCode": "n5_advice_nai_hou_ga_ii",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Karena kamu demam, sebaiknya tidak pergi ke sekolah hari ini. Minumlah air dan beristirahatlah di rumah.",
    "referenceAnswer": "熱があるので、今日は学校に行かないほうがいいです。水を飲んで、家で休んでください。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ねつがあるので、きょうはがっこうにいかないほうがいいです。みずをのんで、いえでやすんでください。",
    "normalizedKanji": "熱があるので、今日は学校に行かないほうがいいです。水を飲んで、家で休んでください。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Sebab, saran negatif, waktu dan dua instruksi positif semua benar; cakupan polaritas dan antarklausa perlu diperiksa. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Demam, saran tidak sekolah hari ini, minum air, dan istirahat di rumah terjaga. 100 didukung.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Sebab, saran negatif, waktu dan dua instruksi positif semua benar; cakupan polaritas dan antarklausa perlu diperiksa.",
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
      "熱があるので、今日は学校に行かないほうがいいです。水を飲んで、家で休んでください。",
      "ねつがあるので、きょうはがっこうにいかないほうがいいです。みずをのんで、いえでやすんでください。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

17 sumber dari 2 chunk eligible; 5 gain positif dan 12 gain 0. V1: 2 judgment; v2: 17. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0cb43a17-eb33-5c21-a876-7ff3fc481d0c:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan saran agar tidak bertindak dari kewajiban/larangan aturan. Teks Menyarankan agar suatu tindakan dihindari: Gunakan kata kerja bentuk ない + ほうがいい untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson obligation-and-better-not; checksum d77a4f1ba0327c1a8d914db1d097b4eaf70926754c96425cac7edee25610375c. [Katalog sumber](../SOURCES.md#source-44ade37a8d1d177d8387).

```json
{
  "body": "<p>Gunakan kata kerja <strong>bentuk ない + ほうがいい</strong> untuk “sebaiknya tidak”. Pertahankan ない: 買わないほうがいい menyarankan agar tidak membeli. Ini adalah saran, bukan pernyataan bahwa tindakan itu wajib dilakukan atau dilarang oleh aturan. Ungkapan ini dapat terdengar langsung, jadi perhatikan hubunganmu dengan lawan bicara. Tambahkan です untuk membuat akhirannya sopan.</p>",
  "title": "Menyarankan agar suatu tindakan dihindari"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:38e72bc1-cf12-56ec-b4c9-f9c044ab18c5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Contoh Jepang memperagakan n5_advice_nai_hou_ga_ii. Isi yang ditinjau: 今日は雨です。自転車で行かないほうがいいです。

Sumber ID, lesson obligation-and-better-not; checksum 6728ebc729ada93a90fc16ed73e10ac42e73e41de485d46ddc8fa9f7fcf34256. [Katalog sumber](../SOURCES.md#source-660d89c771df9cbbe27b).

```json
{
  "japaneseSentence": "<p>今日は雨です。自転車で行かないほうがいいです。</p>",
  "translation": "<p>Hari ini hujan. Sebaiknya jangan pergi naik sepeda.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78e23b78-a15a-5da5-8dbc-b20f06c314c3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_advice_nai_hou_ga_ii: Saying what you have to do. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_obligation_nakute_wa_naranai, n5_obligation_nakucha, n5_advice_nai_hou_ga_ii. Isi yang ditinjau: Use obligation forms to say an action is necessary: you have to go, study, or return something. Use ないほうがいい to advise someone against an action. Obligation says to do it; negative advice says it is better to avoid it. Casual wording does not make an obligation optional.

Sumber ID, lesson obligation-and-better-not; checksum d9d0222e8f592630738b0b426da0a4e4188f5e27aef59e318b5c4c3f8a82e3c2. [Katalog sumber](../SOURCES.md#source-641d6454aecfe7c97d70).

```json
{
  "body": "<p>Gunakan bentuk kewajiban untuk mengatakan bahwa suatu tindakan perlu dilakukan: harus pergi, belajar, atau mengembalikan sesuatu. Gunakan <strong>ないほうがいい</strong> untuk menyarankan agar suatu tindakan dihindari. Kewajiban menyatakan tindakan harus dilakukan; saran negatif menyatakan lebih baik menghindarinya. Ungkapan santai tidak membuat kewajiban menjadi pilihan bebas.</p>",
  "title": "Mengatakan apa yang harus dilakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a241892c-cab9-5b05-9c9c-e9dd40c51f53:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk ない + ほうがいいです . | Kata kerja bentuk ない + ほうがいい . 泳がない → 泳がないほうがいい. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson obligation-and-better-not; checksum adaa2b0267fd7947591da85972a6a777407c6ff74b1da2be96cf81cdd8738041. [Katalog sumber](../SOURCES.md#source-591b3775968e57fa1bfc).

```json
{
  "skillCode": "n5_advice_nai_hou_ga_ii",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk ない + <strong>ほうがいいです</strong>.</p>",
  "STANDARD": "<p>Kata kerja bentuk ない + <strong>ほうがいい</strong>. 泳がない → 泳がないほうがいい.</p>"
}
```

##### Gain 2: kotobahub:skills:45390d1b-eebf-5475-81e7-cce7e5374f04:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson obligation-and-better-not; checksum 1e8bb7ebd213deca8d64a237100eea7a977615998bd521073c78da7caa05f463. [Katalog sumber](../SOURCES.md#source-8cdd829c4565035fa68e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Advice Nai Hou GA II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Advice Nai Hou GA II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Saran dengan ないほうがいい",
    "description": "Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan.",
    "grammar": {
      "meaning": "Gunakan bentuk nai verba + ほうがいい untuk menyarankan agar suatu kegiatan sebaiknya tidak dilakukan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:19abe7f1-f30f-5c37-bb00-5cc96380233b:id](../SOURCES.md#source-26bf0287def9335b0a09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: 今日は図書館の本を返さなくてはいけません。 |
| [kotobahub:lesson_content_blocks:b68a1faa-a936-5ff4-bf05-fc71dd4789d8:id](../SOURCES.md#source-553ab8026748792766c0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: A short form for casual conversation. Uraian membahas n5_obligation_nakucha. Isi yang ditinjau: With friends, なくちゃ is a short way to say “have to.” Start from the negative form and replace ない with なくちゃ: 行かない → 行かなくちゃ. It comes from なくては; the following いけない can be left unsaid. The obligation remains. なきゃ is another common casual variant, but the practice here focuses on なくちゃ. |
| [kotobahub:lesson_content_blocks:c4a370e9-9a99-53d1-a0bc-86cb2ddf6269:id](../SOURCES.md#source-1c2d013c069479e1b38b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakute_wa_naranai. Isi yang ditinjau: この紙に名前を書かなくてはなりません。 |
| [kotobahub:lesson_content_blocks:c51a471d-8caf-5f57-8fdf-449991ebf8bb:id](../SOURCES.md#source-887a4e00a5612f42d5e9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Keep both negatives. Uraian membahas n5_obligation_nakute_wa_ikenai, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: なくてはいけない says “must do.” Change the final ない of a negative verb to なくて, then add はいけない: 読まない → 読まなくてはいけない. Literally, leaving the action undone is unacceptable. Keep the negative ending of いけない. Compare 食べてはいけない (“must not eat”) with 食べなくてはいけない (“must eat”). |
| [kotobahub:lesson_content_blocks:dc41d96b-050b-5d0a-b75e-c8e3b82362e1:id](../SOURCES.md#source-4deb9e9097c6c611ace3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_ikenai: Use なくてはいけません for a polite ending. Verb in the ない form: replace ない with なくてはいけない . |
| [kotobahub:lesson_content_blocks:e58d4388-60c0-5ca4-8797-d9ad849ce405:id](../SOURCES.md#source-3f0d53fc876977024aeb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakute_wa_naranai: Use なくてはなりません for a polite ending. Verb in the ない form: replace ない with なくてはならない . |
| [kotobahub:lesson_content_blocks:f7d550a3-c3b2-51f9-964d-0d16f13d8720:id](../SOURCES.md#source-341c01c6bf6207bcc0c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_obligation_nakucha: Verb in the ない form: replace ない with なくちゃ . 寝ない → 寝なくちゃ; しない → しなくちゃ. |
| [kotobahub:lesson_content_blocks:fc94f5f5-43ea-57c6-9c65-5b1464946051:id](../SOURCES.md#source-c01e590dc56f781ccee7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Another full obligation form. Uraian membahas n5_obligation_nakute_wa_naranai, n5_obligation_nakute_wa_ikenai. Isi yang ditinjau: なくてはならない also means “must do.” Build it in the same way, but finish with ならない. It often appears in rules and formal writing; いけない is common in everyday speech too. These are tendencies: both forms can express the same obligation. Do not treat ならない as a different action or as permission. |
| [kotobahub:lesson_content_blocks:ffb7450b-6075-50bd-bb64-fb32603c69fc:id](../SOURCES.md#source-91f20e3282f88fb8bccf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_obligation_nakucha. Isi yang ditinjau: もう八時だ。学校に行かなくちゃ。 |
| [kotobahub:skills:a3c40039-9c30-5319-b2eb-7f62dc5cfa49:id](../SOURCES.md#source-54995ca8b2ac032c8ba9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakucha, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakucha: Use なくちゃ, a casual contraction of なくては, to express that you have to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b9d35457-cdda-5c79-8207-c9b9368324cc:id](../SOURCES.md#source-fcd31108657e721e0f47) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Ikenai: Replace a verb's negative ない with なくてはいけない to say that the action must be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c84d4158-1482-5550-a267-3ec4a223a21b:id](../SOURCES.md#source-7b64d30010a4ec68e436) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_obligation_nakute_wa_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Obligation Nakute WA Naranai: Use なくてはならない to express obligation, often in more formal or written language.. Identitas fungsi berasal dari isi definisi skill ini. |

#### Evidence pendamping di luar filter runtime

Sesuai keputusan pengguna 14 Desember 2026, filter evaluate tetap. Evidence berikut dari review ADR disimpan untuk penilaian pedagogis, terpisah dari universe dan denominator retrieval. Sumber ini tidak dianggap gain 0.

- Usulan ADR gain 1: [kotobahub:lesson_content_blocks:d34d60b4-a63b-5008-b917-a7d419998d89:id](../SOURCES.md#source-280133ba2e0912758f18). Menjelaskan nuansa ので tanpa aturan objektif/subjektif mutlak serta sambungan なので. Teks Menyampaikan keadaan dengan node: ので sering membuat hubungan alasan terdengar tidak terlalu tegas dengan menyajikannya sebagai bagian dari keadaan. Pilihannya juga bergantung pada situasi dan nada penutur. Tidak ada aturan mutlak bahwa ので hanya objektif atau から hanya subjektif. Dalam 静かなので, な menghubungkan kata sifat na dengan ので; jangan gunakan 静かだので. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

```json
{
  "body": "<p>ので sering membuat hubungan alasan terdengar tidak terlalu tegas dengan menyajikannya sebagai bagian dari keadaan. Pilihannya juga bergantung pada situasi dan nada penutur. Tidak ada aturan mutlak bahwa ので hanya objektif atau から hanya subjektif. Dalam 静かなので, な menghubungkan kata sifat na dengan ので; jangan gunakan 静かだので.</p>",
  "title": "Menyampaikan keadaan dengan node"
}
```

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:obligation-and-better-not+reasons-and-soft-explanations tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-074 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
