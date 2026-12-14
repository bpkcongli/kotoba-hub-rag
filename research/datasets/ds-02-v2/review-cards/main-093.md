# main-093 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/id.

Family: lesson-family:before-after-and-status-checks. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Mou tabemashita mendukung status sudah; mada berakhiran positif tetap kelemahan belum. Hanya mou menjadi klaim positif.

## Revisi qrels setelah review ADR v2

Status: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.

- normalize: [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en](../SOURCES.md#source-31de373b5a1e290d2314), gain 0 -> 1. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません. Asal: ADR_V2_REVIEW.

- normalize: [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id](../SOURCES.md#source-6e7a03ef37de40a4c004), gain 0 -> 1. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません. Asal: ADR_V2_REVIEW.

- recommend: [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en](../SOURCES.md#source-31de373b5a1e290d2314), gain 0 -> 1. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません. Asal: ADR_V2_REVIEW.

- recommend: [kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id](../SOURCES.md#source-6e7a03ef37de40a4c004), gain 0 -> 1. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません. Asal: ADR_V2_REVIEW.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_already_mou",
        "title": "Sudah dengan もう",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Belum dengan まだ〜ていません",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "masteredSkillCodes": [
      "n5_already_mou"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "requestId": "91000000-0000-4000-8000-000000000186"
  },
  "note": "Saya bisa melaporkan kegiatan selesai dengan mou tabemashita. Untuk kegiatan belum selesai saya keliru memakai akhiran positif setelah mada. Mulai dari jawaban belum selesai."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Mou tabemashita mendukung status sudah; mada berakhiran positif tetap kelemahan belum. Hanya mou menjadi klaim positif.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_already_mou"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

36 sumber dari 4 chunk eligible; 22 gain positif dan 14 gain 0. V1: 4 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore

Sumber EN, lesson before-after-and-status-checks; checksum e6fca2706f473bf1df2e70d9ccd0416075ab43b0f51ad207a73b04507d7e7e0a. [Katalog sumber](../SOURCES.md#source-fb82dd991b4937e5be9f).

```json
{
  "skillCode": "n5_already_mou",
  "ALL": "<p><strong>もう</strong> + past phrase: already …</p><p><strong>もう</strong> + negative phrase: no longer / not … anymore</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: もう + ungkapan lampau: sudah … もう + ungkapan negatif: tidak lagi … Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson before-after-and-status-checks; checksum a8f73c63af54403a10d919a0fb4cc85f022d7168ebc02466b7f7134a0b5a2889. [Katalog sumber](../SOURCES.md#source-10e50752fed9291bce20).

```json
{
  "skillCode": "n5_already_mou",
  "ALL": "<p><strong>もう</strong> + ungkapan lampau: sudah …</p><p><strong>もう</strong> + ungkapan negatif: tidak lagi …</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative.

Sumber EN, lesson before-after-and-status-checks; checksum c0fb603ff5e7ade304febd0236041ba33a0521192a4b720cfce5a3fa601de91a. [Katalog sumber](../SOURCES.md#source-f32a054727484668af0a).

```json
{
  "body": "<p><strong>まだ</strong> means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there.</p><p>The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative.</p>",
  "title": "Something is still continuing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative.

Sumber ID, lesson before-after-and-status-checks; checksum d4e62aed83ee0e51ebb3dcd47e86c05a594de51c8b686ae2693aaa08aee27af8. [Katalog sumber](../SOURCES.md#source-08bc7aabe71068042fe8).

```json
{
  "body": "<p><strong>まだ</strong> menunjukkan bahwa suatu keadaan masih berlanjut. Untuk kegiatan yang sedang berlangsung, gunakan まだ + kata kerja bentuk て + います. Dalam contoh ini, 食べる menjadi 食べて, 読む menjadi 読んで, dan する menjadi して; lalu tambahkan います. Dengan あります atau います, kata ini dapat menyatakan bahwa sesuatu atau seseorang masih ada.</p><p>Akhiran kata kerjanya penting: まだ読んでいます berarti “Saya masih membaca”; まだ読んでいません berarti “Saya belum membacanya”. Kata まだ sendiri tidak membuat kalimat menjadi negatif.</p>",
  "title": "Sesuatu masih berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。

Sumber EN, lesson before-after-and-status-checks; checksum 26675eac6db1c6dff03864a70940e1ee7dd1c4c508341278980722e8212f61e1. [Katalog sumber](../SOURCES.md#source-c5cd563569963e287b7c).

```json
{
  "japaneseSentence": "<p>あさごはんは七時です。今は六時半です。まだ食べていません。</p>",
  "translation": "<p>Breakfast is at seven. It is six thirty now. I have not eaten yet.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。

Sumber ID, lesson before-after-and-status-checks; checksum 4d62a9b914abafee14f46d7bf8bd8d131eb03c9ea5df586a3e77f20923a2f86b. [Katalog sumber](../SOURCES.md#source-e54125106ae00acf0ec9).

```json
{
  "japaneseSentence": "<p>あさごはんは七時です。今は六時半です。まだ食べていません。</p>",
  "translation": "<p>Sarapan pukul tujuh. Sekarang pukul setengah tujuh. Saya belum makan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。

Sumber EN, lesson before-after-and-status-checks; checksum d664bc8eacc879c3238d212040ade74343324e93f16765f0b5adb2690cbb4581. [Katalog sumber](../SOURCES.md#source-82f8e28276b59963d13b).

```json
{
  "japaneseSentence": "<p>もうしゅくだいをしました。</p>",
  "translation": "<p>I have already done my homework.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。

Sumber ID, lesson before-after-and-status-checks; checksum 38bfeb8694bf952b9d1012ef392e9d572710c7ada30e9d43e4dd95a27a85f78b. [Katalog sumber](../SOURCES.md#source-74db7714bfbba6a67e20).

```json
{
  "japaneseSentence": "<p>もうしゅくだいをしました。</p>",
  "translation": "<p>Saya sudah mengerjakan PR.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen, n5_already_mou: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber EN, lesson before-after-and-status-checks; checksum 50af94a52cb6f87b951b381b27e86291149b5f80f4ef6cd1014dcdc3b0a68383. [Katalog sumber](../SOURCES.md#source-4f4791f6c27abdf87986).

```json
{
  "body": "<p>Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.</p>",
  "title": "Put events in order and check progress"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen, n5_already_mou: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber ID, lesson before-after-and-status-checks; checksum bc37db93af5603172bafb62db6c803ab9bdcace47c3df098f26996d2de7a9f5d. [Katalog sumber](../SOURCES.md#source-5373b02e796cc5927236).

```json
{
  "body": "<p>Katakan apa yang kamu lakukan sebelum kegiatan lain, apa yang masih berlangsung, serta apa yang sudah atau belum kamu lakukan. Bandingkan status tugas yang sama pada waktu yang berbeda dalam jadwal sederhana.</p>",
  "title": "Mengurutkan kegiatan dan memeriksa status"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou, n5_not_yet_mada_te_imasen: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”.

Sumber EN, lesson before-after-and-status-checks; checksum c25553cf539d767c2c639996dcfa78d8a49ecbd7e4a2110b66acb0fb6956d870. [Katalog sumber](../SOURCES.md#source-8b8fc13b98fc3e48e717).

```json
{
  "body": "<p>Use <strong>もう + past form</strong> to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet.</p><p>With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”.</p>",
  "title": "Already finished, or no longer continuing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan もう + lampau dari もう + negatif dan まだ〜ていません. Teks Sudah selesai atau tidak lagi berlangsung: Gunakan もう + bentuk lampau untuk mengatakan bahwa sesuatu sudah terjadi: もう食べました berarti “Saya sudah makan”. Tanyakan もう食べましたか untuk memeriksa apakah seseorang sudah makan. Dengan bentuk negatif, もう sering berarti “tidak lagi”: もう食べません berarti “Saya tidak akan makan lagi”. Ini berbeda dari まだ食べていません, “Saya belum makan”. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum 9018b631b5a468af7ee0829f992eaba7fdecb525b62d1fd7efa6d31828a38636. [Katalog sumber](../SOURCES.md#source-51747553fd4beab4e198).

```json
{
  "body": "<p>Gunakan <strong>もう + bentuk lampau</strong> untuk mengatakan bahwa sesuatu sudah terjadi: もう食べました berarti “Saya sudah makan”. Tanyakan もう食べましたか untuk memeriksa apakah seseorang sudah makan.</p><p>Dengan bentuk negatif, もう sering berarti “tidak lagi”: もう食べません berarti “Saya tidak akan makan lagi”. Ini berbeda dari まだ食べていません, “Saya belum makan”.</p>",
  "title": "Sudah selesai atau tidak lagi berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません.

Sumber EN, lesson before-after-and-status-checks; checksum 3a804c4d6d921cf199e18f08907414b5f69dc5d58777a5fe41ec645a7d23257e. [Katalog sumber](../SOURCES.md#source-6b7f22098351e6599bf3).

```json
{
  "body": "<p>Use <strong>まだ + verb in て form + いません</strong> for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません.</p><p>This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません.</p>",
  "title": "The task has not happened yet"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kegiatan yang belum terlaksana hingga sekarang dan respons negatif pada pertanyaan sudah/belum. Teks Kegiatannya belum dilakukan: Gunakan まだ + kata kerja bentuk て + いません untuk menyatakan “belum …”. Buat bentuk て lebih dulu, lalu tambahkan akhiran negatif sopan: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く memakai 行っていません. Pola ini menjelaskan keadaan sampai saat ini. Artinya bukan kamu tidak pernah melakukan kegiatan itu. Untuk menjawab もうしゅくだいをしましたか ketika PR belum dikerjakan, katakan いいえ、まだしていません. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum e97b5205d743a4713574b2db90c102084ecb061cb329f2fe93c0d813e48cad74. [Katalog sumber](../SOURCES.md#source-ea181b07e2f30e877032).

```json
{
  "body": "<p>Gunakan <strong>まだ + kata kerja bentuk て + いません</strong> untuk menyatakan “belum …”. Buat bentuk て lebih dulu, lalu tambahkan akhiran negatif sopan: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く memakai 行っていません.</p><p>Pola ini menjelaskan keadaan sampai saat ini. Artinya bukan kamu tidak pernah melakukan kegiatan itu. Untuk menjawab もうしゅくだいをしましたか ketika PR belum dikerjakan, katakan いいえ、まだしていません.</p>",
  "title": "Kegiatannya belum dilakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません

Sumber EN, lesson before-after-and-status-checks; checksum 1e478b09f6bd00b2cfd066fcc7a2433889158752b4ad40f76e2ac662b416fb71. [Katalog sumber](../SOURCES.md#source-209b0a762567b29ce5b8).

```json
{
  "skillCode": "n5_not_yet_mada_te_imasen",
  "ALL": "<p><strong>まだ</strong> + verb in て form + <strong>いません</strong></p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: まだ + kata kerja bentuk て + いません Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson before-after-and-status-checks; checksum e0cdfcaf4248c1a366542c5939e11c37c622dea277c22d48dd56f6541c115e0f. [Katalog sumber](../SOURCES.md#source-9f171371f7ed018d24af).

```json
{
  "skillCode": "n5_not_yet_mada_te_imasen",
  "ALL": "<p><strong>まだ</strong> + kata kerja bentuk て + <strong>いません</strong></p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_not_yet_mada_te_imasen: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson before-after-and-status-checks; checksum ecd88346439da61150f6740aa88e41dc8981ec60ed310ca7af2d5f75afa03966. [Katalog sumber](../SOURCES.md#source-25dd0c0d8e13e242ec09).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Not Yet Mada TE Imasen",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Not Yet Mada TE Imasen"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Not Yet Mada TE Imasen",
    "description": "Use まだ with the negative ている form to say an expected action has not happened yet.",
    "grammar": {
      "meaning": "Use まだ with the negative ている form to say an expected action has not happened yet."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson before-after-and-status-checks; checksum bbe6e33c1b08000bcba15e301aa450c33107752c467e52837cff8bd3b6645669. [Katalog sumber](../SOURCES.md#source-41eeeadf30412c4a7a3c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Not Yet Mada TE Imasen",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Not Yet Mada TE Imasen"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Belum dengan まだ〜ていません",
    "description": "Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan.",
    "grammar": {
      "meaning": "Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_already_mou: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson before-after-and-status-checks; checksum 87e4714a26ecfea0eaf57f2b2c3c8801f0d0944a8ba61cfd5ac34248f1828dae. [Katalog sumber](../SOURCES.md#source-12cbd6fa4c23d58fd65f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Already Mou",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Already Mou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Already Mou",
    "description": "Use もう with an affirmative past verb to say an action has already happened.",
    "grammar": {
      "meaning": "Use もう with an affirmative past verb to say an action has already happened."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson before-after-and-status-checks; checksum 96c13579d74a719c0bbf80b637dd2e0ae54fb47ebf3d5b3d4feb2b861e8a3977. [Katalog sumber](../SOURCES.md#source-9fd2c9fc35a3bda25da3).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Already Mou",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Already Mou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sudah dengan もう",
    "description": "Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan.",
    "grammar": {
      "meaning": "Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en

Revisi qrels v2, menunggu review ulang peneliti. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません.

Sumber EN, lesson before-after-and-status-checks; checksum 12cb1110e3c9edb696507c8e45000f4f591fd7c09d09940e5a91267cfdf5cedc. [Katalog sumber](../SOURCES.md#source-31de373b5a1e290d2314).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Still Yet Mada",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Still Yet Mada"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Still Yet Mada",
    "description": "Use まだ for a state that still continues; with a negative predicate it can mean not yet.",
    "grammar": {
      "meaning": "Use まだ for a state that still continues; with a negative predicate it can mean not yet."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id

Revisi qrels v2, menunggu review ulang peneliti. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません.

Sumber ID, lesson before-after-and-status-checks; checksum 288244fbfbad5ee989ceb86903950901885e344cadc2d1d727fe8cb9a7013065. [Katalog sumber](../SOURCES.md#source-6e7a03ef37de40a4c004).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Still Yet Mada",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Still Yet Mada"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Masih dan Belum dengan まだ",
    "description": "Gunakan まだ untuk keadaan yang masih berlangsung; dengan predikat negatif, maknanya bisa menjadi belum.",
    "grammar": {
      "meaning": "Gunakan まだ untuk keadaan yang masih berlangsung; dengan predikat negatif, maknanya bisa menjadi belum."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:en](../SOURCES.md#source-d90afa872ffac9a75f1f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに. |
| [kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id](../SOURCES.md#source-0c80e2b96eb12286e35c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに. |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:en](../SOURCES.md#source-cd6814f3fd7ea5025a7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en](../SOURCES.md#source-cbc581c2bee0b161e1db) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action |
| [kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id](../SOURCES.md#source-c2f4a085d8cd5f538237) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action |
| [kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:en](../SOURCES.md#source-7c57ce86fdd9e6d5d130) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。 |
| [kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:id](../SOURCES.md#source-ff43e813e02fc70d7103) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。 |
| [kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:en](../SOURCES.md#source-f7757a6b1e1da08f0799) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。 |
| [kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:id](../SOURCES.md#source-b24da923e8b1c43d5b9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。 |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:en](../SOURCES.md#source-c32d8747a5eda073a770) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en](../SOURCES.md#source-c8f0735b86036e87593f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id](../SOURCES.md#source-9c24192fa7b42359d44b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-time-counting-and-schedules",
    "catalog": [
      {
        "skillCode": "n5_already_mou",
        "title": "Sudah dengan もう",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "title": "Belum dengan まだ〜ていません",
        "lessonSlug": "before-after-and-status-checks",
        "unitSlug": "n5-time-counting-and-schedules",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_not_yet_mada_te_imasen"
    ],
    "masteredSkillCodes": [
      "n5_already_mou"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_not_yet_mada_te_imasen",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "before-after-and-status-checks",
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
    "requestId": "91000000-0000-4000-8000-000000000187"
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
    "Mou tabemashita mendukung status sudah; mada berakhiran positif tetap kelemahan belum. Hanya mou menjadi klaim positif.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "before-after-and-status-checks"
    ],
    "target_skill_codes": [
      "n5_not_yet_mada_te_imasen"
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

36 sumber dari 4 chunk eligible; 22 gain positif dan 14 gain 0. V1: 4 judgment; v2: 36. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou: Aturan bentuk untuk n5_already_mou: もう + past phrase: already … もう + negative phrase: no longer / not … anymore

Sumber EN, lesson before-after-and-status-checks; checksum e6fca2706f473bf1df2e70d9ccd0416075ab43b0f51ad207a73b04507d7e7e0a. [Katalog sumber](../SOURCES.md#source-fb82dd991b4937e5be9f).

```json
{
  "skillCode": "n5_already_mou",
  "ALL": "<p><strong>もう</strong> + past phrase: already …</p><p><strong>もう</strong> + negative phrase: no longer / not … anymore</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:15c9af1a-cc60-570c-a427-4d924cb88c0f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: もう + ungkapan lampau: sudah … もう + ungkapan negatif: tidak lagi … Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson before-after-and-status-checks; checksum a8f73c63af54403a10d919a0fb4cc85f022d7168ebc02466b7f7134a0b5a2889. [Katalog sumber](../SOURCES.md#source-10e50752fed9291bce20).

```json
{
  "skillCode": "n5_already_mou",
  "ALL": "<p><strong>もう</strong> + ungkapan lampau: sudah …</p><p><strong>もう</strong> + ungkapan negatif: tidak lagi …</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative.

Sumber EN, lesson before-after-and-status-checks; checksum c0fb603ff5e7ade304febd0236041ba33a0521192a4b720cfce5a3fa601de91a. [Katalog sumber](../SOURCES.md#source-f32a054727484668af0a).

```json
{
  "body": "<p><strong>まだ</strong> means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there.</p><p>The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative.</p>",
  "title": "Something is still continuing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:17004022-deb1-5098-a1e6-ab31342658ce:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Something is still continuing. Uraian membahas n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_te_iru_progressive, n5_existence_aru, n5_existence_iru. Isi yang ditinjau: まだ means that a state continues. With an ongoing action, use まだ + verb in て form + います. For these examples, 食べる becomes 食べて, 読む becomes 読んで, and する becomes して; then add います. With あります or います, it can say that something or someone is still there. The verb ending matters: まだ読んでいます means “I am still reading”; まだ読んでいません means “I have not read it yet”. まだ alone does not make a sentence negative.

Sumber ID, lesson before-after-and-status-checks; checksum d4e62aed83ee0e51ebb3dcd47e86c05a594de51c8b686ae2693aaa08aee27af8. [Katalog sumber](../SOURCES.md#source-08bc7aabe71068042fe8).

```json
{
  "body": "<p><strong>まだ</strong> menunjukkan bahwa suatu keadaan masih berlanjut. Untuk kegiatan yang sedang berlangsung, gunakan まだ + kata kerja bentuk て + います. Dalam contoh ini, 食べる menjadi 食べて, 読む menjadi 読んで, dan する menjadi して; lalu tambahkan います. Dengan あります atau います, kata ini dapat menyatakan bahwa sesuatu atau seseorang masih ada.</p><p>Akhiran kata kerjanya penting: まだ読んでいます berarti “Saya masih membaca”; まだ読んでいません berarti “Saya belum membacanya”. Kata まだ sendiri tidak membuat kalimat menjadi negatif.</p>",
  "title": "Sesuatu masih berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。

Sumber EN, lesson before-after-and-status-checks; checksum 26675eac6db1c6dff03864a70940e1ee7dd1c4c508341278980722e8212f61e1. [Katalog sumber](../SOURCES.md#source-c5cd563569963e287b7c).

```json
{
  "japaneseSentence": "<p>あさごはんは七時です。今は六時半です。まだ食べていません。</p>",
  "translation": "<p>Breakfast is at seven. It is six thirty now. I have not eaten yet.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:40ecbc84-e033-558d-9196-98709211d33e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Contoh Jepang memperagakan n5_not_yet_mada_te_imasen. Isi yang ditinjau: あさごはんは七時です。今は六時半です。まだ食べていません。

Sumber ID, lesson before-after-and-status-checks; checksum 4d62a9b914abafee14f46d7bf8bd8d131eb03c9ea5df586a3e77f20923a2f86b. [Katalog sumber](../SOURCES.md#source-e54125106ae00acf0ec9).

```json
{
  "japaneseSentence": "<p>あさごはんは七時です。今は六時半です。まだ食べていません。</p>",
  "translation": "<p>Sarapan pukul tujuh. Sekarang pukul setengah tujuh. Saya belum makan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。

Sumber EN, lesson before-after-and-status-checks; checksum d664bc8eacc879c3238d212040ade74343324e93f16765f0b5adb2690cbb4581. [Katalog sumber](../SOURCES.md#source-82f8e28276b59963d13b).

```json
{
  "japaneseSentence": "<p>もうしゅくだいをしました。</p>",
  "translation": "<p>I have already done my homework.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4f75e997-97e4-5f33-bbcf-830b896c158e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou: Contoh Jepang memperagakan n5_already_mou. Isi yang ditinjau: もうしゅくだいをしました。

Sumber ID, lesson before-after-and-status-checks; checksum 38bfeb8694bf952b9d1012ef392e9d572710c7ada30e9d43e4dd95a27a85f78b. [Katalog sumber](../SOURCES.md#source-74db7714bfbba6a67e20).

```json
{
  "japaneseSentence": "<p>もうしゅくだいをしました。</p>",
  "translation": "<p>Saya sudah mengerjakan PR.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen, n5_already_mou: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber EN, lesson before-after-and-status-checks; checksum 50af94a52cb6f87b951b381b27e86291149b5f80f4ef6cd1014dcdc3b0a68383. [Katalog sumber](../SOURCES.md#source-4f4791f6c27abdf87986).

```json
{
  "body": "<p>Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.</p>",
  "title": "Put events in order and check progress"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:68793939-ff53-5d9d-91cb-de3397f7ec37:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen, n5_already_mou: Put events in order and check progress. Uraian membahas n5_before_mae_ni, n5_still_yet_mada, n5_not_yet_mada_te_imasen, n5_already_mou. Isi yang ditinjau: Say what you do before another event, what is still happening, and what you have or have not done yet. Compare the same task at different points in a simple schedule.

Sumber ID, lesson before-after-and-status-checks; checksum bc37db93af5603172bafb62db6c803ab9bdcace47c3df098f26996d2de7a9f5d. [Katalog sumber](../SOURCES.md#source-5373b02e796cc5927236).

```json
{
  "body": "<p>Katakan apa yang kamu lakukan sebelum kegiatan lain, apa yang masih berlangsung, serta apa yang sudah atau belum kamu lakukan. Bandingkan status tugas yang sama pada waktu yang berbeda dalam jadwal sederhana.</p>",
  "title": "Mengurutkan kegiatan dan memeriksa status"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_already_mou, n5_not_yet_mada_te_imasen: Already finished, or no longer continuing. Uraian membahas n5_already_mou, n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use もう + past form to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet. With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”.

Sumber EN, lesson before-after-and-status-checks; checksum c25553cf539d767c2c639996dcfa78d8a49ecbd7e4a2110b66acb0fb6956d870. [Katalog sumber](../SOURCES.md#source-8b8fc13b98fc3e48e717).

```json
{
  "body": "<p>Use <strong>もう + past form</strong> to say that something has already happened: もう食べました means “I have already eaten”. Ask もう食べましたか to check whether someone has eaten yet.</p><p>With a negative, もう often means “no longer” or “not … anymore”: もう食べません means “I will not eat any more”. This differs from まだ食べていません, “I have not eaten yet”.</p>",
  "title": "Already finished, or no longer continuing"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7075fccd-8ecf-5798-8769-830d596aa594:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan もう + lampau dari もう + negatif dan まだ〜ていません. Teks Sudah selesai atau tidak lagi berlangsung: Gunakan もう + bentuk lampau untuk mengatakan bahwa sesuatu sudah terjadi: もう食べました berarti “Saya sudah makan”. Tanyakan もう食べましたか untuk memeriksa apakah seseorang sudah makan. Dengan bentuk negatif, もう sering berarti “tidak lagi”: もう食べません berarti “Saya tidak akan makan lagi”. Ini berbeda dari まだ食べていません, “Saya belum makan”. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum 9018b631b5a468af7ee0829f992eaba7fdecb525b62d1fd7efa6d31828a38636. [Katalog sumber](../SOURCES.md#source-51747553fd4beab4e198).

```json
{
  "body": "<p>Gunakan <strong>もう + bentuk lampau</strong> untuk mengatakan bahwa sesuatu sudah terjadi: もう食べました berarti “Saya sudah makan”. Tanyakan もう食べましたか untuk memeriksa apakah seseorang sudah makan.</p><p>Dengan bentuk negatif, もう sering berarti “tidak lagi”: もう食べません berarti “Saya tidak akan makan lagi”. Ini berbeda dari まだ食べていません, “Saya belum makan”.</p>",
  "title": "Sudah selesai atau tidak lagi berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: The task has not happened yet. Uraian membahas n5_not_yet_mada_te_imasen. Isi yang ditinjau: Use まだ + verb in て form + いません for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません. This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません.

Sumber EN, lesson before-after-and-status-checks; checksum 3a804c4d6d921cf199e18f08907414b5f69dc5d58777a5fe41ec645a7d23257e. [Katalog sumber](../SOURCES.md#source-6b7f22098351e6599bf3).

```json
{
  "body": "<p>Use <strong>まだ + verb in て form + いません</strong> for “have not … yet”. Make the て form first, then add the negative polite ending: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く uses 行っていません.</p><p>This describes the situation so far. It does not say that you never do the activity. To answer もうしゅくだいをしましたか when the homework is still waiting, say いいえ、まだしていません.</p>",
  "title": "The task has not happened yet"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:aeb05106-9388-5e4d-b2be-730151075207:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kegiatan yang belum terlaksana hingga sekarang dan respons negatif pada pertanyaan sudah/belum. Teks Kegiatannya belum dilakukan: Gunakan まだ + kata kerja bentuk て + いません untuk menyatakan “belum …”. Buat bentuk て lebih dulu, lalu tambahkan akhiran negatif sopan: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く memakai 行っていません. Pola ini menjelaskan keadaan sampai saat ini. Artinya bukan kamu tidak pernah melakukan kegiatan itu. Untuk menjawab もうしゅくだいをしましたか ketika PR belum dikerjakan, katakan いいえ、まだしていません. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson before-after-and-status-checks; checksum e97b5205d743a4713574b2db90c102084ecb061cb329f2fe93c0d813e48cad74. [Katalog sumber](../SOURCES.md#source-ea181b07e2f30e877032).

```json
{
  "body": "<p>Gunakan <strong>まだ + kata kerja bentuk て + いません</strong> untuk menyatakan “belum …”. Buat bentuk て lebih dulu, lalu tambahkan akhiran negatif sopan: 食べる → 食べていません, 読む → 読んでいません, する → していません, 来る → きていません. 行く memakai 行っていません.</p><p>Pola ini menjelaskan keadaan sampai saat ini. Artinya bukan kamu tidak pernah melakukan kegiatan itu. Untuk menjawab もうしゅくだいをしましたか ketika PR belum dikerjakan, katakan いいえ、まだしていません.</p>",
  "title": "Kegiatannya belum dilakukan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_not_yet_mada_te_imasen: Aturan bentuk untuk n5_not_yet_mada_te_imasen: まだ + verb in て form + いません

Sumber EN, lesson before-after-and-status-checks; checksum 1e478b09f6bd00b2cfd066fcc7a2433889158752b4ad40f76e2ac662b416fb71. [Katalog sumber](../SOURCES.md#source-209b0a762567b29ce5b8).

```json
{
  "skillCode": "n5_not_yet_mada_te_imasen",
  "ALL": "<p><strong>まだ</strong> + verb in て form + <strong>いません</strong></p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b30abbe2-68cb-5692-9669-51f838fcda15:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: まだ + kata kerja bentuk て + いません Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson before-after-and-status-checks; checksum e0cdfcaf4248c1a366542c5939e11c37c622dea277c22d48dd56f6541c115e0f. [Katalog sumber](../SOURCES.md#source-9f171371f7ed018d24af).

```json
{
  "skillCode": "n5_not_yet_mada_te_imasen",
  "ALL": "<p><strong>まだ</strong> + kata kerja bentuk て + <strong>いません</strong></p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_not_yet_mada_te_imasen: Definisi skill Not Yet Mada TE Imasen: Use まだ with the negative ている form to say an expected action has not happened yet.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson before-after-and-status-checks; checksum ecd88346439da61150f6740aa88e41dc8981ec60ed310ca7af2d5f75afa03966. [Katalog sumber](../SOURCES.md#source-25dd0c0d8e13e242ec09).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Not Yet Mada TE Imasen",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Not Yet Mada TE Imasen"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Not Yet Mada TE Imasen",
    "description": "Use まだ with the negative ている form to say an expected action has not happened yet.",
    "grammar": {
      "meaning": "Use まだ with the negative ている form to say an expected action has not happened yet."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:29a72319-4b98-5b01-baf8-6051f8f39f3d:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson before-after-and-status-checks; checksum bbe6e33c1b08000bcba15e301aa450c33107752c467e52837cff8bd3b6645669. [Katalog sumber](../SOURCES.md#source-41eeeadf30412c4a7a3c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Not Yet Mada TE Imasen",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Not Yet Mada TE Imasen"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Belum dengan まだ〜ていません",
    "description": "Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan.",
    "grammar": {
      "meaning": "Gunakan まだ bersama bentuk negatif ている untuk menyatakan kegiatan yang diharapkan belum dilakukan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_already_mou menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Already Mou: Use もう with an affirmative past verb to say an action has already happened.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson before-after-and-status-checks; checksum 87e4714a26ecfea0eaf57f2b2c3c8801f0d0944a8ba61cfd5ac34248f1828dae. [Katalog sumber](../SOURCES.md#source-12cbd6fa4c23d58fd65f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Already Mou",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Already Mou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Already Mou",
    "description": "Use もう with an affirmative past verb to say an action has already happened.",
    "grammar": {
      "meaning": "Use もう with an affirmative past verb to say an action has already happened."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:3c32aa54-bf76-5fb0-91fb-9d13667ccf6b:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson before-after-and-status-checks; checksum 96c13579d74a719c0bbf80b637dd2e0ae54fb47ebf3d5b3d4feb2b861e8a3977. [Katalog sumber](../SOURCES.md#source-9fd2c9fc35a3bda25da3).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Already Mou",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Already Mou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sudah dengan もう",
    "description": "Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan.",
    "grammar": {
      "meaning": "Gunakan もう bersama kata kerja lampau afirmatif untuk menyatakan kegiatan sudah dilakukan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:en

Revisi qrels v2, menunggu review ulang peneliti. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません.

Sumber EN, lesson before-after-and-status-checks; checksum 12cb1110e3c9edb696507c8e45000f4f591fd7c09d09940e5a91267cfdf5cedc. [Katalog sumber](../SOURCES.md#source-31de373b5a1e290d2314).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Still Yet Mada",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Still Yet Mada"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Still Yet Mada",
    "description": "Use まだ for a state that still continues; with a negative predicate it can mean not yet.",
    "grammar": {
      "meaning": "Use まだ for a state that still continues; with a negative predicate it can mean not yet."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:c2ebe9e4-d58c-5c86-84e3-7eadc40b97c5:id

Revisi qrels v2, menunggu review ulang peneliti. Teks menyatakan まだ dengan predikat negatif dapat berarti belum. Ini langsung mendukung pembedaan sudah/belum atau perbaikan akhiran positif setelah mada. Perbedaan nama skill still_yet_mada dari not_yet_mada_te_imasen tidak menghapus relevansi isi; gain1 karena tidak menjelaskan lengkap pembentukan ていません.

Sumber ID, lesson before-after-and-status-checks; checksum 288244fbfbad5ee989ceb86903950901885e344cadc2d1d727fe8cb9a7013065. [Katalog sumber](../SOURCES.md#source-6e7a03ef37de40a4c004).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Still Yet Mada",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Still Yet Mada"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Masih dan Belum dengan まだ",
    "description": "Gunakan まだ untuk keadaan yang masih berlangsung; dengan predikat negatif, maknanya bisa menjadi belum.",
    "grammar": {
      "meaning": "Gunakan まだ untuk keadaan yang masih berlangsung; dengan predikat negatif, maknanya bisa menjadi belum."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:en](../SOURCES.md#source-d90afa872ffac9a75f1f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに. |
| [kotobahub:lesson_content_blocks:1db5ffdc-6020-5682-a3c5-0daa8e04d01a:id](../SOURCES.md#source-0c80e2b96eb12286e35c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Do one thing before another. Uraian membahas n5_before_mae_ni. Isi yang ditinjau: Use verb in dictionary form + まえに to say “before doing …”. The dictionary form is the plain form listed in a dictionary, such as 食べる or 行く. After a noun, add の: noun + のまえに . The event before まえに is the later event. In 学校へ行くまえに、食べます, eating comes first. Keep the verb before まえに in dictionary form even when the sentence ends in the past. 前に is the kanji spelling of まえに. |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:en](../SOURCES.md#source-cd6814f3fd7ea5025a7a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:3800d8dc-c41f-52fb-9444-6bc5f69bf2ff:id](../SOURCES.md#source-44fb142d797e53770aa6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_still_yet_mada, n5_te_iru_progressive. Isi yang ditinjau: まだ本を読んでいます。 |
| [kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:en](../SOURCES.md#source-cbc581c2bee0b161e1db) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action |
| [kotobahub:lesson_content_blocks:45636c86-7c46-5700-bb7c-17e472e97beb:id](../SOURCES.md#source-c2f4a085d8cd5f538237) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_before_mae_ni: Dictionary-form verb + まえに + earlier action Noun + のまえに + earlier action |
| [kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:en](../SOURCES.md#source-7c57ce86fdd9e6d5d130) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。 |
| [kotobahub:lesson_content_blocks:46f6764b-bff1-53bf-a639-e5485c96fb0b:id](../SOURCES.md#source-ff43e813e02fc70d7103) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: きのう、学校へ行くまえに、あさごはんを食べました。 |
| [kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:en](../SOURCES.md#source-f7757a6b1e1da08f0799) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。 |
| [kotobahub:lesson_content_blocks:a0c05630-2eb9-51bd-a502-1ead5fc038ea:id](../SOURCES.md#source-b24da923e8b1c43d5b9f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_before_mae_ni. Isi yang ditinjau: じゅぎょうのまえに、水を飲みます。 |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:en](../SOURCES.md#source-c32d8747a5eda073a770) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:lesson_content_blocks:f2de7f6f-71a6-51d9-8298-37cd7e2123cc:id](../SOURCES.md#source-e252d61e301d9a8ad2fc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_still_yet_mada, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_still_yet_mada: まだ + verb in て form + います まだ + noun + が + あります / います |
| [kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:en](../SOURCES.md#source-c8f0735b86036e87593f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:769ff1c8-6fc2-5ce8-9561-e10376daa82e:id](../SOURCES.md#source-9c24192fa7b42359d44b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Before Mae NI: Use a dictionary-form verb or a noun followed by の before 前に to say before an activity.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:before-after-and-status-checks tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-093 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
