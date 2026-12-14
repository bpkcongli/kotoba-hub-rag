# main-063 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/id.

Family: lesson-family:giving-and-receiving-basics. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Usia saudara laki-laki tidak ditentukan; adik sah meskipun referensi kakak. Pola penerimaan langsung.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Saudara laki-laki tidak menentukan usia; 兄 dan 弟 sah. 100 didukung; jangan menilai ketidakcocokan dengan contoh sebagai kesalahan.

## Revisi qrels setelah review ADR v2

Status: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.

- evaluate: [kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:id](../SOURCES.md#source-ac25200bd746b7cf416b), gain 0 -> 1. Definisi 貰う, bacaan もらう, berarti menerima/menerima pemberian dan membantu menilai predikat aktual もらいました. Keberadaannya melalui chunk eligible sah; level leksikal sumber tidak menggantikan filter level chunk. Asal: ADR_V2_REVIEW.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-movement-existence-and-location",
    "catalog": [
      {
        "skillCode": "n5_receiving_morau",
        "title": "Receiving Morau",
        "lessonSlug": "giving-and-receiving-basics",
        "unitSlug": "n5-movement-existence-and-location",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_receiving_morau"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_receiving_morau",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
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
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000126"
  },
  "question": {
    "skillCode": "n5_receiving_morau",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Saya menerima surat dari saudara laki-laki saya.",
    "referenceAnswer": "兄から手紙をもらいました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "おとうとからてがみをもらいました。",
    "normalizedKanji": "弟から手紙をもらいました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Usia saudara laki-laki tidak ditentukan; adik sah meskipun referensi kakak. Pola penerimaan langsung. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Saudara laki-laki tidak menentukan usia; 兄 dan 弟 sah. 100 didukung; jangan menilai ketidakcocokan dengan contoh sebagai kesalahan.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Usia saudara laki-laki tidak ditentukan; adik sah meskipun referensi kakak. Pola penerimaan langsung.",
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
      "弟から手紙をもらいました。",
      "おとうとからてがみをもらいました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

22 sumber dari 2 chunk eligible; 7 gain positif dan 15 gain 0. V1: 2 judgment; v2: 22. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:09722536-d9aa-5f3f-a1ad-dcbff03bf63a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: わたしは友だちに／から本をもらいます。 | わたしは友だちに／から本をもらう。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson giving-and-receiving-basics; checksum 699d02989225660891a5260554176cf9230fb477f9af81099be7ce75c69c2343. [Katalog sumber](../SOURCES.md#source-076b46a54316d00e7e8c).

```json
{
  "skillCode": "n5_receiving_morau",
  "ALL": null,
  "POLITE": "<p>わたしは友だちに／から本をもらいます。</p>",
  "STANDARD": "<p>わたしは友だちに／から本をもらう。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:20490670-635a-5c70-8c92-e4e4525c0710:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menyatakan penerima sebagai subjek serta pemberi dengan に/から, disertai pembandingan sudut pandang. Teks Mengubah sudut pandang: Dengan もらう, penerima ditandai は atau が; pemberi ditandai に atau から. Hadiahnya tetap memakai を. 貰う dibaca もらう. Bandingkan 友だちがわたしに本をくれます dan わたしは友だちから本をもらいます: pemberiannya sama, tetapi subjeknya berbeda. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson giving-and-receiving-basics; checksum d6ad7fbb9feeb00ee68ff29ef46f8de18d13668d9520b823f98f50e0f64dea15. [Katalog sumber](../SOURCES.md#source-d32722a16a8778cd2312).

```json
{
  "body": "<p>Dengan もらう, penerima ditandai は atau が; pemberi ditandai に atau から. Hadiahnya tetap memakai を. 貰う dibaca もらう. Bandingkan 友だちがわたしに本をくれます dan わたしは友だちから本をもらいます: pemberiannya sama, tetapi subjeknya berbeda.</p>",
  "title": "Mengubah sudut pandang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2887084a-1079-541c-ad6a-1e654d402c2b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Contoh Jepang memperagakan n5_receiving_morau. Isi yang ditinjau: わたしは友だちからプレゼントをもらいます。

Sumber ID, lesson giving-and-receiving-basics; checksum d69ed028abfdbd4bb8ef8a05b54b9b1331dc6a7860d9b9c07bfdb2657bc27367. [Katalog sumber](../SOURCES.md#source-82bc4952a1f47ec2c476).

```json
{
  "japaneseSentence": "<p>わたしは友だちからプレゼントをもらいます。</p>",
  "translation": "<p>Saya menerima hadiah dari seorang teman.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ddba819-957d-5f38-a1d3-e8fa9f3d5fce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Follow the direction of the gift. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: あげる and くれる both mean give, but use different viewpoints. もらう means receive. Track the giver, receiver and object before choosing the verb. Here we practise transfers of things; forms for doing a favour with a te-form are taught separately.

Sumber ID, lesson giving-and-receiving-basics; checksum 8eccc88904dd8ffe685e1a9bf7f70be1007c9f26193e6b76f46037dbf2b1254f. [Katalog sumber](../SOURCES.md#source-5f0f884981322004fdee).

```json
{
  "body": "<p>あげる dan くれる sama-sama berarti memberi, tetapi memakai sudut pandang berbeda. もらう berarti menerima. Tentukan pemberi, penerima, dan bendanya sebelum memilih verba. Di sini kita melatih pemberian benda; bentuk te untuk melakukan sesuatu bagi orang lain diajarkan terpisah.</p>",
  "title": "Mengikuti arah pemberian"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:80cd49fc-0b7b-501a-ba13-1188e7e00005:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_receiving_morau: Gifts and help. Uraian membahas n5_giving_ageru, n5_receiving_kureru, n5_receiving_morau. Isi yang ditinjau: プレゼント means present or gift. 手伝う（てつだう） means help or assist: 友だちを手伝います. The person helped takes を here. Its polite form is 手伝います; the polite forms for the transfer verbs are あげます, くれます and もらいます. Their polite past forms are あげました, くれました and もらいました. The polite past negative of もらう is もらいませんでした.

Sumber ID, lesson giving-and-receiving-basics; checksum 924c918c2172c83447eb1d35759e3a629a9e6def1af5b5de26100cd9bfa8c542. [Katalog sumber](../SOURCES.md#source-9798221711078eea41c6).

```json
{
  "body": "<p>プレゼント berarti hadiah atau pemberian. 手伝う（てつだう） berarti membantu atau menolong: 友だちを手伝います. Orang yang dibantu memakai を di sini. Bentuk sopannya adalah 手伝います; bentuk sopan verba pemberian dan penerimaan adalah あげます, くれます, dan もらいます. Bentuk lampau sopannya adalah あげました, くれました, dan もらいました. Bentuk negatif lampau sopan もらう adalah もらいませんでした.</p>",
  "title": "Hadiah dan bantuan"
}
```

##### Gain 1: kotobahub:skills:17fc8ef2-5ecc-5550-871c-d47d59413df6:id

Revisi qrels v2, menunggu review ulang peneliti. Definisi 貰う, bacaan もらう, berarti menerima/menerima pemberian dan membantu menilai predikat aktual もらいました. Keberadaannya melalui chunk eligible sah; level leksikal sumber tidak menggantikan filter level chunk.

Sumber ID, lesson giving-and-receiving-basics; checksum 96d27122d8998724cc4a07681f907a82eb8fe1270669d12010ccc253d4d006d7. [Katalog sumber](../SOURCES.md#source-ac25200bd746b7cf416b).

```json
{
  "canonical": {
    "vocabulary": {
      "fields": [],
      "readings": [
        "もらう"
      ],
      "priorityTags": [
        "ichi1",
        "news2",
        "nf42"
      ],
      "partsOfSpeech": [
        "Godan verb with 'u' ending",
        "transitive verb",
        "auxiliary verb"
      ],
      "primarySpelling": "貰う",
      "alternateSpellings": [],
      "commonnessRankBucket": "VERY_COMMON",
      "jlptSignalCandidates": [
        {
          "level": "N4",
          "scope": "VOCABULARY",
          "provider": "YOMITAN_JLPT_VOCAB",
          "confidence": "HEURISTIC"
        }
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "貰う",
    "description": "Kenali kosakata 「貰う」 beserta makna utama dan cara membacanya.",
    "vocabulary": {
      "glosses": [
        "menerima",
        "mengambil",
        "menerima pemberian"
      ]
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:ef606f80-1124-5701-a859-507697e2b251:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson giving-and-receiving-basics; checksum 8d959eca813a3b4784c837afe0c43b94db3dcad66b2aa7fdfd3edc32df0b314b. [Katalog sumber](../SOURCES.md#source-cf54c35550a31667f422).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Receiving Morau",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Receiving Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Receiving Morau",
    "description": "Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi.",
    "grammar": {
      "meaning": "Gunakan もらう dari sudut pandang penerima; に atau から menandai pemberi."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:7f8ea4c8-17c4-56d8-b025-6e94ceae528c:id](../SOURCES.md#source-2e14422054413d6a3727) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: A separate meaning: raise. Penjelasan makna/pemakaian kosakata: The vocabulary item 上げる（あげる） in this lesson keeps the dictionary meaning raise or move something higher . 手を上げます means raise a hand. The grammar pattern あげる above means give. The context distinguishes these meanings; do not translate every 上げる as give. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bb7ba7a7-f0d6-55b0-8f1f-9b0a3b19bbf1:id](../SOURCES.md#source-f4ae093969c1d08bfddf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは手を上げます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:cbd6f846-a72c-5bea-8d7f-5a03243827e5:id](../SOURCES.md#source-fdb480509aa0ca624294) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_receiving_kureru. Isi yang ditinjau: 友だちがわたしにプレゼントをくれます。 |
| [kotobahub:lesson_content_blocks:da5aa3e3-dfa0-5dec-bfa6-3b179c70eab6:id](../SOURCES.md#source-09a6113db58c85c34878) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: わたしは友だちを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:e06e8e8f-93b4-579e-8757-dc37dc62961a:id](../SOURCES.md#source-591b87fda54b28b67ab5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_receiving_kureru: 友だちはわたしに本をくれます。 友だちはわたしに本をくれる。 |
| [kotobahub:lesson_content_blocks:e2eb705f-22ea-54f7-a0ed-f314db5a8b5f:id](../SOURCES.md#source-b57705fd127cda6c9e54) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_giving_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_giving_ageru. Isi yang ditinjau: わたしは友だちにプレゼントをあげます。 |
| [kotobahub:lesson_content_blocks:e6da994d-bb1a-5d36-86c8-85045171f81f:id](../SOURCES.md#source-32443885cf72b7be3622) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Giving toward the speaker. Uraian membahas n5_receiving_kureru. Isi yang ditinjau: Use くれる when someone gives to you or someone you view as close to you, such as your family. The giver is still the subject. Do not use くれる for your own giving to someone else. 呉れる is a dictionary spelling; くれる is usual in these sentences. |
| [kotobahub:lesson_content_blocks:f467d26b-ff85-5ac2-ac03-0c039810b5ef:id](../SOURCES.md#source-cf6b8560ea5c835f938e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_giving_ageru, bukan fungsi skill yang diperlukan pada operasi ini: The giver is the subject. Uraian membahas n5_giving_ageru. Isi yang ditinjau: With あげる, the giver is marked by は or が, the recipient by に, and the gift by を. Use it for giving to someone else, or for a transfer between other people from the giver's viewpoint. These basic forms do not replace honorific giving verbs when speaking respectfully to someone of higher status. |
| [kotobahub:lesson_content_blocks:fc1d5948-0413-5569-84bf-96d47af092f3:id](../SOURCES.md#source-8f0798d7508cefcdfd64) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_giving_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_giving_ageru: わたしは友だちに本をあげます。 わたしは友だちに本をあげる。 |
| [kotobahub:skills:28c219a4-5318-5b42-a1dd-7be9f59dd6e7:id](../SOURCES.md#source-edde2871b8746ca84f94) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_purezento, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata プレゼント: present; gift. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:92e550ee-38af-5b5d-98ce-d26edacd1123:id](../SOURCES.md#source-53f46946a3f6fe33a1ee) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_receiving_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Receiving Kureru: Use くれる when someone gives to the speaker or someone close to the speaker; the subject is the giver.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9cbc1489-6e96-5cdd-8c59-2dee266ac14d:id](../SOURCES.md#source-516b10d93e1683632be6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_giving_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Giving Ageru: Describe giving to someone else from the giver's viewpoint with あげる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9de27088-a317-5d51-afb2-a04dfccc5796:id](../SOURCES.md#source-958f50604dba6a167f48) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 上げる: to raise; to elevate; to move something (to a higher place). Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b28d181e-1a1d-5fae-b7ba-57c3e1a9f956:id](../SOURCES.md#source-9f0b1406d369445cd580) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f217dfda-e065-5eef-86c7-bd7bf5fe5dce:id](../SOURCES.md#source-17e2986f4a22575b5ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_vocab_social_exchange_basic_kureru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 呉れる: to give; to let (one) have; to do for one. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:giving-and-receiving-basics tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-063 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
