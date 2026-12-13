# main-019 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: COMPLEX; level/locale: JLPT_N4/id.

Family: lesson-family:if-when-and-possible-cases+plans-intentions-and-trying. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar menggabungkan syarat cuaca dengan jadwal acara luar ruang tetapi menghilangkan hubungan syarat.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Pertahankan hubungan syarat cuaca dan rencana terjadwal; たら tidak otomatis bermakna lampau.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_tara_conditional",
        "title": "Jika atau Ketika dengan たら",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_yotei_da",
        "title": "Rencana dengan 予定だ",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tara_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tara_conditional",
        "summary": "Pelajar menggabungkan syarat cuaca dengan jadwal acara luar ruang tetapi menghilangkan hubungan syarat."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
        "level": 1
      },
      {
        "lessonSlug": "plans-intentions-and-trying",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "ARRANGE_TOKEN",
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000038"
  },
  "questionCount": 4,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar menggabungkan syarat cuaca dengan jadwal acara luar ruang tetapi menghilangkan hubungan syarat. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "Pertahankan hubungan syarat cuaca dan rencana terjadwal; たら tidak otomatis bermakna lampau.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 4,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n4_tara_conditional",
      "n4_yotei_da"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

60 sumber dari 9 chunk eligible; 26 gain positif dan 34 gain 0. V1: 4 judgment; v2: 60. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:16690da2-48f3-550d-a3b6-85a967b299e4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_request_te_kudasai. Isi yang ditinjau: 明日、暇だったら、手伝ってください。

Sumber EN, lesson if-when-and-possible-cases; checksum 80c9ec70ca9f6e17755a2546bb06769cb3d84eb5717e478629c648fc3d084e52. [Katalog sumber](../SOURCES.md#source-3648e9abb8292a5588f2).

```json
{
  "japaneseSentence": "<p>明日、暇だったら、手伝ってください。</p>",
  "translation": "<p>If you are free tomorrow, please help me.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:16690da2-48f3-550d-a3b6-85a967b299e4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_request_te_kudasai. Isi yang ditinjau: 明日、暇だったら、手伝ってください。

Sumber ID, lesson if-when-and-possible-cases; checksum 346f32a2a53ed98b4ca37f1ee3c302cca3237533e98f373c9d236261038f4c83. [Katalog sumber](../SOURCES.md#source-683e6b7524a58eeefc6e).

```json
{
  "japaneseSentence": "<p>明日、暇だったら、手伝ってください。</p>",
  "translation": "<p>Jika besok senggang, tolong bantu saya.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2a7dee8c-d5c6-51ba-83e2-ca108fb1af93:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: Aturan bentuk untuk n4_yotei_da: Verb, plain nonpast + 予定だ / 予定です; noun + の予定だ / の予定です. Past plan: 予定だった / 予定でした.

Sumber EN, lesson plans-intentions-and-trying; checksum a54e05597a8ff12d8c44a9e64afe281b8ce81ce126ae92033383d2046fe2ef26. [Katalog sumber](../SOURCES.md#source-a8f819fded539be23d65).

```json
{
  "skillCode": "n4_yotei_da",
  "ALL": "<p>Verb, plain nonpast + 予定だ / 予定です; noun + の予定だ / の予定です. Past plan: 予定だった / 予定でした.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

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

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber EN, lesson if-when-and-possible-cases; checksum 544b88ea4aa1e7db1f76e46af097e46029bcbff86537d3f88b1683bb10bcf954. [Katalog sumber](../SOURCES.md#source-7603f040f768049b4b30).

```json
{
  "body": "<p>Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.</p>",
  "title": "Choose the relationship between the condition and result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber ID, lesson if-when-and-possible-cases; checksum b028805ef6f53d265dab70d8c33234d9a4c06c767bd866b2bee7dcb4887c947b. [Katalog sumber](../SOURCES.md#source-692dc83f818f2c4ae979).

```json
{
  "body": "<p>Jelaskan apa yang terjadi jika suatu syarat terpenuhi, apa yang biasanya terjadi dalam suatu situasi, atau apa yang harus dilakukan dalam keadaan tertentu. Pelajaran ini memperkenalkan たら・ば・と・場合は. Beberapa situasi memungkinkan lebih dari satu bentuk kondisional. Pilih pola sesuai tujuan Anda: kegiatan setelah syarat terpenuhi, syarat yang menghasilkan sesuatu, akibat yang berulang, atau petunjuk untuk keadaan tertentu.</p>",
  "title": "Pilih hubungan antara syarat dan hasil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber EN, lesson plans-intentions-and-trying; checksum 2b09338b3856f5b7701fe184b6d89abb8ccf14550795b51993f8d3875f19700f. [Katalog sumber](../SOURCES.md#source-b0f3d22de3fdc1a9b67b).

```json
{
  "body": "<p>Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.</p>",
  "title": "From an intention to an action"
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

##### Gain 1: kotobahub:lesson_content_blocks:54983f9a-73e2-585d-a9ef-d12e1bfba64f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_existence_aru. Isi yang ditinjau: 昨日、家に帰ったら、机の上に手紙がありました。

Sumber EN, lesson if-when-and-possible-cases; checksum 07e61f048883dc6de43107c5a912494437821e4aef859e16f32e9c13e6631c05. [Katalog sumber](../SOURCES.md#source-f6ddd41485842ed4bd48).

```json
{
  "japaneseSentence": "<p>昨日、家に帰ったら、机の上に手紙がありました。</p>",
  "translation": "<p>Yesterday, when I got home, there was a letter on the desk.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:54983f9a-73e2-585d-a9ef-d12e1bfba64f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_existence_aru. Isi yang ditinjau: 昨日、家に帰ったら、机の上に手紙がありました。

Sumber ID, lesson if-when-and-possible-cases; checksum d77cedb6fbfc920bac881f082eb2cc3023d4858b592520933e79b5c27da2874b. [Katalog sumber](../SOURCES.md#source-eecf4bb48a2e1cf74801).

```json
{
  "japaneseSentence": "<p>昨日、家に帰ったら、机の上に手紙がありました。</p>",
  "translation": "<p>Kemarin, ketika saya pulang ke rumah, ada surat di atas meja.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Aturan bentuk untuk n4_tara_conditional: Build たら from the plain past form plus ら: 食べた → 食べたら. For an い-adjective, use 安かったら; for a noun or な-adjective, use 学生だったら・暇だったら. The result follows once the condition is met. This can describe a future possibility, an invitation, or a request. The past-shaped form does not by itself put the situation in the past: 明日、暇だったら means "if you are free tomorrow". In a past narrative, it can also introduce something discovered after the first action: 家に帰ったら、手紙がありました。 昼ご飯を食べたら、出かけます。 Put politeness on the final verb. Keep plain 食べたら before it, rather than attaching ら to 食べました。 昼ご飯を食べたら、出かける。 First the eating finishes; then the speaker goes out. The final 出かける makes this a plain sentence.

Sumber EN, lesson if-when-and-possible-cases; checksum 2f1f58187b6dbdca973cd6e2eac85dcf823b4cb72cbc62fc9e9104ddefddfe74. [Katalog sumber](../SOURCES.md#source-671c7f6d011d6cc72ba2).

```json
{
  "skillCode": "n4_tara_conditional",
  "ALL": "<p>Build たら from the plain past form plus ら: 食べた → 食べたら. For an い-adjective, use 安かったら; for a noun or な-adjective, use 学生だったら・暇だったら. The result follows once the condition is met. This can describe a future possibility, an invitation, or a request. The past-shaped form does not by itself put the situation in the past: 明日、暇だったら means &quot;if you are free tomorrow&quot;. In a past narrative, it can also introduce something discovered after the first action: 家に帰ったら、手紙がありました。</p>",
  "POLITE": "<p>昼ご飯を食べたら、出かけます。 Put politeness on the final verb. Keep plain 食べたら before it, rather than attaching ら to 食べました。</p>",
  "STANDARD": "<p>昼ご飯を食べたら、出かける。 First the eating finishes; then the speaker goes out. The final 出かける makes this a plain sentence.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk たら dari bentuk lampau biasa ditambah ら: 食べた → 食べたら. Untuk adjektiva い, gunakan 安かったら; untuk nomina atau adjektiva な, gunakan 学生だったら・暇だったら. Hasilnya mengikuti setelah syarat terpenuhi. Pola ini dapat menyatakan kemungkinan pada masa mendatang, ajakan, atau permintaan. Bentuk yang menyerupai lampau tidak otomatis menunjukkan waktu lampau: 明日、暇だったら berarti &quot;jika besok kamu senggang&quot;. Dalam cerita lampau, pola ini juga dapat memperkenalkan sesuatu yang ditemukan setelah kegiatan pertama: 家に帰ったら、手紙がありました。 | 昼ご飯を食べたら、出かけます。 Letakkan kesopanan pada verba akhir. Pertahankan bentuk biasa 食べたら sebelumnya, bukan menambahkan ら pada 食べました。 | 昼ご飯を食べたら、出かける。 Kegiatan makan selesai dahulu, lalu pembicara pergi. Verba akhir 出かける membuat kalimat ini berbentuk biasa. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson if-when-and-possible-cases; checksum 104cdeb763c93276b6268f3407150465cacc8fd74264df25e16bdd9888aac500. [Katalog sumber](../SOURCES.md#source-4e672a5954ec1dce5667).

```json
{
  "skillCode": "n4_tara_conditional",
  "ALL": "<p>Bentuk たら dari bentuk lampau biasa ditambah ら: 食べた → 食べたら. Untuk adjektiva い, gunakan 安かったら; untuk nomina atau adjektiva な, gunakan 学生だったら・暇だったら. Hasilnya mengikuti setelah syarat terpenuhi. Pola ini dapat menyatakan kemungkinan pada masa mendatang, ajakan, atau permintaan. Bentuk yang menyerupai lampau tidak otomatis menunjukkan waktu lampau: 明日、暇だったら berarti &quot;jika besok kamu senggang&quot;. Dalam cerita lampau, pola ini juga dapat memperkenalkan sesuatu yang ditemukan setelah kegiatan pertama: 家に帰ったら、手紙がありました。</p>",
  "POLITE": "<p>昼ご飯を食べたら、出かけます。 Letakkan kesopanan pada verba akhir. Pertahankan bentuk biasa 食べたら sebelumnya, bukan menambahkan ら pada 食べました。</p>",
  "STANDARD": "<p>昼ご飯を食べたら、出かける。 Kegiatan makan selesai dahulu, lalu pembicara pergi. Verba akhir 出かける membuat kalimat ini berbentuk biasa.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:75b27661-fadc-52e1-bc5f-a5d60b4835ff:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: A plan on a schedule. Uraian membahas n4_yotei_da. Isi yang ditinjau: 予定だ describes a scheduled or arranged plan. Put a plain nonpast verb before 予定, or connect a noun with の. A timetable, an appointment, or an agreed itinerary gives useful context for this form. Compare an intention you are considering with a date or activity already placed on a schedule. Use 予定でした when reporting what the plan was in the past; the actual event may have turned out differently.

Sumber EN, lesson plans-intentions-and-trying; checksum 020127c25b330ec01471370f216bb2176b990b79e7fc33b045e036c39c87826e. [Katalog sumber](../SOURCES.md#source-ead82c7670344ea3e1b1).

```json
{
  "body": "<p>予定だ describes a scheduled or arranged plan. Put a plain nonpast verb before 予定, or connect a noun with の. A timetable, an appointment, or an agreed itinerary gives useful context for this form. Compare an intention you are considering with a date or activity already placed on a schedule. Use 予定でした when reporting what the plan was in the past; the actual event may have turned out differently.</p>",
  "title": "A plan on a schedule"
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

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber EN, lesson plans-intentions-and-trying; checksum ba8e8a1478a082e6d0e618352e8ef4237c1b1ab1887939b347eff26a1bc17dcc. [Katalog sumber](../SOURCES.md#source-6a84bb2eeae3db75d523).

```json
{
  "body": "<p>Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.</p>",
  "title": "Follow an action from intention to a first step"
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

##### Gain 1: kotobahub:lesson_content_blocks:e29883d8-c12f-54ba-b071-04839a326af8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Check the intended result. Uraian membahas n4_tara_conditional, n4_to_conditional, n4_ba_conditional, n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: For a request after something finishes, use たら: 食べたら、電話してください。 For an automatic result, use と: 押すと、開きます。 For a condition leading to a result, ば can express the link: 安ければ、買います。 For instructions covering a particular case, use 場合は. These are useful starting points, rather than four meanings that never overlap. Also check the word before the connector: nouns and な-adjectives do not attach in the same way as verbs.

Sumber EN, lesson if-when-and-possible-cases; checksum 45dd172d9e647be208d9084b17397ba2eb61061874be3efc54ab3dc15c7ba44d. [Katalog sumber](../SOURCES.md#source-0c55c13c5f24fdd5e338).

```json
{
  "body": "<p>For a request after something finishes, use たら: 食べたら、電話してください。 For an automatic result, use と: 押すと、開きます。 For a condition leading to a result, ば can express the link: 安ければ、買います。 For instructions covering a particular case, use 場合は. These are useful starting points, rather than four meanings that never overlap. Also check the word before the connector: nouns and な-adjectives do not attach in the same way as verbs.</p>",
  "title": "Check the intended result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e29883d8-c12f-54ba-b071-04839a326af8:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membandingkan hubungan syarat-hasil, hasil otomatis, permintaan, dan petunjuk keadaan; juga mengakui tumpang tindih bentuk yang sah. Teks Periksa hasil yang dimaksud: Untuk permintaan setelah sesuatu selesai, gunakan たら: 食べたら、電話してください。 Untuk akibat otomatis, gunakan と: 押すと、開きます。 Untuk syarat yang mengarah pada suatu hasil, ば dapat menyatakan hubungannya: 安ければ、買います。 Untuk petunjuk yang mencakup keadaan tertentu, gunakan 場合は. Ini adalah titik awal yang berguna, bukan empat makna yang tidak pernah tumpang tindih. Periksa juga kata sebelum penghubungnya: nomina dan adjektiva な tidak dihubungkan dengan cara yang sama seperti verba. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson if-when-and-possible-cases; checksum 2a236cfeac76c527eec4ca89adf504fda055d160463895ff40c5ca477a80a6c7. [Katalog sumber](../SOURCES.md#source-8c33b3a881f98c080608).

```json
{
  "body": "<p>Untuk permintaan setelah sesuatu selesai, gunakan たら: 食べたら、電話してください。 Untuk akibat otomatis, gunakan と: 押すと、開きます。 Untuk syarat yang mengarah pada suatu hasil, ば dapat menyatakan hubungannya: 安ければ、買います。 Untuk petunjuk yang mencakup keadaan tertentu, gunakan 場合は. Ini adalah titik awal yang berguna, bukan empat makna yang tidak pernah tumpang tindih. Periksa juga kata sebelum penghubungnya: nomina dan adjektiva な tidak dihubungkan dengan cara yang sama seperti verba.</p>",
  "title": "Periksa hasil yang dimaksud"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ebefb5c3-1e62-5756-9656-5bbb83d60109:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yotei_da: Contoh Jepang memperagakan n4_yotei_da. Isi yang ditinjau: 会議は午後三時に始まる予定です。

Sumber EN, lesson plans-intentions-and-trying; checksum 59ac8025c38c0f8ee08385091453004cbd5d2143f9ebaf178dca44cd8044a1a0. [Katalog sumber](../SOURCES.md#source-2f54c6ec7c750d79782f).

```json
{
  "japaneseSentence": "<p>会議は午後三時に始まる予定です。</p>",
  "translation": "<p>The meeting is scheduled to start at three in the afternoon.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:f7ea02f5-198d-55f8-b595-ae92dc466dda:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_existence_aru. Isi yang ditinjau: 時間があったら、いっしょにお茶を飲みましょう。

Sumber EN, lesson if-when-and-possible-cases; checksum 397ddef4adeb2d7152f79c1ee1e0589646fc47aa825e6f9d24fb12e16f631706. [Katalog sumber](../SOURCES.md#source-9bf116000ddfc4cd2815).

```json
{
  "japaneseSentence": "<p>時間があったら、いっしょにお茶を飲みましょう。</p>",
  "translation": "<p>If you have time, let&#x27;s have tea together.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f7ea02f5-198d-55f8-b595-ae92dc466dda:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_existence_aru. Isi yang ditinjau: 時間があったら、いっしょにお茶を飲みましょう。

Sumber ID, lesson if-when-and-possible-cases; checksum 7d5f157acc8d92589fe339051242ebc58791f7d91388e56ef7d2cebc12f41bc1. [Katalog sumber](../SOURCES.md#source-d6ce2cb1f5372bbf9924).

```json
{
  "japaneseSentence": "<p>時間があったら、いっしょにお茶を飲みましょう。</p>",
  "translation": "<p>Jika ada waktu, mari minum teh bersama.</p>"
}
```

##### Gain 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_tara_conditional: Definisi skill Tara Conditional: If or when a condition is met, using a plain past form followed by ら; the condition need not refer to past time.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson if-when-and-possible-cases; checksum fdcb6a1036b733dadf77314829a4b3a52feb2bb73952173289b029a483257e57. [Katalog sumber](../SOURCES.md#source-9d8b9d6b60f57ce6d708).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tara Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tara Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tara Conditional",
    "description": "Practice the tara conditional pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "If or when a condition is met, using a plain past form followed by ら; the condition need not refer to past time."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson if-when-and-possible-cases; checksum e9668440c5048be508dcf20ea9d49b15b4d8648755383e914e3d9eeffc196584. [Katalog sumber](../SOURCES.md#source-a2b2fecbdb3d17b87f26).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tara Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tara Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Jika atau Ketika dengan たら",
    "description": "Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau.",
    "grammar": {
      "meaning": "Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_yotei_da: Definisi skill Yotei DA: Describe a scheduled plan with a nonpast verb or noun + の followed by 予定だ.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson plans-intentions-and-trying; checksum a2ccf449c098c51e7ed0c76326900a839f813091878f071d94d2993cef6a4f70. [Katalog sumber](../SOURCES.md#source-4ccf23bb98b3a444c125).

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
    "title": "Yotei DA",
    "description": "Practice the yotei da pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a scheduled plan with a nonpast verb or noun + の followed by 予定だ."
    }
  },
  "localized_language": "EN"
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
| [kotobahub:lesson_content_blocks:0137298b-579a-59ed-8ae5-a097083b5287:en](../SOURCES.md#source-5aab0d67b233c1132a67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hajimeru. Isi yang ditinjau: 先生が教室に入りました。学生たちは日本語で話し始めました。 |
| [kotobahub:lesson_content_blocks:0137298b-579a-59ed-8ae5-a097083b5287:id](../SOURCES.md#source-94b3fba52cb5c069cf0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hajimeru. Isi yang ditinjau: 先生が教室に入りました。学生たちは日本語で話し始めました。 |
| [kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:en](../SOURCES.md#source-4a4410d199856333d016) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。 |
| [kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:id](../SOURCES.md#source-b130cd7493f67f3dd8d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。 |
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:en](../SOURCES.md#source-37ce47b1d3e7668a3875) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:id](../SOURCES.md#source-a1878756a62b91027047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:en](../SOURCES.md#source-6ee41a04b840df820ef2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_to_omou: Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）. |
| [kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:id](../SOURCES.md#source-d19252cfc2298b131979) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_to_omou: Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）. |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:en](../SOURCES.md#source-2ff2bbde986178d329cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:id](../SOURCES.md#source-c3314c417da7c6a370ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:en](../SOURCES.md#source-a22d426b4ac5920f626d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:id](../SOURCES.md#source-decca7a480256e087f93) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:en](../SOURCES.md#source-7ba72582259256b3d5f5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:id](../SOURCES.md#source-d2d13dabd1ac0970f8e6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:en](../SOURCES.md#source-5b0b4256f16dd2bf11d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:id](../SOURCES.md#source-52a854753d915d9cd2b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:en](../SOURCES.md#source-b0ce170280c8bf38179e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: An intention you are thinking of carrying out. Uraian membahas n4_you_to_omou. Isi yang ditinjau: Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made. |
| [kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:id](../SOURCES.md#source-f57af951ae7b4ae43ac7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: An intention you are thinking of carrying out. Uraian membahas n4_you_to_omou. Isi yang ditinjau: Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made. |
| [kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:en](../SOURCES.md#source-e12e0d7c8d439964ab5e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ba_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。 |
| [kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:id](../SOURCES.md#source-cb84195609fd2e6d20f2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ba_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。 |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:en](../SOURCES.md#source-7fc08538ef5a330e7d0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:id](../SOURCES.md#source-30c4343af648b3bdcd7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:en](../SOURCES.md#source-c80a4639846f1319aa6d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:id](../SOURCES.md#source-be76e0863d76b641029e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:en](../SOURCES.md#source-d034b5f456cf35a6bfd7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_to_conditional, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。 |
| [kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:id](../SOURCES.md#source-64bbacb9254b1b9f5730) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_to_conditional, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。 |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:en](../SOURCES.md#source-b08c204075bcd742f3b4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:id](../SOURCES.md#source-c1edcb8b966a98a2e21d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:en](../SOURCES.md#source-6c7898e9eebea0ccd98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:id](../SOURCES.md#source-dd29a1a2feb703130c1d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:en](../SOURCES.md#source-7bcd2fe2d596b670a9bc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:id](../SOURCES.md#source-b51e0907adf99a029fcd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:en](../SOURCES.md#source-88433d3f023bd4aa76c4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You TO Omou: Express an intention with a volitional-form verb followed by と思う.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:id](../SOURCES.md#source-b04e1d742b0c16caf0ba) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_to_omou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You TO Omou: Express an intention with a volitional-form verb followed by と思う.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-003/004/005 (v1–v4) juga membandingkan pola atau beberapa skill, tetapi tujuan objek/teman/daftar, kutipan, dan negasi bentuk biasa berbeda dari kebutuhan latihan kasus ini. Family lesson-family:if-when-and-possible-cases+plans-intentions-and-trying tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-019 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
