# main-061 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Family: lesson-family:requests-permission-and-prohibition. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Konteks izin pada kalimat pertama menyelesaikan fungsi can/bisa pada kalimat kedua. Seluruh dua kalimat diterjemahkan. AMBIGUOUS berarti disambiguasi leksikal melalui konteks yang dinyatakan; tidak menyisakan ambiguitas material izin versus kemampuan. Policy UNGRADABLE tetap berlaku bila sumber aktual ambigu material.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Konteks izin pada kalimat pertama menyelesaikan fungsi can/bisa pada kalimat kedua. Seluruh dua kalimat diterjemahkan. AMBIGUOUS berarti disambiguasi leksikal melalui konteks yang dinyatakan; tidak menyisakan ambiguitas material izin versus kemampuan. Policy UNGRADABLE tetap berlaku bila sumber aktual ambigu material.

Catatan ground truth ADR v1:

MISMATCH POLICY: bisa duduk dapat menyatakan kemampuan atau izin, sedangkan input tidak menetapkan fungsi dan referensi memilih izin. policy.json inputHandling.materialSourceAmbiguity serta grading.ts memerintahkan UNGRADABLE tanpa skor untuk ambiguitas material. Tetapkan apakah ini material; bila ya, ganti expected success/100 dengan outcome UNGRADABLE, atau revisi sumber agar jelas izin. Jangan mengubah policy hanya demi mempertahankan semua kasus sukses.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Izin dengan てもいい",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_permission_te_mo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_permission_te_mo_ii",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "requestId": "91000000-0000-4000-8000-000000000122"
  },
  "question": {
    "skillCode": "n5_permission_te_mo_ii",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Kamu boleh memakai tempat duduk ini. Kamu bisa duduk di sini.",
    "referenceAnswer": "この席を使ってもいいです。ここに座ってもいいです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このせきをつかってもいいです。ここにすわってもいいです。",
    "normalizedKanji": "この席を使ってもいいです。ここに座ってもいいです。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Konteks izin pada kalimat pertama menyelesaikan fungsi can/bisa pada kalimat kedua. Seluruh dua kalimat diterjemahkan. AMBIGUOUS berarti disambiguasi leksikal melalui konteks yang dinyatakan; tidak menyisakan ambiguitas material izin versus kemampuan. Policy UNGRADABLE tetap berlaku bila sumber aktual ambigu material. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Konteks izin pada kalimat pertama menyelesaikan fungsi can/bisa pada kalimat kedua. Seluruh dua kalimat diterjemahkan. AMBIGUOUS berarti disambiguasi leksikal melalui konteks yang dinyatakan; tidak menyisakan ambiguitas material izin versus kemampuan. Policy UNGRADABLE tetap berlaku bila sumber aktual ambigu material.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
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
      "この席を使ってもいいです。ここに座ってもいいです。",
      "このせきをつかってもいいです。ここにすわってもいいです。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

20 sumber dari 4 chunk eligible; 7 gain positif dan 13 gain 0. V1: 3 judgment; v2: 20. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber ID, lesson requests-permission-and-prohibition; checksum 9371204df58b83e374d3a72ee621112183d7b913c9213a5a88986e543b11f2ce. [Katalog sumber](../SOURCES.md#source-2df038bcab985a6cc022).

```json
{
  "body": "<p>かいてください meminta lawan bicara menulis. かいてもいいですか meminta izin untuk menulis. かいてはいけません melarang menulis. かかないでください meminta lawan bicara tidak menulis.</p><p>Tentukan dahulu apakah kalimat meminta tindakan, meminta atau memberi izin, menyatakan aturan, atau meminta orang tidak bertindak. Lalu bentuk kata kerjanya dan tambahkan akhiran yang sesuai. Dalam kuis, petunjuk Jepang dapat menentukan pola lengkap agar bentuk jawabannya pasti.</p>",
  "title": "Periksa siapa yang diminta bertindak"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Memberi izin: bentuk te kata kerja + もいいです Meminta izin: bentuk te kata kerja + もいいですか Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum eef818232f9a36b0b341f6f99904f345c676924cf13a5795c79b5cb921de468f. [Katalog sumber](../SOURCES.md#source-c97396e59e5c37cb718f).

```json
{
  "skillCode": "n5_permission_te_mo_ii",
  "ALL": null,
  "POLITE": "<p>Memberi izin: bentuk te kata kerja + もいいです</p><p>Meminta izin: bentuk te kata kerja + もいいですか</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk te kata kerja + もいい Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum f855c20fc032609a034911633f04ab174b23a17a9660b2288594bc844f02c281. [Katalog sumber](../SOURCES.md#source-f901bd0dcb33097ddfe5).

```json
{
  "skillCode": "n5_permission_te_mo_ii",
  "ALL": "<p>Bentuk te kata kerja + もいい</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。

Sumber ID, lesson requests-permission-and-prohibition; checksum ac3b365681c6e326f66996995f1af3ef053771cffbd1b66267e27ba931de7b2d. [Katalog sumber](../SOURCES.md#source-3af609b4cb36ad220cc9).

```json
{
  "japaneseSentence": "<p>この本をよんでもいいですか。はい、よんでもいいです。</p>",
  "translation": "<p>Bolehkah saya membaca buku ini? Ya, boleh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan izin dari kemampuan, serta pernyataan izin dari pertanyaan meminta izin. Teks Meminta atau memberi izin: Tambahkan もいい pada bentuk te untuk mengatakan bahwa tindakan diperbolehkan. Gunakan もいいです untuk pernyataan sopan dan もいいですか untuk pertanyaan sopan: すわってもいいですか, “Bolehkah saya duduk?” Pertahankan で jika diperlukan kata kerjanya: よんでもいいですか, “Bolehkah saya membacanya?” Ini menanyakan izin, bukan kemampuan membaca. Jawaban seperti はい、よんでもいいです memberi izin. Dalam percakapan santai, kamu mungkin mendengar てもいい tanpa です atau ていい tanpa も. Dalam latihan, pertahankan bentuk lengkap jika diminta. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson requests-permission-and-prohibition; checksum ff6b670c68d511cd7a1282fea0421072a3624835c94ee5263d1bafaf51a32cd9. [Katalog sumber](../SOURCES.md#source-adbb56cc862cd725b1d3).

```json
{
  "body": "<p>Tambahkan <strong>もいい</strong> pada bentuk te untuk mengatakan bahwa tindakan diperbolehkan. Gunakan もいいです untuk pernyataan sopan dan もいいですか untuk pertanyaan sopan: すわってもいいですか, “Bolehkah saya duduk?”</p><p>Pertahankan で jika diperlukan kata kerjanya: よんでもいいですか, “Bolehkah saya membacanya?” Ini menanyakan izin, bukan kemampuan membaca. Jawaban seperti はい、よんでもいいです memberi izin.</p><p>Dalam percakapan santai, kamu mungkin mendengar てもいい tanpa です atau ていい tanpa も. Dalam latihan, pertahankan bentuk lengkap jika diminta.</p>",
  "title": "Meminta atau memberi izin"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber ID, lesson requests-permission-and-prohibition; checksum 812ab55bccd847a2753817cc7667a64b7dc97cc355794d3ae12e009003917c37. [Katalog sumber](../SOURCES.md#source-6e99c1e066bc7773b901).

```json
{
  "body": "<p>Gunakan akhiran berbeda sesuai tujuan: まってください meminta orang menunggu; まってもいいですか menanyakan apakah boleh menunggu; まってはいけません menyatakan bahwa menunggu tidak diperbolehkan; またないでください meminta orang agar tidak menunggu.</p><p>Mulai dari bentuk kata kerja, lalu pilih akhiran sesuai makna. Permintaan meminta orang melakukan tindakan. Pertanyaan izin menanyakan apakah kamu boleh bertindak.</p>",
  "title": "Meminta, memberi izin, dan membatasi"
}
```

##### Gain 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson requests-permission-and-prohibition; checksum 4cc91d76d2c503bcb3c0d1613a4e75cfc25d0abea399a63b6c70eff74cc8e61e. [Katalog sumber](../SOURCES.md#source-71dba2e46e15a71e8502).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Permission TE MO II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Permission TE MO II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Izin dengan てもいい",
    "description": "Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + もいい untuk mengizinkan kegiatan; tambahkan ですか untuk meminta izin dengan sopan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:id](../SOURCES.md#source-d81a493c59b0e7c62b93) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけない |
| [kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:id](../SOURCES.md#source-d37091bfb954df8faf5c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。 |
| [kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:id](../SOURCES.md#source-9fdabbc68dd657e90b40) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Say an action is not allowed. Uraian membahas n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Use te-form + はいけない for “must not.” The polite ending is はいけません : たってはいけません means “you must not stand up.” Keep は; it is part of this pattern. This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません. |
| [kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:id](../SOURCES.md#source-bfc53ca88ff9b2e4946a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:id](../SOURCES.md#source-5923f41ee4926a8a3ff5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:id](../SOURCES.md#source-41f06e96557bc0d1481e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけません してはいけません; よんではいけません |
| [kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:id](../SOURCES.md#source-ee584d64d848854f77b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。 |
| [kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:id](../SOURCES.md#source-84af105537df9a5710d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:id](../SOURCES.md#source-5f850724520db57b7d7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:id](../SOURCES.md#source-914f0e291fd5fa740b65) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:id](../SOURCES.md#source-6154e9fb2f2bb0b5beb1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:id](../SOURCES.md#source-4baf7e63962fd5a929f8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Prohibition TE WA Ikenai: Use verb te-form + はいけない to say that an action must not be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:id](../SOURCES.md#source-6bc12e1e8757178e4229) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:requests-permission-and-prohibition tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-061 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
