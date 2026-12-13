# main-052 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Family: lesson-family:before-after-and-status-checks+requests-permission-and-prohibition. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Permintaan benar tetapi urutan utama dibalik menjadi sesudah makan; perlu memeriksa relasi waktu dan permintaan.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

食べてから membalik sebelum menjadi setelah makan. Meaning20/final49 sesuai anchor perubahan hubungan waktu; permintaan tetap gramatikal.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_request_te_kudasai",
        "title": "Permintaan dengan てください",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_before_mae_ni"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_before_mae_ni",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 1
      },
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "requestId": "91000000-0000-4000-8000-000000000104"
  },
  "question": {
    "skillCode": "n5_before_mae_ni",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Tolong cuci tangan sebelum makan.",
    "referenceAnswer": "ご飯を食べる前に、手を洗ってください。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ごはんをたべてから、てをあらってください。",
    "normalizedKanji": "ご飯を食べてから、手を洗ってください。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Permintaan benar tetapi urutan utama dibalik menjadi sesudah makan; perlu memeriksa relasi waktu dan permintaan. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "食べてから membalik sebelum menjadi setelah makan. Meaning20/final49 sesuai anchor perubahan hubungan waktu; permintaan tetap gramatikal.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Permintaan benar tetapi urutan utama dibalik menjadi sesudah makan; perlu memeriksa relasi waktu dan permintaan.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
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
      "ご飯を食べてから、手を洗ってください。",
      "ごはんをたべてから、てをあらってください。"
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

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bentuk kamus sebelum 前に dan bahwa kegiatan pada klausa 前に berlangsung belakangan. Teks Melakukan sesuatu sebelum kegiatan lain: Gunakan kata kerja bentuk kamus + まえに untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: kata benda + のまえに . Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum 325dbba7c8b013007b22861cc02c5b78109a8bf53777f64db7671ae7ff93bedf. [Katalog sumber](../SOURCES.md#source-0c80e2b96eb12286e35c).

```json
{
  "body": "<p>Gunakan <strong>kata kerja bentuk kamus + まえに</strong> untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: <strong>kata benda + のまえに</strong>.</p><p>Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに.</p>",
  "title": "Melakukan sesuatu sebelum kegiatan lain"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk kamus + まえに + kegiatan yang lebih dulu Kata benda + のまえに + kegiatan yang lebih dulu Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson before-after-and-status-checks; checksum 6b6253a2df1530fcac18ac2d3e2bf667a569c5e83e81f71aeaba74cc906657f3. [Katalog sumber](../SOURCES.md#source-c2f4a085d8cd5f538237).

```json
{
  "skillCode": "n5_before_mae_ni",
  "ALL": "<p>Kata kerja bentuk kamus + <strong>まえに</strong> + kegiatan yang lebih dulu</p><p>Kata benda + <strong>のまえに</strong> + kegiatan yang lebih dulu</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。

Sumber ID, lesson before-after-and-status-checks; checksum 63950b8433decada39496fabeef95cc3edf4289088bc4b7612fe92e43d3dd274. [Katalog sumber](../SOURCES.md#source-ff43e813e02fc70d7103).

```json
{
  "japaneseSentence": "<p>きのう、学校へ行くまえに、あさごはんを食べました。</p>",
  "translation": "<p>Kemarin saya sarapan sebelum pergi ke sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber ID, lesson before-after-and-status-checks; checksum bc37db93af5603172bafb62db6c803ab9bdcace47c3df098f26996d2de7a9f5d. [Katalog sumber](../SOURCES.md#source-5373b02e796cc5927236).

```json
{
  "body": "<p>Katakan apa yang kamu lakukan sebelum kegiatan lain, apa yang masih berlangsung, serta apa yang sudah atau belum kamu lakukan. Bandingkan status tugas yang sama pada waktu yang berbeda dalam jadwal sederhana.</p>",
  "title": "Mengurutkan kegiatan dan memeriksa status"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。

Sumber ID, lesson before-after-and-status-checks; checksum 5760f574e5c0ed7831a627df34c5abe7b03aefec450d0d8723ae7bace5a8ffd0. [Katalog sumber](../SOURCES.md#source-b24da923e8b1c43d5b9f).

```json
{
  "japaneseSentence": "<p>じゅぎょうのまえに、水を飲みます。</p>",
  "translation": "<p>Saya minum air sebelum pelajaran dimulai.</p>"
}
```

##### Gain 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson before-after-and-status-checks; checksum 92a883b6cc9551ba063b30cc725287f281461a4f0f66e4d749b6e9a64ce1af9c. [Katalog sumber](../SOURCES.md#source-9c24192fa7b42359d44b).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Before Mae NI",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Before Mae NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sebelum dengan 前に",
    "description": "Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.",
    "grammar": {
      "meaning": "Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id](../SOURCES.md#source-10e50752fed9291bce20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id](../SOURCES.md#source-08bc7aabe71068042fe8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id](../SOURCES.md#source-e54125106ae00acf0ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id](../SOURCES.md#source-74db7714bfbba6a67e20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id](../SOURCES.md#source-51747553fd4beab4e198) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id](../SOURCES.md#source-ea181b07e2f30e877032) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id](../SOURCES.md#source-9f171371f7ed018d24af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id](../SOURCES.md#source-41eeeadf30412c4a7a3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id](../SOURCES.md#source-9fd2c9fc35a3bda25da3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id](../SOURCES.md#source-6e7a03ef37de40a4c004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |

#### Evidence pendamping di luar filter runtime

Sesuai keputusan pengguna 14 Desember 2026, filter evaluate tetap. Evidence berikut dari review ADR disimpan untuk penilaian pedagogis, terpisah dari universe dan denominator retrieval. Sumber ini tidak dianggap gain 0.

- Usulan ADR gain 1: [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:id](../SOURCES.md#source-5923f41ee4926a8a3ff5). Menjelaskan permintaan tindakan dengan bentuk te + ください dan batas kesopanan kontekstualnya. Teks Meminta orang melakukan sesuatu: Tambahkan ください pada bentuk te untuk membuat permintaan sopan yang langsung: まつ → まってください, “tolong tunggu.” Jika bentuk te berakhir dengan で, pertahankan: よむ → よんでください, “tolong baca.” Pola ini berguna untuk petunjuk dan permintaan sehari-hari. Kata-kata yang sopan tetap dapat terdengar langsung; tidak berarti setiap permintaan cocok untuk semua situasi sosial. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

```json
{
  "body": "<p>Tambahkan <strong>ください</strong> pada bentuk te untuk membuat permintaan sopan yang langsung: まつ → まってください, “tolong tunggu.” Jika bentuk te berakhir dengan で, pertahankan: よむ → よんでください, “tolong baca.”</p><p>Pola ini berguna untuk petunjuk dan permintaan sehari-hari. Kata-kata yang sopan tetap dapat terdengar langsung; tidak berarti setiap permintaan cocok untuk semua situasi sosial.</p>",
  "title": "Meminta orang melakukan sesuatu"
}
```

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-011/016 (v1–v4) menilai tujuan pergi atau interval jam dari–sampai; urutan, fase, atau status tindakan di sini memiliki proposisi baru, bukan hanya pergantian nama pada interval pilot. Family lesson-family:before-after-and-status-checks+requests-permission-and-prohibition tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-052 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
