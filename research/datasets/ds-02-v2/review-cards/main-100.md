# main-100 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/en.

Family: lesson-family:giving-receiving-core. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

てくれる mendukung kemampuan sudut pandang penerima manfaat; てもらう tetap lemah. Prioritaskan receiving perspective dari snapshot awal.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-giving-receiving-and-favors",
    "catalog": [
      {
        "skillCode": "n4_te_kureru",
        "title": "TE Kureru",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_morau",
        "title": "TE Morau",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_morau"
    ],
    "masteredSkillCodes": [
      "n4_te_kureru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_morau",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-receiving-core",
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
    "requestId": "91000000-0000-4000-8000-000000000200"
  },
  "note": "I can describe someone helping me with te kureru. Retelling it with te morau, I mix up the participants. Practise the receiving perspective first."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "てくれる mendukung kemampuan sudut pandang penerima manfaat; てもらう tetap lemah. Prioritaskan receiving perspective dari snapshot awal.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_te_kureru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

60 sumber dari 6 chunk eligible; 22 gain positif dan 38 gain 0. V1: 4 judgment; v2: 60. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:06c52381-19bd-505d-aa1d-a28ffad9c519:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Contoh Jepang memperagakan n4_te_morau. Isi yang ditinjau: 私は姉に料理を教えてもらいました。

Sumber EN, lesson giving-receiving-core; checksum 2309c089ae7b4a1a671e76c9d644ea500d24f5885336f3e87d5531b0392e53d9. [Katalog sumber](../SOURCES.md#source-e85d10c51a13c0c72964).

```json
{
  "japaneseSentence": "<p>私は姉に料理を教えてもらいました。</p>",
  "translation": "<p>My older sister taught me to cook.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:06c52381-19bd-505d-aa1d-a28ffad9c519:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Contoh Jepang memperagakan n4_te_morau. Isi yang ditinjau: 私は姉に料理を教えてもらいました。

Sumber ID, lesson giving-receiving-core; checksum 8283ace5af571485f4f1d5e19f3b661c32dfe585e36c02333f6d0a33a82b7eaa. [Katalog sumber](../SOURCES.md#source-793dbb314c5dcfc774b2).

```json
{
  "japaneseSentence": "<p>私は姉に料理を教えてもらいました。</p>",
  "translation": "<p>Saya diajari memasak oleh kakak perempuan saya.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0a7c34d6-7bdf-57ba-87ac-62bf0801eca2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 先生が私の弟に漢字を教えてくれました。

Sumber EN, lesson giving-receiving-core; checksum b7ea6e8aac609a36cd440df1ded48b527959e90caef82a258ae53c70d96b4b2f. [Katalog sumber](../SOURCES.md#source-2b765ce1899cf86e2fa0).

```json
{
  "japaneseSentence": "<p>先生が私の弟に漢字を教えてくれました。</p>",
  "translation": "<p>The teacher taught my younger brother kanji.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0a7c34d6-7bdf-57ba-87ac-62bf0801eca2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 先生が私の弟に漢字を教えてくれました。

Sumber ID, lesson giving-receiving-core; checksum 9c19024fd71428d1ca017d3be11ac48d8c4b1ae3570c39ca8b3989c237fb56c3. [Katalog sumber](../SOURCES.md#source-25931d9ea1487b5be5dc).

```json
{
  "japaneseSentence": "<p>先生が私の弟に漢字を教えてくれました。</p>",
  "translation": "<p>Guru mengajari adik laki-laki saya kanji.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:100996f4-c353-5525-945f-465d9559058c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 友達が私に駅への道を教えてくれました。

Sumber EN, lesson giving-receiving-core; checksum 5e2d80e27ab0aea742a1b27b63cd53a7d38bf1b5855415b74b151a2356d0c394. [Katalog sumber](../SOURCES.md#source-86923c45a11e5be5e502).

```json
{
  "japaneseSentence": "<p>友達が私に駅への道を教えてくれました。</p>",
  "translation": "<p>My friend told me the way to the station.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:100996f4-c353-5525-945f-465d9559058c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 友達が私に駅への道を教えてくれました。

Sumber ID, lesson giving-receiving-core; checksum 1c09a7841dce7ca06f9fa1ff31f2b42f76da9d07a616fe1b136c918cc8a04ae5. [Katalog sumber](../SOURCES.md#source-f244b62b3f6b9bbe907d).

```json
{
  "japaneseSentence": "<p>友達が私に駅への道を教えてくれました。</p>",
  "translation": "<p>Teman saya memberi tahu saya jalan menuju stasiun.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:27aaeda7-4e64-57e4-b56f-43a88bd2ec3c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan penerima jasa sebagai subjek dan pelaku tindakan dengan に. Teks Describe the receiver's side: With verb te-form + もらう, the receiver becomes the topic or subject. Mark the person doing the action with に: 私は姉に教えてもらいました. The older sister did the teaching, while the speaker received it. This pattern can describe arranged help or a service too; it does not mean that the help was necessarily unsolicited. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson giving-receiving-core; checksum d5d0d8ba40726355c8cc5b78035f12ddd9777ad8aebbaf41ddcc1b00b0278cf2. [Katalog sumber](../SOURCES.md#source-1fe2dd6d654726fb4ff3).

```json
{
  "body": "<p>With verb te-form + もらう, the receiver becomes the topic or subject. Mark the person doing the action with に: 私は姉に教えてもらいました. The older sister did the teaching, while the speaker received it. This pattern can describe arranged help or a service too; it does not mean that the help was necessarily unsolicited.</p>",
  "title": "Describe the receiver's side"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:27aaeda7-4e64-57e4-b56f-43a88bd2ec3c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Describe the receiver's side. Uraian membahas n4_te_morau. Isi yang ditinjau: With verb te-form + もらう, the receiver becomes the topic or subject. Mark the person doing the action with に: 私は姉に教えてもらいました. The older sister did the teaching, while the speaker received it. This pattern can describe arranged help or a service too; it does not mean that the help was necessarily unsolicited.

Sumber ID, lesson giving-receiving-core; checksum 3d571be719c9fd32301f0eaf6ad338f52c30bf0ba7e2eb13bf0ed5d3058bf449. [Katalog sumber](../SOURCES.md#source-b7276925ec1ba306eb0c).

```json
{
  "body": "<p>Dengan verba bentuk te + もらう, penerima menjadi topik atau subjek. Tandai orang yang melakukan tindakan dengan に: 私は姉に教えてもらいました. Kakak perempuanlah yang mengajar, sedangkan pembicara menerima pengajaran tersebut. Pola ini juga dapat menjelaskan bantuan atau layanan yang sudah diatur; bantuannya tidak harus datang tanpa diminta.</p>",
  "title": "Menjelaskan dari sisi penerima"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4e2e6657-2905-569f-a922-3d6b8eac39dd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru, n4_te_morau: Who gives, and who receives?. Uraian membahas n4_te_ageru, n4_te_kureru, n4_te_morau. Isi yang ditinjau: The same helpful action can be described from different viewpoints. Use てあげる when someone does something for another person, てくれる when someone does something for you or your inner circle, and てもらう when the receiver is the topic or subject. Keep track of who performs the action.

Sumber EN, lesson giving-receiving-core; checksum 701df247596b03fa6771523cf28d15d067f4d4372b86291574f918d25a92fc2f. [Katalog sumber](../SOURCES.md#source-e03da5adb2393799c606).

```json
{
  "body": "<p>The same helpful action can be described from different viewpoints. Use てあげる when someone does something for another person, てくれる when someone does something for you or your inner circle, and てもらう when the receiver is the topic or subject. Keep track of who performs the action.</p>",
  "title": "Who gives, and who receives?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4e2e6657-2905-569f-a922-3d6b8eac39dd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru, n4_te_morau: Who gives, and who receives?. Uraian membahas n4_te_ageru, n4_te_kureru, n4_te_morau. Isi yang ditinjau: The same helpful action can be described from different viewpoints. Use てあげる when someone does something for another person, てくれる when someone does something for you or your inner circle, and てもらう when the receiver is the topic or subject. Keep track of who performs the action.

Sumber ID, lesson giving-receiving-core; checksum c1ac08020bf6ff127724124e10d4a89ceff9f8935ad55e99f5a0dc8892ec4f79. [Katalog sumber](../SOURCES.md#source-441f7665ceef5d4a58ad).

```json
{
  "body": "<p>Tindakan membantu yang sama dapat dijelaskan dari sudut pandang berbeda. Gunakan てあげる ketika seseorang melakukan sesuatu untuk orang lain, てくれる ketika seseorang melakukan sesuatu untukmu atau orang terdekatmu, dan てもらう ketika penerima menjadi topik atau subjek. Perhatikan siapa yang melakukan tindakannya.</p>",
  "title": "Siapa yang memberi dan menerima?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson giving-receiving-core; checksum 9804caafc6c4171a50e39c4d359429bcaff47eb167e5dd27dca3bef5c0a879ec. [Katalog sumber](../SOURCES.md#source-a218dda0aa0a8f26233a).

```json
{
  "skillCode": "n4_te_morau",
  "ALL": "<p>Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Aturan bentuk untuk n4_te_morau: Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.

Sumber ID, lesson giving-receiving-core; checksum da1c246c87f27a51145e778a47c95461837350a4047c871e26d55e0fbc597a66. [Katalog sumber](../SOURCES.md#source-295bf46b7eab651d8d82).

```json
{
  "skillCode": "n4_te_morau",
  "ALL": "<p>Penerima + は／が + pelaku + に + verba bentuk te + もらう. 教える → 教えてもらう; bentuk lampau sopan: 教えてもらいました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a1f6b7dd-91df-5104-9de9-2cdf103fb9dc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 姉が私に料理を教えてくれました。

Sumber EN, lesson giving-receiving-core; checksum f43c1a6d83db54bb8c44c8871530854ec3a6b3027885109805a1c81365ae7752. [Katalog sumber](../SOURCES.md#source-b5a09d1c86e38e2c8a78).

```json
{
  "japaneseSentence": "<p>姉が私に料理を教えてくれました。</p>",
  "translation": "<p>My older sister taught me to cook.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a1f6b7dd-91df-5104-9de9-2cdf103fb9dc:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 姉が私に料理を教えてくれました。

Sumber ID, lesson giving-receiving-core; checksum 5af1213062bf984491f851d0e3d732b39c8da1c84ff77b70e2591f97019d628a. [Katalog sumber](../SOURCES.md#source-0d1dc453ee6204835aa4).

```json
{
  "japaneseSentence": "<p>姉が私に料理を教えてくれました。</p>",
  "translation": "<p>Kakak perempuan saya mengajari saya memasak.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson giving-receiving-core; checksum 71b93cea935f2c39268c41cd6bbfef2e923516aaab8e511410c505ded8c6692d. [Katalog sumber](../SOURCES.md#source-aa65819170ef49ccffb2).

```json
{
  "skillCode": "n4_te_kureru",
  "ALL": "<p>Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Aturan bentuk untuk n4_te_kureru: Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.

Sumber ID, lesson giving-receiving-core; checksum 17ed3e886618fefc2483a51188594f8d40ee82ad1c25947b10002a9998bc4e95. [Katalog sumber](../SOURCES.md#source-45b6bf47f0354218413e).

```json
{
  "skillCode": "n4_te_kureru",
  "ALL": "<p>Pelaku + が／は + verba bentuk te + くれる. Penerima manfaatnya adalah pembicara atau orang terdekatnya. Bentuk lampau sopan: くれました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fcbeaf28-f1a2-5ae3-8f1e-8a424577891b:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan penolong tetap sebagai subjek dan manfaat tindakan bagi penutur/kelompok dekat. Teks Someone does something for us: Verb te-form + くれる presents an action as something done for the speaker or someone in the speaker's inner circle. The helper is still the subject. In 友達が教えてくれた, the friend did the teaching; the speaker received the help. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson giving-receiving-core; checksum 9f2ce1c5df833620bc16e6eb8e55ede840ded0accfe8c5fe9afbb3c4431ce9e5. [Katalog sumber](../SOURCES.md#source-61beb6789c3c0c049125).

```json
{
  "body": "<p>Verb te-form + くれる presents an action as something done for the speaker or someone in the speaker's inner circle. The helper is still the subject. In 友達が教えてくれた, the friend did the teaching; the speaker received the help.</p>",
  "title": "Someone does something for us"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fcbeaf28-f1a2-5ae3-8f1e-8a424577891b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Someone does something for us. Uraian membahas n4_te_kureru. Isi yang ditinjau: Verb te-form + くれる presents an action as something done for the speaker or someone in the speaker's inner circle. The helper is still the subject. In 友達が教えてくれた, the friend did the teaching; the speaker received the help.

Sumber ID, lesson giving-receiving-core; checksum 025e7accb82f6e2593b6132861769d255ebe2e8f6d7a2250a563ff681c809f6d. [Katalog sumber](../SOURCES.md#source-398d2a0cf340d5936233).

```json
{
  "body": "<p>Verba bentuk te + くれる menyampaikan tindakan sebagai sesuatu yang dilakukan untuk pembicara atau orang terdekatnya. Orang yang membantu tetap menjadi subjek. Dalam 友達が教えてくれた, temanlah yang mengajar; pembicara menerima bantuan tersebut.</p>",
  "title": "Seseorang melakukan sesuatu untuk kita"
}
```

##### Gain 2: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe someone doing an action for you or someone close to you with the te-form followed by くれる. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson giving-receiving-core; checksum cb90fd6232df74ddf146a92772acadf49084c7e1b22efa0547f47a2a7ad11cd1. [Katalog sumber](../SOURCES.md#source-f72a26106dd18da6b6a1).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Kureru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Kureru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Kureru",
    "description": "Practice the te kureru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe someone doing an action for you or someone close to you with the te-form followed by くれる."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_kureru: Definisi skill TE Kureru: Describe someone doing an action for you or someone close to you with the te-form followed by くれる.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson giving-receiving-core; checksum f60e8c0b02d7e39167298c26a78975fb8ca205f08f70e04c0b2d7a5bb8b5c305. [Katalog sumber](../SOURCES.md#source-cc7de3a80d1b44943343).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Kureru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Kureru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Bantuan untuk Pembicara",
    "description": "Jelaskan tindakan orang lain untuk kamu atau orang dekatmu dengan bentuk te diikuti くれる.",
    "grammar": {
      "meaning": "Jelaskan tindakan orang lain untuk kamu atau orang dekatmu dengan bentuk te diikuti くれる."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe receiving an action or service from someone with the te-form followed by もらう. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson giving-receiving-core; checksum 643e5f72aa5ecd043c67e46ec97bdcd3b0ee5465eba83579e7b9e6513abac9b1. [Katalog sumber](../SOURCES.md#source-df465ad7c39baa0c6b4a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Morau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Morau",
    "description": "Practice the te morau pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe receiving an action or service from someone with the te-form followed by もらう."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_morau: Definisi skill TE Morau: Describe receiving an action or service from someone with the te-form followed by もらう.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson giving-receiving-core; checksum b6397c9b8163b65103bbce983f9efe06efd4312008d4eadf91e9d227c5615ff8. [Katalog sumber](../SOURCES.md#source-c48550eac5605bb0ec14).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Morau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Menerima Bantuan",
    "description": "Jelaskan penerimaan bantuan atau layanan dari seseorang dengan bentuk te diikuti もらう.",
    "grammar": {
      "meaning": "Jelaskan penerimaan bantuan atau layanan dari seseorang dengan bentuk te diikuti もらう."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:412a9529-ebae-5745-994e-89ba4d0355dc:en](../SOURCES.md#source-205914ac10b175b92b5b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 教える: teach or tell. Penjelasan makna/pemakaian kosakata: 教える（おしえる）means to teach or tell someone information. Mark the person with に and what you teach or tell with を. Its te-form is 教えて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:412a9529-ebae-5745-994e-89ba4d0355dc:id](../SOURCES.md#source-bac95e75bf5c2afbf61e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 教える: teach or tell. Penjelasan makna/pemakaian kosakata: 教える（おしえる）means to teach or tell someone information. Mark the person with に and what you teach or tell with を. Its te-form is 教えて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4c1645a2-f9f6-5ae0-b3cf-df1752730de2:en](../SOURCES.md#source-8ad222c1df7f0ce09e05) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 友達の紹介で、この仕事を見つけました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4c1645a2-f9f6-5ae0-b3cf-df1752730de2:id](../SOURCES.md#source-c620bd7ab5c5b394cc6a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 友達の紹介で、この仕事を見つけました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:5c79c56e-5a10-5ab5-bed3-beebc8c927c7:en](../SOURCES.md#source-2445b0631ea5a4037578) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達に自分の傘を貸しました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:5c79c56e-5a10-5ab5-bed3-beebc8c927c7:id](../SOURCES.md#source-6d06a4c85128eec142be) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達に自分の傘を貸しました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6419954d-042a-5761-b032-e178fadabec5:en](../SOURCES.md#source-51be8e816a7f6813f0ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は妹に英語を教えています。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6419954d-042a-5761-b032-e178fadabec5:id](../SOURCES.md#source-ca26e72555ee6e2a610c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は妹に英語を教えています。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7f3af7c6-3ec0-5d38-982d-951b119df713:en](../SOURCES.md#source-a21fc3f9c4f31bf1fefd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達から傘を借りました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7f3af7c6-3ec0-5d38-982d-951b119df713:id](../SOURCES.md#source-1224a91638cc0dca720e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達から傘を借りました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:862f3e8e-7879-5195-a7be-b117a9cf8de9:en](../SOURCES.md#source-e494dc330c65f678cffa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 手伝う: help with an activity. Penjelasan makna/pemakaian kosakata: 手伝う（てつだう）means to help or assist. The activity being helped can take を, as in 引っ越しを手伝う, help with moving. Its te-form is 手伝って. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:862f3e8e-7879-5195-a7be-b117a9cf8de9:id](../SOURCES.md#source-1f0f80fceba145e1be19) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 手伝う: help with an activity. Penjelasan makna/pemakaian kosakata: 手伝う（てつだう）means to help or assist. The activity being helped can take を, as in 引っ越しを手伝う, help with moving. Its te-form is 手伝って. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b7256cee-e36d-554c-9c23-dec98b4527d4:en](../SOURCES.md#source-0b096b041af303096f72) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Doing something for another person. Uraian membahas n4_te_ageru. Isi yang ditinjau: Verb te-form + あげる describes doing something for someone else. The person performing the action remains the subject; に can mark the person receiving the benefit. Mentioning that you are doing someone a favor can sound patronizing, so てあげる is not automatically polite, especially when speaking to someone of higher status. |
| [kotobahub:lesson_content_blocks:b7256cee-e36d-554c-9c23-dec98b4527d4:id](../SOURCES.md#source-58c4520729a2054ab127) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Doing something for another person. Uraian membahas n4_te_ageru. Isi yang ditinjau: Verb te-form + あげる describes doing something for someone else. The person performing the action remains the subject; に can mark the person receiving the benefit. Mentioning that you are doing someone a favor can sound patronizing, so てあげる is not automatically polite, especially when speaking to someone of higher status. |
| [kotobahub:lesson_content_blocks:b8545774-9a90-5452-94a0-2b658f3208ba:en](../SOURCES.md#source-12cbb1290bb65f370d77) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 貸す: lend something to someone. Penjelasan makna/pemakaian kosakata: 貸す（かす）means to lend: you let another person use something temporarily. Mark the borrower with に and the item with を. Its te-form is 貸して. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b8545774-9a90-5452-94a0-2b658f3208ba:id](../SOURCES.md#source-114d3877be762f74c4bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 貸す: lend something to someone. Penjelasan makna/pemakaian kosakata: 貸す（かす）means to lend: you let another person use something temporarily. Mark the borrower with に and the item with を. Its te-form is 貸して. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bbde22f3-1ee0-594f-a159-c206ed2f1304:en](../SOURCES.md#source-bbe0e1a4d825cbe7d710) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_ageru. Isi yang ditinjau: 私は妹に漢字の読み方を教えてあげました。 |
| [kotobahub:lesson_content_blocks:bbde22f3-1ee0-594f-a159-c206ed2f1304:id](../SOURCES.md#source-23f90602b97d863017ad) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_ageru. Isi yang ditinjau: 私は妹に漢字の読み方を教えてあげました。 |
| [kotobahub:lesson_content_blocks:c4731bdd-c43c-5d42-8c03-f46946825a96:en](../SOURCES.md#source-d8c39314fb3d4344fdf0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 借りる: borrow something. Penjelasan makna/pemakaian kosakata: 借りる（かりる）means to borrow: you receive something for temporary use. The lender can be marked with に or から. Unlike 貸す, this word describes the borrower's side. Its te-form is 借りて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c4731bdd-c43c-5d42-8c03-f46946825a96:id](../SOURCES.md#source-51447f36eec91ca0fd1a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 借りる: borrow something. Penjelasan makna/pemakaian kosakata: 借りる（かりる）means to borrow: you receive something for temporary use. The lender can be marked with に or から. Unlike 貸す, this word describes the borrower's side. Its te-form is 借りて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c7706e15-c0f6-5452-9589-9e244147fb66:en](../SOURCES.md#source-0aa4e1bd18c025d75a6f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 紹介: an introduction or referral. Penjelasan makna/pemakaian kosakata: 紹介（しょうかい）is a noun meaning an introduction or referral. 友達の紹介で means through a friend's introduction or referral. Adding する makes the action 紹介する, to introduce. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c7706e15-c0f6-5452-9589-9e244147fb66:id](../SOURCES.md#source-8dae99eaa8e789b58c21) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 紹介: an introduction or referral. Penjelasan makna/pemakaian kosakata: 紹介（しょうかい）is a noun meaning an introduction or referral. 友達の紹介で means through a friend's introduction or referral. Adding する makes the action 紹介する, to introduce. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ece5c428-b943-5aba-968d-714a6afa43c6:en](../SOURCES.md#source-05573389717b9820af82) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 週末は父の引っ越しを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ece5c428-b943-5aba-968d-714a6afa43c6:id](../SOURCES.md#source-818484770231a36287b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 週末は父の引っ越しを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:f03feb04-013d-5e2a-94ed-337a07c773a0:en](../SOURCES.md#source-192928f35ea92879a9e2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_ageru: Doer + が／は + receiver + に + verb te-form + あげる. 手伝う → 手伝ってあげる; polite: 手伝ってあげます. |
| [kotobahub:lesson_content_blocks:f03feb04-013d-5e2a-94ed-337a07c773a0:id](../SOURCES.md#source-51cfcdfbde432b582bc8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_ageru: Doer + が／は + receiver + に + verb te-form + あげる. 手伝う → 手伝ってあげる; polite: 手伝ってあげます. |
| [kotobahub:skills:64032470-333e-5171-8cbb-27311e710006:en](../SOURCES.md#source-3fb5f30cb030a7f9921c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_oshieru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教える: to teach; to instruct; to tell. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:64032470-333e-5171-8cbb-27311e710006:id](../SOURCES.md#source-4ce20a0e5726044e1fd4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_oshieru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教える: to teach; to instruct; to tell. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78f4a2ea-6169-5699-bb66-4c558402ff93:en](../SOURCES.md#source-a880b85b2cf500ad0e73) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kariru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 借りる: to borrow; to rent; to hire. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78f4a2ea-6169-5699-bb66-4c558402ff93:id](../SOURCES.md#source-af830565fb15e03e07ff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kariru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 借りる: to borrow; to rent; to hire. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c5fbf174-5156-5530-ba94-8fc2e2171ec2:en](../SOURCES.md#source-a134bb9c8c3b673a91ff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Ageru: Describe doing an action for another person with the te-form followed by あげる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c5fbf174-5156-5530-ba94-8fc2e2171ec2:id](../SOURCES.md#source-886fed6714b5e36cbd84) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Ageru: Describe doing an action for another person with the te-form followed by あげる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cf8cfef1-8f67-5914-9937-7655706a6731:en](../SOURCES.md#source-4693d69b27692667d147) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_shoukaisuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 紹介: introduction; presentation; referral. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cf8cfef1-8f67-5914-9937-7655706a6731:id](../SOURCES.md#source-1ab6c10b2684978fd7ff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_shoukaisuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 紹介: introduction; presentation; referral. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d722fcc5-de4b-58cf-ba10-74b6f427ee41:en](../SOURCES.md#source-64b04bf8d4bbe14ed1b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貸す: to lend; to loan; to rent out. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d722fcc5-de4b-58cf-ba10-74b6f427ee41:id](../SOURCES.md#source-66b3b20d6330f819fc20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貸す: to lend; to loan; to rent out. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e3856384-60ed-53fe-adf7-77b91dcc260d:en](../SOURCES.md#source-769bb45544a6a791c9ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e3856384-60ed-53fe-adf7-77b91dcc260d:id](../SOURCES.md#source-6038f25243fdbb2b67a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-giving-receiving-and-favors",
    "catalog": [
      {
        "skillCode": "n4_te_kureru",
        "title": "TE Kureru",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_te_morau",
        "title": "TE Morau",
        "lessonSlug": "giving-receiving-core",
        "unitSlug": "n4-giving-receiving-and-favors",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_te_morau"
    ],
    "masteredSkillCodes": [
      "n4_te_kureru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_te_morau",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "giving-receiving-core",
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
    "requestId": "91000000-0000-4000-8000-000000000201"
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
    "てくれる mendukung kemampuan sudut pandang penerima manfaat; てもらう tetap lemah. Prioritaskan receiving perspective dari snapshot awal.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "giving-receiving-core"
    ],
    "target_skill_codes": [
      "n4_te_morau"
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

60 sumber dari 6 chunk eligible; 22 gain positif dan 38 gain 0. V1: 4 judgment; v2: 60. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:06c52381-19bd-505d-aa1d-a28ffad9c519:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Contoh Jepang memperagakan n4_te_morau. Isi yang ditinjau: 私は姉に料理を教えてもらいました。

Sumber EN, lesson giving-receiving-core; checksum 2309c089ae7b4a1a671e76c9d644ea500d24f5885336f3e87d5531b0392e53d9. [Katalog sumber](../SOURCES.md#source-e85d10c51a13c0c72964).

```json
{
  "japaneseSentence": "<p>私は姉に料理を教えてもらいました。</p>",
  "translation": "<p>My older sister taught me to cook.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:06c52381-19bd-505d-aa1d-a28ffad9c519:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Contoh Jepang memperagakan n4_te_morau. Isi yang ditinjau: 私は姉に料理を教えてもらいました。

Sumber ID, lesson giving-receiving-core; checksum 8283ace5af571485f4f1d5e19f3b661c32dfe585e36c02333f6d0a33a82b7eaa. [Katalog sumber](../SOURCES.md#source-793dbb314c5dcfc774b2).

```json
{
  "japaneseSentence": "<p>私は姉に料理を教えてもらいました。</p>",
  "translation": "<p>Saya diajari memasak oleh kakak perempuan saya.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0a7c34d6-7bdf-57ba-87ac-62bf0801eca2:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 先生が私の弟に漢字を教えてくれました。

Sumber EN, lesson giving-receiving-core; checksum b7ea6e8aac609a36cd440df1ded48b527959e90caef82a258ae53c70d96b4b2f. [Katalog sumber](../SOURCES.md#source-2b765ce1899cf86e2fa0).

```json
{
  "japaneseSentence": "<p>先生が私の弟に漢字を教えてくれました。</p>",
  "translation": "<p>The teacher taught my younger brother kanji.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:0a7c34d6-7bdf-57ba-87ac-62bf0801eca2:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 先生が私の弟に漢字を教えてくれました。

Sumber ID, lesson giving-receiving-core; checksum 9c19024fd71428d1ca017d3be11ac48d8c4b1ae3570c39ca8b3989c237fb56c3. [Katalog sumber](../SOURCES.md#source-25931d9ea1487b5be5dc).

```json
{
  "japaneseSentence": "<p>先生が私の弟に漢字を教えてくれました。</p>",
  "translation": "<p>Guru mengajari adik laki-laki saya kanji.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:100996f4-c353-5525-945f-465d9559058c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 友達が私に駅への道を教えてくれました。

Sumber EN, lesson giving-receiving-core; checksum 5e2d80e27ab0aea742a1b27b63cd53a7d38bf1b5855415b74b151a2356d0c394. [Katalog sumber](../SOURCES.md#source-86923c45a11e5be5e502).

```json
{
  "japaneseSentence": "<p>友達が私に駅への道を教えてくれました。</p>",
  "translation": "<p>My friend told me the way to the station.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:100996f4-c353-5525-945f-465d9559058c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 友達が私に駅への道を教えてくれました。

Sumber ID, lesson giving-receiving-core; checksum 1c09a7841dce7ca06f9fa1ff31f2b42f76da9d07a616fe1b136c918cc8a04ae5. [Katalog sumber](../SOURCES.md#source-f244b62b3f6b9bbe907d).

```json
{
  "japaneseSentence": "<p>友達が私に駅への道を教えてくれました。</p>",
  "translation": "<p>Teman saya memberi tahu saya jalan menuju stasiun.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:27aaeda7-4e64-57e4-b56f-43a88bd2ec3c:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan penerima jasa sebagai subjek dan pelaku tindakan dengan に. Teks Describe the receiver's side: With verb te-form + もらう, the receiver becomes the topic or subject. Mark the person doing the action with に: 私は姉に教えてもらいました. The older sister did the teaching, while the speaker received it. This pattern can describe arranged help or a service too; it does not mean that the help was necessarily unsolicited. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson giving-receiving-core; checksum d5d0d8ba40726355c8cc5b78035f12ddd9777ad8aebbaf41ddcc1b00b0278cf2. [Katalog sumber](../SOURCES.md#source-1fe2dd6d654726fb4ff3).

```json
{
  "body": "<p>With verb te-form + もらう, the receiver becomes the topic or subject. Mark the person doing the action with に: 私は姉に教えてもらいました. The older sister did the teaching, while the speaker received it. This pattern can describe arranged help or a service too; it does not mean that the help was necessarily unsolicited.</p>",
  "title": "Describe the receiver's side"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:27aaeda7-4e64-57e4-b56f-43a88bd2ec3c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Describe the receiver's side. Uraian membahas n4_te_morau. Isi yang ditinjau: With verb te-form + もらう, the receiver becomes the topic or subject. Mark the person doing the action with に: 私は姉に教えてもらいました. The older sister did the teaching, while the speaker received it. This pattern can describe arranged help or a service too; it does not mean that the help was necessarily unsolicited.

Sumber ID, lesson giving-receiving-core; checksum 3d571be719c9fd32301f0eaf6ad338f52c30bf0ba7e2eb13bf0ed5d3058bf449. [Katalog sumber](../SOURCES.md#source-b7276925ec1ba306eb0c).

```json
{
  "body": "<p>Dengan verba bentuk te + もらう, penerima menjadi topik atau subjek. Tandai orang yang melakukan tindakan dengan に: 私は姉に教えてもらいました. Kakak perempuanlah yang mengajar, sedangkan pembicara menerima pengajaran tersebut. Pola ini juga dapat menjelaskan bantuan atau layanan yang sudah diatur; bantuannya tidak harus datang tanpa diminta.</p>",
  "title": "Menjelaskan dari sisi penerima"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4e2e6657-2905-569f-a922-3d6b8eac39dd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru, n4_te_morau: Who gives, and who receives?. Uraian membahas n4_te_ageru, n4_te_kureru, n4_te_morau. Isi yang ditinjau: The same helpful action can be described from different viewpoints. Use てあげる when someone does something for another person, てくれる when someone does something for you or your inner circle, and てもらう when the receiver is the topic or subject. Keep track of who performs the action.

Sumber EN, lesson giving-receiving-core; checksum 701df247596b03fa6771523cf28d15d067f4d4372b86291574f918d25a92fc2f. [Katalog sumber](../SOURCES.md#source-e03da5adb2393799c606).

```json
{
  "body": "<p>The same helpful action can be described from different viewpoints. Use てあげる when someone does something for another person, てくれる when someone does something for you or your inner circle, and てもらう when the receiver is the topic or subject. Keep track of who performs the action.</p>",
  "title": "Who gives, and who receives?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4e2e6657-2905-569f-a922-3d6b8eac39dd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru, n4_te_morau: Who gives, and who receives?. Uraian membahas n4_te_ageru, n4_te_kureru, n4_te_morau. Isi yang ditinjau: The same helpful action can be described from different viewpoints. Use てあげる when someone does something for another person, てくれる when someone does something for you or your inner circle, and てもらう when the receiver is the topic or subject. Keep track of who performs the action.

Sumber ID, lesson giving-receiving-core; checksum c1ac08020bf6ff127724124e10d4a89ceff9f8935ad55e99f5a0dc8892ec4f79. [Katalog sumber](../SOURCES.md#source-441f7665ceef5d4a58ad).

```json
{
  "body": "<p>Tindakan membantu yang sama dapat dijelaskan dari sudut pandang berbeda. Gunakan てあげる ketika seseorang melakukan sesuatu untuk orang lain, てくれる ketika seseorang melakukan sesuatu untukmu atau orang terdekatmu, dan てもらう ketika penerima menjadi topik atau subjek. Perhatikan siapa yang melakukan tindakannya.</p>",
  "title": "Siapa yang memberi dan menerima?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson giving-receiving-core; checksum 9804caafc6c4171a50e39c4d359429bcaff47eb167e5dd27dca3bef5c0a879ec. [Katalog sumber](../SOURCES.md#source-a218dda0aa0a8f26233a).

```json
{
  "skillCode": "n4_te_morau",
  "ALL": "<p>Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:5aed1a37-93a7-500b-a6d1-57cf6f6f3cae:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_morau: Aturan bentuk untuk n4_te_morau: Receiver + は／が + doer + に + verb te-form + もらう. 教える → 教えてもらう; polite past: 教えてもらいました.

Sumber ID, lesson giving-receiving-core; checksum da1c246c87f27a51145e778a47c95461837350a4047c871e26d55e0fbc597a66. [Katalog sumber](../SOURCES.md#source-295bf46b7eab651d8d82).

```json
{
  "skillCode": "n4_te_morau",
  "ALL": "<p>Penerima + は／が + pelaku + に + verba bentuk te + もらう. 教える → 教えてもらう; bentuk lampau sopan: 教えてもらいました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a1f6b7dd-91df-5104-9de9-2cdf103fb9dc:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 姉が私に料理を教えてくれました。

Sumber EN, lesson giving-receiving-core; checksum f43c1a6d83db54bb8c44c8871530854ec3a6b3027885109805a1c81365ae7752. [Katalog sumber](../SOURCES.md#source-b5a09d1c86e38e2c8a78).

```json
{
  "japaneseSentence": "<p>姉が私に料理を教えてくれました。</p>",
  "translation": "<p>My older sister taught me to cook.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a1f6b7dd-91df-5104-9de9-2cdf103fb9dc:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Contoh Jepang memperagakan n4_te_kureru. Isi yang ditinjau: 姉が私に料理を教えてくれました。

Sumber ID, lesson giving-receiving-core; checksum 5af1213062bf984491f851d0e3d732b39c8da1c84ff77b70e2591f97019d628a. [Katalog sumber](../SOURCES.md#source-0d1dc453ee6204835aa4).

```json
{
  "japaneseSentence": "<p>姉が私に料理を教えてくれました。</p>",
  "translation": "<p>Kakak perempuan saya mengajari saya memasak.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson giving-receiving-core; checksum 71b93cea935f2c39268c41cd6bbfef2e923516aaab8e511410c505ded8c6692d. [Katalog sumber](../SOURCES.md#source-aa65819170ef49ccffb2).

```json
{
  "skillCode": "n4_te_kureru",
  "ALL": "<p>Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a4842758-6422-5ab9-ba85-4c2517635eb7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Aturan bentuk untuk n4_te_kureru: Doer + が／は + verb te-form + くれる. The beneficiary is the speaker or the speaker's inner circle. Polite past: くれました.

Sumber ID, lesson giving-receiving-core; checksum 17ed3e886618fefc2483a51188594f8d40ee82ad1c25947b10002a9998bc4e95. [Katalog sumber](../SOURCES.md#source-45b6bf47f0354218413e).

```json
{
  "skillCode": "n4_te_kureru",
  "ALL": "<p>Pelaku + が／は + verba bentuk te + くれる. Penerima manfaatnya adalah pembicara atau orang terdekatnya. Bentuk lampau sopan: くれました.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fcbeaf28-f1a2-5ae3-8f1e-8a424577891b:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan penolong tetap sebagai subjek dan manfaat tindakan bagi penutur/kelompok dekat. Teks Someone does something for us: Verb te-form + くれる presents an action as something done for the speaker or someone in the speaker's inner circle. The helper is still the subject. In 友達が教えてくれた, the friend did the teaching; the speaker received the help. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson giving-receiving-core; checksum 9f2ce1c5df833620bc16e6eb8e55ede840ded0accfe8c5fe9afbb3c4431ce9e5. [Katalog sumber](../SOURCES.md#source-61beb6789c3c0c049125).

```json
{
  "body": "<p>Verb te-form + くれる presents an action as something done for the speaker or someone in the speaker's inner circle. The helper is still the subject. In 友達が教えてくれた, the friend did the teaching; the speaker received the help.</p>",
  "title": "Someone does something for us"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fcbeaf28-f1a2-5ae3-8f1e-8a424577891b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_te_kureru: Someone does something for us. Uraian membahas n4_te_kureru. Isi yang ditinjau: Verb te-form + くれる presents an action as something done for the speaker or someone in the speaker's inner circle. The helper is still the subject. In 友達が教えてくれた, the friend did the teaching; the speaker received the help.

Sumber ID, lesson giving-receiving-core; checksum 025e7accb82f6e2593b6132861769d255ebe2e8f6d7a2250a563ff681c809f6d. [Katalog sumber](../SOURCES.md#source-398d2a0cf340d5936233).

```json
{
  "body": "<p>Verba bentuk te + くれる menyampaikan tindakan sebagai sesuatu yang dilakukan untuk pembicara atau orang terdekatnya. Orang yang membantu tetap menjadi subjek. Dalam 友達が教えてくれた, temanlah yang mengajar; pembicara menerima bantuan tersebut.</p>",
  "title": "Seseorang melakukan sesuatu untuk kita"
}
```

##### Gain 1: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Describe someone doing an action for you or someone close to you with the te-form followed by くれる. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson giving-receiving-core; checksum cb90fd6232df74ddf146a92772acadf49084c7e1b22efa0547f47a2a7ad11cd1. [Katalog sumber](../SOURCES.md#source-f72a26106dd18da6b6a1).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Kureru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Kureru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Kureru",
    "description": "Practice the te kureru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe someone doing an action for you or someone close to you with the te-form followed by くれる."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:0a515485-7979-5a1d-b651-d3b9a057202d:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_te_kureru menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill TE Kureru: Describe someone doing an action for you or someone close to you with the te-form followed by くれる.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson giving-receiving-core; checksum f60e8c0b02d7e39167298c26a78975fb8ca205f08f70e04c0b2d7a5bb8b5c305. [Katalog sumber](../SOURCES.md#source-cc7de3a80d1b44943343).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Kureru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Kureru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Bantuan untuk Pembicara",
    "description": "Jelaskan tindakan orang lain untuk kamu atau orang dekatmu dengan bentuk te diikuti くれる.",
    "grammar": {
      "meaning": "Jelaskan tindakan orang lain untuk kamu atau orang dekatmu dengan bentuk te diikuti くれる."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe receiving an action or service from someone with the te-form followed by もらう. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson giving-receiving-core; checksum 643e5f72aa5ecd043c67e46ec97bdcd3b0ee5465eba83579e7b9e6513abac9b1. [Katalog sumber](../SOURCES.md#source-df465ad7c39baa0c6b4a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Morau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "TE Morau",
    "description": "Practice the te morau pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe receiving an action or service from someone with the te-form followed by もらう."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:13635e2c-8d26-5910-aa27-d3855a47e9ed:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_te_morau: Definisi skill TE Morau: Describe receiving an action or service from someone with the te-form followed by もらう.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson giving-receiving-core; checksum b6397c9b8163b65103bbce983f9efe06efd4312008d4eadf91e9d227c5615ff8. [Katalog sumber](../SOURCES.md#source-c48550eac5605bb0ec14).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "TE Morau",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "TE Morau"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Menerima Bantuan",
    "description": "Jelaskan penerimaan bantuan atau layanan dari seseorang dengan bentuk te diikuti もらう.",
    "grammar": {
      "meaning": "Jelaskan penerimaan bantuan atau layanan dari seseorang dengan bentuk te diikuti もらう."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:412a9529-ebae-5745-994e-89ba4d0355dc:en](../SOURCES.md#source-205914ac10b175b92b5b) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 教える: teach or tell. Penjelasan makna/pemakaian kosakata: 教える（おしえる）means to teach or tell someone information. Mark the person with に and what you teach or tell with を. Its te-form is 教えて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:412a9529-ebae-5745-994e-89ba4d0355dc:id](../SOURCES.md#source-bac95e75bf5c2afbf61e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 教える: teach or tell. Penjelasan makna/pemakaian kosakata: 教える（おしえる）means to teach or tell someone information. Mark the person with に and what you teach or tell with を. Its te-form is 教えて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4c1645a2-f9f6-5ae0-b3cf-df1752730de2:en](../SOURCES.md#source-8ad222c1df7f0ce09e05) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 友達の紹介で、この仕事を見つけました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:4c1645a2-f9f6-5ae0-b3cf-df1752730de2:id](../SOURCES.md#source-c620bd7ab5c5b394cc6a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 友達の紹介で、この仕事を見つけました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:5c79c56e-5a10-5ab5-bed3-beebc8c927c7:en](../SOURCES.md#source-2445b0631ea5a4037578) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達に自分の傘を貸しました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:5c79c56e-5a10-5ab5-bed3-beebc8c927c7:id](../SOURCES.md#source-6d06a4c85128eec142be) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達に自分の傘を貸しました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6419954d-042a-5761-b032-e178fadabec5:en](../SOURCES.md#source-51be8e816a7f6813f0ca) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は妹に英語を教えています。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:6419954d-042a-5761-b032-e178fadabec5:id](../SOURCES.md#source-ca26e72555ee6e2a610c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は妹に英語を教えています。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7f3af7c6-3ec0-5d38-982d-951b119df713:en](../SOURCES.md#source-a21fc3f9c4f31bf1fefd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達から傘を借りました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:7f3af7c6-3ec0-5d38-982d-951b119df713:id](../SOURCES.md#source-1224a91638cc0dca720e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 私は友達から傘を借りました。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:862f3e8e-7879-5195-a7be-b117a9cf8de9:en](../SOURCES.md#source-e494dc330c65f678cffa) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 手伝う: help with an activity. Penjelasan makna/pemakaian kosakata: 手伝う（てつだう）means to help or assist. The activity being helped can take を, as in 引っ越しを手伝う, help with moving. Its te-form is 手伝って. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:862f3e8e-7879-5195-a7be-b117a9cf8de9:id](../SOURCES.md#source-1f0f80fceba145e1be19) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 手伝う: help with an activity. Penjelasan makna/pemakaian kosakata: 手伝う（てつだう）means to help or assist. The activity being helped can take を, as in 引っ越しを手伝う, help with moving. Its te-form is 手伝って. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b7256cee-e36d-554c-9c23-dec98b4527d4:en](../SOURCES.md#source-0b096b041af303096f72) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Doing something for another person. Uraian membahas n4_te_ageru. Isi yang ditinjau: Verb te-form + あげる describes doing something for someone else. The person performing the action remains the subject; に can mark the person receiving the benefit. Mentioning that you are doing someone a favor can sound patronizing, so てあげる is not automatically polite, especially when speaking to someone of higher status. |
| [kotobahub:lesson_content_blocks:b7256cee-e36d-554c-9c23-dec98b4527d4:id](../SOURCES.md#source-58c4520729a2054ab127) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Doing something for another person. Uraian membahas n4_te_ageru. Isi yang ditinjau: Verb te-form + あげる describes doing something for someone else. The person performing the action remains the subject; に can mark the person receiving the benefit. Mentioning that you are doing someone a favor can sound patronizing, so てあげる is not automatically polite, especially when speaking to someone of higher status. |
| [kotobahub:lesson_content_blocks:b8545774-9a90-5452-94a0-2b658f3208ba:en](../SOURCES.md#source-12cbb1290bb65f370d77) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 貸す: lend something to someone. Penjelasan makna/pemakaian kosakata: 貸す（かす）means to lend: you let another person use something temporarily. Mark the borrower with に and the item with を. Its te-form is 貸して. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:b8545774-9a90-5452-94a0-2b658f3208ba:id](../SOURCES.md#source-114d3877be762f74c4bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 貸す: lend something to someone. Penjelasan makna/pemakaian kosakata: 貸す（かす）means to lend: you let another person use something temporarily. Mark the borrower with に and the item with を. Its te-form is 貸して. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:bbde22f3-1ee0-594f-a159-c206ed2f1304:en](../SOURCES.md#source-bbe0e1a4d825cbe7d710) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_ageru. Isi yang ditinjau: 私は妹に漢字の読み方を教えてあげました。 |
| [kotobahub:lesson_content_blocks:bbde22f3-1ee0-594f-a159-c206ed2f1304:id](../SOURCES.md#source-23f90602b97d863017ad) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_te_ageru. Isi yang ditinjau: 私は妹に漢字の読み方を教えてあげました。 |
| [kotobahub:lesson_content_blocks:c4731bdd-c43c-5d42-8c03-f46946825a96:en](../SOURCES.md#source-d8c39314fb3d4344fdf0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 借りる: borrow something. Penjelasan makna/pemakaian kosakata: 借りる（かりる）means to borrow: you receive something for temporary use. The lender can be marked with に or から. Unlike 貸す, this word describes the borrower's side. Its te-form is 借りて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c4731bdd-c43c-5d42-8c03-f46946825a96:id](../SOURCES.md#source-51447f36eec91ca0fd1a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 借りる: borrow something. Penjelasan makna/pemakaian kosakata: 借りる（かりる）means to borrow: you receive something for temporary use. The lender can be marked with に or から. Unlike 貸す, this word describes the borrower's side. Its te-form is 借りて. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c7706e15-c0f6-5452-9589-9e244147fb66:en](../SOURCES.md#source-0aa4e1bd18c025d75a6f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 紹介: an introduction or referral. Penjelasan makna/pemakaian kosakata: 紹介（しょうかい）is a noun meaning an introduction or referral. 友達の紹介で means through a friend's introduction or referral. Adding する makes the action 紹介する, to introduce. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:c7706e15-c0f6-5452-9589-9e244147fb66:id](../SOURCES.md#source-8dae99eaa8e789b58c21) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: 紹介: an introduction or referral. Penjelasan makna/pemakaian kosakata: 紹介（しょうかい）is a noun meaning an introduction or referral. 友達の紹介で means through a friend's introduction or referral. Adding する makes the action 紹介する, to introduce. Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ece5c428-b943-5aba-968d-714a6afa43c6:en](../SOURCES.md#source-05573389717b9820af82) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 週末は父の引っ越しを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:ece5c428-b943-5aba-968d-714a6afa43c6:id](../SOURCES.md#source-818484770231a36287b5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas lexical, bukan fungsi skill yang diperlukan pada operasi ini: Contoh pemakaian kosakata: 週末は父の引っ越しを手伝います。 Cakupan grammar target tidak ditetapkan dari metadata lesson. |
| [kotobahub:lesson_content_blocks:f03feb04-013d-5e2a-94ed-337a07c773a0:en](../SOURCES.md#source-192928f35ea92879a9e2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_ageru: Doer + が／は + receiver + に + verb te-form + あげる. 手伝う → 手伝ってあげる; polite: 手伝ってあげます. |
| [kotobahub:lesson_content_blocks:f03feb04-013d-5e2a-94ed-337a07c773a0:id](../SOURCES.md#source-51cfcdfbde432b582bc8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_te_ageru: Doer + が／は + receiver + に + verb te-form + あげる. 手伝う → 手伝ってあげる; polite: 手伝ってあげます. |
| [kotobahub:skills:64032470-333e-5171-8cbb-27311e710006:en](../SOURCES.md#source-3fb5f30cb030a7f9921c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_oshieru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教える: to teach; to instruct; to tell. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:64032470-333e-5171-8cbb-27311e710006:id](../SOURCES.md#source-4ce20a0e5726044e1fd4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_oshieru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 教える: to teach; to instruct; to tell. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78f4a2ea-6169-5699-bb66-4c558402ff93:en](../SOURCES.md#source-a880b85b2cf500ad0e73) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kariru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 借りる: to borrow; to rent; to hire. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:78f4a2ea-6169-5699-bb66-4c558402ff93:id](../SOURCES.md#source-af830565fb15e03e07ff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kariru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 借りる: to borrow; to rent; to hire. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c5fbf174-5156-5530-ba94-8fc2e2171ec2:en](../SOURCES.md#source-a134bb9c8c3b673a91ff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Ageru: Describe doing an action for another person with the te-form followed by あげる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:c5fbf174-5156-5530-ba94-8fc2e2171ec2:id](../SOURCES.md#source-886fed6714b5e36cbd84) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_te_ageru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill TE Ageru: Describe doing an action for another person with the te-form followed by あげる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cf8cfef1-8f67-5914-9937-7655706a6731:en](../SOURCES.md#source-4693d69b27692667d147) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_shoukaisuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 紹介: introduction; presentation; referral. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cf8cfef1-8f67-5914-9937-7655706a6731:id](../SOURCES.md#source-1ab6c10b2684978fd7ff) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_shoukaisuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 紹介: introduction; presentation; referral. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d722fcc5-de4b-58cf-ba10-74b6f427ee41:en](../SOURCES.md#source-64b04bf8d4bbe14ed1b8) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貸す: to lend; to loan; to rent out. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d722fcc5-de4b-58cf-ba10-74b6f427ee41:id](../SOURCES.md#source-66b3b20d6330f819fc20) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_kasu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 貸す: to lend; to loan; to rent out. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e3856384-60ed-53fe-adf7-77b91dcc260d:en](../SOURCES.md#source-769bb45544a6a791c9ce) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:e3856384-60ed-53fe-adf7-77b91dcc260d:id](../SOURCES.md#source-6038f25243fdbb2b67a6) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_social_viewpoint_vocab_tetsudau, bukan fungsi skill yang diperlukan pada operasi ini: Definisi kosakata 手伝う: to help; to assist; to aid. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/021 (v1–v4) juga memisahkan kemampuan dan ketidakpastian; note di sini membandingkan pola katalog baru. Kesamaan struktur known/weak memerlukan kewaspadaan efek template, tetapi tidak ditemukan isi pedagogis pilot yang diparafrasakan. Family lesson-family:giving-receiving-core tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-100 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
