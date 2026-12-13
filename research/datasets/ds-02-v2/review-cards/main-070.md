# main-070 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Family: lesson-family:becoming-seeming-and-looking. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Register tidak ditentukan sumber; variasi kasual うまそうだ dapat diterima. Jangan memaksakan gaya sopan referensi; peneliti mengonfirmasi applicability register.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

うまそうだ menjaga makna tampak enak; register kasual sah karena sumber tidak mensyaratkan sopan. 100 didukung.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_sou",
        "title": "Sou",
        "lessonSlug": "becoming-seeming-and-looking",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_sou"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_sou",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "becoming-seeming-and-looking",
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
    "requestId": "91000000-0000-4000-8000-000000000140"
  },
  "question": {
    "skillCode": "n4_sou",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "That soup looks tasty.",
    "referenceAnswer": "そのスープはおいしそうです。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "そのスープはうまそうだ。",
    "normalizedKanji": "そのスープはうまそうだ。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Register tidak ditentukan sumber; variasi kasual うまそうだ dapat diterima. Jangan memaksakan gaya sopan referensi; peneliti mengonfirmasi applicability register. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "うまそうだ menjaga makna tampak enak; register kasual sah karena sumber tidak mensyaratkan sopan. 100 didukung.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Register tidak ditentukan sumber; variasi kasual うまそうだ dapat diterima. Jangan memaksakan gaya sopan referensi; peneliti mengonfirmasi applicability register.",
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
      "そのスープはうまそうだ。",
      "そのスープはうまそうだ。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

23 sumber dari 3 chunk eligible; 7 gain positif dan 16 gain 0. V1: 2 judgment; v2: 23. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:05a0b1fc-9e9d-53ca-89d5-f06912aa6628:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson becoming-seeming-and-looking; checksum 5b9ddc029c3465c50a5af4df5b6e93df5b58ddd890072071ee54538439504d60. [Katalog sumber](../SOURCES.md#source-db35cfc0cfa08856ad98).

```json
{
  "skillCode": "n4_sou",
  "ALL": "<p>Appearance そう describes an impression or signs that something may happen. Attach it to a verb stem: 降ります → 降りそうです. For i-adjectives, remove final い: おいしい → おいしそうです. For na-adjectives, use the base without な or だ: 元気そうです. いい／よい becomes よさそうです. This appearance pattern does not attach directly to nouns.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24ba9d88-e76a-58a0-a9f5-4114c7bf2c3a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_sou: Describe an impression or a judgment. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression.

Sumber EN, lesson becoming-seeming-and-looking; checksum ce307ccecee81de0214f6ee6419ff280d37db99b38834e25d35c6abf20272b41. [Katalog sumber](../SOURCES.md#source-b3ea73659a7047cf92c4).

```json
{
  "body": "<p>You can describe how something looks, draw a conclusion from clues, or report information that appears true. This lesson practices そう, そうに／そうな, ようだ, みたい, and らしい. Pay attention to both the evidence and the word before the expression.</p>",
  "title": "Describe an impression or a judgment"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:59901b43-5cff-5cf1-bfbb-4e3ff1fc8dea:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_sou: Contoh Jepang memperagakan n4_sou, n5_i_adjective_predicate. Isi yang ditinjau: 空が暗いです。もうすぐ雨が降りそうです。

Sumber EN, lesson becoming-seeming-and-looking; checksum b27027bd5257ed843131b902ccd3874fe67a7b1d5aa058551c61e19706d7560e. [Katalog sumber](../SOURCES.md#source-9beee321144be8330363).

```json
{
  "japaneseSentence": "<p>空が暗いです。もうすぐ雨が降りそうです。</p>",
  "translation": "<p>The sky is dark. It looks as though it will rain soon.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:7d8e8675-bcb2-5137-8ccb-fd1d178769e7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_sou: Check the connection as well as the meaning. Uraian membahas n4_sou, n4_sou_ni_sou_na, n4_you_da, n4_mitai, n4_rashii. Isi yang ditinjau: For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.

Sumber EN, lesson becoming-seeming-and-looking; checksum 4c77aa9db74073d4bbe6926d6671832ef267179f46bbffa0b9bd1df54480404d. [Katalog sumber](../SOURCES.md#source-8997cef37cc7ee29fa29).

```json
{
  "body": "<p>For an immediate appearance or signs of an event, check the stem before そう. Before a verb or noun, choose そうに or そうな. For ようだ and みたい, check noun and na-adjective connections. For らしい, consider the information behind the judgment and keep the correct plain form before it.</p>",
  "title": "Check the connection as well as the meaning"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:acf1724b-0ac7-5449-af9b-a5aa3f20b566:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_sou: Contoh Jepang memperagakan n4_sou. Isi yang ditinjau: このスープはおいしそうです。

Sumber EN, lesson becoming-seeming-and-looking; checksum 62d91e1db71a743b6c2fd474b52f25fb811fc909bacd7dca909a272ddda92312. [Katalog sumber](../SOURCES.md#source-0fd16a660c03132c3775).

```json
{
  "japaneseSentence": "<p>このスープはおいしそうです。</p>",
  "translation": "<p>This soup looks delicious.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b99de8b6-6559-5127-9ed5-06aebaca6f47:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan pangkal + そう untuk kesan dari klausa biasa + そうです untuk kabar yang didengar. Teks Two cautions about similar endings: Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson becoming-seeming-and-looking; checksum 76d1eb112a90838b0bd2cf77e1a946241eb0cbf0e771df3f7adb87a856ff4265. [Katalog sumber](../SOURCES.md#source-77211c77dd87aa9cfc5e).

```json
{
  "body": "<p>Here, stem + そう describes appearance: 降りそうです, it looks likely to rain. Plain-clause + そうです is a different hearsay pattern: 降るそうです, I hear it will rain. Also, noun + らしい can mean typical of that category: 春らしい天気 is weather typical of spring, rather than a report that the weather is apparently spring. Read the connection and context, not just the final word.</p>",
  "title": "Two cautions about similar endings"
}
```

##### Gain 2: kotobahub:skills:2d57bedf-14fe-5f69-abfe-87deaccc5a78:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson becoming-seeming-and-looking; checksum 82fe88fc386b234f72aea89678476c445b36dd56a566e64935e8da3c4064ba40. [Katalog sumber](../SOURCES.md#source-f46d533dda87f40d6cb4).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Sou",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Sou"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sou",
    "description": "Practice the sou pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "An apparent quality or likely event inferred from present signs; attach そう to verb/adjective stems."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0ddad3e1-395a-58af-9b50-44c39bd93a27:en](../SOURCES.md#source-aeb64f8a96c932e9bfb8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_you_da: ようだ can express a judgment from clues or a resemblance. Attach it directly to a plain-form verb or i-adjective. Use な after a na-adjective and の after a noun: 静かなようです; 入口のようです. ようだ suits neutral explanations and is generally more formal than みたい. In a polite sentence, use ようです. |
| [kotobahub:lesson_content_blocks:0f0a7928-88d4-52ac-88e6-b0a5cdcb243f:en](../SOURCES.md#source-b3006360c15dd41b23a2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_progressive. Isi yang ditinjau: 人が並んでいます。こちらが入口のようです。 |
| [kotobahub:lesson_content_blocks:300a0e6e-1e4b-5c32-811d-67c6817fa163:en](../SOURCES.md#source-b428b4efaf3fff63f16f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sou_ni_sou_na: Use the same appearance form with に before a verb and な before a noun. 楽しそうに遊ぶ describes how someone plays, appearing to enjoy it. おいしそうなパン describes bread that looks delicious. Keep the appearance stem and choose に or な according to what follows. |
| [kotobahub:lesson_content_blocks:46b1510e-0ee9-599f-bddf-93d9b2c2cba2:en](../SOURCES.md#source-ed93c7f12306b6997209) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_rashii, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_rashii. Isi yang ditinjau: 友達の話では、あの店は明日休みらしいです。 |
| [kotobahub:lesson_content_blocks:4ab39ea9-75de-5968-9afc-fb5273fee28e:en](../SOURCES.md#source-0ab10b0e95d87dbb8186) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_rashii, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_rashii: らしい presents information as apparently true based on something heard, read, seen, or otherwise inferred. It does not assert certainty. Attach it to a plain-form verb or i-adjective, or directly to a noun or na-adjective base: 休むらしいです; 休まないらしいです; 静からしいです. Do not insert nonpast だ after a noun or na-adjective before らしい. |
| [kotobahub:lesson_content_blocks:84187acb-dd16-564b-8327-00ed03577ce8:en](../SOURCES.md#source-a2c2c62155ce769e2ad2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_rashii, n4_to_conditional, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_rashii, n4_to_conditional. Isi yang ditinjau: 案内を見ると、この部屋は予約が必要らしいです。 |
| [kotobahub:lesson_content_blocks:9aee85d7-5316-5b28-8776-1259b6731143:en](../SOURCES.md#source-2680684ae29e1e141824) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai, n5_te_iru_result_state. Isi yang ditinjau: 道がぬれています。雨が降ったみたいです。 |
| [kotobahub:lesson_content_blocks:b834425b-cecf-55d8-80cc-40687e61d519:en](../SOURCES.md#source-3f1a47752b759616bc96) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_mitai. Isi yang ditinjau: あの雲は魚みたいです。 |
| [kotobahub:lesson_content_blocks:bc47c7db-b2b8-5e53-8fdb-b6e30b2c2954:en](../SOURCES.md#source-d8ccb5730453eb14170e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_mitai: みたい expresses a resemblance or judgment in a conversational style. It connects directly to nouns and na-adjective bases, without の or な: 魚みたいです; 静かみたいです. It also follows plain-form verbs and i-adjectives. みたいです is polite but conversational. This is not 見る plus たい, and does not inflect like an i-adjective: use みたいじゃない, not みたくない, for this expression's negative. |
| [kotobahub:lesson_content_blocks:bcb7d728-8435-5b7a-91dd-f3360e018f93:en](../SOURCES.md#source-17a7c565b422aa5dbd95) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na, n5_te_iru_progressive. Isi yang ditinjau: 子どもたちは楽しそうに遊んでいます。 |
| [kotobahub:lesson_content_blocks:cfda0989-0076-53d3-8a13-980633edf406:en](../SOURCES.md#source-14c16fd91af2472ecce2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sou_ni_sou_na. Isi yang ditinjau: おいしそうなパンを買いました。 |
| [kotobahub:lesson_content_blocks:ec07c459-90d2-55c8-8896-7604bdd00ef0:en](../SOURCES.md#source-a1acc297e3bd10ba7973) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, n5_te_iru_result_state, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_you_da, n5_te_iru_result_state, n5_existence_iru. Isi yang ditinjau: 教室の電気がついています。まだ誰かいるようです。 |
| [kotobahub:skills:48dcbf44-8003-584f-a02c-9cfd2b29c6d0:en](../SOURCES.md#source-19f4230f098ebc8fe98a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sou_ni_sou_na, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sou NI Sou NA: Use そうに before an action and そうな before a noun to describe an apparent quality.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6441512a-1850-5b1c-8e1c-b90f81856903:en](../SOURCES.md#source-250a39c84a6e717f07ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_rashii, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Rashii: Apparently, based on information or signs; distinguish noun + らしい meaning typical of that category.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9eb4cd51-a08f-5877-816c-dae03ad78358:en](../SOURCES.md#source-638b87d7c169e4f6ab56) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_you_da, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill You DA: An inference from evidence or a resemblance; nouns take の and na-adjectives take な before ようだ.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a1533dc5-54c1-5fc8-aa19-76737a682df4:en](../SOURCES.md#source-7d5a5f9886a388e88eb3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_mitai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Mitai: Conversational resemblance or inference; attach みたい directly to nouns and plain predicates without nonpast だ.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-013 (v1–v4) juga menerima register berbeda, tetapi mengevaluasi negasi makan ikan. Kasus ini kesan rasa sup dengan そう; prinsip acceptance sama tidak berarti kalimat/tujuan Jepang diulang. Family lesson-family:becoming-seeming-and-looking tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-070 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
