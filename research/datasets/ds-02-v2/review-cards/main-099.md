# main-099 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/id.

Family: lesson-family:if-when-and-possible-cases. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan たら tidak membuktikan penguasaan ば/と. Klaim hanya tara; weak ba/to menjadi fokus rekomendasi, tanpa larangan overlap kondisional yang sah.

## normalize: input runtime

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
        "skillCode": "n4_ba_conditional",
        "title": "Syarat dengan ば",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_to_conditional",
        "title": "Hasil yang Biasa Terjadi dengan と",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional",
      "n4_to_conditional"
    ],
    "masteredSkillCodes": [
      "n4_tara_conditional"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_to_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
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
    "requestId": "91000000-0000-4000-8000-000000000198"
  },
  "note": "Saya bisa memakai tara untuk rencana satu kali setelah syarat terpenuhi. Saya tertukar memakai ba dan to untuk kondisi umum dan hasil otomatis. Ulang pola lemah itu dahulu."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan たら tidak membuktikan penguasaan ば/と. Klaim hanya tara; weak ba/to menjadi fokus rekomendasi, tanpa larangan overlap kondisional yang sah.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_tara_conditional"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

32 sumber dari 6 chunk eligible; 26 gain positif dan 6 gain 0. V1: 6 judgment; v2: 32. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Aturan bentuk untuk n4_ba_conditional: ば presents a condition leading to a result. For a godan verb, change the final う-row sound to its え-row sound and add ば: 行く → 行けば. For an ichidan verb, replace る with れば: 食べる → 食べれば. The irregular forms are する → すれば and 来る → くれば. For an い-adjective, replace final い with ければ: 安い → 安ければ. A negative ending ない becomes なければ: 降らない → 降らなければ. For nouns and な-adjectives, use ならば without だ: 学生ならば・静かならば. The shorter なら also occurs. These are conditional forms, not potential forms meaning "can". この道をまっすぐ行けば、駅に着きます。 The conditional stays 行けば. The final 着きます supplies the polite ending. この道をまっすぐ行けば、駅に着く。 Going straight along this road supplies the condition; reaching the station is the result.

Sumber EN, lesson if-when-and-possible-cases; checksum 165f226819b34821ce40cd5cba6170bbfafafd17472454dd21e0c3b3f6989fc1. [Katalog sumber](../SOURCES.md#source-826fb293b900d167b656).

```json
{
  "skillCode": "n4_ba_conditional",
  "ALL": "<p>ば presents a condition leading to a result. For a godan verb, change the final う-row sound to its え-row sound and add ば: 行く → 行けば. For an ichidan verb, replace る with れば: 食べる → 食べれば. The irregular forms are する → すれば and 来る → くれば. For an い-adjective, replace final い with ければ: 安い → 安ければ. A negative ending ない becomes なければ: 降らない → 降らなければ. For nouns and な-adjectives, use ならば without だ: 学生ならば・静かならば. The shorter なら also occurs. These are conditional forms, not potential forms meaning &quot;can&quot;.</p>",
  "POLITE": "<p>この道をまっすぐ行けば、駅に着きます。 The conditional stays 行けば. The final 着きます supplies the polite ending.</p>",
  "STANDARD": "<p>この道をまっすぐ行けば、駅に着く。 Going straight along this road supplies the condition; reaching the station is the result.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;. | この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan. | この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson if-when-and-possible-cases; checksum 1de67a0bf1c5deeabbec08dac9f9b61f6050524c0fadbc9741c997855d0b16ef. [Katalog sumber](../SOURCES.md#source-c6424536a218ac0d47b3).

```json
{
  "skillCode": "n4_ba_conditional",
  "ALL": "<p>ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;.</p>",
  "POLITE": "<p>この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan.</p>",
  "STANDARD": "<p>この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya.</p>"
}
```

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

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional, n4_ba_conditional, n4_to_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber EN, lesson if-when-and-possible-cases; checksum 544b88ea4aa1e7db1f76e46af097e46029bcbff86537d3f88b1683bb10bcf954. [Katalog sumber](../SOURCES.md#source-7603f040f768049b4b30).

```json
{
  "body": "<p>Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.</p>",
  "title": "Choose the relationship between the condition and result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional, n4_ba_conditional, n4_to_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber ID, lesson if-when-and-possible-cases; checksum b028805ef6f53d265dab70d8c33234d9a4c06c767bd866b2bee7dcb4887c947b. [Katalog sumber](../SOURCES.md#source-692dc83f818f2c4ae979).

```json
{
  "body": "<p>Jelaskan apa yang terjadi jika suatu syarat terpenuhi, apa yang biasanya terjadi dalam suatu situasi, atau apa yang harus dilakukan dalam keadaan tertentu. Pelajaran ini memperkenalkan たら・ば・と・場合は. Beberapa situasi memungkinkan lebih dari satu bentuk kondisional. Pilih pola sesuai tujuan Anda: kegiatan setelah syarat terpenuhi, syarat yang menghasilkan sesuatu, akibat yang berulang, atau petunjuk untuk keadaan tertentu.</p>",
  "title": "Pilih hubungan antara syarat dan hasil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_to_conditional: Aturan bentuk untuk n4_to_conditional: Conditional と often connects a situation to a natural, automatic, or recurring consequence: 春になると、暖かくなります。 Attach it to a plain nonpast verb or い-adjective. After a noun or な-adjective, include だ: 子どもだと・静かだと. This use describes the result that follows in that situation. It does not mean every real-world result is guaranteed. Do not use this result pattern for a request or an invitation such as "please call" or "let's go". このボタンを押すと、ドアが開きます。 Keep plain 押す before と; the final 開きます makes the sentence polite. このボタンを押すと、ドアが開く。 The door opening is the automatic result of pressing this button.

Sumber EN, lesson if-when-and-possible-cases; checksum b540b29cd9d5aa67c46eb215f154af1bf95649fe0c3e7a3a90ab3a7d5420d866. [Katalog sumber](../SOURCES.md#source-3403aa3614218673f99b).

```json
{
  "skillCode": "n4_to_conditional",
  "ALL": "<p>Conditional と often connects a situation to a natural, automatic, or recurring consequence: 春になると、暖かくなります。 Attach it to a plain nonpast verb or い-adjective. After a noun or な-adjective, include だ: 子どもだと・静かだと. This use describes the result that follows in that situation. It does not mean every real-world result is guaranteed. Do not use this result pattern for a request or an invitation such as &quot;please call&quot; or &quot;let&#x27;s go&quot;.</p>",
  "POLITE": "<p>このボタンを押すと、ドアが開きます。 Keep plain 押す before と; the final 開きます makes the sentence polite.</p>",
  "STANDARD": "<p>このボタンを押すと、ドアが開く。 The door opening is the automatic result of pressing this button.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;. | このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan. | このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson if-when-and-possible-cases; checksum 66f5036d7cf708de09cf787bf6ede509e98aae77a66b5f52bf0745853fb1af21. [Katalog sumber](../SOURCES.md#source-8e5931bd523fd04ff147).

```json
{
  "skillCode": "n4_to_conditional",
  "ALL": "<p>と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;.</p>",
  "POLITE": "<p>このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan.</p>",
  "STANDARD": "<p>このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。

Sumber EN, lesson if-when-and-possible-cases; checksum c0bd75faa3fbcebc4fa6dbd9625e4e5217208cc2ae1dc260f9321c38731e846d. [Katalog sumber](../SOURCES.md#source-e12e0d7c8d439964ab5e).

```json
{
  "japaneseSentence": "<p>この道をまっすぐ行けば、駅に着きます。</p>",
  "translation": "<p>If you go straight along this road, you will reach the station.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。

Sumber ID, lesson if-when-and-possible-cases; checksum dc70c178e0a434b947d4631943ce22ab9a8902527fb04c80940d4bbcd91533e2. [Katalog sumber](../SOURCES.md#source-cb84195609fd2e6d20f2).

```json
{
  "japaneseSentence": "<p>この道をまっすぐ行けば、駅に着きます。</p>",
  "translation": "<p>Jika berjalan lurus di jalan ini, Anda akan tiba di stasiun.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_to_conditional: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。

Sumber EN, lesson if-when-and-possible-cases; checksum ec6b6e728f54178d704a5785cdc1bd0a3ce971afe9b20a04bdd7959ad5f74466. [Katalog sumber](../SOURCES.md#source-d034b5f456cf35a6bfd7).

```json
{
  "japaneseSentence": "<p>春になると、暖かくなります。</p>",
  "translation": "<p>When spring comes, it gets warmer.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_to_conditional: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。

Sumber ID, lesson if-when-and-possible-cases; checksum 061d562c2de609a7b70c9734e94dc516709837576e4ef08d14cb4ac31f978f7d. [Katalog sumber](../SOURCES.md#source-64bbacb9254b1b9f5730).

```json
{
  "japaneseSentence": "<p>春になると、暖かくなります。</p>",
  "translation": "<p>Saat musim semi tiba, cuaca menjadi lebih hangat.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e29883d8-c12f-54ba-b071-04839a326af8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional, n4_to_conditional, n4_ba_conditional: Check the intended result. Uraian membahas n4_tara_conditional, n4_to_conditional, n4_ba_conditional, n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: For a request after something finishes, use たら: 食べたら、電話してください。 For an automatic result, use と: 押すと、開きます。 For a condition leading to a result, ば can express the link: 安ければ、買います。 For instructions covering a particular case, use 場合は. These are useful starting points, rather than four meanings that never overlap. Also check the word before the connector: nouns and な-adjectives do not attach in the same way as verbs.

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

##### Gain 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_ba_conditional: Definisi skill BA Conditional: State a condition using the ば form of a verb, adjective or negative.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson if-when-and-possible-cases; checksum d52d82bb16f4d87130e3430e61b960cee1bcb006b6beb294e794ef0fcc9f5b11. [Katalog sumber](../SOURCES.md#source-bd6a4ce3b60d2bd4b509).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "BA Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "BA Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "BA Conditional",
    "description": "Practice the ba conditional pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "State a condition using the ば form of a verb, adjective or negative."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson if-when-and-possible-cases; checksum f2e6a7cb3861a5cce3fa2fb172d863f6ee348486e9a48d02247642b397f61591. [Katalog sumber](../SOURCES.md#source-fa7ce39c9e5b74075211).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "BA Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "BA Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Syarat dengan ば",
    "description": "Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif.",
    "grammar": {
      "meaning": "Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_to_conditional: Definisi skill TO Conditional: Link a condition to an expected, automatic or recurring result with と.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson if-when-and-possible-cases; checksum b780218eb96c8c41bf0ac03e0922b3fd6e816556437f8fea56f6610cedd65ec9. [Katalog sumber](../SOURCES.md#source-a965c266f3307832ea3a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TO Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TO Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TO Conditional",
    "description": "Practice the to conditional pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Link a condition to an expected, automatic or recurring result with と."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson if-when-and-possible-cases; checksum 8ff9a9bd8a5952833d76520f52accf87be307da4875e18fc8dea410e3b4e3f48. [Katalog sumber](../SOURCES.md#source-44e4ea089c9d30e04f53).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TO Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TO Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hasil yang Biasa Terjadi dengan と",
    "description": "Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と.",
    "grammar": {
      "meaning": "Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と."
    }
  },
  "localized_language": "ID"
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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:en](../SOURCES.md#source-7ba72582259256b3d5f5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:id](../SOURCES.md#source-d2d13dabd1ac0970f8e6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:en](../SOURCES.md#source-c80a4639846f1319aa6d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:id](../SOURCES.md#source-be76e0863d76b641029e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:en](../SOURCES.md#source-6c7898e9eebea0ccd98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:id](../SOURCES.md#source-dd29a1a2feb703130c1d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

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
        "skillCode": "n4_ba_conditional",
        "title": "Syarat dengan ば",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_to_conditional",
        "title": "Hasil yang Biasa Terjadi dengan と",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional",
      "n4_to_conditional"
    ],
    "masteredSkillCodes": [
      "n4_tara_conditional"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_to_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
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
    "requestId": "91000000-0000-4000-8000-000000000199"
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
    "Kemampuan たら tidak membuktikan penguasaan ば/と. Klaim hanya tara; weak ba/to menjadi fokus rekomendasi, tanpa larangan overlap kondisional yang sah.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "if-when-and-possible-cases"
    ],
    "target_skill_codes": [
      "n4_ba_conditional",
      "n4_to_conditional"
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

32 sumber dari 6 chunk eligible; 26 gain positif dan 6 gain 0. V1: 6 judgment; v2: 32. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Aturan bentuk untuk n4_ba_conditional: ば presents a condition leading to a result. For a godan verb, change the final う-row sound to its え-row sound and add ば: 行く → 行けば. For an ichidan verb, replace る with れば: 食べる → 食べれば. The irregular forms are する → すれば and 来る → くれば. For an い-adjective, replace final い with ければ: 安い → 安ければ. A negative ending ない becomes なければ: 降らない → 降らなければ. For nouns and な-adjectives, use ならば without だ: 学生ならば・静かならば. The shorter なら also occurs. These are conditional forms, not potential forms meaning "can". この道をまっすぐ行けば、駅に着きます。 The conditional stays 行けば. The final 着きます supplies the polite ending. この道をまっすぐ行けば、駅に着く。 Going straight along this road supplies the condition; reaching the station is the result.

Sumber EN, lesson if-when-and-possible-cases; checksum 165f226819b34821ce40cd5cba6170bbfafafd17472454dd21e0c3b3f6989fc1. [Katalog sumber](../SOURCES.md#source-826fb293b900d167b656).

```json
{
  "skillCode": "n4_ba_conditional",
  "ALL": "<p>ば presents a condition leading to a result. For a godan verb, change the final う-row sound to its え-row sound and add ば: 行く → 行けば. For an ichidan verb, replace る with れば: 食べる → 食べれば. The irregular forms are する → すれば and 来る → くれば. For an い-adjective, replace final い with ければ: 安い → 安ければ. A negative ending ない becomes なければ: 降らない → 降らなければ. For nouns and な-adjectives, use ならば without だ: 学生ならば・静かならば. The shorter なら also occurs. These are conditional forms, not potential forms meaning &quot;can&quot;.</p>",
  "POLITE": "<p>この道をまっすぐ行けば、駅に着きます。 The conditional stays 行けば. The final 着きます supplies the polite ending.</p>",
  "STANDARD": "<p>この道をまっすぐ行けば、駅に着く。 Going straight along this road supplies the condition; reaching the station is the result.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;. | この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan. | この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson if-when-and-possible-cases; checksum 1de67a0bf1c5deeabbec08dac9f9b61f6050524c0fadbc9741c997855d0b16ef. [Katalog sumber](../SOURCES.md#source-c6424536a218ac0d47b3).

```json
{
  "skillCode": "n4_ba_conditional",
  "ALL": "<p>ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;.</p>",
  "POLITE": "<p>この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan.</p>",
  "STANDARD": "<p>この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya.</p>"
}
```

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

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional, n4_ba_conditional, n4_to_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber EN, lesson if-when-and-possible-cases; checksum 544b88ea4aa1e7db1f76e46af097e46029bcbff86537d3f88b1683bb10bcf954. [Katalog sumber](../SOURCES.md#source-7603f040f768049b4b30).

```json
{
  "body": "<p>Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.</p>",
  "title": "Choose the relationship between the condition and result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional, n4_ba_conditional, n4_to_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber ID, lesson if-when-and-possible-cases; checksum b028805ef6f53d265dab70d8c33234d9a4c06c767bd866b2bee7dcb4887c947b. [Katalog sumber](../SOURCES.md#source-692dc83f818f2c4ae979).

```json
{
  "body": "<p>Jelaskan apa yang terjadi jika suatu syarat terpenuhi, apa yang biasanya terjadi dalam suatu situasi, atau apa yang harus dilakukan dalam keadaan tertentu. Pelajaran ini memperkenalkan たら・ば・と・場合は. Beberapa situasi memungkinkan lebih dari satu bentuk kondisional. Pilih pola sesuai tujuan Anda: kegiatan setelah syarat terpenuhi, syarat yang menghasilkan sesuatu, akibat yang berulang, atau petunjuk untuk keadaan tertentu.</p>",
  "title": "Pilih hubungan antara syarat dan hasil"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_to_conditional: Aturan bentuk untuk n4_to_conditional: Conditional と often connects a situation to a natural, automatic, or recurring consequence: 春になると、暖かくなります。 Attach it to a plain nonpast verb or い-adjective. After a noun or な-adjective, include だ: 子どもだと・静かだと. This use describes the result that follows in that situation. It does not mean every real-world result is guaranteed. Do not use this result pattern for a request or an invitation such as "please call" or "let's go". このボタンを押すと、ドアが開きます。 Keep plain 押す before と; the final 開きます makes the sentence polite. このボタンを押すと、ドアが開く。 The door opening is the automatic result of pressing this button.

Sumber EN, lesson if-when-and-possible-cases; checksum b540b29cd9d5aa67c46eb215f154af1bf95649fe0c3e7a3a90ab3a7d5420d866. [Katalog sumber](../SOURCES.md#source-3403aa3614218673f99b).

```json
{
  "skillCode": "n4_to_conditional",
  "ALL": "<p>Conditional と often connects a situation to a natural, automatic, or recurring consequence: 春になると、暖かくなります。 Attach it to a plain nonpast verb or い-adjective. After a noun or な-adjective, include だ: 子どもだと・静かだと. This use describes the result that follows in that situation. It does not mean every real-world result is guaranteed. Do not use this result pattern for a request or an invitation such as &quot;please call&quot; or &quot;let&#x27;s go&quot;.</p>",
  "POLITE": "<p>このボタンを押すと、ドアが開きます。 Keep plain 押す before と; the final 開きます makes the sentence polite.</p>",
  "STANDARD": "<p>このボタンを押すと、ドアが開く。 The door opening is the automatic result of pressing this button.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;. | このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan. | このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson if-when-and-possible-cases; checksum 66f5036d7cf708de09cf787bf6ede509e98aae77a66b5f52bf0745853fb1af21. [Katalog sumber](../SOURCES.md#source-8e5931bd523fd04ff147).

```json
{
  "skillCode": "n4_to_conditional",
  "ALL": "<p>と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;.</p>",
  "POLITE": "<p>このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan.</p>",
  "STANDARD": "<p>このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。

Sumber EN, lesson if-when-and-possible-cases; checksum c0bd75faa3fbcebc4fa6dbd9625e4e5217208cc2ae1dc260f9321c38731e846d. [Katalog sumber](../SOURCES.md#source-e12e0d7c8d439964ab5e).

```json
{
  "japaneseSentence": "<p>この道をまっすぐ行けば、駅に着きます。</p>",
  "translation": "<p>If you go straight along this road, you will reach the station.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。

Sumber ID, lesson if-when-and-possible-cases; checksum dc70c178e0a434b947d4631943ce22ab9a8902527fb04c80940d4bbcd91533e2. [Katalog sumber](../SOURCES.md#source-cb84195609fd2e6d20f2).

```json
{
  "japaneseSentence": "<p>この道をまっすぐ行けば、駅に着きます。</p>",
  "translation": "<p>Jika berjalan lurus di jalan ini, Anda akan tiba di stasiun.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_to_conditional: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。

Sumber EN, lesson if-when-and-possible-cases; checksum ec6b6e728f54178d704a5785cdc1bd0a3ce971afe9b20a04bdd7959ad5f74466. [Katalog sumber](../SOURCES.md#source-d034b5f456cf35a6bfd7).

```json
{
  "japaneseSentence": "<p>春になると、暖かくなります。</p>",
  "translation": "<p>When spring comes, it gets warmer.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_to_conditional: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。

Sumber ID, lesson if-when-and-possible-cases; checksum 061d562c2de609a7b70c9734e94dc516709837576e4ef08d14cb4ac31f978f7d. [Katalog sumber](../SOURCES.md#source-64bbacb9254b1b9f5730).

```json
{
  "japaneseSentence": "<p>春になると、暖かくなります。</p>",
  "translation": "<p>Saat musim semi tiba, cuaca menjadi lebih hangat.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e29883d8-c12f-54ba-b071-04839a326af8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional, n4_to_conditional, n4_ba_conditional: Check the intended result. Uraian membahas n4_tara_conditional, n4_to_conditional, n4_ba_conditional, n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: For a request after something finishes, use たら: 食べたら、電話してください。 For an automatic result, use と: 押すと、開きます。 For a condition leading to a result, ば can express the link: 安ければ、買います。 For instructions covering a particular case, use 場合は. These are useful starting points, rather than four meanings that never overlap. Also check the word before the connector: nouns and な-adjectives do not attach in the same way as verbs.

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

##### Gain 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_ba_conditional: Definisi skill BA Conditional: State a condition using the ば form of a verb, adjective or negative.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson if-when-and-possible-cases; checksum d52d82bb16f4d87130e3430e61b960cee1bcb006b6beb294e794ef0fcc9f5b11. [Katalog sumber](../SOURCES.md#source-bd6a4ce3b60d2bd4b509).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "BA Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "BA Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "BA Conditional",
    "description": "Practice the ba conditional pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "State a condition using the ば form of a verb, adjective or negative."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson if-when-and-possible-cases; checksum f2e6a7cb3861a5cce3fa2fb172d863f6ee348486e9a48d02247642b397f61591. [Katalog sumber](../SOURCES.md#source-fa7ce39c9e5b74075211).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "BA Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "BA Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Syarat dengan ば",
    "description": "Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif.",
    "grammar": {
      "meaning": "Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_to_conditional: Definisi skill TO Conditional: Link a condition to an expected, automatic or recurring result with と.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson if-when-and-possible-cases; checksum b780218eb96c8c41bf0ac03e0922b3fd6e816556437f8fea56f6610cedd65ec9. [Katalog sumber](../SOURCES.md#source-a965c266f3307832ea3a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TO Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TO Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TO Conditional",
    "description": "Practice the to conditional pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Link a condition to an expected, automatic or recurring result with と."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson if-when-and-possible-cases; checksum 8ff9a9bd8a5952833d76520f52accf87be307da4875e18fc8dea410e3b4e3f48. [Katalog sumber](../SOURCES.md#source-44e4ea089c9d30e04f53).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TO Conditional",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TO Conditional"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hasil yang Biasa Terjadi dengan と",
    "description": "Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と.",
    "grammar": {
      "meaning": "Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_tara_conditional menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Tara Conditional: If or when a condition is met, using a plain past form followed by ら; the condition need not refer to past time.. Identitas fungsi berasal dari isi definisi skill ini.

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

##### Gain 1: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:en](../SOURCES.md#source-7ba72582259256b3d5f5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:id](../SOURCES.md#source-d2d13dabd1ac0970f8e6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:en](../SOURCES.md#source-c80a4639846f1319aa6d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:id](../SOURCES.md#source-be76e0863d76b641029e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:en](../SOURCES.md#source-6c7898e9eebea0ccd98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:id](../SOURCES.md#source-dd29a1a2feb703130c1d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:if-when-and-possible-cases tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-099 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
