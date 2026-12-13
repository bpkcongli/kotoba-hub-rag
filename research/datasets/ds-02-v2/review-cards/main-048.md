# main-048 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: SIMPLE; level/locale: JLPT_N4/en.

Family: lesson-family:plans-intentions-and-trying. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Unsur mencoba hilang; kegiatan memakai dan tata bahasa benar.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

着ます menghilangkan tindakan mencoba pada try on; predikat utama berubah. Anchor meaning20, bukan detail pendukung meaning40; grammar/naturalness menilai kalimat yang benar-benar disampaikan.

Catatan ground truth ADR v1:

REVISI: 着ます menghilangkan tindakan mencoba dari try on, yaitu predikat utama sumber. Usulkan meaning20 (bukan40), grammar30, naturalness10, final49; is_correct tetap false. Cocokkan keputusan akhir dengan anchor UC-02 v3.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-intention-ability-and-experience",
    "catalog": [
      {
        "skillCode": "n4_te_miru",
        "title": "TE Miru",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_miru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_te_miru",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000096"
  },
  "question": {
    "skillCode": "n4_te_miru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I will try on this coat.",
    "referenceAnswer": "このコートを着てみます。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "このコートをきます。",
    "normalizedKanji": "このコートを着ます。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. 着ます menghilangkan tindakan mencoba pada try on; predikat utama berubah. Anchor meaning20, bukan detail pendukung meaning40; grammar/naturalness menilai kalimat yang benar-benar disampaikan. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "着ます menghilangkan tindakan mencoba pada try on; predikat utama berubah. Anchor meaning20, bukan detail pendukung meaning40; grammar/naturalness menilai kalimat yang benar-benar disampaikan.",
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
      "このコートを着ます。",
      "このコートをきます。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

18 sumber dari 3 chunk eligible; 6 gain positif dan 12 gain 0. V1: 2 judgment; v2: 18. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_miru: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。

Sumber EN, lesson plans-intentions-and-trying; checksum 5202bd332c83dbaacb9a70ff75521d2a4f7806142531cb086f5424bddd32d231. [Katalog sumber](../SOURCES.md#source-37ce47b1d3e7668a3875).

```json
{
  "japaneseSentence": "<p>サイズを確かめたいので、この靴を履いてみます。</p>",
  "translation": "<p>I want to check the size, so I will try these shoes on.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson plans-intentions-and-trying; checksum e7aa868f57aae209aee04c93ad8c0e71a13737f7117cd144bf7fb29c5349da01. [Katalog sumber](../SOURCES.md#source-2ff2bbde986178d329cd).

```json
{
  "skillCode": "n4_te_miru",
  "ALL": "<p>Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_miru: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber EN, lesson plans-intentions-and-trying; checksum 2b09338b3856f5b7701fe184b6d89abb8ccf14550795b51993f8d3875f19700f. [Katalog sumber](../SOURCES.md#source-b0f3d22de3fdc1a9b67b).

```json
{
  "body": "<p>Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.</p>",
  "title": "From an intention to an action"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan tindakan mencoba untuk mengetahui hasil dari melihat atau sekadar melakukan tindakan. Teks Try an action and see what happens: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson plans-intentions-and-trying; checksum a837cc3534587811b30145ec2e233c0dfeddc5b5612795cd8e9b5024d4ed624e. [Katalog sumber](../SOURCES.md#source-5b0b4256f16dd2bf11d4).

```json
{
  "body": "<p>Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt.</p>",
  "title": "Try an action and see what happens"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_miru: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber EN, lesson plans-intentions-and-trying; checksum ba8e8a1478a082e6d0e618352e8ef4237c1b1ab1887939b347eff26a1bc17dcc. [Katalog sumber](../SOURCES.md#source-6a84bb2eeae3db75d523).

```json
{
  "body": "<p>Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.</p>",
  "title": "Follow an action from intention to a first step"
}
```

##### Gain 2: kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Try an action to see what it is like or what happens, using the te-form followed by みる. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson plans-intentions-and-trying; checksum dc4bb60aafe8a691911a8289a90fb708794fe74befad28032066c805306e779d. [Katalog sumber](../SOURCES.md#source-7bcd2fe2d596b670a9bc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Miru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Miru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Miru",
    "description": "Practice the te miru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Try an action to see what it is like or what happens, using the te-form followed by みる."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0137298b-579a-59ed-8ae5-a097083b5287:en](../SOURCES.md#source-5aab0d67b233c1132a67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hajimeru. Isi yang ditinjau: 先生が教室に入りました。学生たちは日本語で話し始めました。 |
| [kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:en](../SOURCES.md#source-4a4410d199856333d016) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。 |
| [kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:en](../SOURCES.md#source-6ee41a04b840df820ef2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_to_omou: Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）. |
| [kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:en](../SOURCES.md#source-a8f819fded539be23d65) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_yotei_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_yotei_da: Verb, plain nonpast + 予定だ / 予定です; noun + の予定だ / の予定です. Past plan: 予定だった / 予定でした. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:en](../SOURCES.md#source-a22d426b4ac5920f626d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:75b27661-fadc-52e1-bc5f-a5d60b4835ff:en](../SOURCES.md#source-ead82c7670344ea3e1b1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_yotei_da, bukan fungsi skill yang diperlukan pada operasi ini: A plan on a schedule. Uraian membahas n4_yotei_da. Isi yang ditinjau: 予定だ describes a scheduled or arranged plan. Put a plain nonpast verb before 予定, or connect a noun with の. A timetable, an appointment, or an agreed itinerary gives useful context for this form. Compare an intention you are considering with a date or activity already placed on a schedule. Use 予定でした when reporting what the plan was in the past; the actual event may have turned out differently. |
| [kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:en](../SOURCES.md#source-b0ce170280c8bf38179e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: An intention you are thinking of carrying out. Uraian membahas n4_you_to_omou. Isi yang ditinjau: Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:en](../SOURCES.md#source-7fc08538ef5a330e7d0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:lesson_content_blocks:ebefb5c3-1e62-5756-9656-5bbb83d60109:en](../SOURCES.md#source-2f54c6ec7c750d79782f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_yotei_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_yotei_da. Isi yang ditinjau: 会議は午後三時に始まる予定です。 |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:en](../SOURCES.md#source-b08c204075bcd742f3b4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:en](../SOURCES.md#source-4ccf23bb98b3a444c125) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_yotei_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Yotei DA: Describe a scheduled plan with a nonpast verb or noun + の followed by 予定だ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:en](../SOURCES.md#source-88433d3f023bd4aa76c4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You TO Omou: Express an intention with a volitional-form verb followed by と思う.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:plans-intentions-and-trying tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-048 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
