# main-049 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/id.

Family: lesson-family:plans-intentions-and-trying. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Rencana, tujuan dan waktu sesuai.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Rencana perjalanan ke Osaka bulan depan tersampaikan dalam 来月、大阪へ旅行する予定です; 100 didukung.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_yotei_da"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_yotei_da",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "plans-intentions-and-trying",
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
    "requestId": "91000000-0000-4000-8000-000000000098"
  },
  "question": {
    "skillCode": "n4_yotei_da",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya berencana bepergian ke Osaka bulan depan.",
    "referenceAnswer": "来月、大阪へ旅行する予定です。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "らいげつ、おおさかへりょこうするよていです。",
    "normalizedKanji": "来月、大阪へ旅行する予定です。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Rencana, tujuan dan waktu sesuai. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Rencana perjalanan ke Osaka bulan depan tersampaikan dalam 来月、大阪へ旅行する予定です; 100 didukung.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Rencana, tujuan dan waktu sesuai.",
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
      "来月、大阪へ旅行する予定です。",
      "らいげつ、おおさかへりょこうするよていです。"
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

##### Gain 1: kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk biasa nonlampau + 予定だ / 予定です; kata benda + の予定だ / の予定です. Rencana pada masa lalu: 予定だった / 予定でした. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson plans-intentions-and-trying; checksum 3521632e469b8a0a25f91628b44fe8825afbded949efe98a124b1d7e70ba93c8. [Katalog sumber](../SOURCES.md#source-4651aa3de5c712037870).

```json
{
  "skillCode": "n4_yotei_da",
  "ALL": "<p>Kata kerja bentuk biasa nonlampau + 予定だ / 予定です; kata benda + の予定だ / の予定です. Rencana pada masa lalu: 予定だった / 予定でした.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber ID, lesson plans-intentions-and-trying; checksum 3bcbd8e68606651249c12e695cee766287c9a31ed4178e288509a6564ca69971. [Katalog sumber](../SOURCES.md#source-7e3b06aa199d65612b4e).

```json
{
  "body": "<p>Jelaskan niatmu, hal yang sudah dijadwalkan, hal yang kamu coba, serta kapan suatu tindakan dimulai. Ungkapan ini menyatakan tahap yang berbeda; niat saja belum berarti tindakannya sudah terjadi.</p>",
  "title": "Dari niat menjadi tindakan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:75b27661-fadc-52e1-bc5f-a5d60b4835ff:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan rencana terjadwal dari niat yang masih dipikirkan. Teks Rencana dalam jadwal: 予定だ menyatakan rencana yang sudah dijadwalkan atau diatur. Letakkan kata kerja bentuk biasa nonlampau sebelum 予定, atau hubungkan kata benda dengan の. Jadwal keberangkatan, janji, atau susunan perjalanan yang sudah disepakati memberi konteks yang sesuai untuk bentuk ini. Bedakan niat yang sedang dipikirkan dengan tanggal atau kegiatan yang sudah masuk jadwal. Gunakan 予定でした untuk menyampaikan rencana pada masa lalu; kejadian sebenarnya dapat berbeda dari rencana tersebut. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson plans-intentions-and-trying; checksum ea61913e3e2b241acd66bf6591a224123fba767fe933ce4009d593e1f61baf70. [Katalog sumber](../SOURCES.md#source-532e25cd9744abfc0f9c).

```json
{
  "body": "<p>予定だ menyatakan rencana yang sudah dijadwalkan atau diatur. Letakkan kata kerja bentuk biasa nonlampau sebelum 予定, atau hubungkan kata benda dengan の. Jadwal keberangkatan, janji, atau susunan perjalanan yang sudah disepakati memberi konteks yang sesuai untuk bentuk ini. Bedakan niat yang sedang dipikirkan dengan tanggal atau kegiatan yang sudah masuk jadwal. Gunakan 予定でした untuk menyampaikan rencana pada masa lalu; kejadian sebenarnya dapat berbeda dari rencana tersebut.</p>",
  "title": "Rencana dalam jadwal"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber ID, lesson plans-intentions-and-trying; checksum adf0dc8b0e6c7a7984e84a981cd92beed4002c7fc426baf2af1e28b58284d15f. [Katalog sumber](../SOURCES.md#source-09a573651fa61d420a61).

```json
{
  "body": "<p>Perhatikan informasi yang disampaikan kalimat. 行こうと思っています menyatakan niat. 行く予定です menempatkan perjalanan dalam rencana atau jadwal. 行ってみます menyatakan kunjungan sebagai percobaan. Kata kerja gabungan seperti 歩き始めます menandai awal suatu tindakan. Pilih bentuk berdasarkan konteks, bukan dengan menerjemahkan semua kata 'berencana' atau 'mencoba' memakai bentuk yang sama.</p>",
  "title": "Ikuti tindakan dari niat sampai langkah pertama"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ebefb5c3-1e62-5756-9656-5bbb83d60109:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: Contoh Jepang memperagakan n4_yotei_da. Isi yang ditinjau: 会議は午後三時に始まる予定です。

Sumber ID, lesson plans-intentions-and-trying; checksum e06801b27d7ab83f35b3e98f17f75e9ae409c9a503807617f4b3f38668bafee7. [Katalog sumber](../SOURCES.md#source-ab17c34538b6fdd3c736).

```json
{
  "japaneseSentence": "<p>会議は午後三時に始まる予定です。</p>",
  "translation": "<p>Rapat dijadwalkan mulai pukul tiga sore.</p>"
}
```

##### Gain 2: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson plans-intentions-and-trying; checksum b3a09b0124467a22b433a5e5528c6db873dc3cc10ad4169d4452941d3e046e5f. [Katalog sumber](../SOURCES.md#source-cfdbe90f5ca98a72187b).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yotei DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Yotei DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Rencana dengan 予定だ",
    "description": "Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ.",
    "grammar": {
      "meaning": "Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0137298b-579a-59ed-8ae5-a097083b5287:id](../SOURCES.md#source-94b3fba52cb5c069cf0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hajimeru. Isi yang ditinjau: 先生が教室に入りました。学生たちは日本語で話し始めました。 |
| [kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:id](../SOURCES.md#source-b130cd7493f67f3dd8d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。 |
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:id](../SOURCES.md#source-a1878756a62b91027047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:id](../SOURCES.md#source-d19252cfc2298b131979) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_to_omou: Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）. |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:id](../SOURCES.md#source-c3314c417da7c6a370ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:id](../SOURCES.md#source-decca7a480256e087f93) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:id](../SOURCES.md#source-52a854753d915d9cd2b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:id](../SOURCES.md#source-f57af951ae7b4ae43ac7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: An intention you are thinking of carrying out. Uraian membahas n4_you_to_omou. Isi yang ditinjau: Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:id](../SOURCES.md#source-30c4343af648b3bdcd7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:id](../SOURCES.md#source-c1edcb8b966a98a2e21d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:id](../SOURCES.md#source-b51e0907adf99a029fcd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:id](../SOURCES.md#source-b04e1d742b0c16caf0ba) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You TO Omou: Express an intention with a volitional-form verb followed by と思う.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:plans-intentions-and-trying tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-049 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
