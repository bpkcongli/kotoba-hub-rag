# main-116 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/en.

Family: lesson-family:preparation-result-state-and-movement. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan persiapan te oku didukung; inferensi lama mastery te aru telah ditarik. Keadaan hasil tetap weak target, tidak otomatis diwarisi dari satu bab.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_teoku",
        "title": "Teoku",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_tearu",
        "title": "Tearu",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tearu"
    ],
    "masteredSkillCodes": [
      "n4_teoku"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_tearu",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000232"
  },
  "note": "I help prepare a classroom before an event. I can use te oku for arranging chairs or preparing handouts in advance. Next morning I want to describe the room as we find it, with chairs arranged and handouts placed on the desk, but I repeat the preparation sentence instead of te aru. I once thought te oku implied mastery of te aru; I withdraw that conclusion. Review the resulting state first and use preparation actions only as background. The event details and objects do not add independent grammar claims. I want accuracy at the basic level for the weak pattern."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan persiapan te oku didukung; inferensi lama mastery te aru telah ditarik. Keadaan hasil tetap weak target, tidak otomatis diwarisi dari satu bab.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_teoku"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

46 sumber dari 4 chunk eligible; 24 gain positif dan 22 gain 0. V1: 4 judgment; v2: 46. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Transitive verbて + あります 地図が貼ってあります | Transitive verbて + ある 地図が貼ってある Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson preparation-result-state-and-movement; checksum 5a71b240d5b36f31d304f1c0bd386c270ecc325fd5cdf52742ba9d2b367eca0c. [Katalog sumber](../SOURCES.md#source-9e596c8fe8f1b41b4beb).

```json
{
  "skillCode": "n4_tearu",
  "ALL": null,
  "POLITE": "<p>Transitive verbて + あります<br>地図が貼ってあります</p>",
  "STANDARD": "<p>Transitive verbて + ある<br>地図が貼ってある</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Aturan bentuk untuk n4_tearu: Transitive verbて + あります 地図が貼ってあります Transitive verbて + ある 地図が貼ってある

Sumber ID, lesson preparation-result-state-and-movement; checksum 64ef0b19abbf4b7758aa190da92127372e0996a64c9d16550372fc5077202bd4. [Katalog sumber](../SOURCES.md#source-a0c6e8ad3463ab112b9d).

```json
{
  "skillCode": "n4_tearu",
  "ALL": null,
  "POLITE": "<p>Kata kerja transitif bentuk te + あります<br>地図が貼ってあります</p>",
  "STANDARD": "<p>Kata kerja transitif bentuk te + ある<br>地図が貼ってある</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verbて + おきます 読んでおきます | Verbて + おく 読む → 読んでおく Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson preparation-result-state-and-movement; checksum 6b4d654cd0a404615db00a9e330c76322bc0314559547ece019e5d2d0a7df618. [Katalog sumber](../SOURCES.md#source-10fe0d6aba4c542ffa71).

```json
{
  "skillCode": "n4_teoku",
  "ALL": null,
  "POLITE": "<p>Verbて + おきます<br>読んでおきます</p>",
  "STANDARD": "<p>Verbて + おく<br>読む → 読んでおく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく

Sumber ID, lesson preparation-result-state-and-movement; checksum 688775cd576853c1ea51491eca74612a338173116a50bd2b93d1de5d44551abd. [Katalog sumber](../SOURCES.md#source-d5401d53c70246839db0).

```json
{
  "skillCode": "n4_teoku",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk te + おきます<br>読んでおきます</p>",
  "STANDARD": "<p>Kata kerja bentuk te + おく<br>読む → 読んでおく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。

Sumber EN, lesson preparation-result-state-and-movement; checksum 8ed0825e219bb222fb6aeacead13878b4c02fa55187f46d0d727873b29b5f0d6. [Katalog sumber](../SOURCES.md#source-8b890962014ec564cfc0).

```json
{
  "japaneseSentence": "<p>まだ使うので、電気はつけておいてください。</p>",
  "translation": "<p>We will still need the light, so please leave it on.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。

Sumber ID, lesson preparation-result-state-and-movement; checksum 10d614dd2be0446ad9840c51a24f186dae1b83fd602d6bf4f3415a718319a219. [Katalog sumber](../SOURCES.md#source-0f3f71deab9c993fe632).

```json
{
  "japaneseSentence": "<p>まだ使うので、電気はつけておいてください。</p>",
  "translation": "<p>Lampunya masih diperlukan, jadi tolong biarkan menyala.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。

Sumber EN, lesson preparation-result-state-and-movement; checksum 701ca12493e2e62fa32914a3dc97430b7f639996e7ad31c2e7d081b1fce47da2. [Katalog sumber](../SOURCES.md#source-307fe35b0d4e8dbc8ee3).

```json
{
  "japaneseSentence": "<p>会議の前に資料を読んでおきます。</p>",
  "translation": "<p>I will read the materials before the meeting so I am prepared.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。

Sumber ID, lesson preparation-result-state-and-movement; checksum e62ed91f72c5882063c3bc28a99181cc1dca0b648c7972b0331dadd1fd7da6ac. [Katalog sumber](../SOURCES.md#source-c2406c861cbcd1c1b240).

```json
{
  "japaneseSentence": "<p>会議の前に資料を読んでおきます。</p>",
  "translation": "<p>Saya akan membaca materinya sebelum rapat agar siap.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて.

Sumber EN, lesson preparation-result-state-and-movement; checksum 7093451e72db57128d526d0b1dafc92aad2f389bf02e93d26fc0fa23419502d1. [Katalog sumber](../SOURCES.md#source-c858236d069fe61a40f2).

```json
{
  "body": "<p>In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて.</p>",
  "title": "Casual contractions"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて.

Sumber ID, lesson preparation-result-state-and-movement; checksum 5dd6d2921f24a13b57dec927e6c521fb2b148de57a0a6b839097de71cb59515b. [Katalog sumber](../SOURCES.md#source-171b15cee48c9addc154).

```json
{
  "body": "<p>Dalam percakapan santai, ておく menjadi とく dan でおく menjadi どく: 買っておく → 買っとく; 読んでおく → 読んどく. Gunakan bentuk lengkap dalam situasi formal. Permintaan 置いておいて dapat menjadi 置いといて.</p>",
  "title": "Bentuk singkat dalam percakapan santai"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。

Sumber EN, lesson preparation-result-state-and-movement; checksum 4f60b978bf00e8ea6ee04cf5a0a689b0bbedddda969b93d549c4a8e8e994383e. [Katalog sumber](../SOURCES.md#source-dde32c9f124635e20723).

```json
{
  "japaneseSentence": "<p>会議室には、いすが十脚並べてあります。</p>",
  "translation": "<p>Ten chairs have been arranged in the meeting room and are ready.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。

Sumber ID, lesson preparation-result-state-and-movement; checksum 855e5359f2c4d060d4647b10e0b535ab9efd978383d10d44b551455b793dc3de. [Katalog sumber](../SOURCES.md#source-2429b5043fb169d9bdcf).

```json
{
  "japaneseSentence": "<p>会議室には、いすが十脚並べてあります。</p>",
  "translation": "<p>Sepuluh kursi sudah ditata di ruang rapat dan kini siap digunakan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。

Sumber EN, lesson preparation-result-state-and-movement; checksum 4bec9993c2b94fdeb42ccfaad24384610bd827a225dc5d141a8f2bdcd43da626. [Katalog sumber](../SOURCES.md#source-4e92874e1c28ec8bceb9).

```json
{
  "japaneseSentence": "<p>入口に地図が貼ってあります。</p>",
  "translation": "<p>A map has been put up at the entrance and is there now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。

Sumber ID, lesson preparation-result-state-and-movement; checksum c46faa71435e3a0475d9412a5d4ca703cc7aca46178bb81a0f9e5c8fec0c8b93. [Katalog sumber](../SOURCES.md#source-8cf3d795339826b28abf).

```json
{
  "japaneseSentence": "<p>入口に地図が貼ってあります。</p>",
  "translation": "<p>Peta sudah ditempel di pintu masuk dan masih terpasang di sana.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku, n4_tearu: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber EN, lesson preparation-result-state-and-movement; checksum 023c1d84ca232e4bf4d0ff87720be6585d8e4a7930f816b74ae435158f5d1136. [Katalog sumber](../SOURCES.md#source-7a3feece04092a861a5a).

```json
{
  "body": "<p>Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.</p>",
  "title": "Prepare, describe a result, and follow a change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku, n4_tearu: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber ID, lesson preparation-result-state-and-movement; checksum 33933b7d8863886950174163772bc407b1c02364ccd03f79ddacea0375400c41. [Katalog sumber](../SOURCES.md#source-815ccc575e674a252d66).

```json
{
  "body": "<p>Bahasa Jepang membedakan tindakan persiapan, keadaan hasil tindakan yang disengaja, serta gerakan atau perubahan dari suatu titik acuan. Bandingkan tindakan seseorang dengan hal yang sudah siap.</p>",
  "title": "Bersiap, menjelaskan hasil, dan mengikuti perubahan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan tindakan untuk keperluan nanti atau sengaja membiarkan suatu keadaan. Teks Do something for later: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson preparation-result-state-and-movement; checksum be37575bf6b2e143d86522dd55dea9ebff2e23c8d1ece12ff5e0ad798d0743ab. [Katalog sumber](../SOURCES.md#source-51f0fd86f39d9cd43e36).

```json
{
  "body": "<p>Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation.</p>",
  "title": "Do something for later"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation.

Sumber ID, lesson preparation-result-state-and-movement; checksum 269a8368a4363884f83f01d6b7befe6e65c832a2c9c3a7303180431612765b88. [Katalog sumber](../SOURCES.md#source-a9dbf97667b298536833).

```json
{
  "body": "<p>Gunakan bentuk te + おく untuk melakukan sesuatu demi keperluan nanti. Pola ini juga menyatakan sengaja membiarkan sesuatu dalam keadaan semula. Tujuannya dapat disebutkan atau dipahami dari situasi.</p>",
  "title": "Melakukan sesuatu untuk nanti"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan keadaan hasil tindakan disengaja dan membatasi penggantian ている dengan てある. Teks What is already in place: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson preparation-result-state-and-movement; checksum a048cc1d3c635bd1cf44f803a7c7fd538f23a562dcd3d8e0ebb1247a0c39517a. [Katalog sumber](../SOURCES.md#source-075a3f83e97b229d6137).

```json
{
  "body": "<p>Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter.</p>",
  "title": "What is already in place"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: What is already in place. Uraian membahas n4_tearu, n5_te_iru_result_state. Isi yang ditinjau: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter.

Sumber ID, lesson preparation-result-state-and-movement; checksum 23ed871c33699c909ecb0f0f43254497f0ee39fb4d12f37d8791298d873b290c. [Katalog sumber](../SOURCES.md#source-491426d86f3009185641).

```json
{
  "body": "<p>Gunakan kata kerja transitif bentuk te + ある untuk keadaan hasil tindakan yang disengaja. Kata kerja transitif menyatakan tindakan terhadap sesuatu, seperti 貼る, menempelkan sesuatu. が menyoroti keadaan hasil; を juga dapat dipakai saat menjelaskan persiapan. Jangan mengganti semua ている dengan てある: tindakan disengaja dan hasilnya yang masih ada perlu diperhatikan.</p>",
  "title": "Keadaan hasil yang masih ada"
}
```

##### Gain 2: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Do something in preparation for later, or leave a state as it is, using the te-form + おく. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson preparation-result-state-and-movement; checksum c8871561ba22342951a5db812170e6f9640ad9a14cdf057bf79adc90fcb57bb9. [Katalog sumber](../SOURCES.md#source-f24a06793eb8db66a9d0).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teoku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teoku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Teoku",
    "description": "Practice the teoku pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Do something in preparation for later, or leave a state as it is, using the te-form + おく."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_teoku: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson preparation-result-state-and-movement; checksum e745d201382d3bb689d667b2b0fd7be70a0594e2ef62e67164edfc52644e2e44. [Katalog sumber](../SOURCES.md#source-ea125da859ce54fbbbf5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teoku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teoku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Persiapan dengan ておく",
    "description": "Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく.",
    "grammar": {
      "meaning": "Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson preparation-result-state-and-movement; checksum d29f80d5aa27c849994017bd47ae652783db1a6f24c4dce6c76d3575384e4d7b. [Katalog sumber](../SOURCES.md#source-026933232d4d74a61cfc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tearu",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tearu"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tearu",
    "description": "Practice the tearu pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a state resulting from an intentional action using a transitive verb in the te-form + ある."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_tearu: Definisi skill Tearu: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson preparation-result-state-and-movement; checksum 640ae0aa5a399450fcfc78e5c5b0f62283204aa767ad8d5254cb237ad824996e. [Katalog sumber](../SOURCES.md#source-cbb7bfcd66c2233243af).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tearu",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tearu"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Keadaan Hasil dengan てある",
    "description": "Menjelaskan keadaan hasil tindakan yang disengaja dengan kata kerja transitif bentuk te + ある.",
    "grammar": {
      "meaning": "Menjelaskan keadaan hasil tindakan yang disengaja dengan kata kerja transitif bentuk te + ある."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:en](../SOURCES.md#source-5ce9e11eaca5fa8e7bdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた |
| [kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:id](../SOURCES.md#source-e7bd341f01668da40fa1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:en](../SOURCES.md#source-c04fb57bc6a245cfd82e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。 |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:id](../SOURCES.md#source-cdd7c75b1e8bd1fba266) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。 |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:en](../SOURCES.md#source-91822433f54455318141) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。 |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:id](../SOURCES.md#source-431460a6acf7867cbed8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。 |
| [kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:en](../SOURCES.md#source-acd91d004cd48389c673) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。 |
| [kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:id](../SOURCES.md#source-feba7cd6ac9b6004f346) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。 |
| [kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:en](../SOURCES.md#source-d801d226483115b5f849) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく |
| [kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:id](../SOURCES.md#source-d1730da539c52ec19544) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく |
| [kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:en](../SOURCES.md#source-349872d052856ea5e2bf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。 |
| [kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:id](../SOURCES.md#source-c596071413afc0b84e92) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。 |
| [kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:en](../SOURCES.md#source-6b89832e8095f31317bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away. |
| [kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:id](../SOURCES.md#source-27b54fc4995c4ce5c52d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away. |
| [kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:en](../SOURCES.md#source-ef53176dda0c4b645d03) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。 |
| [kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:id](../SOURCES.md#source-f0c7637effac051e8156) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。 |
| [kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:en](../SOURCES.md#source-83e55f612c9a039c3f02) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now. |
| [kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:id](../SOURCES.md#source-fbf8d697219e1e1c17eb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now. |
| [kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:en](../SOURCES.md#source-91591bfb6855711a16ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:id](../SOURCES.md#source-04cf65cc97add076ccb9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:en](../SOURCES.md#source-157fc5a4c59b803cfd5a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:id](../SOURCES.md#source-8efde280838e4e548025) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_teoku",
        "title": "Teoku",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_tearu",
        "title": "Tearu",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tearu"
    ],
    "masteredSkillCodes": [
      "n4_teoku"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_tearu",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000233"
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
    "Kemampuan persiapan te oku didukung; inferensi lama mastery te aru telah ditarik. Keadaan hasil tetap weak target, tidak otomatis diwarisi dari satu bab.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "preparation-result-state-and-movement"
    ],
    "target_skill_codes": [
      "n4_tearu"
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

46 sumber dari 4 chunk eligible; 24 gain positif dan 22 gain 0. V1: 4 judgment; v2: 46. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Transitive verbて + あります 地図が貼ってあります | Transitive verbて + ある 地図が貼ってある Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson preparation-result-state-and-movement; checksum 5a71b240d5b36f31d304f1c0bd386c270ecc325fd5cdf52742ba9d2b367eca0c. [Katalog sumber](../SOURCES.md#source-9e596c8fe8f1b41b4beb).

```json
{
  "skillCode": "n4_tearu",
  "ALL": null,
  "POLITE": "<p>Transitive verbて + あります<br>地図が貼ってあります</p>",
  "STANDARD": "<p>Transitive verbて + ある<br>地図が貼ってある</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Aturan bentuk untuk n4_tearu: Transitive verbて + あります 地図が貼ってあります Transitive verbて + ある 地図が貼ってある

Sumber ID, lesson preparation-result-state-and-movement; checksum 64ef0b19abbf4b7758aa190da92127372e0996a64c9d16550372fc5077202bd4. [Katalog sumber](../SOURCES.md#source-a0c6e8ad3463ab112b9d).

```json
{
  "skillCode": "n4_tearu",
  "ALL": null,
  "POLITE": "<p>Kata kerja transitif bentuk te + あります<br>地図が貼ってあります</p>",
  "STANDARD": "<p>Kata kerja transitif bentuk te + ある<br>地図が貼ってある</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verbて + おきます 読んでおきます | Verbて + おく 読む → 読んでおく Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson preparation-result-state-and-movement; checksum 6b4d654cd0a404615db00a9e330c76322bc0314559547ece019e5d2d0a7df618. [Katalog sumber](../SOURCES.md#source-10fe0d6aba4c542ffa71).

```json
{
  "skillCode": "n4_teoku",
  "ALL": null,
  "POLITE": "<p>Verbて + おきます<br>読んでおきます</p>",
  "STANDARD": "<p>Verbて + おく<br>読む → 読んでおく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく

Sumber ID, lesson preparation-result-state-and-movement; checksum 688775cd576853c1ea51491eca74612a338173116a50bd2b93d1de5d44551abd. [Katalog sumber](../SOURCES.md#source-d5401d53c70246839db0).

```json
{
  "skillCode": "n4_teoku",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk te + おきます<br>読んでおきます</p>",
  "STANDARD": "<p>Kata kerja bentuk te + おく<br>読む → 読んでおく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。

Sumber EN, lesson preparation-result-state-and-movement; checksum 8ed0825e219bb222fb6aeacead13878b4c02fa55187f46d0d727873b29b5f0d6. [Katalog sumber](../SOURCES.md#source-8b890962014ec564cfc0).

```json
{
  "japaneseSentence": "<p>まだ使うので、電気はつけておいてください。</p>",
  "translation": "<p>We will still need the light, so please leave it on.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。

Sumber ID, lesson preparation-result-state-and-movement; checksum 10d614dd2be0446ad9840c51a24f186dae1b83fd602d6bf4f3415a718319a219. [Katalog sumber](../SOURCES.md#source-0f3f71deab9c993fe632).

```json
{
  "japaneseSentence": "<p>まだ使うので、電気はつけておいてください。</p>",
  "translation": "<p>Lampunya masih diperlukan, jadi tolong biarkan menyala.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。

Sumber EN, lesson preparation-result-state-and-movement; checksum 701ca12493e2e62fa32914a3dc97430b7f639996e7ad31c2e7d081b1fce47da2. [Katalog sumber](../SOURCES.md#source-307fe35b0d4e8dbc8ee3).

```json
{
  "japaneseSentence": "<p>会議の前に資料を読んでおきます。</p>",
  "translation": "<p>I will read the materials before the meeting so I am prepared.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。

Sumber ID, lesson preparation-result-state-and-movement; checksum e62ed91f72c5882063c3bc28a99181cc1dca0b648c7972b0331dadd1fd7da6ac. [Katalog sumber](../SOURCES.md#source-c2406c861cbcd1c1b240).

```json
{
  "japaneseSentence": "<p>会議の前に資料を読んでおきます。</p>",
  "translation": "<p>Saya akan membaca materinya sebelum rapat agar siap.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて.

Sumber EN, lesson preparation-result-state-and-movement; checksum 7093451e72db57128d526d0b1dafc92aad2f389bf02e93d26fc0fa23419502d1. [Katalog sumber](../SOURCES.md#source-c858236d069fe61a40f2).

```json
{
  "body": "<p>In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて.</p>",
  "title": "Casual contractions"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて.

Sumber ID, lesson preparation-result-state-and-movement; checksum 5dd6d2921f24a13b57dec927e6c521fb2b148de57a0a6b839097de71cb59515b. [Katalog sumber](../SOURCES.md#source-171b15cee48c9addc154).

```json
{
  "body": "<p>Dalam percakapan santai, ておく menjadi とく dan でおく menjadi どく: 買っておく → 買っとく; 読んでおく → 読んどく. Gunakan bentuk lengkap dalam situasi formal. Permintaan 置いておいて dapat menjadi 置いといて.</p>",
  "title": "Bentuk singkat dalam percakapan santai"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。

Sumber EN, lesson preparation-result-state-and-movement; checksum 4f60b978bf00e8ea6ee04cf5a0a689b0bbedddda969b93d549c4a8e8e994383e. [Katalog sumber](../SOURCES.md#source-dde32c9f124635e20723).

```json
{
  "japaneseSentence": "<p>会議室には、いすが十脚並べてあります。</p>",
  "translation": "<p>Ten chairs have been arranged in the meeting room and are ready.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。

Sumber ID, lesson preparation-result-state-and-movement; checksum 855e5359f2c4d060d4647b10e0b535ab9efd978383d10d44b551455b793dc3de. [Katalog sumber](../SOURCES.md#source-2429b5043fb169d9bdcf).

```json
{
  "japaneseSentence": "<p>会議室には、いすが十脚並べてあります。</p>",
  "translation": "<p>Sepuluh kursi sudah ditata di ruang rapat dan kini siap digunakan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。

Sumber EN, lesson preparation-result-state-and-movement; checksum 4bec9993c2b94fdeb42ccfaad24384610bd827a225dc5d141a8f2bdcd43da626. [Katalog sumber](../SOURCES.md#source-4e92874e1c28ec8bceb9).

```json
{
  "japaneseSentence": "<p>入口に地図が貼ってあります。</p>",
  "translation": "<p>A map has been put up at the entrance and is there now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。

Sumber ID, lesson preparation-result-state-and-movement; checksum c46faa71435e3a0475d9412a5d4ca703cc7aca46178bb81a0f9e5c8fec0c8b93. [Katalog sumber](../SOURCES.md#source-8cf3d795339826b28abf).

```json
{
  "japaneseSentence": "<p>入口に地図が貼ってあります。</p>",
  "translation": "<p>Peta sudah ditempel di pintu masuk dan masih terpasang di sana.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku, n4_tearu: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber EN, lesson preparation-result-state-and-movement; checksum 023c1d84ca232e4bf4d0ff87720be6585d8e4a7930f816b74ae435158f5d1136. [Katalog sumber](../SOURCES.md#source-7a3feece04092a861a5a).

```json
{
  "body": "<p>Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.</p>",
  "title": "Prepare, describe a result, and follow a change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku, n4_tearu: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber ID, lesson preparation-result-state-and-movement; checksum 33933b7d8863886950174163772bc407b1c02364ccd03f79ddacea0375400c41. [Katalog sumber](../SOURCES.md#source-815ccc575e674a252d66).

```json
{
  "body": "<p>Bahasa Jepang membedakan tindakan persiapan, keadaan hasil tindakan yang disengaja, serta gerakan atau perubahan dari suatu titik acuan. Bandingkan tindakan seseorang dengan hal yang sudah siap.</p>",
  "title": "Bersiap, menjelaskan hasil, dan mengikuti perubahan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan tindakan untuk keperluan nanti atau sengaja membiarkan suatu keadaan. Teks Do something for later: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson preparation-result-state-and-movement; checksum be37575bf6b2e143d86522dd55dea9ebff2e23c8d1ece12ff5e0ad798d0743ab. [Katalog sumber](../SOURCES.md#source-51f0fd86f39d9cd43e36).

```json
{
  "body": "<p>Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation.</p>",
  "title": "Do something for later"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teoku: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation.

Sumber ID, lesson preparation-result-state-and-movement; checksum 269a8368a4363884f83f01d6b7befe6e65c832a2c9c3a7303180431612765b88. [Katalog sumber](../SOURCES.md#source-a9dbf97667b298536833).

```json
{
  "body": "<p>Gunakan bentuk te + おく untuk melakukan sesuatu demi keperluan nanti. Pola ini juga menyatakan sengaja membiarkan sesuatu dalam keadaan semula. Tujuannya dapat disebutkan atau dipahami dari situasi.</p>",
  "title": "Melakukan sesuatu untuk nanti"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan keadaan hasil tindakan disengaja dan membatasi penggantian ている dengan てある. Teks What is already in place: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson preparation-result-state-and-movement; checksum a048cc1d3c635bd1cf44f803a7c7fd538f23a562dcd3d8e0ebb1247a0c39517a. [Katalog sumber](../SOURCES.md#source-075a3f83e97b229d6137).

```json
{
  "body": "<p>Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter.</p>",
  "title": "What is already in place"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: What is already in place. Uraian membahas n4_tearu, n5_te_iru_result_state. Isi yang ditinjau: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter.

Sumber ID, lesson preparation-result-state-and-movement; checksum 23ed871c33699c909ecb0f0f43254497f0ee39fb4d12f37d8791298d873b290c. [Katalog sumber](../SOURCES.md#source-491426d86f3009185641).

```json
{
  "body": "<p>Gunakan kata kerja transitif bentuk te + ある untuk keadaan hasil tindakan yang disengaja. Kata kerja transitif menyatakan tindakan terhadap sesuatu, seperti 貼る, menempelkan sesuatu. が menyoroti keadaan hasil; を juga dapat dipakai saat menjelaskan persiapan. Jangan mengganti semua ている dengan てある: tindakan disengaja dan hasilnya yang masih ada perlu diperhatikan.</p>",
  "title": "Keadaan hasil yang masih ada"
}
```

##### Gain 1: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Do something in preparation for later, or leave a state as it is, using the te-form + おく. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson preparation-result-state-and-movement; checksum c8871561ba22342951a5db812170e6f9640ad9a14cdf057bf79adc90fcb57bb9. [Katalog sumber](../SOURCES.md#source-f24a06793eb8db66a9d0).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teoku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teoku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Teoku",
    "description": "Practice the teoku pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Do something in preparation for later, or leave a state as it is, using the te-form + おく."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_teoku menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson preparation-result-state-and-movement; checksum e745d201382d3bb689d667b2b0fd7be70a0594e2ef62e67164edfc52644e2e44. [Katalog sumber](../SOURCES.md#source-ea125da859ce54fbbbf5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teoku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teoku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Persiapan dengan ておく",
    "description": "Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく.",
    "grammar": {
      "meaning": "Melakukan sesuatu sebagai persiapan untuk nanti, atau membiarkan keadaan tetap seperti semula, dengan bentuk te + おく."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson preparation-result-state-and-movement; checksum d29f80d5aa27c849994017bd47ae652783db1a6f24c4dce6c76d3575384e4d7b. [Katalog sumber](../SOURCES.md#source-026933232d4d74a61cfc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tearu",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tearu"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tearu",
    "description": "Practice the tearu pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a state resulting from an intentional action using a transitive verb in the te-form + ある."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_tearu: Definisi skill Tearu: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson preparation-result-state-and-movement; checksum 640ae0aa5a399450fcfc78e5c5b0f62283204aa767ad8d5254cb237ad824996e. [Katalog sumber](../SOURCES.md#source-cbb7bfcd66c2233243af).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tearu",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tearu"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Keadaan Hasil dengan てある",
    "description": "Menjelaskan keadaan hasil tindakan yang disengaja dengan kata kerja transitif bentuk te + ある.",
    "grammar": {
      "meaning": "Menjelaskan keadaan hasil tindakan yang disengaja dengan kata kerja transitif bentuk te + ある."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:en](../SOURCES.md#source-5ce9e11eaca5fa8e7bdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた |
| [kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:id](../SOURCES.md#source-e7bd341f01668da40fa1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:en](../SOURCES.md#source-c04fb57bc6a245cfd82e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。 |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:id](../SOURCES.md#source-cdd7c75b1e8bd1fba266) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。 |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:en](../SOURCES.md#source-91822433f54455318141) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。 |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:id](../SOURCES.md#source-431460a6acf7867cbed8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。 |
| [kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:en](../SOURCES.md#source-acd91d004cd48389c673) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。 |
| [kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:id](../SOURCES.md#source-feba7cd6ac9b6004f346) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。 |
| [kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:en](../SOURCES.md#source-d801d226483115b5f849) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく |
| [kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:id](../SOURCES.md#source-d1730da539c52ec19544) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく |
| [kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:en](../SOURCES.md#source-349872d052856ea5e2bf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。 |
| [kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:id](../SOURCES.md#source-c596071413afc0b84e92) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。 |
| [kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:en](../SOURCES.md#source-6b89832e8095f31317bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away. |
| [kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:id](../SOURCES.md#source-27b54fc4995c4ce5c52d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away. |
| [kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:en](../SOURCES.md#source-ef53176dda0c4b645d03) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。 |
| [kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:id](../SOURCES.md#source-f0c7637effac051e8156) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。 |
| [kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:en](../SOURCES.md#source-83e55f612c9a039c3f02) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now. |
| [kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:id](../SOURCES.md#source-fbf8d697219e1e1c17eb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now. |
| [kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:en](../SOURCES.md#source-91591bfb6855711a16ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:id](../SOURCES.md#source-04cf65cc97add076ccb9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:en](../SOURCES.md#source-157fc5a4c59b803cfd5a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:id](../SOURCES.md#source-8efde280838e4e548025) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:preparation-result-state-and-movement tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-116 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
