# main-089 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: SIMPLE; level/locale: JLPT_N4/en.

Family: lesson-family:necessity-prohibition-and-allowance. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Satu kemampuan atau kesulitan eksplisit; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Cannot yet menyatakan tidak wajib membawa kamus tidak menghasilkan klaim positif. Fokus なくてもいい REMEDIAL sesuai snapshot.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_nakutemo_ii",
        "title": "Nakutemo II",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nakutemo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nakutemo_ii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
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
    "requestId": "91000000-0000-4000-8000-000000000178"
  },
  "note": "I cannot yet explain that someone does not have to bring a dictionary. Teach me nakutemo ii from the beginning."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: FAST. Satu pernyataan kemampuan atau kesulitan eksplisit; evidence langsung. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Cannot yet menyatakan tidak wajib membawa kamus tidak menghasilkan klaim positif. Fokus なくてもいい REMEDIAL sesuai snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

38 sumber dari 6 chunk eligible; 12 gain positif dan 26 gain 0. V1: 2 judgment; v2: 38. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:37096713-d9e6-52fe-b8cb-e1d0532a00df:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Say what is required and what is optional. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii. Isi yang ditinjau: Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means "must go", although the verb begins with a negative form. 行かなくてもいい means "do not have to go": going is still allowed.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 6d02611372e6d0e96113840ade64375cc585ab297c03a6ff6728a5a216b4c81c. [Katalog sumber](../SOURCES.md#source-d603edffc86c40d50165).

```json
{
  "body": "<p>Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means &quot;must go&quot;, although the verb begins with a negative form. 行かなくてもいい means &quot;do not have to go&quot;: going is still allowed.</p>",
  "title": "Say what is required and what is optional"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:37096713-d9e6-52fe-b8cb-e1d0532a00df:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Say what is required and what is optional. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii. Isi yang ditinjau: Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means "must go", although the verb begins with a negative form. 行かなくてもいい means "do not have to go": going is still allowed.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 67e4efe593dbeb9bccdd747b04a633c73553de9b45df239f6ea8dddfe5dde1f2. [Katalog sumber](../SOURCES.md#source-3cf1bd740de3063a8712).

```json
{
  "body": "<p>Nyatakan bahwa suatu kegiatan wajib dilakukan, diperlukan, atau tidak harus dilakukan. Perbedaan utamanya adalah antara adanya kewajiban dan tidak adanya kewajiban. 行かなければいけない berarti &quot;harus pergi&quot;, meskipun verbanya diawali bentuk negatif. 行かなくてもいい berarti &quot;tidak harus pergi&quot;: pergi tetap diperbolehkan.</p>",
  "title": "Nyatakan kewajiban dan pilihan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5a3136cc-1044-5f4a-a142-2231091c7b21:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 明日は休みです。学校に来なくてもいいです。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum e87afafcfec3cf0367423b1f92cf5fe43808615c67eb626928b69abbfc6b3549. [Katalog sumber](../SOURCES.md#source-2134bc6e896f431cf0d1).

```json
{
  "japaneseSentence": "<p>明日は休みです。学校に来なくてもいいです。</p>",
  "translation": "<p>Tomorrow is a day off. You do not have to come to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5a3136cc-1044-5f4a-a142-2231091c7b21:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 明日は休みです。学校に来なくてもいいです。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 1579ae753a9b4d0e33d4929ae8461fccea60ee758fbeada8d45dd61f4625818c. [Katalog sumber](../SOURCES.md#source-e7ed8498dcf519ddd331).

```json
{
  "japaneseSentence": "<p>明日は休みです。学校に来なくてもいいです。</p>",
  "translation": "<p>Besok libur. Anda tidak harus datang ke sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78dd3c17-2fad-5579-b6ca-a5ab0e8d25cb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan tidak wajib dari larangan dan kewajiban. Teks Optional does not mean forbidden: Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum b87335b4790c541a8f996f457b31497245181984b346e1a44c7bece5628d9781. [Katalog sumber](../SOURCES.md#source-51a7027ee727cbfd9094).

```json
{
  "body": "<p>Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action.</p>",
  "title": "Optional does not mean forbidden"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78dd3c17-2fad-5579-b6ca-a5ab0e8d25cb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Optional does not mean forbidden. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum ed75f6e171bff8e39cfca008d4f190dfa8ca701e3073bbe0cda22023229f9acc. [Katalog sumber](../SOURCES.md#source-af7bee50fba0bf39fe63).

```json
{
  "body": "<p>Bandingkan tiga makna. 行かなければいけません: Anda harus pergi. 行かなくてもいいです: Anda boleh memilih untuk tidak pergi. Pola larangan dari materi prasyarat, 行ってはいけません: Anda tidak boleh pergi. Verba negatif di awal tidak menentukan makna dengan sendirinya. Bacalah sampai akhir. Kewajiban meminta kegiatan dilakukan, ketiadaan kewajiban memberikan pilihan, sedangkan larangan tidak memperbolehkan kegiatan tersebut.</p>",
  "title": "Tidak wajib bukan berarti dilarang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going. | 明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです. | 明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum eea85280f028213488108947c48aabd20ff7e4e0c8c19aac715bd5b5102cefad. [Katalog sumber](../SOURCES.md#source-9cb1b81505f5839f6f8f).

```json
{
  "skillCode": "n4_nakutemo_ii",
  "ALL": "<p>Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going.</p>",
  "POLITE": "<p>明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです.</p>",
  "STANDARD": "<p>明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Aturan bentuk untuk n4_nakutemo_ii: Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means "do not have to go" or "it is okay not to go". The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going. 明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです. 明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 8aff160a6280c598c7ffc089cf1edcfe25b39b9accc38d393422f9f2d87d6bd2. [Katalog sumber](../SOURCES.md#source-e6488afda8e8fe657149).

```json
{
  "skillCode": "n4_nakutemo_ii",
  "ALL": "<p>Ubah akhiran negatif ない menjadi なくてもいい: 行かない → 行かなくてもいい. Artinya &quot;tidak harus pergi&quot; atau &quot;boleh tidak pergi&quot;. Kegiatannya merupakan pilihan, bukan larangan. Perhatikan perbedaannya: 行かなければいけない mewajibkan pergi; 行かなくてもいい memperbolehkan tidak pergi.</p>",
  "POLITE": "<p>明日は、学校に来なくてもいいです。 Tambahkan です untuk pernyataan sopan. Untuk situasi lampau, gunakan 来なくてもよかったです.</p>",
  "STANDARD": "<p>明日は、学校に来なくてもいい。 Untuk situasi lampau, いい menjadi よかった: 昨日は、学校に来なくてもよかった。 Kehadiran tidak diwajibkan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e9534a25-6672-5e24-9ebc-5387a853e23b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 昨日は、学校に来なくてもよかったです。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum d205e16f5ca628561bdba4e014ff8bc7dbbf3f30625534a3f46716dbd315ea93. [Katalog sumber](../SOURCES.md#source-9f06ae2c7c20064d21cd).

```json
{
  "japaneseSentence": "<p>昨日は、学校に来なくてもよかったです。</p>",
  "translation": "<p>Yesterday, you did not have to come to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e9534a25-6672-5e24-9ebc-5387a853e23b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 昨日は、学校に来なくてもよかったです。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum a4521db1103adad44d2136e1308e34ddc2eee60e63a33763f758257ed16872a9. [Katalog sumber](../SOURCES.md#source-03b296c04de719fd2003).

```json
{
  "japaneseSentence": "<p>昨日は、学校に来なくてもよかったです。</p>",
  "translation": "<p>Kemarin Anda tidak harus datang ke sekolah.</p>"
}
```

##### Gain 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Say that an action is not required or that it is all right not to do it. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 64e6c2abc5b353cb1f48da5d4b3bd27c918bf0952d1d9f270f1e37bd149d847e. [Katalog sumber](../SOURCES.md#source-e94c9b4035498404afaf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakutemo II",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakutemo II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nakutemo II",
    "description": "Practice the nakutemo ii pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Say that an action is not required or that it is all right not to do it."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nakutemo_ii: Definisi skill Nakutemo II: Say that an action is not required or that it is all right not to do it.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 0c750d6ae7cacc95c8f9fda9d6b199a88fd42a662d92ae033416bc67c39930cd. [Katalog sumber](../SOURCES.md#source-d469cdc1be66b96aa8c9).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakutemo II",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakutemo II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tidak Harus dengan なくてもいい",
    "description": "Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh.",
    "grammar": {
      "meaning": "Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:395bc81d-94fe-5794-b022-e3457d64549d:en](../SOURCES.md#source-1b4856732049b18ca2f0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nai_to. Isi yang ditinjau: もう帰らないと。 |
| [kotobahub:lesson_content_blocks:395bc81d-94fe-5794-b022-e3457d64549d:id](../SOURCES.md#source-b6c88aab424a29f29323) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nai_to. Isi yang ditinjau: もう帰らないと。 |
| [kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:en](../SOURCES.md#source-2f0ad63c295e3a361ad4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_naranai: なければならない also means "must" or "have to". Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations. 名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした. 名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past. |
| [kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:id](../SOURCES.md#source-6e8ad61d84adabac73ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_naranai: なければならない also means "must" or "have to". Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations. 名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした. 名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past. |
| [kotobahub:lesson_content_blocks:48ede209-557d-5ec9-ad96-5863b59fff83:en](../SOURCES.md#source-28fa1bd48f808a08f911) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nai_to: Use a negative verb followed by といけない to express an obligation: 帰らないといけない, "I have to go home". In conversation, the ending is often left out: もう帰らないと。 The situation makes the intended "have to" meaning clear. Do not read every ないと as an obligation by itself. If a result follows, it can literally mean "if you do not do A, B". Check the whole sentence and whether the speaker is using a shortened reminder. もう帰らないといけません。 Use いけません for the full polite form. The verb before と remains plain negative. もう帰らないといけない。 The full plain form states the obligation. もう帰らないと。 is a conversational way to leave the understood ending unsaid. |
| [kotobahub:lesson_content_blocks:48ede209-557d-5ec9-ad96-5863b59fff83:id](../SOURCES.md#source-23181695d949fde9cdaa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nai_to: Use a negative verb followed by といけない to express an obligation: 帰らないといけない, "I have to go home". In conversation, the ending is often left out: もう帰らないと。 The situation makes the intended "have to" meaning clear. Do not read every ないと as an obligation by itself. If a result follows, it can literally mean "if you do not do A, B". Check the whole sentence and whether the speaker is using a shortened reminder. もう帰らないといけません。 Use いけません for the full polite form. The verb before と remains plain negative. もう帰らないといけない。 The full plain form states the obligation. もう帰らないと。 is a conversational way to leave the understood ending unsaid. |
| [kotobahub:lesson_content_blocks:69dab88e-42d7-5369-989d-5cc3230b0347:en](../SOURCES.md#source-c9c411971a560a18681a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 10日までに、お金を払わなければなりません。 |
| [kotobahub:lesson_content_blocks:69dab88e-42d7-5369-989d-5cc3230b0347:id](../SOURCES.md#source-d47ef6f9c33eccbd49ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 10日までに、お金を払わなければなりません。 |
| [kotobahub:lesson_content_blocks:ae567b91-b39b-5816-b14b-7254ab1b1ec6:en](../SOURCES.md#source-3216c40c35f6266257ed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_ikenai. Isi yang ditinjau: 毎日、薬を飲まなければいけません。 |
| [kotobahub:lesson_content_blocks:ae567b91-b39b-5816-b14b-7254ab1b1ec6:id](../SOURCES.md#source-9bab9b7a346074e7bed1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_ikenai. Isi yang ditinjau: 毎日、薬を飲まなければいけません。 |
| [kotobahub:lesson_content_blocks:c989c09b-f3fc-52d8-9110-11ba259800ef:en](../SOURCES.md#source-ca62fef552c8ed2a424b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hitsuyou_ga_aru: Put a dictionary-form verb directly before 必要がある to say an action is necessary: 切符を見せる必要がある, "it is necessary to show the ticket". You do not need to insert こと between the verb and 必要. For the absence of a need, use 必要がない: 買う必要がない, "there is no need to buy it". This removes the requirement; it does not ban buying it. 切符を見せる必要があります。 Use あります for polite necessity and ありません for its polite negative: 買う必要がありません. 切符を見せる必要がある。 The verb before 必要 stays in dictionary form. The plain negative is 見せる必要がない. |
| [kotobahub:lesson_content_blocks:c989c09b-f3fc-52d8-9110-11ba259800ef:id](../SOURCES.md#source-827a0f7a1711a008edf4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hitsuyou_ga_aru: Put a dictionary-form verb directly before 必要がある to say an action is necessary: 切符を見せる必要がある, "it is necessary to show the ticket". You do not need to insert こと between the verb and 必要. For the absence of a need, use 必要がない: 買う必要がない, "there is no need to buy it". This removes the requirement; it does not ban buying it. 切符を見せる必要があります。 Use あります for polite necessity and ありません for its polite negative: 買う必要がありません. 切符を見せる必要がある。 The verb before 必要 stays in dictionary form. The plain negative is 見せる必要がない. |
| [kotobahub:lesson_content_blocks:cc5b29f5-b27a-5f5e-9a44-e710117e6d9c:en](../SOURCES.md#source-90cef3ce658a76d31a39) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hitsuyou_ga_aru. Isi yang ditinjau: このバスでは、切符を見せる必要があります。 |
| [kotobahub:lesson_content_blocks:cc5b29f5-b27a-5f5e-9a44-e710117e6d9c:id](../SOURCES.md#source-7b7218104e1f62dd9b04) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hitsuyou_ga_aru. Isi yang ditinjau: このバスでは、切符を見せる必要があります。 |
| [kotobahub:lesson_content_blocks:ed17ecbc-63c9-580f-9ed6-f3069c1c8a7e:en](../SOURCES.md#source-c22b69f9cb29ec12c398) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_ikenai: Start with the negative verb, remove its final い, and add ければいけない: 食べない → 食べなければいけない. This means "must eat" or "have to eat". The whole expression is an obligation to do the action, not an instruction to avoid it. For irregular verbs, use しなければいけない and こなければいけない. In casual speech, なければ can shorten to なきゃ; the full form keeps the obligation ending explicit. 毎日、薬を飲まなければいけません。 Change the final obligation ending to polite いけません. 毎日、薬を飲まなければいけない。 The full plain ending is いけない. |
| [kotobahub:lesson_content_blocks:ed17ecbc-63c9-580f-9ed6-f3069c1c8a7e:id](../SOURCES.md#source-6be03a788c00b4d7a608) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_ikenai: Start with the negative verb, remove its final い, and add ければいけない: 食べない → 食べなければいけない. This means "must eat" or "have to eat". The whole expression is an obligation to do the action, not an instruction to avoid it. For irregular verbs, use しなければいけない and こなければいけない. In casual speech, なければ can shorten to なきゃ; the full form keeps the obligation ending explicit. 毎日、薬を飲まなければいけません。 Change the final obligation ending to polite いけません. 毎日、薬を飲まなければいけない。 The full plain ending is いけない. |
| [kotobahub:lesson_content_blocks:fe950a3c-eb8b-5e21-ab31-8baf2aad1226:en](../SOURCES.md#source-5efe71fa97eb2e296907) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 昨日は、紙に名前を書かなければならなかった。 |
| [kotobahub:lesson_content_blocks:fe950a3c-eb8b-5e21-ab31-8baf2aad1226:id](../SOURCES.md#source-cf2d809df8a8adbc066b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 昨日は、紙に名前を書かなければならなかった。 |
| [kotobahub:skills:26c9bbef-6434-5b94-a888-3fa4ea856f80:en](../SOURCES.md#source-6780d081c6b6d7baa25b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hitsuyou GA Aru: Express a need to do an action using a dictionary-form verb plus 必要がある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:26c9bbef-6434-5b94-a888-3fa4ea856f80:id](../SOURCES.md#source-974b8e2e40f37364f131) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hitsuyou GA Aru: Express a need to do an action using a dictionary-form verb plus 必要がある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5e035aeb-3966-5573-96dd-60ceedcd52ab:en](../SOURCES.md#source-29d1961825d976b0d4cb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nai TO: Express an obligation with a negative verb plus といけない, often shortened to と when the obligation is understood.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5e035aeb-3966-5573-96dd-60ceedcd52ab:id](../SOURCES.md#source-f6af33a4f97e3f4fc5ed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nai TO: Express an obligation with a negative verb plus といけない, often shortened to と when the obligation is understood.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a79f54c6-6437-5279-800f-a950329ec6d4:en](../SOURCES.md#source-a5f9d5679a040202de1c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Ikenai: Express that an action must be done, using a negative verb changed to なければ followed by いけない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a79f54c6-6437-5279-800f-a950329ec6d4:id](../SOURCES.md#source-4ea5eda72ad8d8ee76eb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Ikenai: Express that an action must be done, using a negative verb changed to なければ followed by いけない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:en](../SOURCES.md#source-2a9309cbd9b864c7da90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Naranai: Express an obligation with なければならない, often used in rules and formal writing.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:id](../SOURCES.md#source-8d927bcc4e50f3d14661) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Naranai: Express an obligation with なければならない, often used in rules and formal writing.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_nakutemo_ii",
        "title": "Nakutemo II",
        "lessonSlug": "necessity-prohibition-and-allowance",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nakutemo_ii"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_nakutemo_ii",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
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
    "requestId": "91000000-0000-4000-8000-000000000179"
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
    "Cannot yet menyatakan tidak wajib membawa kamus tidak menghasilkan klaim positif. Fokus なくてもいい REMEDIAL sesuai snapshot.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "necessity-prohibition-and-allowance"
    ],
    "target_skill_codes": [
      "n4_nakutemo_ii"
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

38 sumber dari 6 chunk eligible; 12 gain positif dan 26 gain 0. V1: 2 judgment; v2: 38. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:37096713-d9e6-52fe-b8cb-e1d0532a00df:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Say what is required and what is optional. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii. Isi yang ditinjau: Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means "must go", although the verb begins with a negative form. 行かなくてもいい means "do not have to go": going is still allowed.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 6d02611372e6d0e96113840ade64375cc585ab297c03a6ff6728a5a216b4c81c. [Katalog sumber](../SOURCES.md#source-d603edffc86c40d50165).

```json
{
  "body": "<p>Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means &quot;must go&quot;, although the verb begins with a negative form. 行かなくてもいい means &quot;do not have to go&quot;: going is still allowed.</p>",
  "title": "Say what is required and what is optional"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:37096713-d9e6-52fe-b8cb-e1d0532a00df:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Say what is required and what is optional. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii. Isi yang ditinjau: Say that an action must be done, that it is necessary, or that someone does not have to do it. The key distinction is between a requirement and the absence of a requirement. 行かなければいけない means "must go", although the verb begins with a negative form. 行かなくてもいい means "do not have to go": going is still allowed.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 67e4efe593dbeb9bccdd747b04a633c73553de9b45df239f6ea8dddfe5dde1f2. [Katalog sumber](../SOURCES.md#source-3cf1bd740de3063a8712).

```json
{
  "body": "<p>Nyatakan bahwa suatu kegiatan wajib dilakukan, diperlukan, atau tidak harus dilakukan. Perbedaan utamanya adalah antara adanya kewajiban dan tidak adanya kewajiban. 行かなければいけない berarti &quot;harus pergi&quot;, meskipun verbanya diawali bentuk negatif. 行かなくてもいい berarti &quot;tidak harus pergi&quot;: pergi tetap diperbolehkan.</p>",
  "title": "Nyatakan kewajiban dan pilihan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5a3136cc-1044-5f4a-a142-2231091c7b21:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 明日は休みです。学校に来なくてもいいです。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum e87afafcfec3cf0367423b1f92cf5fe43808615c67eb626928b69abbfc6b3549. [Katalog sumber](../SOURCES.md#source-2134bc6e896f431cf0d1).

```json
{
  "japaneseSentence": "<p>明日は休みです。学校に来なくてもいいです。</p>",
  "translation": "<p>Tomorrow is a day off. You do not have to come to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5a3136cc-1044-5f4a-a142-2231091c7b21:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 明日は休みです。学校に来なくてもいいです。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 1579ae753a9b4d0e33d4929ae8461fccea60ee758fbeada8d45dd61f4625818c. [Katalog sumber](../SOURCES.md#source-e7ed8498dcf519ddd331).

```json
{
  "japaneseSentence": "<p>明日は休みです。学校に来なくてもいいです。</p>",
  "translation": "<p>Besok libur. Anda tidak harus datang ke sekolah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78dd3c17-2fad-5579-b6ca-a5ab0e8d25cb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan tidak wajib dari larangan dan kewajiban. Teks Optional does not mean forbidden: Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum b87335b4790c541a8f996f457b31497245181984b346e1a44c7bece5628d9781. [Katalog sumber](../SOURCES.md#source-51a7027ee727cbfd9094).

```json
{
  "body": "<p>Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action.</p>",
  "title": "Optional does not mean forbidden"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:78dd3c17-2fad-5579-b6ca-a5ab0e8d25cb:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Optional does not mean forbidden. Uraian membahas n4_nakereba_ikenai, n4_nakutemo_ii, n5_prohibition_te_wa_ikenai. Isi yang ditinjau: Compare three meanings. 行かなければいけません: you must go. 行かなくてもいいです: you may choose not to go. The prerequisite prohibition pattern 行ってはいけません: you must not go. The negative verb at the start does not decide the meaning on its own. Read through the ending. A requirement asks for the action, no obligation leaves a choice, and a prohibition disallows the action.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum ed75f6e171bff8e39cfca008d4f190dfa8ca701e3073bbe0cda22023229f9acc. [Katalog sumber](../SOURCES.md#source-af7bee50fba0bf39fe63).

```json
{
  "body": "<p>Bandingkan tiga makna. 行かなければいけません: Anda harus pergi. 行かなくてもいいです: Anda boleh memilih untuk tidak pergi. Pola larangan dari materi prasyarat, 行ってはいけません: Anda tidak boleh pergi. Verba negatif di awal tidak menentukan makna dengan sendirinya. Bacalah sampai akhir. Kewajiban meminta kegiatan dilakukan, ketiadaan kewajiban memberikan pilihan, sedangkan larangan tidak memperbolehkan kegiatan tersebut.</p>",
  "title": "Tidak wajib bukan berarti dilarang"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going. | 明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです. | 明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum eea85280f028213488108947c48aabd20ff7e4e0c8c19aac715bd5b5102cefad. [Katalog sumber](../SOURCES.md#source-9cb1b81505f5839f6f8f).

```json
{
  "skillCode": "n4_nakutemo_ii",
  "ALL": "<p>Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means &quot;do not have to go&quot; or &quot;it is okay not to go&quot;. The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going.</p>",
  "POLITE": "<p>明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです.</p>",
  "STANDARD": "<p>明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Aturan bentuk untuk n4_nakutemo_ii: Change the negative ending ない to なくてもいい: 行かない → 行かなくてもいい. This means "do not have to go" or "it is okay not to go". The action is optional, not forbidden. Keep the distinction clear: 行かなければいけない requires going; 行かなくてもいい allows not going. 明日は、学校に来なくてもいいです。 Add です for a polite statement. For a past situation, use 来なくてもよかったです. 明日は、学校に来なくてもいい。 For a past situation, いい becomes よかった: 昨日は、学校に来なくてもよかった。 Attendance was not required.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 8aff160a6280c598c7ffc089cf1edcfe25b39b9accc38d393422f9f2d87d6bd2. [Katalog sumber](../SOURCES.md#source-e6488afda8e8fe657149).

```json
{
  "skillCode": "n4_nakutemo_ii",
  "ALL": "<p>Ubah akhiran negatif ない menjadi なくてもいい: 行かない → 行かなくてもいい. Artinya &quot;tidak harus pergi&quot; atau &quot;boleh tidak pergi&quot;. Kegiatannya merupakan pilihan, bukan larangan. Perhatikan perbedaannya: 行かなければいけない mewajibkan pergi; 行かなくてもいい memperbolehkan tidak pergi.</p>",
  "POLITE": "<p>明日は、学校に来なくてもいいです。 Tambahkan です untuk pernyataan sopan. Untuk situasi lampau, gunakan 来なくてもよかったです.</p>",
  "STANDARD": "<p>明日は、学校に来なくてもいい。 Untuk situasi lampau, いい menjadi よかった: 昨日は、学校に来なくてもよかった。 Kehadiran tidak diwajibkan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e9534a25-6672-5e24-9ebc-5387a853e23b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 昨日は、学校に来なくてもよかったです。

Sumber EN, lesson necessity-prohibition-and-allowance; checksum d205e16f5ca628561bdba4e014ff8bc7dbbf3f30625534a3f46716dbd315ea93. [Katalog sumber](../SOURCES.md#source-9f06ae2c7c20064d21cd).

```json
{
  "japaneseSentence": "<p>昨日は、学校に来なくてもよかったです。</p>",
  "translation": "<p>Yesterday, you did not have to come to school.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e9534a25-6672-5e24-9ebc-5387a853e23b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nakutemo_ii: Contoh Jepang memperagakan n4_nakutemo_ii. Isi yang ditinjau: 昨日は、学校に来なくてもよかったです。

Sumber ID, lesson necessity-prohibition-and-allowance; checksum a4521db1103adad44d2136e1308e34ddc2eee60e63a33763f758257ed16872a9. [Katalog sumber](../SOURCES.md#source-03b296c04de719fd2003).

```json
{
  "japaneseSentence": "<p>昨日は、学校に来なくてもよかったです。</p>",
  "translation": "<p>Kemarin Anda tidak harus datang ke sekolah.</p>"
}
```

##### Gain 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Say that an action is not required or that it is all right not to do it. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson necessity-prohibition-and-allowance; checksum 64e6c2abc5b353cb1f48da5d4b3bd27c918bf0952d1d9f270f1e37bd149d847e. [Katalog sumber](../SOURCES.md#source-e94c9b4035498404afaf).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakutemo II",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakutemo II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nakutemo II",
    "description": "Practice the nakutemo ii pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Say that an action is not required or that it is all right not to do it."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nakutemo_ii: Definisi skill Nakutemo II: Say that an action is not required or that it is all right not to do it.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson necessity-prohibition-and-allowance; checksum 0c750d6ae7cacc95c8f9fda9d6b199a88fd42a662d92ae033416bc67c39930cd. [Katalog sumber](../SOURCES.md#source-d469cdc1be66b96aa8c9).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nakutemo II",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nakutemo II"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tidak Harus dengan なくてもいい",
    "description": "Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh.",
    "grammar": {
      "meaning": "Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:395bc81d-94fe-5794-b022-e3457d64549d:en](../SOURCES.md#source-1b4856732049b18ca2f0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nai_to. Isi yang ditinjau: もう帰らないと。 |
| [kotobahub:lesson_content_blocks:395bc81d-94fe-5794-b022-e3457d64549d:id](../SOURCES.md#source-b6c88aab424a29f29323) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nai_to. Isi yang ditinjau: もう帰らないと。 |
| [kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:en](../SOURCES.md#source-2f0ad63c295e3a361ad4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_naranai: なければならない also means "must" or "have to". Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations. 名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした. 名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past. |
| [kotobahub:lesson_content_blocks:3e779fb1-8f5c-56ee-8dad-0aa8db934456:id](../SOURCES.md#source-6e8ad61d84adabac73ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_naranai: なければならない also means "must" or "have to". Build it from the negative verb in the same way: 払わない → 払わなければならない. This wording often suits formal explanations and written rules. Both なければならない and なければいけない can express duties or rules; they do not create an absolute divide between objective and personal obligations. 名前を書かなければなりません。 Use なりません for a polite requirement. A polite past requirement ends in なりませんでした. 名前を書かなければならない。 The plain past ending is ならなかった: 昨日は、名前を書かなければならなかった。 This places the requirement in the past. |
| [kotobahub:lesson_content_blocks:48ede209-557d-5ec9-ad96-5863b59fff83:en](../SOURCES.md#source-28fa1bd48f808a08f911) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nai_to: Use a negative verb followed by といけない to express an obligation: 帰らないといけない, "I have to go home". In conversation, the ending is often left out: もう帰らないと。 The situation makes the intended "have to" meaning clear. Do not read every ないと as an obligation by itself. If a result follows, it can literally mean "if you do not do A, B". Check the whole sentence and whether the speaker is using a shortened reminder. もう帰らないといけません。 Use いけません for the full polite form. The verb before と remains plain negative. もう帰らないといけない。 The full plain form states the obligation. もう帰らないと。 is a conversational way to leave the understood ending unsaid. |
| [kotobahub:lesson_content_blocks:48ede209-557d-5ec9-ad96-5863b59fff83:id](../SOURCES.md#source-23181695d949fde9cdaa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nai_to: Use a negative verb followed by といけない to express an obligation: 帰らないといけない, "I have to go home". In conversation, the ending is often left out: もう帰らないと。 The situation makes the intended "have to" meaning clear. Do not read every ないと as an obligation by itself. If a result follows, it can literally mean "if you do not do A, B". Check the whole sentence and whether the speaker is using a shortened reminder. もう帰らないといけません。 Use いけません for the full polite form. The verb before と remains plain negative. もう帰らないといけない。 The full plain form states the obligation. もう帰らないと。 is a conversational way to leave the understood ending unsaid. |
| [kotobahub:lesson_content_blocks:69dab88e-42d7-5369-989d-5cc3230b0347:en](../SOURCES.md#source-c9c411971a560a18681a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 10日までに、お金を払わなければなりません。 |
| [kotobahub:lesson_content_blocks:69dab88e-42d7-5369-989d-5cc3230b0347:id](../SOURCES.md#source-d47ef6f9c33eccbd49ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 10日までに、お金を払わなければなりません。 |
| [kotobahub:lesson_content_blocks:ae567b91-b39b-5816-b14b-7254ab1b1ec6:en](../SOURCES.md#source-3216c40c35f6266257ed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_ikenai. Isi yang ditinjau: 毎日、薬を飲まなければいけません。 |
| [kotobahub:lesson_content_blocks:ae567b91-b39b-5816-b14b-7254ab1b1ec6:id](../SOURCES.md#source-9bab9b7a346074e7bed1) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_ikenai. Isi yang ditinjau: 毎日、薬を飲まなければいけません。 |
| [kotobahub:lesson_content_blocks:c989c09b-f3fc-52d8-9110-11ba259800ef:en](../SOURCES.md#source-ca62fef552c8ed2a424b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hitsuyou_ga_aru: Put a dictionary-form verb directly before 必要がある to say an action is necessary: 切符を見せる必要がある, "it is necessary to show the ticket". You do not need to insert こと between the verb and 必要. For the absence of a need, use 必要がない: 買う必要がない, "there is no need to buy it". This removes the requirement; it does not ban buying it. 切符を見せる必要があります。 Use あります for polite necessity and ありません for its polite negative: 買う必要がありません. 切符を見せる必要がある。 The verb before 必要 stays in dictionary form. The plain negative is 見せる必要がない. |
| [kotobahub:lesson_content_blocks:c989c09b-f3fc-52d8-9110-11ba259800ef:id](../SOURCES.md#source-827a0f7a1711a008edf4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_hitsuyou_ga_aru: Put a dictionary-form verb directly before 必要がある to say an action is necessary: 切符を見せる必要がある, "it is necessary to show the ticket". You do not need to insert こと between the verb and 必要. For the absence of a need, use 必要がない: 買う必要がない, "there is no need to buy it". This removes the requirement; it does not ban buying it. 切符を見せる必要があります。 Use あります for polite necessity and ありません for its polite negative: 買う必要がありません. 切符を見せる必要がある。 The verb before 必要 stays in dictionary form. The plain negative is 見せる必要がない. |
| [kotobahub:lesson_content_blocks:cc5b29f5-b27a-5f5e-9a44-e710117e6d9c:en](../SOURCES.md#source-90cef3ce658a76d31a39) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hitsuyou_ga_aru. Isi yang ditinjau: このバスでは、切符を見せる必要があります。 |
| [kotobahub:lesson_content_blocks:cc5b29f5-b27a-5f5e-9a44-e710117e6d9c:id](../SOURCES.md#source-7b7218104e1f62dd9b04) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_hitsuyou_ga_aru. Isi yang ditinjau: このバスでは、切符を見せる必要があります。 |
| [kotobahub:lesson_content_blocks:ed17ecbc-63c9-580f-9ed6-f3069c1c8a7e:en](../SOURCES.md#source-c22b69f9cb29ec12c398) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_ikenai: Start with the negative verb, remove its final い, and add ければいけない: 食べない → 食べなければいけない. This means "must eat" or "have to eat". The whole expression is an obligation to do the action, not an instruction to avoid it. For irregular verbs, use しなければいけない and こなければいけない. In casual speech, なければ can shorten to なきゃ; the full form keeps the obligation ending explicit. 毎日、薬を飲まなければいけません。 Change the final obligation ending to polite いけません. 毎日、薬を飲まなければいけない。 The full plain ending is いけない. |
| [kotobahub:lesson_content_blocks:ed17ecbc-63c9-580f-9ed6-f3069c1c8a7e:id](../SOURCES.md#source-6be03a788c00b4d7a608) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_nakereba_ikenai: Start with the negative verb, remove its final い, and add ければいけない: 食べない → 食べなければいけない. This means "must eat" or "have to eat". The whole expression is an obligation to do the action, not an instruction to avoid it. For irregular verbs, use しなければいけない and こなければいけない. In casual speech, なければ can shorten to なきゃ; the full form keeps the obligation ending explicit. 毎日、薬を飲まなければいけません。 Change the final obligation ending to polite いけません. 毎日、薬を飲まなければいけない。 The full plain ending is いけない. |
| [kotobahub:lesson_content_blocks:fe950a3c-eb8b-5e21-ab31-8baf2aad1226:en](../SOURCES.md#source-5efe71fa97eb2e296907) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 昨日は、紙に名前を書かなければならなかった。 |
| [kotobahub:lesson_content_blocks:fe950a3c-eb8b-5e21-ab31-8baf2aad1226:id](../SOURCES.md#source-cf2d809df8a8adbc066b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_nakereba_naranai. Isi yang ditinjau: 昨日は、紙に名前を書かなければならなかった。 |
| [kotobahub:skills:26c9bbef-6434-5b94-a888-3fa4ea856f80:en](../SOURCES.md#source-6780d081c6b6d7baa25b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hitsuyou GA Aru: Express a need to do an action using a dictionary-form verb plus 必要がある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:26c9bbef-6434-5b94-a888-3fa4ea856f80:id](../SOURCES.md#source-974b8e2e40f37364f131) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_hitsuyou_ga_aru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Hitsuyou GA Aru: Express a need to do an action using a dictionary-form verb plus 必要がある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5e035aeb-3966-5573-96dd-60ceedcd52ab:en](../SOURCES.md#source-29d1961825d976b0d4cb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nai TO: Express an obligation with a negative verb plus といけない, often shortened to と when the obligation is understood.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:5e035aeb-3966-5573-96dd-60ceedcd52ab:id](../SOURCES.md#source-f6af33a4f97e3f4fc5ed) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nai_to, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nai TO: Express an obligation with a negative verb plus といけない, often shortened to と when the obligation is understood.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a79f54c6-6437-5279-800f-a950329ec6d4:en](../SOURCES.md#source-a5f9d5679a040202de1c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Ikenai: Express that an action must be done, using a negative verb changed to なければ followed by いけない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:a79f54c6-6437-5279-800f-a950329ec6d4:id](../SOURCES.md#source-4ea5eda72ad8d8ee76eb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_ikenai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Ikenai: Express that an action must be done, using a negative verb changed to なければ followed by いけない.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:en](../SOURCES.md#source-2a9309cbd9b864c7da90) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Naranai: Express an obligation with なければならない, often used in rules and formal writing.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c9428d79-755d-5643-a9ad-7c87ffd89a4c:id](../SOURCES.md#source-8d927bcc4e50f3d14661) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_nakereba_naranai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Nakereba Naranai: Express an obligation with なければならない, often used in rules and formal writing.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-017/018 (v1–v4) juga mengekstrak satu klaim, tetapi tentang are atau kepemilikan no; note ini menyatakan kemampuan/kelemahan pada pola berbeda, bukan contoh yang hanya diganti benda atau nama. Family lesson-family:necessity-prohibition-and-allowance tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-089 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
