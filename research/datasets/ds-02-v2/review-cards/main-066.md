# main-066 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Family: lesson-family:if-when-and-possible-cases. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Speaker Anna yang eksplisit menyelesaikan rujukan I/saya dan pelaku menelepon. Seluruh ujaran dan klausa Anna says diterjemahkan. AMBIGUOUS menguji pemetaan sudut pandang melalui konteks ujaran yang tersedia, bukan menerima antecedent berbeda tanpa dasar. たら tetap target; と言う adalah bahasa pendamping, tidak dipaksakan sebagai satu-satunya bentuk terjemahan. Prasyarat ujaran beririsan dengan pilot dan perlu review split ulang, bukan dianggap family baru yang independen otomatis.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Speaker Anna yang eksplisit menyelesaikan rujukan I/saya dan pelaku menelepon. Seluruh ujaran dan klausa Anna says diterjemahkan. AMBIGUOUS menguji pemetaan sudut pandang melalui konteks ujaran yang tersedia, bukan menerima antecedent berbeda tanpa dasar. たら tetap target; と言う adalah bahasa pendamping, tidak dipaksakan sebagai satu-satunya bentuk terjemahan. Prasyarat ujaran beririsan dengan pilot dan perlu review split ulang, bukan dianggap family baru yang independen otomatis.

Catatan ground truth ADR v1:

MISMATCH POLICY: she dapat menunjuk Anna atau Emi, sehingga pelaku menelepon belum pasti. Referensi memilih Anna dan submitted memilih Emi. Tinjau sebagai ambiguitas material peran: policy UNGRADABLE tanpa skor, atau sumber harus menentukan nama pelaku. Penerimaan100 saat ini memerlukan penyelesaian mismatch.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_tara_conditional",
        "title": "Tara Conditional",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tara_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tara_conditional",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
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
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000132"
  },
  "question": {
    "skillCode": "n4_tara_conditional",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Anna says, 'If I meet Emi tomorrow, I will call you.'",
    "referenceAnswer": "アンナさんは「明日エミさんに会ったら、あなたに電話します」と言っています。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "アンナさんは「あしたエミさんにあったら、あなたにでんわします」といっています。",
    "normalizedKanji": "アンナさんは「明日エミさんに会ったら、あなたに電話します」と言っています。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Speaker Anna yang eksplisit menyelesaikan rujukan I/saya dan pelaku menelepon. Seluruh ujaran dan klausa Anna says diterjemahkan. AMBIGUOUS menguji pemetaan sudut pandang melalui konteks ujaran yang tersedia, bukan menerima antecedent berbeda tanpa dasar. たら tetap target; と言う adalah bahasa pendamping, tidak dipaksakan sebagai satu-satunya bentuk terjemahan. Prasyarat ujaran beririsan dengan pilot dan perlu review split ulang, bukan dianggap family baru yang independen otomatis. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Speaker Anna yang eksplisit menyelesaikan rujukan I/saya dan pelaku menelepon. Seluruh ujaran dan klausa Anna says diterjemahkan. AMBIGUOUS menguji pemetaan sudut pandang melalui konteks ujaran yang tersedia, bukan menerima antecedent berbeda tanpa dasar. たら tetap target; と言う adalah bahasa pendamping, tidak dipaksakan sebagai satu-satunya bentuk terjemahan. Prasyarat ujaran beririsan dengan pilot dan perlu review split ulang, bukan dianggap family baru yang independen otomatis.",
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
      "アンナさんは「明日エミさんに会ったら、あなたに電話します」と言っています。",
      "アンナさんは「あしたエミさんにあったら、あなたにでんわします」といっています。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

12 sumber dari 2 chunk eligible; 7 gain positif dan 5 gain 0. V1: 2 judgment; v2: 12. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:16690da2-48f3-550d-a3b6-85a967b299e4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Contoh Jepang memperagakan n4_tara_conditional, n5_request_te_kudasai. Isi yang ditinjau: 明日、暇だったら、手伝ってください。

Sumber EN, lesson if-when-and-possible-cases; checksum 80c9ec70ca9f6e17755a2546bb06769cb3d84eb5717e478629c648fc3d084e52. [Katalog sumber](../SOURCES.md#source-3648e9abb8292a5588f2).

```json
{
  "japaneseSentence": "<p>明日、暇だったら、手伝ってください。</p>",
  "translation": "<p>If you are free tomorrow, please help me.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2d864405-be16-593d-8baa-f86d72dbe567:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tara_conditional: Choose the relationship between the condition and result. Uraian membahas n4_tara_conditional, n4_ba_conditional, n4_to_conditional, n4_baai_wa. Isi yang ditinjau: Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.

Sumber EN, lesson if-when-and-possible-cases; checksum 544b88ea4aa1e7db1f76e46af097e46029bcbff86537d3f88b1683bb10bcf954. [Katalog sumber](../SOURCES.md#source-7603f040f768049b4b30).

```json
{
  "body": "<p>Describe what happens if a condition is met, what usually happens in a situation, or what to do in a particular case. This lesson introduces たら・ば・と・場合は. Some situations allow more than one conditional. Choose the pattern that fits your purpose: an action after a condition is met, a condition leading to a result, a recurring consequence, or instructions for a particular case.</p>",
  "title": "Choose the relationship between the condition and result"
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

##### Gain 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Build たら from the plain past form plus ら: 食べた → 食べたら. For an い-adjective, use 安かったら; for a noun or な-adjective, use 学生だったら・暇だったら. The result follows once the condition is met. This can describe a future possibility, an invitation, or a request. The past-shaped form does not by itself put the situation in the past: 明日、暇だったら means &quot;if you are free tomorrow&quot;. In a past narrative, it can also introduce something discovered after the first action: 家に帰ったら、手紙がありました。 | 昼ご飯を食べたら、出かけます。 Put politeness on the final verb. Keep plain 食べたら before it, rather than attaching ら to 食べました。 | 昼ご飯を食べたら、出かける。 First the eating finishes; then the speaker goes out. The final 出かける makes this a plain sentence. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson if-when-and-possible-cases; checksum 2f1f58187b6dbdca973cd6e2eac85dcf823b4cb72cbc62fc9e9104ddefddfe74. [Katalog sumber](../SOURCES.md#source-671c7f6d011d6cc72ba2).

```json
{
  "skillCode": "n4_tara_conditional",
  "ALL": "<p>Build たら from the plain past form plus ら: 食べた → 食べたら. For an い-adjective, use 安かったら; for a noun or な-adjective, use 学生だったら・暇だったら. The result follows once the condition is met. This can describe a future possibility, an invitation, or a request. The past-shaped form does not by itself put the situation in the past: 明日、暇だったら means &quot;if you are free tomorrow&quot;. In a past narrative, it can also introduce something discovered after the first action: 家に帰ったら、手紙がありました。</p>",
  "POLITE": "<p>昼ご飯を食べたら、出かけます。 Put politeness on the final verb. Keep plain 食べたら before it, rather than attaching ら to 食べました。</p>",
  "STANDARD": "<p>昼ご飯を食べたら、出かける。 First the eating finishes; then the speaker goes out. The final 出かける makes this a plain sentence.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e29883d8-c12f-54ba-b071-04839a326af8:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membandingkan hubungan syarat-hasil, hasil otomatis, permintaan, dan petunjuk keadaan; juga mengakui tumpang tindih bentuk yang sah. Teks Check the intended result: For a request after something finishes, use たら: 食べたら、電話してください。 For an automatic result, use と: 押すと、開きます。 For a condition leading to a result, ば can express the link: 安ければ、買います。 For instructions covering a particular case, use 場合は. These are useful starting points, rather than four meanings that never overlap. Also check the word before the connector: nouns and な-adjectives do not attach in the same way as verbs. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson if-when-and-possible-cases; checksum 45dd172d9e647be208d9084b17397ba2eb61061874be3efc54ab3dc15c7ba44d. [Katalog sumber](../SOURCES.md#source-0c55c13c5f24fdd5e338).

```json
{
  "body": "<p>For a request after something finishes, use たら: 食べたら、電話してください。 For an automatic result, use と: 押すと、開きます。 For a condition leading to a result, ば can express the link: 安ければ、買います。 For instructions covering a particular case, use 場合は. These are useful starting points, rather than four meanings that never overlap. Also check the word before the connector: nouns and な-adjectives do not attach in the same way as verbs.</p>",
  "title": "Check the intended result"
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

##### Gain 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: If or when a condition is met, using a plain past form followed by ら; the condition need not refer to past time. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:76a06f61-f008-59f1-8aaf-b27aec90c8a3:en](../SOURCES.md#source-7ba72582259256b3d5f5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_baai_wa, n5_request_te_kudasai. Isi yang ditinjau: 雨の場合は、教室に集まってください。 |
| [kotobahub:lesson_content_blocks:97714ea6-02bc-537c-95cf-ec9d3e6b2d85:en](../SOURCES.md#source-e12e0d7c8d439964ab5e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_ba_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_ba_conditional. Isi yang ditinjau: この道をまっすぐ行けば、駅に着きます。 |
| [kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:en](../SOURCES.md#source-c80a4639846f1319aa6d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_baai_wa: 場合は, read ばあいは, means "in the event that" or "in the case of". It is useful when giving instructions for a particular situation: 雨の場合は、教室に集まってください。 Use a plain verb or い-adjective before 場合は. Connect a な-adjective with な, and a noun with の: 簡単な場合は・雨の場合は. The situation can be a contingency in an otherwise planned event; it does not have to be completely unexpected. 雨が降る場合は、教室に集まってください。 The request ending makes the instruction polite. Keep plain 降る before 場合は. 雨が降る場合は、教室に集まる。 The first clause identifies the case; the second says what to do in that case. |
| [kotobahub:lesson_content_blocks:d7dd65df-f526-5644-a38f-fb16e8c31b4e:en](../SOURCES.md#source-d034b5f456cf35a6bfd7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_to_conditional, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_to_conditional, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 春になると、暖かくなります。 |
| [kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:en](../SOURCES.md#source-6c7898e9eebea0ccd98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_baai_wa, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Baai WA: Specify what to do in a particular case or contingency, using 場合は.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-014 (v1–v4) menguji elipsis penutur pada preferensi kucing. Ambiguitas antecedent dua nama dalam syarat di sini mengubah peran pelaku dan bukan parafrasa kasus elipsis tersebut. Family lesson-family:if-when-and-possible-cases tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Input kini memakai ujaran eksplisit agar pronomina dapat ditentukan. Pola ujaran juga ada di pilot sebagai prasyarat; target utama tetap kondisional berbeda. Review split v1 tidak otomatis menerima sumber baru ini; bandingkan ulang proposisi dan tuntutan jawaban terhadap pilot.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-066 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
