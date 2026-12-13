# main-054 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/id.

Family: lesson-family:ongoing-state-and-sequencing. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Klausa ibu benar, klausa ayah berubah negatif; dua pelaku dan status kegiatan perlu dinilai terpisah.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Ayah sedang membaca berubah menjadi ayah tidak membaca. Negasi proposisi inti berubah, sehingga anchor meaning20 berlaku meskipun klausa ibu benar.

Catatan ground truth ADR v1:

REVISI PASTI TERHADAP ANCHOR: ayah sedang membaca menjadi ayah tidak membaca. Negasi proposisi inti berubah; meaning20/final49, bukan40/79. Klausa ibu yang benar tidak menghapus pembalikan ini.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_iru_progressive",
        "title": "Kegiatan yang berlangsung dengan ている",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_iru_progressive"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "requestId": "91000000-0000-4000-8000-000000000108"
  },
  "question": {
    "skillCode": "n5_te_iru_progressive",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ibu saya sedang memasak sekarang dan ayah saya sedang membaca koran.",
    "referenceAnswer": "母は今料理をしています。父は新聞を読んでいます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "はははいまりょうりをしていますが、ちちはしんぶんをよみません。",
    "normalizedKanji": "母は今料理をしていますが、父は新聞を読みません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Ayah sedang membaca berubah menjadi ayah tidak membaca. Negasi proposisi inti berubah, sehingga anchor meaning20 berlaku meskipun klausa ibu benar. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Ayah sedang membaca berubah menjadi ayah tidak membaca. Negasi proposisi inti berubah, sehingga anchor meaning20 berlaku meskipun klausa ibu benar.",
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
      "母は今料理をしていますが、父は新聞を読みません。",
      "はははいまりょうりをしていますが、ちちはしんぶんをよみません。"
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

##### Gain 1: kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 784689a7a559186bcd3028804753f68a022248a4a67087b118c2fb7fe8db86ea. [Katalog sumber](../SOURCES.md#source-1b8123f37ba6600c8947).

```json
{
  "japaneseSentence": "<p>今、姉は部屋で本を読んでいます。</p>",
  "translation": "<p>Kakak perempuan saya sedang membaca buku di kamarnya sekarang.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7d0501f84126fc0e5e99fcf643b7d50953a4da90b008ee8d52b062ecceafc7c4. [Katalog sumber](../SOURCES.md#source-f58fbc6b48dded67fcda).

```json
{
  "body": "<p><strong>Bentuk te kata kerja + いる</strong> dapat menggambarkan tindakan yang sedang terjadi, kegiatan berulang, atau keadaan yang bertahan setelah suatu perubahan. Perhatikan kata kerja dan situasinya. Bentuk ini saja tidak berarti “saat ini”. Gunakan <strong>てから</strong> untuk memperjelas urutan dua tindakan: lakukan tindakan pertama, lalu tindakan berikutnya.</p>",
  "title": "Apa yang sedang terjadi, apa yang tetap berlangsung, dan apa yang terjadi berikutnya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kegiatan berlangsung, perubahan tense/negasi, dan peran konteks waktu. Teks Tindakan yang sedang berlangsung: Untuk tindakan yang berlangsung selama suatu waktu, tambahkan いる pada bentuk te: 読む → 読んでいる. 今 dan pertanyaan tentang kegiatan seseorang membantu menunjukkan bahwa tindakan sedang terjadi. Ubah いる di akhir untuk menyatakan waktu, kesopanan, atau negasi: 読んでいます, 読んでいません, 読んでいました. Dalam percakapan santai, い sering dihilangkan, seperti 読んでる; latihan di sini memakai bentuk lengkap. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson ongoing-state-and-sequencing; checksum ce545a11800dcff159019b1ab47b8520ecb1e30558aab3587d8b6e52d7929d8b. [Katalog sumber](../SOURCES.md#source-43568909fd28e4ffe856).

```json
{
  "body": "<p>Untuk tindakan yang berlangsung selama suatu waktu, tambahkan <strong>いる</strong> pada bentuk te: 読む → 読んでいる. 今 dan pertanyaan tentang kegiatan seseorang membantu menunjukkan bahwa tindakan sedang terjadi. Ubah いる di akhir untuk menyatakan waktu, kesopanan, atau negasi: 読んでいます, 読んでいません, 読んでいました. Dalam percakapan santai, い sering dihilangkan, seperti 読んでる; latihan di sini memakai bentuk lengkap.</p>",
  "title": "Tindakan yang sedang berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk te kata kerja + います . Negatif: 読んでいません; lampau: 読んでいました. | Bentuk te kata kerja + いる . 今、本を読んでいる。 Negatif: 読んでいない; lampau: 読んでいた. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson ongoing-state-and-sequencing; checksum b843eeaaee0921a35fd3df3b6aed8b67055803b116f2d2c1d96b8d2962b83c64. [Katalog sumber](../SOURCES.md#source-f0e582bf24998e0c5225).

```json
{
  "skillCode": "n5_te_iru_progressive",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + <strong>います</strong>. Negatif: 読んでいません; lampau: 読んでいました.</p>",
  "STANDARD": "<p>Bentuk te kata kerja + <strong>いる</strong>. 今、本を読んでいる。 Negatif: 読んでいない; lampau: 読んでいた.</p>"
}
```

##### Gain 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 29e8a457192b093244fe5bcc3947bdd1dba897f47c5a6391f1990fadccc05203. [Katalog sumber](../SOURCES.md#source-7d2b824da9a82ed85331).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Progressive",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Progressive"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kegiatan yang berlangsung dengan ている",
    "description": "Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:id](../SOURCES.md#source-048489bcc70f8cb169c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。 |
| [kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:id](../SOURCES.md#source-b8a5203ce23a1db0a276) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。 |
| [kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:id](../SOURCES.md#source-f6777b26f794468f1cb8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. |
| [kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:id](../SOURCES.md#source-ab7ebbf761f40c3acd09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:id](../SOURCES.md#source-6a643f99f4f378c56ad9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:id](../SOURCES.md#source-53d3ae09e7d7f7d9ca37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, n5_reason_kara, bukan fungsi skill yang diperlukan pada operasi ini: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.” |
| [kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:id](../SOURCES.md#source-b85ec386417480d6d76a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:id](../SOURCES.md#source-06df61272361c753b4f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:id](../SOURCES.md#source-b1c6efa849ddbfab527e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:id](../SOURCES.md#source-450990363ab6b0f4c9e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:id](../SOURCES.md#source-3c7133c4d51aaf27cf3e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:id](../SOURCES.md#source-c14072988cd986d7b3f4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-015 (v1–v4) juga mengandung pembalikan negasi; di sini pelaku/kegiatan atau izin-lokasi berbeda dari identitas bukan pelajar/guru. Bentuk kesalahan sejenis adalah dimensi rubric bersama; tidak ditemukan parafrasa proposisi pilot. Family lesson-family:ongoing-state-and-sequencing tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-054 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
