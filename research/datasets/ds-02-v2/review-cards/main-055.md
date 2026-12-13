# main-055 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N5/en.

Family: lesson-family:ongoing-state-and-sequencing. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Tiga peristiwa dan dua hubungan urutan dipertahankan; bukan sekadar memeriksa adanya てから.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Pulang, menelepon ibu, lalu mengerjakan PR tetap berurutan. Assessment100 didukung; tidak harus satu klausa persis referensi untuk jawaban lain yang setara.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_kara_sequence",
        "title": "TE Kara Sequence",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_kara_sequence"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000110"
  },
  "question": {
    "skillCode": "n5_te_kara_sequence",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "After getting home, I will call my mother, and then I will do my homework.",
    "referenceAnswer": "家に帰ってから、母に電話して、それから宿題をします。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "いえにかえってから、ははにでんわして、それからしゅくだいをします。",
    "normalizedKanji": "家に帰ってから、母に電話して、それから宿題をします。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Tiga peristiwa dan dua hubungan urutan dipertahankan; bukan sekadar memeriksa adanya てから. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pulang, menelepon ibu, lalu mengerjakan PR tetap berurutan. Assessment100 didukung; tidak harus satu klausa persis referensi untuk jawaban lain yang setara.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Tiga peristiwa dan dua hubungan urutan dipertahankan; bukan sekadar memeriksa adanya てから.",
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
      "家に帰ってから、母に電話して、それから宿題をします。",
      "いえにかえってから、ははにでんわして、それからしゅくだいをします。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

17 sumber dari 3 chunk eligible; 5 gain positif dan 12 gain 0. V1: 2 judgment; v2: 17. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 03c2b559eabb00caeffaffda5cd804ebedfacc59355d58adeced9d449f7e369d. [Katalog sumber](../SOURCES.md#source-4943ca315cc95bf73269).

```json
{
  "japaneseSentence": "<p>宿題をしてから、友だちと遊びました。</p>",
  "translation": "<p>I played with a friend after doing my homework.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Keep te-form + から; make the final verb polite: 読んでから返します. | First action in the te-form + から + second action. 読む → 読んでから. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ongoing-state-and-sequencing; checksum cc2ceefd833524a9b07fdb8d8db2b79a1a44066201deb0d9be463480fa775e04. [Katalog sumber](../SOURCES.md#source-8e2f854d0dec384e7535).

```json
{
  "skillCode": "n5_te_kara_sequence",
  "ALL": null,
  "POLITE": "<p>Keep te-form + から; make the final verb polite: 読んでから返します.</p>",
  "STANDARD": "<p>First action in the te-form + <strong>から</strong> + second action. 読む → 読んでから.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan urutan eksplisit setelah tindakan pertama selesai dan membedakan 食べてから dari alasan 食べたから. Teks Finish the first action, then do the next: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.” Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ongoing-state-and-sequencing; checksum ad25d27264003c9df97d747ccad842d0766907ccbeaea24e2680e956d00390df. [Katalog sumber](../SOURCES.md#source-fc68157e1bc36b87d045).

```json
{
  "body": "<p>Use <strong>te-form + から</strong> to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.”</p>",
  "title": "Finish the first action, then do the next"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 018245ecb131bfeef6f13330c40d3d093a0bfa47c64c086006244a3b0d0aaa82. [Katalog sumber](../SOURCES.md#source-a8bc3cf27ab9a5206151).

```json
{
  "body": "<p><strong>Verb te-form + いる</strong> can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use <strong>てから</strong> to make the order of two actions clear: first do one action, then do the next.</p>",
  "title": "What is happening, what continues, and what comes next"
}
```

##### Gain 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use verb te-form + から to make clear that the second action follows the first. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ongoing-state-and-sequencing; checksum a29f98e9148b80b211be4dc1ae29a56c45803226426c6f82a4b86c1f7b7c9e8d. [Katalog sumber](../SOURCES.md#source-ebd539350288ee1684c0).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Kara Sequence",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Kara Sequence"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Kara Sequence",
    "description": "Use verb te-form + から to make clear that the second action follows the first.",
    "grammar": {
      "meaning": "Use verb te-form + から to make clear that the second action follows the first."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:en](../SOURCES.md#source-fe9e7a7ac5ba76fb9a12) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。 |
| [kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:en](../SOURCES.md#source-869a8f9cbf04a4a15542) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。 |
| [kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:en](../SOURCES.md#source-eca41f616d001107a0e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:en](../SOURCES.md#source-c1dbe6a65d38274adf78) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en](../SOURCES.md#source-32c8377962cb1aabafc5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. |
| [kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:en](../SOURCES.md#source-31022109ed30aded4a5b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:en](../SOURCES.md#source-1f0687955b2d5f6286e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en](../SOURCES.md#source-3b18ffb609d0ff6d100d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:en](../SOURCES.md#source-cc2dbaf6f32d6ad3906a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en](../SOURCES.md#source-bac4b0f8eb80796ffd43) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:en](../SOURCES.md#source-aaae676394026cca75ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en](../SOURCES.md#source-153dd785e0d7cdd9d8e3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-011/016 (v1–v4) menilai tujuan pergi atau interval jam dari–sampai; urutan, fase, atau status tindakan di sini memiliki proposisi baru, bukan hanya pergantian nama pada interval pilot. Family lesson-family:ongoing-state-and-sequencing tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-055 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
