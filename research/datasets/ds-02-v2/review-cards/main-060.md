# main-060 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/id.

Family: lesson-family:gratitude-and-unintended-outcome+while-during-and-in-the-middle. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Interval kegiatan, pelaku lain dan penyelesaian penuh sesuai; memerlukan pemeriksaan interval dan aspek.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

間に memberi rentang mencuci; 弟 dan ケーキを全部食べてしまいました menjaga pelaku dan penyelesaian seluruh kue. 100 didukung; elipsis kepemilikan sah dalam konteks.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "title": "Kejadian Selama Aksi Lain",
        "lessonSlug": "while-during-and-in-the-middle",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_shimau",
        "title": "Hasil Tindakan dengan てしまう",
        "lessonSlug": "gratitude-and-unintended-outcome",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiru_aida_ni"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_teiru_aida_ni",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "while-during-and-in-the-middle",
        "level": 1
      },
      {
        "lessonSlug": "gratitude-and-unintended-outcome",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000120"
  },
  "question": {
    "skillCode": "n4_teiru_aida_ni",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Ketika saya sedang mencuci piring, adik laki-laki saya menghabiskan seluruh kuenya.",
    "referenceAnswer": "私が皿を洗っている間に、弟がケーキを全部食べてしまいました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "わたしがさらをあらっているあいだに、おとうとがケーキをぜんぶたべてしまいました。",
    "normalizedKanji": "私が皿を洗っている間に、弟がケーキを全部食べてしまいました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Interval kegiatan, pelaku lain dan penyelesaian penuh sesuai; memerlukan pemeriksaan interval dan aspek. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "間に memberi rentang mencuci; 弟 dan ケーキを全部食べてしまいました menjaga pelaku dan penyelesaian seluruh kue. 100 didukung; elipsis kepemilikan sah dalam konteks.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Interval kegiatan, pelaku lain dan penyelesaian penuh sesuai; memerlukan pemeriksaan interval dan aspek.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 100,
    "expected_is_correct": true,
    "assessment": {
      "meaning": 60,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "私が皿を洗っている間に、弟がケーキを全部食べてしまいました。",
      "わたしがさらをあらっているあいだに、おとうとがケーキをぜんぶたべてしまいました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

17 sumber dari 2 chunk eligible; 7 gain positif dan 10 gain 0. V1: 2 judgment; v2: 17. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:33a061ca-d0b4-5187-bdce-427645a9c8e9:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentukている + 間に | 寝ている間に、夕飯を作りました。 | 寝ている間に、夕飯を作った。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson while-during-and-in-the-middle; checksum 1248185bfadfb315d698f89ab94d53d9ba184bac1d9479b0d9249c0c3ad6df8c. [Katalog sumber](../SOURCES.md#source-1c89afdbd9799a81c0c1).

```json
{
  "skillCode": "n4_teiru_aida_ni",
  "ALL": "<p>Kata kerja bentukている + 間に</p>",
  "POLITE": "<p>寝ている間に、夕飯を作りました。</p>",
  "STANDARD": "<p>寝ている間に、夕飯を作った。</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:446f549c-423d-5573-b1cb-b624c98ef7e9:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Choose the relationship, then the ending. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: One person doing two things together: stem + ながら. An event inside an ongoing time window, possibly with a different actor: ている間に. An action underway at a particular moment: ているところだ. A past main action does not change 飲みながら into a past form; a past scene with ところ ends in だった or でした.

Sumber ID, lesson while-during-and-in-the-middle; checksum a6954c3678300c36e00bd4137e92e8c9877be948287e65a4218c8a3d8a478a80. [Katalog sumber](../SOURCES.md#source-d8961e55d5e01857074b).

```json
{
  "body": "<p>Satu orang melakukan dua kegiatan bersamaan: pangkal + ながら. Peristiwa dalam rentang kegiatan yang berlangsung, dengan pelaku yang mungkin berbeda: ている間に. Kegiatan yang berlangsung pada saat tertentu: ているところだ. Kegiatan utama yang lampau tidak mengubah 飲みながら menjadi bentuk lampau; situasi lampau dengan ところ berakhir dengan だった atau でした.</p>",
  "title": "Pilih hubungannya, lalu akhirannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:553e074f-708f-5f58-ba32-6fd7608a56da:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Overlapping actions and what is happening now. Uraian membahas n4_nagara, n4_teiru_aida_ni, n4_teiru_tokoro_da. Isi yang ditinjau: With ながら, one person does two things at once. With ている間に, an event happens within the time another activity is going on; the people can be different. With ているところだ, report the activity underway at the relevant moment.

Sumber ID, lesson while-during-and-in-the-middle; checksum d59c0c61482868d1a3863564668c9e538b57271c91c3bc207c9bcd431864fbf1. [Katalog sumber](../SOURCES.md#source-428c0e8718cbf4035713).

```json
{
  "body": "<p>Dengan ながら, satu orang melakukan dua kegiatan bersamaan. Dengan ている間に, suatu peristiwa terjadi dalam rentang waktu kegiatan lain; pelakunya boleh berbeda. Dengan ているところだ, sampaikan kegiatan yang sedang dilakukan pada saat yang dibicarakan.</p>",
  "title": "Kegiatan bersamaan dan yang sedang berlangsung"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:70e58417-214c-5c92-8de3-5bc8014017a5:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan peristiwa di dalam rentang kegiatan lain; pelaku boleh berbeda dan peristiwa kedua tidak harus sepanjang rentangnya. Teks Peristiwa dalam suatu rentang waktu: Gunakan kata kerja bentukている + 間に jika sesuatu terjadi selama suatu kegiatan berlangsung. Klausa pertama memberikan rentang waktu, dan klausa kedua menjelaskan peristiwa di dalamnya. Subjeknya boleh berbeda, dan peristiwa kedua tidak harus mengisi seluruh rentang tersebut. Di sini 間 dibaca あいだ. Klausa utama dapat berbentuk lampau, sedangkan ている menggambarkan kegiatan yang berlangsung pada waktu itu. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson while-during-and-in-the-middle; checksum 08177f1efd312b21a71d1f693721f952cab3021275faa09b060cd3fe2c9fc5c7. [Katalog sumber](../SOURCES.md#source-7a6756541a21b70f4808).

```json
{
  "body": "<p>Gunakan kata kerja bentukている + 間に jika sesuatu terjadi selama suatu kegiatan berlangsung. Klausa pertama memberikan rentang waktu, dan klausa kedua menjelaskan peristiwa di dalamnya. Subjeknya boleh berbeda, dan peristiwa kedua tidak harus mengisi seluruh rentang tersebut. Di sini 間 dibaca あいだ. Klausa utama dapat berbentuk lampau, sedangkan ている menggambarkan kegiatan yang berlangsung pada waktu itu.</p>",
  "title": "Peristiwa dalam suatu rentang waktu"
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

##### Gain 1: kotobahub:lesson_content_blocks:f30b7580-62c5-52fb-aac9-e58e81f852d1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiru_aida_ni: Contoh Jepang memperagakan n4_teiru_aida_ni, n4_tekuru. Isi yang ditinjau: 私が料理している間に、弟が帰ってきました。

Sumber ID, lesson while-during-and-in-the-middle; checksum 0edbafbc9ce4a18aeeabc52d03281f860a84c2e53b475481154808c5f94280f7. [Katalog sumber](../SOURCES.md#source-1eaba73bf14c7c651a7b).

```json
{
  "japaneseSentence": "<p>私が料理している間に、弟が帰ってきました。</p>",
  "translation": "<p>Adik laki-laki saya pulang ketika saya sedang memasak.</p>"
}
```

##### Gain 2: kotobahub:skills:f9cbf213-bf59-55bb-ba55-8ad498e4e232:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Suatu kejadian berlangsung dalam rentang aksi lain yang sedang berjalan, memakai ている間に. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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
| [kotobahub:lesson_content_blocks:329e79c1-34cc-5c33-9f44-13a456b77005:id](../SOURCES.md#source-62903f42185f18dd35a4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nagara, bukan fungsi skill yang diperlukan pada operasi ini: Two actions by the same person. Uraian membahas n4_nagara. Isi yang ditinjau: Attach ながら to the masu-stem, the part before ます: 聞きます → 聞きながら. The action after ながら is the main action. Its final verb supplies tense and politeness. Use this for simultaneous actions by the same person, not successive steps or actions by different people. |
| [kotobahub:lesson_content_blocks:3b223f69-497a-5cd7-b8fc-2a8ebef22d14:id](../SOURCES.md#source-7b25465e30ce6822e77c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nagara, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 音楽を聞きながら、散歩します。 |
| [kotobahub:lesson_content_blocks:40fef223-fe90-51b5-9dc0-5a1749e66889:id](../SOURCES.md#source-5f5961a914f083b81686) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiru_tokoro_da: Verbている + ところです / ところでした Verbている + ところだ / ところだった |
| [kotobahub:lesson_content_blocks:4ea2832a-915e-5b7d-bd0e-52ff5052f7b7:id](../SOURCES.md#source-e7c57431816f03af8f17) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, n4_ta_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: In the middle of an action. Uraian membahas n4_teiru_tokoro_da, n4_ta_tokoro_da. Isi yang ditinjau: Use verbている + ところだ to say someone is in the middle of an action at the relevant moment. Keep the ongoing ている before ところ. A completed た-form would describe an action that has just finished. For a past scene, put past tense on the ending: ところだった or polite ところでした. |
| [kotobahub:lesson_content_blocks:5ae3f598-2117-58c5-8a31-551202c9f07e:id](../SOURCES.md#source-145120ba97750c681043) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 今、夕飯を作っているところです。 |
| [kotobahub:lesson_content_blocks:782bc0c6-4815-5521-a606-157f27297357:id](../SOURCES.md#source-481c276c315cac9d6491) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiru_tokoro_da. Isi yang ditinjau: 電話が来たとき、メールを書いているところでした。 |
| [kotobahub:lesson_content_blocks:7ea70377-5d72-5835-9129-37468a866875:id](../SOURCES.md#source-4f1ae65fa8be54c389f0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nagara, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nagara: Verb stem + ながら 飲みながら、話しました。 飲みながら、話した。 |
| [kotobahub:lesson_content_blocks:d35ada9a-ee11-5bb9-b5e4-41f400f95540:id](../SOURCES.md#source-eaf4948e7741f835836c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nagara, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nagara. Isi yang ditinjau: 昨日は、お茶を飲みながら、友達と話しました。 |
| [kotobahub:skills:4c2bfcf7-53ed-55e8-b6f9-963c3ce36c4c:id](../SOURCES.md#source-e42b44fc6c40cfd020e8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nagara, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nagara: One person performs two actions at the same time; attach ながら to the verb stem.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9346900a-0ac3-584d-a4e8-b3de64bc37be:id](../SOURCES.md#source-a97c9c6342e6fb21a39c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiru_tokoro_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiru Tokoro DA: Be in the middle of doing something right now, using ているところだ.. Identitas fungsi berasal dari isi definisi skill ini. |

#### Evidence pendamping di luar filter runtime

Sesuai keputusan pengguna 14 Desember 2026, filter evaluate tetap. Evidence berikut dari review ADR disimpan untuk penilaian pedagogis, terpisah dari universe dan denominator retrieval. Sumber ini tidak dianggap gain 0.

- Usulan ADR gain 1: [kotobahub:lesson_content_blocks:08f81906-75b9-5a21-bb49-e73f15b35667:id](../SOURCES.md#source-283bc29c0a355e78c72f). Menjelaskan hasil yang disayangkan/tidak disengaja tanpa menyatakan semua てしまう selalu berarti tidak sengaja. Teks Hasil yang tidak diinginkan atau tidak disengaja: Kata kerja bentuk て + しまう dapat menyampaikan tindakan yang disayangkan, tidak disengaja, atau disesali pembicara. Letakkan penanda waktu dan kesopanan pada しまう: 忘れてしまいました menyatakan kejadian yang sudah terjadi. Nuansanya ditentukan oleh situasi sekaligus bentuknya; てしまう tidak selalu berarti bahwa tindakannya tidak disengaja. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

```json
{
  "body": "<p>Kata kerja bentuk て + しまう dapat menyampaikan tindakan yang disayangkan, tidak disengaja, atau disesali pembicara. Letakkan penanda waktu dan kesopanan pada しまう: 忘れてしまいました menyatakan kejadian yang sudah terjadi. Nuansanya ditentukan oleh situasi sekaligus bentuknya; てしまう tidak selalu berarti bahwa tindakannya tidak disengaja.</p>",
  "title": "Hasil yang tidak diinginkan atau tidak disengaja"
}
```

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:gratitude-and-unintended-outcome+while-during-and-in-the-middle tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-060 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
