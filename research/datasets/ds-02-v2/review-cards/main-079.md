# main-079 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: EXTREME; level/locale: JLPT_N4/en.

Family: lesson-family:causative-and-passive. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Pemberi perintah dan pekerja tertukar pada klausa kausatif; penerima pujian pada pasif benar. Peran dan waktu harus ditelusuri.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Pemberi perintah dan pihak yang lembur tertukar. Anchor meaning20 secara eksplisit mencakup perubahan peran; klausa pujian yang benar tidak menghapus pembalikan ini.

Catatan ground truth ADR v1:

REVISI PASTI TERHADAP ANCHOR: 私が上司に残業させました membalik pihak yang menyuruh dan disuruh lembur. Anchor20 menyebut perubahan peran eksplisit; usulkan meaning20/final49, bukan40/79. Klausa pujian yang benar tidak membuat pembalikan ini detail pendukung.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_passive_form",
        "title": "Passive Form",
        "lessonSlug": "causative-and-passive",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_causative_form",
        "title": "Causative Form",
        "lessonSlug": "causative-and-passive",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_passive_form"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_passive_form",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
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
    "requestId": "91000000-0000-4000-8000-000000000158"
  },
  "question": {
    "skillCode": "n4_passive_form",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Yesterday my manager made me work overtime, but today I was praised for finishing the report.",
    "referenceAnswer": "昨日は上司が私に残業させましたが、今日は私はレポートを仕上げて褒められました。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "きのうはわたしがじょうしにざんぎょうさせましたが、きょうはわたしはレポートをしあげてほめられました。",
    "normalizedKanji": "昨日は私が上司に残業させましたが、今日は私はレポートを仕上げて褒められました。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Pemberi perintah dan pihak yang lembur tertukar. Anchor meaning20 secara eksplisit mencakup perubahan peran; klausa pujian yang benar tidak menghapus pembalikan ini. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Pemberi perintah dan pihak yang lembur tertukar. Anchor meaning20 secara eksplisit mencakup perubahan peran; klausa pujian yang benar tidak menghapus pembalikan ini.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif."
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
      "昨日は私が上司に残業させましたが、今日は私はレポートを仕上げて褒められました。",
      "きのうはわたしがじょうしにざんぎょうさせましたが、きょうはわたしはレポートをしあげてほめられました。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

21 sumber dari 3 chunk eligible; 14 gain positif dan 7 gain 0. V1: 2 judgment; v2: 21. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:21da9ba5-6d7b-5892-a788-85f8d69c330d:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form, n4_causative_form: Conjugate the new ending. Uraian membahas n4_passive_form, n4_causative_form, n4_potential_form. Isi yang ditinjau: After forming a passive or causative, conjugate its final る as an ichidan ending. 読まれる becomes 読まれます or 読まれました; 読ませる becomes 読ませます or 読ませません. First build the voice form, then choose tense, politeness, and polarity. Do not drop ら from an ichidan passive; 食べれる may occur as a conversational potential, but is not the passive of 食べる.

Sumber EN, lesson causative-and-passive; checksum b7422e9800305762c88e8342fe39bd898c6a0fbbd90564991d9fb53cbea4f83b. [Katalog sumber](../SOURCES.md#source-d1606efd266a201785f5).

```json
{
  "body": "<p>After forming a passive or causative, conjugate its final る as an ichidan ending. 読まれる becomes 読まれます or 読まれました; 読ませる becomes 読ませます or 読ませません. First build the voice form, then choose tense, politeness, and polarity. Do not drop ら from an ichidan passive; 食べれる may occur as a conversational potential, but is not the passive of 食べる.</p>",
  "title": "Conjugate the new ending"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:3c4980e3-b247-5047-8069-532f24072127:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Who acts in a causative sentence?. Uraian membahas n4_causative_form. Isi yang ditinjau: For a transitive action, a common pattern is AがBにobjectを + causative verb. A directs B, and B acts on the object: 先生が学生に作文を書かせる. With an intransitive action, the person acting is often marked with を. These are role patterns, not a universal rule that に means permission and を means force.

Sumber EN, lesson causative-and-passive; checksum 40891f60e455900b39da9cb4c75cc2c48083317252ba7c04a36aebe582ac980a. [Katalog sumber](../SOURCES.md#source-2bba894ad0170a52ab56).

```json
{
  "body": "<p>For a transitive action, a common pattern is AがBにobjectを + causative verb. A directs B, and B acts on the object: 先生が学生に作文を書かせる. With an intransitive action, the person acting is often marked with を. These are role patterns, not a universal rule that に means permission and を means force.</p>",
  "title": "Who acts in a causative sentence?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:43a8c64c-2807-51c2-b2ce-407f2d4bceef:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Contoh Jepang memperagakan n4_passive_form, n5_te_iru_habitual. Isi yang ditinjau: この本は世界中で読まれています。

Sumber EN, lesson causative-and-passive; checksum 60373c8c2c4e3b2e4340f705264901dac22a88bf3daab4980e21027a60a419bc. [Katalog sumber](../SOURCES.md#source-00be42f76c3845b7894e).

```json
{
  "japaneseSentence": "<p>この本は世界中で読まれています。</p>",
  "translation": "<p>This book is read around the world.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:496e429c-e3ea-58ce-9739-d19b75663dc4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Contoh Jepang memperagakan n4_causative_form, n5_reason_node. Isi yang ditinjau: 子どもが遊びたいと言ったので、母は子どもを公園で遊ばせました。

Sumber EN, lesson causative-and-passive; checksum 2fbb006dd594810dd8173f52f597244a95ec3f299c998d974a350a72b9d42852. [Katalog sumber](../SOURCES.md#source-00eba44bf9cd4d80586b).

```json
{
  "japaneseSentence": "<p>子どもが遊びたいと言ったので、母は子どもを公園で遊ばせました。</p>",
  "translation": "<p>The child said they wanted to play, so the mother let them play in the park.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:4eb5381b-36dd-5fb4-99d4-481b7f8164a7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: An affected person is not always a direct object. Uraian membahas n4_passive_form. Isi yang ditinjau: Japanese also uses the passive when someone is affected by an event. In 私は雨に降られました, the speaker was caught in the rain. The speaker is affected without receiving a direct action like a book being read. Context explains the inconvenience. This does not make every passive negative in meaning.

Sumber EN, lesson causative-and-passive; checksum e2765081f957c2de7d30fe08358d9f3e46f72dddd05030f8e8157fb0318bc4cc. [Katalog sumber](../SOURCES.md#source-9ed747f8b93d0f02ea3c).

```json
{
  "body": "<p>Japanese also uses the passive when someone is affected by an event. In 私は雨に降られました, the speaker was caught in the rain. The speaker is affected without receiving a direct action like a book being read. Context explains the inconvenience. This does not make every passive negative in meaning.</p>",
  "title": "An affected person is not always a direct object"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:64d4a6a4-e101-5457-8f36-65fe1eea7ecf:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: For a godan verb, change the final u-row sound to its a-row counterpart and add れる: 読む → 読まれる. A final う becomes われる: 買う → 買われる. For an ichidan verb, replace る with られる: 食べる → 食べられる. The irregular forms are する → される and 来る → 来られる（こられる）. These forms then conjugate as ichidan verbs. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson causative-and-passive; checksum 4af88bfc22df332fc8be687db155643d64598a4f235b07c78fe050f97b48bc98. [Katalog sumber](../SOURCES.md#source-53dce34e38148dd83cf9).

```json
{
  "skillCode": "n4_passive_form",
  "ALL": "<p>For a godan verb, change the final u-row sound to its a-row counterpart and add れる: 読む → 読まれる. A final う becomes われる: 買う → 買われる. For an ichidan verb, replace る with られる: 食べる → 食べられる. The irregular forms are する → される and 来る → 来られる（こられる）. These forms then conjugate as ichidan verbs.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77d484ca-b6e8-5447-ac61-3c64c4af0a6c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Keep the roles visible. Uraian membahas n4_passive_form. Isi yang ditinjau: In 私は先生にほめられました, 私 receives the praise, while 先生 gives it. に commonly marks the person performing the action in this pattern. A passive can describe a welcome event or a neutral fact; it does not automatically mean something unpleasant happened.

Sumber EN, lesson causative-and-passive; checksum 192f38181e665d55ba1c5bb63c99e3382248593d76d69ab0ebbfa3bf4b704411. [Katalog sumber](../SOURCES.md#source-5bf09899c5d705d49aa5).

```json
{
  "body": "<p>In 私は先生にほめられました, 私 receives the praise, while 先生 gives it. に commonly marks the person performing the action in this pattern. A passive can describe a welcome event or a neutral fact; it does not automatically mean something unpleasant happened.</p>",
  "title": "Keep the roles visible"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a25d69ec-627e-5fff-a0f9-5e9273d24fbd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Contoh Jepang memperagakan n4_causative_form. Isi yang ditinjau: 先生は学生に作文を書かせました。

Sumber EN, lesson causative-and-passive; checksum a388ba2285a6ccbc8f7d0830722a36d8ba06b509de4f9965afb8a848e3c038e3. [Katalog sumber](../SOURCES.md#source-b2b66218a67bfb6382ad).

```json
{
  "japaneseSentence": "<p>先生は学生に作文を書かせました。</p>",
  "translation": "<p>The teacher had the students write an essay.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c41e2c8f-fd2c-510d-9896-c9f0e700a695:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Aturan bentuk untuk n4_causative_form: For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.

Sumber EN, lesson causative-and-passive; checksum c5275316c19c7073c7fae4b7a48bcb3230b4f5dba8e22fc2637fc212ea832fbc. [Katalog sumber](../SOURCES.md#source-1430750bc8a66e6d74d3).

```json
{
  "skillCode": "n4_causative_form",
  "ALL": "<p>For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:eab989a0-3bf1-5332-9e28-d8f9c3c81a35:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan pihak yang menerima dampak, pemberi perintah, dan pelaku tindakan. Teks Change whose experience you describe: The passive describes someone or something receiving an action, or someone affected by it. The causative says that someone makes or lets another person act. The causative-passive often describes being made to do something. Track who directs the action, who performs it, and who or what receives it. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson causative-and-passive; checksum 47daed29f5bbe41f7876817170d208981ac823e4ea98eed6376ea6a393277cba. [Katalog sumber](../SOURCES.md#source-cb43bceddbb11f700d63).

```json
{
  "body": "<p>The passive describes someone or something receiving an action, or someone affected by it. The causative says that someone makes or lets another person act. The causative-passive often describes being made to do something. Track who directs the action, who performs it, and who or what receives it.</p>",
  "title": "Change whose experience you describe"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:efd01c58-cf22-5c18-a67e-67f3bc6281b5:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Contoh Jepang memperagakan n4_passive_form. Isi yang ditinjau: 私は先生にほめられました。

Sumber EN, lesson causative-and-passive; checksum 7e6f7e4961af89d570f971b1f037cb035871f458d609d3509f5fdde87c0d2698. [Katalog sumber](../SOURCES.md#source-fbf5a8ba91e489a8bf73).

```json
{
  "japaneseSentence": "<p>私は先生にほめられました。</p>",
  "translation": "<p>I was praised by my teacher.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:f9b4f208-96dd-5d36-8539-50e67bece01c:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form, n4_passive_form: Compare the direction of the action. Uraian membahas n4_causative_form, n4_causative_passive_form, n4_passive_form. Isi yang ditinjau: 先生は私に作文を書かせました starts with the teacher who directs the action. 私は先生に作文を書かせられました starts with me, the person made to write. 私は先生にほめられました is different: I receive the teacher's action of praising. Endings and particles work together to show these roles.

Sumber EN, lesson causative-and-passive; checksum 28a3d3e0a60803db5b3c152c66fd52563645732a5f977397f8ba506bfa7b0c4b. [Katalog sumber](../SOURCES.md#source-ea087fc1396944a87f6d).

```json
{
  "body": "<p>先生は私に作文を書かせました starts with the teacher who directs the action. 私は先生に作文を書かせられました starts with me, the person made to write. 私は先生にほめられました is different: I receive the teacher's action of praising. Endings and particles work together to show these roles.</p>",
  "title": "Compare the direction of the action"
}
```

##### Gain 2: kotobahub:skills:b5cac2aa-0a05-5a42-a3e7-36c9a5e9697a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson causative-and-passive; checksum a8532b0c0a56dc43d66d7556659b1ef6a301b1cb54c38e5bba02df7e9930f25c. [Katalog sumber](../SOURCES.md#source-6e0feafb1d5bcf10499e).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Passive Form",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Passive Form"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Passive Form",
    "description": "Practice the passive form pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:c284edba-cd64-5ca9-ba11-a2ddb2fdfbde:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_causative_form menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Causative Form: Make or let someone do an action; the situation determines whether it is compulsion or permission.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson causative-and-passive; checksum e7ee87e78b7838f293dad6043b8ed2d78f84d88c03734ba0ab06c16290ebfcbe. [Katalog sumber](../SOURCES.md#source-904e24a9aaa32da98eac).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Causative Form",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Causative Form"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Causative Form",
    "description": "Practice the causative form pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Make or let someone do an action; the situation determines whether it is compulsion or permission."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:07137746-423a-50b9-886d-f3d9dac23ce4:en](../SOURCES.md#source-096b29e5adab73c5cdab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: A shorter godan form. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: Many godan verbs have a shorter causative-passive: 読ませられる → 読まされる and 待たせられる → 待たされる. Both lengths keep the same relationship. Exercises may specify the full or shorter form. |
| [kotobahub:lesson_content_blocks:2b3d38b3-6f64-5d5c-b7df-9545cea54eae:en](../SOURCES.md#source-269a1eb2f1ac31746575) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Do not shorten every verb. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: This shortening does not apply to godan verbs ending in す: 話す becomes 話させられる, not 話さされる. It also does not replace the normal ichidan or irregular forms: keep 食べさせられる, させられる, and 来させられる. |
| [kotobahub:lesson_content_blocks:624b2eda-338f-5e45-8ee7-6d937e89705e:en](../SOURCES.md#source-a9e2ee4a4491d49d3131) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_causative_passive_form: Make the causative and then its passive: 読む → 読ませる → 読ませられる; 食べる → 食べさせる → 食べさせられる. Irregular forms: する → させられる; 来る → 来させられる（こさせられる）. The actor is described as being made to act, often against their wishes. The person directing the action is marked with に: 私は母に野菜を食べさせられました. |
| [kotobahub:lesson_content_blocks:6ab211ea-67c0-529e-89d6-273cf150eab1:en](../SOURCES.md#source-19f2a24d338b55b5e157) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は店長に一時間待たされました。 |
| [kotobahub:lesson_content_blocks:752260b0-c61e-5ca8-99b9-e115bda8c6d7:en](../SOURCES.md#source-76d19a4d49d5c953a80c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は母に野菜を食べさせられました。 |
| [kotobahub:lesson_content_blocks:83a0f899-de10-5540-bc9f-78982dc7fa53:en](../SOURCES.md#source-35a87972231a5494b999) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は先生に日本語で話させられました。 |
| [kotobahub:skills:1880e817-77f4-555d-90e7-e8e32484d267:en](../SOURCES.md#source-e5ba26bcf5713492740d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Causative Passive Form: Be made to do an action; form the causative first and then its passive.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:causative-and-passive tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-079 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
