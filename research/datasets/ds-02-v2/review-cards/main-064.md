# main-064 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: AMBIGUOUS; level/locale: JLPT_N5/en.

Family: lesson-family:reasons-and-soft-explanations. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Hubungan sebab dinyatakan eksplisit; ketidakspesifikan yang tersisa hanya usia saudara perempuan, seperti main-062. 姉 dan 妹 sama-sama konsisten dengan sister. Tidak menambahkan kesimpulan bahwa penutur pasti tinggal di rumah. AMBIGUOUS merujuk variasi leksikal usia yang sah, bukan lingkup negasi yang tidak pasti.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Hubungan sebab dinyatakan eksplisit; ketidakspesifikan yang tersisa hanya usia saudara perempuan, seperti main-062. 姉 dan 妹 sama-sama konsisten dengan sister. Tidak menambahkan kesimpulan bahwa penutur pasti tinggal di rumah. AMBIGUOUS merujuk variasi leksikal usia yang sah, bukan lingkup negasi yang tidak pasti.

Catatan ground truth ADR v1:

MISMATCH/PERLU KEPUTUSAN: I did not go out because of the rain memungkinkan lingkup negasi terhadap keluar atau sebabnya. Referensi memilih hujan menyebabkan tidak keluar. Tinjau terhadap materialSourceAmbiguity=UNGRADABLE; bila ambigu material, jangan tetap memberi100. Alternatifnya revisi sumber menjadi sebab eksplisit. Pembacaan lazim saja belum mendokumentasikan pengecualian policy.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-reasons-comparisons-and-short-reading",
    "catalog": [
      {
        "skillCode": "n5_reason_kara",
        "title": "Reason Kara",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_kara"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_kara",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000128"
  },
  "question": {
    "skillCode": "n5_reason_kara",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Because it was raining, I did not go out with my sister.",
    "referenceAnswer": "雨が降っていたから、姉と出かけませんでした。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "あめがふっていたから、いもうととでかけませんでした。",
    "normalizedKanji": "雨が降っていたから、妹と出かけませんでした。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Hubungan sebab dinyatakan eksplisit; ketidakspesifikan yang tersisa hanya usia saudara perempuan, seperti main-062. 姉 dan 妹 sama-sama konsisten dengan sister. Tidak menambahkan kesimpulan bahwa penutur pasti tinggal di rumah. AMBIGUOUS merujuk variasi leksikal usia yang sah, bukan lingkup negasi yang tidak pasti. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Hubungan sebab dinyatakan eksplisit; ketidakspesifikan yang tersisa hanya usia saudara perempuan, seperti main-062. 姉 dan 妹 sama-sama konsisten dengan sister. Tidak menambahkan kesimpulan bahwa penutur pasti tinggal di rumah. AMBIGUOUS merujuk variasi leksikal usia yang sah, bukan lingkup negasi yang tidak pasti.",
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
      "雨が降っていたから、妹と出かけませんでした。",
      "あめがふっていたから、いもうととでかけませんでした。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

14 sumber dari 2 chunk eligible; 6 gain positif dan 8 gain 0. V1: 2 judgment; v2: 14. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:18dbf359-bb57-5aa3-a8a7-3985a52459d5:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan alasan sebelum hasil serta membedakan から kausal dari titik awal waktu/tempat. Teks Keep the reason before the result: In this use, から follows the clause that gives the reason. The speaker presents that reason directly. Distinguish it from から meaning from after a time or place. A noun or na-adjective needs だ before から in the plain present affirmative. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson reasons-and-soft-explanations; checksum c08268cc8818c0d758d22732e464e0240ab77c8b2596f3d61fa1ba1bd03009cb. [Katalog sumber](../SOURCES.md#source-7d14655d5913f34e6db8).

```json
{
  "body": "<p>In this use, から follows the clause that gives the reason. The speaker presents that reason directly. Distinguish it from から meaning from after a time or place. A noun or na-adjective needs だ before から in the plain present affirmative.</p>",
  "title": "Keep the reason before the result"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bd55c151-7fb8-5108-81cf-de2211a79f3f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Contoh Jepang memperagakan n5_reason_kara, n5_existence_iru. Isi yang ditinjau: 今日は休みだから、家にいます。

Sumber EN, lesson reasons-and-soft-explanations; checksum 4658ba6c144c041eb28381b530ecf8a199f603017cba10db8215c203a52f0ccc. [Katalog sumber](../SOURCES.md#source-dbb5ca6f6d003afe85ed).

```json
{
  "japaneseSentence": "<p>今日は休みだから、家にいます。</p>",
  "translation": "<p>Today is a day off, so I will stay home.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d34d60b4-a63b-5008-b917-a7d419998d89:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Present the circumstances with node. Uraian membahas n5_reason_node, n5_reason_kara. Isi yang ditinjau: ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので.

Sumber EN, lesson reasons-and-soft-explanations; checksum f7e46ea757b1252385edee34b916cd60a8dba935a9deab9c096397cf1ba533a7. [Katalog sumber](../SOURCES.md#source-6f8a26107c64c92f6e0e).

```json
{
  "body": "<p>ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので.</p>",
  "title": "Present the circumstances with node"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Plain verb / i-adjective + から; noun / na-adjective + だから in the plain present affirmative. Polite reasons can end in ですから or ますから. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson reasons-and-soft-explanations; checksum 591a4c6fe5981b6831424118c61e18f746db2f5fd37110a4ef29b83fd69e43ad. [Katalog sumber](../SOURCES.md#source-e19b88c9ebc2f4747b17).

```json
{
  "skillCode": "n5_reason_kara",
  "ALL": "<p>Plain verb / i-adjective + から; noun / na-adjective + だから in the plain present affirmative. Polite reasons can end in ですから or ますから.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f49c68bd-e644-5f75-b138-a203c7c18596:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Give a reason or explain the situation. Uraian membahas n5_reason_kara, n5_reason_node, n5_explanatory_n_desu. Isi yang ditinjau: Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.

Sumber EN, lesson reasons-and-soft-explanations; checksum 01b746fefeabcc07bf13bfdfe96610da9220672fc76ed8f91e10b2abd1ea66a0. [Katalog sumber](../SOURCES.md#source-8bae480362c7d9fa9b96).

```json
{
  "body": "<p>Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.</p>",
  "title": "Give a reason or explain the situation"
}
```

##### Gain 2: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Give a reason before the result with kara. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson reasons-and-soft-explanations; checksum 23b1d75ad32dacbe3627440fa5670a241d15bbf89c1c1cc0fc2d57fd1f94bcb6. [Katalog sumber](../SOURCES.md#source-5c1c1d65af76f116dcdc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Reason Kara",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Reason Kara"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Reason Kara",
    "description": "Give a reason before the result with kara.",
    "grammar": {
      "meaning": "Give a reason before the result with kara."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:2e24fa69-0f55-5d58-8963-8972dee8ad56:en](../SOURCES.md#source-5c576674c7a8fbe09368) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうしてこの町に住んでいますか。――この町が好きなんです。 |
| [kotobahub:lesson_content_blocks:395da1e2-e26e-5f5f-a83d-c0cf9d3ea422:en](../SOURCES.md#source-979f90fcb3d11405bb29) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Explain when the context calls for it. Uraian membahas n5_explanatory_n_desu. Isi yang ditinjau: んです is a contracted form of のです and is common in speech. Both connect a statement to what the listener is asking about or can understand from the situation. 止まったんです explains the lateness. Adding んです to every sentence does not simply make it more polite. A present affirmative noun or na-adjective uses な: 好きなんです, not 好きだんです. |
| [kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:en](../SOURCES.md#source-ae6ea1f1192b4bea0f69) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_reason_node: Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので. |
| [kotobahub:lesson_content_blocks:bd58614c-fae4-55c2-b869-bca042dd12c4:en](../SOURCES.md#source-8c5bb6801d2fa9ca2449) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_reason_node, n5_na_adjective_predicate, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_reason_node, n5_na_adjective_predicate. Isi yang ditinjau: この部屋は静かなので、ここで勉強します。 |
| [kotobahub:lesson_content_blocks:e02f7aa0-f25c-53eb-a3e8-ab91a0b22e17:en](../SOURCES.md#source-4c8ac1cc25e8d4618f1a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうして遅れましたか。――電車が止まったんです。 |
| [kotobahub:lesson_content_blocks:e3c95f8e-36ff-5217-bae6-f027e69392c6:en](../SOURCES.md#source-a696a357635f37775ffe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_explanatory_n_desu: Plain verb / i-adjective + んです or のです; noun / na-adjective + なんです or なのです in the present affirmative. Past and negative forms keep their own endings before んです or のです. |
| [kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:en](../SOURCES.md#source-23715a545a5321052c28) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Reason Node: Connect a reason to its result with node, often presenting it as background.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b6e5385f-bfd1-5692-8ae5-8e0d2108ea7b:en](../SOURCES.md#source-f4b8045a34791259dac4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Explanatory N Desu: Use n desu or no desu to explain a situation or ask for an explanation.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:reasons-and-soft-explanations tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-064 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
