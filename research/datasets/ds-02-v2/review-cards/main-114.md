# main-114 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N5/en.

Family: lesson-family:reasons-and-soft-explanations. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Klaim lama kedua pola dicabut; kemampuan mandiri terkini hanya kara. Node tetap lemah. Riwayat dan lamanya belajar tidak mengalahkan bukti kini.

## normalize: input runtime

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
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Reason Node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_node"
    ],
    "masteredSkillCodes": [
      "n5_reason_kara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_node",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000228"
  },
  "note": "I used to claim mastery of kara and node after memorising two apologies. I withdraw that old claim. Today I can independently make new reason sentences with kara, but still copy node without knowing how it attaches to the preceding word. I am preparing explanations for classmates and a teacher. Review node first, with kara only for comparison. Use my present ability rather than my old self-rating or years of study. Familiarity with the topic is not the same as producing the weak pattern, and I want a basic review rather than a harder test."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Klaim lama kedua pola dicabut; kemampuan mandiri terkini hanya kara. Node tetap lemah. Riwayat dan lamanya belajar tidak mengalahkan bukti kini.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_reason_kara"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

28 sumber dari 4 chunk eligible; 18 gain positif dan 10 gain 0. V1: 4 judgment; v2: 28. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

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

##### Gain 1: kotobahub:lesson_content_blocks:18dbf359-bb57-5aa3-a8a7-3985a52459d5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Keep the reason before the result. Uraian membahas n5_reason_kara. Isi yang ditinjau: In this use, から follows the clause that gives the reason. The speaker presents that reason directly. Distinguish it from から meaning from after a time or place. A noun or na-adjective needs だ before から in the plain present affirmative.

Sumber ID, lesson reasons-and-soft-explanations; checksum b7100f1e3ffae87370a754b1f7569f0078846e1fb13256017851fa6eec2c4fcc. [Katalog sumber](../SOURCES.md#source-974bd90412b2b6d50cba).

```json
{
  "body": "<p>Dalam penggunaan ini, から mengikuti klausa yang menyatakan alasan. Penutur menyampaikan alasan itu secara langsung. Bedakan dari から yang berarti dari setelah waktu atau tempat. Kata benda atau kata sifat na memerlukan だ sebelum から pada bentuk biasa positif nonlampau.</p>",
  "title": "Letakkan alasan sebelum akibat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson reasons-and-soft-explanations; checksum 2b4be08f199d0ad4e47d3d446adb1c8acf6b210e925def8383e042d6f883d900. [Katalog sumber](../SOURCES.md#source-ae6ea1f1192b4bea0f69).

```json
{
  "skillCode": "n5_reason_node",
  "ALL": "<p>Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node: Aturan bentuk untuk n5_reason_node: Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので.

Sumber ID, lesson reasons-and-soft-explanations; checksum bbee2ac7c0373c78b845cc30fb02c8bc15f21e5e37e54245e078a7d6d6b1ccb7. [Katalog sumber](../SOURCES.md#source-2a8a98be000d5ee2eba0).

```json
{
  "skillCode": "n5_reason_node",
  "ALL": "<p>Verba bentuk biasa / kata sifat i + ので; kata benda / kata sifat na + なので. Ganti だ positif nonlampau dengan な sebelum ので.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:bd55c151-7fb8-5108-81cf-de2211a79f3f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Contoh Jepang memperagakan n5_reason_kara, n5_existence_iru. Isi yang ditinjau: 今日は休みだから、家にいます。

Sumber ID, lesson reasons-and-soft-explanations; checksum a55114a9849cc21b12e07eaf315febf959953794f50ef301c97f1516950029e5. [Katalog sumber](../SOURCES.md#source-33b5bc28b3f2047bf456).

```json
{
  "japaneseSentence": "<p>今日は休みだから、家にいます。</p>",
  "translation": "<p>Hari ini libur, jadi saya akan di rumah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bd58614c-fae4-55c2-b869-bca042dd12c4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node: Contoh Jepang memperagakan n5_reason_node, n5_na_adjective_predicate. Isi yang ditinjau: この部屋は静かなので、ここで勉強します。

Sumber EN, lesson reasons-and-soft-explanations; checksum 527a5ff415092534f9d88f8ea378808273b7d625cf346854114916f03c1ea8b9. [Katalog sumber](../SOURCES.md#source-8c5bb6801d2fa9ca2449).

```json
{
  "japaneseSentence": "<p>この部屋は静かなので、ここで勉強します。</p>",
  "translation": "<p>This room is quiet, so I will study here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bd58614c-fae4-55c2-b869-bca042dd12c4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node: Contoh Jepang memperagakan n5_reason_node, n5_na_adjective_predicate. Isi yang ditinjau: この部屋は静かなので、ここで勉強します。

Sumber ID, lesson reasons-and-soft-explanations; checksum bdd2dabf96cf5971e7f90531bcc4057eecbfe2186c3144f50d4f071b9a14913f. [Katalog sumber](../SOURCES.md#source-270d2f41374a25b1bbaf).

```json
{
  "japaneseSentence": "<p>この部屋は静かなので、ここで勉強します。</p>",
  "translation": "<p>Kamar ini tenang, jadi saya akan belajar di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d34d60b4-a63b-5008-b917-a7d419998d89:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan nuansa ので tanpa aturan objektif/subjektif mutlak serta sambungan なので. Teks Present the circumstances with node: ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson reasons-and-soft-explanations; checksum f7e46ea757b1252385edee34b916cd60a8dba935a9deab9c096397cf1ba533a7. [Katalog sumber](../SOURCES.md#source-6f8a26107c64c92f6e0e).

```json
{
  "body": "<p>ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので.</p>",
  "title": "Present the circumstances with node"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d34d60b4-a63b-5008-b917-a7d419998d89:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node, n5_reason_kara: Present the circumstances with node. Uraian membahas n5_reason_node, n5_reason_kara. Isi yang ditinjau: ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので.

Sumber ID, lesson reasons-and-soft-explanations; checksum c23d630f917eec9050b2be90ed86467ab99d27d61896a35f4bd12cb30f32eff6. [Katalog sumber](../SOURCES.md#source-280133ba2e0912758f18).

```json
{
  "body": "<p>ので sering membuat hubungan alasan terdengar tidak terlalu tegas dengan menyajikannya sebagai bagian dari keadaan. Pilihannya juga bergantung pada situasi dan nada penutur. Tidak ada aturan mutlak bahwa ので hanya objektif atau から hanya subjektif. Dalam 静かなので, な menghubungkan kata sifat na dengan ので; jangan gunakan 静かだので.</p>",
  "title": "Menyampaikan keadaan dengan node"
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

##### Gain 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Aturan bentuk untuk n5_reason_kara: Plain verb / i-adjective + から; noun / na-adjective + だから in the plain present affirmative. Polite reasons can end in ですから or ますから.

Sumber ID, lesson reasons-and-soft-explanations; checksum 7c308a553a5696e051c852eb56e3b15f8a5275b4b38f054acd38a408af04e22b. [Katalog sumber](../SOURCES.md#source-7d539faf70aae44fc9c1).

```json
{
  "skillCode": "n5_reason_kara",
  "ALL": "<p>Verba bentuk biasa / kata sifat i + から; kata benda / kata sifat na + だから pada bentuk biasa positif nonlampau. Alasan sopan dapat berakhir dengan ですから atau ますから.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f49c68bd-e644-5f75-b138-a203c7c18596:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara, n5_reason_node: Give a reason or explain the situation. Uraian membahas n5_reason_kara, n5_reason_node, n5_explanatory_n_desu. Isi yang ditinjau: Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.

Sumber EN, lesson reasons-and-soft-explanations; checksum 01b746fefeabcc07bf13bfdfe96610da9220672fc76ed8f91e10b2abd1ea66a0. [Katalog sumber](../SOURCES.md#source-8bae480362c7d9fa9b96).

```json
{
  "body": "<p>Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.</p>",
  "title": "Give a reason or explain the situation"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f49c68bd-e644-5f75-b138-a203c7c18596:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara, n5_reason_node: Give a reason or explain the situation. Uraian membahas n5_reason_kara, n5_reason_node, n5_explanatory_n_desu. Isi yang ditinjau: Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.

Sumber ID, lesson reasons-and-soft-explanations; checksum d7b8885a0fffb0f07f1e9913b0927498d81d3f041487eee0253621485e0053dc. [Katalog sumber](../SOURCES.md#source-33b7d5132ed7ac6068c7).

```json
{
  "body": "<p>Gunakan から atau ので untuk menempatkan alasan sebelum akibatnya. Gunakan んです atau のです ketika suatu pernyataan menjelaskan keadaan, menjawab pertanyaan, atau memberikan latar yang relevan. Akhiran penjelasan tidak otomatis menghubungkan dua klausa.</p>",
  "title": "Memberikan alasan atau menjelaskan keadaan"
}
```

##### Gain 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Connect a reason to its result with node, often presenting it as background. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson reasons-and-soft-explanations; checksum f3c5fe60da0268319c185b3919d5111ab9813da6a7671c26e13bc886814c2f51. [Katalog sumber](../SOURCES.md#source-23715a545a5321052c28).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Reason Node",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Reason Node"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Reason Node",
    "description": "Connect a reason to its result with node, often presenting it as background.",
    "grammar": {
      "meaning": "Connect a reason to its result with node, often presenting it as background."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_reason_node: Definisi skill Reason Node: Connect a reason to its result with node, often presenting it as background.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson reasons-and-soft-explanations; checksum 5645d7ff58e51467f5167555be811cfe988d3e8bf472c47c12a6f3780642d5a1. [Katalog sumber](../SOURCES.md#source-90a18f0af98db9721c61).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Reason Node",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Reason Node"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Alasan dengan node",
    "description": "Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi.",
    "grammar": {
      "meaning": "Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi."
    }
  },
  "localized_language": "ID"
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

##### Gain 2: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_reason_kara: Definisi skill Reason Kara: Give a reason before the result with kara.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson reasons-and-soft-explanations; checksum 5b994b08766fbeda360cde713df6e68610078f39bfdf2eaf2ffaff9bd8ee64d9. [Katalog sumber](../SOURCES.md#source-44b7a49a5d91470f1886).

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
    "title": "Alasan dengan kara",
    "description": "Sampaikan alasan sebelum hasil dengan kara.",
    "grammar": {
      "meaning": "Sampaikan alasan sebelum hasil dengan kara."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:2e24fa69-0f55-5d58-8963-8972dee8ad56:en](../SOURCES.md#source-5c576674c7a8fbe09368) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうしてこの町に住んでいますか。――この町が好きなんです。 |
| [kotobahub:lesson_content_blocks:2e24fa69-0f55-5d58-8963-8972dee8ad56:id](../SOURCES.md#source-883c5a9ee939f5be4624) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうしてこの町に住んでいますか。――この町が好きなんです。 |
| [kotobahub:lesson_content_blocks:395da1e2-e26e-5f5f-a83d-c0cf9d3ea422:en](../SOURCES.md#source-979f90fcb3d11405bb29) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Explain when the context calls for it. Uraian membahas n5_explanatory_n_desu. Isi yang ditinjau: んです is a contracted form of のです and is common in speech. Both connect a statement to what the listener is asking about or can understand from the situation. 止まったんです explains the lateness. Adding んです to every sentence does not simply make it more polite. A present affirmative noun or na-adjective uses な: 好きなんです, not 好きだんです. |
| [kotobahub:lesson_content_blocks:395da1e2-e26e-5f5f-a83d-c0cf9d3ea422:id](../SOURCES.md#source-6df5f265d98fe0f98f5e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Explain when the context calls for it. Uraian membahas n5_explanatory_n_desu. Isi yang ditinjau: んです is a contracted form of のです and is common in speech. Both connect a statement to what the listener is asking about or can understand from the situation. 止まったんです explains the lateness. Adding んです to every sentence does not simply make it more polite. A present affirmative noun or na-adjective uses な: 好きなんです, not 好きだんです. |
| [kotobahub:lesson_content_blocks:e02f7aa0-f25c-53eb-a3e8-ab91a0b22e17:en](../SOURCES.md#source-4c8ac1cc25e8d4618f1a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうして遅れましたか。――電車が止まったんです。 |
| [kotobahub:lesson_content_blocks:e02f7aa0-f25c-53eb-a3e8-ab91a0b22e17:id](../SOURCES.md#source-70185291bf8531412571) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうして遅れましたか。――電車が止まったんです。 |
| [kotobahub:lesson_content_blocks:e3c95f8e-36ff-5217-bae6-f027e69392c6:en](../SOURCES.md#source-a696a357635f37775ffe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_explanatory_n_desu: Plain verb / i-adjective + んです or のです; noun / na-adjective + なんです or なのです in the present affirmative. Past and negative forms keep their own endings before んです or のです. |
| [kotobahub:lesson_content_blocks:e3c95f8e-36ff-5217-bae6-f027e69392c6:id](../SOURCES.md#source-c66f21cdcfa886f38289) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_explanatory_n_desu: Plain verb / i-adjective + んです or のです; noun / na-adjective + なんです or なのです in the present affirmative. Past and negative forms keep their own endings before んです or のです. |
| [kotobahub:skills:b6e5385f-bfd1-5692-8ae5-8e0d2108ea7b:en](../SOURCES.md#source-f4b8045a34791259dac4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Explanatory N Desu: Use n desu or no desu to explain a situation or ask for an explanation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b6e5385f-bfd1-5692-8ae5-8e0d2108ea7b:id](../SOURCES.md#source-edac5b68ece77ed0cec0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Explanatory N Desu: Use n desu or no desu to explain a situation or ask for an explanation.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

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
      },
      {
        "skillCode": "n5_reason_node",
        "title": "Reason Node",
        "lessonSlug": "reasons-and-soft-explanations",
        "unitSlug": "n5-reasons-comparisons-and-short-reading",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_reason_node"
    ],
    "masteredSkillCodes": [
      "n5_reason_kara"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_reason_node",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "reasons-and-soft-explanations",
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
    "requestId": "91000000-0000-4000-8000-000000000229"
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
    "Klaim lama kedua pola dicabut; kemampuan mandiri terkini hanya kara. Node tetap lemah. Riwayat dan lamanya belajar tidak mengalahkan bukti kini.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "reasons-and-soft-explanations"
    ],
    "target_skill_codes": [
      "n5_reason_node"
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

28 sumber dari 4 chunk eligible; 18 gain positif dan 10 gain 0. V1: 4 judgment; v2: 28. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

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

##### Gain 1: kotobahub:lesson_content_blocks:18dbf359-bb57-5aa3-a8a7-3985a52459d5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Keep the reason before the result. Uraian membahas n5_reason_kara. Isi yang ditinjau: In this use, から follows the clause that gives the reason. The speaker presents that reason directly. Distinguish it from から meaning from after a time or place. A noun or na-adjective needs だ before から in the plain present affirmative.

Sumber ID, lesson reasons-and-soft-explanations; checksum b7100f1e3ffae87370a754b1f7569f0078846e1fb13256017851fa6eec2c4fcc. [Katalog sumber](../SOURCES.md#source-974bd90412b2b6d50cba).

```json
{
  "body": "<p>Dalam penggunaan ini, から mengikuti klausa yang menyatakan alasan. Penutur menyampaikan alasan itu secara langsung. Bedakan dari から yang berarti dari setelah waktu atau tempat. Kata benda atau kata sifat na memerlukan だ sebelum から pada bentuk biasa positif nonlampau.</p>",
  "title": "Letakkan alasan sebelum akibat"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson reasons-and-soft-explanations; checksum 2b4be08f199d0ad4e47d3d446adb1c8acf6b210e925def8383e042d6f883d900. [Katalog sumber](../SOURCES.md#source-ae6ea1f1192b4bea0f69).

```json
{
  "skillCode": "n5_reason_node",
  "ALL": "<p>Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a3b69123-2ade-5a1c-9f5c-3654aeb3d745:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node: Aturan bentuk untuk n5_reason_node: Plain verb / i-adjective + ので; noun / na-adjective + なので. Replace present affirmative だ with な before ので.

Sumber ID, lesson reasons-and-soft-explanations; checksum bbee2ac7c0373c78b845cc30fb02c8bc15f21e5e37e54245e078a7d6d6b1ccb7. [Katalog sumber](../SOURCES.md#source-2a8a98be000d5ee2eba0).

```json
{
  "skillCode": "n5_reason_node",
  "ALL": "<p>Verba bentuk biasa / kata sifat i + ので; kata benda / kata sifat na + なので. Ganti だ positif nonlampau dengan な sebelum ので.</p>",
  "POLITE": null,
  "STANDARD": null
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

##### Gain 1: kotobahub:lesson_content_blocks:bd55c151-7fb8-5108-81cf-de2211a79f3f:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Contoh Jepang memperagakan n5_reason_kara, n5_existence_iru. Isi yang ditinjau: 今日は休みだから、家にいます。

Sumber ID, lesson reasons-and-soft-explanations; checksum a55114a9849cc21b12e07eaf315febf959953794f50ef301c97f1516950029e5. [Katalog sumber](../SOURCES.md#source-33b5bc28b3f2047bf456).

```json
{
  "japaneseSentence": "<p>今日は休みだから、家にいます。</p>",
  "translation": "<p>Hari ini libur, jadi saya akan di rumah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bd58614c-fae4-55c2-b869-bca042dd12c4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node: Contoh Jepang memperagakan n5_reason_node, n5_na_adjective_predicate. Isi yang ditinjau: この部屋は静かなので、ここで勉強します。

Sumber EN, lesson reasons-and-soft-explanations; checksum 527a5ff415092534f9d88f8ea378808273b7d625cf346854114916f03c1ea8b9. [Katalog sumber](../SOURCES.md#source-8c5bb6801d2fa9ca2449).

```json
{
  "japaneseSentence": "<p>この部屋は静かなので、ここで勉強します。</p>",
  "translation": "<p>This room is quiet, so I will study here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:bd58614c-fae4-55c2-b869-bca042dd12c4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node: Contoh Jepang memperagakan n5_reason_node, n5_na_adjective_predicate. Isi yang ditinjau: この部屋は静かなので、ここで勉強します。

Sumber ID, lesson reasons-and-soft-explanations; checksum bdd2dabf96cf5971e7f90531bcc4057eecbfe2186c3144f50d4f071b9a14913f. [Katalog sumber](../SOURCES.md#source-270d2f41374a25b1bbaf).

```json
{
  "japaneseSentence": "<p>この部屋は静かなので、ここで勉強します。</p>",
  "translation": "<p>Kamar ini tenang, jadi saya akan belajar di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d34d60b4-a63b-5008-b917-a7d419998d89:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan nuansa ので tanpa aturan objektif/subjektif mutlak serta sambungan なので. Teks Present the circumstances with node: ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson reasons-and-soft-explanations; checksum f7e46ea757b1252385edee34b916cd60a8dba935a9deab9c096397cf1ba533a7. [Katalog sumber](../SOURCES.md#source-6f8a26107c64c92f6e0e).

```json
{
  "body": "<p>ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので.</p>",
  "title": "Present the circumstances with node"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d34d60b4-a63b-5008-b917-a7d419998d89:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_node, n5_reason_kara: Present the circumstances with node. Uraian membahas n5_reason_node, n5_reason_kara. Isi yang ditinjau: ので often makes the connection sound less forceful by presenting the reason as part of the circumstances. The choice also depends on the situation and the speaker's tone. It is not a fixed rule that ので is only objective or that から is only subjective. In 静かなので, な links the na-adjective to ので; do not use 静かだので.

Sumber ID, lesson reasons-and-soft-explanations; checksum c23d630f917eec9050b2be90ed86467ab99d27d61896a35f4bd12cb30f32eff6. [Katalog sumber](../SOURCES.md#source-280133ba2e0912758f18).

```json
{
  "body": "<p>ので sering membuat hubungan alasan terdengar tidak terlalu tegas dengan menyajikannya sebagai bagian dari keadaan. Pilihannya juga bergantung pada situasi dan nada penutur. Tidak ada aturan mutlak bahwa ので hanya objektif atau から hanya subjektif. Dalam 静かなので, な menghubungkan kata sifat na dengan ので; jangan gunakan 静かだので.</p>",
  "title": "Menyampaikan keadaan dengan node"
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

##### Gain 1: kotobahub:lesson_content_blocks:e721c4b1-c5d0-5a52-ba91-f966db963a10:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara: Aturan bentuk untuk n5_reason_kara: Plain verb / i-adjective + から; noun / na-adjective + だから in the plain present affirmative. Polite reasons can end in ですから or ますから.

Sumber ID, lesson reasons-and-soft-explanations; checksum 7c308a553a5696e051c852eb56e3b15f8a5275b4b38f054acd38a408af04e22b. [Katalog sumber](../SOURCES.md#source-7d539faf70aae44fc9c1).

```json
{
  "skillCode": "n5_reason_kara",
  "ALL": "<p>Verba bentuk biasa / kata sifat i + から; kata benda / kata sifat na + だから pada bentuk biasa positif nonlampau. Alasan sopan dapat berakhir dengan ですから atau ますから.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f49c68bd-e644-5f75-b138-a203c7c18596:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara, n5_reason_node: Give a reason or explain the situation. Uraian membahas n5_reason_kara, n5_reason_node, n5_explanatory_n_desu. Isi yang ditinjau: Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.

Sumber EN, lesson reasons-and-soft-explanations; checksum 01b746fefeabcc07bf13bfdfe96610da9220672fc76ed8f91e10b2abd1ea66a0. [Katalog sumber](../SOURCES.md#source-8bae480362c7d9fa9b96).

```json
{
  "body": "<p>Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.</p>",
  "title": "Give a reason or explain the situation"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f49c68bd-e644-5f75-b138-a203c7c18596:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_reason_kara, n5_reason_node: Give a reason or explain the situation. Uraian membahas n5_reason_kara, n5_reason_node, n5_explanatory_n_desu. Isi yang ditinjau: Use から or ので to put a reason before its result. Use んです or のです when a statement explains a situation, answers a question, or gives relevant background. An explanatory ending does not automatically join two clauses.

Sumber ID, lesson reasons-and-soft-explanations; checksum d7b8885a0fffb0f07f1e9913b0927498d81d3f041487eee0253621485e0053dc. [Katalog sumber](../SOURCES.md#source-33b7d5132ed7ac6068c7).

```json
{
  "body": "<p>Gunakan から atau ので untuk menempatkan alasan sebelum akibatnya. Gunakan んです atau のです ketika suatu pernyataan menjelaskan keadaan, menjawab pertanyaan, atau memberikan latar yang relevan. Akhiran penjelasan tidak otomatis menghubungkan dua klausa.</p>",
  "title": "Memberikan alasan atau menjelaskan keadaan"
}
```

##### Gain 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Connect a reason to its result with node, often presenting it as background. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson reasons-and-soft-explanations; checksum f3c5fe60da0268319c185b3919d5111ab9813da6a7671c26e13bc886814c2f51. [Katalog sumber](../SOURCES.md#source-23715a545a5321052c28).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Reason Node",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Reason Node"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Reason Node",
    "description": "Connect a reason to its result with node, often presenting it as background.",
    "grammar": {
      "meaning": "Connect a reason to its result with node, often presenting it as background."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:0f7a958f-4bef-54ca-9bc3-d553c46e2757:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_reason_node: Definisi skill Reason Node: Connect a reason to its result with node, often presenting it as background.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson reasons-and-soft-explanations; checksum 5645d7ff58e51467f5167555be811cfe988d3e8bf472c47c12a6f3780642d5a1. [Katalog sumber](../SOURCES.md#source-90a18f0af98db9721c61).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Reason Node",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Reason Node"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Alasan dengan node",
    "description": "Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi.",
    "grammar": {
      "meaning": "Hubungkan alasan dan hasil dengan node, yang sering menyajikan alasan sebagai latar situasi."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Give a reason before the result with kara. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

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

##### Gain 1: kotobahub:skills:1b873877-f94d-5875-9916-fa6381fe7eda:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_reason_kara menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Reason Kara: Give a reason before the result with kara.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson reasons-and-soft-explanations; checksum 5b994b08766fbeda360cde713df6e68610078f39bfdf2eaf2ffaff9bd8ee64d9. [Katalog sumber](../SOURCES.md#source-44b7a49a5d91470f1886).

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
    "title": "Alasan dengan kara",
    "description": "Sampaikan alasan sebelum hasil dengan kara.",
    "grammar": {
      "meaning": "Sampaikan alasan sebelum hasil dengan kara."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:2e24fa69-0f55-5d58-8963-8972dee8ad56:en](../SOURCES.md#source-5c576674c7a8fbe09368) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうしてこの町に住んでいますか。――この町が好きなんです。 |
| [kotobahub:lesson_content_blocks:2e24fa69-0f55-5d58-8963-8972dee8ad56:id](../SOURCES.md#source-883c5a9ee939f5be4624) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうしてこの町に住んでいますか。――この町が好きなんです。 |
| [kotobahub:lesson_content_blocks:395da1e2-e26e-5f5f-a83d-c0cf9d3ea422:en](../SOURCES.md#source-979f90fcb3d11405bb29) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Explain when the context calls for it. Uraian membahas n5_explanatory_n_desu. Isi yang ditinjau: んです is a contracted form of のです and is common in speech. Both connect a statement to what the listener is asking about or can understand from the situation. 止まったんです explains the lateness. Adding んです to every sentence does not simply make it more polite. A present affirmative noun or na-adjective uses な: 好きなんです, not 好きだんです. |
| [kotobahub:lesson_content_blocks:395da1e2-e26e-5f5f-a83d-c0cf9d3ea422:id](../SOURCES.md#source-6df5f265d98fe0f98f5e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Explain when the context calls for it. Uraian membahas n5_explanatory_n_desu. Isi yang ditinjau: んです is a contracted form of のです and is common in speech. Both connect a statement to what the listener is asking about or can understand from the situation. 止まったんです explains the lateness. Adding んです to every sentence does not simply make it more polite. A present affirmative noun or na-adjective uses な: 好きなんです, not 好きだんです. |
| [kotobahub:lesson_content_blocks:e02f7aa0-f25c-53eb-a3e8-ab91a0b22e17:en](../SOURCES.md#source-4c8ac1cc25e8d4618f1a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうして遅れましたか。――電車が止まったんです。 |
| [kotobahub:lesson_content_blocks:e02f7aa0-f25c-53eb-a3e8-ab91a0b22e17:id](../SOURCES.md#source-70185291bf8531412571) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_explanatory_n_desu. Isi yang ditinjau: どうして遅れましたか。――電車が止まったんです。 |
| [kotobahub:lesson_content_blocks:e3c95f8e-36ff-5217-bae6-f027e69392c6:en](../SOURCES.md#source-a696a357635f37775ffe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_explanatory_n_desu: Plain verb / i-adjective + んです or のです; noun / na-adjective + なんです or なのです in the present affirmative. Past and negative forms keep their own endings before んです or のです. |
| [kotobahub:lesson_content_blocks:e3c95f8e-36ff-5217-bae6-f027e69392c6:id](../SOURCES.md#source-c66f21cdcfa886f38289) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_explanatory_n_desu: Plain verb / i-adjective + んです or のです; noun / na-adjective + なんです or なのです in the present affirmative. Past and negative forms keep their own endings before んです or のです. |
| [kotobahub:skills:b6e5385f-bfd1-5692-8ae5-8e0d2108ea7b:en](../SOURCES.md#source-f4b8045a34791259dac4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Explanatory N Desu: Use n desu or no desu to explain a situation or ask for an explanation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:b6e5385f-bfd1-5692-8ae5-8e0d2108ea7b:id](../SOURCES.md#source-edac5b68ece77ed0cec0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_explanatory_n_desu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Explanatory N Desu: Use n desu or no desu to explain a situation or ask for an explanation.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:reasons-and-soft-explanations tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-114 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
