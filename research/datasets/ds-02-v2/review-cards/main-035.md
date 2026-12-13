# main-035 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N5/id.

Family: lesson-family:requests-permission-and-prohibition. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar membedakan permintaan sopan agar tidak menyentuh pameran dari izin memotret di tempat yang sama.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

ないでください meminta tidak bertindak; てもいい mengizinkan. Instruksi perlu memperjelas lokasi/peserta agar konteks pameran tidak melahirkan kunci ambigu.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_request_negative_naide_kudasai",
        "title": "Permintaan negatif dengan ないでください",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Izin dengan てもいい",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_request_negative_naide_kudasai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_request_negative_naide_kudasai",
        "summary": "Pelajar membedakan permintaan sopan agar tidak menyentuh pameran dari izin memotret di tempat yang sama."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000070"
  },
  "questionCount": 20,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar membedakan permintaan sopan agar tidak menyentuh pameran dari izin memotret di tempat yang sama. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "ないでください meminta tidak bertindak; てもいい mengizinkan. Instruksi perlu memperjelas lokasi/peserta agar konteks pameran tidak melahirkan kunci ambigu.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 20,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n5_request_negative_naide_kudasai",
      "n5_permission_te_mo_ii"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

40 sumber dari 8 chunk eligible; 22 gain positif dan 18 gain 0. V1: 5 judgment; v2: 40. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii, n5_request_negative_naide_kudasai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber EN, lesson requests-permission-and-prohibition; checksum 307f0a2141ff8f54a51ef804b78ba4ed4e387071d1cf40f253fc4ccd4c730d35. [Katalog sumber](../SOURCES.md#source-99361380a822b66f1fc7).

```json
{
  "body": "<p>かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write.</p><p>First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.</p>",
  "title": "Check who is being asked to act"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii, n5_request_negative_naide_kudasai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber ID, lesson requests-permission-and-prohibition; checksum 9371204df58b83e374d3a72ee621112183d7b913c9213a5a88986e543b11f2ce. [Katalog sumber](../SOURCES.md#source-2df038bcab985a6cc022).

```json
{
  "body": "<p>かいてください meminta lawan bicara menulis. かいてもいいですか meminta izin untuk menulis. かいてはいけません melarang menulis. かかないでください meminta lawan bicara tidak menulis.</p><p>Tentukan dahulu apakah kalimat meminta tindakan, meminta atau memberi izin, menyatakan aturan, atau meminta orang tidak bertindak. Lalu bentuk kata kerjanya dan tambahkan akhiran yang sesuai. Dalam kuis, petunjuk Jepang dapat menentukan pola lengkap agar bentuk jawabannya pasti.</p>",
  "title": "Periksa siapa yang diminta bertindak"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Aturan bentuk untuk n5_permission_te_mo_ii: Give permission: verb te-form + もいいです Ask permission: verb te-form + もいいですか

Sumber EN, lesson requests-permission-and-prohibition; checksum eaf058d367dbed7cfca98a1e3a407ca85f838892ba1196cc4249af521f57734c. [Katalog sumber](../SOURCES.md#source-ee0ece783b9bc584951e).

```json
{
  "skillCode": "n5_permission_te_mo_ii",
  "ALL": null,
  "POLITE": "<p>Give permission: verb te-form + もいいです</p><p>Ask permission: verb te-form + もいいですか</p>",
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_request_negative_naide_kudasai: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません.

Sumber EN, lesson requests-permission-and-prohibition; checksum 4c247060160f2c374040440be0e2db6c83d2e5a950b2726f23ab7322340f5678. [Katalog sumber](../SOURCES.md#source-08b93d0c467c0ab8c1d2).

```json
{
  "body": "<p>Use the plain negative form ending in <strong>ない</strong>, then add <strong>でください</strong>: かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request.</p><p>To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない.</p><p>Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません.</p>",
  "title": "Ask someone not to do something"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bentuk negatif + でください, konjugasi, dan perbedaannya dari larangan aturan. Teks Meminta orang tidak melakukan sesuatu: Gunakan bentuk negatif biasa yang berakhir dengan ない , lalu tambahkan でください : かかない → かかないでください, “tolong jangan menulis.” Jangan gunakan bentuk te positif untuk permintaan negatif ini. Untuk membentuk negatif: ichidan たべる → たべない; godan mengubah kana terakhir dari baris u ke pasangannya di baris a + ない, seperti まつ → またない, かく → かかない, よむ → よまない. Akhiran godan う berubah menjadi わない: かう → かわない. Bentuk tidak beraturannya adalah する → しない dan くる → こない. ある adalah pengecualian: bentuk negatifnya ない, bukan あらない. Pertahankan ない utuh sebelum でください: まつ → またないでください, する → しないでください. Ini permintaan sopan agar orang tidak bertindak. Pola ini juga bisa muncul pada papan petunjuk, tetapi kekuatannya sendiri berbeda dari menyatakan aturan dengan てはいけません. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson requests-permission-and-prohibition; checksum 0388e973f164aabb8da876c6680026207ee0c30706ef055bb008aed9be732d7f. [Katalog sumber](../SOURCES.md#source-bfc53ca88ff9b2e4946a).

```json
{
  "body": "<p>Gunakan bentuk negatif biasa yang berakhir dengan <strong>ない</strong>, lalu tambahkan <strong>でください</strong>: かかない → かかないでください, “tolong jangan menulis.” Jangan gunakan bentuk te positif untuk permintaan negatif ini.</p><p>Untuk membentuk negatif: ichidan たべる → たべない; godan mengubah kana terakhir dari baris u ke pasangannya di baris a + ない, seperti まつ → またない, かく → かかない, よむ → よまない. Akhiran godan う berubah menjadi わない: かう → かわない. Bentuk tidak beraturannya adalah する → しない dan くる → こない. ある adalah pengecualian: bentuk negatifnya ない, bukan あらない.</p><p>Pertahankan ない utuh sebelum でください: まつ → またないでください, する → しないでください. Ini permintaan sopan agar orang tidak bertindak. Pola ini juga bisa muncul pada papan petunjuk, tetapi kekuatannya sendiri berbeda dari menyatakan aturan dengan てはいけません.</p>",
  "title": "Meminta orang tidak melakukan sesuatu"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Aturan bentuk untuk n5_permission_te_mo_ii: Verb te-form + もいい

Sumber EN, lesson requests-permission-and-prohibition; checksum 10a51c6c81451d49355df3a08d6772f338f19ce49a992f09827035def9062739. [Katalog sumber](../SOURCES.md#source-4d94056c8f58fd399fdd).

```json
{
  "skillCode": "n5_permission_te_mo_ii",
  "ALL": "<p>Verb te-form + もいい</p>",
  "POLITE": null,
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

##### Gain 1: kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。

Sumber EN, lesson requests-permission-and-prohibition; checksum 068ca56abae46664bf428e8aa2753f722105a7e25b3b55546e07605f27f19197. [Katalog sumber](../SOURCES.md#source-e7035836d75a3ba6d09b).

```json
{
  "japaneseSentence": "<p>この本をよんでもいいですか。はい、よんでもいいです。</p>",
  "translation": "<p>May I read this book? Yes, you may read it.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Ask for or give permission. Uraian membahas n5_permission_te_mo_ii. Isi yang ditinjau: Add もいい to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?” Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission. In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified.

Sumber EN, lesson requests-permission-and-prohibition; checksum 2f97fbd83e287965dd8221676a36e0f7acf3a7d5b75c1531b90cfdb749bb92b8. [Katalog sumber](../SOURCES.md#source-2905347af9aa64ea5213).

```json
{
  "body": "<p>Add <strong>もいい</strong> to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?”</p><p>Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission.</p><p>In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified.</p>",
  "title": "Ask for or give permission"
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

##### Gain 1: kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_request_negative_naide_kudasai: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。

Sumber EN, lesson requests-permission-and-prohibition; checksum feb72f27abc27a2ddc555500d480156703b384d711b1b3699d0324fd9996ac24. [Katalog sumber](../SOURCES.md#source-7310639a423ffae471aa).

```json
{
  "japaneseSentence": "<p>ここになまえをかかないでください。</p>",
  "translation": "<p>Please do not write your name here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_request_negative_naide_kudasai: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。

Sumber ID, lesson requests-permission-and-prohibition; checksum 703e26e74e5eea22392cbd3305e9ae58edebc0b5aafba3aa0ccce9da6cb6ea28. [Katalog sumber](../SOURCES.md#source-ee584d64d848854f77b7).

```json
{
  "japaneseSentence": "<p>ここになまえをかかないでください。</p>",
  "translation": "<p>Tolong jangan tulis nama di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_request_negative_naide_kudasai: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください

Sumber EN, lesson requests-permission-and-prohibition; checksum 49b2739343bb15c3186c4c44def7570438a0022f7df13a233e2b88b42f4c5dcb. [Katalog sumber](../SOURCES.md#source-ff13dcfb7ac9af747d85).

```json
{
  "skillCode": "n5_request_negative_naide_kudasai",
  "ALL": null,
  "POLITE": "<p>Verb plain negative ending in ない + でください</p><p>かく → かかないでください; する → しないでください</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk negatif biasa kata kerja yang berakhir dengan ない + でください かく → かかないでください; する → しないでください Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson requests-permission-and-prohibition; checksum 663b9b0a23ca0e1e448cca2df4831c2951afc5fbf10253ff3d963ad2f6ec6117. [Katalog sumber](../SOURCES.md#source-84af105537df9a5710d9).

```json
{
  "skillCode": "n5_request_negative_naide_kudasai",
  "ALL": null,
  "POLITE": "<p>Bentuk negatif biasa kata kerja yang berakhir dengan ない + でください</p><p>かく → かかないでください; する → しないでください</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii, n5_request_negative_naide_kudasai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber EN, lesson requests-permission-and-prohibition; checksum 64bef998981294dbe817e6aed09649120ad3b08b855ca99078e19c7c259e8b29. [Katalog sumber](../SOURCES.md#source-9bc9c2e040562c1bc481).

```json
{
  "body": "<p>Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait.</p><p>Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.</p>",
  "title": "Ask, allow and set limits"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii, n5_request_negative_naide_kudasai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber ID, lesson requests-permission-and-prohibition; checksum 812ab55bccd847a2753817cc7667a64b7dc97cc355794d3ae12e009003917c37. [Katalog sumber](../SOURCES.md#source-6e99c1e066bc7773b901).

```json
{
  "body": "<p>Gunakan akhiran berbeda sesuai tujuan: まってください meminta orang menunggu; まってもいいですか menanyakan apakah boleh menunggu; まってはいけません menyatakan bahwa menunggu tidak diperbolehkan; またないでください meminta orang agar tidak menunggu.</p><p>Mulai dari bentuk kata kerja, lalu pilih akhiran sesuai makna. Permintaan meminta orang melakukan tindakan. Pertanyaan izin menanyakan apakah kamu boleh bertindak.</p>",
  "title": "Meminta, memberi izin, dan membatasi"
}
```

##### Gain 2: kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_request_negative_naide_kudasai: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson requests-permission-and-prohibition; checksum 67bdc17b14aacfe71b3137c554d39ef22ad9d963c8cfc6123fd81854db6d99b2. [Katalog sumber](../SOURCES.md#source-1df4473d230ee8ad0499).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Request Negative Naide Kudasai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Request Negative Naide Kudasai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Request Negative Naide Kudasai",
    "description": "Use a verb's nai-form + でください to ask someone not to do something.",
    "grammar": {
      "meaning": "Use a verb's nai-form + でください to ask someone not to do something."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk nai verba + でください untuk meminta seseorang tidak melakukan sesuatu. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson requests-permission-and-prohibition; checksum cd747a9e66bacde3ea82183391fcb69097a7c4bc7f6949a15b6cb4ca2d69b08b. [Katalog sumber](../SOURCES.md#source-6154e9fb2f2bb0b5beb1).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Request Negative Naide Kudasai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Request Negative Naide Kudasai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Permintaan negatif dengan ないでください",
    "description": "Gunakan bentuk nai verba + でください untuk meminta seseorang tidak melakukan sesuatu.",
    "grammar": {
      "meaning": "Gunakan bentuk nai verba + でください untuk meminta seseorang tidak melakukan sesuatu."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_permission_te_mo_ii: Definisi skill Permission TE MO II: Use verb te-form + もいい to allow an action; add ですか to ask permission politely.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson requests-permission-and-prohibition; checksum 67f5c49b9df406b364a6f566d7dea496df689ce590b8d50dc83dd7ae10c414a3. [Katalog sumber](../SOURCES.md#source-b57c8d654544c95e0e50).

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
    "title": "Permission TE MO II",
    "description": "Use verb te-form + もいい to allow an action; add ですか to ask permission politely.",
    "grammar": {
      "meaning": "Use verb te-form + もいい to allow an action; add ですか to ask permission politely."
    }
  },
  "localized_language": "EN"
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
| [kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en](../SOURCES.md#source-a587b459e7540b30de55) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけない |
| [kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:id](../SOURCES.md#source-d81a493c59b0e7c62b93) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけない |
| [kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:en](../SOURCES.md#source-23fa216f6659f6e5b278) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。 |
| [kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:id](../SOURCES.md#source-d37091bfb954df8faf5c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。 |
| [kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:en](../SOURCES.md#source-01e4a92756ffa24660a1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Say an action is not allowed. Uraian membahas n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Use te-form + はいけない for “must not.” The polite ending is はいけません : たってはいけません means “you must not stand up.” Keep は; it is part of this pattern. This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません. |
| [kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:id](../SOURCES.md#source-9fdabbc68dd657e90b40) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Say an action is not allowed. Uraian membahas n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Use te-form + はいけない for “must not.” The polite ending is はいけません : たってはいけません means “you must not stand up.” Keep は; it is part of this pattern. This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:en](../SOURCES.md#source-1f03bd6ecbd755b03d2f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:id](../SOURCES.md#source-5923f41ee4926a8a3ff5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en](../SOURCES.md#source-a425e0f786759dc22142) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけません してはいけません; よんではいけません |
| [kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:id](../SOURCES.md#source-41f06e96557bc0d1481e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_prohibition_te_wa_ikenai: Verb te-form + はいけません してはいけません; よんではいけません |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:en](../SOURCES.md#source-f45f7e7c0b7d771e6240) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:id](../SOURCES.md#source-5f850724520db57b7d7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:en](../SOURCES.md#source-d6a2ec2579ae62ea2c9e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:id](../SOURCES.md#source-914f0e291fd5fa740b65) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en](../SOURCES.md#source-43a6be92972de2b6d6a8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Prohibition TE WA Ikenai: Use verb te-form + はいけない to say that an action must not be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:id](../SOURCES.md#source-4baf7e63962fd5a929f8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_prohibition_te_wa_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Prohibition TE WA Ikenai: Use verb te-form + はいけない to say that an action must not be done.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:en](../SOURCES.md#source-dc85ff4e98581e6a7ebd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:id](../SOURCES.md#source-6bc12e1e8757178e4229) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-007 (v1–v4) juga menguji jumlah maksimum dan STRETCH, tetapi targetnya verba sopan/nonlampau/tujuan. Kesamaan beban 16–20 soal adalah dimensi desain bersama, bukan bukti tujuan latihan sama. Family lesson-family:requests-permission-and-prohibition tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-035 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
