# main-095 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/id.

Family: lesson-family:likes-dislikes-skill-and-comparison. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Perbandingan dua rute mendukung yori/no hou ga; tidak membuktikan superlatif tiga rute. Prioritaskan weak ichiban.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_yori_no_hou_ga",
        "title": "Perbandingan dengan より dan のほうが",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_naka_de_ichiban",
        "title": "Paling di Dalam Kelompok",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_naka_de_ichiban"
    ],
    "masteredSkillCodes": [
      "n5_yori_no_hou_ga"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_naka_de_ichiban",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "likes-dislikes-skill-and-comparison",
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
    "requestId": "91000000-0000-4000-8000-000000000190"
  },
  "note": "Saya bisa membandingkan dua rute kereta dengan yori dan no hou ga. Saya bingung memilih yang termurah dari tiga rute. Bantu naka de ichiban dahulu."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Perbandingan dua rute mendukung yori/no hou ga; tidak membuktikan superlatif tiga rute. Prioritaskan weak ichiban.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n5_yori_no_hou_ga"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

40 sumber dari 5 chunk eligible; 16 gain positif dan 24 gain 0. V1: 4 judgment; v2: 40. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:2212471d-46a5-5503-b3a1-ed50a6209c20:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_naka_de_ichiban: Aturan bentuk untuk n5_naka_de_ichiban: Use group + の中で + item + が + 一番 + adjective. 三人の中で姉が一番背が高いです means “Among the three people, my older sister is the tallest.” State the group so the comparison has a clear boundary. 一番 means the highest degree of the stated quality; 一番安い means “cheapest”, not “most expensive”.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 749af286175051c2f4072a620d777ed83f44dd0c0dddb5da0d8625f7cfe8a8c8. [Katalog sumber](../SOURCES.md#source-0f4113c517e53a5a9cd1).

```json
{
  "skillCode": "n5_naka_de_ichiban",
  "ALL": "<p>Use group + の中で + item + が + 一番 + adjective. 三人の中で姉が一番背が高いです means “Among the three people, my older sister is the tallest.” State the group so the comparison has a clear boundary. 一番 means the highest degree of the stated quality; 一番安い means “cheapest”, not “most expensive”.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2212471d-46a5-5503-b3a1-ed50a6209c20:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Gunakan kelompok + の中で + anggota + が + 一番 + kata sifat. 三人の中で姉が一番背が高いです berarti “Di antara tiga orang itu, kakak perempuan saya yang paling tinggi.” Sebutkan kelompoknya agar batas perbandingannya jelas. 一番 berarti tingkat tertinggi dari sifat yang disebutkan; 一番安い berarti “paling murah”, bukan “paling mahal”. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum d8933135dd995e280137d2b79d3c07d6d0cbf3b6cf022642ea48c7f1f0a65aa0. [Katalog sumber](../SOURCES.md#source-d409dbf862dbba9d363f).

```json
{
  "skillCode": "n5_naka_de_ichiban",
  "ALL": "<p>Gunakan kelompok + の中で + anggota + が + 一番 + kata sifat. 三人の中で姉が一番背が高いです berarti “Di antara tiga orang itu, kakak perempuan saya yang paling tinggi.” Sebutkan kelompoknya agar batas perbandingannya jelas. 一番 berarti tingkat tertinggi dari sifat yang disebutkan; 一番安い berarti “paling murah”, bukan “paling mahal”.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:53c7a426-1012-5619-8db7-807cfc09395c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_naka_de_ichiban: Contoh Jepang memperagakan n5_naka_de_ichiban, n5_i_adjective_predicate. Isi yang ditinjau: この三つの店の中で、あの店が一番安いです。

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 7ceab333bd62c41ed2031a51290aabcb438463d2ce1050f1c7d5cc79eea6c3fb. [Katalog sumber](../SOURCES.md#source-610d9ec74888c0344de4).

```json
{
  "japaneseSentence": "<p>この三つの店の中で、あの店が一番安いです。</p>",
  "translation": "<p>Among these three shops, that shop is the cheapest.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:53c7a426-1012-5619-8db7-807cfc09395c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_naka_de_ichiban: Contoh Jepang memperagakan n5_naka_de_ichiban, n5_i_adjective_predicate. Isi yang ditinjau: この三つの店の中で、あの店が一番安いです。

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum 773a47656accbe60910004bc95a4cb8591aed4c3a63b6b0b5c2d526561afa1cf. [Katalog sumber](../SOURCES.md#source-b6d1323c7a0f5b6ef5ea).

```json
{
  "japaneseSentence": "<p>この三つの店の中で、あの店が一番安いです。</p>",
  "translation": "<p>Di antara tiga toko ini, toko itu yang paling murah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5692d0f1-17a9-56f6-8f31-609d896604ef:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Aturan bentuk untuk n5_yori_no_hou_ga: AよりBのほうが followed by an adjective says that B has more of that quality than A. バスより電車のほうが速いです means “The train is faster than the bus.” You can also put B first: 電車のほうがバスより速いです. より marks the comparison standard; のほうが marks the side with more of the stated quality. 高い compares height or price in context, not general superiority.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 79bfc9b06a2e543662d0ff10d3996a7dd46cf3edf129dc4e0bd3e7aec02c8caa. [Katalog sumber](../SOURCES.md#source-82fffb8fc610c6915bfa).

```json
{
  "skillCode": "n5_yori_no_hou_ga",
  "ALL": "<p>AよりBのほうが followed by an adjective says that B has more of that quality than A. バスより電車のほうが速いです means “The train is faster than the bus.” You can also put B first: 電車のほうがバスより速いです. より marks the comparison standard; のほうが marks the side with more of the stated quality. 高い compares height or price in context, not general superiority.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5692d0f1-17a9-56f6-8f31-609d896604ef:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: AよりBのほうが diikuti kata sifat menyatakan bahwa B memiliki sifat tersebut pada tingkat lebih tinggi daripada A. バスより電車のほうが速いです berarti “Kereta lebih cepat daripada bus.” B juga bisa diletakkan lebih dahulu: 電車のほうがバスより速いです. より menandai patokan perbandingan; のほうが menandai pihak yang memiliki tingkat sifat lebih tinggi. 高い membandingkan tinggi atau harga sesuai konteks, bukan keunggulan secara umum. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum e2d1bfbedf147da21a9a745fd1c56a1f406d34f9271138bb990c52bb6130fa2b. [Katalog sumber](../SOURCES.md#source-e07df33b22d9d441420c).

```json
{
  "skillCode": "n5_yori_no_hou_ga",
  "ALL": "<p>AよりBのほうが diikuti kata sifat menyatakan bahwa B memiliki sifat tersebut pada tingkat lebih tinggi daripada A. バスより電車のほうが速いです berarti “Kereta lebih cepat daripada bus.” B juga bisa diletakkan lebih dahulu: 電車のほうがバスより速いです. より menandai patokan perbandingan; のほうが menandai pihak yang memiliki tingkat sifat lebih tinggi. 高い membandingkan tinggi atau harga sesuai konteks, bukan keunggulan secara umum.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:801984ba-f79b-5ece-88d8-78dbab7d6964:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga, n5_naka_de_ichiban: Separate preference, skill, and comparison. Uraian membahas n5_no_ga_suki, n5_no_ga_kirai, n5_no_ga_jouzu, n5_no_ga_heta, n5_yori_no_hou_ga, n5_naka_de_ichiban. Isi yang ditinjau: Enjoying an activity and being good at it are different. Use 好き or 嫌い for preference and 上手 or 下手 for skill. Compare two things with より and のほうが, or identify the highest degree within a stated group with の中で and 一番.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 6fe545ae21e81b36457e0e0b21fccac458a08a7265d0dcae98808037f065a69c. [Katalog sumber](../SOURCES.md#source-86100ba966f1182b1256).

```json
{
  "body": "<p>Enjoying an activity and being good at it are different. Use 好き or 嫌い for preference and 上手 or 下手 for skill. Compare two things with より and のほうが, or identify the highest degree within a stated group with の中で and 一番.</p>",
  "title": "Separate preference, skill, and comparison"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:801984ba-f79b-5ece-88d8-78dbab7d6964:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan perbandingan dua objek dari tingkat tertinggi dalam suatu kelompok. Teks Membedakan kesukaan, kemahiran, dan perbandingan: Menyukai kegiatan dan mahir melakukannya adalah dua hal berbeda. Gunakan 好き atau 嫌い untuk kesukaan dan 上手 atau 下手 untuk kemahiran. Bandingkan dua hal dengan より dan のほうが, atau tunjukkan tingkat tertinggi dalam kelompok yang disebutkan dengan の中で dan 一番. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum 18369b005fed4c23c1976b22e450fceb4589229b9cf1c69be3d642a9af07a6cd. [Katalog sumber](../SOURCES.md#source-d89f318a200632a2016f).

```json
{
  "body": "<p>Menyukai kegiatan dan mahir melakukannya adalah dua hal berbeda. Gunakan 好き atau 嫌い untuk kesukaan dan 上手 atau 下手 untuk kemahiran. Bandingkan dua hal dengan より dan のほうが, atau tunjukkan tingkat tertinggi dalam kelompok yang disebutkan dengan の中で dan 一番.</p>",
  "title": "Membedakan kesukaan, kemahiran, dan perbandingan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f0e0565f-a413-5164-9884-7d56638ff4c3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Keep the activity and the judgment separate. Uraian membahas n5_no_ga_suki, n5_no_ga_jouzu, n5_yori_no_hou_ga. Isi yang ditinjau: Choose the final adjective for the message: 歌うのが好き is liking singing; 歌うのが上手 is being good at singing. Changing that adjective changes the claim even when the activity stays the same. In 兄より姉のほうが歌うのが上手です, the siblings are compared specifically in singing skill.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 358e1adc9faae0e1af6d6be2b4532c11a06ac9d5327b543450f48bae38896746. [Katalog sumber](../SOURCES.md#source-957c996143f72c2f4d83).

```json
{
  "body": "<p>Choose the final adjective for the message: 歌うのが好き is liking singing; 歌うのが上手 is being good at singing. Changing that adjective changes the claim even when the activity stays the same. In 兄より姉のほうが歌うのが上手です, the siblings are compared specifically in singing skill.</p>",
  "title": "Keep the activity and the judgment separate"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f0e0565f-a413-5164-9884-7d56638ff4c3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Keep the activity and the judgment separate. Uraian membahas n5_no_ga_suki, n5_no_ga_jouzu, n5_yori_no_hou_ga. Isi yang ditinjau: Choose the final adjective for the message: 歌うのが好き is liking singing; 歌うのが上手 is being good at singing. Changing that adjective changes the claim even when the activity stays the same. In 兄より姉のほうが歌うのが上手です, the siblings are compared specifically in singing skill.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum b1e2a75a0a05f6eb6d43902e0a84f9268f6f61395dd5dde100b78889fc099f96. [Katalog sumber](../SOURCES.md#source-be4b0319f8e1c23537c9).

```json
{
  "body": "<p>Pilih kata sifat terakhir sesuai pesan: 歌うのが好き berarti suka menyanyi; 歌うのが上手 berarti mahir menyanyi. Mengganti kata sifat tersebut mengubah pernyataannya meskipun kegiatannya sama. Dalam 兄より姉のほうが歌うのが上手です, kakak laki-laki dan kakak perempuan dibandingkan khusus dalam kemahiran menyanyi.</p>",
  "title": "Membedakan kegiatan dari penilaiannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f4af581d-a8f3-5641-b19f-dfd48cabd766:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Contoh Jepang memperagakan n5_yori_no_hou_ga, n5_i_adjective_predicate. Isi yang ditinjau: このかばんよりあのかばんのほうが安いです。

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 2d23df6b90e0b9eb0d669fb94b6e53d1250b88b1a2b537cc5c1956f05463aaba. [Katalog sumber](../SOURCES.md#source-5589538c2998778dcc1c).

```json
{
  "japaneseSentence": "<p>このかばんよりあのかばんのほうが安いです。</p>",
  "translation": "<p>That bag is cheaper than this bag.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f4af581d-a8f3-5641-b19f-dfd48cabd766:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Contoh Jepang memperagakan n5_yori_no_hou_ga, n5_i_adjective_predicate. Isi yang ditinjau: このかばんよりあのかばんのほうが安いです。

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum fc90487c9b0d72056695ea314c859c4323760eb92e5b3caf96abbcc12f60da82. [Katalog sumber](../SOURCES.md#source-133f3479affbb3c344cc).

```json
{
  "japaneseSentence": "<p>このかばんよりあのかばんのほうが安いです。</p>",
  "translation": "<p>Tas itu lebih murah daripada tas ini.</p>"
}
```

##### Gain 2: kotobahub:skills:1c2a793d-a115-51c5-9efb-60b239a8dca4:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_yori_no_hou_ga: Definisi skill Yori NO Hou GA: Compare two things using AよりBのほうが followed by a description of B.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 8c019fddf5b5a3ad553c11c4af6204a62d9a05de961c464291ec59774e21e8c1. [Katalog sumber](../SOURCES.md#source-2eb2d640144ac23ce6db).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yori NO Hou GA",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Yori NO Hou GA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Yori NO Hou GA",
    "description": "Practice the yori no hou ga pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Compare two things using AよりBのほうが followed by a description of B."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:1c2a793d-a115-51c5-9efb-60b239a8dca4:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum 6d1b09e3b4e97f3aaf1b1c13411d14a138523dea200ce8e088accb2ebe73bdc5. [Katalog sumber](../SOURCES.md#source-56adf68d324be28f680e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yori NO Hou GA",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Yori NO Hou GA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Perbandingan dengan より dan のほうが",
    "description": "Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B.",
    "grammar": {
      "meaning": "Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:58187ee3-c2b0-54e5-b658-19e5834ce96b:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_naka_de_ichiban: Definisi skill Naka DE Ichiban: Identify the most pronounced quality in a group with の中で and 一番.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 8e6c6cc6fff9650795d095e5362926c54658408ca0e0667d15c86aeefd87e919. [Katalog sumber](../SOURCES.md#source-5eddde0cd757f35ebc98).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Naka DE Ichiban",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Naka DE Ichiban"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Naka DE Ichiban",
    "description": "Practice the naka de ichiban pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Identify the most pronounced quality in a group with の中で and 一番."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:58187ee3-c2b0-54e5-b658-19e5834ce96b:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum eb6d408abd2e695799185ce534343e7e156cc8b2cc230f66bbf05ba92ce2f7c7. [Katalog sumber](../SOURCES.md#source-58f14d52e19019b2c88e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Naka DE Ichiban",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Naka DE Ichiban"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Paling di Dalam Kelompok",
    "description": "Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番.",
    "grammar": {
      "meaning": "Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:115f55b4-a268-5cdd-b05f-b78de1958ace:en](../SOURCES.md#source-62fd47ef2ce99087dd70) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_kirai. Isi yang ditinjau: 私は長い時間待つのが嫌いです。 |
| [kotobahub:lesson_content_blocks:115f55b4-a268-5cdd-b05f-b78de1958ace:id](../SOURCES.md#source-f7ac0dd241e485460d16) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_kirai. Isi yang ditinjau: 私は長い時間待つのが嫌いです。 |
| [kotobahub:lesson_content_blocks:181611dd-189f-5535-a7da-9d68ad57d85d:en](../SOURCES.md#source-5f315203479dda3df917) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_suki. Isi yang ditinjau: 私は写真を撮るのが好きです。 |
| [kotobahub:lesson_content_blocks:181611dd-189f-5535-a7da-9d68ad57d85d:id](../SOURCES.md#source-d449d375e2219cd390cb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_suki. Isi yang ditinjau: 私は写真を撮るのが好きです。 |
| [kotobahub:lesson_content_blocks:185d49d9-6dac-5c00-964a-720a79f94f5c:en](../SOURCES.md#source-bd6beda339595487e6ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_heta: Use a dictionary-form verb phrase followed by のが下手: 泳ぐのが下手です, “is poor at swimming.” 下手 evaluates skill and can sound blunt when applied directly to someone else. A person can like an activity and still be 下手 at it. |
| [kotobahub:lesson_content_blocks:185d49d9-6dac-5c00-964a-720a79f94f5c:id](../SOURCES.md#source-9a003bc4ee869b313c69) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_heta: Use a dictionary-form verb phrase followed by のが下手: 泳ぐのが下手です, “is poor at swimming.” 下手 evaluates skill and can sound blunt when applied directly to someone else. A person can like an activity and still be 下手 at it. |
| [kotobahub:lesson_content_blocks:3e702485-e899-511d-b3f1-a7146cc1f285:en](../SOURCES.md#source-79adfd6a4646957c3791) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_kirai: Use a dictionary-form verb phrase followed by のが嫌い: 走るのが嫌いです, “I dislike running.” 嫌い describes dislike, which can sound stronger than saying you do not particularly like something. It does not mean the person lacks the skill to do it. |
| [kotobahub:lesson_content_blocks:3e702485-e899-511d-b3f1-a7146cc1f285:id](../SOURCES.md#source-529c320c343f6e659c47) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_kirai: Use a dictionary-form verb phrase followed by のが嫌い: 走るのが嫌いです, “I dislike running.” 嫌い describes dislike, which can sound stronger than saying you do not particularly like something. It does not mean the person lacks the skill to do it. |
| [kotobahub:lesson_content_blocks:48c1e58c-3657-5cda-8c2d-877d93f22112:en](../SOURCES.md#source-4f2571481c6cfa1239c4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_jouzu: Use a dictionary-form verb phrase followed by のが上手: 絵を描くのが上手です, “is good at drawing pictures.” This describes skill, not enjoyment. 上手 is often used to praise another person; calling yourself 上手 can sound boastful in some situations. |
| [kotobahub:lesson_content_blocks:48c1e58c-3657-5cda-8c2d-877d93f22112:id](../SOURCES.md#source-2c08b5fe7cfbf7c3d2ab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_jouzu: Use a dictionary-form verb phrase followed by のが上手: 絵を描くのが上手です, “is good at drawing pictures.” This describes skill, not enjoyment. 上手 is often used to praise another person; calling yourself 上手 can sound boastful in some situations. |
| [kotobahub:lesson_content_blocks:48e93aa9-ad1f-5f72-b40d-3b1c4f6b0a25:en](../SOURCES.md#source-898e9363a24c6b86cee5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_suki: Put a dictionary-form verb phrase before のが好き: 本を読むのが好きです, “I like reading books.” の turns the activity into something you can describe; が marks it as the thing liked. Keep the verb in dictionary form before の; do not attach の to 読みます. |
| [kotobahub:lesson_content_blocks:48e93aa9-ad1f-5f72-b40d-3b1c4f6b0a25:id](../SOURCES.md#source-9f5b75c1563a00f4af09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_suki: Put a dictionary-form verb phrase before のが好き: 本を読むのが好きです, “I like reading books.” の turns the activity into something you can describe; が marks it as the thing liked. Keep the verb in dictionary form before の; do not attach の to 読みます. |
| [kotobahub:lesson_content_blocks:6379e0da-dfb7-5bb2-b878-2144c4fcc6e9:en](../SOURCES.md#source-6020dfbd516019bb85b4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_heta. Isi yang ditinjau: 私は泳ぐのが下手です。 |
| [kotobahub:lesson_content_blocks:6379e0da-dfb7-5bb2-b878-2144c4fcc6e9:id](../SOURCES.md#source-98ecc43abdc3446afd54) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_heta. Isi yang ditinjau: 私は泳ぐのが下手です。 |
| [kotobahub:lesson_content_blocks:c984bdf3-e396-5baf-8455-fa07c45791c8:en](../SOURCES.md#source-2d84e4026122991ea970) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_jouzu. Isi yang ditinjau: 姉は絵を描くのが上手です。 |
| [kotobahub:lesson_content_blocks:c984bdf3-e396-5baf-8455-fa07c45791c8:id](../SOURCES.md#source-e3871667506ccd7ff191) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_jouzu. Isi yang ditinjau: 姉は絵を描くのが上手です。 |
| [kotobahub:skills:092ab34d-bb4b-59f6-ac4d-ffa6b5c8caa6:en](../SOURCES.md#source-f29b3319c3bf1f535344) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Suki: Express liking an activity with a dictionary-form verb + のが好き.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:092ab34d-bb4b-59f6-ac4d-ffa6b5c8caa6:id](../SOURCES.md#source-6dcbe758ccf5ce37cac1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Suki: Express liking an activity with a dictionary-form verb + のが好き.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:20a469c6-6397-5f3b-976f-aa19f8cc8861:en](../SOURCES.md#source-ade9c3ce1496e44237e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Heta: Describe lack of skill with a dictionary-form verb + のが下手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:20a469c6-6397-5f3b-976f-aa19f8cc8861:id](../SOURCES.md#source-46e0e0429d70512d8088) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Heta: Describe lack of skill with a dictionary-form verb + のが下手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7039f10e-b08b-5fda-a1fd-5ba618d86942:en](../SOURCES.md#source-28fe542c19765d4aaff5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Jouzu: Describe skill at an activity with a dictionary-form verb + のが上手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7039f10e-b08b-5fda-a1fd-5ba618d86942:id](../SOURCES.md#source-3d9cc60dac5ca3c5794f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Jouzu: Describe skill at an activity with a dictionary-form verb + のが上手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ca42f202-1dc9-5a03-a185-c481b82eddbe:en](../SOURCES.md#source-5b24240789b923f9e944) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Kirai: Express disliking an activity with a dictionary-form verb + のが嫌い.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ca42f202-1dc9-5a03-a185-c481b82eddbe:id](../SOURCES.md#source-439e2d820c952c74dab8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Kirai: Express disliking an activity with a dictionary-form verb + のが嫌い.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_yori_no_hou_ga",
        "title": "Perbandingan dengan より dan のほうが",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_naka_de_ichiban",
        "title": "Paling di Dalam Kelompok",
        "lessonSlug": "likes-dislikes-skill-and-comparison",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_naka_de_ichiban"
    ],
    "masteredSkillCodes": [
      "n5_yori_no_hou_ga"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_naka_de_ichiban",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "likes-dislikes-skill-and-comparison",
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
    "requestId": "91000000-0000-4000-8000-000000000191"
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
    "Perbandingan dua rute mendukung yori/no hou ga; tidak membuktikan superlatif tiga rute. Prioritaskan weak ichiban.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "likes-dislikes-skill-and-comparison"
    ],
    "target_skill_codes": [
      "n5_naka_de_ichiban"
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

40 sumber dari 5 chunk eligible; 16 gain positif dan 24 gain 0. V1: 4 judgment; v2: 40. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:2212471d-46a5-5503-b3a1-ed50a6209c20:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_naka_de_ichiban: Aturan bentuk untuk n5_naka_de_ichiban: Use group + の中で + item + が + 一番 + adjective. 三人の中で姉が一番背が高いです means “Among the three people, my older sister is the tallest.” State the group so the comparison has a clear boundary. 一番 means the highest degree of the stated quality; 一番安い means “cheapest”, not “most expensive”.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 749af286175051c2f4072a620d777ed83f44dd0c0dddb5da0d8625f7cfe8a8c8. [Katalog sumber](../SOURCES.md#source-0f4113c517e53a5a9cd1).

```json
{
  "skillCode": "n5_naka_de_ichiban",
  "ALL": "<p>Use group + の中で + item + が + 一番 + adjective. 三人の中で姉が一番背が高いです means “Among the three people, my older sister is the tallest.” State the group so the comparison has a clear boundary. 一番 means the highest degree of the stated quality; 一番安い means “cheapest”, not “most expensive”.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2212471d-46a5-5503-b3a1-ed50a6209c20:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Gunakan kelompok + の中で + anggota + が + 一番 + kata sifat. 三人の中で姉が一番背が高いです berarti “Di antara tiga orang itu, kakak perempuan saya yang paling tinggi.” Sebutkan kelompoknya agar batas perbandingannya jelas. 一番 berarti tingkat tertinggi dari sifat yang disebutkan; 一番安い berarti “paling murah”, bukan “paling mahal”. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum d8933135dd995e280137d2b79d3c07d6d0cbf3b6cf022642ea48c7f1f0a65aa0. [Katalog sumber](../SOURCES.md#source-d409dbf862dbba9d363f).

```json
{
  "skillCode": "n5_naka_de_ichiban",
  "ALL": "<p>Gunakan kelompok + の中で + anggota + が + 一番 + kata sifat. 三人の中で姉が一番背が高いです berarti “Di antara tiga orang itu, kakak perempuan saya yang paling tinggi.” Sebutkan kelompoknya agar batas perbandingannya jelas. 一番 berarti tingkat tertinggi dari sifat yang disebutkan; 一番安い berarti “paling murah”, bukan “paling mahal”.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:53c7a426-1012-5619-8db7-807cfc09395c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_naka_de_ichiban: Contoh Jepang memperagakan n5_naka_de_ichiban, n5_i_adjective_predicate. Isi yang ditinjau: この三つの店の中で、あの店が一番安いです。

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 7ceab333bd62c41ed2031a51290aabcb438463d2ce1050f1c7d5cc79eea6c3fb. [Katalog sumber](../SOURCES.md#source-610d9ec74888c0344de4).

```json
{
  "japaneseSentence": "<p>この三つの店の中で、あの店が一番安いです。</p>",
  "translation": "<p>Among these three shops, that shop is the cheapest.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:53c7a426-1012-5619-8db7-807cfc09395c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_naka_de_ichiban: Contoh Jepang memperagakan n5_naka_de_ichiban, n5_i_adjective_predicate. Isi yang ditinjau: この三つの店の中で、あの店が一番安いです。

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum 773a47656accbe60910004bc95a4cb8591aed4c3a63b6b0b5c2d526561afa1cf. [Katalog sumber](../SOURCES.md#source-b6d1323c7a0f5b6ef5ea).

```json
{
  "japaneseSentence": "<p>この三つの店の中で、あの店が一番安いです。</p>",
  "translation": "<p>Di antara tiga toko ini, toko itu yang paling murah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5692d0f1-17a9-56f6-8f31-609d896604ef:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Aturan bentuk untuk n5_yori_no_hou_ga: AよりBのほうが followed by an adjective says that B has more of that quality than A. バスより電車のほうが速いです means “The train is faster than the bus.” You can also put B first: 電車のほうがバスより速いです. より marks the comparison standard; のほうが marks the side with more of the stated quality. 高い compares height or price in context, not general superiority.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 79bfc9b06a2e543662d0ff10d3996a7dd46cf3edf129dc4e0bd3e7aec02c8caa. [Katalog sumber](../SOURCES.md#source-82fffb8fc610c6915bfa).

```json
{
  "skillCode": "n5_yori_no_hou_ga",
  "ALL": "<p>AよりBのほうが followed by an adjective says that B has more of that quality than A. バスより電車のほうが速いです means “The train is faster than the bus.” You can also put B first: 電車のほうがバスより速いです. より marks the comparison standard; のほうが marks the side with more of the stated quality. 高い compares height or price in context, not general superiority.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5692d0f1-17a9-56f6-8f31-609d896604ef:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: AよりBのほうが diikuti kata sifat menyatakan bahwa B memiliki sifat tersebut pada tingkat lebih tinggi daripada A. バスより電車のほうが速いです berarti “Kereta lebih cepat daripada bus.” B juga bisa diletakkan lebih dahulu: 電車のほうがバスより速いです. より menandai patokan perbandingan; のほうが menandai pihak yang memiliki tingkat sifat lebih tinggi. 高い membandingkan tinggi atau harga sesuai konteks, bukan keunggulan secara umum. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum e2d1bfbedf147da21a9a745fd1c56a1f406d34f9271138bb990c52bb6130fa2b. [Katalog sumber](../SOURCES.md#source-e07df33b22d9d441420c).

```json
{
  "skillCode": "n5_yori_no_hou_ga",
  "ALL": "<p>AよりBのほうが diikuti kata sifat menyatakan bahwa B memiliki sifat tersebut pada tingkat lebih tinggi daripada A. バスより電車のほうが速いです berarti “Kereta lebih cepat daripada bus.” B juga bisa diletakkan lebih dahulu: 電車のほうがバスより速いです. より menandai patokan perbandingan; のほうが menandai pihak yang memiliki tingkat sifat lebih tinggi. 高い membandingkan tinggi atau harga sesuai konteks, bukan keunggulan secara umum.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:801984ba-f79b-5ece-88d8-78dbab7d6964:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga, n5_naka_de_ichiban: Separate preference, skill, and comparison. Uraian membahas n5_no_ga_suki, n5_no_ga_kirai, n5_no_ga_jouzu, n5_no_ga_heta, n5_yori_no_hou_ga, n5_naka_de_ichiban. Isi yang ditinjau: Enjoying an activity and being good at it are different. Use 好き or 嫌い for preference and 上手 or 下手 for skill. Compare two things with より and のほうが, or identify the highest degree within a stated group with の中で and 一番.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 6fe545ae21e81b36457e0e0b21fccac458a08a7265d0dcae98808037f065a69c. [Katalog sumber](../SOURCES.md#source-86100ba966f1182b1256).

```json
{
  "body": "<p>Enjoying an activity and being good at it are different. Use 好き or 嫌い for preference and 上手 or 下手 for skill. Compare two things with より and のほうが, or identify the highest degree within a stated group with の中で and 一番.</p>",
  "title": "Separate preference, skill, and comparison"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:801984ba-f79b-5ece-88d8-78dbab7d6964:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan perbandingan dua objek dari tingkat tertinggi dalam suatu kelompok. Teks Membedakan kesukaan, kemahiran, dan perbandingan: Menyukai kegiatan dan mahir melakukannya adalah dua hal berbeda. Gunakan 好き atau 嫌い untuk kesukaan dan 上手 atau 下手 untuk kemahiran. Bandingkan dua hal dengan より dan のほうが, atau tunjukkan tingkat tertinggi dalam kelompok yang disebutkan dengan の中で dan 一番. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum 18369b005fed4c23c1976b22e450fceb4589229b9cf1c69be3d642a9af07a6cd. [Katalog sumber](../SOURCES.md#source-d89f318a200632a2016f).

```json
{
  "body": "<p>Menyukai kegiatan dan mahir melakukannya adalah dua hal berbeda. Gunakan 好き atau 嫌い untuk kesukaan dan 上手 atau 下手 untuk kemahiran. Bandingkan dua hal dengan より dan のほうが, atau tunjukkan tingkat tertinggi dalam kelompok yang disebutkan dengan の中で dan 一番.</p>",
  "title": "Membedakan kesukaan, kemahiran, dan perbandingan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f0e0565f-a413-5164-9884-7d56638ff4c3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Keep the activity and the judgment separate. Uraian membahas n5_no_ga_suki, n5_no_ga_jouzu, n5_yori_no_hou_ga. Isi yang ditinjau: Choose the final adjective for the message: 歌うのが好き is liking singing; 歌うのが上手 is being good at singing. Changing that adjective changes the claim even when the activity stays the same. In 兄より姉のほうが歌うのが上手です, the siblings are compared specifically in singing skill.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 358e1adc9faae0e1af6d6be2b4532c11a06ac9d5327b543450f48bae38896746. [Katalog sumber](../SOURCES.md#source-957c996143f72c2f4d83).

```json
{
  "body": "<p>Choose the final adjective for the message: 歌うのが好き is liking singing; 歌うのが上手 is being good at singing. Changing that adjective changes the claim even when the activity stays the same. In 兄より姉のほうが歌うのが上手です, the siblings are compared specifically in singing skill.</p>",
  "title": "Keep the activity and the judgment separate"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f0e0565f-a413-5164-9884-7d56638ff4c3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Keep the activity and the judgment separate. Uraian membahas n5_no_ga_suki, n5_no_ga_jouzu, n5_yori_no_hou_ga. Isi yang ditinjau: Choose the final adjective for the message: 歌うのが好き is liking singing; 歌うのが上手 is being good at singing. Changing that adjective changes the claim even when the activity stays the same. In 兄より姉のほうが歌うのが上手です, the siblings are compared specifically in singing skill.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum b1e2a75a0a05f6eb6d43902e0a84f9268f6f61395dd5dde100b78889fc099f96. [Katalog sumber](../SOURCES.md#source-be4b0319f8e1c23537c9).

```json
{
  "body": "<p>Pilih kata sifat terakhir sesuai pesan: 歌うのが好き berarti suka menyanyi; 歌うのが上手 berarti mahir menyanyi. Mengganti kata sifat tersebut mengubah pernyataannya meskipun kegiatannya sama. Dalam 兄より姉のほうが歌うのが上手です, kakak laki-laki dan kakak perempuan dibandingkan khusus dalam kemahiran menyanyi.</p>",
  "title": "Membedakan kegiatan dari penilaiannya"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f4af581d-a8f3-5641-b19f-dfd48cabd766:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Contoh Jepang memperagakan n5_yori_no_hou_ga, n5_i_adjective_predicate. Isi yang ditinjau: このかばんよりあのかばんのほうが安いです。

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 2d23df6b90e0b9eb0d669fb94b6e53d1250b88b1a2b537cc5c1956f05463aaba. [Katalog sumber](../SOURCES.md#source-5589538c2998778dcc1c).

```json
{
  "japaneseSentence": "<p>このかばんよりあのかばんのほうが安いです。</p>",
  "translation": "<p>That bag is cheaper than this bag.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f4af581d-a8f3-5641-b19f-dfd48cabd766:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n5_yori_no_hou_ga: Contoh Jepang memperagakan n5_yori_no_hou_ga, n5_i_adjective_predicate. Isi yang ditinjau: このかばんよりあのかばんのほうが安いです。

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum fc90487c9b0d72056695ea314c859c4323760eb92e5b3caf96abbcc12f60da82. [Katalog sumber](../SOURCES.md#source-133f3479affbb3c344cc).

```json
{
  "japaneseSentence": "<p>このかばんよりあのかばんのほうが安いです。</p>",
  "translation": "<p>Tas itu lebih murah daripada tas ini.</p>"
}
```

##### Gain 1: kotobahub:skills:1c2a793d-a115-51c5-9efb-60b239a8dca4:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n5_yori_no_hou_ga menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Yori NO Hou GA: Compare two things using AよりBのほうが followed by a description of B.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 8c019fddf5b5a3ad553c11c4af6204a62d9a05de961c464291ec59774e21e8c1. [Katalog sumber](../SOURCES.md#source-2eb2d640144ac23ce6db).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yori NO Hou GA",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Yori NO Hou GA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Yori NO Hou GA",
    "description": "Practice the yori no hou ga pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Compare two things using AよりBのほうが followed by a description of B."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:1c2a793d-a115-51c5-9efb-60b239a8dca4:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum 6d1b09e3b4e97f3aaf1b1c13411d14a138523dea200ce8e088accb2ebe73bdc5. [Katalog sumber](../SOURCES.md#source-56adf68d324be28f680e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yori NO Hou GA",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Yori NO Hou GA"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Perbandingan dengan より dan のほうが",
    "description": "Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B.",
    "grammar": {
      "meaning": "Bandingkan dua hal dengan AよりBのほうが, diikuti deskripsi tentang B."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:58187ee3-c2b0-54e5-b658-19e5834ce96b:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n5_naka_de_ichiban: Definisi skill Naka DE Ichiban: Identify the most pronounced quality in a group with の中で and 一番.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson likes-dislikes-skill-and-comparison; checksum 8e6c6cc6fff9650795d095e5362926c54658408ca0e0667d15c86aeefd87e919. [Katalog sumber](../SOURCES.md#source-5eddde0cd757f35ebc98).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Naka DE Ichiban",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Naka DE Ichiban"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Naka DE Ichiban",
    "description": "Practice the naka de ichiban pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Identify the most pronounced quality in a group with の中で and 一番."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:58187ee3-c2b0-54e5-b658-19e5834ce96b:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson likes-dislikes-skill-and-comparison; checksum eb6d408abd2e695799185ce534343e7e156cc8b2cc230f66bbf05ba92ce2f7c7. [Katalog sumber](../SOURCES.md#source-58f14d52e19019b2c88e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Naka DE Ichiban",
      "register": "GENERAL",
      "bunproLevel": "N5",
      "structureLines": [
        "Naka DE Ichiban"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Paling di Dalam Kelompok",
    "description": "Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番.",
    "grammar": {
      "meaning": "Nyatakan sifat yang paling menonjol dalam suatu kelompok dengan の中で dan 一番."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:115f55b4-a268-5cdd-b05f-b78de1958ace:en](../SOURCES.md#source-62fd47ef2ce99087dd70) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_kirai. Isi yang ditinjau: 私は長い時間待つのが嫌いです。 |
| [kotobahub:lesson_content_blocks:115f55b4-a268-5cdd-b05f-b78de1958ace:id](../SOURCES.md#source-f7ac0dd241e485460d16) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_kirai. Isi yang ditinjau: 私は長い時間待つのが嫌いです。 |
| [kotobahub:lesson_content_blocks:181611dd-189f-5535-a7da-9d68ad57d85d:en](../SOURCES.md#source-5f315203479dda3df917) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_suki. Isi yang ditinjau: 私は写真を撮るのが好きです。 |
| [kotobahub:lesson_content_blocks:181611dd-189f-5535-a7da-9d68ad57d85d:id](../SOURCES.md#source-d449d375e2219cd390cb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_suki. Isi yang ditinjau: 私は写真を撮るのが好きです。 |
| [kotobahub:lesson_content_blocks:185d49d9-6dac-5c00-964a-720a79f94f5c:en](../SOURCES.md#source-bd6beda339595487e6ae) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_heta: Use a dictionary-form verb phrase followed by のが下手: 泳ぐのが下手です, “is poor at swimming.” 下手 evaluates skill and can sound blunt when applied directly to someone else. A person can like an activity and still be 下手 at it. |
| [kotobahub:lesson_content_blocks:185d49d9-6dac-5c00-964a-720a79f94f5c:id](../SOURCES.md#source-9a003bc4ee869b313c69) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_heta: Use a dictionary-form verb phrase followed by のが下手: 泳ぐのが下手です, “is poor at swimming.” 下手 evaluates skill and can sound blunt when applied directly to someone else. A person can like an activity and still be 下手 at it. |
| [kotobahub:lesson_content_blocks:3e702485-e899-511d-b3f1-a7146cc1f285:en](../SOURCES.md#source-79adfd6a4646957c3791) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_kirai: Use a dictionary-form verb phrase followed by のが嫌い: 走るのが嫌いです, “I dislike running.” 嫌い describes dislike, which can sound stronger than saying you do not particularly like something. It does not mean the person lacks the skill to do it. |
| [kotobahub:lesson_content_blocks:3e702485-e899-511d-b3f1-a7146cc1f285:id](../SOURCES.md#source-529c320c343f6e659c47) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_kirai: Use a dictionary-form verb phrase followed by のが嫌い: 走るのが嫌いです, “I dislike running.” 嫌い describes dislike, which can sound stronger than saying you do not particularly like something. It does not mean the person lacks the skill to do it. |
| [kotobahub:lesson_content_blocks:48c1e58c-3657-5cda-8c2d-877d93f22112:en](../SOURCES.md#source-4f2571481c6cfa1239c4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_jouzu: Use a dictionary-form verb phrase followed by のが上手: 絵を描くのが上手です, “is good at drawing pictures.” This describes skill, not enjoyment. 上手 is often used to praise another person; calling yourself 上手 can sound boastful in some situations. |
| [kotobahub:lesson_content_blocks:48c1e58c-3657-5cda-8c2d-877d93f22112:id](../SOURCES.md#source-2c08b5fe7cfbf7c3d2ab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_jouzu: Use a dictionary-form verb phrase followed by のが上手: 絵を描くのが上手です, “is good at drawing pictures.” This describes skill, not enjoyment. 上手 is often used to praise another person; calling yourself 上手 can sound boastful in some situations. |
| [kotobahub:lesson_content_blocks:48e93aa9-ad1f-5f72-b40d-3b1c4f6b0a25:en](../SOURCES.md#source-898e9363a24c6b86cee5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_suki: Put a dictionary-form verb phrase before のが好き: 本を読むのが好きです, “I like reading books.” の turns the activity into something you can describe; が marks it as the thing liked. Keep the verb in dictionary form before の; do not attach の to 読みます. |
| [kotobahub:lesson_content_blocks:48e93aa9-ad1f-5f72-b40d-3b1c4f6b0a25:id](../SOURCES.md#source-9f5b75c1563a00f4af09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n5_no_ga_suki: Put a dictionary-form verb phrase before のが好き: 本を読むのが好きです, “I like reading books.” の turns the activity into something you can describe; が marks it as the thing liked. Keep the verb in dictionary form before の; do not attach の to 読みます. |
| [kotobahub:lesson_content_blocks:6379e0da-dfb7-5bb2-b878-2144c4fcc6e9:en](../SOURCES.md#source-6020dfbd516019bb85b4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_heta. Isi yang ditinjau: 私は泳ぐのが下手です。 |
| [kotobahub:lesson_content_blocks:6379e0da-dfb7-5bb2-b878-2144c4fcc6e9:id](../SOURCES.md#source-98ecc43abdc3446afd54) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_heta. Isi yang ditinjau: 私は泳ぐのが下手です。 |
| [kotobahub:lesson_content_blocks:c984bdf3-e396-5baf-8455-fa07c45791c8:en](../SOURCES.md#source-2d84e4026122991ea970) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_jouzu. Isi yang ditinjau: 姉は絵を描くのが上手です。 |
| [kotobahub:lesson_content_blocks:c984bdf3-e396-5baf-8455-fa07c45791c8:id](../SOURCES.md#source-e3871667506ccd7ff191) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n5_no_ga_jouzu. Isi yang ditinjau: 姉は絵を描くのが上手です。 |
| [kotobahub:skills:092ab34d-bb4b-59f6-ac4d-ffa6b5c8caa6:en](../SOURCES.md#source-f29b3319c3bf1f535344) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Suki: Express liking an activity with a dictionary-form verb + のが好き.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:092ab34d-bb4b-59f6-ac4d-ffa6b5c8caa6:id](../SOURCES.md#source-6dcbe758ccf5ce37cac1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_suki, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Suki: Express liking an activity with a dictionary-form verb + のが好き.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:20a469c6-6397-5f3b-976f-aa19f8cc8861:en](../SOURCES.md#source-ade9c3ce1496e44237e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Heta: Describe lack of skill with a dictionary-form verb + のが下手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:20a469c6-6397-5f3b-976f-aa19f8cc8861:id](../SOURCES.md#source-46e0e0429d70512d8088) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_heta, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Heta: Describe lack of skill with a dictionary-form verb + のが下手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7039f10e-b08b-5fda-a1fd-5ba618d86942:en](../SOURCES.md#source-28fe542c19765d4aaff5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Jouzu: Describe skill at an activity with a dictionary-form verb + のが上手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7039f10e-b08b-5fda-a1fd-5ba618d86942:id](../SOURCES.md#source-3d9cc60dac5ca3c5794f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_jouzu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Jouzu: Describe skill at an activity with a dictionary-form verb + のが上手.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ca42f202-1dc9-5a03-a185-c481b82eddbe:en](../SOURCES.md#source-5b24240789b923f9e944) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Kirai: Express disliking an activity with a dictionary-form verb + のが嫌い.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ca42f202-1dc9-5a03-a185-c481b82eddbe:id](../SOURCES.md#source-439e2d820c952c74dab8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n5_no_ga_kirai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO GA Kirai: Express disliking an activity with a dictionary-form verb + のが嫌い.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:likes-dislikes-skill-and-comparison tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-095 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
