# main-062 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Family: lesson-family:giving-and-receiving-basics. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Usia saudara perempuan tidak disebut; adik maupun kakak sah. Arah pemberian tetap sama.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Sister tidak menentukan kakak/adik; 姉 dan 妹 sama-sama konsisten. Ini ketidakspesifikan usia, berbeda dari antecedent dua nama yang mengubah peran. 100 didukung.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_giving_ageru",
        "title": "Giving Ageru",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_giving_ageru"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_giving_ageru",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-and-receiving-basics",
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
    "requestId": "91000000-0000-4000-8000-000000000124"
  },
  "question": {
    "skillCode": "n5_giving_ageru",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I gave my sister a small bag.",
    "referenceAnswer": "姉に小さいかばんをあげました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "いもうとにちいさいかばんをあげました。",
    "normalizedKanji": "妹に小さいかばんをあげました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Usia saudara perempuan tidak disebut; adik maupun kakak sah. Arah pemberian tetap sama. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Sister tidak menentukan kakak/adik; 姉 dan 妹 sama-sama konsisten. Ini ketidakspesifikan usia, berbeda dari antecedent dua nama yang mengubah peran. 100 didukung.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Usia saudara perempuan tidak disebut; adik maupun kakak sah. Arah pemberian tetap sama.",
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
      "妹に小さいかばんをあげました。",
      "いもうとにちいさいかばんをあげました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

22 sumber dari 2 chunk eligible; 6 gain positif dan 16 gain 0. V1: 2 judgment; v2: 22. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:7ddba819-957d-5f38-a1d3-e8fa9f3d5fce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Follow the direction of the gift. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.

Sumber EN, lesson giving-and-receiving-basics; checksum 3305e1580938415eabfbac825fbb90ee94c53d960a6d30ee6755da6cf886dcc2. [Katalog sumber](../SOURCES.md#source-a36c06a02035a1be5ee3).

```json
{
  "body": "<p>あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.</p>",
  "title": "Follow the direction of the gift"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:80cd49fc-0b7b-501a-ba13-1188e7e00005:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Gifts and help. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.

Sumber EN, lesson giving-and-receiving-basics; checksum abc38d2d881e1b0a115f880dad5ebf18a00f24a3f431af53cc8d7c2be0198c9d. [Katalog sumber](../SOURCES.md#source-b08ff428f90a328ead90).

```json
{
  "body": "<p>プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.</p>",
  "title": "Gifts and help"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e2eb705f-22ea-54f7-a0ed-f314db5a8b5f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_giving_ageru: Contoh Jepang memperagakan n5_giving_ageru. Isi yang ditinjau: わたしは友だちにプレゼントをあげます。

Sumber EN, lesson giving-and-receiving-basics; checksum 0b09f70d1ccbe1ee5e0eb6b2dc786f59a28bfbe3b2a0b25d7ca0b189ff4f56ea. [Katalog sumber](../SOURCES.md#source-a7da744107b0ecc32c92).

```json
{
  "japaneseSentence": "<p>わたしは友だちにプレゼントをあげます。</p>",
  "translation": "<p>I give a present to a friend.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f467d26b-ff85-5ac2-ac03-0c039810b5ef:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menyatakan pemberi sebagai subjek, penerima dengan に, dan hadiah dengan を. Teks The giver is the subject: With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson giving-and-receiving-basics; checksum 4f5b27c8b2e9dfbb78b45238f9e75518f850c6f0c65056ca208862b1c3b2f3ec. [Katalog sumber](../SOURCES.md#source-b59e829e472c6e1d2221).

```json
{
  "body": "<p>With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status.</p>",
  "title": "The giver is the subject"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: わたしは友だちに本をあげます。 | わたしは友だちに本をあげる。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson giving-and-receiving-basics; checksum e1ef64258ff5c0af9f78627d3ab7945da18bda13016990dc615625aba4b9ca5d. [Katalog sumber](../SOURCES.md#source-e797453c0627c1b9eaf4).

```json
{
  "skillCode": "n5_giving_ageru",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに本をあげます。</p>",
  "STANDARD": "<p>わたしは友だちに本をあげる。</p>"
}
```

##### Gain 2: kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe giving to someone else from the giver's viewpoint with あげる. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson giving-and-receiving-basics; checksum 59df9266b9c3e3f167bf9ab60e4aeb609013e47f10a297c108ec2b6d01b758bf. [Katalog sumber](../SOURCES.md#source-9a52f1732ed75cb78f34).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Giving Ageru",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Giving Ageru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Giving Ageru",
    "description": "Describe giving to someone else from the giver's viewpoint with あげる.",
    "grammar": {
      "meaning": "Describe giving to someone else from the giver's viewpoint with あげる."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:en](../SOURCES.md#source-e18e9581c91be1d553de) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_morau, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_morau: わたしは友だちに／から本をもらいます。 わたしは友だちに／から本をもらう。 |
| [kotobahub:lesson_content_blocks:20490670-635a-5c70-8c92-e4e4525c0710:en](../SOURCES.md#source-a50c7337f652484334de) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_morau, n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Change the viewpoint. Uraian membahas n5_receiving_morau, n5_receiving_kureru. Isi yang ditinjau: With もらう, the receiver is marked by は or が; the giver is marked by に or から. The gift still takes を. 貰う is read もらう. Compare 友だちがわたしに本をくれます and わたしは友だちから本をもらいます: the same transfer, with a different subject. |
| [kotobahub:lesson_content_blocks:2887084a-1079-541c-ad6a-1e654d402c2b:en](../SOURCES.md#source-17a08fc592d2a84263d6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_morau, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_morau. Isi yang ditinjau: わたしは友だちからプレゼントをもらいます。 |
| [kotobahub:lesson_content_blocks:7f8ea4c8-17c4-56d8-b025-6e94ceae528c:en](../SOURCES.md#source-1277376f2ebc6c83fff8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: A separate meaning: raise. Penjelasan makna/pemakaian kosakata: The vocabulary item 上げる（あげる） in this lesson keeps the dictionary meaning raise or move something higher . 手を上げます means raise a hand. The grammar pattern あげる above means give. The context distinguishes these meanings; do not translate every 上げる as give. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bb7ba7a7-f0d6-55b0-8f1f-9b0a3b19bbf1:en](../SOURCES.md#source-f786930d4063db09b632) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは手を上げます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:cbd6f846-a72c-5bea-8d7f-5a03243827e5:en](../SOURCES.md#source-7e527d4279a5c17282ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_kureru. Isi yang ditinjau: 友だちがわたしにプレゼントをくれます。 |
| [kotobahub:lesson_content_blocks:da5aa3e3-dfa0-5dec-bfa6-3b179c70eab6:en](../SOURCES.md#source-2f195881ad34ed52c993) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは友だちを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e06e8e8f-93b4-579e-8757-dc37dc62961a:en](../SOURCES.md#source-7ded576675bc12fa33e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_kureru: 友だちはわたしに本をくれます。 友だちはわたしに本をくれる。 |
| [kotobahub:lesson_content_blocks:e6da994d-bb1a-5d36-86c8-85045171f81f:en](../SOURCES.md#source-78d4b086dc3aeb1fa8c3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Giving toward the speaker. Uraian membahas n5_receiving_kureru. Isi yang ditinjau: Use くれる when someone gives to you or someone you view as close to you, such as your family. The giver is still the subject. Do not use くれる for your own giving to someone else. 呉れる is a dictionary spelling; くれる is usual in these sentences. |
| [kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:en](../SOURCES.md#source-06cd0ee13e2a9c9cea80) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_morau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貰う: to receive; to take; to accept. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:28c219a4-5318-5b42-a1dd-7be9f59dd6e7:en](../SOURCES.md#source-0f4d3e54398eedb8af0b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_purezento, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata プレゼント: present; gift. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:92e550ee-38af-5b5d-98ce-d26edacd1123:en](../SOURCES.md#source-5fe97802351b8128a4cc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Kureru: Use くれる when someone gives to the speaker or someone close to the speaker; the subject is the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9de27088-a317-5d51-afb2-a04dfccc5796:en](../SOURCES.md#source-aa30d8848fc819cc2e21) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上げる: to raise; to elevate; to move something (to a higher place). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b28d181e-1a1d-5fae-b7ba-57c3e1a9f956:en](../SOURCES.md#source-f613e52f4885e8d31ea5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:en](../SOURCES.md#source-fc57042eea8e509f494c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_morau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Morau: Use もらう from the receiver's viewpoint; に or から marks the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f217dfda-e065-5eef-86c7-bd7bf5fe5dce:en](../SOURCES.md#source-c81d2215ba29db9929b0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 呉れる: to give; to let (one) have; to do for one. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:giving-and-receiving-basics tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-062 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
