# main-073 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N5/en.

Family: lesson-family:requests-permission-and-prohibition. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Lokasi izin dan larangan tertukar, instruksi kamera benar; perlu memeriksa polaritas dua lokasi serta urutan masuk.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Izin taman dan larangan dalam gedung tertukar. Meaning20/final49 didukung; instruksi menyimpan kamera tetap benar tetapi tidak memulihkan polaritas kedua lokasi.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-te-form-and-everyday-functions",
    "catalog": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "title": "Prohibition TE WA Ikenai",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_permission_te_mo_ii",
        "title": "Permission TE MO II",
        "lessonSlug": "requests-permission-and-prohibition",
        "unitSlug": "n5-te-form-and-everyday-functions",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_prohibition_te_wa_ikenai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n5_prohibition_te_wa_ikenai",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "requests-permission-and-prohibition",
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
    "requestId": "91000000-0000-4000-8000-000000000146"
  },
  "question": {
    "skillCode": "n5_prohibition_te_wa_ikenai",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "You may take photos in the garden, but not inside the building. Put your camera in your bag before entering.",
    "referenceAnswer": "庭では写真を撮ってもいいですが、建物の中では撮ってはいけません。入る前にカメラをかばんに入れてください。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "にわではしゃしんをとってはいけませんが、たてもののなかではとってもいいです。はいるまえにカメラをかばんにいれてください。",
    "normalizedKanji": "庭では写真を撮ってはいけませんが、建物の中では撮ってもいいです。入る前にカメラをかばんに入れてください。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Lokasi izin dan larangan tertukar, instruksi kamera benar; perlu memeriksa polaritas dua lokasi serta urutan masuk. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Izin taman dan larangan dalam gedung tertukar. Meaning20/final49 didukung; instruksi menyimpan kamera tetap benar tetapi tidak memulihkan polaritas kedua lokasi.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Lokasi izin dan larangan tertukar, instruksi kamera benar; perlu memeriksa polaritas dua lokasi serta urutan masuk.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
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
      "庭では写真を撮ってはいけませんが、建物の中では撮ってもいいです。入る前にカメラをかばんに入れてください。",
      "にわではしゃしんをとってはいけませんが、たてもののなかではとってもいいです。はいるまえにカメラをかばんにいれてください。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

20 sumber dari 4 chunk eligible; 12 gain positif dan 8 gain 0. V1: 3 judgment; v2: 20. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:083b656f-b548-5cce-9773-c1082a01fc27:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + はいけない Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson requests-permission-and-prohibition; checksum a6e3893024bd62df220f90bb1fa4305f179a9f547bf891971b36ba556defb411. [Katalog sumber](../SOURCES.md#source-a587b459e7540b30de55).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": null,
  "STANDARD": "<p>Verb te-form + はいけない</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:1b509d26-3ffe-5b11-8496-bb9176f6fe93:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai: Check who is being asked to act. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write. First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.

Sumber EN, lesson requests-permission-and-prohibition; checksum 307f0a2141ff8f54a51ef804b78ba4ed4e387071d1cf40f253fc4ccd4c730d35. [Katalog sumber](../SOURCES.md#source-99361380a822b66f1fc7).

```json
{
  "body": "<p>かいてください asks the listener to write. かいてもいいですか asks for permission to write. かいてはいけません prohibits writing. かかないでください asks the listener not to write.</p><p>First decide whether the sentence requests an action, asks or gives permission, states a rule, or requests no action. Then form the verb and add the matching ending. In the quiz, the Japanese task may specify the full pattern so the answer has one fixed shape.</p>",
  "title": "Check who is being asked to act"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:21eb5259-28fd-57dd-8933-b97448ef2c46:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_prohibition_te_wa_ikenai: Contoh Jepang memperagakan n5_prohibition_te_wa_ikenai. Isi yang ditinjau: ここでたってはいけません。

Sumber EN, lesson requests-permission-and-prohibition; checksum 7c5896874488849b5c8bc15a9353fd7232fb1293c446762a75a3490ad83dc935. [Katalog sumber](../SOURCES.md#source-23fa216f6659f6e5b278).

```json
{
  "japaneseSentence": "<p>ここでたってはいけません。</p>",
  "translation": "<p>You must not stand up here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2c232a94-b157-5fba-b190-ab035eb09e41:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan larangan, bukan ketidakmampuan, dan perubahan て/で sebelum はいけない. Teks Say an action is not allowed: Use te-form + はいけない for “must not.” The polite ending is はいけません : たってはいけません means “you must not stand up.” Keep は; it is part of this pattern. This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson requests-permission-and-prohibition; checksum 525c7c02049982ac4461155680a3b697f31ee532fed621d2a3f40362bf6861dc. [Katalog sumber](../SOURCES.md#source-01e4a92756ffa24660a1).

```json
{
  "body": "<p>Use te-form + <strong>はいけない</strong> for “must not.” The polite ending is <strong>はいけません</strong>: たってはいけません means “you must not stand up.” Keep は; it is part of this pattern.</p><p>This gives a rule or restriction. It does not mean you lack the ability to act. With a で-ending form, use では: よんではいけません, “you must not read it.” With する, use してはいけません.</p>",
  "title": "Say an action is not allowed"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:41299852-59f1-5b80-9deb-7edb5672cbae:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Aturan bentuk untuk n5_permission_te_mo_ii: Give permission: verb te-form + もいいです Ask permission: verb te-form + もいいですか

Sumber EN, lesson requests-permission-and-prohibition; checksum eaf058d367dbed7cfca98a1e3a407ca85f838892ba1196cc4249af521f57734c. [Katalog sumber](../SOURCES.md#source-ee0ece783b9bc584951e).

```json
{
  "skillCode": "n5_permission_te_mo_ii",
  "ALL": null,
  "POLITE": "<p>Give permission: verb te-form + もいいです</p><p>Ask permission: verb te-form + もいいですか</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77aa6ca7-8105-5386-b008-d9c1812bbee7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Aturan bentuk untuk n5_permission_te_mo_ii: Verb te-form + もいい

Sumber EN, lesson requests-permission-and-prohibition; checksum 10a51c6c81451d49355df3a08d6772f338f19ce49a992f09827035def9062739. [Katalog sumber](../SOURCES.md#source-4d94056c8f58fd399fdd).

```json
{
  "skillCode": "n5_permission_te_mo_ii",
  "ALL": "<p>Verb te-form + もいい</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9145654c-03a7-58fc-bd39-55cbd77352aa:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii: Contoh Jepang memperagakan n5_permission_te_mo_ii. Isi yang ditinjau: この本をよんでもいいですか。はい、よんでもいいです。

Sumber EN, lesson requests-permission-and-prohibition; checksum 068ca56abae46664bf428e8aa2753f722105a7e25b3b55546e07605f27f19197. [Katalog sumber](../SOURCES.md#source-e7035836d75a3ba6d09b).

```json
{
  "japaneseSentence": "<p>この本をよんでもいいですか。はい、よんでもいいです。</p>",
  "translation": "<p>May I read this book? Yes, you may read it.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:92202cdf-936b-55ba-94a9-e6076f09dd2f:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Verb te-form + はいけません してはいけません; よんではいけません Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson requests-permission-and-prohibition; checksum 9dc0c984b9d82e541d8a75991b130a4316c693f778733c5eb6a5366096a7b124. [Katalog sumber](../SOURCES.md#source-a425e0f786759dc22142).

```json
{
  "skillCode": "n5_prohibition_te_wa_ikenai",
  "ALL": null,
  "POLITE": "<p>Verb te-form + はいけません</p><p>してはいけません; よんではいけません</p>",
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9b3f8d21-e003-5f47-b53c-154b6f2d6f1b:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan izin dari kemampuan, serta pernyataan izin dari pertanyaan meminta izin. Teks Ask for or give permission: Add もいい to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?” Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission. In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson requests-permission-and-prohibition; checksum 2f97fbd83e287965dd8221676a36e0f7acf3a7d5b75c1531b90cfdb749bb92b8. [Katalog sumber](../SOURCES.md#source-2905347af9aa64ea5213).

```json
{
  "body": "<p>Add <strong>もいい</strong> to a te-form to say an action is allowed. Use もいいです for a polite statement and もいいですか for a polite question: すわってもいいですか, “May I sit down?”</p><p>Keep で when the verb needs it: よんでもいいですか, “May I read it?” This asks about permission, not the ability to read. A reply such as はい、よんでもいいです gives permission.</p><p>In casual speech you may hear てもいい without です or ていい without も. In the practice tasks, keep the full form whenever it is specified.</p>",
  "title": "Ask for or give permission"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d17ffd45-2a80-5f1f-835a-ac1fa36e91ad:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai: Ask, allow and set limits. Uraian membahas n5_permission_te_mo_ii, n5_prohibition_te_wa_ikenai, n5_request_te_kudasai, n5_request_negative_naide_kudasai. Isi yang ditinjau: Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait. Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.

Sumber EN, lesson requests-permission-and-prohibition; checksum 64bef998981294dbe817e6aed09649120ad3b08b855ca99078e19c7c259e8b29. [Katalog sumber](../SOURCES.md#source-9bc9c2e040562c1bc481).

```json
{
  "body": "<p>Use a different ending for each job: まってください asks someone to wait; まってもいいですか asks whether waiting is allowed; まってはいけません says waiting is not allowed; またないでください asks someone not to wait.</p><p>Start with the verb form, then choose the ending for your meaning. A request asks someone to act. A permission question asks whether you may act.</p>",
  "title": "Ask, allow and set limits"
}
```

##### Gain 1: kotobahub:skills:7e10c352-fdcf-5270-821c-f49e9a5f22f2:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_permission_te_mo_ii menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Permission TE MO II: Use verb te-form + もいい to allow an action; add ですか to ask permission politely.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson requests-permission-and-prohibition; checksum 67f5c49b9df406b364a6f566d7dea496df689ce590b8d50dc83dd7ae10c414a3. [Katalog sumber](../SOURCES.md#source-b57c8d654544c95e0e50).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Permission TE MO II",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Permission TE MO II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Permission TE MO II",
    "description": "Use verb te-form + もいい to allow an action; add ですか to ask permission politely.",
    "grammar": {
      "meaning": "Use verb te-form + もいい to allow an action; add ですか to ask permission politely."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:98126b18-29b2-5c1e-859b-70807a7ec054:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Use verb te-form + はいけない to say that an action must not be done. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson requests-permission-and-prohibition; checksum 6a761d20816d0761229d992b56ddf78bb2d0b29551f124d4c739779cf1097c53. [Katalog sumber](../SOURCES.md#source-43a6be92972de2b6d6a8).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Prohibition TE WA Ikenai",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Prohibition TE WA Ikenai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Prohibition TE WA Ikenai",
    "description": "Use verb te-form + はいけない to say that an action must not be done.",
    "grammar": {
      "meaning": "Use verb te-form + はいけない to say that an action must not be done."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:4ad7ad12-3a2d-577d-b665-33b07e805748:en](../SOURCES.md#source-08b93d0c467c0ab8c1d2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone not to do something. Uraian membahas n5_request_negative_naide_kudasai. Isi yang ditinjau: Use the plain negative form ending in ない , then add でください : かかない → かかないでください, “please don’t write.” Do not use the positive te-form for this negative request. To build the negative form: ichidan たべる → たべない; godan changes the last u-row kana to its a-row partner + ない, as in まつ → またない, かく → かかない, よむ → よまない. Godan う changes to わない: かう → かわない. The irregular forms are する → しない and くる → こない. ある is an exception: its negative is ない, not あらない. Keep ない whole before でください: まつ → またないでください, する → しないでください. This is a polite request not to act. It can also appear on signs, but the pattern itself does not have the same force as stating a rule with てはいけません. |
| [kotobahub:lesson_content_blocks:557a0ce5-85c4-5e91-a472-13b011e95a9d:en](../SOURCES.md#source-1f03bd6ecbd755b03d2f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Ask someone to do something. Uraian membahas n5_request_te_kudasai. Isi yang ditinjau: Add ください to the te-form to make a polite, direct request: まつ → まってください, “please wait.” If the te-form ends in で, keep it: よむ → よんでください, “please read.” This is useful for instructions and everyday requests. Polite wording can still sound direct; it is not a promise that every request suits every social situation. |
| [kotobahub:lesson_content_blocks:9d642061-945d-5e55-a07b-0c04d21d39e8:en](../SOURCES.md#source-7310639a423ffae471aa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_negative_naide_kudasai. Isi yang ditinjau: ここになまえをかかないでください。 |
| [kotobahub:lesson_content_blocks:ae75f4b4-bc47-5956-8323-61d694e7be9a:en](../SOURCES.md#source-ff13dcfb7ac9af747d85) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_negative_naide_kudasai: Verb plain negative ending in ない + でください かく → かかないでください; する → しないでください |
| [kotobahub:lesson_content_blocks:d22db561-a2bc-5095-aa28-8b0efa6ccf10:en](../SOURCES.md#source-f45f7e7c0b7d771e6240) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_request_te_kudasai. Isi yang ditinjau: ここにすわってください。 |
| [kotobahub:lesson_content_blocks:eee11114-b594-59d8-a907-1a40c07e5625:en](../SOURCES.md#source-d6a2ec2579ae62ea2c9e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_request_te_kudasai: Verb te-form + ください かく → かいてください; よむ → よんでください |
| [kotobahub:skills:237ea790-9a82-558b-909f-e1403435e808:en](../SOURCES.md#source-1df4473d230ee8ad0499) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_negative_naide_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request Negative Naide Kudasai: Use a verb's nai-form + でください to ask someone not to do something.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9dbc4eb4-2738-5acd-8287-dd1a599b8df9:en](../SOURCES.md#source-dc85ff4e98581e6a7ebd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_request_te_kudasai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Request TE Kudasai: Use verb te-form + ください to ask someone to do something.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-015 (v1–v4) juga mengandung pembalikan negasi; di sini pelaku/kegiatan atau izin-lokasi berbeda dari identitas bukan pelajar/guru. Bentuk kesalahan sejenis adalah dimensi rubric bersama; tidak ditemukan parafrasa proposisi pilot. Family lesson-family:requests-permission-and-prohibition tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-073 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
