# main-103 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Family: lesson-family:ongoing-state-and-sequencing. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Kemampuan belum pasti atau hafalan tidak membuktikan penguasaan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Keraguan terhadap kedua fungsi ている dan ketergantungan catatan menolak klaim positif; fokus progressive/result state sesuai weak snapshot.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_iru_progressive",
        "title": "TE Iru Progressive",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "title": "TE Iru Result State",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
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
    "requestId": "91000000-0000-4000-8000-000000000206"
  },
  "note": "I thought te iru always meant an action happening now. A sentence about wearing glasses made me doubt that. I cannot confidently explain either use without notes."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Keraguan terhadap kedua fungsi ている dan ketergantungan catatan menolak klaim positif; fokus progressive/result state sesuai weak snapshot.",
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

34 sumber dari 5 chunk eligible; 18 gain positif dan 16 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 56a3321f0b4328b253e36640635ae8825469dac49a1eb86ecf70fcc73f88e5fd. [Katalog sumber](../SOURCES.md#source-fe9e7a7ac5ba76fb9a12).

```json
{
  "japaneseSentence": "<p>さっき窓が開きました。今も開いています。</p>",
  "translation": "<p>The window opened a little while ago. It is still open now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7c1d3b8514bc0c6f6fd4e7d7944e1728efd010d88d21b33097d6e059c5580f4b. [Katalog sumber](../SOURCES.md#source-048489bcc70f8cb169c8).

```json
{
  "japaneseSentence": "<p>さっき窓が開きました。今も開いています。</p>",
  "translation": "<p>Jendela terbuka tadi. Sekarang masih terbuka.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 8819dba3bc6bc3d8c3c04e4ad91879deca44c4061cfcadc2abc7afdfec67ca55. [Katalog sumber](../SOURCES.md#source-869a8f9cbf04a4a15542).

```json
{
  "japaneseSentence": "<p>今、姉は部屋で本を読んでいます。</p>",
  "translation": "<p>My older sister is reading a book in her room now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 784689a7a559186bcd3028804753f68a022248a4a67087b118c2fb7fe8db86ea. [Katalog sumber](../SOURCES.md#source-1b8123f37ba6600c8947).

```json
{
  "japaneseSentence": "<p>今、姉は部屋で本を読んでいます。</p>",
  "translation": "<p>Kakak perempuan saya sedang membaca buku di kamarnya sekarang.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan keadaan yang masih bertahan setelah perubahan; 窓が開いています tidak selalu bermakna sedang membuka. Teks A change has happened; its result remains: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 0918deea9714d52f80a606344d8696d23c1c87dd820eeff972d3130758cef032. [Katalog sumber](../SOURCES.md#source-eca41f616d001107a0e0).

```json
{
  "body": "<p>With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress.</p>",
  "title": "A change has happened; its result remains"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 38c498e704aaf7064daa85ebe9ddabcbaaca6066f6bbf9941db45195f69e82fc. [Katalog sumber](../SOURCES.md#source-f6777b26f794468f1cb8).

```json
{
  "body": "<p>Dengan kata kerja perubahan, ている sering menggambarkan keadaan setelah perubahan itu terjadi. 窓が開いています dapat berarti jendelanya terbuka: jendela telah terbuka dan keadaan itu masih bertahan. 結婚しています biasanya berarti “sudah menikah”, bukan “sedang melangsungkan pernikahan”. Konteks menentukan maknanya; jangan menerjemahkan setiap ている sebagai tindakan yang sedang berlangsung.</p>",
  "title": "Perubahan sudah terjadi; hasilnya masih bertahan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + います : 開いています; 結婚しています. | Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 81dd6411d61829c52f6f88ec28cbc48aef5cf1a0c2b4e875c2dbba679bc81f78. [Katalog sumber](../SOURCES.md#source-32c8377962cb1aabafc5).

```json
{
  "skillCode": "n5_te_iru_result_state",
  "ALL": null,
  "POLITE": "<p>Verb te-form + <strong>います</strong>: 開いています; 結婚しています.</p>",
  "STANDARD": "<p>Verb of change in the te-form + <strong>いる</strong>: 開く → 開いている; 結婚する → 結婚している.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 98bebbeabe83ad4f34d49d47fa7442e9ee7a6cc89466d72c85a2dfe9c142ab6f. [Katalog sumber](../SOURCES.md#source-b85ec386417480d6d76a).

```json
{
  "skillCode": "n5_te_iru_result_state",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + <strong>います</strong>: 開いています; 結婚しています.</p>",
  "STANDARD": "<p>Kata kerja perubahan dalam bentuk te + <strong>いる</strong>: 開く → 開いている; 結婚する → 結婚している.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive, n5_te_iru_result_state: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 018245ecb131bfeef6f13330c40d3d093a0bfa47c64c086006244a3b0d0aaa82. [Katalog sumber](../SOURCES.md#source-a8bc3cf27ab9a5206151).

```json
{
  "body": "<p><strong>Verb te-form + いる</strong> can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use <strong>てから</strong> to make the order of two actions clear: first do one action, then do the next.</p>",
  "title": "What is happening, what continues, and what comes next"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive, n5_te_iru_result_state: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7d0501f84126fc0e5e99fcf643b7d50953a4da90b008ee8d52b062ecceafc7c4. [Katalog sumber](../SOURCES.md#source-f58fbc6b48dded67fcda).

```json
{
  "body": "<p><strong>Bentuk te kata kerja + いる</strong> dapat menggambarkan tindakan yang sedang terjadi, kegiatan berulang, atau keadaan yang bertahan setelah suatu perubahan. Perhatikan kata kerja dan situasinya. Bentuk ini saja tidak berarti “saat ini”. Gunakan <strong>てから</strong> untuk memperjelas urutan dua tindakan: lakukan tindakan pertama, lalu tindakan berikutnya.</p>",
  "title": "Apa yang sedang terjadi, apa yang tetap berlangsung, dan apa yang terjadi berikutnya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kegiatan berlangsung, perubahan tense/negasi, dan peran konteks waktu. Teks An action in progress: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 9d573192036ac97a0eb7006a8fd9025a3ffb94a7431da8fab917c8b4c8e61409. [Katalog sumber](../SOURCES.md#source-31022109ed30aded4a5b).

```json
{
  "body": "<p>For an action that takes time, add <strong>いる</strong> to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form.</p>",
  "title": "An action in progress"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form.

Sumber ID, lesson ongoing-state-and-sequencing; checksum ce545a11800dcff159019b1ab47b8520ecb1e30558aab3587d8b6e52d7929d8b. [Katalog sumber](../SOURCES.md#source-43568909fd28e4ffe856).

```json
{
  "body": "<p>Untuk tindakan yang berlangsung selama suatu waktu, tambahkan <strong>いる</strong> pada bentuk te: 読む → 読んでいる. 今 dan pertanyaan tentang kegiatan seseorang membantu menunjukkan bahwa tindakan sedang terjadi. Ubah いる di akhir untuk menyatakan waktu, kesopanan, atau negasi: 読んでいます, 読んでいません, 読んでいました. Dalam percakapan santai, い sering dihilangkan, seperti 読んでる; latihan di sini memakai bentuk lengkap.</p>",
  "title": "Tindakan yang sedang berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. | Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 62c5ad55edc7607770428d76c3e60d23d656751c2e5486dbc990a8e753e5a9ed. [Katalog sumber](../SOURCES.md#source-3b18ffb609d0ff6d100d).

```json
{
  "skillCode": "n5_te_iru_progressive",
  "ALL": null,
  "POLITE": "<p>Verb te-form + <strong>います</strong>. Negative: 読んでいません; past: 読んでいました.</p>",
  "STANDARD": "<p>Verb te-form + <strong>いる</strong>. 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた.

Sumber ID, lesson ongoing-state-and-sequencing; checksum b843eeaaee0921a35fd3df3b6aed8b67055803b116f2d2c1d96b8d2962b83c64. [Katalog sumber](../SOURCES.md#source-f0e582bf24998e0c5225).

```json
{
  "skillCode": "n5_te_iru_progressive",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + <strong>います</strong>. Negatif: 読んでいません; lampau: 読んでいました.</p>",
  "STANDARD": "<p>Bentuk te kata kerja + <strong>いる</strong>. 今、本を読んでいる。 Negatif: 読んでいない; lampau: 読んでいた.</p>"
}
```

##### Gain 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use verb te-form + いる for an action in progress when the verb and context support that meaning. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ongoing-state-and-sequencing; checksum a47454cfa3617d0db44f6cfb8b338c4e7ee6bbeafaefc07605faeeacb715f8d4. [Katalog sumber](../SOURCES.md#source-bac4b0f8eb80796ffd43).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Progressive",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Progressive"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Iru Progressive",
    "description": "Use verb te-form + いる for an action in progress when the verb and context support that meaning.",
    "grammar": {
      "meaning": "Use verb te-form + いる for an action in progress when the verb and context support that meaning."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_te_iru_progressive: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 29e8a457192b093244fe5bcc3947bdd1dba897f47c5a6391f1990fadccc05203. [Katalog sumber](../SOURCES.md#source-7d2b824da9a82ed85331).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Progressive",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Progressive"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kegiatan yang berlangsung dengan ている",
    "description": "Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use verb te-form + いる with suitable change verbs for a state that continues after the change. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 1007717e399d7e5647ae2d83d4153f5193f37b0aa935522d9f46ba744ddf0cf4. [Katalog sumber](../SOURCES.md#source-153dd785e0d7cdd9d8e3).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Result State",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Result State"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Iru Result State",
    "description": "Use verb te-form + いる with suitable change verbs for a state that continues after the change.",
    "grammar": {
      "meaning": "Use verb te-form + いる with suitable change verbs for a state that continues after the change."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_te_iru_result_state: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 19a55ca04a5b57ac7494cf8d3493cde680457a0abea4ff626db394125d621bc2. [Katalog sumber](../SOURCES.md#source-3c7133c4d51aaf27cf3e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Result State",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Result State"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Keadaan hasil dengan ている",
    "description": "Gunakan bentuk te verba + いる dengan verba perubahan yang sesuai untuk keadaan yang berlanjut setelah perubahan itu.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + いる dengan verba perubahan yang sesuai untuk keadaan yang berlanjut setelah perubahan itu."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:en](../SOURCES.md#source-4943ca315cc95bf73269) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。 |
| [kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:id](../SOURCES.md#source-b8a5203ce23a1db0a276) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。 |
| [kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:en](../SOURCES.md#source-8e2f854d0dec384e7535) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから. |
| [kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:id](../SOURCES.md#source-ab7ebbf761f40c3acd09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:en](../SOURCES.md#source-c1dbe6a65d38274adf78) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:id](../SOURCES.md#source-6a643f99f4f378c56ad9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:en](../SOURCES.md#source-fc68157e1bc36b87d045) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, n5_reason_kara, bukan fungsi skill yang diperlukan pada operasi ini: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.” |
| [kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:id](../SOURCES.md#source-53d3ae09e7d7f7d9ca37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, n5_reason_kara, bukan fungsi skill yang diperlukan pada operasi ini: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.” |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:en](../SOURCES.md#source-1f0687955b2d5f6286e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:id](../SOURCES.md#source-06df61272361c753b4f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:en](../SOURCES.md#source-cc2dbaf6f32d6ad3906a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:id](../SOURCES.md#source-b1c6efa849ddbfab527e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:en](../SOURCES.md#source-aaae676394026cca75ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:id](../SOURCES.md#source-450990363ab6b0f4c9e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:en](../SOURCES.md#source-ebd539350288ee1684c0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:id](../SOURCES.md#source-c14072988cd986d7b3f4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_te_iru_progressive",
        "title": "TE Iru Progressive",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "title": "TE Iru Result State",
        "lessonSlug": "ongoing-state-and-sequencing",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_te_iru_progressive",
        "summary": "The initial profile records this skill for review."
      },
      {
        "skillCode": "n5_te_iru_result_state",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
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
    "requestId": "91000000-0000-4000-8000-000000000207"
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
    "Keraguan terhadap kedua fungsi ている dan ketergantungan catatan menolak klaim positif; fokus progressive/result state sesuai weak snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "ongoing-state-and-sequencing"
    ],
    "target_skill_codes": [
      "n5_te_iru_progressive",
      "n5_te_iru_result_state"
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

34 sumber dari 5 chunk eligible; 18 gain positif dan 16 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 56a3321f0b4328b253e36640635ae8825469dac49a1eb86ecf70fcc73f88e5fd. [Katalog sumber](../SOURCES.md#source-fe9e7a7ac5ba76fb9a12).

```json
{
  "japaneseSentence": "<p>さっき窓が開きました。今も開いています。</p>",
  "translation": "<p>The window opened a little while ago. It is still open now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:33c33398-4d57-5be0-b0ca-54a8662b5740:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: Contoh Jepang memperagakan n5_te_iru_result_state. Isi yang ditinjau: さっき窓が開きました。今も開いています。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7c1d3b8514bc0c6f6fd4e7d7944e1728efd010d88d21b33097d6e059c5580f4b. [Katalog sumber](../SOURCES.md#source-048489bcc70f8cb169c8).

```json
{
  "japaneseSentence": "<p>さっき窓が開きました。今も開いています。</p>",
  "translation": "<p>Jendela terbuka tadi. Sekarang masih terbuka.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。

Sumber EN, lesson ongoing-state-and-sequencing; checksum 8819dba3bc6bc3d8c3c04e4ad91879deca44c4061cfcadc2abc7afdfec67ca55. [Katalog sumber](../SOURCES.md#source-869a8f9cbf04a4a15542).

```json
{
  "japaneseSentence": "<p>今、姉は部屋で本を読んでいます。</p>",
  "translation": "<p>My older sister is reading a book in her room now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3e574cd5-6951-5521-88ee-63e028a7bbb2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Contoh Jepang memperagakan n5_te_iru_progressive. Isi yang ditinjau: 今、姉は部屋で本を読んでいます。

Sumber ID, lesson ongoing-state-and-sequencing; checksum 784689a7a559186bcd3028804753f68a022248a4a67087b118c2fb7fe8db86ea. [Katalog sumber](../SOURCES.md#source-1b8123f37ba6600c8947).

```json
{
  "japaneseSentence": "<p>今、姉は部屋で本を読んでいます。</p>",
  "translation": "<p>Kakak perempuan saya sedang membaca buku di kamarnya sekarang.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan keadaan yang masih bertahan setelah perubahan; 窓が開いています tidak selalu bermakna sedang membuka. Teks A change has happened; its result remains: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 0918deea9714d52f80a606344d8696d23c1c87dd820eeff972d3130758cef032. [Katalog sumber](../SOURCES.md#source-eca41f616d001107a0e0).

```json
{
  "body": "<p>With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress.</p>",
  "title": "A change has happened; its result remains"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446da38c-9f58-5c1d-9ac1-aa9c76442efb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: A change has happened; its result remains. Uraian membahas n5_te_iru_result_state. Isi yang ditinjau: With verbs of change, ている often describes the state after the change. 窓が開いています can mean the window is open: it opened, and that state remains. 結婚しています usually means “is married,” not “is in the middle of getting married.” Context matters; do not translate every ている as an action in progress.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 38c498e704aaf7064daa85ebe9ddabcbaaca6066f6bbf9941db45195f69e82fc. [Katalog sumber](../SOURCES.md#source-f6777b26f794468f1cb8).

```json
{
  "body": "<p>Dengan kata kerja perubahan, ている sering menggambarkan keadaan setelah perubahan itu terjadi. 窓が開いています dapat berarti jendelanya terbuka: jendela telah terbuka dan keadaan itu masih bertahan. 結婚しています biasanya berarti “sudah menikah”, bukan “sedang melangsungkan pernikahan”. Konteks menentukan maknanya; jangan menerjemahkan setiap ている sebagai tindakan yang sedang berlangsung.</p>",
  "title": "Perubahan sudah terjadi; hasilnya masih bertahan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + います : 開いています; 結婚しています. | Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 81dd6411d61829c52f6f88ec28cbc48aef5cf1a0c2b4e875c2dbba679bc81f78. [Katalog sumber](../SOURCES.md#source-32c8377962cb1aabafc5).

```json
{
  "skillCode": "n5_te_iru_result_state",
  "ALL": null,
  "POLITE": "<p>Verb te-form + <strong>います</strong>: 開いています; 結婚しています.</p>",
  "STANDARD": "<p>Verb of change in the te-form + <strong>いる</strong>: 開く → 開いている; 結婚する → 結婚している.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8eb9e5da-2973-51c5-9c14-d7af9c15cbdb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_result_state: Aturan bentuk untuk n5_te_iru_result_state: Verb te-form + います : 開いています; 結婚しています. Verb of change in the te-form + いる : 開く → 開いている; 結婚する → 結婚している.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 98bebbeabe83ad4f34d49d47fa7442e9ee7a6cc89466d72c85a2dfe9c142ab6f. [Katalog sumber](../SOURCES.md#source-b85ec386417480d6d76a).

```json
{
  "skillCode": "n5_te_iru_result_state",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + <strong>います</strong>: 開いています; 結婚しています.</p>",
  "STANDARD": "<p>Kata kerja perubahan dalam bentuk te + <strong>いる</strong>: 開く → 開いている; 結婚する → 結婚している.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive, n5_te_iru_result_state: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 018245ecb131bfeef6f13330c40d3d093a0bfa47c64c086006244a3b0d0aaa82. [Katalog sumber](../SOURCES.md#source-a8bc3cf27ab9a5206151).

```json
{
  "body": "<p><strong>Verb te-form + いる</strong> can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use <strong>てから</strong> to make the order of two actions clear: first do one action, then do the next.</p>",
  "title": "What is happening, what continues, and what comes next"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b6ceaf62-b66c-57c3-ab08-9fba25ec1ba0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive, n5_te_iru_result_state: What is happening, what continues, and what comes next. Uraian membahas n5_te_iru_progressive, n5_te_iru_habitual, n5_te_iru_result_state, n5_te_kara_sequence. Isi yang ditinjau: Verb te-form + いる can describe an action happening now, a repeated activity, or a state left by a change. Look at both the verb and the situation. The form alone does not mean “right now.” Use てから to make the order of two actions clear: first do one action, then do the next.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 7d0501f84126fc0e5e99fcf643b7d50953a4da90b008ee8d52b062ecceafc7c4. [Katalog sumber](../SOURCES.md#source-f58fbc6b48dded67fcda).

```json
{
  "body": "<p><strong>Bentuk te kata kerja + いる</strong> dapat menggambarkan tindakan yang sedang terjadi, kegiatan berulang, atau keadaan yang bertahan setelah suatu perubahan. Perhatikan kata kerja dan situasinya. Bentuk ini saja tidak berarti “saat ini”. Gunakan <strong>てから</strong> untuk memperjelas urutan dua tindakan: lakukan tindakan pertama, lalu tindakan berikutnya.</p>",
  "title": "Apa yang sedang terjadi, apa yang tetap berlangsung, dan apa yang terjadi berikutnya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan kegiatan berlangsung, perubahan tense/negasi, dan peran konteks waktu. Teks An action in progress: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 9d573192036ac97a0eb7006a8fd9025a3ffb94a7431da8fab917c8b4c8e61409. [Katalog sumber](../SOURCES.md#source-31022109ed30aded4a5b).

```json
{
  "body": "<p>For an action that takes time, add <strong>いる</strong> to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form.</p>",
  "title": "An action in progress"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b718698c-42bb-5b1a-8156-f77ea793e496:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: An action in progress. Uraian membahas n5_te_iru_progressive. Isi yang ditinjau: For an action that takes time, add いる to its te-form: 読む → 読んでいる. 今 and a question about what someone is doing help show the action is happening now. Change the final いる for tense, politeness, or negation: 読んでいます, 読んでいません, 読んでいました. Casual speech often drops い, as in 読んでる; the practice here uses the full form.

Sumber ID, lesson ongoing-state-and-sequencing; checksum ce545a11800dcff159019b1ab47b8520ecb1e30558aab3587d8b6e52d7929d8b. [Katalog sumber](../SOURCES.md#source-43568909fd28e4ffe856).

```json
{
  "body": "<p>Untuk tindakan yang berlangsung selama suatu waktu, tambahkan <strong>いる</strong> pada bentuk te: 読む → 読んでいる. 今 dan pertanyaan tentang kegiatan seseorang membantu menunjukkan bahwa tindakan sedang terjadi. Ubah いる di akhir untuk menyatakan waktu, kesopanan, atau negasi: 読んでいます, 読んでいません, 読んでいました. Dalam percakapan santai, い sering dihilangkan, seperti 読んでる; latihan di sini memakai bentuk lengkap.</p>",
  "title": "Tindakan yang sedang berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. | Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 62c5ad55edc7607770428d76c3e60d23d656751c2e5486dbc990a8e753e5a9ed. [Katalog sumber](../SOURCES.md#source-3b18ffb609d0ff6d100d).

```json
{
  "skillCode": "n5_te_iru_progressive",
  "ALL": null,
  "POLITE": "<p>Verb te-form + <strong>います</strong>. Negative: 読んでいません; past: 読んでいました.</p>",
  "STANDARD": "<p>Verb te-form + <strong>いる</strong>. 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c15143b2-9b14-585e-b60c-64e737539864:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_te_iru_progressive: Aturan bentuk untuk n5_te_iru_progressive: Verb te-form + います . Negative: 読んでいません; past: 読んでいました. Verb te-form + いる . 今、本を読んでいる。 Negative: 読んでいない; past: 読んでいた.

Sumber ID, lesson ongoing-state-and-sequencing; checksum b843eeaaee0921a35fd3df3b6aed8b67055803b116f2d2c1d96b8d2962b83c64. [Katalog sumber](../SOURCES.md#source-f0e582bf24998e0c5225).

```json
{
  "skillCode": "n5_te_iru_progressive",
  "ALL": null,
  "POLITE": "<p>Bentuk te kata kerja + <strong>います</strong>. Negatif: 読んでいません; lampau: 読んでいました.</p>",
  "STANDARD": "<p>Bentuk te kata kerja + <strong>いる</strong>. 今、本を読んでいる。 Negatif: 読んでいない; lampau: 読んでいた.</p>"
}
```

##### Gain 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use verb te-form + いる for an action in progress when the verb and context support that meaning. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ongoing-state-and-sequencing; checksum a47454cfa3617d0db44f6cfb8b338c4e7ee6bbeafaefc07605faeeacb715f8d4. [Katalog sumber](../SOURCES.md#source-bac4b0f8eb80796ffd43).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Progressive",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Progressive"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Iru Progressive",
    "description": "Use verb te-form + いる for an action in progress when the verb and context support that meaning.",
    "grammar": {
      "meaning": "Use verb te-form + いる for an action in progress when the verb and context support that meaning."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:6c3a92e0-5ad7-5283-bcaa-1f137774a22d:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_te_iru_progressive: Definisi skill TE Iru Progressive: Use verb te-form + いる for an action in progress when the verb and context support that meaning.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 29e8a457192b093244fe5bcc3947bdd1dba897f47c5a6391f1990fadccc05203. [Katalog sumber](../SOURCES.md#source-7d2b824da9a82ed85331).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Progressive",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Progressive"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kegiatan yang berlangsung dengan ている",
    "description": "Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + いる untuk kegiatan yang sedang berlangsung jika verba dan konteksnya mendukung makna itu."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use verb te-form + いる with suitable change verbs for a state that continues after the change. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ongoing-state-and-sequencing; checksum 1007717e399d7e5647ae2d83d4153f5193f37b0aa935522d9f46ba744ddf0cf4. [Katalog sumber](../SOURCES.md#source-153dd785e0d7cdd9d8e3).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Result State",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Result State"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Iru Result State",
    "description": "Use verb te-form + いる with suitable change verbs for a state that continues after the change.",
    "grammar": {
      "meaning": "Use verb te-form + いる with suitable change verbs for a state that continues after the change."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:a0cc5555-3f31-5348-a3f6-04ee90345f02:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_te_iru_result_state: Definisi skill TE Iru Result State: Use verb te-form + いる with suitable change verbs for a state that continues after the change.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ongoing-state-and-sequencing; checksum 19a55ca04a5b57ac7494cf8d3493cde680457a0abea4ff626db394125d621bc2. [Katalog sumber](../SOURCES.md#source-3c7133c4d51aaf27cf3e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Iru Result State",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "TE Iru Result State"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Keadaan hasil dengan ている",
    "description": "Gunakan bentuk te verba + いる dengan verba perubahan yang sesuai untuk keadaan yang berlanjut setelah perubahan itu.",
    "grammar": {
      "meaning": "Gunakan bentuk te verba + いる dengan verba perubahan yang sesuai untuk keadaan yang berlanjut setelah perubahan itu."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:en](../SOURCES.md#source-4943ca315cc95bf73269) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。 |
| [kotobahub:lesson_content_blocks:34ceb987-4496-50d2-a9d3-b83ce6f84995:id](../SOURCES.md#source-b8a5203ce23a1db0a276) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_kara_sequence. Isi yang ditinjau: 宿題をしてから、友だちと遊びました。 |
| [kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:en](../SOURCES.md#source-8e2f854d0dec384e7535) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから. |
| [kotobahub:lesson_content_blocks:50fb7c38-9646-5782-8af5-682670c8da5e:id](../SOURCES.md#source-ab7ebbf761f40c3acd09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_kara_sequence: Keep te-form + から; make the final verb polite: 読んでから返します. First action in the te-form + から + second action. 読む → 読んでから. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:en](../SOURCES.md#source-c1dbe6a65d38274adf78) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:639f9076-2b90-5be9-ab4c-ad5701d72023:id](../SOURCES.md#source-6a643f99f4f378c56ad9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: A regular activity. Uraian membahas n5_te_iru_habitual. Isi yang ditinjau: With words such as 毎日 or 毎週 , ている can describe a regular activity. 毎朝走っています says running is part of your routine; it does not say you are running at this moment. The ordinary non-past form can also describe habits. Here, ている presents the activity as an established part of current life. |
| [kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:en](../SOURCES.md#source-fc68157e1bc36b87d045) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, n5_reason_kara, bukan fungsi skill yang diperlukan pada operasi ini: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.” |
| [kotobahub:lesson_content_blocks:6459f56b-7353-59d1-827d-7da4120d2fbe:id](../SOURCES.md#source-53d3ae09e7d7f7d9ca37) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, n5_reason_kara, bukan fungsi skill yang diperlukan pada operasi ini: Finish the first action, then do the next. Uraian membahas n5_te_kara_sequence, n5_reason_kara. Isi yang ditinjau: Use te-form + から to say the second action happens after the first: 手を洗ってから食べます. Unlike a simple chain with て, this makes the order explicit. The final verb gives the tense and politeness of the sentence. Keep から after the te-form: 食べてから means “after eating,” while 食べたから gives a reason, “because I ate.” |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:en](../SOURCES.md#source-1f0687955b2d5f6286e5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:b7a1119c-5d04-5b86-9a55-3be111663811:id](../SOURCES.md#source-06df61272361c753b4f1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_te_iru_habitual: Repeated-time expression + verb te-form + います . Repeated-time expression + verb te-form + いる . 毎晩、日本語を勉強している。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:en](../SOURCES.md#source-cc2dbaf6f32d6ad3906a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:lesson_content_blocks:edfd0d25-85c7-5c73-9097-b50138b58350:id](../SOURCES.md#source-b1c6efa849ddbfab527e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_te_iru_habitual. Isi yang ditinjau: 毎週日曜日にプールで泳いでいます。今日は月曜日です。 |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:en](../SOURCES.md#source-aaae676394026cca75ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7b86dfe2-de52-5d0b-b494-a165cb17949d:id](../SOURCES.md#source-450990363ab6b0f4c9e1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_iru_habitual, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Iru Habitual: Use verb te-form + いる for a repeated activity or habit, supported by frequency and context.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:en](../SOURCES.md#source-ebd539350288ee1684c0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a65cd0b7-9309-5da5-8bac-a0451b1ae65c:id](../SOURCES.md#source-c14072988cd986d7b3f4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_te_kara_sequence, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Kara Sequence: Use verb te-form + から to make clear that the second action follows the first.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-021/022 (v1–v4) juga membatasi klaim dari pengenalan/negasi penguasaan; kasus ini memakai kebingungan bentuk yang berbeda. Pola penalaran penolakan klaim serupa, sehingga jangan mengklaim independensi dari kemiripan template saja. Family lesson-family:ongoing-state-and-sequencing tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-103 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
