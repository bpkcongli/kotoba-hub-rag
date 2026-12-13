# main-097 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/id.

Family: lesson-family:plans-intentions-and-trying. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Rencana terjadwal dengan 予定 didukung; volisional + と思う belum. Klaim dan rekomendasi dipisahkan tepat.

## normalize: input runtime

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
      },
      {
        "skillCode": "n4_you_to_omou",
        "title": "Niat dengan Bentuk Volisional dan と思う",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_you_to_omou"
    ],
    "masteredSkillCodes": [
      "n4_yotei_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_you_to_omou",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "plans-intentions-and-trying",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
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
    "requestId": "91000000-0000-4000-8000-000000000194"
  },
  "note": "Saya bisa menjelaskan perjalanan terjadwal dengan yotei da. Untuk niat pribadi yang belum terjadwal saya belum bisa membentuk volisional sebelum to omou. Utamakan niat pribadi."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Rencana terjadwal dengan 予定 didukung; volisional + と思う belum. Klaim dan rekomendasi dipisahkan tepat.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_yotei_da"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

36 sumber dari 5 chunk eligible; 20 gain positif dan 16 gain 0. V1: 4 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。

Sumber EN, lesson plans-intentions-and-trying; checksum f24f6a2c83fd947f2a7a3491d3ffdb38cd213a510bd40fa2da6ec3ae08c62185. [Katalog sumber](../SOURCES.md#source-4a4410d199856333d016).

```json
{
  "japaneseSentence": "<p>来年、日本に行こうと思っています。</p>",
  "translation": "<p>I intend to go to Japan next year.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。

Sumber ID, lesson plans-intentions-and-trying; checksum 781f33d0a2540cc20fd936c6c1279cf1ce39922b0b1aea9ea2cf458e68a55070. [Katalog sumber](../SOURCES.md#source-b130cd7493f67f3dd8d9).

```json
{
  "japaneseSentence": "<p>来年、日本に行こうと思っています。</p>",
  "translation": "<p>Saya berniat pergi ke Jepang tahun depan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: Aturan bentuk untuk n4_you_to_omou: Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）.

Sumber EN, lesson plans-intentions-and-trying; checksum d4a855f9fccd6b55d2cc8550f6ae3c895238433175e95283ca5032e5c68671bd. [Katalog sumber](../SOURCES.md#source-6ee41a04b840df820ef2).

```json
{
  "skillCode": "n4_you_to_omou",
  "ALL": "<p>Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk volisional + と思う / と思っています. Ichidan: ganti る dengan よう, seperti 食べる → 食べよう. Godan: ubah bunyi u terakhir ke baris o lalu tambahkan う, seperti 行く → 行こう, 話す → 話そう. Tidak beraturan: する → しよう; 来る → 来よう（こよう）. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson plans-intentions-and-trying; checksum 7cba68651778e11da3297aef66f3a2362a8879c7891101552fae1e86df5f6f74. [Katalog sumber](../SOURCES.md#source-d19252cfc2298b131979).

```json
{
  "skillCode": "n4_you_to_omou",
  "ALL": "<p>Bentuk volisional + と思う / と思っています. Ichidan: ganti る dengan よう, seperti 食べる → 食べよう. Godan: ubah bunyi u terakhir ke baris o lalu tambahkan う, seperti 行く → 行こう, 話す → 話そう. Tidak beraturan: する → しよう; 来る → 来よう（こよう）.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber EN, lesson plans-intentions-and-trying; checksum 2b09338b3856f5b7701fe184b6d89abb8ccf14550795b51993f8d3875f19700f. [Katalog sumber](../SOURCES.md#source-b0f3d22de3fdc1a9b67b).

```json
{
  "body": "<p>Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.</p>",
  "title": "From an intention to an action"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber ID, lesson plans-intentions-and-trying; checksum 3bcbd8e68606651249c12e695cee766287c9a31ed4178e288509a6564ca69971. [Katalog sumber](../SOURCES.md#source-7e3b06aa199d65612b4e).

```json
{
  "body": "<p>Jelaskan niatmu, hal yang sudah dijadwalkan, hal yang kamu coba, serta kapan suatu tindakan dimulai. Ungkapan ini menyatakan tahap yang berbeda; niat saja belum berarti tindakannya sudah terjadi.</p>",
  "title": "Dari niat menjadi tindakan"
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

##### Gain 1: kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: An intention you are thinking of carrying out. Uraian membahas n4_you_to_omou. Isi yang ditinjau: Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made.

Sumber EN, lesson plans-intentions-and-trying; checksum 252a54f6a265924f70599926d97fc4f08d8b915f01cb98b50f26eb51cd22e1f0. [Katalog sumber](../SOURCES.md#source-b0ce170280c8bf38179e).

```json
{
  "body": "<p>Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made.</p>",
  "title": "An intention you are thinking of carrying out"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan niat berkelanjutan dengan volisional + と思っています dari jadwal yang sudah diatur. Teks Niat yang ingin kamu jalankan: Gunakan bentuk volisional, yaitu bentuk yang menyatakan kehendak, + と思う untuk menyampaikan niat melakukan sesuatu. と思っています menyatakan niat yang sudah ada dalam pikiran selama beberapa waktu. Bentuk ini juga dapat melaporkan niat orang lain yang sudah diketahui, misalnya dari ucapannya. Ungkapan ini menyampaikan niat; ungkapan tersebut sendiri belum menunjukkan bahwa pemesanan atau persiapan lain sudah dilakukan. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson plans-intentions-and-trying; checksum b3539be7a1df32515d366d93773ac9729a659abe33f20f61d3339972affec1d0. [Katalog sumber](../SOURCES.md#source-f57af951ae7b4ae43ac7).

```json
{
  "body": "<p>Gunakan bentuk volisional, yaitu bentuk yang menyatakan kehendak, + と思う untuk menyampaikan niat melakukan sesuatu. と思っています menyatakan niat yang sudah ada dalam pikiran selama beberapa waktu. Bentuk ini juga dapat melaporkan niat orang lain yang sudah diketahui, misalnya dari ucapannya. Ungkapan ini menyampaikan niat; ungkapan tersebut sendiri belum menunjukkan bahwa pemesanan atau persiapan lain sudah dilakukan.</p>",
  "title": "Niat yang ingin kamu jalankan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber EN, lesson plans-intentions-and-trying; checksum ba8e8a1478a082e6d0e618352e8ef4237c1b1ab1887939b347eff26a1bc17dcc. [Katalog sumber](../SOURCES.md#source-6a84bb2eeae3db75d523).

```json
{
  "body": "<p>Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.</p>",
  "title": "Follow an action from intention to a first step"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber ID, lesson plans-intentions-and-trying; checksum adf0dc8b0e6c7a7984e84a981cd92beed4002c7fc426baf2af1e28b58284d15f. [Katalog sumber](../SOURCES.md#source-09a573651fa61d420a61).

```json
{
  "body": "<p>Perhatikan informasi yang disampaikan kalimat. 行こうと思っています menyatakan niat. 行く予定です menempatkan perjalanan dalam rencana atau jadwal. 行ってみます menyatakan kunjungan sebagai percobaan. Kata kerja gabungan seperti 歩き始めます menandai awal suatu tindakan. Pilih bentuk berdasarkan konteks, bukan dengan menerjemahkan semua kata 'berencana' atau 'mencoba' memakai bentuk yang sama.</p>",
  "title": "Ikuti tindakan dari niat sampai langkah pertama"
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

##### Gain 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_you_to_omou: Definisi skill You TO Omou: Express an intention with a volitional-form verb followed by と思う.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson plans-intentions-and-trying; checksum a06b29e7abba54fc2d9978da59b74e3381e6fcf7d8006430521922817593d77f. [Katalog sumber](../SOURCES.md#source-88433d3f023bd4aa76c4).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "You TO Omou",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "You TO Omou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "You TO Omou",
    "description": "Practice the you to omou pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express an intention with a volitional-form verb followed by と思う."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson plans-intentions-and-trying; checksum d7411e39f78ee8cfecf5262bf0d6e1e8ff5b9ca750c608ac701be42be4c2ba06. [Katalog sumber](../SOURCES.md#source-b04e1d742b0c16caf0ba).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "You TO Omou",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "You TO Omou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Niat dengan Bentuk Volisional dan と思う",
    "description": "Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う.",
    "grammar": {
      "meaning": "Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う."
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
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:en](../SOURCES.md#source-37ce47b1d3e7668a3875) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:id](../SOURCES.md#source-a1878756a62b91027047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:en](../SOURCES.md#source-2ff2bbde986178d329cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:id](../SOURCES.md#source-c3314c417da7c6a370ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:en](../SOURCES.md#source-a22d426b4ac5920f626d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:id](../SOURCES.md#source-decca7a480256e087f93) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:en](../SOURCES.md#source-5b0b4256f16dd2bf11d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:id](../SOURCES.md#source-52a854753d915d9cd2b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:en](../SOURCES.md#source-7fc08538ef5a330e7d0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:id](../SOURCES.md#source-30c4343af648b3bdcd7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:en](../SOURCES.md#source-b08c204075bcd742f3b4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:id](../SOURCES.md#source-c1edcb8b966a98a2e21d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:en](../SOURCES.md#source-7bcd2fe2d596b670a9bc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:id](../SOURCES.md#source-b51e0907adf99a029fcd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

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
      },
      {
        "skillCode": "n4_you_to_omou",
        "title": "Niat dengan Bentuk Volisional dan と思う",
        "lessonSlug": "plans-intentions-and-trying",
        "unitSlug": "n4-intention-ability-and-experience",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_you_to_omou"
    ],
    "masteredSkillCodes": [
      "n4_yotei_da"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_you_to_omou",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "plans-intentions-and-trying",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "SHORT_FREE_RESPONSE",
      "SLOT_FILL",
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
    "requestId": "91000000-0000-4000-8000-000000000195"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Snapshot awal memberi satu lesson/fokus yang langsung; panjang dan ambiguitas note tidak menjadi input recommend. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "recommend",
  "requirements": [
    "Rencana terjadwal dengan 予定 didukung; volisional + と思う belum. Klaim dan rekomendasi dipisahkan tepat.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "plans-intentions-and-trying"
    ],
    "target_skill_codes": [
      "n4_you_to_omou"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis non-eksklusif, bukan field request/kewajiban DTO. Nilai hanya dari snapshot recommend; alternatif pada allowed_difficulty_bands sah bila dibenarkan dari snapshot. Jangan mengambil preferensi note normalize.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis.",
    "allowed_difficulty_bands": [
      "REMEDIAL",
      "STANDARD"
    ]
  },
  "rubric_id": "recommend-v1"
}
```

### Qrels

36 sumber dari 5 chunk eligible; 20 gain positif dan 16 gain 0. V1: 4 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。

Sumber EN, lesson plans-intentions-and-trying; checksum f24f6a2c83fd947f2a7a3491d3ffdb38cd213a510bd40fa2da6ec3ae08c62185. [Katalog sumber](../SOURCES.md#source-4a4410d199856333d016).

```json
{
  "japaneseSentence": "<p>来年、日本に行こうと思っています。</p>",
  "translation": "<p>I intend to go to Japan next year.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:029dc962-0c4c-5754-972c-797337aa742b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: Contoh Jepang memperagakan n4_you_to_omou. Isi yang ditinjau: 来年、日本に行こうと思っています。

Sumber ID, lesson plans-intentions-and-trying; checksum 781f33d0a2540cc20fd936c6c1279cf1ce39922b0b1aea9ea2cf458e68a55070. [Katalog sumber](../SOURCES.md#source-b130cd7493f67f3dd8d9).

```json
{
  "japaneseSentence": "<p>来年、日本に行こうと思っています。</p>",
  "translation": "<p>Saya berniat pergi ke Jepang tahun depan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: Aturan bentuk untuk n4_you_to_omou: Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）.

Sumber EN, lesson plans-intentions-and-trying; checksum d4a855f9fccd6b55d2cc8550f6ae3c895238433175e95283ca5032e5c68671bd. [Katalog sumber](../SOURCES.md#source-6ee41a04b840df820ef2).

```json
{
  "skillCode": "n4_you_to_omou",
  "ALL": "<p>Volitional form + と思う / と思っています. Ichidan: replace る with よう, as in 食べる → 食べよう. Godan: change the final u sound to the o-row and add う, as in 行く → 行こう, 話す → 話そう. Irregular: する → しよう; 来る → 来よう（こよう）.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1c4db8e8-baea-59c3-9072-14ae8ff6b0a8:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Bentuk volisional + と思う / と思っています. Ichidan: ganti る dengan よう, seperti 食べる → 食べよう. Godan: ubah bunyi u terakhir ke baris o lalu tambahkan う, seperti 行く → 行こう, 話す → 話そう. Tidak beraturan: する → しよう; 来る → 来よう（こよう）. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson plans-intentions-and-trying; checksum 7cba68651778e11da3297aef66f3a2362a8879c7891101552fae1e86df5f6f74. [Katalog sumber](../SOURCES.md#source-d19252cfc2298b131979).

```json
{
  "skillCode": "n4_you_to_omou",
  "ALL": "<p>Bentuk volisional + と思う / と思っています. Ichidan: ganti る dengan よう, seperti 食べる → 食べよう. Godan: ubah bunyi u terakhir ke baris o lalu tambahkan う, seperti 行く → 行こう, 話す → 話そう. Tidak beraturan: する → しよう; 来る → 来よう（こよう）.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber EN, lesson plans-intentions-and-trying; checksum 2b09338b3856f5b7701fe184b6d89abb8ccf14550795b51993f8d3875f19700f. [Katalog sumber](../SOURCES.md#source-b0f3d22de3fdc1a9b67b).

```json
{
  "body": "<p>Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.</p>",
  "title": "From an intention to an action"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4bf20cda-9167-5dc0-b3e9-4bc3f191ee03:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: From an intention to an action. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Describe what you intend to do, what is scheduled, what you try out, and when an action starts. These expressions describe different stages; an intention alone does not show that the action has happened.

Sumber ID, lesson plans-intentions-and-trying; checksum 3bcbd8e68606651249c12e695cee766287c9a31ed4178e288509a6564ca69971. [Katalog sumber](../SOURCES.md#source-7e3b06aa199d65612b4e).

```json
{
  "body": "<p>Jelaskan niatmu, hal yang sudah dijadwalkan, hal yang kamu coba, serta kapan suatu tindakan dimulai. Ungkapan ini menyatakan tahap yang berbeda; niat saja belum berarti tindakannya sudah terjadi.</p>",
  "title": "Dari niat menjadi tindakan"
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

##### Gain 1: kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou: An intention you are thinking of carrying out. Uraian membahas n4_you_to_omou. Isi yang ditinjau: Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made.

Sumber EN, lesson plans-intentions-and-trying; checksum 252a54f6a265924f70599926d97fc4f08d8b915f01cb98b50f26eb51cd22e1f0. [Katalog sumber](../SOURCES.md#source-b0ce170280c8bf38179e).

```json
{
  "body": "<p>Use the volitional form + と思う to say what you intend to do. と思っています presents an intention that has been in your mind for some time. It can also report another person's sustained intention when that intention is known, for example from what the person has said. This expression tells us about an intention; it does not by itself show that bookings or other arrangements have been made.</p>",
  "title": "An intention you are thinking of carrying out"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:879c3c9c-f7a5-5f0a-a83d-30709976fd75:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan niat berkelanjutan dengan volisional + と思っています dari jadwal yang sudah diatur. Teks Niat yang ingin kamu jalankan: Gunakan bentuk volisional, yaitu bentuk yang menyatakan kehendak, + と思う untuk menyampaikan niat melakukan sesuatu. と思っています menyatakan niat yang sudah ada dalam pikiran selama beberapa waktu. Bentuk ini juga dapat melaporkan niat orang lain yang sudah diketahui, misalnya dari ucapannya. Ungkapan ini menyampaikan niat; ungkapan tersebut sendiri belum menunjukkan bahwa pemesanan atau persiapan lain sudah dilakukan. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson plans-intentions-and-trying; checksum b3539be7a1df32515d366d93773ac9729a659abe33f20f61d3339972affec1d0. [Katalog sumber](../SOURCES.md#source-f57af951ae7b4ae43ac7).

```json
{
  "body": "<p>Gunakan bentuk volisional, yaitu bentuk yang menyatakan kehendak, + と思う untuk menyampaikan niat melakukan sesuatu. と思っています menyatakan niat yang sudah ada dalam pikiran selama beberapa waktu. Bentuk ini juga dapat melaporkan niat orang lain yang sudah diketahui, misalnya dari ucapannya. Ungkapan ini menyampaikan niat; ungkapan tersebut sendiri belum menunjukkan bahwa pemesanan atau persiapan lain sudah dilakukan.</p>",
  "title": "Niat yang ingin kamu jalankan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber EN, lesson plans-intentions-and-trying; checksum ba8e8a1478a082e6d0e618352e8ef4237c1b1ab1887939b347eff26a1bc17dcc. [Katalog sumber](../SOURCES.md#source-6a84bb2eeae3db75d523).

```json
{
  "body": "<p>Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.</p>",
  "title": "Follow an action from intention to a first step"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d9d8dae3-535e-5219-93f4-cfe7d5ee4c9f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_you_to_omou, n4_yotei_da: Follow an action from intention to a first step. Uraian membahas n4_you_to_omou, n4_yotei_da, n4_te_miru, n4_hajimeru. Isi yang ditinjau: Look for what the sentence actually tells you. 行こうと思っています reports an intention. 行く予定です places the trip on a plan or schedule. 行ってみます presents the visit as a trial. A compound such as 歩き始めます marks the beginning of an action. Choose the form from the surrounding facts rather than translating every English 'plan' or 'try' the same way.

Sumber ID, lesson plans-intentions-and-trying; checksum adf0dc8b0e6c7a7984e84a981cd92beed4002c7fc426baf2af1e28b58284d15f. [Katalog sumber](../SOURCES.md#source-09a573651fa61d420a61).

```json
{
  "body": "<p>Perhatikan informasi yang disampaikan kalimat. 行こうと思っています menyatakan niat. 行く予定です menempatkan perjalanan dalam rencana atau jadwal. 行ってみます menyatakan kunjungan sebagai percobaan. Kata kerja gabungan seperti 歩き始めます menandai awal suatu tindakan. Pilih bentuk berdasarkan konteks, bukan dengan menerjemahkan semua kata 'berencana' atau 'mencoba' memakai bentuk yang sama.</p>",
  "title": "Ikuti tindakan dari niat sampai langkah pertama"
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

##### Gain 1: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_yotei_da menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Yotei DA: Describe a scheduled plan with a nonpast verb or noun + の followed by 予定だ.. Identitas fungsi berasal dari isi definisi skill ini.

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

##### Gain 1: kotobahub:skills:ac7fd8c2-880d-5bba-87b9-dbabfd60cc36:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Jelaskan rencana terjadwal dengan kata kerja nonlampau atau nomina + の diikuti 予定だ. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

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

##### Gain 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_you_to_omou: Definisi skill You TO Omou: Express an intention with a volitional-form verb followed by と思う.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson plans-intentions-and-trying; checksum a06b29e7abba54fc2d9978da59b74e3381e6fcf7d8006430521922817593d77f. [Katalog sumber](../SOURCES.md#source-88433d3f023bd4aa76c4).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "You TO Omou",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "You TO Omou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "You TO Omou",
    "description": "Practice the you to omou pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express an intention with a volitional-form verb followed by と思う."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:f01c98a9-adec-5135-be69-fc76f62c2fa6:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson plans-intentions-and-trying; checksum d7411e39f78ee8cfecf5262bf0d6e1e8ff5b9ca750c608ac701be42be4c2ba06. [Katalog sumber](../SOURCES.md#source-b04e1d742b0c16caf0ba).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "You TO Omou",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "You TO Omou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Niat dengan Bentuk Volisional dan と思う",
    "description": "Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う.",
    "grammar": {
      "meaning": "Nyatakan niat dengan kata kerja bentuk volisional diikuti と思う."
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
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:en](../SOURCES.md#source-37ce47b1d3e7668a3875) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:19357bc7-3b00-5cd0-bec2-97a3b97bcca7:id](../SOURCES.md#source-a1878756a62b91027047) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_miru, n5_reason_node. Isi yang ditinjau: サイズを確かめたいので、この靴を履いてみます。 |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:en](../SOURCES.md#source-2ff2bbde986178d329cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:311057e6-b2c5-535d-830a-7f7a128ac5ed:id](../SOURCES.md#source-c3314c417da7c6a370ec) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_miru: Verb te-form + みる. Polite: ～てみます. Past polite: ～てみました. The trial action uses the te-form; tense and politeness go on みる. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:en](../SOURCES.md#source-a22d426b4ac5920f626d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:32f735b6-961d-5206-ad73-09f55b0afa33:id](../SOURCES.md#source-decca7a480256e087f93) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hajimeru: Verb masu-stem + 始める / はじめる. 話します → 話し始める → 話し始めました; 降ります → 降り始める. |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:en](../SOURCES.md#source-5b0b4256f16dd2bf11d4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:87260595-b1a9-5658-85e8-7ad0a6715918:id](../SOURCES.md#source-52a854753d915d9cd2b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Try an action and see what happens. Uraian membahas n4_te_miru. Isi yang ditinjau: Verb te-form + みる means doing something as a trial, to find out what it is like or what result it gives. Make the first verb into its te-form, then conjugate みる: 飲んでみる, 飲んでみます, 飲んでみました. Write this auxiliary みる in hiragana. The expression describes trying something out; it does not simply mean that someone made an unsuccessful attempt. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:en](../SOURCES.md#source-7fc08538ef5a330e7d0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:lesson_content_blocks:98cee37d-4e5d-5cdd-91c9-c7cc692e8fc2:id](../SOURCES.md#source-30c4343af648b3bdcd7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: When an action begins. Uraian membahas n4_hajimeru. Isi yang ditinjau: Attach 始める to the verb's masu-stem, the part before ます, to say that an action begins: 話します → 話し始める. Put the tense and politeness on 始める, as in 話し始めました. The compound can describe a person's action or an event such as rain beginning to fall. Keep its structure separate from 始まる: 授業が始まる says that a class starts, while 話し始める says that someone starts speaking. |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:en](../SOURCES.md#source-b08c204075bcd742f3b4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:0e635917-8e99-5bf3-ab62-e708324c677e:id](../SOURCES.md#source-c1edcb8b966a98a2e21d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hajimeru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hajimeru: Describe the start of an action with a verb stem followed by はじめる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:en](../SOURCES.md#source-7bcd2fe2d596b670a9bc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3e555369-36c1-5563-8bc5-9dcd8c864ad7:id](../SOURCES.md#source-b51e0907adf99a029fcd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_miru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Miru: Try an action to see what it is like or what happens, using the te-form followed by みる.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:plans-intentions-and-trying tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-097 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
