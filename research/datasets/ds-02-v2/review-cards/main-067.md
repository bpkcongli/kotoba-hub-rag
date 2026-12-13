# main-067 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/id.

Family: lesson-family:if-when-and-possible-cases. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Speaker Hana menetapkan penerima bantuan dan pihak yang selesai lebih awal. Seluruh klausa Hana says ikut diterjemahkan. AMBIGUOUS menguji pemetaan pronomina dalam ujaran bersyarat yang dapat diselesaikan dari konteks eksplisit; bukan ambiguitas peran material yang tetap tidak terselesaikan. ば tetap target, ujaran bahasa pendamping; irisan prasyarat ujaran dengan pilot memerlukan review split ulang.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Speaker Hana menetapkan penerima bantuan dan pihak yang selesai lebih awal. Seluruh klausa Hana says ikut diterjemahkan. AMBIGUOUS menguji pemetaan pronomina dalam ujaran bersyarat yang dapat diselesaikan dari konteks eksplisit; bukan ambiguitas peran material yang tetap tidak terselesaikan. ば tetap target, ujaran bahasa pendamping; irisan prasyarat ujaran dengan pilot memerlukan review split ulang.

Catatan ground truth ADR v1:

MISMATCH POLICY: dia dapat menunjuk Yui atau Hana, menentukan pihak yang selesai lebih awal. Reference dan submitted memilih pihak berbeda. Policy materialSourceAmbiguity=UNGRADABLE perlu diterapkan atau sumber diperjelas; jangan menganggap semua pembacaan otomatis scored100.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_ba_conditional",
        "title": "Syarat dengan ば",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Pelajar sintetis melatih skill katalog ini; jawaban yang dikirim dinilai secara terpisah."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
        "level": 1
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
    "requestId": "91000000-0000-4000-8000-000000000134"
  },
  "question": {
    "skillCode": "n4_ba_conditional",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "ID",
    "answerLanguage": "JA",
    "sourceSentence": "Hana berkata, 'Jika Yui membantu saya, saya akan selesai lebih awal.'",
    "referenceAnswer": "ハナさんは「ユイさんが私を手伝えば、私は早く終わります」と言っています。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "ハナさんは「ユイさんがわたしをてつだえば、わたしははやくおわります」といっています。",
    "normalizedKanji": "ハナさんは「ユイさんが私を手伝えば、私は早く終わります」と言っています。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Speaker Hana menetapkan penerima bantuan dan pihak yang selesai lebih awal. Seluruh klausa Hana says ikut diterjemahkan. AMBIGUOUS menguji pemetaan pronomina dalam ujaran bersyarat yang dapat diselesaikan dari konteks eksplisit; bukan ambiguitas peran material yang tetap tidak terselesaikan. ば tetap target, ujaran bahasa pendamping; irisan prasyarat ujaran dengan pilot memerlukan review split ulang. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Speaker Hana menetapkan penerima bantuan dan pihak yang selesai lebih awal. Seluruh klausa Hana says ikut diterjemahkan. AMBIGUOUS menguji pemetaan pronomina dalam ujaran bersyarat yang dapat diselesaikan dari konteks eksplisit; bukan ambiguitas peran material yang tetap tidak terselesaikan. ば tetap target, ujaran bahasa pendamping; irisan prasyarat ujaran dengan pilot memerlukan review split ulang.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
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
      "ハナさんは「ユイさんが私を手伝えば、私は早く終わります」と言っています。",
      "ハナさんは「ユイさんがわたしをてつだえば、わたしははやくおわります」といっています。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

16 sumber dari 3 chunk eligible; 5 gain positif dan 11 gain 0. V1: 2 judgment; v2: 16. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale ID dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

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

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_ba_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber ID, lesson if-when-and-possible-cases; checksum b028805ef6f53d265dab70d8c33234d9a4c06c767bd866b2bee7dcb4887c947b. [Katalog sumber](../SOURCES.md#source-692dc83f818f2c4ae979).

```json
{
  "body": "<p>Jelaskan apa yang terjadi jika suatu syarat terpenuhi, apa yang biasanya terjadi dalam suatu situasi, atau apa yang harus dilakukan dalam keadaan tertentu. Pelajaran ini memperkenalkan たら・ば・と・場合は. Beberapa situasi memungkinkan lebih dari satu bentuk kondisional. Pilih pola sesuai tujuan Anda: kegiatan setelah syarat terpenuhi, syarat yang menghasilkan sesuatu, akibat yang berulang, atau petunjuk untuk keadaan tertentu.</p>",
  "title": "Pilih hubungan antara syarat dan hasil"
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

##### Gain 1: kotobahub:lesson_content_blocks:e29883d8-c12f-54ba-b071-04839a326af8:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membandingkan hubungan syarat-hasil, hasil otomatis, permintaan, dan petunjuk keadaan; juga mengakui tumpang tindih bentuk yang sah. Teks Periksa hasil yang dimaksud: Untuk permintaan setelah sesuatu selesai, gunakan たら: 食べたら、電話してください。 Untuk akibat otomatis, gunakan と: 押すと、開きます。 Untuk syarat yang mengarah pada suatu hasil, ば dapat menyatakan hubungannya: 安ければ、買います。 Untuk petunjuk yang mencakup keadaan tertentu, gunakan 場合は. Ini adalah titik awal yang berguna, bukan empat makna yang tidak pernah tumpang tindih. Periksa juga kata sebelum penghubungnya: nomina dan adjektiva な tidak dihubungkan dengan cara yang sama seperti verba. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson if-when-and-possible-cases; checksum 2a236cfeac76c527eec4ca89adf504fda055d160463895ff40c5ca477a80a6c7. [Katalog sumber](../SOURCES.md#source-8c33b3a881f98c080608).

```json
{
  "body": "<p>Untuk permintaan setelah sesuatu selesai, gunakan たら: 食べたら、電話してください。 Untuk akibat otomatis, gunakan と: 押すと、開きます。 Untuk syarat yang mengarah pada suatu hasil, ば dapat menyatakan hubungannya: 安ければ、買います。 Untuk petunjuk yang mencakup keadaan tertentu, gunakan 場合は. Ini adalah titik awal yang berguna, bukan empat makna yang tidak pernah tumpang tindih. Periksa juga kata sebelum penghubungnya: nomina dan adjektiva な tidak dihubungkan dengan cara yang sama seperti verba.</p>",
  "title": "Periksa hasil yang dimaksud"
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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:16690da2-48f3-550d-a3b6-85a967b299e4:id](../SOURCES.md#source-683e6b7524a58eeefc6e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_conditional, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tara_conditional, n5_request_te_kudasai. Isi yang ditinjau: 明日、暇だったら、手伝ってください。 |
| [kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:id](../SOURCES.md#source-8e5931bd523fd04ff147) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_to_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_to_conditional: Conditional と often connects a situation to a natural, automatic, or recurring consequence: 春になると、暖かくなります。 Attach it to a plain nonpast verb or い-adjective. After a noun or な-adjective, include だ: 子どもだと・静かだと. This use describes the result that follows in that situation. It does not mean every real-world result is guaranteed. Do not use this result pattern for a request or an invitation such as "please call" or "let's go". このボタンを押すと、ドアが開きます。 Keep plain 押す before と; the final 開きます makes the sentence polite. このボタンを押すと、ドアが開く。 The door opening is the automatic result of pressing this button. |
| [kotobahub:lesson_content_blocks:54983f9a-73e2-585d-a9ef-d12e1bfba64f:id](../SOURCES.md#source-eecf4bb48a2e1cf74801) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_conditional, n5_existence_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tara_conditional, n5_existence_aru. Isi yang ditinjau: 昨日、家に帰ったら、机の上に手紙がありました。 |
| [kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:id](../SOURCES.md#source-4e672a5954ec1dce5667) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tara_conditional: Build たら from the plain past form plus ら: 食べた → 食べたら. For an い-adjective, use 安かったら; for a noun or な-adjective, use 学生だったら・暇だったら. The result follows once the condition is met. This can describe a future possibility, an invitation, or a request. The past-shaped form does not by itself put the situation in the past: 明日、暇だったら means "if you are free tomorrow". In a past narrative, it can also introduce something discovered after the first action: 家に帰ったら、手紙がありました。 昼ご飯を食べたら、出かけます。 Put politeness on the final verb. Keep plain 食べたら before it, rather than attaching ら to 食べました。 昼ご飯を食べたら、出かける。 First the eating finishes; then the speaker goes out. The final 出かける makes this a plain sentence. |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:id](../SOURCES.md#source-d2d13dabd1ac0970f8e6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:id](../SOURCES.md#source-be76e0863d76b641029e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:id](../SOURCES.md#source-64bbacb9254b1b9f5730) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_to_conditional, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。 |
| [kotobahub:lesson_content_blocks:f7ea02f5-198d-55f8-b595-ae92dc466dda:id](../SOURCES.md#source-d6ce2cb1f5372bbf9924) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_conditional, n5_existence_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tara_conditional, n5_existence_aru. Isi yang ditinjau: 時間があったら、いっしょにお茶を飲みましょう。 |
| [kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:id](../SOURCES.md#source-44e4ea089c9d30e04f53) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_to_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TO Conditional: Link a condition to an expected, automatic or recurring result with と.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:id](../SOURCES.md#source-dd29a1a2feb703130c1d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:id](../SOURCES.md#source-a2b2fecbdb3d17b87f26) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tara_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tara Conditional: If or when a condition is met, using a plain past form followed by ら; the condition need not refer to past time.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-014 (v1–v4) menguji elipsis penutur pada preferensi kucing. Ambiguitas antecedent dua nama dalam syarat di sini mengubah peran pelaku dan bukan parafrasa kasus elipsis tersebut. Family lesson-family:if-when-and-possible-cases tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Input kini memakai ujaran eksplisit agar pronomina dapat ditentukan. Pola ujaran juga ada di pilot sebagai prasyarat; target utama tetap kondisional berbeda. Review split v1 tidak otomatis menerima sumber baru ini; bandingkan ulang proposisi dan tuntutan jawaban terhadap pilot.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-067 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
