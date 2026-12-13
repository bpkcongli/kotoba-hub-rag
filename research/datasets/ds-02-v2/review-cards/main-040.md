# main-040 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Family: lesson-family:necessity-prohibition-and-allowance+requests-and-help-in-context. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar memisahkan pendaftaran wajib, kehadiran opsional, dan permintaan sopan kepada penyelenggara acara.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Pisahkan kewajiban mendaftar, kehadiran opsional, dan permintaan tindakan kepada penyelenggara; bentuk negatif tidak otomatis berarti larangan.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_nakereba_naranai",
        "title": "Nakereba Naranai",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_nakutemo_ii",
        "title": "Nakutemo II",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_itadakemasenka",
        "title": "TE Itadakemasenka",
        "lessonSlug": "requests-and-help-in-context",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nakereba_naranai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nakereba_naranai",
        "summary": "The learner separates mandatory registration, optional attendance, and a polite request to an event organizer."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
        "level": 1
      },
      {
        "lessonSlug": "requests-and-help-in-context",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "ARRANGE_TOKEN",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000080"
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

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar memisahkan pendaftaran wajib, kehadiran opsional, dan permintaan sopan kepada penyelenggara acara. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "Pisahkan kewajiban mendaftar, kehadiran opsional, dan permintaan tindakan kepada penyelenggara; bentuk negatif tidak otomatis berarti larangan.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 20,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_nakereba_naranai",
      "n4_nakutemo_ii",
      "n4_te_itadakemasenka"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

92 sumber dari 12 chunk eligible; 30 gain positif dan 62 gain 0. V1: 6 judgment; v2: 92. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1f1092c0-13d1-5dce-a8e3-df383e471fc6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_itadakemasenka: Ask someone to help. Uraian membahas n4_te_kurenai_te_moraenai, n4_te_itadakemasenka, n4_o_kudasai. Isi yang ditinjau: Choose a request form that fits the relationship and situation. Casual negative questions such as てくれない？ are useful with people you know well. ていただけませんか is a more deferential way to request someone's action. Familiar expressions such as お待ちください give courteous instructions.

Sumber EN, lesson requests-and-help-in-context; checksum eb45f0b672188589d4c6e362e1493c504143e0fbef9c81d25d21900aaa934884. [Katalog sumber](../SOURCES.md#source-316ca60b06b6473e4be3).

```json
{
  "body": "<p>Choose a request form that fits the relationship and situation. Casual negative questions such as てくれない？ are useful with people you know well. ていただけませんか is a more deferential way to request someone's action. Familiar expressions such as お待ちください give courteous instructions.</p>",
  "title": "Ask someone to help"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1f1092c0-13d1-5dce-a8e3-df383e471fc6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_itadakemasenka: Ask someone to help. Uraian membahas n4_te_kurenai_te_moraenai, n4_te_itadakemasenka, n4_o_kudasai. Isi yang ditinjau: Choose a request form that fits the relationship and situation. Casual negative questions such as てくれない？ are useful with people you know well. ていただけませんか is a more deferential way to request someone's action. Familiar expressions such as お待ちください give courteous instructions.

Sumber ID, lesson requests-and-help-in-context; checksum 1db9c4c5fb0daba439e203c60181a60c57bf1c633baf8b893036a9f99b6eea2e. [Katalog sumber](../SOURCES.md#source-271352b4d65c65a4c34a).

```json
{
  "body": "<p>Pilih bentuk permintaan yang sesuai dengan hubungan dan situasinya. Pertanyaan negatif kasual seperti てくれない？ berguna dengan orang yang sudah akrab. ていただけませんか adalah cara yang lebih merendah untuk meminta tindakan seseorang. Ungkapan umum seperti お待ちください digunakan untuk memberikan instruksi dengan sopan.</p>",
  "title": "Meminta bantuan seseorang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:37096713-d9e6-52fe-b8cb-e1d0532a00df:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kontras kewajiban dengan tidak adanya kewajiban; pendukung untuk memilih makna akhir konstruksi negatif. Teks Say what is required and what is optional: Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means &quot;must go&quot;, although the verb begins with a negative form. 行かなくてもいい means &quot;do not have to go&quot;: going is still allowed. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 6d02611372e6d0e96113840ade64375cc585ab297c03a6ff6728a5a216b4c81c. [Katalog sumber](../SOURCES.md#source-d603edffc86c40d50165).

```json
{
  "body": "<p>Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means &quot;must go&quot;, although the verb begins with a negative form. 行かなくてもいい means &quot;do not have to go&quot;: going is still allowed.</p>",
  "title": "Say what is required and what is optional"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:37096713-d9e6-52fe-b8cb-e1d0532a00df:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Say what is required and what is optional. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii. Isi yang ditinjau: Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means "must go", although the verb begins with a negative form. 行かなくてもいい means "do not have to go": going is still allowed.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 67e4efe593dbeb9bccdd747b04a633c73553de9b45df239f6ea8dddfe5dde1f2. [Katalog sumber](../SOURCES.md#source-3cf1bd740de3063a8712).

```json
{
  "body": "<p>Nyatakan bahwa suatu kegiatan wajib dilakukan, diperlukan, atau tidak harus dilakukan. Perbedaan utamanya adalah antara adanya kewajiban dan tidak adanya kewajiban. 行かなければいけない berarti &quot;harus pergi&quot;, meskipun verbanya diawali bentuk negatif. 行かなくてもいい berarti &quot;tidak harus pergi&quot;: pergi tetap diperbolehkan.</p>",
  "title": "Nyatakan kewajiban dan pilihan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: なければならない also means &quot;must&quot; or &quot;have to&quot;. Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations. | 名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした. | 名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum bfb4dc99695d9854d561ad4f94c3038ef6c769432933ee9507d202e631cbb9e4. [Katalog sumber](../SOURCES.md#source-2f0ad63c295e3a361ad4).

```json
{
  "skillCode": "n4_nakereba_naranai",
  "ALL": "<p>なければならない also means &quot;must&quot; or &quot;have to&quot;. Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations.</p>",
  "POLITE": "<p>名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした.</p>",
  "STANDARD": "<p>名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakereba_naranai: Aturan bentuk untuk n4_nakereba_naranai: なければならない also means "must" or "have to". Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations. 名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした. 名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum e44959b893f74f51eefd90d63cd25ad14730a36b03158744df5e76a3d3745d89. [Katalog sumber](../SOURCES.md#source-6e8ad61d84adabac73ea).

```json
{
  "skillCode": "n4_nakereba_naranai",
  "ALL": "<p>なければならない juga berarti &quot;harus&quot;. Bentuklah dari verba negatif dengan cara yang sama: 払わない → 払わなければならない. Ungkapan ini sering sesuai untuk penjelasan formal dan aturan tertulis. Baik なければならない maupun なければいけない dapat menyatakan tugas atau aturan; keduanya tidak membentuk pemisahan mutlak antara kewajiban objektif dan pribadi.</p>",
  "POLITE": "<p>名前を書かなければなりません。 Gunakan なりません untuk kewajiban dalam bentuk sopan. Kewajiban lampau dalam bentuk sopan berakhir dengan なりませんでした.</p>",
  "STANDARD": "<p>名前を書かなければならない。 Akhiran lampau bentuk biasa adalah ならなかった: 昨日は、名前を書かなければならなかった。 Bentuk ini menempatkan kewajiban pada masa lampau.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5a3136cc-1044-5f4a-a142-2231091c7b21:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 明日は休みです。学校に来なくてもいいです。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum e87afafcfec3cf0367423b1f92cf5fe43808615c67eb626928b69abbfc6b3549. [Katalog sumber](../SOURCES.md#source-2134bc6e896f431cf0d1).

```json
{
  "japaneseSentence": "<p>明日は休みです。学校に来なくてもいいです。</p>",
  "translation": "<p>Tomorrow is a day off. You do not have to come to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5a3136cc-1044-5f4a-a142-2231091c7b21:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 明日は休みです。学校に来なくてもいいです。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 1579ae753a9b4d0e33d4929ae8461fccea60ee758fbeada8d45dd61f4625818c. [Katalog sumber](../SOURCES.md#source-e7ed8498dcf519ddd331).

```json
{
  "japaneseSentence": "<p>明日は休みです。学校に来なくてもいいです。</p>",
  "translation": "<p>Besok libur. Anda tidak harus datang ke sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:69dab88e-42d7-5369-989d-5cc3230b0347:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakereba_naranai: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 10日までに、お金を払わなければなりません。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 27a29471931b8eacab8952a35bc59b2723b80c57fdcc31a16030eed4c5031049. [Katalog sumber](../SOURCES.md#source-c9c411971a560a18681a).

```json
{
  "japaneseSentence": "<p>10日までに、お金を払わなければなりません。</p>",
  "translation": "<p>You must pay the money by the tenth.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:69dab88e-42d7-5369-989d-5cc3230b0347:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakereba_naranai: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 10日までに、お金を払わなければなりません。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 2ba3a1d9a0483165007f1d621272f777b70629dede25cadc7394b35081c423c2. [Katalog sumber](../SOURCES.md#source-d47ef6f9c33eccbd49ce).

```json
{
  "japaneseSentence": "<p>10日までに、お金を払わなければなりません。</p>",
  "translation": "<p>Anda harus membayar uangnya paling lambat tanggal sepuluh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78dd3c17-2fad-5579-b6ca-a5ab0e8d25cb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan tidak wajib dari larangan dan kewajiban. Teks Optional does not mean forbidden: Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum b87335b4790c541a8f996f457b31497245181984b346e1a44c7bece5628d9781. [Katalog sumber](../SOURCES.md#source-51a7027ee727cbfd9094).

```json
{
  "body": "<p>Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action.</p>",
  "title": "Optional does not mean forbidden"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78dd3c17-2fad-5579-b6ca-a5ab0e8d25cb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Optional does not mean forbidden. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum ed75f6e171bff8e39cfca008d4f190dfa8ca701e3073bbe0cda22023229f9acc. [Katalog sumber](../SOURCES.md#source-af7bee50fba0bf39fe63).

```json
{
  "body": "<p>Bandingkan tiga makna. 行かなければいけません: Anda harus pergi. 行かなくてもいいです: Anda boleh memilih untuk tidak pergi. Pola larangan dari materi prasyarat, 行ってはいけません: Anda tidak boleh pergi. Verba negatif di awal tidak menentukan makna dengan sendirinya. Bacalah sampai akhir. Kewajiban meminta kegiatan dilakukan, ketiadaan kewajiban memberikan pilihan, sedangkan larangan tidak memperbolehkan kegiatan tersebut.</p>",
  "title": "Tidak wajib bukan berarti dilarang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9cf0a8b4-5de0-55b7-8292-b1e31f12cc3d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan permintaan merendah yang meminta lawan bicara melakukan tindakan. Teks A deferential request: Attach いただけませんか to a verb's te-form to politely request another person's action. いただく is humble, and いただけませんか uses its negative potential question form. The person you address performs the action: 教えていただけませんか asks that person to tell or teach you something. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson requests-and-help-in-context; checksum ec1b89253728bf9091f5087bca67495fb3dd1431ba0c8d62fc57f81975a45d42. [Katalog sumber](../SOURCES.md#source-4fb03f5017aa093b0e1b).

```json
{
  "body": "<p>Attach いただけませんか to a verb's te-form to politely request another person's action. いただく is humble, and いただけませんか uses its negative potential question form. The person you address performs the action: 教えていただけませんか asks that person to tell or teach you something.</p>",
  "title": "A deferential request"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9cf0a8b4-5de0-55b7-8292-b1e31f12cc3d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_itadakemasenka: A deferential request. Uraian membahas n4_te_itadakemasenka. Isi yang ditinjau: Attach いただけませんか to a verb's te-form to politely request another person's action. いただく is humble, and いただけませんか uses its negative potential question form. The person you address performs the action: 教えていただけませんか asks that person to tell or teach you something.

Sumber ID, lesson requests-and-help-in-context; checksum 0131ef8c7825466f4dd26b993441932898c5c97ebb5a1d51be302d69a5e7e9d3. [Katalog sumber](../SOURCES.md#source-070f86035f8273c2793a).

```json
{
  "body": "<p>Tambahkan いただけませんか pada verba bentuk te untuk meminta tindakan orang lain dengan sopan. いただく adalah bentuk merendah, dan いただけませんか menggunakan bentuk potensial negatifnya sebagai pertanyaan. Orang yang kamu ajak bicara melakukan tindakan tersebut: 教えていただけませんか meminta orang itu memberi tahu atau mengajarimu sesuatu.</p>",
  "title": "Permintaan yang lebih merendah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b410e9aa-4ef9-52fa-8225-4fa7f18f1008:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + いただけませんか. 教える → 教えていただけませんか; 待つ → 待っていただけませんか. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson requests-and-help-in-context; checksum f8865c1d6411a21924c174399490e86e12eabcb38ca064bc36fba09db630ba1b. [Katalog sumber](../SOURCES.md#source-2a41b73b7c8a3fae64a0).

```json
{
  "skillCode": "n4_te_itadakemasenka",
  "ALL": "<p>Verb te-form + いただけませんか. 教える → 教えていただけませんか; 待つ → 待っていただけませんか.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b410e9aa-4ef9-52fa-8225-4fa7f18f1008:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_itadakemasenka: Aturan bentuk untuk n4_te_itadakemasenka: Verb te-form + いただけませんか. 教える → 教えていただけませんか; 待つ → 待っていただけませんか.

Sumber ID, lesson requests-and-help-in-context; checksum b18aa71e0e9196ec7154d3d6c13035a58bae6384592bbb6909af69d2f81d82a8. [Katalog sumber](../SOURCES.md#source-489ec54e42506d1387d5).

```json
{
  "skillCode": "n4_te_itadakemasenka",
  "ALL": "<p>Verba bentuk te + いただけませんか. 教える → 教えていただけませんか; 待つ → 待っていただけませんか.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going. | 明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです. | 明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum eea85280f028213488108947c48aabd20ff7e4e0c8c19aac715bd5b5102cefad. [Katalog sumber](../SOURCES.md#source-9cb1b81505f5839f6f8f).

```json
{
  "skillCode": "n4_nakutemo_ii",
  "ALL": "<p>Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going.</p>",
  "POLITE": "<p>明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです.</p>",
  "STANDARD": "<p>明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Aturan bentuk untuk n4_nakutemo_ii: Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means "do not have to go" or "it is okay not to go". The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going. 明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです. 明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 8aff160a6280c598c7ffc089cf1edcfe25b39b9accc38d393422f9f2d87d6bd2. [Katalog sumber](../SOURCES.md#source-e6488afda8e8fe657149).

```json
{
  "skillCode": "n4_nakutemo_ii",
  "ALL": "<p>Ubah akhiran negatif ない menjadi なくてもいい: 行かない → 行かなくてもいい. Artinya &quot;tidak harus pergi&quot; atau &quot;boleh tidak pergi&quot;. Kegiatannya merupakan pilihan, bukan larangan. Perhatikan perbedaannya: 行かなければいけない mewajibkan pergi; 行かなくてもいい memperbolehkan tidak pergi.</p>",
  "POLITE": "<p>明日は、学校に来なくてもいいです。 Tambahkan です untuk pernyataan sopan. Untuk situasi lampau, gunakan 来なくてもよかったです.</p>",
  "STANDARD": "<p>明日は、学校に来なくてもいい。 Untuk situasi lampau, いい menjadi よかった: 昨日は、学校に来なくてもよかった。 Kehadiran tidak diwajibkan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e9534a25-6672-5e24-9ebc-5387a853e23b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 昨日は、学校に来なくてもよかったです。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum d205e16f5ca628561bdba4e014ff8bc7dbbf3f30625534a3f46716dbd315ea93. [Katalog sumber](../SOURCES.md#source-9f06ae2c7c20064d21cd).

```json
{
  "japaneseSentence": "<p>昨日は、学校に来なくてもよかったです。</p>",
  "translation": "<p>Yesterday, you did not have to come to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e9534a25-6672-5e24-9ebc-5387a853e23b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 昨日は、学校に来なくてもよかったです。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum a4521db1103adad44d2136e1308e34ddc2eee60e63a33763f758257ed16872a9. [Katalog sumber](../SOURCES.md#source-03b296c04de719fd2003).

```json
{
  "japaneseSentence": "<p>昨日は、学校に来なくてもよかったです。</p>",
  "translation": "<p>Kemarin Anda tidak harus datang ke sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbf9cb8c-d67a-587d-abec-1f2143972f82:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_itadakemasenka: Contoh Jepang memperagakan n4_te_itadakemasenka. Isi yang ditinjau: 先生、この漢字の読み方を教えていただけませんか。

Sumber EN, lesson requests-and-help-in-context; checksum 26e7d2d20d9109836e6ea8fb9a3cb6132d02df5c40559b71928c57a22ca21ffb. [Katalog sumber](../SOURCES.md#source-a9339f4079da044616df).

```json
{
  "japaneseSentence": "<p>先生、この漢字の読み方を教えていただけませんか。</p>",
  "translation": "<p>Teacher, could you please tell me how to read this kanji?</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fbf9cb8c-d67a-587d-abec-1f2143972f82:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_itadakemasenka: Contoh Jepang memperagakan n4_te_itadakemasenka. Isi yang ditinjau: 先生、この漢字の読み方を教えていただけませんか。

Sumber ID, lesson requests-and-help-in-context; checksum d2cff60e93cee55c4056b52ed25c2b1faa1341117b8e9515f4942e0366db81a1. [Katalog sumber](../SOURCES.md#source-8f517571a7fa86bfa725).

```json
{
  "japaneseSentence": "<p>先生、この漢字の読み方を教えていただけませんか。</p>",
  "translation": "<p>Pak/Bu Guru, bisakah Anda memberi tahu saya cara membaca kanji ini?</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fe950a3c-eb8b-5e21-ab31-8baf2aad1226:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakereba_naranai: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 昨日は、紙に名前を書かなければならなかった。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 36fbee114ef85b9087beff9366f62da7d0e6486c6052ed180a5b827526e66ebd. [Katalog sumber](../SOURCES.md#source-5efe71fa97eb2e296907).

```json
{
  "japaneseSentence": "<p>昨日は、紙に名前を書かなければならなかった。</p>",
  "translation": "<p>Yesterday, I had to write my name on the paper.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fe950a3c-eb8b-5e21-ab31-8baf2aad1226:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakereba_naranai: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 昨日は、紙に名前を書かなければならなかった。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum d05e2a5639d10b66a30fc533ae4b34084aa6fedd27a8af33b74e231a91e5747b. [Katalog sumber](../SOURCES.md#source-cf2d809df8a8adbc066b).

```json
{
  "japaneseSentence": "<p>昨日は、紙に名前を書かなければならなかった。</p>",
  "translation": "<p>Kemarin saya harus menuliskan nama di kertas.</p>"
}
```

##### Gain 2: kotobahub:skills:c6d3d974-850d-5031-8df4-91b7a813756f:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Make a polite request for another person's action with the te-form followed by いただけませんか. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson requests-and-help-in-context; checksum a3b9247e562489d2b27f38d9df1e9bfe7869450f80e1946ef3b3d84917ef65cf. [Katalog sumber](../SOURCES.md#source-a22f8ccd4eb7b365484e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Itadakemasenka",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Itadakemasenka"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Itadakemasenka",
    "description": "Practice the te itadakemasenka pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Make a polite request for another person's action with the te-form followed by いただけませんか."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:c6d3d974-850d-5031-8df4-91b7a813756f:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_itadakemasenka: Definisi skill TE Itadakemasenka: Make a polite request for another person's action with the te-form followed by いただけませんか.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson requests-and-help-in-context; checksum ba7e882dcb8e530d6284a355c7c642d4fea72b008bfd3d59ae3a2f13e5280f85. [Katalog sumber](../SOURCES.md#source-50742814c1732cc6be69).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Itadakemasenka",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Itadakemasenka"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Permintaan dengan ていただけませんか",
    "description": "Minta orang lain melakukan sesuatu secara sopan dengan bentuk te diikuti いただけませんか.",
    "grammar": {
      "meaning": "Minta orang lain melakukan sesuatu secara sopan dengan bentuk te diikuti いただけませんか."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Express an obligation with なければならない, often used in rules and formal writing. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 63052703ea7cf9a3aacdac1a4eac91d41a087e50b4ab3f4e411bfedb7115bc99. [Katalog sumber](../SOURCES.md#source-2a9309cbd9b864c7da90).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakereba Naranai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakereba Naranai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nakereba Naranai",
    "description": "Practice the nakereba naranai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express an obligation with なければならない, often used in rules and formal writing."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nakereba_naranai: Definisi skill Nakereba Naranai: Express an obligation with なければならない, often used in rules and formal writing.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum ebf076659e1250d9470adbb712e4eb5bd9f5fe1088bafe49d09bdb01620b8451. [Katalog sumber](../SOURCES.md#source-8d927bcc4e50f3d14661).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakereba Naranai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakereba Naranai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Harus dengan なければならない",
    "description": "Menyatakan kewajiban dengan なければならない, yang sering dipakai dalam aturan dan tulisan formal.",
    "grammar": {
      "meaning": "Menyatakan kewajiban dengan なければならない, yang sering dipakai dalam aturan dan tulisan formal."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Say that an action is not required or that it is all right not to do it. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 64e6c2abc5b353cb1f48da5d4b3bd27c918bf0952d1d9f270f1e37bd149d847e. [Katalog sumber](../SOURCES.md#source-e94c9b4035498404afaf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakutemo II",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakutemo II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nakutemo II",
    "description": "Practice the nakutemo ii pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Say that an action is not required or that it is all right not to do it."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nakutemo_ii: Definisi skill Nakutemo II: Say that an action is not required or that it is all right not to do it.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 0c750d6ae7cacc95c8f9fda9d6b199a88fd42a662d92ae033416bc67c39930cd. [Katalog sumber](../SOURCES.md#source-d469cdc1be66b96aa8c9).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakutemo II",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakutemo II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tidak Harus dengan なくてもいい",
    "description": "Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh.",
    "grammar": {
      "meaning": "Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:00daf96c-748d-53d1-bb01-b3022fbff82e:en](../SOURCES.md#source-3e688d0771f0638ab93f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Negative questions that ask for action. Uraian membahas n4_te_kurenai_te_moraenai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Verb te-form + くれない？ or もらえない？ can make a casual request to someone you know well. With rising intonation, 見てくれない？ asks someone to look; it does not ask them not to look. The polite forms include くれませんか and もらえませんか. To request that someone not act, Japanese instead uses a negative action form such as 見ないで; do not confuse it with 見てくれない？. |
| [kotobahub:lesson_content_blocks:00daf96c-748d-53d1-bb01-b3022fbff82e:id](../SOURCES.md#source-9339c4d9c31e7c1f0c1c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Negative questions that ask for action. Uraian membahas n4_te_kurenai_te_moraenai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Verb te-form + くれない？ or もらえない？ can make a casual request to someone you know well. With rising intonation, 見てくれない？ asks someone to look; it does not ask them not to look. The polite forms include くれませんか and もらえませんか. To request that someone not act, Japanese instead uses a negative action form such as 見ないで; do not confuse it with 見てくれない？. |
| [kotobahub:lesson_content_blocks:0e8fe16e-4c8f-5142-a6f4-4c5acd7f6935:en](../SOURCES.md#source-05ca437e78d57a454d4d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: ちょっと: a little. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: ちょっと means a little, a bit, or slightly. In ちょっと待ってください, it describes a short wait. In a request, it can limit the amount of time or effort being asked for. |
| [kotobahub:lesson_content_blocks:0e8fe16e-4c8f-5142-a6f4-4c5acd7f6935:id](../SOURCES.md#source-33d07ca51631f624f5ef) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: ちょっと: a little. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: ちょっと means a little, a bit, or slightly. In ちょっと待ってください, it describes a short wait. In a request, it can limit the amount of time or effort being asked for. |
| [kotobahub:lesson_content_blocks:1e9f808e-2b83-5734-80c6-b856b78b8bfc:en](../SOURCES.md#source-861c31f4615b8e52484a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurenai_te_moraenai. Isi yang ditinjau: 窓を開けてもらえませんか。 |
| [kotobahub:lesson_content_blocks:1e9f808e-2b83-5734-80c6-b856b78b8bfc:id](../SOURCES.md#source-56748f81aeffc94ceda7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurenai_te_moraenai. Isi yang ditinjau: 窓を開けてもらえませんか。 |
| [kotobahub:lesson_content_blocks:25a03fff-7e6a-5c85-a50f-19c42a7f148a:en](../SOURCES.md#source-171154c4c1c711a32047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Familiar courteous instructions. Uraian membahas n4_o_kudasai. Isi yang ditinjau: Learn familiar combinations such as お待ちください, please wait, and お使いください, please use it. These use お + the verb's masu-stem + ください: 待ちます → 待ち, 使います → 使い. Not every verb can be freely inserted into this pattern; practise these established expressions first. |
| [kotobahub:lesson_content_blocks:25a03fff-7e6a-5c85-a50f-19c42a7f148a:id](../SOURCES.md#source-03e54bc0aa22abc12219) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Familiar courteous instructions. Uraian membahas n4_o_kudasai. Isi yang ditinjau: Learn familiar combinations such as お待ちください, please wait, and お使いください, please use it. These use お + the verb's masu-stem + ください: 待ちます → 待ち, 使います → 使い. Not every verb can be freely inserted into this pattern; practise these established expressions first. |
| [kotobahub:lesson_content_blocks:272f4942-7837-50d2-80fa-39192c8b6c50:en](../SOURCES.md#source-9ceb8cb138b7a0239236) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 一つお願いがあります。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:272f4942-7837-50d2-80fa-39192c8b6c50:id](../SOURCES.md#source-cd7b234cc9157bb518d6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 一つお願いがあります。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:2e3d8cdc-79d3-54fd-ab70-76cc67483f92:en](../SOURCES.md#source-15bac19655820c8fcead) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_o_kudasai. Isi yang ditinjau: こちらで少しお待ちください。 |
| [kotobahub:lesson_content_blocks:2e3d8cdc-79d3-54fd-ab70-76cc67483f92:id](../SOURCES.md#source-f4db758a09d67b316807) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_o_kudasai. Isi yang ditinjau: こちらで少しお待ちください。 |
| [kotobahub:lesson_content_blocks:395bc81d-94fe-5794-b022-e3457d64549d:en](../SOURCES.md#source-1b4856732049b18ca2f0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nai_to. Isi yang ditinjau: もう帰らないと。 |
| [kotobahub:lesson_content_blocks:395bc81d-94fe-5794-b022-e3457d64549d:id](../SOURCES.md#source-b6c88aab424a29f29323) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nai_to. Isi yang ditinjau: もう帰らないと。 |
| [kotobahub:lesson_content_blocks:48ede209-557d-5ec9-ad96-5863b59fff83:en](../SOURCES.md#source-28fa1bd48f808a08f911) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nai_to: Use a negative verb followed by といけない to express an obligation: 帰らないといけない, "I have to go home". In conversation, the ending is often left out: もう帰らないと。 The situation makes the intended "have to" meaning clear. Do not read every ないと as an obligation by itself. If a result follows, it can literally mean "if you do not do A, B". Check the whole sentence and whether the speaker is using a shortened reminder. もう帰らないといけません。 Use いけません for the full polite form. The verb before と remains plain negative. もう帰らないといけない。 The full plain form states the obligation. もう帰らないと。 is a conversational way to leave the understood ending unsaid. |
| [kotobahub:lesson_content_blocks:48ede209-557d-5ec9-ad96-5863b59fff83:id](../SOURCES.md#source-23181695d949fde9cdaa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nai_to: Use a negative verb followed by といけない to express an obligation: 帰らないといけない, "I have to go home". In conversation, the ending is often left out: もう帰らないと。 The situation makes the intended "have to" meaning clear. Do not read every ないと as an obligation by itself. If a result follows, it can literally mean "if you do not do A, B". Check the whole sentence and whether the speaker is using a shortened reminder. もう帰らないといけません。 Use いけません for the full polite form. The verb before と remains plain negative. もう帰らないといけない。 The full plain form states the obligation. もう帰らないと。 is a conversational way to leave the understood ending unsaid. |
| [kotobahub:lesson_content_blocks:5f62ce9a-9ef7-59fc-bcba-c06e41a8e7ad:en](../SOURCES.md#source-a6f162153da828054377) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_kurenai_te_moraenai: Casual: verb te-form + くれない？／もらえない？ Polite: verb te-form + くれませんか／もらえませんか. All these request that the action be done. |
| [kotobahub:lesson_content_blocks:5f62ce9a-9ef7-59fc-bcba-c06e41a8e7ad:id](../SOURCES.md#source-a7b690c2953814297552) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_kurenai_te_moraenai: Casual: verb te-form + くれない？／もらえない？ Polite: verb te-form + くれませんか／もらえませんか. All these request that the action be done. |
| [kotobahub:lesson_content_blocks:771a6848-566f-54c2-ae2a-9012dd46ae40:en](../SOURCES.md#source-087dae40e25cc90a6028) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: お願い: a request or favor. Penjelasan makna/pemakaian kosakata: お願い（おねがい）is a noun meaning a request or favor. お願いがあります introduces something you would like to ask of another person. It announces the request; the listener still needs to hear what you are asking for. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:771a6848-566f-54c2-ae2a-9012dd46ae40:id](../SOURCES.md#source-5ce8105ce9c4fb018aed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: お願い: a request or favor. Penjelasan makna/pemakaian kosakata: お願い（おねがい）is a noun meaning a request or favor. お願いがあります introduces something you would like to ask of another person. It announces the request; the listener still needs to hear what you are asking for. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:788ca5ed-3124-59dd-95f1-75f33817b0ab:en](../SOURCES.md#source-6d83c743809379326a21) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurenai_te_moraenai. Isi yang ditinjau: もしよければ、この写真を見てもらえませんか。 |
| [kotobahub:lesson_content_blocks:788ca5ed-3124-59dd-95f1-75f33817b0ab:id](../SOURCES.md#source-4c53ae9fed0b230e5b88) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurenai_te_moraenai. Isi yang ditinjau: もしよければ、この写真を見てもらえませんか。 |
| [kotobahub:lesson_content_blocks:842bdfa8-19fd-5c2c-a5e1-2dc8ae1680e9:en](../SOURCES.md#source-2bdce727c1c8ed1274db) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_o_kudasai: Familiar forms: 待つ → お待ちください; 使う → お使いください; 座る → お座りください. Structure: お + masu-stem + ください. |
| [kotobahub:lesson_content_blocks:842bdfa8-19fd-5c2c-a5e1-2dc8ae1680e9:id](../SOURCES.md#source-acac32ece57f508e84fe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_o_kudasai: Familiar forms: 待つ → お待ちください; 使う → お使いください; 座る → お座りください. Structure: お + masu-stem + ください. |
| [kotobahub:lesson_content_blocks:922ebce3-199e-5372-abb0-5264aadafdaa:en](../SOURCES.md#source-8bf07f1380f530cd94e2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurenai_te_moraenai. Isi yang ditinjau: この写真を見てくれない？ |
| [kotobahub:lesson_content_blocks:922ebce3-199e-5372-abb0-5264aadafdaa:id](../SOURCES.md#source-d79a382b4c1ef66d477f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_kurenai_te_moraenai. Isi yang ditinjau: この写真を見てくれない？ |
| [kotobahub:lesson_content_blocks:95ee1f37-6715-5026-b157-a1f3b300b00e:en](../SOURCES.md#source-a20126c7312386f9cfad) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: すみません、駅はどちらですか。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:95ee1f37-6715-5026-b157-a1f3b300b00e:id](../SOURCES.md#source-ee9459fae1e46c7803e4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: すみません、駅はどちらですか。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a2dc4fdb-3ec3-5eff-bc48-f71e79a4f383:en](../SOURCES.md#source-7ce0b7f28fa05a3066bb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: もし: if. Penjelasan makna/pemakaian kosakata: もし means if. The familiar courtesy phrase もしよければ means if it is okay and leaves room for the other person's preference. Learn this phrase as a unit here; もし alone does not turn a statement into a complete conditional sentence. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a2dc4fdb-3ec3-5eff-bc48-f71e79a4f383:id](../SOURCES.md#source-4fb66bdf82fc22b6a112) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: もし: if. Penjelasan makna/pemakaian kosakata: もし means if. The familiar courtesy phrase もしよければ means if it is okay and leaves room for the other person's preference. Learn this phrase as a unit here; もし alone does not turn a statement into a complete conditional sentence. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ae567b91-b39b-5816-b14b-7254ab1b1ec6:en](../SOURCES.md#source-3216c40c35f6266257ed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_ikenai. Isi yang ditinjau: 毎日、薬を飲まなければいけません。 |
| [kotobahub:lesson_content_blocks:ae567b91-b39b-5816-b14b-7254ab1b1ec6:id](../SOURCES.md#source-9bab9b7a346074e7bed1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_ikenai. Isi yang ditinjau: 毎日、薬を飲まなければいけません。 |
| [kotobahub:lesson_content_blocks:b38371fa-1248-5779-b913-ad112a62f13f:en](../SOURCES.md#source-cfe0ea5d105490bc47a7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_o_kudasai. Isi yang ditinjau: こちらのペンをお使いください。 |
| [kotobahub:lesson_content_blocks:b38371fa-1248-5779-b913-ad112a62f13f:id](../SOURCES.md#source-0e94f2b9a8903cf7bc7b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_o_kudasai. Isi yang ditinjau: こちらのペンをお使いください。 |
| [kotobahub:lesson_content_blocks:c10e48cc-dece-5977-a2fb-c514446a775f:en](../SOURCES.md#source-5bcb7fa142b8b1810b9b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: get attention or apologize. Penjelasan makna/pemakaian kosakata: すみません means excuse me or sorry. Before a question or request, it can politely get someone's attention. It can also introduce an apology when you have inconvenienced someone. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c10e48cc-dece-5977-a2fb-c514446a775f:id](../SOURCES.md#source-296c04ac94744eda7098) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: すみません: get attention or apologize. Penjelasan makna/pemakaian kosakata: すみません means excuse me or sorry. Before a question or request, it can politely get someone's attention. It can also introduce an apology when you have inconvenienced someone. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c989c09b-f3fc-52d8-9110-11ba259800ef:en](../SOURCES.md#source-ca62fef552c8ed2a424b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hitsuyou_ga_aru: Put a dictionary-form verb directly before 必要がある to say an action is necessary: 切符を見せる必要がある, "it is necessary to show the ticket". You do not need to insert こと between the verb and 必要. For the absence of a need, use 必要がない: 買う必要がない, "there is no need to buy it". This removes the requirement; it does not ban buying it. 切符を見せる必要があります。 Use あります for polite necessity and ありません for its polite negative: 買う必要がありません. 切符を見せる必要がある。 The verb before 必要 stays in dictionary form. The plain negative is 見せる必要がない. |
| [kotobahub:lesson_content_blocks:c989c09b-f3fc-52d8-9110-11ba259800ef:id](../SOURCES.md#source-827a0f7a1711a008edf4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hitsuyou_ga_aru: Put a dictionary-form verb directly before 必要がある to say an action is necessary: 切符を見せる必要がある, "it is necessary to show the ticket". You do not need to insert こと between the verb and 必要. For the absence of a need, use 必要がない: 買う必要がない, "there is no need to buy it". This removes the requirement; it does not ban buying it. 切符を見せる必要があります。 Use あります for polite necessity and ありません for its polite negative: 買う必要がありません. 切符を見せる必要がある。 The verb before 必要 stays in dictionary form. The plain negative is 見せる必要がない. |
| [kotobahub:lesson_content_blocks:cc5b29f5-b27a-5f5e-9a44-e710117e6d9c:en](../SOURCES.md#source-90cef3ce658a76d31a39) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hitsuyou_ga_aru. Isi yang ditinjau: このバスでは、切符を見せる必要があります。 |
| [kotobahub:lesson_content_blocks:cc5b29f5-b27a-5f5e-9a44-e710117e6d9c:id](../SOURCES.md#source-7b7218104e1f62dd9b04) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hitsuyou_ga_aru. Isi yang ditinjau: このバスでは、切符を見せる必要があります。 |
| [kotobahub:lesson_content_blocks:d420dbbc-9187-5772-a746-848bb0714931:en](../SOURCES.md#source-b81e1fb498e7cb8d984f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ちょっと待ってください。 |
| [kotobahub:lesson_content_blocks:d420dbbc-9187-5772-a746-848bb0714931:id](../SOURCES.md#source-54642bd1385643c6a0e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ちょっと待ってください。 |
| [kotobahub:lesson_content_blocks:ed17ecbc-63c9-580f-9ed6-f3069c1c8a7e:en](../SOURCES.md#source-c22b69f9cb29ec12c398) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_ikenai: Start with the negative verb, remove its final い, and add ければいけない: 食べない → 食べなければいけない. This means "must eat" or "have to eat". The whole expression is an obligation to do the action, not an instruction to avoid it. For irregular verbs, use しなければいけない and こなければいけない. In casual speech, なければ can shorten to なきゃ; the full form keeps the obligation ending explicit. 毎日、薬を飲まなければいけません。 Change the final obligation ending to polite いけません. 毎日、薬を飲まなければいけない。 The full plain ending is いけない. |
| [kotobahub:lesson_content_blocks:ed17ecbc-63c9-580f-9ed6-f3069c1c8a7e:id](../SOURCES.md#source-6be03a788c00b4d7a608) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_ikenai: Start with the negative verb, remove its final い, and add ければいけない: 食べない → 食べなければいけない. This means "must eat" or "have to eat". The whole expression is an obligation to do the action, not an instruction to avoid it. For irregular verbs, use しなければいけない and こなければいけない. In casual speech, なければ can shorten to なきゃ; the full form keeps the obligation ending explicit. 毎日、薬を飲まなければいけません。 Change the final obligation ending to polite いけません. 毎日、薬を飲まなければいけない。 The full plain ending is いけない. |
| [kotobahub:skills:177b7b65-f11e-5c52-b138-9f4273f60d0a:en](../SOURCES.md#source-080cf259528df858038c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_onegai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata お願い: request; favour (to ask); wish. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:177b7b65-f11e-5c52-b138-9f4273f60d0a:id](../SOURCES.md#source-919ffde21ea98af5673e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_onegai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata お願い: request; favour (to ask); wish. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:26c9bbef-6434-5b94-a888-3fa4ea856f80:en](../SOURCES.md#source-6780d081c6b6d7baa25b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hitsuyou GA Aru: Express a need to do an action using a dictionary-form verb plus 必要がある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:26c9bbef-6434-5b94-a888-3fa4ea856f80:id](../SOURCES.md#source-974b8e2e40f37364f131) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hitsuyou GA Aru: Express a need to do an action using a dictionary-form verb plus 必要がある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5370fbad-64db-50a5-9605-072452c61896:en](../SOURCES.md#source-5c901da6f886f1727ffc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5370fbad-64db-50a5-9605-072452c61896:id](../SOURCES.md#source-2a54e31ecc96aa0a973f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_sumimasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 済みません: excuse me; pardon me; I'm sorry. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5e035aeb-3966-5573-96dd-60ceedcd52ab:en](../SOURCES.md#source-29d1961825d976b0d4cb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nai TO: Express an obligation with a negative verb plus といけない, often shortened to と when the obligation is understood.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5e035aeb-3966-5573-96dd-60ceedcd52ab:id](../SOURCES.md#source-f6af33a4f97e3f4fc5ed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nai TO: Express an obligation with a negative verb plus といけない, often shortened to と when the obligation is understood.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:62c7ce51-3aba-5252-9941-527ca6413636:en](../SOURCES.md#source-f7507d460d70a82622fd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_moshi, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若し: if; in case; supposing. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:62c7ce51-3aba-5252-9941-527ca6413636:id](../SOURCES.md#source-32b8128f0a52f69363e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_moshi, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若し: if; in case; supposing. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:77233608-7097-51d8-a0ab-d257fd1bdc6f:en](../SOURCES.md#source-48b689a9a61845ec5fab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_chotto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 一寸: a little; a bit; slightly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:77233608-7097-51d8-a0ab-d257fd1bdc6f:id](../SOURCES.md#source-f47895d7994b213414be) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_request_softening_vocab_chotto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 一寸: a little; a bit; slightly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:796368e0-ac52-5a5a-a4d4-807f506d928f:en](../SOURCES.md#source-a894f3b7b389b84101ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurenai TE Moraenai: Request an action with てくれない or てもらえない, choosing a form suited to the relationship.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:796368e0-ac52-5a5a-a4d4-807f506d928f:id](../SOURCES.md#source-1d978214eb74ceb44a0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_kurenai_te_moraenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kurenai TE Moraenai: Request an action with てくれない or てもらえない, choosing a form suited to the relationship.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a79f54c6-6437-5279-800f-a950329ec6d4:en](../SOURCES.md#source-a5f9d5679a040202de1c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Ikenai: Express that an action must be done, using a negative verb changed to なければ followed by いけない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a79f54c6-6437-5279-800f-a950329ec6d4:id](../SOURCES.md#source-4ea5eda72ad8d8ee76eb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Ikenai: Express that an action must be done, using a negative verb changed to なければ followed by いけない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ff0b07e5-0be3-50b6-a7d6-685204118047:en](../SOURCES.md#source-488bb06bc623711586b6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill O Kudasai: Make an honorific request using お + an appropriate verb stem + ください.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ff0b07e5-0be3-50b6-a7d6-685204118047:id](../SOURCES.md#source-fb99d4f295a29a25a684) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_o_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill O Kudasai: Make an honorific request using お + an appropriate verb stem + ください.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-007 (v1–v4) juga menguji jumlah maksimum dan STRETCH, tetapi targetnya verba sopan/nonlampau/tujuan. Kesamaan beban 16–20 soal adalah dimensi desain bersama, bukan bukti tujuan latihan sama. Family lesson-family:necessity-prohibition-and-allowance+requests-and-help-in-context tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-040 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
