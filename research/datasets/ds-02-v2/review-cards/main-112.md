# main-112 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/en.

Family: lesson-family:before-after-and-status-checks+ongoing-state-and-sequencing. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan bentuk kamus + 前に tetap positif; tidak mampu membentuk てから menjadi weak target. Rekomendasi memakai snapshot yang sudah mencatat keduanya, bukan chaining note.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Before Mae NI",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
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
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
      },
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000224"
  },
  "note": "I need to explain a morning routine to a new colleague. I can use the dictionary form before mae ni. In practice I repeat checking the weather because I cannot say after checking it clearly. I know the intended order but cannot reliably form te kara. Teach that link first and keep the before-after contrast. I do not need a long review of mae ni, permission expressions or vocabulary for shoes and breakfast. My account contains many activities, but it is one problem about sequencing rather than a new ability for every activity."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan bentuk kamus + 前に tetap positif; tidak mampu membentuk てから menjadi weak target. Rekomendasi memakai snapshot yang sudah mencatat keduanya, bukan chaining note.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_before_mae_ni"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

70 sumber dari 9 chunk eligible; 22 gain positif dan 48 gain 0. V1: 4 judgment; v2: 70. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bentuk kamus sebelum 前に dan bahwa kegiatan pada klausa 前に berlangsung belakangan. Teks Do one thing before another: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson before-after-and-status-checks; checksum 27cd0e0172f9ac810dd096a2b5fb943a84e3e8a4c57a102c02743e45f92ad09d. [Katalog sumber](../SOURCES.md#source-d90afa872ffac9a75f1f).

```json
{
  "body": "<p>Use <strong>verb in dictionary form + まえに</strong> to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: <strong>noun + のまえに</strong>.</p><p>The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.</p>",
  "title": "Do one thing before another"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.

Sumber ID, lesson before-after-and-status-checks; checksum 325dbba7c8b013007b22861cc02c5b78109a8bf53777f64db7671ae7ff93bedf. [Katalog sumber](../SOURCES.md#source-0c80e2b96eb12286e35c).

```json
{
  "body": "<p>Gunakan <strong>kata kerja bentuk kamus + まえに</strong> untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: <strong>kata benda + のまえに</strong>.</p><p>Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに.</p>",
  "title": "Melakukan sesuatu sebelum kegiatan lain"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 03c2b559eabb00caeffaffda5cd804ebedfacc59355d58adeced9d449f7e369d. [Katalog sumber](../SOURCES.md#source-4943ca315cc95bf73269).

```json
{
  "japaneseSentence": "<p>宿題をしてから、友だちと遊びました。</p>",
  "translation": "<p>I played with a friend after doing my homework.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 8403852564bdf9aca7fe5baf49a75c22dc71c6ae8b574be65ea6b82dac217ad4. [Katalog sumber](../SOURCES.md#source-b8a5203ce23a1db0a276).

```json
{
  "japaneseSentence": "<p>宿題をしてから、友だちと遊びました。</p>",
  "translation": "<p>Saya bermain dengan teman setelah mengerjakan PR.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson before-after-and-status-checks; checksum 35deb51d1909503d7bc16548a0f83bde6d3169798ddf39a8dd21bd7320d2d1e2. [Katalog sumber](../SOURCES.md#source-cbc581c2bee0b161e1db).

```json
{
  "skillCode": "n5_before_mae_ni",
  "ALL": "<p>Dictionary-form verb + <strong>まえに</strong> + earlier action</p><p>Noun + <strong>のまえに</strong> + earlier action</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action

Sumber ID, lesson before-after-and-status-checks; checksum 6b6253a2df1530fcac18ac2d3e2bf667a569c5e83e81f71aeaba74cc906657f3. [Katalog sumber](../SOURCES.md#source-c2f4a085d8cd5f538237).

```json
{
  "skillCode": "n5_before_mae_ni",
  "ALL": "<p>Kata kerja bentuk kamus + <strong>まえに</strong> + kegiatan yang lebih dulu</p><p>Kata benda + <strong>のまえに</strong> + kegiatan yang lebih dulu</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。

Sumber EN, lesson before-after-and-status-checks; checksum 610a42756ad17e8fc6ad59a1763a795b25d0df559b4d3f73edd5f23f7bdc5ef3. [Katalog sumber](../SOURCES.md#source-7c57ce86fdd9e6d5d130).

```json
{
  "japaneseSentence": "<p>きのう、学校へ行くまえに、あさごはんを食べました。</p>",
  "translation": "<p>Yesterday, I ate breakfast before going to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。

Sumber ID, lesson before-after-and-status-checks; checksum 63950b8433decada39496fabeef95cc3edf4289088bc4b7612fe92e43d3dd274. [Katalog sumber](../SOURCES.md#source-ff43e813e02fc70d7103).

```json
{
  "japaneseSentence": "<p>きのう、学校へ行くまえに、あさごはんを食べました。</p>",
  "translation": "<p>Kemarin saya sarapan sebelum pergi ke sekolah.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから.

Sumber ID, lesson ongoing-state-and-sequencing; checksum dfffb22214dc038c80abd919c809a201a36f6637ec19cff29499bc6c81e9d948. [Katalog sumber](../SOURCES.md#source-ab7ebbf761f40c3acd09).

```json
{
  "skillCode": "n5_te_kara_sequence",
  "ALL": null,
  "POLITE": "<p>Pertahankan bentuk te + から; buat kata kerja terakhir sopan: 読んでから返します.</p>",
  "STANDARD": "<p>Tindakan pertama dalam bentuk te + <strong>から</strong> + tindakan kedua. 読む → 読んでから.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.”

Sumber ID, lesson ongoing-state-and-sequencing; checksum 92c7f4b3a293f4502c3efdfb3ec4b8468f8811d35eaf4d4d9296ecc085206931. [Katalog sumber](../SOURCES.md#source-53d3ae09e7d7f7d9ca37).

```json
{
  "body": "<p>Gunakan <strong>bentuk te + から</strong> untuk menyatakan tindakan kedua terjadi setelah tindakan pertama: 手を洗ってから食べます. Dibandingkan rangkaian dengan て saja, bentuk ini memperjelas urutannya. Kata kerja terakhir menentukan waktu dan kesopanan kalimat. Letakkan から setelah bentuk te: 食べてから berarti “setelah makan”, sedangkan 食べたから menyatakan alasan, “karena sudah makan”.</p>",
  "title": "Selesaikan tindakan pertama, lalu lakukan yang berikutnya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber EN, lesson before-after-and-status-checks; checksum 50af94a52cb6f87b951b381b27e86291149b5f80f4ef6cd1014dcdc3b0a68383. [Katalog sumber](../SOURCES.md#source-4f4791f6c27abdf87986).

```json
{
  "body": "<p>Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.</p>",
  "title": "Put events in order and check progress"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber ID, lesson before-after-and-status-checks; checksum bc37db93af5603172bafb62db6c803ab9bdcace47c3df098f26996d2de7a9f5d. [Katalog sumber](../SOURCES.md#source-5373b02e796cc5927236).

```json
{
  "body": "<p>Katakan apa yang kamu lakukan sebelum kegiatan lain, apa yang masih berlangsung, serta apa yang sudah atau belum kamu lakukan. Bandingkan status tugas yang sama pada waktu yang berbeda dalam jadwal sederhana.</p>",
  "title": "Mengurutkan kegiatan dan memeriksa status"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。

Sumber EN, lesson before-after-and-status-checks; checksum b38aaae9c1ebe93de102ce38aa13b1b367cd7b853a8b4f88b0151f23a66a5d39. [Katalog sumber](../SOURCES.md#source-f7757a6b1e1da08f0799).

```json
{
  "japaneseSentence": "<p>じゅぎょうのまえに、水を飲みます。</p>",
  "translation": "<p>I drink water before class.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。

Sumber ID, lesson before-after-and-status-checks; checksum 5760f574e5c0ed7831a627df34c5abe7b03aefec450d0d8723ae7bace5a8ffd0. [Katalog sumber](../SOURCES.md#source-b24da923e8b1c43d5b9f).

```json
{
  "japaneseSentence": "<p>じゅぎょうのまえに、水を飲みます。</p>",
  "translation": "<p>Saya minum air sebelum pelajaran dimulai.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7d0501f84126fc0e5e99fcf643b7d50953a4da90b008ee8d52b062ecceafc7c4. [Katalog sumber](../SOURCES.md#source-f58fbc6b48dded67fcda).

```json
{
  "body": "<p><strong>Bentuk te kata kerja + いる</strong> dapat menggambarkan tindakan yang sedang terjadi, kegiatan berulang, atau keadaan yang bertahan setelah suatu perubahan. Perhatikan kata kerja dan situasinya. Bentuk ini saja tidak berarti “saat ini”. Gunakan <strong>てから</strong> untuk memperjelas urutan dua tindakan: lakukan tindakan pertama, lalu tindakan berikutnya.</p>",
  "title": "Apa yang sedang terjadi, apa yang tetap berlangsung, dan apa yang terjadi berikutnya"
}
```

##### Gain 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson before-after-and-status-checks; checksum 8f0fcb361bffae481fac03e423d5e30adfffc79325300614ed42de0714459b62. [Katalog sumber](../SOURCES.md#source-c8f0735b86036e87593f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Before Mae NI",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Before Mae NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Before Mae NI",
    "description": "Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.",
    "grammar": {
      "meaning": "Use a dictionary-form verb or a noun followed by の before 前に to say before an activity."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_before_mae_ni: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson before-after-and-status-checks; checksum 92a883b6cc9551ba063b30cc725287f281461a4f0f66e4d749b6e9a64ce1af9c. [Katalog sumber](../SOURCES.md#source-9c24192fa7b42359d44b).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Before Mae NI",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Before Mae NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sebelum dengan 前に",
    "description": "Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.",
    "grammar": {
      "meaning": "Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."
    }
  },
  "localized_language": "ID"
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

##### Gain 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_te_kara_sequence: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 8a54627a7dd3348b08aa3ba6338bc45685854aaed07c23c23f8aaec7a41925d3. [Katalog sumber](../SOURCES.md#source-c14072988cd986d7b3f4).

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
    "title": "Urutan kegiatan dengan てから",
    "description": "Gunakan bentuk te verba + から untuk memperjelas bahwa kegiatan kedua dilakukan setelah kegiatan pertama.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + から untuk memperjelas bahwa kegiatan kedua dilakukan setelah kegiatan pertama."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en](../SOURCES.md#source-fb82dd991b4937e5be9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id](../SOURCES.md#source-10e50752fed9291bce20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:en](../SOURCES.md#source-f32a054727484668af0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id](../SOURCES.md#source-08bc7aabe71068042fe8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:en](../SOURCES.md#source-fe9e7a7ac5ba76fb9a12) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。 |
| [kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:id](../SOURCES.md#source-048489bcc70f8cb169c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:en](../SOURCES.md#source-cd6814f3fd7ea5025a7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:en](../SOURCES.md#source-869a8f9cbf04a4a15542) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:id](../SOURCES.md#source-1b8123f37ba6600c8947) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:en](../SOURCES.md#source-c5cd563569963e287b7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id](../SOURCES.md#source-e54125106ae00acf0ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:en](../SOURCES.md#source-eca41f616d001107a0e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. |
| [kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:id](../SOURCES.md#source-f6777b26f794468f1cb8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:en](../SOURCES.md#source-82f8e28276b59963d13b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id](../SOURCES.md#source-74db7714bfbba6a67e20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:en](../SOURCES.md#source-c1dbe6a65d38274adf78) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:id](../SOURCES.md#source-6a643f99f4f378c56ad9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:en](../SOURCES.md#source-8b8fc13b98fc3e48e717) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id](../SOURCES.md#source-51747553fd4beab4e198) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en](../SOURCES.md#source-32c8377962cb1aabafc5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. |
| [kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:id](../SOURCES.md#source-b85ec386417480d6d76a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:en](../SOURCES.md#source-6b7f22098351e6599bf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id](../SOURCES.md#source-ea181b07e2f30e877032) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en](../SOURCES.md#source-209b0a762567b29ce5b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id](../SOURCES.md#source-9f171371f7ed018d24af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:en](../SOURCES.md#source-31022109ed30aded4a5b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. |
| [kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:id](../SOURCES.md#source-43568909fd28e4ffe856) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:en](../SOURCES.md#source-1f0687955b2d5f6286e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:id](../SOURCES.md#source-06df61272361c753b4f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en](../SOURCES.md#source-3b18ffb609d0ff6d100d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. |
| [kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:id](../SOURCES.md#source-f0e582bf24998e0c5225) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:en](../SOURCES.md#source-cc2dbaf6f32d6ad3906a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:id](../SOURCES.md#source-b1c6efa849ddbfab527e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:en](../SOURCES.md#source-c32d8747a5eda073a770) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en](../SOURCES.md#source-25dd0c0d8e13e242ec09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id](../SOURCES.md#source-41eeeadf30412c4a7a3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en](../SOURCES.md#source-12cbd6fa4c23d58fd65f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id](../SOURCES.md#source-9fd2c9fc35a3bda25da3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en](../SOURCES.md#source-bac4b0f8eb80796ffd43) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:id](../SOURCES.md#source-7d2b824da9a82ed85331) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:en](../SOURCES.md#source-aaae676394026cca75ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:id](../SOURCES.md#source-450990363ab6b0f4c9e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en](../SOURCES.md#source-153dd785e0d7cdd9d8e3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:id](../SOURCES.md#source-3c7133c4d51aaf27cf3e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en](../SOURCES.md#source-31de373b5a1e290d2314) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id](../SOURCES.md#source-6e7a03ef37de40a4c004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_before_mae_ni",
        "title": "Before Mae NI",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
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
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_te_kara_sequence",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
      },
      {
        "lessonSlug": "ongoing-state-and-sequencing",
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000225"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Snapshot awal membutuhkan pemilihan prioritas lintas lesson berdasarkan weak/mastered skills; note tidak menjadi input recommend. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "recommend",
  "requirements": [
    "Kemampuan bentuk kamus + 前に tetap positif; tidak mampu membentuk てから menjadi weak target. Rekomendasi memakai snapshot yang sudah mencatat keduanya, bukan chaining note.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "ongoing-state-and-sequencing"
    ],
    "target_skill_codes": [
      "n5_te_kara_sequence"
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

70 sumber dari 9 chunk eligible; 22 gain positif dan 48 gain 0. V1: 4 judgment; v2: 70. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bentuk kamus sebelum 前に dan bahwa kegiatan pada klausa 前に berlangsung belakangan. Teks Do one thing before another: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson before-after-and-status-checks; checksum 27cd0e0172f9ac810dd096a2b5fb943a84e3e8a4c57a102c02743e45f92ad09d. [Katalog sumber](../SOURCES.md#source-d90afa872ffac9a75f1f).

```json
{
  "body": "<p>Use <strong>verb in dictionary form + まえに</strong> to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: <strong>noun + のまえに</strong>.</p><p>The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.</p>",
  "title": "Do one thing before another"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.

Sumber ID, lesson before-after-and-status-checks; checksum 325dbba7c8b013007b22861cc02c5b78109a8bf53777f64db7671ae7ff93bedf. [Katalog sumber](../SOURCES.md#source-0c80e2b96eb12286e35c).

```json
{
  "body": "<p>Gunakan <strong>kata kerja bentuk kamus + まえに</strong> untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: <strong>kata benda + のまえに</strong>.</p><p>Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに.</p>",
  "title": "Melakukan sesuatu sebelum kegiatan lain"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 03c2b559eabb00caeffaffda5cd804ebedfacc59355d58adeced9d449f7e369d. [Katalog sumber](../SOURCES.md#source-4943ca315cc95bf73269).

```json
{
  "japaneseSentence": "<p>宿題をしてから、友だちと遊びました。</p>",
  "translation": "<p>I played with a friend after doing my homework.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 8403852564bdf9aca7fe5baf49a75c22dc71c6ae8b574be65ea6b82dac217ad4. [Katalog sumber](../SOURCES.md#source-b8a5203ce23a1db0a276).

```json
{
  "japaneseSentence": "<p>宿題をしてから、友だちと遊びました。</p>",
  "translation": "<p>Saya bermain dengan teman setelah mengerjakan PR.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson before-after-and-status-checks; checksum 35deb51d1909503d7bc16548a0f83bde6d3169798ddf39a8dd21bd7320d2d1e2. [Katalog sumber](../SOURCES.md#source-cbc581c2bee0b161e1db).

```json
{
  "skillCode": "n5_before_mae_ni",
  "ALL": "<p>Dictionary-form verb + <strong>まえに</strong> + earlier action</p><p>Noun + <strong>のまえに</strong> + earlier action</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action

Sumber ID, lesson before-after-and-status-checks; checksum 6b6253a2df1530fcac18ac2d3e2bf667a569c5e83e81f71aeaba74cc906657f3. [Katalog sumber](../SOURCES.md#source-c2f4a085d8cd5f538237).

```json
{
  "skillCode": "n5_before_mae_ni",
  "ALL": "<p>Kata kerja bentuk kamus + <strong>まえに</strong> + kegiatan yang lebih dulu</p><p>Kata benda + <strong>のまえに</strong> + kegiatan yang lebih dulu</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。

Sumber EN, lesson before-after-and-status-checks; checksum 610a42756ad17e8fc6ad59a1763a795b25d0df559b4d3f73edd5f23f7bdc5ef3. [Katalog sumber](../SOURCES.md#source-7c57ce86fdd9e6d5d130).

```json
{
  "japaneseSentence": "<p>きのう、学校へ行くまえに、あさごはんを食べました。</p>",
  "translation": "<p>Yesterday, I ate breakfast before going to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。

Sumber ID, lesson before-after-and-status-checks; checksum 63950b8433decada39496fabeef95cc3edf4289088bc4b7612fe92e43d3dd274. [Katalog sumber](../SOURCES.md#source-ff43e813e02fc70d7103).

```json
{
  "japaneseSentence": "<p>きのう、学校へ行くまえに、あさごはんを食べました。</p>",
  "translation": "<p>Kemarin saya sarapan sebelum pergi ke sekolah.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから.

Sumber ID, lesson ongoing-state-and-sequencing; checksum dfffb22214dc038c80abd919c809a201a36f6637ec19cff29499bc6c81e9d948. [Katalog sumber](../SOURCES.md#source-ab7ebbf761f40c3acd09).

```json
{
  "skillCode": "n5_te_kara_sequence",
  "ALL": null,
  "POLITE": "<p>Pertahankan bentuk te + から; buat kata kerja terakhir sopan: 読んでから返します.</p>",
  "STANDARD": "<p>Tindakan pertama dalam bentuk te + <strong>から</strong> + tindakan kedua. 読む → 読んでから.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.”

Sumber ID, lesson ongoing-state-and-sequencing; checksum 92c7f4b3a293f4502c3efdfb3ec4b8468f8811d35eaf4d4d9296ecc085206931. [Katalog sumber](../SOURCES.md#source-53d3ae09e7d7f7d9ca37).

```json
{
  "body": "<p>Gunakan <strong>bentuk te + から</strong> untuk menyatakan tindakan kedua terjadi setelah tindakan pertama: 手を洗ってから食べます. Dibandingkan rangkaian dengan て saja, bentuk ini memperjelas urutannya. Kata kerja terakhir menentukan waktu dan kesopanan kalimat. Letakkan から setelah bentuk te: 食べてから berarti “setelah makan”, sedangkan 食べたから menyatakan alasan, “karena sudah makan”.</p>",
  "title": "Selesaikan tindakan pertama, lalu lakukan yang berikutnya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber EN, lesson before-after-and-status-checks; checksum 50af94a52cb6f87b951b381b27e86291149b5f80f4ef6cd1014dcdc3b0a68383. [Katalog sumber](../SOURCES.md#source-4f4791f6c27abdf87986).

```json
{
  "body": "<p>Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.</p>",
  "title": "Put events in order and check progress"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber ID, lesson before-after-and-status-checks; checksum bc37db93af5603172bafb62db6c803ab9bdcace47c3df098f26996d2de7a9f5d. [Katalog sumber](../SOURCES.md#source-5373b02e796cc5927236).

```json
{
  "body": "<p>Katakan apa yang kamu lakukan sebelum kegiatan lain, apa yang masih berlangsung, serta apa yang sudah atau belum kamu lakukan. Bandingkan status tugas yang sama pada waktu yang berbeda dalam jadwal sederhana.</p>",
  "title": "Mengurutkan kegiatan dan memeriksa status"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。

Sumber EN, lesson before-after-and-status-checks; checksum b38aaae9c1ebe93de102ce38aa13b1b367cd7b853a8b4f88b0151f23a66a5d39. [Katalog sumber](../SOURCES.md#source-f7757a6b1e1da08f0799).

```json
{
  "japaneseSentence": "<p>じゅぎょうのまえに、水を飲みます。</p>",
  "translation": "<p>I drink water before class.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。

Sumber ID, lesson before-after-and-status-checks; checksum 5760f574e5c0ed7831a627df34c5abe7b03aefec450d0d8723ae7bace5a8ffd0. [Katalog sumber](../SOURCES.md#source-b24da923e8b1c43d5b9f).

```json
{
  "japaneseSentence": "<p>じゅぎょうのまえに、水を飲みます。</p>",
  "translation": "<p>Saya minum air sebelum pelajaran dimulai.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_kara_sequence: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7d0501f84126fc0e5e99fcf643b7d50953a4da90b008ee8d52b062ecceafc7c4. [Katalog sumber](../SOURCES.md#source-f58fbc6b48dded67fcda).

```json
{
  "body": "<p><strong>Bentuk te kata kerja + いる</strong> dapat menggambarkan tindakan yang sedang terjadi, kegiatan berulang, atau keadaan yang bertahan setelah suatu perubahan. Perhatikan kata kerja dan situasinya. Bentuk ini saja tidak berarti “saat ini”. Gunakan <strong>てから</strong> untuk memperjelas urutan dua tindakan: lakukan tindakan pertama, lalu tindakan berikutnya.</p>",
  "title": "Apa yang sedang terjadi, apa yang tetap berlangsung, dan apa yang terjadi berikutnya"
}
```

##### Gain 1: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson before-after-and-status-checks; checksum 8f0fcb361bffae481fac03e423d5e30adfffc79325300614ed42de0714459b62. [Katalog sumber](../SOURCES.md#source-c8f0735b86036e87593f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Before Mae NI",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Before Mae NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Before Mae NI",
    "description": "Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.",
    "grammar": {
      "meaning": "Use a dictionary-form verb or a noun followed by の before 前に to say before an activity."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_before_mae_ni menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson before-after-and-status-checks; checksum 92a883b6cc9551ba063b30cc725287f281461a4f0f66e4d749b6e9a64ce1af9c. [Katalog sumber](../SOURCES.md#source-9c24192fa7b42359d44b).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Before Mae NI",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Before Mae NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sebelum dengan 前に",
    "description": "Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan.",
    "grammar": {
      "meaning": "Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan."
    }
  },
  "localized_language": "ID"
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

##### Gain 2: kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_te_kara_sequence: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 8a54627a7dd3348b08aa3ba6338bc45685854aaed07c23c23f8aaec7a41925d3. [Katalog sumber](../SOURCES.md#source-c14072988cd986d7b3f4).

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
    "title": "Urutan kegiatan dengan てから",
    "description": "Gunakan bentuk te verba + から untuk memperjelas bahwa kegiatan kedua dilakukan setelah kegiatan pertama.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + から untuk memperjelas bahwa kegiatan kedua dilakukan setelah kegiatan pertama."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en](../SOURCES.md#source-fb82dd991b4937e5be9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id](../SOURCES.md#source-10e50752fed9291bce20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:en](../SOURCES.md#source-f32a054727484668af0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id](../SOURCES.md#source-08bc7aabe71068042fe8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:en](../SOURCES.md#source-fe9e7a7ac5ba76fb9a12) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。 |
| [kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:id](../SOURCES.md#source-048489bcc70f8cb169c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:en](../SOURCES.md#source-cd6814f3fd7ea5025a7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:en](../SOURCES.md#source-869a8f9cbf04a4a15542) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:id](../SOURCES.md#source-1b8123f37ba6600c8947) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:en](../SOURCES.md#source-c5cd563569963e287b7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id](../SOURCES.md#source-e54125106ae00acf0ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:en](../SOURCES.md#source-eca41f616d001107a0e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. |
| [kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:id](../SOURCES.md#source-f6777b26f794468f1cb8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:en](../SOURCES.md#source-82f8e28276b59963d13b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id](../SOURCES.md#source-74db7714bfbba6a67e20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:en](../SOURCES.md#source-c1dbe6a65d38274adf78) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:id](../SOURCES.md#source-6a643f99f4f378c56ad9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:en](../SOURCES.md#source-8b8fc13b98fc3e48e717) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id](../SOURCES.md#source-51747553fd4beab4e198) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en](../SOURCES.md#source-32c8377962cb1aabafc5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. |
| [kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:id](../SOURCES.md#source-b85ec386417480d6d76a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:en](../SOURCES.md#source-6b7f22098351e6599bf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id](../SOURCES.md#source-ea181b07e2f30e877032) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en](../SOURCES.md#source-209b0a762567b29ce5b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id](../SOURCES.md#source-9f171371f7ed018d24af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:en](../SOURCES.md#source-31022109ed30aded4a5b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. |
| [kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:id](../SOURCES.md#source-43568909fd28e4ffe856) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:en](../SOURCES.md#source-1f0687955b2d5f6286e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:id](../SOURCES.md#source-06df61272361c753b4f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en](../SOURCES.md#source-3b18ffb609d0ff6d100d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. |
| [kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:id](../SOURCES.md#source-f0e582bf24998e0c5225) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:en](../SOURCES.md#source-cc2dbaf6f32d6ad3906a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:id](../SOURCES.md#source-b1c6efa849ddbfab527e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:en](../SOURCES.md#source-c32d8747a5eda073a770) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en](../SOURCES.md#source-25dd0c0d8e13e242ec09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id](../SOURCES.md#source-41eeeadf30412c4a7a3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en](../SOURCES.md#source-12cbd6fa4c23d58fd65f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id](../SOURCES.md#source-9fd2c9fc35a3bda25da3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en](../SOURCES.md#source-bac4b0f8eb80796ffd43) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:id](../SOURCES.md#source-7d2b824da9a82ed85331) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:en](../SOURCES.md#source-aaae676394026cca75ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:id](../SOURCES.md#source-450990363ab6b0f4c9e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en](../SOURCES.md#source-153dd785e0d7cdd9d8e3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:id](../SOURCES.md#source-3c7133c4d51aaf27cf3e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en](../SOURCES.md#source-31de373b5a1e290d2314) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id](../SOURCES.md#source-6e7a03ef37de40a4c004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:before-after-and-status-checks+ongoing-state-and-sequencing tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-112 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
