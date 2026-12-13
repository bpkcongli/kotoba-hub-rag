# main-069 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Family: lesson-family:guessing-probability-and-uncertainty. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Sumber tidak menentukan pagi atau malam; kedua waktu sah. Pola kemungkinan cukup langsung, tidak memerlukan sintesis evidence tambahan.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Pukul delapan tidak menetapkan pagi/malam; 朝八時 dan 夜八時 konsisten dengan batas sumber. 100 didukung sebagai ketidakspesifikan waktu, dengan perbedaan dari ambiguitas referen pelaku dijelaskan.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_kamoshirenai",
        "title": "Kemungkinan dengan かもしれない",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_kamoshirenai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_kamoshirenai",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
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
    "requestId": "91000000-0000-4000-8000-000000000138"
  },
  "question": {
    "skillCode": "n4_kamoshirenai",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Penerbangan itu mungkin berangkat pukul delapan.",
    "referenceAnswer": "飛行機は朝八時に出発するかもしれません。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ひこうきはよるはちじにしゅっぱつするかもしれません。",
    "normalizedKanji": "飛行機は夜八時に出発するかもしれません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Sumber tidak menentukan pagi atau malam; kedua waktu sah. Pola kemungkinan cukup langsung, tidak memerlukan sintesis evidence tambahan. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pukul delapan tidak menetapkan pagi/malam; 朝八時 dan 夜八時 konsisten dengan batas sumber. 100 didukung sebagai ketidakspesifikan waktu, dengan perbedaan dari ambiguitas referen pelaku dijelaskan.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Sumber tidak menentukan pagi atau malam; kedua waktu sah. Pola kemungkinan cukup langsung, tidak memerlukan sintesis evidence tambahan.",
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
      "飛行機は夜八時に出発するかもしれません。",
      "ひこうきはよるはちじにしゅっぱつするかもしれません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

26 sumber dari 3 chunk eligible; 8 gain positif dan 18 gain 0. V1: 2 judgment; v2: 26. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk biasa / kata sifat い bentuk biasa + かもしれない Kata benda / dasar kata sifat な + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Jangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 011335143f3457214936deae1ed083bdb75006853881e7f70dd92ab6d8a3f11c. [Katalog sumber](../SOURCES.md#source-5f83daeb0e5a9e16641d).

```json
{
  "skillCode": "n4_kamoshirenai",
  "ALL": "<p>Kata kerja bentuk biasa / kata sifat い bentuk biasa + <strong>かもしれない</strong></p><p>Kata benda / dasar kata sifat な + <strong>かもしれない</strong></p><p>行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない</p><p>Jangan menyisipkan だ setelah kata benda atau kata sifat な positif nonlampau.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum fc42cbaaf8dce2240eb19a5f3e028e30e621f53cc6c8b90601f5f33ba2296b5c. [Katalog sumber](../SOURCES.md#source-9732b0fff53e97c54def).

```json
{
  "body": "<p><strong>もしかしたら</strong> berarti “mungkin saja” atau “barangkali.” Kata ini sering memperkenalkan kemungkinan yang dilanjutkan dengan <strong>かもしれない</strong>. Penulisan 若しかしたら ada, tetapi biasanya digunakan kana.</p>",
  "title": "もしかしたら: ungkapkan kemungkinan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 10f66efbea5617db41be3b253d5c7ab43802e347a60e040c4102b2b802fb875f. [Katalog sumber](../SOURCES.md#source-b20469fbb9dcf2e22f7e).

```json
{
  "japaneseSentence": "<p>今日は店が休みかもしれません。</p>",
  "translation": "<p>Toko itu mungkin tutup hari ini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum f57f504218c45641879fdbcd676846844ba844de66ab7c3b92e81dedf4dc1267. [Katalog sumber](../SOURCES.md#source-0c4fdc02641722d161f0).

```json
{
  "japaneseSentence": "<p>もしかしたら、田中さんは会議中かもしれません。</p>",
  "translation": "<p>Barangkali Tanaka sedang rapat.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 1fe05974efd10e13ee2b6e5dba0bfa1c2919bdbae91e1c92e9789f6f27a3e9bd. [Katalog sumber](../SOURCES.md#source-0f820c50dd4792118900).

```json
{
  "body": "<p><strong>かもしれない</strong> menyatakan kemungkinan yang masih terbuka. <strong>はずだ</strong> menyampaikan perkiraan berdasarkan informasi atau penalaran. <strong>はずがない</strong> menolak kesimpulan dengan tegas karena bertentangan dengan hal yang kamu ketahui.</p><p>Ungkapan ini menyampaikan penilaian penutur. Penilaian yang disampaikan dengan yakin pun bisa ternyata keliru.</p>",
  "title": "Kemungkinan, perkiraan, dan ketidakpercayaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kemungkinan tanpa pernyataan kepastian dan bentuk sopan かもしれません. Teks Nyatakan bahwa sesuatu mungkin benar: Gunakan かもしれない ketika sesuatu mungkin benar, tetapi belum dapat dinyatakan sebagai fakta. Bentuk ini bisa menjelaskan kejadian mendatang, keadaan sekarang, atau kemungkinan penjelasan kejadian yang sudah berlalu. Bentuk sopannya かもしれません . Dalam percakapan santai, bentuk ini kadang disingkat menjadi かも . Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 670d4d963f02bf1030795c91d34695864aa68235e56962219605c213a404a82b. [Katalog sumber](../SOURCES.md#source-3c38760869c01285315d).

```json
{
  "body": "<p>Gunakan <strong>かもしれない</strong> ketika sesuatu mungkin benar, tetapi belum dapat dinyatakan sebagai fakta. Bentuk ini bisa menjelaskan kejadian mendatang, keadaan sekarang, atau kemungkinan penjelasan kejadian yang sudah berlalu.</p><p>Bentuk sopannya <strong>かもしれません</strong>. Dalam percakapan santai, bentuk ini kadang disingkat menjadi <strong>かも</strong>.</p>",
  "title": "Nyatakan bahwa sesuatu mungkin benar"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_kamoshirenai: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 078bb74fe6412d028b6831edddcef8d3a3903c93ba6f2ef130fec822899e3c5b. [Katalog sumber](../SOURCES.md#source-2d65a6006fbd91f1f9f8).

```json
{
  "body": "<p>Letakkan bentuk negatif atau lampau sebelum <strong>かもしれない</strong>: 来ないかもしれない berarti seseorang mungkin tidak datang; 忘れたかもしれない berarti seseorang mungkin sudah lupa.</p><p>休みだったかもしれない dan 静かではないかもしれない mempertahankan waktu atau negasi di dalam pernyataan yang belum pasti.</p>",
  "title": "Hal yang belum pasti bisa negatif atau sudah terjadi"
}
```

##### Gain 2: kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum f155ba77e643f8e125da0cca65d67178e2ebd00c7d1a443a55fef64c783cda3c. [Katalog sumber](../SOURCES.md#source-341f5d1152b8031903a3).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Kamoshirenai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Kamoshirenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kemungkinan dengan かもしれない",
    "description": "Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na.",
    "grammar": {
      "meaning": "Nyatakan bahwa sesuatu mungkin benar; hilangkan だ deklaratif setelah kata benda atau kata sifat na."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:id](../SOURCES.md#source-6d99360446734ef07486) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_da, n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense. |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:id](../SOURCES.md#source-85640f9b44c92e932b00) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:id](../SOURCES.md#source-c8e99fdf2621d7f393d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:id](../SOURCES.md#source-d24311f8d419c233bc2c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:id](../SOURCES.md#source-bc181641ba63fd952964) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:id](../SOURCES.md#source-c49c43f678dedf4ed486) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_da: Verb plain form / い-adjective plain form + はずだ な-adjective stem + なはずだ ; noun + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Use はずです for a polite ending. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:id](../SOURCES.md#source-259159eb828aad14052b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:id](../SOURCES.md#source-55571317e727bc625e8a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:id](../SOURCES.md#source-22cc1db35d73d72d8630) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_da, bukan fungsi skill yang diperlukan pada operasi ini: Expect something because you have a reason. Uraian membahas n4_hazu_da. Isi yang ditinjau: Use はずだ when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six. This “should” describes an expectation. It does not tell someone what they ought to do. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:id](../SOURCES.md#source-d8e6f2ab2a090b92fea7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:id](../SOURCES.md#source-dacf3221c3b1ecfe1d1d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_da, n5_reason_node, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。 |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:id](../SOURCES.md#source-8dad13d19cc5454a4815) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:id](../SOURCES.md#source-3e3a40b025e6c637637d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:id](../SOURCES.md#source-98f894a7dd8c90392e67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:id](../SOURCES.md#source-d50f8a7192a041093013) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:id](../SOURCES.md#source-0491a50d8e3436b95e10) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:id](../SOURCES.md#source-c692de6ab0c4da543378) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:id](../SOURCES.md#source-2fa0ed863556d40c9761) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu DA: Express an expectation based on information or reasoning, rather than advice or obligation.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:guessing-probability-and-uncertainty tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-069 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
