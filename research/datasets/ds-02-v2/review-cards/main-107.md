# main-107 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Family: lesson-family:becoming-seeming-and-looking+guessing-probability-and-uncertainty. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Hazu/rashii yang dipilih bergantian tanpa mampu menjelaskan bukti tidak mendukung klaim positif. Kedua weak skills dan alternatif lesson sesuai snapshot.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_hazu_da",
        "title": "Hazu DA",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_rashii",
        "title": "Rashii",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_hazu_da",
      "n4_rashii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_hazu_da",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n4_rashii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
        "level": 1
      },
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000214"
  },
  "note": "I alternate hazu da and rashii when translating apparently. I cannot explain my evidence, so correct answers may be accidental. I want to understand the difference."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Hazu/rashii yang dipilih bergantian tanpa mampu menjelaskan bukti tidak mendukung klaim positif. Kedua weak skills dan alternatif lesson sesuai snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

98 sumber dari 12 chunk eligible; 26 gain positif dan 72 gain 0. V1: 4 judgment; v2: 98. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 6f4aba20046b324f3ef729ea534a81828e45f1f7bec5449e3dce65119c06213b. [Katalog sumber](../SOURCES.md#source-5b182a29a535eccb653f).

```json
{
  "body": "<p><strong>来ないはずだ</strong> means you expect someone not to come. The expected event is negative. <strong>来るはずがない</strong> rejects the possibility of that person coming.</p><p>The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.</p>",
  "title": "Notice where the negative goes"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 92282642eb6897784fa4e4c3e01362714e344ac687aec5e48ff28acbfd3aca7b. [Katalog sumber](../SOURCES.md#source-6d99360446734ef07486).

```json
{
  "body": "<p><strong>来ないはずだ</strong> berarti kamu memperkirakan seseorang tidak akan datang. Peristiwa yang diperkirakan berbentuk negatif. <strong>来るはずがない</strong> menolak kemungkinan orang itu datang.</p><p>Situasinya bisa bertumpang tindih, tetapi penekanannya berbeda: ketidakhadiran yang diperkirakan atau penilaian kuat bahwa kedatangannya tidak masuk akal.</p>",
  "title": "Perhatikan letak bentuk negatif"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24ba9d88-e76a-58a0-a9f5-4114c7bf2c3a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Memberi konteks perbedaan kesan, simpulan dari petunjuk, dan informasi yang tampaknya benar. Teks Describe an impression or a judgment: You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson becoming-seeming-and-looking; checksum ce307ccecee81de0214f6ee6419ff280d37db99b38834e25d35c6abf20272b41. [Katalog sumber](../SOURCES.md#source-b3ea73659a7047cf92c4).

```json
{
  "body": "<p>You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression.</p>",
  "title": "Describe an impression or a judgment"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24ba9d88-e76a-58a0-a9f5-4114c7bf2c3a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Describe an impression or a judgment. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression.

Sumber ID, lesson becoming-seeming-and-looking; checksum 7b95b7e66f98c493243dc580eb076fef8cf9acd3ac2fe2c863db1d3d7d365d19. [Katalog sumber](../SOURCES.md#source-36a5bdd4f293d772cfea).

```json
{
  "body": "<p>Kamu dapat menggambarkan kesan yang terlihat, menarik kesimpulan dari petunjuk, atau menyampaikan informasi yang tampaknya benar. Pelajaran ini melatih そう, そうに／そうな, ようだ, みたい, dan らしい. Perhatikan bukti yang digunakan sekaligus kata sebelum ungkapannya.</p>",
  "title": "Nyatakan kesan atau dugaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46b1510e-0ee9-599f-bddf-93d9b2c2cba2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii. Isi yang ditinjau: 友達の話では、あの店は明日休みらしいです。

Sumber EN, lesson becoming-seeming-and-looking; checksum 1785c71be13c690f042b05a15154ee7202a6cd5902f7bbd424ac16c1e7e98576. [Katalog sumber](../SOURCES.md#source-ed93c7f12306b6997209).

```json
{
  "japaneseSentence": "<p>友達の話では、あの店は明日休みらしいです。</p>",
  "translation": "<p>According to a friend, that shop is apparently closed tomorrow.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46b1510e-0ee9-599f-bddf-93d9b2c2cba2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii. Isi yang ditinjau: 友達の話では、あの店は明日休みらしいです。

Sumber ID, lesson becoming-seeming-and-looking; checksum d549f2a3cc4eb9c9f117b27d34c8c7af34505cf9c26ffff793973f8ad752836b. [Katalog sumber](../SOURCES.md#source-e4065db4f0daef89a329).

```json
{
  "japaneseSentence": "<p>友達の話では、あの店は明日休みらしいです。</p>",
  "translation": "<p>Menurut cerita teman, tampaknya toko itu tutup besok.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson becoming-seeming-and-looking; checksum 9ef03b6a802ac376d34e75771e5859e9068a324c4ef3d7c090d9f39ab08a9fcf. [Katalog sumber](../SOURCES.md#source-0ab10b0e95d87dbb8186).

```json
{
  "skillCode": "n4_rashii",
  "ALL": "<p>らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Aturan bentuk untuk n4_rashii: らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.

Sumber ID, lesson becoming-seeming-and-looking; checksum 72723633159ff4b01e703e261d8fee999e3ff196501bfe93f5c639a0bd11a394. [Katalog sumber](../SOURCES.md#source-2f4e20c34f08823e8af3).

```json
{
  "skillCode": "n4_rashii",
  "ALL": "<p>らしい menyampaikan informasi yang tampaknya benar berdasarkan sesuatu yang didengar, dibaca, dilihat, atau disimpulkan dari petunjuk lain. Dugaan itu tidak dinyatakan sebagai kepastian. Hubungkan dengan verba bentuk biasa atau adjektiva-i, atau langsung dengan nomina maupun bentuk dasar adjektiva-na: 休むらしいです; 休まないらしいです; 静からしいです. Jangan sisipkan だ nonlampau setelah nomina atau adjektiva-na sebelum らしい.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7d8e8675-bcb2-5137-8ccb-fd1d178769e7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Check the connection as well as the meaning. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.

Sumber EN, lesson becoming-seeming-and-looking; checksum 4c77aa9db74073d4bbe6926d6671832ef267179f46bbffa0b9bd1df54480404d. [Katalog sumber](../SOURCES.md#source-8997cef37cc7ee29fa29).

```json
{
  "body": "<p>For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.</p>",
  "title": "Check the connection as well as the meaning"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7d8e8675-bcb2-5137-8ccb-fd1d178769e7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Check the connection as well as the meaning. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.

Sumber ID, lesson becoming-seeming-and-looking; checksum 25c1cddb2c263092b383c11742f364f33fe408fd3750da800690c886d0388fcf. [Katalog sumber](../SOURCES.md#source-16db8ab5f8c1479d072c).

```json
{
  "body": "<p>Untuk kesan langsung atau tanda peristiwa, periksa pangkal kata sebelum そう. Sebelum verba atau nomina, pilih そうに atau そうな. Untuk ようだ dan みたい, periksa sambungan nomina serta adjektiva-na. Untuk らしい, perhatikan informasi yang mendasari dugaan dan pertahankan bentuk biasa yang tepat sebelumnya.</p>",
  "title": "Periksa sambungan dan maknanya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:84187acb-dd16-564b-8327-00ed03577ce8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii, n4_to_conditional. Isi yang ditinjau: 案内を見ると、この部屋は予約が必要らしいです。

Sumber EN, lesson becoming-seeming-and-looking; checksum a23394cb9bd665db4eb451c7308aa81c04644c08beb93b7337b3fda551faa919. [Katalog sumber](../SOURCES.md#source-a2c2c62155ce769e2ad2).

```json
{
  "japaneseSentence": "<p>案内を見ると、この部屋は予約が必要らしいです。</p>",
  "translation": "<p>Judging from the information provided, a reservation is apparently required for this room.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:84187acb-dd16-564b-8327-00ed03577ce8:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii, n4_to_conditional. Isi yang ditinjau: 案内を見ると、この部屋は予約が必要らしいです。

Sumber ID, lesson becoming-seeming-and-looking; checksum ed8ef519fa17fa77f94e1651e46e1e7e783c1748aa783ec631d05110b79dca5f. [Katalog sumber](../SOURCES.md#source-45f09538419b312d29b5).

```json
{
  "japaneseSentence": "<p>案内を見ると、この部屋は予約が必要らしいです。</p>",
  "translation": "<p>Dilihat dari informasi yang tersedia, tampaknya ruangan ini memerlukan reservasi.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb plain form / い-adjective plain form + はずだ な-adjective stem + なはずだ ; noun + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Use はずです for a polite ending. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum bbdd08975c46ab721a42b9d4068b4e9c1729c7989077be61e2fd1e880abc40dd. [Katalog sumber](../SOURCES.md#source-f5047ebca3365563e255).

```json
{
  "skillCode": "n4_hazu_da",
  "ALL": "<p>Verb plain form / い-adjective plain form + <strong>はずだ</strong></p><p>な-adjective stem + <strong>なはずだ</strong>; noun + <strong>のはずだ</strong></p><p>来るはずだ・安いはずだ・静かなはずだ・休みのはずだ</p><p>Use はずです for a polite ending.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Aturan bentuk untuk n4_hazu_da: Verb plain form / い-adjective plain form + はずだ な-adjective stem + なはずだ ; noun + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Use はずです for a polite ending.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum bbe6dd1570848413c1adf924e6cc537f90bf0a04e339ae93c73017f9a3bcb377. [Katalog sumber](../SOURCES.md#source-c49c43f678dedf4ed486).

```json
{
  "skillCode": "n4_hazu_da",
  "ALL": "<p>Kata kerja bentuk biasa / kata sifat い bentuk biasa + <strong>はずだ</strong></p><p>Dasar kata sifat な + <strong>なはずだ</strong>; kata benda + <strong>のはずだ</strong></p><p>来るはずだ・安いはずだ・静かなはずだ・休みのはずだ</p><p>Gunakan はずです untuk akhiran sopan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan harapan berdasarkan informasi/alasan, bukan kewajiban atau saran. Teks Expect something because you have a reason: Use はずだ when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six. This “should” describes an expectation. It does not tell someone what they ought to do. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 691d74a9c2ad70029f3a32159aa9d2d65881fa965a49302ddfde2f7afaaf5dfb. [Katalog sumber](../SOURCES.md#source-17c97927604e2c060b93).

```json
{
  "body": "<p>Use <strong>はずだ</strong> when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six.</p><p>This “should” describes an expectation. It does not tell someone what they ought to do.</p>",
  "title": "Expect something because you have a reason"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Expect something because you have a reason. Uraian membahas n4_hazu_da. Isi yang ditinjau: Use はずだ when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six. This “should” describes an expectation. It does not tell someone what they ought to do.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 66dc6da3fad7977a0ecf4afc3f66f9ce0b5e66308ba50103295e26ff8b60c011. [Katalog sumber](../SOURCES.md#source-22cc1db35d73d72d8630).

```json
{
  "body": "<p>Gunakan <strong>はずだ</strong> ketika fakta, rencana, perhitungan, atau bukti lain memberi alasan untuk memperkirakan sesuatu. Jika jadwal menyebutkan kedatangan pukul enam, kamu bisa mengatakan kereta itu seharusnya tiba pukul enam.</p><p>“Seharusnya” di sini menyatakan perkiraan, bukan kewajiban atau saran untuk seseorang.</p>",
  "title": "Perkirakan sesuatu karena ada alasannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 2a2bddc2410562d64fee6413215bd599ae69fb7daec89714d7dbd72d3ae5a91d. [Katalog sumber](../SOURCES.md#source-183f7bf84cfb79b05e5e).

```json
{
  "japaneseSentence": "<p>ホームページに九時に開くと書いてあるので、店はもう開いているはずです。</p>",
  "translation": "<p>The website says it opens at nine, so the shop should already be open.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 0c9d9bdbfa7dc670a0bc711fde85a4e291967d3c08f975358926b096b37aa276. [Katalog sumber](../SOURCES.md#source-dacf3221c3b1ecfe1d1d).

```json
{
  "japaneseSentence": "<p>ホームページに九時に開くと書いてあるので、店はもう開いているはずです。</p>",
  "translation": "<p>Di situsnya tertulis buka pukul sembilan, jadi toko itu seharusnya sudah buka.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b99de8b6-6559-5127-9ed5-06aebaca6f47:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Two cautions about similar endings. Uraian membahas n4_sou, n4_rashii. Isi yang ditinjau: Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.

Sumber EN, lesson becoming-seeming-and-looking; checksum 76d1eb112a90838b0bd2cf77e1a946241eb0cbf0e771df3f7adb87a856ff4265. [Katalog sumber](../SOURCES.md#source-77211c77dd87aa9cfc5e).

```json
{
  "body": "<p>Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.</p>",
  "title": "Two cautions about similar endings"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b99de8b6-6559-5127-9ed5-06aebaca6f47:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Two cautions about similar endings. Uraian membahas n4_sou, n4_rashii. Isi yang ditinjau: Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.

Sumber ID, lesson becoming-seeming-and-looking; checksum fb31526ffa39adba61521eb6134265ea23c4ea7dc3e52262f1d14f184cea2c38. [Katalog sumber](../SOURCES.md#source-867ae46801e604327bbc).

```json
{
  "body": "<p>Dalam pelajaran ini, pangkal + そう menyatakan kesan: 降りそうです, kelihatannya akan hujan. Klausa bentuk biasa + そうです adalah pola informasi yang didengar: 降るそうです, kabarnya akan hujan. Selain itu, nomina + らしい dapat berarti khas kategori tersebut: 春らしい天気 adalah cuaca khas musim semi, bukan laporan bahwa cuacanya tampaknya musim semi. Perhatikan sambungan dan konteks, bukan hanya kata terakhir.</p>",
  "title": "Dua catatan tentang akhiran yang mirip"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 9674c0310d682a30a9156cfa0173ba1e3f57999d4e4510952e4ce88c96e5ac78. [Katalog sumber](../SOURCES.md#source-f5301e611365668615ba).

```json
{
  "body": "<p><strong>かもしれない</strong> leaves a possibility open. <strong>はずだ</strong> gives an expectation supported by information or reasoning. <strong>はずがない</strong> strongly rejects a conclusion because it conflicts with what you know.</p><p>These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.</p>",
  "title": "Possibility, expectation, and disbelief"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 1fe05974efd10e13ee2b6e5dba0bfa1c2919bdbae91e1c92e9789f6f27a3e9bd. [Katalog sumber](../SOURCES.md#source-0f820c50dd4792118900).

```json
{
  "body": "<p><strong>かもしれない</strong> menyatakan kemungkinan yang masih terbuka. <strong>はずだ</strong> menyampaikan perkiraan berdasarkan informasi atau penalaran. <strong>はずがない</strong> menolak kesimpulan dengan tegas karena bertentangan dengan hal yang kamu ketahui.</p><p>Ungkapan ini menyampaikan penilaian penutur. Penilaian yang disampaikan dengan yakin pun bisa ternyata keliru.</p>",
  "title": "Kemungkinan, perkiraan, dan ketidakpercayaan"
}
```

##### Gain 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson becoming-seeming-and-looking; checksum b60856473423a2ebd1edaefa85dcc639480bab6d9216cd0daa2233ed7b3d9dba. [Katalog sumber](../SOURCES.md#source-250a39c84a6e717f07ae).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Rashii",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Rashii"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Rashii",
    "description": "Practice the rashii pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_rashii: Definisi skill Rashii: Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson becoming-seeming-and-looking; checksum cc77cb7dfa51c6cdde3ab7192e8c4b5b77d54fc97218e313fdc5d51db3b00fd1. [Katalog sumber](../SOURCES.md#source-5dbe3e0134cb1868402c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Rashii",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Rashii"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Informasi Tidak Langsung dengan らしい",
    "description": "Tampaknya, berdasarkan informasi atau tanda; bedakan dari nomina + らしい yang berarti khas kategori tersebut.",
    "grammar": {
      "meaning": "Tampaknya, berdasarkan informasi atau tanda; bedakan dari nomina + らしい yang berarti khas kategori tersebut."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Express an expectation based on information or reasoning, rather than advice or obligation. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum fc924d748b9104da01f0090a5a0a397f737be51a0dbe0852d508d5495d170674. [Katalog sumber](../SOURCES.md#source-f02093def6d59401f898).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Hazu DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Hazu DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hazu DA",
    "description": "Practice the hazu da pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express an expectation based on information or reasoning, rather than advice or obligation."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_hazu_da: Definisi skill Hazu DA: Express an expectation based on information or reasoning, rather than advice or obligation.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 67950167a350934b6aeed7f905ce4dfaa5570e9e294d70a3f548e2945c43eb32. [Katalog sumber](../SOURCES.md#source-2fa0ed863556d40c9761).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Hazu DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Hazu DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Perkiraan Beralasan dengan はずだ",
    "description": "Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban.",
    "grammar": {
      "meaning": "Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:en](../SOURCES.md#source-db35cfc0cfa08856ad98) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou: Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns. |
| [kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:id](../SOURCES.md#source-751ee428ca7c2ec8a0cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou: Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns. |
| [kotobahub:lesson_content_blocks:0ddad3e1-395a-58af-9b50-44c39bd93a27:en](../SOURCES.md#source-aeb64f8a96c932e9bfb8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_da: ようだ can express a judgment from clues or a resemblance. Attach it directly to a plain-form verb or i-adjective. Use な after a na-adjective and の after a noun: 静かなようです; 入口のようです. ようだ suits neutral explanations and is generally more formal than みたい. In a polite sentence, use ようです. |
| [kotobahub:lesson_content_blocks:0ddad3e1-395a-58af-9b50-44c39bd93a27:id](../SOURCES.md#source-a488277378f86c1e712e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_da: ようだ can express a judgment from clues or a resemblance. Attach it directly to a plain-form verb or i-adjective. Use な after a na-adjective and の after a noun: 静かなようです; 入口のようです. ようだ suits neutral explanations and is generally more formal than みたい. In a polite sentence, use ようです. |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:en](../SOURCES.md#source-cea3ffe66dd6d6f8029a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:id](../SOURCES.md#source-85640f9b44c92e932b00) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:0f0a7928-88d4-52ac-88e6-b0a5cdcb243f:en](../SOURCES.md#source-b3006360c15dd41b23a2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_progressive. Isi yang ditinjau: 人が並んでいます。こちらが入口のようです。 |
| [kotobahub:lesson_content_blocks:0f0a7928-88d4-52ac-88e6-b0a5cdcb243f:id](../SOURCES.md#source-ca589b8841b02019d3c2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_progressive. Isi yang ditinjau: 人が並んでいます。こちらが入口のようです。 |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:en](../SOURCES.md#source-83caa71e0f5b28db2bb6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:id](../SOURCES.md#source-c8e99fdf2621d7f393d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:300a0e6e-1e4b-5c32-811d-67c6817fa163:en](../SOURCES.md#source-b428b4efaf3fff63f16f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou_ni_sou_na: Use the same appearance form with に before a verb and な before a noun. 楽しそうに遊ぶ describes how someone plays, appearing to enjoy it. おいしそうなパン describes bread that looks delicious. Keep the appearance stem and choose に or な according to what follows. |
| [kotobahub:lesson_content_blocks:300a0e6e-1e4b-5c32-811d-67c6817fa163:id](../SOURCES.md#source-1a865e9a07370298181b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou_ni_sou_na: Use the same appearance form with に before a verb and な before a noun. 楽しそうに遊ぶ describes how someone plays, appearing to enjoy it. おいしそうなパン describes bread that looks delicious. Keep the appearance stem and choose に or な according to what follows. |
| [kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:en](../SOURCES.md#source-5edb57c807bcf10e143b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_kamoshirenai: Verb plain form / い-adjective plain form + かもしれない Noun / な-adjective stem + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Do not insert だ after an affirmative present noun or な-adjective. |
| [kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id](../SOURCES.md#source-5f83daeb0e5a9e16641d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_kamoshirenai: Verb plain form / い-adjective plain form + かもしれない Noun / な-adjective stem + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Do not insert だ after an affirmative present noun or な-adjective. |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:en](../SOURCES.md#source-e68c5d23159462a4b4e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:id](../SOURCES.md#source-d24311f8d419c233bc2c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:59901b43-5cff-5cf1-bfbb-4e3ff1fc8dea:en](../SOURCES.md#source-9beee321144be8330363) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou, n5_i_adjective_predicate. Isi yang ditinjau: 空が暗いです。もうすぐ雨が降りそうです。 |
| [kotobahub:lesson_content_blocks:59901b43-5cff-5cf1-bfbb-4e3ff1fc8dea:id](../SOURCES.md#source-33f21ed06b6036f2a5b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou, n5_i_adjective_predicate. Isi yang ditinjau: 空が暗いです。もうすぐ雨が降りそうです。 |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:en](../SOURCES.md#source-25df650d7ae33b9f0e7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:id](../SOURCES.md#source-bc181641ba63fd952964) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:en](../SOURCES.md#source-9520c70f5e1fc335da72) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual. |
| [kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:id](../SOURCES.md#source-9732b0fff53e97c54def) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:en](../SOURCES.md#source-e973be11f8c19644e5ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:id](../SOURCES.md#source-259159eb828aad14052b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:9aee85d7-5316-5b28-8776-1259b6731143:en](../SOURCES.md#source-2680684ae29e1e141824) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai, n5_te_iru_result_state. Isi yang ditinjau: 道がぬれています。雨が降ったみたいです。 |
| [kotobahub:lesson_content_blocks:9aee85d7-5316-5b28-8776-1259b6731143:id](../SOURCES.md#source-3da8371cc386508c01c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai, n5_te_iru_result_state. Isi yang ditinjau: 道がぬれています。雨が降ったみたいです。 |
| [kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:en](../SOURCES.md#source-f776c87c2aaeb9cb33ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。 |
| [kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:id](../SOURCES.md#source-b20469fbb9dcf2e22f7e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。 |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:en](../SOURCES.md#source-afc87da15e2900c7e99b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:id](../SOURCES.md#source-55571317e727bc625e8a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:en](../SOURCES.md#source-e352e085d7cf157eb831) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:id](../SOURCES.md#source-d8e6f2ab2a090b92fea7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:acf1724b-0ac7-5449-af9b-a5aa3f20b566:en](../SOURCES.md#source-0fd16a660c03132c3775) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou. Isi yang ditinjau: このスープはおいしそうです。 |
| [kotobahub:lesson_content_blocks:acf1724b-0ac7-5449-af9b-a5aa3f20b566:id](../SOURCES.md#source-e84f3828d8c6266ae8ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou. Isi yang ditinjau: このスープはおいしそうです。 |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:en](../SOURCES.md#source-75d464232798c53e2aba) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:id](../SOURCES.md#source-8dad13d19cc5454a4815) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b834425b-cecf-55d8-80cc-40687e61d519:en](../SOURCES.md#source-3f1a47752b759616bc96) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai. Isi yang ditinjau: あの雲は魚みたいです。 |
| [kotobahub:lesson_content_blocks:b834425b-cecf-55d8-80cc-40687e61d519:id](../SOURCES.md#source-c8d280f3ab6f73a456e6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai. Isi yang ditinjau: あの雲は魚みたいです。 |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:en](../SOURCES.md#source-fcaadd44d25f1a5e2c0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:id](../SOURCES.md#source-3e3a40b025e6c637637d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc47c7db-b2b8-5e53-8fdb-b6e30b2c2954:en](../SOURCES.md#source-d8ccb5730453eb14170e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_mitai: みたい expresses a resemblance or judgment in a conversational style. It connects directly to nouns and na-adjective bases, without の or な: 魚みたいです; 静かみたいです. It also follows plain-form verbs and i-adjectives. みたいです is polite but conversational. This is not 見る plus たい, and does not inflect like an i-adjective: use みたいじゃない, not みたくない, for this expression's negative. |
| [kotobahub:lesson_content_blocks:bc47c7db-b2b8-5e53-8fdb-b6e30b2c2954:id](../SOURCES.md#source-ddbafec6fe7bee03e8c1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_mitai: みたい expresses a resemblance or judgment in a conversational style. It connects directly to nouns and na-adjective bases, without の or な: 魚みたいです; 静かみたいです. It also follows plain-form verbs and i-adjectives. みたいです is polite but conversational. This is not 見る plus たい, and does not inflect like an i-adjective: use みたいじゃない, not みたくない, for this expression's negative. |
| [kotobahub:lesson_content_blocks:bcb7d728-8435-5b7a-91dd-f3360e018f93:en](../SOURCES.md#source-17a7c565b422aa5dbd95) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na, n5_te_iru_progressive. Isi yang ditinjau: 子どもたちは楽しそうに遊んでいます。 |
| [kotobahub:lesson_content_blocks:bcb7d728-8435-5b7a-91dd-f3360e018f93:id](../SOURCES.md#source-2e93a079c3bba0ee1436) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na, n5_te_iru_progressive. Isi yang ditinjau: 子どもたちは楽しそうに遊んでいます。 |
| [kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:en](../SOURCES.md#source-56a2051ca55dff4d5f81) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。 |
| [kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:id](../SOURCES.md#source-0c4fdc02641722d161f0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。 |
| [kotobahub:lesson_content_blocks:cfda0989-0076-53d3-8a13-980633edf406:en](../SOURCES.md#source-14c16fd91af2472ecce2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na. Isi yang ditinjau: おいしそうなパンを買いました。 |
| [kotobahub:lesson_content_blocks:cfda0989-0076-53d3-8a13-980633edf406:id](../SOURCES.md#source-eff6a3decfd0c798c419) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na. Isi yang ditinjau: おいしそうなパンを買いました。 |
| [kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:en](../SOURCES.md#source-1bc2ee64b0c1d2ddf174) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Say that something might be true. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Use かもしれない when something is possible but you cannot state it as a fact. It can describe future events, present situations, or a possible explanation of what already happened. The polite form is かもしれません . Casual speech sometimes shortens it to かも . |
| [kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:id](../SOURCES.md#source-3c38760869c01285315d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Say that something might be true. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Use かもしれない when something is possible but you cannot state it as a fact. It can describe future events, present situations, or a possible explanation of what already happened. The polite form is かもしれません . Casual speech sometimes shortens it to かも . |
| [kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:en](../SOURCES.md#source-597077c574ef9f0968ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement. |
| [kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:id](../SOURCES.md#source-2d65a6006fbd91f1f9f8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement. |
| [kotobahub:lesson_content_blocks:ec07c459-90d2-55c8-8896-7604bdd00ef0:en](../SOURCES.md#source-a1acc297e3bd10ba7973) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_result_state, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_result_state, n5_existence_iru. Isi yang ditinjau: 教室の電気がついています。まだ誰かいるようです。 |
| [kotobahub:lesson_content_blocks:ec07c459-90d2-55c8-8896-7604bdd00ef0:id](../SOURCES.md#source-2f05daeb3022ada4ec37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_result_state, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_result_state, n5_existence_iru. Isi yang ditinjau: 教室の電気がついています。まだ誰かいるようです。 |
| [kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:en](../SOURCES.md#source-f46d533dda87f40d6cb4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou: An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:id](../SOURCES.md#source-0df58a1c89c3626263d5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou: An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48dcbf44-8003-584f-a02c-9cfd2b29c6d0:en](../SOURCES.md#source-19f4230f098ebc8fe98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou NI Sou NA: Use そうに before an action and そうな before a noun to describe an apparent quality.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48dcbf44-8003-584f-a02c-9cfd2b29c6d0:id](../SOURCES.md#source-84329e9bc3a21729f6f3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou NI Sou NA: Use そうに before an action and そうな before a noun to describe an apparent quality.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:en](../SOURCES.md#source-2f8e316fac63dec13426) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:id](../SOURCES.md#source-98f894a7dd8c90392e67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:en](../SOURCES.md#source-de425ad28d9b7172ffb4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:id](../SOURCES.md#source-d50f8a7192a041093013) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:en](../SOURCES.md#source-7e30865381a62903b7dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:id](../SOURCES.md#source-0491a50d8e3436b95e10) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9eb4cd51-a08f-5877-816c-dae03ad78358:en](../SOURCES.md#source-638b87d7c169e4f6ab56) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You DA: An inference from evidence or a resemblance; nouns take の and na-adjectives take な before ようだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9eb4cd51-a08f-5877-816c-dae03ad78358:id](../SOURCES.md#source-3d23bd7d8986625e6972) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You DA: An inference from evidence or a resemblance; nouns take の and na-adjectives take な before ようだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:en](../SOURCES.md#source-703d480fcf662f83b8fe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:id](../SOURCES.md#source-c692de6ab0c4da543378) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1533dc5-54c1-5fc8-aa19-76737a682df4:en](../SOURCES.md#source-7d5a5f9886a388e88eb3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Mitai: Conversational resemblance or inference; attach みたい directly to nouns and plain predicates without nonpast だ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1533dc5-54c1-5fc8-aa19-76737a682df4:id](../SOURCES.md#source-2d617d003b16975421e9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Mitai: Conversational resemblance or inference; attach みたい directly to nouns and plain predicates without nonpast だ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:en](../SOURCES.md#source-a8d1cfae16165f0520e9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Kamoshirenai: Express that something may be true; omit declarative だ after a noun or na-adjective.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id](../SOURCES.md#source-341f5d1152b8031903a3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Kamoshirenai: Express that something may be true; omit declarative だ after a noun or na-adjective.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-explanations-hearsay-and-uncertainty",
    "catalog": [
      {
        "skillCode": "n4_hazu_da",
        "title": "Hazu DA",
        "lessonSlug": "guessing-probability-and-uncertainty",
        "unitSlug": "n4-explanations-hearsay-and-uncertainty",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_rashii",
        "title": "Rashii",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_hazu_da",
      "n4_rashii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_hazu_da",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n4_rashii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "guessing-probability-and-uncertainty",
        "level": 1
      },
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000215"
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
    "Hazu/rashii yang dipilih bergantian tanpa mampu menjelaskan bukti tidak mendukung klaim positif. Kedua weak skills dan alternatif lesson sesuai snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "guessing-probability-and-uncertainty",
      "becoming-seeming-and-looking"
    ],
    "target_skill_codes": [
      "n4_hazu_da",
      "n4_rashii"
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

98 sumber dari 12 chunk eligible; 26 gain positif dan 72 gain 0. V1: 4 judgment; v2: 98. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 6f4aba20046b324f3ef729ea534a81828e45f1f7bec5449e3dce65119c06213b. [Katalog sumber](../SOURCES.md#source-5b182a29a535eccb653f).

```json
{
  "body": "<p><strong>来ないはずだ</strong> means you expect someone not to come. The expected event is negative. <strong>来るはずがない</strong> rejects the possibility of that person coming.</p><p>The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.</p>",
  "title": "Notice where the negative goes"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:07bee58b-7267-502b-9db7-926b7219a3f0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Notice where the negative goes. Uraian membahas n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: 来ないはずだ means you expect someone not to come. The expected event is negative. 来るはずがない rejects the possibility of that person coming. The situations can overlap, but the emphasis differs: expected absence versus a strong judgment that arrival makes no sense.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 92282642eb6897784fa4e4c3e01362714e344ac687aec5e48ff28acbfd3aca7b. [Katalog sumber](../SOURCES.md#source-6d99360446734ef07486).

```json
{
  "body": "<p><strong>来ないはずだ</strong> berarti kamu memperkirakan seseorang tidak akan datang. Peristiwa yang diperkirakan berbentuk negatif. <strong>来るはずがない</strong> menolak kemungkinan orang itu datang.</p><p>Situasinya bisa bertumpang tindih, tetapi penekanannya berbeda: ketidakhadiran yang diperkirakan atau penilaian kuat bahwa kedatangannya tidak masuk akal.</p>",
  "title": "Perhatikan letak bentuk negatif"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24ba9d88-e76a-58a0-a9f5-4114c7bf2c3a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Memberi konteks perbedaan kesan, simpulan dari petunjuk, dan informasi yang tampaknya benar. Teks Describe an impression or a judgment: You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson becoming-seeming-and-looking; checksum ce307ccecee81de0214f6ee6419ff280d37db99b38834e25d35c6abf20272b41. [Katalog sumber](../SOURCES.md#source-b3ea73659a7047cf92c4).

```json
{
  "body": "<p>You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression.</p>",
  "title": "Describe an impression or a judgment"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24ba9d88-e76a-58a0-a9f5-4114c7bf2c3a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Describe an impression or a judgment. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression.

Sumber ID, lesson becoming-seeming-and-looking; checksum 7b95b7e66f98c493243dc580eb076fef8cf9acd3ac2fe2c863db1d3d7d365d19. [Katalog sumber](../SOURCES.md#source-36a5bdd4f293d772cfea).

```json
{
  "body": "<p>Kamu dapat menggambarkan kesan yang terlihat, menarik kesimpulan dari petunjuk, atau menyampaikan informasi yang tampaknya benar. Pelajaran ini melatih そう, そうに／そうな, ようだ, みたい, dan らしい. Perhatikan bukti yang digunakan sekaligus kata sebelum ungkapannya.</p>",
  "title": "Nyatakan kesan atau dugaan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46b1510e-0ee9-599f-bddf-93d9b2c2cba2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii. Isi yang ditinjau: 友達の話では、あの店は明日休みらしいです。

Sumber EN, lesson becoming-seeming-and-looking; checksum 1785c71be13c690f042b05a15154ee7202a6cd5902f7bbd424ac16c1e7e98576. [Katalog sumber](../SOURCES.md#source-ed93c7f12306b6997209).

```json
{
  "japaneseSentence": "<p>友達の話では、あの店は明日休みらしいです。</p>",
  "translation": "<p>According to a friend, that shop is apparently closed tomorrow.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:46b1510e-0ee9-599f-bddf-93d9b2c2cba2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii. Isi yang ditinjau: 友達の話では、あの店は明日休みらしいです。

Sumber ID, lesson becoming-seeming-and-looking; checksum d549f2a3cc4eb9c9f117b27d34c8c7af34505cf9c26ffff793973f8ad752836b. [Katalog sumber](../SOURCES.md#source-e4065db4f0daef89a329).

```json
{
  "japaneseSentence": "<p>友達の話では、あの店は明日休みらしいです。</p>",
  "translation": "<p>Menurut cerita teman, tampaknya toko itu tutup besok.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson becoming-seeming-and-looking; checksum 9ef03b6a802ac376d34e75771e5859e9068a324c4ef3d7c090d9f39ab08a9fcf. [Katalog sumber](../SOURCES.md#source-0ab10b0e95d87dbb8186).

```json
{
  "skillCode": "n4_rashii",
  "ALL": "<p>らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Aturan bentuk untuk n4_rashii: らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい.

Sumber ID, lesson becoming-seeming-and-looking; checksum 72723633159ff4b01e703e261d8fee999e3ff196501bfe93f5c639a0bd11a394. [Katalog sumber](../SOURCES.md#source-2f4e20c34f08823e8af3).

```json
{
  "skillCode": "n4_rashii",
  "ALL": "<p>らしい menyampaikan informasi yang tampaknya benar berdasarkan sesuatu yang didengar, dibaca, dilihat, atau disimpulkan dari petunjuk lain. Dugaan itu tidak dinyatakan sebagai kepastian. Hubungkan dengan verba bentuk biasa atau adjektiva-i, atau langsung dengan nomina maupun bentuk dasar adjektiva-na: 休むらしいです; 休まないらしいです; 静からしいです. Jangan sisipkan だ nonlampau setelah nomina atau adjektiva-na sebelum らしい.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7d8e8675-bcb2-5137-8ccb-fd1d178769e7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Check the connection as well as the meaning. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.

Sumber EN, lesson becoming-seeming-and-looking; checksum 4c77aa9db74073d4bbe6926d6671832ef267179f46bbffa0b9bd1df54480404d. [Katalog sumber](../SOURCES.md#source-8997cef37cc7ee29fa29).

```json
{
  "body": "<p>For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.</p>",
  "title": "Check the connection as well as the meaning"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7d8e8675-bcb2-5137-8ccb-fd1d178769e7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Check the connection as well as the meaning. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.

Sumber ID, lesson becoming-seeming-and-looking; checksum 25c1cddb2c263092b383c11742f364f33fe408fd3750da800690c886d0388fcf. [Katalog sumber](../SOURCES.md#source-16db8ab5f8c1479d072c).

```json
{
  "body": "<p>Untuk kesan langsung atau tanda peristiwa, periksa pangkal kata sebelum そう. Sebelum verba atau nomina, pilih そうに atau そうな. Untuk ようだ dan みたい, periksa sambungan nomina serta adjektiva-na. Untuk らしい, perhatikan informasi yang mendasari dugaan dan pertahankan bentuk biasa yang tepat sebelumnya.</p>",
  "title": "Periksa sambungan dan maknanya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:84187acb-dd16-564b-8327-00ed03577ce8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii, n4_to_conditional. Isi yang ditinjau: 案内を見ると、この部屋は予約が必要らしいです。

Sumber EN, lesson becoming-seeming-and-looking; checksum a23394cb9bd665db4eb451c7308aa81c04644c08beb93b7337b3fda551faa919. [Katalog sumber](../SOURCES.md#source-a2c2c62155ce769e2ad2).

```json
{
  "japaneseSentence": "<p>案内を見ると、この部屋は予約が必要らしいです。</p>",
  "translation": "<p>Judging from the information provided, a reservation is apparently required for this room.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:84187acb-dd16-564b-8327-00ed03577ce8:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Contoh Jepang memperagakan n4_rashii, n4_to_conditional. Isi yang ditinjau: 案内を見ると、この部屋は予約が必要らしいです。

Sumber ID, lesson becoming-seeming-and-looking; checksum ed8ef519fa17fa77f94e1651e46e1e7e783c1748aa783ec631d05110b79dca5f. [Katalog sumber](../SOURCES.md#source-45f09538419b312d29b5).

```json
{
  "japaneseSentence": "<p>案内を見ると、この部屋は予約が必要らしいです。</p>",
  "translation": "<p>Dilihat dari informasi yang tersedia, tampaknya ruangan ini memerlukan reservasi.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb plain form / い-adjective plain form + はずだ な-adjective stem + なはずだ ; noun + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Use はずです for a polite ending. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum bbdd08975c46ab721a42b9d4068b4e9c1729c7989077be61e2fd1e880abc40dd. [Katalog sumber](../SOURCES.md#source-f5047ebca3365563e255).

```json
{
  "skillCode": "n4_hazu_da",
  "ALL": "<p>Verb plain form / い-adjective plain form + <strong>はずだ</strong></p><p>な-adjective stem + <strong>なはずだ</strong>; noun + <strong>のはずだ</strong></p><p>来るはずだ・安いはずだ・静かなはずだ・休みのはずだ</p><p>Use はずです for a polite ending.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8aded547-6953-5e14-a9b7-e097d6bb7498:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Aturan bentuk untuk n4_hazu_da: Verb plain form / い-adjective plain form + はずだ な-adjective stem + なはずだ ; noun + のはずだ 来るはずだ・安いはずだ・静かなはずだ・休みのはずだ Use はずです for a polite ending.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum bbe6dd1570848413c1adf924e6cc537f90bf0a04e339ae93c73017f9a3bcb377. [Katalog sumber](../SOURCES.md#source-c49c43f678dedf4ed486).

```json
{
  "skillCode": "n4_hazu_da",
  "ALL": "<p>Kata kerja bentuk biasa / kata sifat い bentuk biasa + <strong>はずだ</strong></p><p>Dasar kata sifat な + <strong>なはずだ</strong>; kata benda + <strong>のはずだ</strong></p><p>来るはずだ・安いはずだ・静かなはずだ・休みのはずだ</p><p>Gunakan はずです untuk akhiran sopan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan harapan berdasarkan informasi/alasan, bukan kewajiban atau saran. Teks Expect something because you have a reason: Use はずだ when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six. This “should” describes an expectation. It does not tell someone what they ought to do. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 691d74a9c2ad70029f3a32159aa9d2d65881fa965a49302ddfde2f7afaaf5dfb. [Katalog sumber](../SOURCES.md#source-17c97927604e2c060b93).

```json
{
  "body": "<p>Use <strong>はずだ</strong> when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six.</p><p>This “should” describes an expectation. It does not tell someone what they ought to do.</p>",
  "title": "Expect something because you have a reason"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a2ef891d-eb07-5480-bbe7-f5f5b119a7d0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Expect something because you have a reason. Uraian membahas n4_hazu_da. Isi yang ditinjau: Use はずだ when a fact, plan, calculation, or other evidence gives you a reason to expect something. If the timetable gives a six o’clock arrival, you can say the train should arrive at six. This “should” describes an expectation. It does not tell someone what they ought to do.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 66dc6da3fad7977a0ecf4afc3f66f9ce0b5e66308ba50103295e26ff8b60c011. [Katalog sumber](../SOURCES.md#source-22cc1db35d73d72d8630).

```json
{
  "body": "<p>Gunakan <strong>はずだ</strong> ketika fakta, rencana, perhitungan, atau bukti lain memberi alasan untuk memperkirakan sesuatu. Jika jadwal menyebutkan kedatangan pukul enam, kamu bisa mengatakan kereta itu seharusnya tiba pukul enam.</p><p>“Seharusnya” di sini menyatakan perkiraan, bukan kewajiban atau saran untuk seseorang.</p>",
  "title": "Perkirakan sesuatu karena ada alasannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 2a2bddc2410562d64fee6413215bd599ae69fb7daec89714d7dbd72d3ae5a91d. [Katalog sumber](../SOURCES.md#source-183f7bf84cfb79b05e5e).

```json
{
  "japaneseSentence": "<p>ホームページに九時に開くと書いてあるので、店はもう開いているはずです。</p>",
  "translation": "<p>The website says it opens at nine, so the shop should already be open.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a8b56b4a-13db-554d-847a-8173bfa0bfc0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Contoh Jepang memperagakan n4_hazu_da, n5_reason_node, n5_te_iru_result_state. Isi yang ditinjau: ホームページに九時に開くと書いてあるので、店はもう開いているはずです。

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 0c9d9bdbfa7dc670a0bc711fde85a4e291967d3c08f975358926b096b37aa276. [Katalog sumber](../SOURCES.md#source-dacf3221c3b1ecfe1d1d).

```json
{
  "japaneseSentence": "<p>ホームページに九時に開くと書いてあるので、店はもう開いているはずです。</p>",
  "translation": "<p>Di situsnya tertulis buka pukul sembilan, jadi toko itu seharusnya sudah buka.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b99de8b6-6559-5127-9ed5-06aebaca6f47:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Two cautions about similar endings. Uraian membahas n4_sou, n4_rashii. Isi yang ditinjau: Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.

Sumber EN, lesson becoming-seeming-and-looking; checksum 76d1eb112a90838b0bd2cf77e1a946241eb0cbf0e771df3f7adb87a856ff4265. [Katalog sumber](../SOURCES.md#source-77211c77dd87aa9cfc5e).

```json
{
  "body": "<p>Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.</p>",
  "title": "Two cautions about similar endings"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b99de8b6-6559-5127-9ed5-06aebaca6f47:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_rashii: Two cautions about similar endings. Uraian membahas n4_sou, n4_rashii. Isi yang ditinjau: Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.

Sumber ID, lesson becoming-seeming-and-looking; checksum fb31526ffa39adba61521eb6134265ea23c4ea7dc3e52262f1d14f184cea2c38. [Katalog sumber](../SOURCES.md#source-867ae46801e604327bbc).

```json
{
  "body": "<p>Dalam pelajaran ini, pangkal + そう menyatakan kesan: 降りそうです, kelihatannya akan hujan. Klausa bentuk biasa + そうです adalah pola informasi yang didengar: 降るそうです, kabarnya akan hujan. Selain itu, nomina + らしい dapat berarti khas kategori tersebut: 春らしい天気 adalah cuaca khas musim semi, bukan laporan bahwa cuacanya tampaknya musim semi. Perhatikan sambungan dan konteks, bukan hanya kata terakhir.</p>",
  "title": "Dua catatan tentang akhiran yang mirip"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum 9674c0310d682a30a9156cfa0173ba1e3f57999d4e4510952e4ce88c96e5ac78. [Katalog sumber](../SOURCES.md#source-f5301e611365668615ba).

```json
{
  "body": "<p><strong>かもしれない</strong> leaves a possibility open. <strong>はずだ</strong> gives an expectation supported by information or reasoning. <strong>はずがない</strong> strongly rejects a conclusion because it conflicts with what you know.</p><p>These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.</p>",
  "title": "Possibility, expectation, and disbelief"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d1bb20a2-8366-5450-a032-576029c35cb1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_hazu_da: Possibility, expectation, and disbelief. Uraian membahas n4_kamoshirenai, n4_hazu_da, n4_hazu_ga_nai. Isi yang ditinjau: かもしれない leaves a possibility open. はずだ gives an expectation supported by information or reasoning. はずがない strongly rejects a conclusion because it conflicts with what you know. These expressions describe the speaker’s judgment. Even a confident judgment can turn out to be wrong.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 1fe05974efd10e13ee2b6e5dba0bfa1c2919bdbae91e1c92e9789f6f27a3e9bd. [Katalog sumber](../SOURCES.md#source-0f820c50dd4792118900).

```json
{
  "body": "<p><strong>かもしれない</strong> menyatakan kemungkinan yang masih terbuka. <strong>はずだ</strong> menyampaikan perkiraan berdasarkan informasi atau penalaran. <strong>はずがない</strong> menolak kesimpulan dengan tegas karena bertentangan dengan hal yang kamu ketahui.</p><p>Ungkapan ini menyampaikan penilaian penutur. Penilaian yang disampaikan dengan yakin pun bisa ternyata keliru.</p>",
  "title": "Kemungkinan, perkiraan, dan ketidakpercayaan"
}
```

##### Gain 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson becoming-seeming-and-looking; checksum b60856473423a2ebd1edaefa85dcc639480bab6d9216cd0daa2233ed7b3d9dba. [Katalog sumber](../SOURCES.md#source-250a39c84a6e717f07ae).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Rashii",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Rashii"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Rashii",
    "description": "Practice the rashii pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_rashii: Definisi skill Rashii: Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson becoming-seeming-and-looking; checksum cc77cb7dfa51c6cdde3ab7192e8c4b5b77d54fc97218e313fdc5d51db3b00fd1. [Katalog sumber](../SOURCES.md#source-5dbe3e0134cb1868402c).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Rashii",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Rashii"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Informasi Tidak Langsung dengan らしい",
    "description": "Tampaknya, berdasarkan informasi atau tanda; bedakan dari nomina + らしい yang berarti khas kategori tersebut.",
    "grammar": {
      "meaning": "Tampaknya, berdasarkan informasi atau tanda; bedakan dari nomina + らしい yang berarti khas kategori tersebut."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Express an expectation based on information or reasoning, rather than advice or obligation. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson guessing-probability-and-uncertainty; checksum fc924d748b9104da01f0090a5a0a397f737be51a0dbe0852d508d5495d170674. [Katalog sumber](../SOURCES.md#source-f02093def6d59401f898).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Hazu DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Hazu DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hazu DA",
    "description": "Practice the hazu da pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Express an expectation based on information or reasoning, rather than advice or obligation."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:cc01fd19-df7f-5274-9acd-562164ed0027:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_hazu_da: Definisi skill Hazu DA: Express an expectation based on information or reasoning, rather than advice or obligation.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson guessing-probability-and-uncertainty; checksum 67950167a350934b6aeed7f905ce4dfaa5570e9e294d70a3f548e2945c43eb32. [Katalog sumber](../SOURCES.md#source-2fa0ed863556d40c9761).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Hazu DA",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Hazu DA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Perkiraan Beralasan dengan はずだ",
    "description": "Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban.",
    "grammar": {
      "meaning": "Nyatakan perkiraan berdasarkan informasi atau alasan, bukan saran atau kewajiban."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:en](../SOURCES.md#source-db35cfc0cfa08856ad98) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou: Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns. |
| [kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:id](../SOURCES.md#source-751ee428ca7c2ec8a0cd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou: Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns. |
| [kotobahub:lesson_content_blocks:0ddad3e1-395a-58af-9b50-44c39bd93a27:en](../SOURCES.md#source-aeb64f8a96c932e9bfb8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_da: ようだ can express a judgment from clues or a resemblance. Attach it directly to a plain-form verb or i-adjective. Use な after a na-adjective and の after a noun: 静かなようです; 入口のようです. ようだ suits neutral explanations and is generally more formal than みたい. In a polite sentence, use ようです. |
| [kotobahub:lesson_content_blocks:0ddad3e1-395a-58af-9b50-44c39bd93a27:id](../SOURCES.md#source-a488277378f86c1e712e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_da: ようだ can express a judgment from clues or a resemblance. Attach it directly to a plain-form verb or i-adjective. Use な after a na-adjective and の after a noun: 静かなようです; 入口のようです. ようだ suits neutral explanations and is generally more formal than みたい. In a polite sentence, use ようです. |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:en](../SOURCES.md#source-cea3ffe66dd6d6f8029a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:0df9c9f6-1710-5051-92e7-6a4651976dc0:id](../SOURCES.md#source-85640f9b44c92e932b00) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hazu_ga_nai: Verb plain form / い-adjective plain form + はずがない な-adjective stem + なはずがない ; noun + のはずがない 知っているはずがない・安いはずがない・静かなはずがない・休みのはずがない Polite: はずがありません. はずはない is also possible with a contrastive は; the exercises specify が when required. |
| [kotobahub:lesson_content_blocks:0f0a7928-88d4-52ac-88e6-b0a5cdcb243f:en](../SOURCES.md#source-b3006360c15dd41b23a2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_progressive. Isi yang ditinjau: 人が並んでいます。こちらが入口のようです。 |
| [kotobahub:lesson_content_blocks:0f0a7928-88d4-52ac-88e6-b0a5cdcb243f:id](../SOURCES.md#source-ca589b8841b02019d3c2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_progressive. Isi yang ditinjau: 人が並んでいます。こちらが入口のようです。 |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:en](../SOURCES.md#source-83caa71e0f5b28db2bb6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:2585b3a0-c8f5-5abe-b031-9656d5b41e05:id](../SOURCES.md#source-c8e99fdf2621d7f393d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 多分: a likely possibility. Penjelasan makna/pemakaian kosakata: 多分（たぶん） means “probably” or “likely.” It presents a guess without making it certain. Its meaning overlaps with other probability adverbs; there is no fixed percentage attached to it. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:300a0e6e-1e4b-5c32-811d-67c6817fa163:en](../SOURCES.md#source-b428b4efaf3fff63f16f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou_ni_sou_na: Use the same appearance form with に before a verb and な before a noun. 楽しそうに遊ぶ describes how someone plays, appearing to enjoy it. おいしそうなパン describes bread that looks delicious. Keep the appearance stem and choose に or な according to what follows. |
| [kotobahub:lesson_content_blocks:300a0e6e-1e4b-5c32-811d-67c6817fa163:id](../SOURCES.md#source-1a865e9a07370298181b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou_ni_sou_na: Use the same appearance form with に before a verb and な before a noun. 楽しそうに遊ぶ describes how someone plays, appearing to enjoy it. おいしそうなパン describes bread that looks delicious. Keep the appearance stem and choose に or な according to what follows. |
| [kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:en](../SOURCES.md#source-5edb57c807bcf10e143b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_kamoshirenai: Verb plain form / い-adjective plain form + かもしれない Noun / な-adjective stem + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Do not insert だ after an affirmative present noun or な-adjective. |
| [kotobahub:lesson_content_blocks:4a8ef854-c90c-597b-8868-bdaa236e1728:id](../SOURCES.md#source-5f83daeb0e5a9e16641d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_kamoshirenai: Verb plain form / い-adjective plain form + かもしれない Noun / な-adjective stem + かもしれない 行くかもしれない・高いかもしれない・休みかもしれない・静かかもしれない Do not insert だ after an affirmative present noun or な-adjective. |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:en](../SOURCES.md#source-e68c5d23159462a4b4e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:4ddfebdb-3fed-55ba-bc55-929683a2318a:id](../SOURCES.md#source-d24311f8d419c233bc2c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hazu_ga_nai. Isi yang ditinjau: 電車は五分前に出たばかりだ。もう着いているはずがない。 |
| [kotobahub:lesson_content_blocks:59901b43-5cff-5cf1-bfbb-4e3ff1fc8dea:en](../SOURCES.md#source-9beee321144be8330363) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou, n5_i_adjective_predicate. Isi yang ditinjau: 空が暗いです。もうすぐ雨が降りそうです。 |
| [kotobahub:lesson_content_blocks:59901b43-5cff-5cf1-bfbb-4e3ff1fc8dea:id](../SOURCES.md#source-33f21ed06b6036f2a5b3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, n5_i_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou, n5_i_adjective_predicate. Isi yang ditinjau: 空が暗いです。もうすぐ雨が降りそうです。 |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:en](../SOURCES.md#source-25df650d7ae33b9f0e7c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:781bf62c-02d1-5eba-a5cf-2d8dd625d39b:id](../SOURCES.md#source-bc181641ba63fd952964) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 多分、明日は晴れます。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:en](../SOURCES.md#source-9520c70f5e1fc335da72) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual. |
| [kotobahub:lesson_content_blocks:8cf71170-0450-5970-892f-33a1835c4c2b:id](../SOURCES.md#source-9732b0fff53e97c54def) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: もしかしたら: bring up a possibility. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: もしかしたら means “perhaps” or “maybe.” It often introduces a possibility followed by かもしれない . The spelling 若しかしたら exists, but kana is usual. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:en](../SOURCES.md#source-e973be11f8c19644e5ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:98277e1f-bd53-5c22-8724-0e9af68b50ea:id](../SOURCES.md#source-259159eb828aad14052b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Say that a conclusion cannot be right. Uraian membahas n4_hazu_ga_nai. Isi yang ditinjau: はずがない expresses strong logical disbelief: given what the speaker knows, the proposed situation cannot be right. It is stronger than saying something might not happen. If a journey takes an hour and the train left five minutes ago, you can reject the claim that it has already arrived. |
| [kotobahub:lesson_content_blocks:9aee85d7-5316-5b28-8776-1259b6731143:en](../SOURCES.md#source-2680684ae29e1e141824) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai, n5_te_iru_result_state. Isi yang ditinjau: 道がぬれています。雨が降ったみたいです。 |
| [kotobahub:lesson_content_blocks:9aee85d7-5316-5b28-8776-1259b6731143:id](../SOURCES.md#source-3da8371cc386508c01c8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai, n5_te_iru_result_state. Isi yang ditinjau: 道がぬれています。雨が降ったみたいです。 |
| [kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:en](../SOURCES.md#source-f776c87c2aaeb9cb33ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。 |
| [kotobahub:lesson_content_blocks:9b9890b3-f330-53d0-b9ca-4fd648c68411:id](../SOURCES.md#source-b20469fbb9dcf2e22f7e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: 今日は店が休みかもしれません。 |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:en](../SOURCES.md#source-afc87da15e2900c7e99b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a1ca802b-6cae-504a-8369-e4cc9ac54668:id](../SOURCES.md#source-55571317e727bc625e8a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: おそらく、到着は六時ごろです。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:en](../SOURCES.md#source-e352e085d7cf157eb831) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:a4f86cdc-38cb-5969-9c81-04ba4310aa9e:id](../SOURCES.md#source-d8e6f2ab2a090b92fea7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: きっと: express confidence. Penjelasan makna/pemakaian kosakata: きっと conveys strong confidence: “surely” or “almost certainly.” It can encourage someone without guaranteeing the result. The spelling 屹度 exists, but kana is usual. These adverbs do not divide probability into fixed, mutually exclusive bands. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:acf1724b-0ac7-5449-af9b-a5aa3f20b566:en](../SOURCES.md#source-0fd16a660c03132c3775) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou. Isi yang ditinjau: このスープはおいしそうです。 |
| [kotobahub:lesson_content_blocks:acf1724b-0ac7-5449-af9b-a5aa3f20b566:id](../SOURCES.md#source-e84f3828d8c6266ae8ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou. Isi yang ditinjau: このスープはおいしそうです。 |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:en](../SOURCES.md#source-75d464232798c53e2aba) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ae8f0b3b-7aae-5eb4-9076-307178e7027b:id](../SOURCES.md#source-8dad13d19cc5454a4815) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: おそらく: a considered estimate. Penjelasan makna/pemakaian kosakata: おそらく means “probably” or “most likely.” It often suits a considered estimate. 恐らく is its kanji spelling. It can predict an unwelcome outcome, but that is not a requirement. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b834425b-cecf-55d8-80cc-40687e61d519:en](../SOURCES.md#source-3f1a47752b759616bc96) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai. Isi yang ditinjau: あの雲は魚みたいです。 |
| [kotobahub:lesson_content_blocks:b834425b-cecf-55d8-80cc-40687e61d519:id](../SOURCES.md#source-c8d280f3ab6f73a456e6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai. Isi yang ditinjau: あの雲は魚みたいです。 |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:en](../SOURCES.md#source-fcaadd44d25f1a5e2c0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b9556b63-b750-5fa9-b241-ce3513bc9614:id](../SOURCES.md#source-3e3a40b025e6c637637d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 毎日練習してきたんだから、きっとうまくいきますよ。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bc47c7db-b2b8-5e53-8fdb-b6e30b2c2954:en](../SOURCES.md#source-d8ccb5730453eb14170e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_mitai: みたい expresses a resemblance or judgment in a conversational style. It connects directly to nouns and na-adjective bases, without の or な: 魚みたいです; 静かみたいです. It also follows plain-form verbs and i-adjectives. みたいです is polite but conversational. This is not 見る plus たい, and does not inflect like an i-adjective: use みたいじゃない, not みたくない, for this expression's negative. |
| [kotobahub:lesson_content_blocks:bc47c7db-b2b8-5e53-8fdb-b6e30b2c2954:id](../SOURCES.md#source-ddbafec6fe7bee03e8c1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_mitai: みたい expresses a resemblance or judgment in a conversational style. It connects directly to nouns and na-adjective bases, without の or な: 魚みたいです; 静かみたいです. It also follows plain-form verbs and i-adjectives. みたいです is polite but conversational. This is not 見る plus たい, and does not inflect like an i-adjective: use みたいじゃない, not みたくない, for this expression's negative. |
| [kotobahub:lesson_content_blocks:bcb7d728-8435-5b7a-91dd-f3360e018f93:en](../SOURCES.md#source-17a7c565b422aa5dbd95) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na, n5_te_iru_progressive. Isi yang ditinjau: 子どもたちは楽しそうに遊んでいます。 |
| [kotobahub:lesson_content_blocks:bcb7d728-8435-5b7a-91dd-f3360e018f93:id](../SOURCES.md#source-2e93a079c3bba0ee1436) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na, n5_te_iru_progressive. Isi yang ditinjau: 子どもたちは楽しそうに遊んでいます。 |
| [kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:en](../SOURCES.md#source-56a2051ca55dff4d5f81) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。 |
| [kotobahub:lesson_content_blocks:c8af80e6-4ecd-5f73-857b-48f75de8150f:id](../SOURCES.md#source-0c4fdc02641722d161f0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_kamoshirenai. Isi yang ditinjau: もしかしたら、田中さんは会議中かもしれません。 |
| [kotobahub:lesson_content_blocks:cfda0989-0076-53d3-8a13-980633edf406:en](../SOURCES.md#source-14c16fd91af2472ecce2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na. Isi yang ditinjau: おいしそうなパンを買いました。 |
| [kotobahub:lesson_content_blocks:cfda0989-0076-53d3-8a13-980633edf406:id](../SOURCES.md#source-eff6a3decfd0c798c419) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na. Isi yang ditinjau: おいしそうなパンを買いました。 |
| [kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:en](../SOURCES.md#source-1bc2ee64b0c1d2ddf174) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Say that something might be true. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Use かもしれない when something is possible but you cannot state it as a fact. It can describe future events, present situations, or a possible explanation of what already happened. The polite form is かもしれません . Casual speech sometimes shortens it to かも . |
| [kotobahub:lesson_content_blocks:d255517b-f80d-53c9-bff3-b909cd6a2fc7:id](../SOURCES.md#source-3c38760869c01285315d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Say that something might be true. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Use かもしれない when something is possible but you cannot state it as a fact. It can describe future events, present situations, or a possible explanation of what already happened. The polite form is かもしれません . Casual speech sometimes shortens it to かも . |
| [kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:en](../SOURCES.md#source-597077c574ef9f0968ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement. |
| [kotobahub:lesson_content_blocks:de0cfb83-b4ab-597d-bcb6-eeec4d6193b0:id](../SOURCES.md#source-2d65a6006fbd91f1f9f8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: The uncertain part can be negative or past. Uraian membahas n4_kamoshirenai. Isi yang ditinjau: Put the event’s negative or past form before かもしれない : 来ないかもしれない means someone might not come; 忘れたかもしれない means someone might have forgotten. 休みだったかもしれない and 静かではないかもしれない keep tense or negation inside the uncertain statement. |
| [kotobahub:lesson_content_blocks:ec07c459-90d2-55c8-8896-7604bdd00ef0:en](../SOURCES.md#source-a1acc297e3bd10ba7973) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_result_state, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_result_state, n5_existence_iru. Isi yang ditinjau: 教室の電気がついています。まだ誰かいるようです。 |
| [kotobahub:lesson_content_blocks:ec07c459-90d2-55c8-8896-7604bdd00ef0:id](../SOURCES.md#source-2f05daeb3022ada4ec37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_result_state, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_result_state, n5_existence_iru. Isi yang ditinjau: 教室の電気がついています。まだ誰かいるようです。 |
| [kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:en](../SOURCES.md#source-f46d533dda87f40d6cb4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou: An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:id](../SOURCES.md#source-0df58a1c89c3626263d5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou: An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48dcbf44-8003-584f-a02c-9cfd2b29c6d0:en](../SOURCES.md#source-19f4230f098ebc8fe98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou NI Sou NA: Use そうに before an action and そうな before a noun to describe an apparent quality.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:48dcbf44-8003-584f-a02c-9cfd2b29c6d0:id](../SOURCES.md#source-84329e9bc3a21729f6f3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou NI Sou NA: Use そうに before an action and そうな before a noun to describe an apparent quality.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:en](../SOURCES.md#source-2f8e316fac63dec13426) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:523c5488-f2f4-5514-ab83-6b2ab651f3b2:id](../SOURCES.md#source-98f894a7dd8c90392e67) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hazu_ga_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hazu GA Nai: Strongly reject a possibility based on what you know or reason; contrast this with expecting a negative event.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:en](../SOURCES.md#source-de425ad28d9b7172ffb4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:59c7fc25-9d2a-5fa8-beab-866f693bf5a1:id](../SOURCES.md#source-d50f8a7192a041093013) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_moshikashitara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 若しかしたら: perhaps; maybe; perchance. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:en](../SOURCES.md#source-7e30865381a62903b7dc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8991ba6f-64d8-5855-a543-47053d44cd3a:id](../SOURCES.md#source-0491a50d8e3436b95e10) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_tabun, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 多分: probably; likely; perhaps. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9eb4cd51-a08f-5877-816c-dae03ad78358:en](../SOURCES.md#source-638b87d7c169e4f6ab56) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You DA: An inference from evidence or a resemblance; nouns take の and na-adjectives take な before ようだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9eb4cd51-a08f-5877-816c-dae03ad78358:id](../SOURCES.md#source-3d23bd7d8986625e6972) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You DA: An inference from evidence or a resemblance; nouns take の and na-adjectives take な before ようだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:en](../SOURCES.md#source-703d480fcf662f83b8fe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1243823-82b8-50fb-8298-e21e3976d06a:id](../SOURCES.md#source-c692de6ab0c4da543378) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_maybe_context_vocab_kitto, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 屹度: surely; undoubtedly; almost certainly. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1533dc5-54c1-5fc8-aa19-76737a682df4:en](../SOURCES.md#source-7d5a5f9886a388e88eb3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Mitai: Conversational resemblance or inference; attach みたい directly to nouns and plain predicates without nonpast だ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1533dc5-54c1-5fc8-aa19-76737a682df4:id](../SOURCES.md#source-2d617d003b16975421e9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Mitai: Conversational resemblance or inference; attach みたい directly to nouns and plain predicates without nonpast だ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:en](../SOURCES.md#source-a8d1cfae16165f0520e9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Kamoshirenai: Express that something may be true; omit declarative だ after a noun or na-adjective.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f9bedc13-6b51-5301-808c-f24e30628368:id](../SOURCES.md#source-341f5d1152b8031903a3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_kamoshirenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Kamoshirenai: Express that something may be true; omit declarative だ after a noun or na-adjective.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-021/022 (v1–v4) juga membatasi klaim dari pengenalan/negasi penguasaan; kasus ini memakai kebingungan bentuk yang berbeda. Pola penalaran penolakan klaim serupa, sehingga jangan mengklaim independensi dari kemiripan template saja. Family lesson-family:becoming-seeming-and-looking+guessing-probability-and-uncertainty tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-107 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
