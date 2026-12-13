# main-084 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N5/id.

Family: lesson-family:before-after-and-status-checks. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Preferensi harder hanya pada note normalize, bukan input recommend. Snapshot mastered tanpa weak mendukung reinforcement; STANDARD dan STRETCH adalah alternatif pedagogis yang sah, tidak memaksa STRETCH dari preferensi tersembunyi dan tidak menambah chaining.

Catatan ground truth ADR v1:

PERLU PERBAIKAN RATIONALE: klaim 前に didukung, tetapi permintaan latihan lebih sulit hanya ada pada note normalize. Recommend hanya menerima mastered skill, understanding3, tanpa weak/mistakes, serupa main-081/086/090 yang beracuan STANDARD. STRETCH boleh menjadi opsi pedagogis, tetapi tidak boleh menjadi satu-satunya jawaban benar karena preferensi tersembunyi. Nyatakan alternatif difficulty yang sah atau dasar policy dari snapshot; jangan menambah chaining.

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
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000168"
  },
  "note": "Saya bisa menjelaskan kegiatan sebelum tidur dengan neru mae ni. Saya ingin latihan lebih sulit untuk pola yang sama."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Preferensi harder hanya pada note normalize, bukan input recommend. Snapshot mastered tanpa weak mendukung reinforcement; STANDARD dan STRETCH adalah alternatif pedagogis yang sah, tidak memaksa STRETCH dari preferensi tersembunyi dan tidak menambah chaining. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "PERLU PERBAIKAN RATIONALE: klaim 前に didukung, tetapi permintaan latihan lebih sulit hanya ada pada note normalize. Recommend hanya menerima mastered skill, understanding3, tanpa weak/mistakes, serupa main-081/086/090 yang beracuan STANDARD. STRETCH boleh menjadi opsi pedagogis, tetapi tidak boleh menjadi satu-satunya jawaban benar karena preferensi tersembunyi. Nyatakan alternatif difficulty yang sah atau dasar policy dari snapshot; jangan menambah chaining.",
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

36 sumber dari 4 chunk eligible; 12 gain positif dan 24 gain 0. V1: 2 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.

Sumber EN, lesson before-after-and-status-checks; checksum 27cd0e0172f9ac810dd096a2b5fb943a84e3e8a4c57a102c02743e45f92ad09d. [Katalog sumber](../SOURCES.md#source-d90afa872ffac9a75f1f).

```json
{
  "body": "<p>Use <strong>verb in dictionary form + まえに</strong> to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: <strong>noun + のまえに</strong>.</p><p>The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.</p>",
  "title": "Do one thing before another"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bentuk kamus sebelum 前に dan bahwa kegiatan pada klausa 前に berlangsung belakangan. Teks Melakukan sesuatu sebelum kegiatan lain: Gunakan kata kerja bentuk kamus + まえに untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: kata benda + のまえに . Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum 325dbba7c8b013007b22861cc02c5b78109a8bf53777f64db7671ae7ff93bedf. [Katalog sumber](../SOURCES.md#source-0c80e2b96eb12286e35c).

```json
{
  "body": "<p>Gunakan <strong>kata kerja bentuk kamus + まえに</strong> untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: <strong>kata benda + のまえに</strong>.</p><p>Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに.</p>",
  "title": "Melakukan sesuatu sebelum kegiatan lain"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk kamus + まえに + kegiatan yang lebih dulu Kata benda + のまえに + kegiatan yang lebih dulu Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

##### Gain 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_before_mae_ni: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini.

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en](../SOURCES.md#source-fb82dd991b4937e5be9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id](../SOURCES.md#source-10e50752fed9291bce20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:en](../SOURCES.md#source-f32a054727484668af0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id](../SOURCES.md#source-08bc7aabe71068042fe8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:en](../SOURCES.md#source-cd6814f3fd7ea5025a7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:en](../SOURCES.md#source-c5cd563569963e287b7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id](../SOURCES.md#source-e54125106ae00acf0ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:en](../SOURCES.md#source-82f8e28276b59963d13b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id](../SOURCES.md#source-74db7714bfbba6a67e20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:en](../SOURCES.md#source-8b8fc13b98fc3e48e717) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id](../SOURCES.md#source-51747553fd4beab4e198) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:en](../SOURCES.md#source-6b7f22098351e6599bf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id](../SOURCES.md#source-ea181b07e2f30e877032) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en](../SOURCES.md#source-209b0a762567b29ce5b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id](../SOURCES.md#source-9f171371f7ed018d24af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:en](../SOURCES.md#source-c32d8747a5eda073a770) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en](../SOURCES.md#source-25dd0c0d8e13e242ec09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id](../SOURCES.md#source-41eeeadf30412c4a7a3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en](../SOURCES.md#source-12cbd6fa4c23d58fd65f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id](../SOURCES.md#source-9fd2c9fc35a3bda25da3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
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
        "title": "Sebelum dengan 前に",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [],
    "masteredSkillCodes": [
      "n5_before_mae_ni"
    ],
    "recentMistakes": [],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
        "level": 3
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
    "requestId": "91000000-0000-4000-8000-000000000169"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Preferensi harder hanya pada note normalize, bukan input recommend. Snapshot mastered tanpa weak mendukung reinforcement; STANDARD dan STRETCH adalah alternatif pedagogis yang sah, tidak memaksa STRETCH dari preferensi tersembunyi dan tidak menambah chaining. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "recommend",
  "requirements": [
    "Preferensi harder hanya pada note normalize, bukan input recommend. Snapshot mastered tanpa weak mendukung reinforcement; STANDARD dan STRETCH adalah alternatif pedagogis yang sah, tidak memaksa STRETCH dari preferensi tersembunyi dan tidak menambah chaining.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "before-after-and-status-checks"
    ],
    "target_skill_codes": [
      "n5_before_mae_ni"
    ],
    "difficulty_band": "STANDARD",
    "difficulty_role": "Acuan pedagogis non-eksklusif, bukan field request/kewajiban DTO. Nilai hanya dari snapshot recommend; alternatif pada allowed_difficulty_bands sah bila dibenarkan dari snapshot. Jangan mengambil preferensi note normalize.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis.",
    "allowed_difficulty_bands": [
      "STANDARD",
      "STRETCH"
    ]
  },
  "rubric_id": "recommend-v1"
}
```

### Qrels

36 sumber dari 4 chunk eligible; 12 gain positif dan 24 gain 0. V1: 2 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.

Sumber EN, lesson before-after-and-status-checks; checksum 27cd0e0172f9ac810dd096a2b5fb943a84e3e8a4c57a102c02743e45f92ad09d. [Katalog sumber](../SOURCES.md#source-d90afa872ffac9a75f1f).

```json
{
  "body": "<p>Use <strong>verb in dictionary form + まえに</strong> to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: <strong>noun + のまえに</strong>.</p><p>The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに.</p>",
  "title": "Do one thing before another"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bentuk kamus sebelum 前に dan bahwa kegiatan pada klausa 前に berlangsung belakangan. Teks Melakukan sesuatu sebelum kegiatan lain: Gunakan kata kerja bentuk kamus + まえに untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: kata benda + のまえに . Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum 325dbba7c8b013007b22861cc02c5b78109a8bf53777f64db7671ae7ff93bedf. [Katalog sumber](../SOURCES.md#source-0c80e2b96eb12286e35c).

```json
{
  "body": "<p>Gunakan <strong>kata kerja bentuk kamus + まえに</strong> untuk mengatakan “sebelum melakukan …”. Bentuk kamus adalah bentuk biasa yang tercantum dalam kamus, seperti 食べる atau 行く. Setelah kata benda, tambahkan の: <strong>kata benda + のまえに</strong>.</p><p>Kegiatan sebelum まえに adalah kegiatan yang dilakukan belakangan. Dalam 学校へ行くまえに、食べます, makan dilakukan lebih dulu. Kata kerja sebelum まえに tetap memakai bentuk kamus meskipun akhir kalimat berbentuk lampau. 前に adalah penulisan kanji untuk まえに.</p>",
  "title": "Melakukan sesuatu sebelum kegiatan lain"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_before_mae_ni: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk kamus + まえに + kegiatan yang lebih dulu Kata benda + のまえに + kegiatan yang lebih dulu Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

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

##### Gain 2: kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_before_mae_ni: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini.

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

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan kata kerja bentuk kamus atau kata benda diikuti の sebelum 前に untuk menyatakan sebelum suatu kegiatan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en](../SOURCES.md#source-fb82dd991b4937e5be9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id](../SOURCES.md#source-10e50752fed9291bce20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:en](../SOURCES.md#source-f32a054727484668af0a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id](../SOURCES.md#source-08bc7aabe71068042fe8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative. |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:en](../SOURCES.md#source-cd6814f3fd7ea5025a7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:en](../SOURCES.md#source-c5cd563569963e287b7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id](../SOURCES.md#source-e54125106ae00acf0ec9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:en](../SOURCES.md#source-82f8e28276b59963d13b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id](../SOURCES.md#source-74db7714bfbba6a67e20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。 |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:en](../SOURCES.md#source-8b8fc13b98fc3e48e717) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id](../SOURCES.md#source-51747553fd4beab4e198) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:en](../SOURCES.md#source-6b7f22098351e6599bf3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id](../SOURCES.md#source-ea181b07e2f30e877032) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません. |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en](../SOURCES.md#source-209b0a762567b29ce5b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id](../SOURCES.md#source-9f171371f7ed018d24af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:en](../SOURCES.md#source-c32d8747a5eda073a770) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en](../SOURCES.md#source-25dd0c0d8e13e242ec09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id](../SOURCES.md#source-41eeeadf30412c4a7a3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_not_yet_mada_te_imasen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en](../SOURCES.md#source-12cbd6fa4c23d58fd65f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id](../SOURCES.md#source-9fd2c9fc35a3bda25da3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_already_mou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en](../SOURCES.md#source-31de373b5a1e290d2314) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id](../SOURCES.md#source-6e7a03ef37de40a4c004) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Still Yet Mada: Use まだ for a state that still continues; with a negative predicate it can mean not yet.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-017/018 (v1–v4) juga mengekstrak satu klaim, tetapi tentang are atau kepemilikan no; note ini menyatakan kemampuan/kelemahan pada pola berbeda, bukan contoh yang hanya diganti benda atau nama. Family lesson-family:before-after-and-status-checks tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-084 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
