# main-027 (DS-02 v2)

Status: PENDING review peneliti. Use case: PRACTICE_GENERATION; complexity: AMBIGUOUS; level/locale: JLPT_N4/en.

Family: lesson-family:despite-limits-and-extremes+only-except-and-not-much. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pelajar menafsirkan jumlah tersisa yang sedikit sebagai pernyataan berlimpah yang positif.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

しか + negatif berarti hanya jumlah yang disebut; n4_shika_nai dan number_shika_nai bertumpang tindih, sehingga jangan memaksakan dua makna yang saling terpisah.

## Revisi qrels setelah review ADR v2

Status: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.

- generate: [kotobahub:lesson_content_blocks:440ba461-fdec-573b-be31-e28558f73467:en](../SOURCES.md#source-b10c833cea043712b5fd), gain 0 -> 1. Teks membedakan jumlah afirmatif 十冊も (sampai sebanyak sepuluh) dari 一人もいない (bahkan satu pun tidak ada), serta meminta pembaca memeriksa predikat. Pembanding ini membantu menangani profil yang menafsirkan jumlah terbatas sebagai kelimpahan positif; tidak menjadikan も target soal baru. Asal: ADR_V2_REVIEW.

- generate: [kotobahub:lesson_content_blocks:440ba461-fdec-573b-be31-e28558f73467:id](../SOURCES.md#source-bc8a19497a6aed5886c2), gain 0 -> 1. Teks membedakan jumlah afirmatif 十冊も (sampai sebanyak sepuluh) dari 一人もいない (bahkan satu pun tidak ada), serta meminta pembaca memeriksa predikat. Pembanding ini membantu menangani profil yang menafsirkan jumlah terbatas sebagai kelimpahan positif; tidak menjadikan も target soal baru. Asal: ADR_V2_REVIEW.

- generate: [kotobahub:lesson_content_blocks:3f810149-00a6-56f2-99bb-39634268dda6:en](../SOURCES.md#source-f73052bcc812ad838b1a), gain 0 -> 1. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

- generate: [kotobahub:lesson_content_blocks:3f810149-00a6-56f2-99bb-39634268dda6:id](../SOURCES.md#source-a9bc42eaec13d7367c18), gain 0 -> 1. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

- generate: [kotobahub:skills:2aba501e-12ce-5a0c-a47c-ae12607276d6:en](../SOURCES.md#source-f08a4a2ffb50b6b0f01b), gain 0 -> 1. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

- generate: [kotobahub:skills:2aba501e-12ce-5a0c-a47c-ae12607276d6:id](../SOURCES.md#source-99506ad224f90a4e7703), gain 0 -> 1. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

- generate: [kotobahub:lesson_content_blocks:d58b943a-6518-5305-aa98-3ba5963f920e:en](../SOURCES.md#source-ebb89373e7a59ca32676), gain 0 -> 1. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

- generate: [kotobahub:lesson_content_blocks:d58b943a-6518-5305-aa98-3ba5963f920e:id](../SOURCES.md#source-a568a19b2d3c7bccab53), gain 0 -> 1. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung. Asal: AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT.

## generate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-comparison-quantity-and-limits",
    "catalog": [
      {
        "skillCode": "n4_shika_nai",
        "title": "Shika Nai",
        "lessonSlug": "only-except-and-not-much",
        "unitSlug": "n4-comparison-quantity-and-limits",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_number_shika_nai",
        "title": "Number Shika Nai",
        "lessonSlug": "despite-limits-and-extremes",
        "unitSlug": "n4-multi-clause-reading-and-expression",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_shika_nai"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_shika_nai",
        "summary": "The learner interprets a small remaining quantity as a positive abundance statement."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "only-except-and-not-much",
        "level": 1
      },
      {
        "lessonSlug": "despite-limits-and-extremes",
        "level": 3
      }
    ],
    "allowedQuestionTypes": [
      "SLOT_FILL",
      "ARRANGE_TOKEN"
    ]
  },
  "language": {
    "instructionLocale": "en",
    "feedbackLocale": "en",
    "translationLocale": "en"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000054"
  },
  "questionCount": 3,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Kebutuhan latihan: Pelajar menafsirkan jumlah tersisa yang sedikit sebagai pernyataan berlimpah yang positif. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "generate",
  "requirements": [
    "しか + negatif berarti hanya jumlah yang disebut; n4_shika_nai dan number_shika_nai bertumpang tindih, sehingga jangan memaksakan dua makna yang saling terpisah.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 3,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n4_shika_nai",
      "n4_number_shika_nai"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

### Qrels

88 sumber dari 12 chunk eligible; 32 gain positif dan 56 gain 0. V1: 4 judgment; v2: 88. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0ad08712-e29b-524a-923a-20a2491eea25:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: 三時間しか寝なかった。 ／ 三枚しかありません。 Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson despite-limits-and-extremes; checksum cee4b0c76fe8bcca69e4d78dbe3db35abff271706b307e6b014aee965d4e88ed. [Katalog sumber](../SOURCES.md#source-60768f801a3fcd89769e).

```json
{
  "skillCode": "n4_number_shika_nai",
  "ALL": "<p>三時間しか寝なかった。 ／ 三枚しかありません。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0ad08712-e29b-524a-923a-20a2491eea25:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_number_shika_nai: Aturan bentuk untuk n4_number_shika_nai: 三時間しか寝なかった。 ／ 三枚しかありません。

Sumber ID, lesson despite-limits-and-extremes; checksum cee4b0c76fe8bcca69e4d78dbe3db35abff271706b307e6b014aee965d4e88ed. [Katalog sumber](../SOURCES.md#source-bd816d538bb0c9aaf7b1).

```json
{
  "skillCode": "n4_number_shika_nai",
  "ALL": "<p>三時間しか寝なかった。 ／ 三枚しかありません。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber EN, lesson only-except-and-not-much; checksum 0bf3bf4c7760361515ae5371337e78232b0f57057119c9b9c8299d6524717b47. [Katalog sumber](../SOURCES.md#source-f90dd9694a7aad41972b).

```json
{
  "body": "<p>When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.</p>",
  "title": "Check the particle and the ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0f5f438e-6530-5383-8aa8-c7a08c35e4e2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Check the particle and the ending. Uraian membahas n4_shika_nai, n4_hotondo. Isi yang ditinjau: When the limit includes a direction or starting point, keep its particle before しか: 内側からしか means only from the inside. Then check the negative ending. For ほとんど, the ending also changes whether you mean almost all or hardly any.

Sumber ID, lesson only-except-and-not-much; checksum 2c223344effa93add8c98700a64ba3386534290aa74f07b01c989c682e204887. [Katalog sumber](../SOURCES.md#source-2614dd8ac639d8172902).

```json
{
  "body": "<p>Jika batasnya mencakup arah atau titik asal, pertahankan partikelnya sebelum しか: 内側からしか berarti hanya dari dalam. Setelah itu, periksa akhiran negatifnya. Pada ほとんど, akhiran juga mengubah apakah maknanya hampir semua atau hampir tidak ada.</p>",
  "title": "Periksa partikel dan akhiran"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:32a5702c-143f-5c70-b96c-ee325cf074c8:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_number_shika_nai: Contoh Jepang memperagakan n4_number_shika_nai. Isi yang ditinjau: 昨日は三時間しか寝なかった。

Sumber EN, lesson despite-limits-and-extremes; checksum 41e6e850c7dc80574906e1f1b79515c278ae2deb92ccfa1f4cf5d06d0570f8c0. [Katalog sumber](../SOURCES.md#source-24ef77f4a91ec480f501).

```json
{
  "japaneseSentence": "<p>昨日は三時間しか寝なかった。</p>",
  "translation": "<p>I slept for only three hours yesterday.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:32a5702c-143f-5c70-b96c-ee325cf074c8:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_number_shika_nai: Contoh Jepang memperagakan n4_number_shika_nai. Isi yang ditinjau: 昨日は三時間しか寝なかった。

Sumber ID, lesson despite-limits-and-extremes; checksum 4fd5fb0d0355b8e695809b8ed75538fa300d9cdf698280bd4ee24089c7832919. [Katalog sumber](../SOURCES.md#source-740a17377e1b798a3682).

```json
{
  "japaneseSentence": "<p>昨日は三時間しか寝なかった。</p>",
  "translation": "<p>Kemarin saya hanya tidur selama tiga jam.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b4881ca-674f-52fd-9f18-a167a0e2472b:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan cakupan pembatasan しか, ketergantungan pada konteks, dan perbedaan syarat negatif dengan だけ. Teks What falls inside the limit?: しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson only-except-and-not-much; checksum 90140633f5f60c86adb7f91d8095e1522c5bf19bef3d92ddc3f2ca14bb0b08cc. [Katalog sumber](../SOURCES.md#source-0ab501b7a0c2246a002d).

```json
{
  "body": "<p>しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged.</p>",
  "title": "What falls inside the limit?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3b4881ca-674f-52fd-9f18-a167a0e2472b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: What falls inside the limit?. Uraian membahas n4_shika_nai. Isi yang ditinjau: しか excludes alternatives outside the item it follows. It often presents that limited amount or choice as restrictive, but the context determines whether it is a problem. だけ can also express only, but it does not require a negative ending; do not swap the two while leaving the rest of the sentence unchanged.

Sumber ID, lesson only-except-and-not-much; checksum 7871d192525841c597cc49c2cb638742b599a0311364b7575ea0490120e9f78b. [Katalog sumber](../SOURCES.md#source-8cd3bc3264dd496655e9).

```json
{
  "body": "<p>しか mengecualikan pilihan di luar unsur yang diikutinya. Bentuk ini sering menampilkan jumlah atau pilihan tersebut sebagai terbatas, tetapi kontekslah yang menentukan apakah keterbatasan itu menjadi masalah. だけ juga dapat berarti hanya, tetapi tidak mewajibkan akhiran negatif; jangan menukar keduanya tanpa menyesuaikan bagian kalimat yang lain.</p>",
  "title": "Apa yang termasuk dalam batasnya?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3f810149-00a6-56f2-99bb-39634268dda6:en

Revisi qrels v2, menunggu review ulang peneliti. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung.

Sumber EN, lesson despite-limits-and-extremes; checksum fe718a3528f09e96a4d221faeafd3a3a7ad21b89ccb0a628b579d48bd280a49d. [Katalog sumber](../SOURCES.md#source-f73052bcc812ad838b1a).

```json
{
  "skillCode": "n4_number_mo",
  "ALL": "<p>十冊も借りました。 ／ 一人もいません。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3f810149-00a6-56f2-99bb-39634268dda6:id

Revisi qrels v2, menunggu review ulang peneliti. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung.

Sumber ID, lesson despite-limits-and-extremes; checksum fe718a3528f09e96a4d221faeafd3a3a7ad21b89ccb0a628b579d48bd280a49d. [Katalog sumber](../SOURCES.md#source-a9bc42eaec13d7367c18).

```json
{
  "skillCode": "n4_number_mo",
  "ALL": "<p>十冊も借りました。 ／ 一人もいません。</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:440ba461-fdec-573b-be31-e28558f73467:en

Revisi qrels v2, menunggu review ulang peneliti. Teks membedakan jumlah afirmatif 十冊も (sampai sebanyak sepuluh) dari 一人もいない (bahkan satu pun tidak ada), serta meminta pembaca memeriksa predikat. Pembanding ini membantu menangani profil yang menafsirkan jumlah terbatas sebagai kelimpahan positif; tidak menjadikan も target soal baru.

Sumber EN, lesson despite-limits-and-extremes; checksum 42809a02f8542653051ec92bc03fc1ec68ec79d3de4560d52852026258a2ee8f. [Katalog sumber](../SOURCES.md#source-b10c833cea043712b5fd).

```json
{
  "body": "<p>After a number and counter, も can show that the amount is surprisingly large: 十冊も means 'as many as ten books.' The surprise can be pleased, worried, or neutral. With a negative predicate, the meaning changes: 一人もいない means 'not even one person is there.' Check the predicate before interpreting the quantity.</p>",
  "title": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:440ba461-fdec-573b-be31-e28558f73467:id

Revisi qrels v2, menunggu review ulang peneliti. Teks membedakan jumlah afirmatif 十冊も (sampai sebanyak sepuluh) dari 一人もいない (bahkan satu pun tidak ada), serta meminta pembaca memeriksa predikat. Pembanding ini membantu menangani profil yang menafsirkan jumlah terbatas sebagai kelimpahan positif; tidak menjadikan も target soal baru.

Sumber ID, lesson despite-limits-and-extremes; checksum b9d5fe2b6812179f3ec24b1206ff939dfddf2387e0e7747aadd8692c6928d7bf. [Katalog sumber](../SOURCES.md#source-bc8a19497a6aed5886c2).

```json
{
  "body": "<p>Setelah bilangan dan kata bantu bilangan, も dapat menunjukkan bahwa jumlahnya ternyata banyak: 十冊も berarti 'sampai sepuluh buku'. Rasa heran ini bisa disertai kegembiraan, kekhawatiran, atau sikap netral. Jika predikatnya negatif, maknanya berubah: 一人もいない berarti 'bahkan satu orang pun tidak ada'. Periksa predikatnya sebelum menafsirkan jumlah.</p>",
  "title": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4943699a-6145-5f35-99a0-d14c7d253f3b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_number_shika_nai: Read the connections. Uraian membahas n4_no_ni_despite, n4_number_shika_nai, n4_number_mo, n4_sukunaku_nai. Isi yang ditinjau: A sentence can describe a result that goes against expectations, an amount that feels small, or an amount that feels surprisingly large. Learn to tell these viewpoints apart, including the difference between 'only a few' and 'quite a few.'

Sumber EN, lesson despite-limits-and-extremes; checksum 0d130ff4a280eda23032ef9f7a34498f774a83e165e6a0222572d8d1d6bec44a. [Katalog sumber](../SOURCES.md#source-3279dc3675bb29ed1606).

```json
{
  "body": "<p>A sentence can describe a result that goes against expectations, an amount that feels small, or an amount that feels surprisingly large. Learn to tell these viewpoints apart, including the difference between 'only a few' and 'quite a few.'</p>",
  "title": "Read the connections"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4943699a-6145-5f35-99a0-d14c7d253f3b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_number_shika_nai: Read the connections. Uraian membahas n4_no_ni_despite, n4_number_shika_nai, n4_number_mo, n4_sukunaku_nai. Isi yang ditinjau: A sentence can describe a result that goes against expectations, an amount that feels small, or an amount that feels surprisingly large. Learn to tell these viewpoints apart, including the difference between 'only a few' and 'quite a few.'

Sumber ID, lesson despite-limits-and-extremes; checksum 82dcac14f50d0d0bfe1fc5abd85b41f30c8d350562a31ec37f87c5df775fda8b. [Katalog sumber](../SOURCES.md#source-be9faea0f7562263dc4c).

```json
{
  "body": "<p>Kalimat dapat menyatakan hasil yang tidak sesuai dugaan, jumlah yang terasa sedikit, atau jumlah yang ternyata banyak. Pelajari perbedaan sudut pandang ini, termasuk perbedaan antara 'hanya sedikit' dan 'cukup banyak'.</p>",
  "title": "Baca hubungan antarklausa"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:598af600-0fc1-5df7-8f43-68260f42c07a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai, n4_number_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_number_shika_nai, n5_existence_aru. Isi yang ditinjau: 財布に百円しかありません。

Sumber EN, lesson only-except-and-not-much; checksum 547a74b54d7d728f421bbd84e11a01472ca7c846c56776af23160e03689376cb. [Katalog sumber](../SOURCES.md#source-0e793fbfeed77aa9cf09).

```json
{
  "japaneseSentence": "<p>財布に百円しかありません。</p>",
  "translation": "<p>I have only one hundred yen in my wallet.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:598af600-0fc1-5df7-8f43-68260f42c07a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai, n4_number_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_number_shika_nai, n5_existence_aru. Isi yang ditinjau: 財布に百円しかありません。

Sumber ID, lesson only-except-and-not-much; checksum 54f411c5bcff615c091a1b1ac06d96cd129f36e9560aeb9613d295c7a8aa1e95. [Katalog sumber](../SOURCES.md#source-48287f474f8b72986149).

```json
{
  "japaneseSentence": "<p>財布に百円しかありません。</p>",
  "translation": "<p>Di dompet saya hanya ada seratus yen.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8cd6e0ca-12cd-5d8d-acb8-5b59cf34b6cd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_potential_form. Isi yang ditinjau: このドアは内側からしか開けられません。

Sumber EN, lesson only-except-and-not-much; checksum 1a9a5c37784e7c53768733eeef924b966d5b2a44947ffba6b145fdd405de6457. [Katalog sumber](../SOURCES.md#source-29b1f3cd1ecbbab4160d).

```json
{
  "japaneseSentence": "<p>このドアは内側からしか開けられません。</p>",
  "translation": "<p>This door can only be opened from the inside.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8cd6e0ca-12cd-5d8d-acb8-5b59cf34b6cd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Contoh Jepang memperagakan n4_shika_nai, n4_potential_form. Isi yang ditinjau: このドアは内側からしか開けられません。

Sumber ID, lesson only-except-and-not-much; checksum f26d2fd10ef64a7a4a6ac93944b5f695461cac03be65316c133580ef65ef497b. [Katalog sumber](../SOURCES.md#source-d9a3babef7af4744f914).

```json
{
  "japaneseSentence": "<p>このドアは内側からしか開けられません。</p>",
  "translation": "<p>Pintu ini hanya dapat dibuka dari dalam.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9a0df37d-8b27-5e59-b7f4-b9134846cb06:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Describe limits and small amounts. Uraian membahas n4_shika_nai, n4_amari_nai, n4_sukoshi_mo_nai, n4_zenzen, n4_hotondo. Isi yang ditinjau: Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.

Sumber EN, lesson only-except-and-not-much; checksum e26aaba4be1345b073a05d5d83e21c62d692141511a21ea3c0dbb32ba6facb5c. [Katalog sumber](../SOURCES.md#source-10afc15756a45fb0d5f1).

```json
{
  "body": "<p>Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.</p>",
  "title": "Describe limits and small amounts"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9a0df37d-8b27-5e59-b7f4-b9134846cb06:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Describe limits and small amounts. Uraian membahas n4_shika_nai, n4_amari_nai, n4_sukoshi_mo_nai, n4_zenzen, n4_hotondo. Isi yang ditinjau: Use しか with a negative ending to limit what is available or possible. あまり with a negative describes a low amount, degree, or frequency. 少しも and 全然 with negatives express a complete absence, while ほとんど changes its meaning depending on whether the sentence is positive or negative.

Sumber ID, lesson only-except-and-not-much; checksum 0b8886d1c4897dff547f96a92b934a033f81a050e5478fffe453b1eead2ff111. [Katalog sumber](../SOURCES.md#source-4485d035d7147e7e80c6).

```json
{
  "body": "<p>Gunakan しか dengan akhiran negatif untuk membatasi hal yang tersedia atau mungkin dilakukan. あまり dengan bentuk negatif menyatakan jumlah, tingkat, atau frekuensi yang rendah. 少しも dan 全然 dengan bentuk negatif menyatakan ketiadaan sepenuhnya, sedangkan makna ほとんど bergantung pada bentuk positif atau negatif kalimatnya.</p>",
  "title": "Menyatakan batas dan jumlah yang sedikit"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c554bcb7-5993-555e-afa8-99a6ecdc15be:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan bilangan + しか + negatif sebagai jumlah terbatas yang benar-benar ada/terjadi, bukan ketiadaan. Teks paragraf: A number followed by しか and a negative predicate means 'only that amount.' The speaker presents the amount as limited, often less than needed or expected. Although the predicate is negative, the stated amount is present or did happen: 三時間しか寝なかった means that the person slept for three hours. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson despite-limits-and-extremes; checksum cacb49e324cb8b720e3831b6c08f3f0ab89ae791fe53a9bb5369507c68b1c562. [Katalog sumber](../SOURCES.md#source-fda50cbbe520bb078b7b).

```json
{
  "body": "<p>A number followed by しか and a negative predicate means 'only that amount.' The speaker presents the amount as limited, often less than needed or expected. Although the predicate is negative, the stated amount is present or did happen: 三時間しか寝なかった means that the person slept for three hours.</p>",
  "title": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c554bcb7-5993-555e-afa8-99a6ecdc15be:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_number_shika_nai: . Uraian membahas n4_number_shika_nai. Isi yang ditinjau: A number followed by しか and a negative predicate means 'only that amount.' The speaker presents the amount as limited, often less than needed or expected. Although the predicate is negative, the stated amount is present or did happen: 三時間しか寝なかった means that the person slept for three hours.

Sumber ID, lesson despite-limits-and-extremes; checksum 8b22935dc977c68971ade26e580bfcebaa0efd3807284469b7e51481eeb1ae22. [Katalog sumber](../SOURCES.md#source-8b2b57e49eabbea68e9f).

```json
{
  "body": "<p>Bilangan yang diikuti しか dan predikat negatif berarti 'hanya sebanyak itu'. Penutur menyajikan jumlah tersebut sebagai jumlah yang terbatas, sering kali kurang dari kebutuhan atau dugaan. Meskipun predikatnya negatif, jumlah yang disebutkan tetap ada atau benar-benar terjadi: 三時間しか寝なかった berarti orang tersebut tidur selama tiga jam.</p>",
  "title": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d58b943a-6518-5305-aa98-3ba5963f920e:en

Revisi qrels v2, menunggu review ulang peneliti. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung.

Sumber EN, lesson despite-limits-and-extremes; checksum 9fc110ecf2d49f5421512c1a7310b5b0bf7eedacc8cf163e46d37aaa17f8f251. [Katalog sumber](../SOURCES.md#source-ebb89373e7a59ca32676).

```json
{
  "japaneseSentence": "<p>妹は図書館で本を十冊も借りた。</p>",
  "translation": "<p>My younger sister borrowed as many as ten books from the library.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:d58b943a-6518-5305-aa98-3ba5963f920e:id

Revisi qrels v2, menunggu review ulang peneliti. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung.

Sumber ID, lesson despite-limits-and-extremes; checksum d896daba415b1fd3095e122d462769f8aa5968940271448b803b5e143e45e4ed. [Katalog sumber](../SOURCES.md#source-a568a19b2d3c7bccab53).

```json
{
  "japaneseSentence": "<p>妹は図書館で本を十冊も借りた。</p>",
  "translation": "<p>Adik perempuan saya meminjam sampai sepuluh buku dari perpustakaan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson only-except-and-not-much; checksum c2d3fb52220f1f3adb54bb90be4fab4efbb9a53c17bea7d797e1c26ee09edf3c. [Katalog sumber](../SOURCES.md#source-11a1db8d5853747a5c9f).

```json
{
  "skillCode": "n4_shika_nai",
  "ALL": "<p>Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f3450116-d888-58d2-8907-764a0b8b0d6d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_shika_nai: Aturan bentuk untuk n4_shika_nai: Put しか after the item or amount you are limiting, then use a negative predicate: 百円しかありません means there is only one hundred yen. The negative ending is required, even though the English meaning uses only. Both plain negative forms and polite negative forms such as ません are possible.

Sumber ID, lesson only-except-and-not-much; checksum 109f2fcb248c150224877610fbac01512666ed1eddd0c5158c24d818924fe49f. [Katalog sumber](../SOURCES.md#source-516e776d03495220b660).

```json
{
  "skillCode": "n4_shika_nai",
  "ALL": "<p>Letakkan しか setelah benda atau jumlah yang dibatasi, lalu gunakan predikat negatif: 百円しかありません berarti hanya ada seratus yen. Akhiran negatif wajib digunakan, walaupun maknanya diterjemahkan dengan hanya. Bentuk negatif biasa maupun bentuk negatif sopan seperti ません dapat digunakan.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:skills:2aba501e-12ce-5a0c-a47c-ae12607276d6:en

Revisi qrels v2, menunggu review ulang peneliti. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung.

Sumber EN, lesson despite-limits-and-extremes; checksum 45a6c03f161d994b8ced5fb9349eb3d68f18c75820649a1bd4e4f2db74d149a2. [Katalog sumber](../SOURCES.md#source-f08a4a2ffb50b6b0f01b).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Number MO",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Number MO"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Number MO",
    "description": "Practice the number mo pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Emphasize a surprising quantity with number + counter + も; the predicate and context determine whether the quantity is large or below expectation."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:2aba501e-12ce-5a0c-a47c-ae12607276d6:id

Revisi qrels v2, menunggu review ulang peneliti. Definisi atau contoh jumlah + も memperlihatkan kelimpahan atau perubahan makna menurut predikat, setara dengan pembanding pada paragraf koreksi ADR. Membantu menangani tafsir kelimpahan yang keliru diterapkan pada しか〜ない; tetap evidence pendukung.

Sumber ID, lesson despite-limits-and-extremes; checksum 8c7b3c2aaafb6c169cd6dc6b9c32a653f82f28744821e7df9b5f3877dffaaeab. [Katalog sumber](../SOURCES.md#source-99506ad224f90a4e7703).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Number MO",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Number MO"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Jumlah yang Mengejutkan dengan も",
    "description": "Tekankan jumlah yang mengejutkan dengan angka + kata bantu bilangan + も; predikat dan konteks menentukan apakah jumlahnya besar atau di bawah harapan.",
    "grammar": {
      "meaning": "Tekankan jumlah yang mengejutkan dengan angka + kata bantu bilangan + も; predikat dan konteks menentukan apakah jumlahnya besar atau di bawah harapan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Only or nothing but the stated item or amount, with a negative predicate. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson only-except-and-not-much; checksum 65b7e37a42cc0f12e09366e51e825b6398fc270a31b72af107a0ef566193316c. [Katalog sumber](../SOURCES.md#source-6cebdb5a48803dd7e0ee).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Shika Nai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Shika Nai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Shika Nai",
    "description": "Practice the shika nai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Only or nothing but the stated item or amount, with a negative predicate."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:3600118d-6a47-5f59-b1f1-3338336abae1:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_shika_nai: Definisi skill Shika Nai: Only or nothing but the stated item or amount, with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson only-except-and-not-much; checksum b8ffd6129fbc832777c2b6aa2b0fa13dab1e0e19e8e817d739472258c090eda9. [Katalog sumber](../SOURCES.md#source-7ff593b17399a232feef).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Shika Nai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Shika Nai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Hanya dengan しか dan Bentuk Negatif",
    "description": "Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif.",
    "grammar": {
      "meaning": "Hanya benda atau jumlah yang disebutkan, dengan predikat berbentuk negatif."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:4aef0465-b564-5384-921d-ca3dbbb921ef:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Emphasize a limited quantity with number + counter + しか and a negative predicate. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson despite-limits-and-extremes; checksum 7b3f2065a38c540b0e0252ab913588faececad8da4766425d2a6d5574d4b31a1. [Katalog sumber](../SOURCES.md#source-e3bf1aecd8c83ee85b6f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Number Shika Nai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Number Shika Nai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Number Shika Nai",
    "description": "Practice the number shika nai pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Emphasize a limited quantity with number + counter + しか and a negative predicate."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:4aef0465-b564-5384-921d-ca3dbbb921ef:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_number_shika_nai: Definisi skill Number Shika Nai: Emphasize a limited quantity with number + counter + しか and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson despite-limits-and-extremes; checksum dd61e8c998733ab41d10121852b392fabccb6064144825eb63737f65056d3cc1. [Katalog sumber](../SOURCES.md#source-a8b88b51c8335c99ed55).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Number Shika Nai",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Number Shika Nai"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Jumlah Terbatas dengan しか dan Bentuk Negatif",
    "description": "Tekankan jumlah yang terbatas dengan angka + kata bantu bilangan + しか dan predikat negatif.",
    "grammar": {
      "meaning": "Tekankan jumlah yang terbatas dengan angka + kata bantu bilangan + しか dan predikat negatif."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:10f0f88b-e81b-548e-93dc-1fbbc04660dc:en](../SOURCES.md#source-7d5baa308320913f2eb2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukunaku_nai: 少ない → 少なくない ／ 少なくありません |
| [kotobahub:lesson_content_blocks:10f0f88b-e81b-548e-93dc-1fbbc04660dc:id](../SOURCES.md#source-23b18eb3281fd226234a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukunaku_nai: 少ない → 少なくない ／ 少なくありません |
| [kotobahub:lesson_content_blocks:1cb923eb-9aa7-5c41-809d-ba40bf5d249d:en](../SOURCES.md#source-0db361c23b0f4df5434c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_amari_nai, n5_i_adjective_negative. Isi yang ditinjau: この映画はあまりおもしろくありません。 |
| [kotobahub:lesson_content_blocks:1cb923eb-9aa7-5c41-809d-ba40bf5d249d:id](../SOURCES.md#source-dbf7a5af9911fe0876a1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_amari_nai, n5_i_adjective_negative. Isi yang ditinjau: この映画はあまりおもしろくありません。 |
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:en](../SOURCES.md#source-05d03299546fa28bd3da) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2619585c-1234-5887-8496-d4ca96404c7a:id](../SOURCES.md#source-fb84a0f2b174c6315cb2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_sukoshi_mo_nai: 少しも with a negative means not even a little or not at all. も makes the smallest amount relevant, and the negative denies even that amount. Keep the negative predicate: 少しも辛くない means not even a little spicy. |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:en](../SOURCES.md#source-63d42ba0110ed75869c5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:2e533f1f-dc66-5eb9-b846-c2ae91f691ab:id](../SOURCES.md#source-a7c77d63190fcaeb0a18) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, n5_existence_iru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo, n5_existence_iru. Isi yang ditinjau: 今日はほとんど人がいません。 |
| [kotobahub:lesson_content_blocks:331df9ea-e383-54cb-8dd6-239c56f261e6:en](../SOURCES.md#source-d9d540ed6b8c40477507) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, bukan fungsi skill yang diperlukan pada operasi ini: . Uraian membahas n4_no_ni_despite. Isi yang ditinjau: Use のに when the result goes against what you would normally expect from the first clause. Here, rain would normally make staying home more likely, but the friend goes out. Attach のに to a plain verb or an い-adjective. After a noun or a な-adjective in the plain non-past affirmative, use なのに. The speaker may sound surprised or disappointed, depending on the situation. |
| [kotobahub:lesson_content_blocks:331df9ea-e383-54cb-8dd6-239c56f261e6:id](../SOURCES.md#source-41b0218f5b7c738cc162) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, bukan fungsi skill yang diperlukan pada operasi ini: . Uraian membahas n4_no_ni_despite. Isi yang ditinjau: Use のに when the result goes against what you would normally expect from the first clause. Here, rain would normally make staying home more likely, but the friend goes out. Attach のに to a plain verb or an い-adjective. After a noun or a な-adjective in the plain non-past affirmative, use なのに. The speaker may sound surprised or disappointed, depending on the situation. |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:en](../SOURCES.md#source-8468b27143cde5fffa09) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:4d1d2925-a082-5100-a602-5b545dec9210:id](../SOURCES.md#source-9ffefb40fbf381dbcd6c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zenzen. Isi yang ditinjau: この問題は全然わかりません。 |
| [kotobahub:lesson_content_blocks:629b2370-3f35-5a96-8d5c-254a442a194d:en](../SOURCES.md#source-70fed5a3c0a2fc92b232) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukunaku_nai. Isi yang ditinjau: この町で日本語を勉強している人は少なくない。 |
| [kotobahub:lesson_content_blocks:629b2370-3f35-5a96-8d5c-254a442a194d:id](../SOURCES.md#source-a8a08099d2921b6b88ac) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukunaku_nai. Isi yang ditinjau: この町で日本語を勉強している人は少なくない。 |
| [kotobahub:lesson_content_blocks:72915798-bf2a-58ca-8870-754303f1d676:en](../SOURCES.md#source-fbb59e69ed366ed84338) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_amari_nai. Isi yang ditinjau: コーヒーはあまり飲みません。 |
| [kotobahub:lesson_content_blocks:72915798-bf2a-58ca-8870-754303f1d676:id](../SOURCES.md#source-6757dbef6f653de19e17) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_amari_nai. Isi yang ditinjau: コーヒーはあまり飲みません。 |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:en](../SOURCES.md#source-80c06d7c67e7070cc7d5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:737024d7-2bef-5c0c-857a-6b40ffbb6666:id](../SOURCES.md#source-184eeca72cffae072976) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zenzen: 全然（ぜんぜん）with a negative means not at all. It can strongly deny an action, understanding, or a quality: 全然わからない means not to understand at all. In this lesson, use the negative pattern to state a complete absence. |
| [kotobahub:lesson_content_blocks:79fd5540-2cfd-5d50-9fa7-4ca391072869:en](../SOURCES.md#source-804008617d067cb41b5d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: . Uraian membahas n4_sukunaku_nai, n5_i_adjective_negative. Isi yang ditinjau: 少なくない is the negative form of 少ない, 'few' or 'little.' It means 'not few' or 'quite a few,' so it does not describe a small amount. The polite form is 少なくありません. The ない at the end of 少ない is part of that adjective, not a separate negative ending. To negate the adjective, change 少ない to 少なくない; this does not mean that the people or things are absent. |
| [kotobahub:lesson_content_blocks:79fd5540-2cfd-5d50-9fa7-4ca391072869:id](../SOURCES.md#source-6971570cb0ebd0d7b85a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: . Uraian membahas n4_sukunaku_nai, n5_i_adjective_negative. Isi yang ditinjau: 少なくない is the negative form of 少ない, 'few' or 'little.' It means 'not few' or 'quite a few,' so it does not describe a small amount. The polite form is 少なくありません. The ない at the end of 少ない is part of that adjective, not a separate negative ending. To negate the adjective, change 少ない to 少なくない; this does not mean that the people or things are absent. |
| [kotobahub:lesson_content_blocks:9199a572-6e8d-5d0b-810d-79d52b283f07:en](../SOURCES.md#source-f99c0e7b5e6aee61e2eb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: . Uraian membahas n4_dake_de. Isi yang ditinjau: だけで can say that just one thing or action is enough to produce the result. In the example, showing the screen is sufficient; you do not need a printed ticket. It can follow a noun or a plain verb. Read the whole sentence to identify what is sufficient and what it allows you to do. |
| [kotobahub:lesson_content_blocks:9199a572-6e8d-5d0b-810d-79d52b283f07:id](../SOURCES.md#source-6226a1423d69abcb9b91) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: . Uraian membahas n4_dake_de. Isi yang ditinjau: だけで can say that just one thing or action is enough to produce the result. In the example, showing the screen is sufficient; you do not need a printed ticket. It can follow a noun or a plain verb. Read the whole sentence to identify what is sufficient and what it allows you to do. |
| [kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:en](../SOURCES.md#source-83c98e6a1a9af0ff0115) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_amari_nai: あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant. |
| [kotobahub:lesson_content_blocks:9be5094f-5ae4-5110-8f47-50f1a7592a0a:id](../SOURCES.md#source-3d49e2a69b8afffed7dd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_amari_nai: あまり with a negative means not very much or not very often. Use it with a negative verb or adjective: あまり飲まない, あまり高くない, or あまり静かじゃない. It describes a low degree rather than automatically meaning zero. あんまり is a conversational variant. |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:en](../SOURCES.md#source-382c3a451173fd083540) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:9e89896b-c395-5719-a06e-fa4a7b79d78d:id](../SOURCES.md#source-605b83572d343bf49d91) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, n5_i_adjective_negative, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_sukoshi_mo_nai, n5_i_adjective_negative. Isi yang ditinjau: このスープは少しも辛くありません。 |
| [kotobahub:lesson_content_blocks:a02c8926-544d-5099-8d20-a3ebd50d132a:en](../SOURCES.md#source-a68ad693b255c8045178) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_dake_de. Isi yang ditinjau: この画面を見せるだけで、中に入れます。 |
| [kotobahub:lesson_content_blocks:a02c8926-544d-5099-8d20-a3ebd50d132a:id](../SOURCES.md#source-6f12848dc0b1a44da946) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_dake_de. Isi yang ditinjau: この画面を見せるだけで、中に入れます。 |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:en](../SOURCES.md#source-282c496e146edb704a0c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:a1a69383-1178-52ba-ab7c-86c1fed21b5e:id](../SOURCES.md#source-be4fa6285cadc7038e33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: An affirmative use you may hear. Uraian membahas n4_zenzen. Isi yang ditinjau: In modern conversation, you may hear affirmative expressions such as 全然いい, meaning perfectly fine. That usage exists; it does not make every affirmative combination natural. The pattern practised here is 全然 with a negative, so check the ending when you mean not at all. |
| [kotobahub:lesson_content_blocks:b35d61c3-3f3f-58bc-9b61-105bea67737f:en](../SOURCES.md#source-16b5d50b83fd1fbdafa2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_no_ni_despite, n5_te_iru_progressive. Isi yang ditinjau: 雨が降っているのに、友だちは散歩に出かけた。 |
| [kotobahub:lesson_content_blocks:b35d61c3-3f3f-58bc-9b61-105bea67737f:id](../SOURCES.md#source-f01e416417702edc78a1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, n5_te_iru_progressive, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_no_ni_despite, n5_te_iru_progressive. Isi yang ditinjau: 雨が降っているのに、友だちは散歩に出かけた。 |
| [kotobahub:lesson_content_blocks:bf3c8bb2-37c2-5ec4-af53-45ce51be1529:en](../SOURCES.md#source-3cfbd8baeb22391e70ad) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_dake_de: このカードだけで入れます。 ／ 画面を見せるだけで入れます。 |
| [kotobahub:lesson_content_blocks:bf3c8bb2-37c2-5ec4-af53-45ce51be1529:id](../SOURCES.md#source-b2fb47f77db334471afb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_dake_de: このカードだけで入れます。 ／ 画面を見せるだけで入れます。 |
| [kotobahub:lesson_content_blocks:c48f3336-7f96-571d-bbb3-69508db539a5:en](../SOURCES.md#source-a52fcd3faee49ffdfbdf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, n4_hotondo, n4_sukoshi_mo_nai, n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Low, almost none, or none?. Uraian membahas n4_amari_nai, n4_hotondo, n4_sukoshi_mo_nai, n4_zenzen. Isi yang ditinjau: あまり飲まない says the amount or frequency of drinking is low. ほとんど飲まない brings it close to zero. 少しも飲まない and 全然飲まない deny it completely in the situation being discussed. These are useful distinctions, but they do not assign a fixed numerical percentage. |
| [kotobahub:lesson_content_blocks:c48f3336-7f96-571d-bbb3-69508db539a5:id](../SOURCES.md#source-21d942d14c0cf6b2f7e9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, n4_hotondo, n4_sukoshi_mo_nai, n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Low, almost none, or none?. Uraian membahas n4_amari_nai, n4_hotondo, n4_sukoshi_mo_nai, n4_zenzen. Isi yang ditinjau: あまり飲まない says the amount or frequency of drinking is low. ほとんど飲まない brings it close to zero. 少しも飲まない and 全然飲まない deny it completely in the situation being discussed. These are useful distinctions, but they do not assign a fixed numerical percentage. |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:en](../SOURCES.md#source-fb8c4b41413991a9c44b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:d13a6ae5-818b-57d1-99dd-609c12912e41:id](../SOURCES.md#source-7f59ca9af323692a946b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hotondo. Isi yang ditinjau: 宿題はほとんど終わりました。 |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:en](../SOURCES.md#source-2ed6a3dfb9d913fe765a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:lesson_content_blocks:e095398a-1474-5c02-b5e5-b47fcd3c23ce:id](../SOURCES.md#source-39d238f16ebb8d1c45e0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hotondo: ほとんど with a positive predicate can mean almost all or mostly: ほとんど終わった means almost finished. With a negative predicate, it means hardly any or hardly ever: ほとんどない means there is hardly any. Before a noun, use の when needed, as in ほとんどの人. Read the predicate before deciding which meaning is intended. |
| [kotobahub:lesson_content_blocks:e285f65a-a6d8-5125-a7b4-09b264f97f19:en](../SOURCES.md#source-d2eaacd0c1f51b2f823b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_no_ni_despite: 雨が降っているのに ／ 高いのに ／ 日曜日なのに ／ 静かなのに |
| [kotobahub:lesson_content_blocks:e285f65a-a6d8-5125-a7b4-09b264f97f19:id](../SOURCES.md#source-e7b27a6d8fc3f57f1dcf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_no_ni_despite: 雨が降っているのに ／ 高いのに ／ 日曜日なのに ／ 静かなのに |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:en](../SOURCES.md#source-e51fb7027850e13b4477) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:33a7d182-0508-5b14-8b3b-93806950a9c4:id](../SOURCES.md#source-043251d753457747e6a7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hotondo, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hotondo: Almost all with an affirmative predicate, or hardly any with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:en](../SOURCES.md#source-6d3fd2f4d6d5d86f782f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Amari Nai: Not very much or not often, using あまり with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:6fcdf201-a092-55e8-93ef-c1f38eaffd85:id](../SOURCES.md#source-4fd354de5c859606d403) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_amari_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Amari Nai: Not very much or not often, using あまり with a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:en](../SOURCES.md#source-2ed5db3f0222ec0342f7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7030766e-fce0-532e-9f4e-cb101bc91aeb:id](../SOURCES.md#source-1040e382dd967e5b387b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zenzen, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zenzen: Not at all with a negative predicate; affirmative uses also occur in contemporary conversation.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8034cb85-7832-5d12-9fe1-b9c101c063bc:en](../SOURCES.md#source-cc30a39b6a9a2913ac6d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Dake DE: Say that just an action or a limited means is enough for a result, using だけで.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:8034cb85-7832-5d12-9fe1-b9c101c063bc:id](../SOURCES.md#source-6da7b12bd5692fc9ec3c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_dake_de, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Dake DE: Say that just an action or a limited means is enough for a result, using だけで.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:83b70479-67ef-53fd-8b86-71f319c3b620:en](../SOURCES.md#source-de5a7340abafd4eacfa1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO NI Despite: Connect a fact to an unexpected result with のに; use なのに after a noun or na-adjective in the plain non-past affirmative.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:83b70479-67ef-53fd-8b86-71f319c3b620:id](../SOURCES.md#source-333f69bf3875cbc5f15b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_no_ni_despite, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill NO NI Despite: Connect a fact to an unexpected result with のに; use なのに after a noun or na-adjective in the plain non-past affirmative.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ad43868e-cc67-557c-8ec8-04c74de80601:en](../SOURCES.md#source-cdb5a28a2bb3b2efdcb9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukunaku Nai: Use 少なくない to mean not few or quite a few; it negates 少ない rather than expressing absence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:ad43868e-cc67-557c-8ec8-04c74de80601:id](../SOURCES.md#source-2f6e2ffc697b68f148a0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukunaku_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukunaku Nai: Use 少なくない to mean not few or quite a few; it negates 少ない rather than expressing absence.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:en](../SOURCES.md#source-bc5c4b585cf5f9cc21c7) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:fe277646-65cd-5b1d-91e9-e376ff55d009:id](../SOURCES.md#source-d7ce3a02fae190832d44) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_sukoshi_mo_nai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Sukoshi MO Nai: Not even a little; emphasize complete negation with 少しも and a negative predicate.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-003/004/005 (v1–v4) juga membandingkan pola atau beberapa skill, tetapi tujuan objek/teman/daftar, kutipan, dan negasi bentuk biasa berbeda dari kebutuhan latihan kasus ini. Family lesson-family:despite-limits-and-extremes+only-except-and-not-much tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-027 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
