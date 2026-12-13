# main-098 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/en.

Family: lesson-family:while-during-and-in-the-middle. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan ながら didukung; kejadian lain dalam rentang kegiatan mendukung fokus ている間に. Pelaku berbeda saja tidak selalu menentukan 間 versus 間に; nilai note lengkap, bukan aturan satu ciri.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_nagara",
        "title": "Nagara",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiru_aida_ni",
        "title": "Teiru Aida NI",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiru_aida_ni"
    ],
    "masteredSkillCodes": [
      "n4_nagara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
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
    "requestId": "91000000-0000-4000-8000-000000000196"
  },
  "note": "I can use nagara for one person listening to music while studying. I struggle with another event during an activity, especially with a different actor. Focus on te iru aida ni."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan ながら didukung; kejadian lain dalam rentang kegiatan mendukung fokus ている間に. Pelaku berbeda saja tidak selalu menentukan 間 versus 間に; nilai note lengkap, bukan aturan satu ciri.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_nagara"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

34 sumber dari 4 chunk eligible; 24 gain positif dan 10 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:329e79c1-34cc-5c33-9f44-13a456b77005:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan dua tindakan simultan oleh orang yang sama, bukan urutan tindakan. Teks Two actions by the same person: Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson while-during-and-in-the-middle; checksum 358f75193c358ecf8fe7ff56c6bcd1f51ea4a5d791295d8516126d8cd0bac551. [Katalog sumber](../SOURCES.md#source-5c05e590e94c2cf49178).

```json
{
  "body": "<p>Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people.</p>",
  "title": "Two actions by the same person"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:329e79c1-34cc-5c33-9f44-13a456b77005:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Two actions by the same person. Uraian membahas n4_nagara. Isi yang ditinjau: Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people.

Sumber ID, lesson while-during-and-in-the-middle; checksum d4a2a4599efa27855284f8f28b998d150dd5bdc4ac55eefad739d317a519e73a. [Katalog sumber](../SOURCES.md#source-62903f42185f18dd35a4).

```json
{
  "body": "<p>Tambahkan ながら pada pangkal masu, yaitu bagian sebelum ます: 聞きます → 聞きながら. Kegiatan setelah ながら adalah kegiatan utama. Kata kerja akhirnya menentukan waktu dan kesopanan. Gunakan untuk kegiatan bersamaan oleh orang yang sama, bukan langkah berurutan atau kegiatan oleh orang berbeda.</p>",
  "title": "Dua kegiatan oleh orang yang sama"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verbている + 間に | 寝ている間に、夕飯を作りました。 | 寝ている間に、夕飯を作った。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson while-during-and-in-the-middle; checksum a171ac6b3ce6f086e4db5c0314c81dec043346bdeca9b2f28659d350070314c9. [Katalog sumber](../SOURCES.md#source-07413afa27af33fcf32c).

```json
{
  "skillCode": "n4_teiru_aida_ni",
  "ALL": "<p>Verbている + 間に</p>",
  "POLITE": "<p>寝ている間に、夕飯を作りました。</p>",
  "STANDARD": "<p>寝ている間に、夕飯を作った。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Aturan bentuk untuk n4_teiru_aida_ni: Verbている + 間に 寝ている間に、夕飯を作りました。 寝ている間に、夕飯を作った。

Sumber ID, lesson while-during-and-in-the-middle; checksum 1248185bfadfb315d698f89ab94d53d9ba184bac1d9479b0d9249c0c3ad6df8c. [Katalog sumber](../SOURCES.md#source-1c89afdbd9799a81c0c1).

```json
{
  "skillCode": "n4_teiru_aida_ni",
  "ALL": "<p>Kata kerja bentukている + 間に</p>",
  "POLITE": "<p>寝ている間に、夕飯を作りました。</p>",
  "STANDARD": "<p>寝ている間に、夕飯を作った。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b223f69-497a-5cd7-b8fc-2a8ebef22d14:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 音楽を聞きながら、散歩します。

Sumber EN, lesson while-during-and-in-the-middle; checksum c52f7b2e91e82713a4e6fe80b26c9da08cf7b06d6f0c3c4600507b8b1de2c3d0. [Katalog sumber](../SOURCES.md#source-fb8a2e6431a992d46dc0).

```json
{
  "japaneseSentence": "<p>音楽を聞きながら、散歩します。</p>",
  "translation": "<p>I go for a walk while listening to music.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b223f69-497a-5cd7-b8fc-2a8ebef22d14:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 音楽を聞きながら、散歩します。

Sumber ID, lesson while-during-and-in-the-middle; checksum 0bd71539ab683ae78473d56b8893fba172f2f70c116699fa4812bae019f96e6c. [Katalog sumber](../SOURCES.md#source-7b25465e30ce6822e77c).

```json
{
  "japaneseSentence": "<p>音楽を聞きながら、散歩します。</p>",
  "translation": "<p>Saya berjalan-jalan sambil mendengarkan musik.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446f549c-423d-5573-b1cb-b624c98ef7e9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Choose the relationship, then the ending. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.

Sumber EN, lesson while-during-and-in-the-middle; checksum c7e2dfc874e3e21df3bcb23d5e2bb3911de715b277ed245aedb1fe1c4dcc90ef. [Katalog sumber](../SOURCES.md#source-ab062772cf7d39cb36de).

```json
{
  "body": "<p>One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.</p>",
  "title": "Choose the relationship, then the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446f549c-423d-5573-b1cb-b624c98ef7e9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Choose the relationship, then the ending. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.

Sumber ID, lesson while-during-and-in-the-middle; checksum a6954c3678300c36e00bd4137e92e8c9877be948287e65a4218c8a3d8a478a80. [Katalog sumber](../SOURCES.md#source-d8961e55d5e01857074b).

```json
{
  "body": "<p>Satu orang melakukan dua kegiatan bersamaan: pangkal + ながら. Peristiwa dalam rentang kegiatan yang berlangsung, dengan pelaku yang mungkin berbeda: ている間に. Kegiatan yang berlangsung pada saat tertentu: ているところだ. Kegiatan utama yang lampau tidak mengubah 飲みながら menjadi bentuk lampau; situasi lampau dengan ところ berakhir dengan だった atau でした.</p>",
  "title": "Pilih hubungannya, lalu akhirannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:553e074f-708f-5f58-ba32-6fd7608a56da:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Overlapping actions and what is happening now. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.

Sumber EN, lesson while-during-and-in-the-middle; checksum 482fc6ccf446376ecd0bffa1d29c96a3a9641a70d242588b49f59064373813a3. [Katalog sumber](../SOURCES.md#source-7be8e42190e98a7c2adf).

```json
{
  "body": "<p>With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.</p>",
  "title": "Overlapping actions and what is happening now"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:553e074f-708f-5f58-ba32-6fd7608a56da:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Overlapping actions and what is happening now. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.

Sumber ID, lesson while-during-and-in-the-middle; checksum d59c0c61482868d1a3863564668c9e538b57271c91c3bc207c9bcd431864fbf1. [Katalog sumber](../SOURCES.md#source-428c0e8718cbf4035713).

```json
{
  "body": "<p>Dengan ながら, satu orang melakukan dua kegiatan bersamaan. Dengan ている間に, suatu peristiwa terjadi dalam rentang waktu kegiatan lain; pelakunya boleh berbeda. Dengan ているところだ, sampaikan kegiatan yang sedang dilakukan pada saat yang dibicarakan.</p>",
  "title": "Kegiatan bersamaan dan yang sedang berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:70e58417-214c-5c92-8de3-5bc8014017a5:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan peristiwa di dalam rentang kegiatan lain; pelaku boleh berbeda dan peristiwa kedua tidak harus sepanjang rentangnya. Teks An event within a time window: Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson while-during-and-in-the-middle; checksum 600f784e3521f82b1306613e5da63dbe2aa0ac994563fc147d6ae71b170dcdf6. [Katalog sumber](../SOURCES.md#source-7d06fc66986aa29619db).

```json
{
  "body": "<p>Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time.</p>",
  "title": "An event within a time window"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:70e58417-214c-5c92-8de3-5bc8014017a5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: An event within a time window. Uraian membahas n4_teiru_aida_ni. Isi yang ditinjau: Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time.

Sumber ID, lesson while-during-and-in-the-middle; checksum 08177f1efd312b21a71d1f693721f952cab3021275faa09b060cd3fe2c9fc5c7. [Katalog sumber](../SOURCES.md#source-7a6756541a21b70f4808).

```json
{
  "body": "<p>Gunakan kata kerja bentukている + 間に jika sesuatu terjadi selama suatu kegiatan berlangsung. Klausa pertama memberikan rentang waktu, dan klausa kedua menjelaskan peristiwa di dalamnya. Subjeknya boleh berbeda, dan peristiwa kedua tidak harus mengisi seluruh rentang tersebut. Di sini 間 dibaca あいだ. Klausa utama dapat berbentuk lampau, sedangkan ている menggambarkan kegiatan yang berlangsung pada waktu itu.</p>",
  "title": "Peristiwa dalam suatu rentang waktu"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb stem + ながら | 飲みながら、話しました。 | 飲みながら、話した。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson while-during-and-in-the-middle; checksum 6c5abc2f4c04e092212ca479307ea845dd30eb46165c7ef10c5ffa8ed176c9f1. [Katalog sumber](../SOURCES.md#source-d93009b4be44a8da0c11).

```json
{
  "skillCode": "n4_nagara",
  "ALL": "<p>Verb stem + ながら</p>",
  "POLITE": "<p>飲みながら、話しました。</p>",
  "STANDARD": "<p>飲みながら、話した。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Aturan bentuk untuk n4_nagara: Verb stem + ながら 飲みながら、話しました。 飲みながら、話した。

Sumber ID, lesson while-during-and-in-the-middle; checksum ad1e313e24b6fedb3825192a9309056149812ca89ede400f7fe3ce9a09a7c95c. [Katalog sumber](../SOURCES.md#source-4f1ae65fa8be54c389f0).

```json
{
  "skillCode": "n4_nagara",
  "ALL": "<p>Pangkal kata kerja + ながら</p>",
  "POLITE": "<p>飲みながら、話しました。</p>",
  "STANDARD": "<p>飲みながら、話した。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a604cb19-93ce-506d-bbd8-b1fbaa06ea45:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni. Isi yang ditinjau: 子どもが寝ている間に、私は夕飯を作りました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 9357c0c27f1e7bcba2c9ad7c92cb4644e556428cd942a09475c2916c57f3f894. [Katalog sumber](../SOURCES.md#source-f544df75b2f6c0e32fcb).

```json
{
  "japaneseSentence": "<p>子どもが寝ている間に、私は夕飯を作りました。</p>",
  "translation": "<p>I made dinner while the child was sleeping.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a604cb19-93ce-506d-bbd8-b1fbaa06ea45:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni. Isi yang ditinjau: 子どもが寝ている間に、私は夕飯を作りました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 7f2d49d53cd700b8cec4479b3ebeb9314253f176f3b42d740e0c599b220c525b. [Katalog sumber](../SOURCES.md#source-e51e0e53ad1a80e57088).

```json
{
  "japaneseSentence": "<p>子どもが寝ている間に、私は夕飯を作りました。</p>",
  "translation": "<p>Saya menyiapkan makan malam selama anak tidur.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d35ada9a-ee11-5bb9-b5e4-41f400f95540:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 昨日は、お茶を飲みながら、友達と話しました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 7b1c20cc2f0da315c382e989023aa01158df70cd00361e14bad0314f956de516. [Katalog sumber](../SOURCES.md#source-556ac5b50de9ce14061f).

```json
{
  "japaneseSentence": "<p>昨日は、お茶を飲みながら、友達と話しました。</p>",
  "translation": "<p>Yesterday, I talked with a friend while drinking tea.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d35ada9a-ee11-5bb9-b5e4-41f400f95540:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 昨日は、お茶を飲みながら、友達と話しました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 89792274de17c48da511ef8f3b6e3dab510168aeeaab2a92793dae27edca0e9c. [Katalog sumber](../SOURCES.md#source-eaf4948e7741f835836c).

```json
{
  "japaneseSentence": "<p>昨日は、お茶を飲みながら、友達と話しました。</p>",
  "translation": "<p>Kemarin saya berbincang dengan teman sambil minum teh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f30b7580-62c5-52fb-aac9-e58e81f852d1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni, n4_tekuru. Isi yang ditinjau: 私が料理している間に、弟が帰ってきました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 43700a22f6a0234fbdcc044cb528725af0110402b76fae8b6a9ddbec001f490f. [Katalog sumber](../SOURCES.md#source-4974a11035613b617bd7).

```json
{
  "japaneseSentence": "<p>私が料理している間に、弟が帰ってきました。</p>",
  "translation": "<p>My younger brother came home while I was cooking.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f30b7580-62c5-52fb-aac9-e58e81f852d1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni, n4_tekuru. Isi yang ditinjau: 私が料理している間に、弟が帰ってきました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 0edbafbc9ce4a18aeeabc52d03281f860a84c2e53b475481154808c5f94280f7. [Katalog sumber](../SOURCES.md#source-1eaba73bf14c7c651a7b).

```json
{
  "japaneseSentence": "<p>私が料理している間に、弟が帰ってきました。</p>",
  "translation": "<p>Adik laki-laki saya pulang ketika saya sedang memasak.</p>"
}
```

##### Gain 2: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: One person performs two actions at the same time; attach ながら to the verb stem. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson while-during-and-in-the-middle; checksum a0cfe817aae5aebd8c4f254cf1f87e107e50148377624f47a8761a071a94b6ad. [Katalog sumber](../SOURCES.md#source-0f7031ce1f2ffa1d92b6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nagara",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nagara"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nagara",
    "description": "Practice the nagara pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "One person performs two actions at the same time; attach ながら to the verb stem."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nagara: Definisi skill Nagara: One person performs two actions at the same time; attach ながら to the verb stem.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson while-during-and-in-the-middle; checksum ce6932bdee24e7f07d27717c180b77d14b40d5b5d0182a6c3fd2d89badf5b61b. [Katalog sumber](../SOURCES.md#source-e42b44fc6c40cfd020e8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nagara",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nagara"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Dua Aksi dengan ながら",
    "description": "Satu orang melakukan dua tindakan bersamaan; tambahkan ながら pada pangkal kata kerja.",
    "grammar": {
      "meaning": "Satu orang melakukan dua tindakan bersamaan; tambahkan ながら pada pangkal kata kerja."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: An event occurs within the duration of another ongoing action, using ている間に. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson while-during-and-in-the-middle; checksum 6169008b0c5c74986c0f09357391e38a5bfd144147956308e1a9c65056398f7d. [Katalog sumber](../SOURCES.md#source-7339a0ee77a89c01f540).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiru Aida NI",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiru Aida NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Teiru Aida NI",
    "description": "Practice the teiru aida ni pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "An event occurs within the duration of another ongoing action, using ている間に."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_teiru_aida_ni: Definisi skill Teiru Aida NI: An event occurs within the duration of another ongoing action, using ている間に.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson while-during-and-in-the-middle; checksum cfd8288b0a021e702f9ef44250d783035282c186f9981e21004b15aa2c7a1153. [Katalog sumber](../SOURCES.md#source-51c1d42d0c0f56325f88).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiru Aida NI",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiru Aida NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kejadian Selama Aksi Lain",
    "description": "Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に.",
    "grammar": {
      "meaning": "Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:en](../SOURCES.md#source-e656dcccbe0c9bc84112) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_tokoro_da: Verbている + ところです / ところでした Verbている + ところだ / ところだった |
| [kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:id](../SOURCES.md#source-5f5961a914f083b81686) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_tokoro_da: Verbている + ところです / ところでした Verbている + ところだ / ところだった |
| [kotobahub:lesson_content_blocks:4ea2832a-915e-5b7d-bd0e-52ff5052f7b7:en](../SOURCES.md#source-061456808757b2a4969e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, n4_ta_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: In the middle of an action. Uraian membahas n4_teiru_tokoro_da, n4_ta_tokoro_da. Isi yang ditinjau: Use verbている + ところだ to say someone is in the middle of an action at the relevant moment. Keep the ongoing ている before ところ. A completed た-form would describe an action that has just finished. For a past scene, put past tense on the ending: ところだった or polite ところでした. |
| [kotobahub:lesson_content_blocks:4ea2832a-915e-5b7d-bd0e-52ff5052f7b7:id](../SOURCES.md#source-e7c57431816f03af8f17) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, n4_ta_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: In the middle of an action. Uraian membahas n4_teiru_tokoro_da, n4_ta_tokoro_da. Isi yang ditinjau: Use verbている + ところだ to say someone is in the middle of an action at the relevant moment. Keep the ongoing ている before ところ. A completed た-form would describe an action that has just finished. For a past scene, put past tense on the ending: ところだった or polite ところでした. |
| [kotobahub:lesson_content_blocks:5ae3f598-2117-58c5-8a31-551202c9f07e:en](../SOURCES.md#source-29d15ec4b83d67bd7aff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 今、夕飯を作っているところです。 |
| [kotobahub:lesson_content_blocks:5ae3f598-2117-58c5-8a31-551202c9f07e:id](../SOURCES.md#source-145120ba97750c681043) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 今、夕飯を作っているところです。 |
| [kotobahub:lesson_content_blocks:782bc0c6-4815-5521-a606-157f27297357:en](../SOURCES.md#source-5365ca1977741a0b46b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 電話が来たとき、メールを書いているところでした。 |
| [kotobahub:lesson_content_blocks:782bc0c6-4815-5521-a606-157f27297357:id](../SOURCES.md#source-481c276c315cac9d6491) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 電話が来たとき、メールを書いているところでした。 |
| [kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:en](../SOURCES.md#source-a8581277691ed0c9586d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Tokoro DA: Be in the middle of doing something right now, using ているところだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:id](../SOURCES.md#source-a97c9c6342e6fb21a39c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Tokoro DA: Be in the middle of doing something right now, using ているところだ.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_nagara",
        "title": "Nagara",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiru_aida_ni",
        "title": "Teiru Aida NI",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiru_aida_ni"
    ],
    "masteredSkillCodes": [
      "n4_nagara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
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
    "requestId": "91000000-0000-4000-8000-000000000197"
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
    "Kemampuan ながら didukung; kejadian lain dalam rentang kegiatan mendukung fokus ている間に. Pelaku berbeda saja tidak selalu menentukan 間 versus 間に; nilai note lengkap, bukan aturan satu ciri.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "while-during-and-in-the-middle"
    ],
    "target_skill_codes": [
      "n4_teiru_aida_ni"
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

34 sumber dari 4 chunk eligible; 24 gain positif dan 10 gain 0. V1: 4 judgment; v2: 34. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:329e79c1-34cc-5c33-9f44-13a456b77005:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan dua tindakan simultan oleh orang yang sama, bukan urutan tindakan. Teks Two actions by the same person: Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson while-during-and-in-the-middle; checksum 358f75193c358ecf8fe7ff56c6bcd1f51ea4a5d791295d8516126d8cd0bac551. [Katalog sumber](../SOURCES.md#source-5c05e590e94c2cf49178).

```json
{
  "body": "<p>Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people.</p>",
  "title": "Two actions by the same person"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:329e79c1-34cc-5c33-9f44-13a456b77005:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Two actions by the same person. Uraian membahas n4_nagara. Isi yang ditinjau: Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people.

Sumber ID, lesson while-during-and-in-the-middle; checksum d4a2a4599efa27855284f8f28b998d150dd5bdc4ac55eefad739d317a519e73a. [Katalog sumber](../SOURCES.md#source-62903f42185f18dd35a4).

```json
{
  "body": "<p>Tambahkan ながら pada pangkal masu, yaitu bagian sebelum ます: 聞きます → 聞きながら. Kegiatan setelah ながら adalah kegiatan utama. Kata kerja akhirnya menentukan waktu dan kesopanan. Gunakan untuk kegiatan bersamaan oleh orang yang sama, bukan langkah berurutan atau kegiatan oleh orang berbeda.</p>",
  "title": "Dua kegiatan oleh orang yang sama"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verbている + 間に | 寝ている間に、夕飯を作りました。 | 寝ている間に、夕飯を作った。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson while-during-and-in-the-middle; checksum a171ac6b3ce6f086e4db5c0314c81dec043346bdeca9b2f28659d350070314c9. [Katalog sumber](../SOURCES.md#source-07413afa27af33fcf32c).

```json
{
  "skillCode": "n4_teiru_aida_ni",
  "ALL": "<p>Verbている + 間に</p>",
  "POLITE": "<p>寝ている間に、夕飯を作りました。</p>",
  "STANDARD": "<p>寝ている間に、夕飯を作った。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Aturan bentuk untuk n4_teiru_aida_ni: Verbている + 間に 寝ている間に、夕飯を作りました。 寝ている間に、夕飯を作った。

Sumber ID, lesson while-during-and-in-the-middle; checksum 1248185bfadfb315d698f89ab94d53d9ba184bac1d9479b0d9249c0c3ad6df8c. [Katalog sumber](../SOURCES.md#source-1c89afdbd9799a81c0c1).

```json
{
  "skillCode": "n4_teiru_aida_ni",
  "ALL": "<p>Kata kerja bentukている + 間に</p>",
  "POLITE": "<p>寝ている間に、夕飯を作りました。</p>",
  "STANDARD": "<p>寝ている間に、夕飯を作った。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b223f69-497a-5cd7-b8fc-2a8ebef22d14:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 音楽を聞きながら、散歩します。

Sumber EN, lesson while-during-and-in-the-middle; checksum c52f7b2e91e82713a4e6fe80b26c9da08cf7b06d6f0c3c4600507b8b1de2c3d0. [Katalog sumber](../SOURCES.md#source-fb8a2e6431a992d46dc0).

```json
{
  "japaneseSentence": "<p>音楽を聞きながら、散歩します。</p>",
  "translation": "<p>I go for a walk while listening to music.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b223f69-497a-5cd7-b8fc-2a8ebef22d14:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 音楽を聞きながら、散歩します。

Sumber ID, lesson while-during-and-in-the-middle; checksum 0bd71539ab683ae78473d56b8893fba172f2f70c116699fa4812bae019f96e6c. [Katalog sumber](../SOURCES.md#source-7b25465e30ce6822e77c).

```json
{
  "japaneseSentence": "<p>音楽を聞きながら、散歩します。</p>",
  "translation": "<p>Saya berjalan-jalan sambil mendengarkan musik.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446f549c-423d-5573-b1cb-b624c98ef7e9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Choose the relationship, then the ending. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.

Sumber EN, lesson while-during-and-in-the-middle; checksum c7e2dfc874e3e21df3bcb23d5e2bb3911de715b277ed245aedb1fe1c4dcc90ef. [Katalog sumber](../SOURCES.md#source-ab062772cf7d39cb36de).

```json
{
  "body": "<p>One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.</p>",
  "title": "Choose the relationship, then the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446f549c-423d-5573-b1cb-b624c98ef7e9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Choose the relationship, then the ending. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.

Sumber ID, lesson while-during-and-in-the-middle; checksum a6954c3678300c36e00bd4137e92e8c9877be948287e65a4218c8a3d8a478a80. [Katalog sumber](../SOURCES.md#source-d8961e55d5e01857074b).

```json
{
  "body": "<p>Satu orang melakukan dua kegiatan bersamaan: pangkal + ながら. Peristiwa dalam rentang kegiatan yang berlangsung, dengan pelaku yang mungkin berbeda: ている間に. Kegiatan yang berlangsung pada saat tertentu: ているところだ. Kegiatan utama yang lampau tidak mengubah 飲みながら menjadi bentuk lampau; situasi lampau dengan ところ berakhir dengan だった atau でした.</p>",
  "title": "Pilih hubungannya, lalu akhirannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:553e074f-708f-5f58-ba32-6fd7608a56da:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Overlapping actions and what is happening now. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.

Sumber EN, lesson while-during-and-in-the-middle; checksum 482fc6ccf446376ecd0bffa1d29c96a3a9641a70d242588b49f59064373813a3. [Katalog sumber](../SOURCES.md#source-7be8e42190e98a7c2adf).

```json
{
  "body": "<p>With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.</p>",
  "title": "Overlapping actions and what is happening now"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:553e074f-708f-5f58-ba32-6fd7608a56da:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara, n4_teiru_aida_ni: Overlapping actions and what is happening now. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.

Sumber ID, lesson while-during-and-in-the-middle; checksum d59c0c61482868d1a3863564668c9e538b57271c91c3bc207c9bcd431864fbf1. [Katalog sumber](../SOURCES.md#source-428c0e8718cbf4035713).

```json
{
  "body": "<p>Dengan ながら, satu orang melakukan dua kegiatan bersamaan. Dengan ている間に, suatu peristiwa terjadi dalam rentang waktu kegiatan lain; pelakunya boleh berbeda. Dengan ているところだ, sampaikan kegiatan yang sedang dilakukan pada saat yang dibicarakan.</p>",
  "title": "Kegiatan bersamaan dan yang sedang berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:70e58417-214c-5c92-8de3-5bc8014017a5:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan peristiwa di dalam rentang kegiatan lain; pelaku boleh berbeda dan peristiwa kedua tidak harus sepanjang rentangnya. Teks An event within a time window: Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson while-during-and-in-the-middle; checksum 600f784e3521f82b1306613e5da63dbe2aa0ac994563fc147d6ae71b170dcdf6. [Katalog sumber](../SOURCES.md#source-7d06fc66986aa29619db).

```json
{
  "body": "<p>Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time.</p>",
  "title": "An event within a time window"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:70e58417-214c-5c92-8de3-5bc8014017a5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: An event within a time window. Uraian membahas n4_teiru_aida_ni. Isi yang ditinjau: Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time.

Sumber ID, lesson while-during-and-in-the-middle; checksum 08177f1efd312b21a71d1f693721f952cab3021275faa09b060cd3fe2c9fc5c7. [Katalog sumber](../SOURCES.md#source-7a6756541a21b70f4808).

```json
{
  "body": "<p>Gunakan kata kerja bentukている + 間に jika sesuatu terjadi selama suatu kegiatan berlangsung. Klausa pertama memberikan rentang waktu, dan klausa kedua menjelaskan peristiwa di dalamnya. Subjeknya boleh berbeda, dan peristiwa kedua tidak harus mengisi seluruh rentang tersebut. Di sini 間 dibaca あいだ. Klausa utama dapat berbentuk lampau, sedangkan ている menggambarkan kegiatan yang berlangsung pada waktu itu.</p>",
  "title": "Peristiwa dalam suatu rentang waktu"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb stem + ながら | 飲みながら、話しました。 | 飲みながら、話した。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson while-during-and-in-the-middle; checksum 6c5abc2f4c04e092212ca479307ea845dd30eb46165c7ef10c5ffa8ed176c9f1. [Katalog sumber](../SOURCES.md#source-d93009b4be44a8da0c11).

```json
{
  "skillCode": "n4_nagara",
  "ALL": "<p>Verb stem + ながら</p>",
  "POLITE": "<p>飲みながら、話しました。</p>",
  "STANDARD": "<p>飲みながら、話した。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Aturan bentuk untuk n4_nagara: Verb stem + ながら 飲みながら、話しました。 飲みながら、話した。

Sumber ID, lesson while-during-and-in-the-middle; checksum ad1e313e24b6fedb3825192a9309056149812ca89ede400f7fe3ce9a09a7c95c. [Katalog sumber](../SOURCES.md#source-4f1ae65fa8be54c389f0).

```json
{
  "skillCode": "n4_nagara",
  "ALL": "<p>Pangkal kata kerja + ながら</p>",
  "POLITE": "<p>飲みながら、話しました。</p>",
  "STANDARD": "<p>飲みながら、話した。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a604cb19-93ce-506d-bbd8-b1fbaa06ea45:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni. Isi yang ditinjau: 子どもが寝ている間に、私は夕飯を作りました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 9357c0c27f1e7bcba2c9ad7c92cb4644e556428cd942a09475c2916c57f3f894. [Katalog sumber](../SOURCES.md#source-f544df75b2f6c0e32fcb).

```json
{
  "japaneseSentence": "<p>子どもが寝ている間に、私は夕飯を作りました。</p>",
  "translation": "<p>I made dinner while the child was sleeping.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a604cb19-93ce-506d-bbd8-b1fbaa06ea45:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni. Isi yang ditinjau: 子どもが寝ている間に、私は夕飯を作りました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 7f2d49d53cd700b8cec4479b3ebeb9314253f176f3b42d740e0c599b220c525b. [Katalog sumber](../SOURCES.md#source-e51e0e53ad1a80e57088).

```json
{
  "japaneseSentence": "<p>子どもが寝ている間に、私は夕飯を作りました。</p>",
  "translation": "<p>Saya menyiapkan makan malam selama anak tidur.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d35ada9a-ee11-5bb9-b5e4-41f400f95540:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 昨日は、お茶を飲みながら、友達と話しました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 7b1c20cc2f0da315c382e989023aa01158df70cd00361e14bad0314f956de516. [Katalog sumber](../SOURCES.md#source-556ac5b50de9ce14061f).

```json
{
  "japaneseSentence": "<p>昨日は、お茶を飲みながら、友達と話しました。</p>",
  "translation": "<p>Yesterday, I talked with a friend while drinking tea.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d35ada9a-ee11-5bb9-b5e4-41f400f95540:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 昨日は、お茶を飲みながら、友達と話しました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 89792274de17c48da511ef8f3b6e3dab510168aeeaab2a92793dae27edca0e9c. [Katalog sumber](../SOURCES.md#source-eaf4948e7741f835836c).

```json
{
  "japaneseSentence": "<p>昨日は、お茶を飲みながら、友達と話しました。</p>",
  "translation": "<p>Kemarin saya berbincang dengan teman sambil minum teh.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f30b7580-62c5-52fb-aac9-e58e81f852d1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni, n4_tekuru. Isi yang ditinjau: 私が料理している間に、弟が帰ってきました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 43700a22f6a0234fbdcc044cb528725af0110402b76fae8b6a9ddbec001f490f. [Katalog sumber](../SOURCES.md#source-4974a11035613b617bd7).

```json
{
  "japaneseSentence": "<p>私が料理している間に、弟が帰ってきました。</p>",
  "translation": "<p>My younger brother came home while I was cooking.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f30b7580-62c5-52fb-aac9-e58e81f852d1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni, n4_tekuru. Isi yang ditinjau: 私が料理している間に、弟が帰ってきました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 0edbafbc9ce4a18aeeabc52d03281f860a84c2e53b475481154808c5f94280f7. [Katalog sumber](../SOURCES.md#source-1eaba73bf14c7c651a7b).

```json
{
  "japaneseSentence": "<p>私が料理している間に、弟が帰ってきました。</p>",
  "translation": "<p>Adik laki-laki saya pulang ketika saya sedang memasak.</p>"
}
```

##### Gain 1: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: One person performs two actions at the same time; attach ながら to the verb stem. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson while-during-and-in-the-middle; checksum a0cfe817aae5aebd8c4f254cf1f87e107e50148377624f47a8761a071a94b6ad. [Katalog sumber](../SOURCES.md#source-0f7031ce1f2ffa1d92b6).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nagara",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nagara"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nagara",
    "description": "Practice the nagara pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "One person performs two actions at the same time; attach ながら to the verb stem."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_nagara menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Nagara: One person performs two actions at the same time; attach ながら to the verb stem.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson while-during-and-in-the-middle; checksum ce6932bdee24e7f07d27717c180b77d14b40d5b5d0182a6c3fd2d89badf5b61b. [Katalog sumber](../SOURCES.md#source-e42b44fc6c40cfd020e8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nagara",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nagara"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Dua Aksi dengan ながら",
    "description": "Satu orang melakukan dua tindakan bersamaan; tambahkan ながら pada pangkal kata kerja.",
    "grammar": {
      "meaning": "Satu orang melakukan dua tindakan bersamaan; tambahkan ながら pada pangkal kata kerja."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: An event occurs within the duration of another ongoing action, using ている間に. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson while-during-and-in-the-middle; checksum 6169008b0c5c74986c0f09357391e38a5bfd144147956308e1a9c65056398f7d. [Katalog sumber](../SOURCES.md#source-7339a0ee77a89c01f540).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiru Aida NI",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiru Aida NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Teiru Aida NI",
    "description": "Practice the teiru aida ni pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "An event occurs within the duration of another ongoing action, using ている間に."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_teiru_aida_ni: Definisi skill Teiru Aida NI: An event occurs within the duration of another ongoing action, using ている間に.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson while-during-and-in-the-middle; checksum cfd8288b0a021e702f9ef44250d783035282c186f9981e21004b15aa2c7a1153. [Katalog sumber](../SOURCES.md#source-51c1d42d0c0f56325f88).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiru Aida NI",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiru Aida NI"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Kejadian Selama Aksi Lain",
    "description": "Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に.",
    "grammar": {
      "meaning": "Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:en](../SOURCES.md#source-e656dcccbe0c9bc84112) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_tokoro_da: Verbている + ところです / ところでした Verbている + ところだ / ところだった |
| [kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:id](../SOURCES.md#source-5f5961a914f083b81686) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_tokoro_da: Verbている + ところです / ところでした Verbている + ところだ / ところだった |
| [kotobahub:lesson_content_blocks:4ea2832a-915e-5b7d-bd0e-52ff5052f7b7:en](../SOURCES.md#source-061456808757b2a4969e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, n4_ta_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: In the middle of an action. Uraian membahas n4_teiru_tokoro_da, n4_ta_tokoro_da. Isi yang ditinjau: Use verbている + ところだ to say someone is in the middle of an action at the relevant moment. Keep the ongoing ている before ところ. A completed た-form would describe an action that has just finished. For a past scene, put past tense on the ending: ところだった or polite ところでした. |
| [kotobahub:lesson_content_blocks:4ea2832a-915e-5b7d-bd0e-52ff5052f7b7:id](../SOURCES.md#source-e7c57431816f03af8f17) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, n4_ta_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: In the middle of an action. Uraian membahas n4_teiru_tokoro_da, n4_ta_tokoro_da. Isi yang ditinjau: Use verbている + ところだ to say someone is in the middle of an action at the relevant moment. Keep the ongoing ている before ところ. A completed た-form would describe an action that has just finished. For a past scene, put past tense on the ending: ところだった or polite ところでした. |
| [kotobahub:lesson_content_blocks:5ae3f598-2117-58c5-8a31-551202c9f07e:en](../SOURCES.md#source-29d15ec4b83d67bd7aff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 今、夕飯を作っているところです。 |
| [kotobahub:lesson_content_blocks:5ae3f598-2117-58c5-8a31-551202c9f07e:id](../SOURCES.md#source-145120ba97750c681043) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 今、夕飯を作っているところです。 |
| [kotobahub:lesson_content_blocks:782bc0c6-4815-5521-a606-157f27297357:en](../SOURCES.md#source-5365ca1977741a0b46b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 電話が来たとき、メールを書いているところでした。 |
| [kotobahub:lesson_content_blocks:782bc0c6-4815-5521-a606-157f27297357:id](../SOURCES.md#source-481c276c315cac9d6491) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 電話が来たとき、メールを書いているところでした。 |
| [kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:en](../SOURCES.md#source-a8581277691ed0c9586d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Tokoro DA: Be in the middle of doing something right now, using ているところだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:id](../SOURCES.md#source-a97c9c6342e6fb21a39c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Tokoro DA: Be in the middle of doing something right now, using ているところだ.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:while-during-and-in-the-middle tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-098 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
