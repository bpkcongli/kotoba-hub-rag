# main-059 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Family: lesson-family:ease-difficulty-and-emotional-signals+while-during-and-in-the-middle. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Simultan berubah berurutan, tetapi alasan dan negasi membaca pesan benar; perlu menilai hubungan antarklausa.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Hubungan simultan mendengarkan radio sambil memasak berubah menjadi urutan setelah mendengarkan radio. Hubungan waktu inti berubah; anchor meaning20.

Catatan ground truth ADR v1:

REVISI: sambil mendengarkan radio menjadi setelah mendengarkan radio. Hubungan simultan versus urutan pada tindakan utama berubah; usulkan meaning20/final49, bukan40/79. Alasan dan negasi membaca pesan tetap benar.

## evaluate: input runtime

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
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nagara"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nagara",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
        "level": 1
      },
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000118"
  },
  "question": {
    "skillCode": "n4_nagara",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "I cook while listening to the radio, but I do not read messages at the same time because it is hard to concentrate.",
    "referenceAnswer": "ラジオを聞きながら料理をしますが、集中しにくいので、同時にメッセージは読みません。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ラジオをきいてからりょうりをします。しゅうちゅうしにくいので、りょうりちゅうにメッセージはよみません。",
    "normalizedKanji": "ラジオを聞いてから料理をします。集中しにくいので、料理中にメッセージは読みません。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Hubungan simultan mendengarkan radio sambil memasak berubah menjadi urutan setelah mendengarkan radio. Hubungan waktu inti berubah; anchor meaning20. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Hubungan simultan mendengarkan radio sambil memasak berubah menjadi urutan setelah mendengarkan radio. Hubungan waktu inti berubah; anchor meaning20.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 49,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 20,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "ラジオを聞いてから料理をします。集中しにくいので、料理中にメッセージは読みません。",
      "ラジオをきいてからりょうりをします。しゅうちゅうしにくいので、りょうりちゅうにメッセージはよみません。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

17 sumber dari 2 chunk eligible; 7 gain positif dan 10 gain 0. V1: 2 judgment; v2: 17. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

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

##### Gain 1: kotobahub:lesson_content_blocks:3b223f69-497a-5cd7-b8fc-2a8ebef22d14:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 音楽を聞きながら、散歩します。

Sumber EN, lesson while-during-and-in-the-middle; checksum c52f7b2e91e82713a4e6fe80b26c9da08cf7b06d6f0c3c4600507b8b1de2c3d0. [Katalog sumber](../SOURCES.md#source-fb8a2e6431a992d46dc0).

```json
{
  "japaneseSentence": "<p>音楽を聞きながら、散歩します。</p>",
  "translation": "<p>I go for a walk while listening to music.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446f549c-423d-5573-b1cb-b624c98ef7e9:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Choose the relationship, then the ending. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.

Sumber EN, lesson while-during-and-in-the-middle; checksum c7e2dfc874e3e21df3bcb23d5e2bb3911de715b277ed245aedb1fe1c4dcc90ef. [Katalog sumber](../SOURCES.md#source-ab062772cf7d39cb36de).

```json
{
  "body": "<p>One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.</p>",
  "title": "Choose the relationship, then the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:553e074f-708f-5f58-ba32-6fd7608a56da:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Overlapping actions and what is happening now. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.

Sumber EN, lesson while-during-and-in-the-middle; checksum 482fc6ccf446376ecd0bffa1d29c96a3a9641a70d242588b49f59064373813a3. [Katalog sumber](../SOURCES.md#source-7be8e42190e98a7c2adf).

```json
{
  "body": "<p>With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.</p>",
  "title": "Overlapping actions and what is happening now"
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

##### Gain 1: kotobahub:lesson_content_blocks:d35ada9a-ee11-5bb9-b5e4-41f400f95540:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nagara: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 昨日は、お茶を飲みながら、友達と話しました。

Sumber EN, lesson while-during-and-in-the-middle; checksum 7b1c20cc2f0da315c382e989023aa01158df70cd00361e14bad0314f956de516. [Katalog sumber](../SOURCES.md#source-556ac5b50de9ce14061f).

```json
{
  "japaneseSentence": "<p>昨日は、お茶を飲みながら、友達と話しました。</p>",
  "translation": "<p>Yesterday, I talked with a friend while drinking tea.</p>"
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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:en](../SOURCES.md#source-07413afa27af33fcf32c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_aida_ni, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_aida_ni: Verbている + 間に 寝ている間に、夕飯を作りました。 寝ている間に、夕飯を作った。 |
| [kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:en](../SOURCES.md#source-e656dcccbe0c9bc84112) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_tokoro_da: Verbている + ところです / ところでした Verbている + ところだ / ところだった |
| [kotobahub:lesson_content_blocks:4ea2832a-915e-5b7d-bd0e-52ff5052f7b7:en](../SOURCES.md#source-061456808757b2a4969e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, n4_ta_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: In the middle of an action. Uraian membahas n4_teiru_tokoro_da, n4_ta_tokoro_da. Isi yang ditinjau: Use verbている + ところだ to say someone is in the middle of an action at the relevant moment. Keep the ongoing ている before ところ. A completed た-form would describe an action that has just finished. For a past scene, put past tense on the ending: ところだった or polite ところでした. |
| [kotobahub:lesson_content_blocks:5ae3f598-2117-58c5-8a31-551202c9f07e:en](../SOURCES.md#source-29d15ec4b83d67bd7aff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 今、夕飯を作っているところです。 |
| [kotobahub:lesson_content_blocks:70e58417-214c-5c92-8de3-5bc8014017a5:en](../SOURCES.md#source-7d06fc66986aa29619db) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_aida_ni, bukan fungsi skill yang diperlukan pada operasi ini: An event within a time window. Uraian membahas n4_teiru_aida_ni. Isi yang ditinjau: Use verbている + 間に when something happens within an ongoing activity. The first clause supplies the time window, and the second tells what happens within it. The subjects may differ, and the second event need not occupy the whole window. Read 間 as あいだ here. The main clause can be past while ている presents the activity as ongoing at that time. |
| [kotobahub:lesson_content_blocks:782bc0c6-4815-5521-a606-157f27297357:en](../SOURCES.md#source-5365ca1977741a0b46b7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 電話が来たとき、メールを書いているところでした。 |
| [kotobahub:lesson_content_blocks:a604cb19-93ce-506d-bbd8-b1fbaa06ea45:en](../SOURCES.md#source-f544df75b2f6c0e32fcb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_aida_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_aida_ni. Isi yang ditinjau: 子どもが寝ている間に、私は夕飯を作りました。 |
| [kotobahub:lesson_content_blocks:f30b7580-62c5-52fb-aac9-e58e81f852d1:en](../SOURCES.md#source-4974a11035613b617bd7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_aida_ni, n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_aida_ni, n4_tekuru. Isi yang ditinjau: 私が料理している間に、弟が帰ってきました。 |
| [kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:en](../SOURCES.md#source-a8581277691ed0c9586d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Tokoro DA: Be in the middle of doing something right now, using ているところだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:en](../SOURCES.md#source-7339a0ee77a89c01f540) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_aida_ni, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Aida NI: An event occurs within the duration of another ongoing action, using ている間に.. Identitas fungsi berasal dari isi definisi skill ini. |

#### Evidence pendamping di luar filter runtime

Sesuai keputusan pengguna 14 Desember 2026, filter evaluate tetap. Evidence berikut dari review ADR disimpan untuk penilaian pedagogis, terpisah dari universe dan denominator retrieval. Sumber ini tidak dianggap gain 0.

- Usulan ADR gain 1: [kotobahub:lesson_content_blocks:cd26895a-41bb-54ee-9a10-9b7b7b1f88ac:en](../SOURCES.md#source-83019a514769a9f2184f). Membedakan kemudahan/kesulitan tindakan dari tanda keinginan; mendukung pemetaan pola yang dimaksud pelajar. Teks Describe ease and signs of feeling: Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

```json
{
  "body": "<p>Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read.</p>",
  "title": "Describe ease and signs of feeling"
}
```

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-011/016 (v1–v4) menilai tujuan pergi atau interval jam dari–sampai; urutan, fase, atau status tindakan di sini memiliki proposisi baru, bukan hanya pergantian nama pada interval pilot. Family lesson-family:ease-difficulty-and-emotional-signals+while-during-and-in-the-middle tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-059 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
