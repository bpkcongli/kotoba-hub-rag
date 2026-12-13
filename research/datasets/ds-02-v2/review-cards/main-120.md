# main-120 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/en.

Family: lesson-family:causative-and-passive. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan menghasilkan pasif didukung; selesai bab tidak membuktikan kausatif. Prioritaskan peserta dan bentuk kausatif dari snapshot, tanpa klaim baru bagi setiap orang/kegiatan.

## normalize: input runtime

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
      "n4_causative_form"
    ],
    "masteredSkillCodes": [
      "n4_passive_form"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_causative_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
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
    "requestId": "91000000-0000-4000-8000-000000000240"
  },
  "note": "I practise stories about teacher-organised activities. I can form a passive and describe being affected in a new sentence. To say the teacher made a student read aloud, I choose the passive ending and lose who caused the action and who read. My old notebook says the passive-causative chapter was completed, but finishing it did not establish both abilities. Keep passive as comparison and begin with causative participants and form. I need basic accuracy before complicated stories. Do not turn every person or activity in my account into a separate skill claim."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan menghasilkan pasif didukung; selesai bab tidak membuktikan kausatif. Prioritaskan peserta dan bentuk kausatif dari snapshot, tanpa klaim baru bagi setiap orang/kegiatan.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_passive_form"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

42 sumber dari 6 chunk eligible; 28 gain positif dan 14 gain 0. V1: 4 judgment; v2: 42. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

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

##### Gain 1: kotobahub:lesson_content_blocks:21da9ba5-6d7b-5892-a788-85f8d69c330d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form, n4_causative_form: Conjugate the new ending. Uraian membahas n4_passive_form, n4_causative_form, n4_potential_form. Isi yang ditinjau: After forming a passive or causative, conjugate its final る as an ichidan ending. 読まれる becomes 読まれます or 読まれました; 読ませる becomes 読ませます or 読ませません. First build the voice form, then choose tense, politeness, and polarity. Do not drop ら from an ichidan passive; 食べれる may occur as a conversational potential, but is not the passive of 食べる.

Sumber ID, lesson causative-and-passive; checksum 233b21cd5b99bebc7a2c61f13b84cd49c49f3d5de08b2b53704698c263900b0d. [Katalog sumber](../SOURCES.md#source-3d1bb0b156c588305ae7).

```json
{
  "body": "<p>Setelah membentuk pasif atau kausatif, konjugasikan る terakhirnya sebagai akhiran ichidan. 読まれる menjadi 読まれます atau 読まれました; 読ませる menjadi 読ませます atau 読ませません. Bentuklah perubahan perannya terlebih dahulu, lalu tentukan waktu, kesopanan, dan bentuk positif atau negatifnya. Jangan hilangkan ら dari pasif ichidan; 食べれる dapat muncul sebagai potensial dalam percakapan, tetapi bukan pasif 食べる.</p>",
  "title": "Konjugasikan akhiran yang baru"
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

##### Gain 1: kotobahub:lesson_content_blocks:3c4980e3-b247-5047-8069-532f24072127:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Who acts in a causative sentence?. Uraian membahas n4_causative_form. Isi yang ditinjau: For a transitive action, a common pattern is AがBにobjectを + causative verb. A directs B, and B acts on the object: 先生が学生に作文を書かせる. With an intransitive action, the person acting is often marked with を. These are role patterns, not a universal rule that に means permission and を means force.

Sumber ID, lesson causative-and-passive; checksum 2777474f50fa901bbf6778eaec94060ad1b74b9919caeccb224935507728305f. [Katalog sumber](../SOURCES.md#source-7ff8f0619b1e78f944c5).

```json
{
  "body": "<p>Untuk tindakan transitif, pola yang umum adalah AがBにobjekを + verba kausatif. A mengarahkan B, lalu B bertindak terhadap objek: 先生が学生に作文を書かせる. Untuk tindakan intransitif, orang yang bertindak sering ditandai dengan を. Ini adalah pola peran, bukan aturan universal bahwa に berarti izin dan を berarti paksaan.</p>",
  "title": "Siapa yang bertindak dalam kalimat kausatif?"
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

##### Gain 1: kotobahub:lesson_content_blocks:43a8c64c-2807-51c2-b2ce-407f2d4bceef:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Contoh Jepang memperagakan n4_passive_form, n5_te_iru_habitual. Isi yang ditinjau: この本は世界中で読まれています。

Sumber ID, lesson causative-and-passive; checksum bc39b9e78f52e1ac5b264f02bbe180e22bdede60e93dfd3dcf1c0172c9b3efa2. [Katalog sumber](../SOURCES.md#source-37adcacfc6b53cf63bbc).

```json
{
  "japaneseSentence": "<p>この本は世界中で読まれています。</p>",
  "translation": "<p>Buku ini dibaca di seluruh dunia.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:496e429c-e3ea-58ce-9739-d19b75663dc4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Contoh Jepang memperagakan n4_causative_form, n5_reason_node. Isi yang ditinjau: 子どもが遊びたいと言ったので、母は子どもを公園で遊ばせました。

Sumber ID, lesson causative-and-passive; checksum 62683268d12d28c22dbefb35e4f2e8eb5184402490e565ba43edb34de86a86d8. [Katalog sumber](../SOURCES.md#source-0d301b58179cd2dee55a).

```json
{
  "japaneseSentence": "<p>子どもが遊びたいと言ったので、母は子どもを公園で遊ばせました。</p>",
  "translation": "<p>Anaknya mengatakan ingin bermain, jadi ibu mengizinkannya bermain di taman.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:4eb5381b-36dd-5fb4-99d4-481b7f8164a7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: An affected person is not always a direct object. Uraian membahas n4_passive_form. Isi yang ditinjau: Japanese also uses the passive when someone is affected by an event. In 私は雨に降られました, the speaker was caught in the rain. The speaker is affected without receiving a direct action like a book being read. Context explains the inconvenience. This does not make every passive negative in meaning.

Sumber ID, lesson causative-and-passive; checksum 5d7aacad1eda205fafc626bfca537393881ef6373d4e9438eebbe42b1bab28ac. [Katalog sumber](../SOURCES.md#source-471e596e080e1543bcee).

```json
{
  "body": "<p>Bahasa Jepang juga memakai pasif ketika seseorang terkena dampak kejadian. Dalam 私は雨に降られました, pembicara kehujanan. Pembicara terkena dampak tanpa menerima tindakan langsung seperti buku yang dibaca. Konteks menjelaskan ketidaknyamanannya. Ini tidak berarti semua bentuk pasif bermakna negatif.</p>",
  "title": "Orang yang terdampak tidak selalu objek langsung"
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

##### Gain 1: kotobahub:lesson_content_blocks:64d4a6a4-e101-5457-8f36-65fe1eea7ecf:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Aturan bentuk untuk n4_passive_form: For a godan verb, change the final u-row sound to its a-row counterpart and add れる: 読む → 読まれる. A final う becomes われる: 買う → 買われる. For an ichidan verb, replace る with られる: 食べる → 食べられる. The irregular forms are する → される and 来る → 来られる（こられる）. These forms then conjugate as ichidan verbs.

Sumber ID, lesson causative-and-passive; checksum 3e75096d7613afcc847f7b5e10759dbfd35b801c34eae74ab515d2c8b59fd154. [Katalog sumber](../SOURCES.md#source-df87dac71cdf02215f21).

```json
{
  "skillCode": "n4_passive_form",
  "ALL": "<p>Untuk verba godan, ubah bunyi terakhir dari baris u ke padanannya pada baris a, lalu tambahkan れる: 読む → 読まれる. Akhiran う menjadi われる: 買う → 買われる. Untuk verba ichidan, ganti る dengan られる: 食べる → 食べられる. Bentuk tidak beraturannya adalah する → される dan 来る → 来られる（こられる）. Bentuk-bentuk ini kemudian berkonjugasi sebagai verba ichidan.</p>",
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

##### Gain 1: kotobahub:lesson_content_blocks:77d484ca-b6e8-5447-ac61-3c64c4af0a6c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Keep the roles visible. Uraian membahas n4_passive_form. Isi yang ditinjau: In 私は先生にほめられました, 私 receives the praise, while 先生 gives it. に commonly marks the person performing the action in this pattern. A passive can describe a welcome event or a neutral fact; it does not automatically mean something unpleasant happened.

Sumber ID, lesson causative-and-passive; checksum fc7baf44bdea7682388ac4be6ed73ffcb81ab6c04cd745ce44a815ba0f240e9f. [Katalog sumber](../SOURCES.md#source-497c13589d7a8dc667a6).

```json
{
  "body": "<p>Dalam 私は先生にほめられました, 私 menerima pujian, sedangkan 先生 memberikan pujian. に biasanya menandai pelaku tindakan dalam pola ini. Bentuk pasif dapat menjelaskan kejadian yang menyenangkan atau fakta netral; bentuk ini tidak otomatis berarti sesuatu yang tidak menyenangkan terjadi.</p>",
  "title": "Perhatikan peran setiap orang"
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

##### Gain 1: kotobahub:lesson_content_blocks:a25d69ec-627e-5fff-a0f9-5e9273d24fbd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Contoh Jepang memperagakan n4_causative_form. Isi yang ditinjau: 先生は学生に作文を書かせました。

Sumber ID, lesson causative-and-passive; checksum de4cc275a6e0c4409123a032ef90813960af0a4e8a401d0ecb933c359d39b8fd. [Katalog sumber](../SOURCES.md#source-e333d2a9d12a4565f522).

```json
{
  "japaneseSentence": "<p>先生は学生に作文を書かせました。</p>",
  "translation": "<p>Guru menyuruh para siswa menulis karangan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c41e2c8f-fd2c-510d-9896-c9f0e700a695:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson causative-and-passive; checksum c5275316c19c7073c7fae4b7a48bcb3230b4f5dba8e22fc2637fc212ea832fbc. [Katalog sumber](../SOURCES.md#source-1430750bc8a66e6d74d3).

```json
{
  "skillCode": "n4_causative_form",
  "ALL": "<p>For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c41e2c8f-fd2c-510d-9896-c9f0e700a695:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Aturan bentuk untuk n4_causative_form: For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.

Sumber ID, lesson causative-and-passive; checksum 4675a75ce18e60a88d42975f82a3a08fa03f3dff3e24e5efa48d88b95ca588b5. [Katalog sumber](../SOURCES.md#source-9c07d6a18db6926b8aab).

```json
{
  "skillCode": "n4_causative_form",
  "ALL": "<p>Untuk verba godan, ubah bunyi terakhir dari baris u ke padanannya pada baris a, lalu tambahkan せる: 読む → 読ませる. Akhiran う menjadi わせる: 買う → 買わせる. Untuk verba ichidan, ganti る dengan させる: 食べる → 食べさせる. Bentuk tidak beraturan: する → させる; 来る → 来させる（こさせる）. Konteks menentukan apakah artinya memaksa, menyuruh, atau mengizinkan seseorang bertindak.</p>",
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

##### Gain 1: kotobahub:lesson_content_blocks:eab989a0-3bf1-5332-9e28-d8f9c3c81a35:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form, n4_causative_form: Change whose experience you describe. Uraian membahas n4_passive_form, n4_causative_form, n4_causative_passive_form. Isi yang ditinjau: The passive describes someone or something receiving an action, or someone affected by it. The causative says that someone makes or lets another person act. The causative-passive often describes being made to do something. Track who directs the action, who performs it, and who or what receives it.

Sumber ID, lesson causative-and-passive; checksum b81d5854e972c0a2aef8aefaf166c7305e0d4cfb998208d31a01232ee8aa1618. [Katalog sumber](../SOURCES.md#source-ac7a915259723339f2ed).

```json
{
  "body": "<p>Bentuk pasif menjelaskan orang atau benda yang menerima tindakan, atau orang yang terkena dampaknya. Bentuk kausatif menyatakan bahwa seseorang menyuruh atau mengizinkan orang lain bertindak. Bentuk kausatif-pasif sering menjelaskan keadaan disuruh melakukan sesuatu. Perhatikan siapa yang mengarahkan tindakan, siapa yang melakukannya, serta siapa atau apa yang menerimanya.</p>",
  "title": "Mengubah sudut pandang pengalaman"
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

##### Gain 1: kotobahub:lesson_content_blocks:efd01c58-cf22-5c18-a67e-67f3bc6281b5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Contoh Jepang memperagakan n4_passive_form. Isi yang ditinjau: 私は先生にほめられました。

Sumber ID, lesson causative-and-passive; checksum f8d54f5bbe1c9a2dfac73366fd5641336b73353e98af54c0a2ed552914739f2b. [Katalog sumber](../SOURCES.md#source-fd753444b41e89a3ec1f).

```json
{
  "japaneseSentence": "<p>私は先生にほめられました。</p>",
  "translation": "<p>Saya dipuji oleh guru saya.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:f9b4f208-96dd-5d36-8539-50e67bece01c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form, n4_passive_form: Compare the direction of the action. Uraian membahas n4_causative_form, n4_causative_passive_form, n4_passive_form. Isi yang ditinjau: 先生は私に作文を書かせました starts with the teacher who directs the action. 私は先生に作文を書かせられました starts with me, the person made to write. 私は先生にほめられました is different: I receive the teacher's action of praising. Endings and particles work together to show these roles.

Sumber ID, lesson causative-and-passive; checksum b278d2d7529530a2a2816ba5cf44eb7beef3604e21699c520012e5210b9e1d75. [Katalog sumber](../SOURCES.md#source-bc97b93267ffb5672fb7).

```json
{
  "body": "<p>先生は私に作文を書かせました dimulai dari guru yang mengarahkan tindakan. 私は先生に作文を書かせられました dimulai dari saya, orang yang disuruh menulis. 私は先生にほめられました berbeda: saya menerima tindakan guru yang memuji. Akhiran dan partikel bekerja bersama untuk menunjukkan peran-peran ini.</p>",
  "title": "Bandingkan arah tindakannya"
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

##### Gain 2: kotobahub:skills:b5cac2aa-0a05-5a42-a3e7-36c9a5e9697a:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_passive_form: Definisi skill Passive Form: Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson causative-and-passive; checksum 6d4e2e2b5df669518fd63d36ddac172bb5df2b192fec0479c161a009acc5aa2b. [Katalog sumber](../SOURCES.md#source-51708d13cdd35ea35145).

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
    "title": "Bentuk Pasif",
    "description": "Jelaskan tindakan dari sudut penerima atau orang yang terkena dampaknya; pasif tidak selalu bermakna tidak menyenangkan.",
    "grammar": {
      "meaning": "Jelaskan tindakan dari sudut penerima atau orang yang terkena dampaknya; pasif tidak selalu bermakna tidak menyenangkan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:c284edba-cd64-5ca9-ba11-a2ddb2fdfbde:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Make or let someone do an action; the situation determines whether it is compulsion or permission. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

##### Gain 2: kotobahub:skills:c284edba-cd64-5ca9-ba11-a2ddb2fdfbde:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_causative_form: Definisi skill Causative Form: Make or let someone do an action; the situation determines whether it is compulsion or permission.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson causative-and-passive; checksum c379829c24895d1b0deec2790680d16a4ea1134f115a5e49b26d96d4b9f14e2e. [Katalog sumber](../SOURCES.md#source-dc0c04508a406a5c8260).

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
    "title": "Bentuk Kausatif",
    "description": "Menyuruh atau membiarkan seseorang bertindak; situasi menentukan apakah maknanya paksaan atau izin.",
    "grammar": {
      "meaning": "Menyuruh atau membiarkan seseorang bertindak; situasi menentukan apakah maknanya paksaan atau izin."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:07137746-423a-50b9-886d-f3d9dac23ce4:en](../SOURCES.md#source-096b29e5adab73c5cdab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: A shorter godan form. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: Many godan verbs have a shorter causative-passive: 読ませられる → 読まされる and 待たせられる → 待たされる. Both lengths keep the same relationship. Exercises may specify the full or shorter form. |
| [kotobahub:lesson_content_blocks:07137746-423a-50b9-886d-f3d9dac23ce4:id](../SOURCES.md#source-fdc36f2c0b7b5817dca2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: A shorter godan form. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: Many godan verbs have a shorter causative-passive: 読ませられる → 読まされる and 待たせられる → 待たされる. Both lengths keep the same relationship. Exercises may specify the full or shorter form. |
| [kotobahub:lesson_content_blocks:2b3d38b3-6f64-5d5c-b7df-9545cea54eae:en](../SOURCES.md#source-269a1eb2f1ac31746575) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Do not shorten every verb. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: This shortening does not apply to godan verbs ending in す: 話す becomes 話させられる, not 話さされる. It also does not replace the normal ichidan or irregular forms: keep 食べさせられる, させられる, and 来させられる. |
| [kotobahub:lesson_content_blocks:2b3d38b3-6f64-5d5c-b7df-9545cea54eae:id](../SOURCES.md#source-c25da2bef80371594c89) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Do not shorten every verb. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: This shortening does not apply to godan verbs ending in す: 話す becomes 話させられる, not 話さされる. It also does not replace the normal ichidan or irregular forms: keep 食べさせられる, させられる, and 来させられる. |
| [kotobahub:lesson_content_blocks:624b2eda-338f-5e45-8ee7-6d937e89705e:en](../SOURCES.md#source-a9e2ee4a4491d49d3131) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_causative_passive_form: Make the causative and then its passive: 読む → 読ませる → 読ませられる; 食べる → 食べさせる → 食べさせられる. Irregular forms: する → させられる; 来る → 来させられる（こさせられる）. The actor is described as being made to act, often against their wishes. The person directing the action is marked with に: 私は母に野菜を食べさせられました. |
| [kotobahub:lesson_content_blocks:624b2eda-338f-5e45-8ee7-6d937e89705e:id](../SOURCES.md#source-11ddf86fc71e19777c26) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_causative_passive_form: Make the causative and then its passive: 読む → 読ませる → 読ませられる; 食べる → 食べさせる → 食べさせられる. Irregular forms: する → させられる; 来る → 来させられる（こさせられる）. The actor is described as being made to act, often against their wishes. The person directing the action is marked with に: 私は母に野菜を食べさせられました. |
| [kotobahub:lesson_content_blocks:6ab211ea-67c0-529e-89d6-273cf150eab1:en](../SOURCES.md#source-19f2a24d338b55b5e157) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は店長に一時間待たされました。 |
| [kotobahub:lesson_content_blocks:6ab211ea-67c0-529e-89d6-273cf150eab1:id](../SOURCES.md#source-d5da376ccdf17b008c0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は店長に一時間待たされました。 |
| [kotobahub:lesson_content_blocks:752260b0-c61e-5ca8-99b9-e115bda8c6d7:en](../SOURCES.md#source-76d19a4d49d5c953a80c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は母に野菜を食べさせられました。 |
| [kotobahub:lesson_content_blocks:752260b0-c61e-5ca8-99b9-e115bda8c6d7:id](../SOURCES.md#source-1a2ff09f2c18d0935bab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は母に野菜を食べさせられました。 |
| [kotobahub:lesson_content_blocks:83a0f899-de10-5540-bc9f-78982dc7fa53:en](../SOURCES.md#source-35a87972231a5494b999) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は先生に日本語で話させられました。 |
| [kotobahub:lesson_content_blocks:83a0f899-de10-5540-bc9f-78982dc7fa53:id](../SOURCES.md#source-c9fe66b046b8cccc3537) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は先生に日本語で話させられました。 |
| [kotobahub:skills:1880e817-77f4-555d-90e7-e8e32484d267:en](../SOURCES.md#source-e5ba26bcf5713492740d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Causative Passive Form: Be made to do an action; form the causative first and then its passive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:1880e817-77f4-555d-90e7-e8e32484d267:id](../SOURCES.md#source-a84f14ec906f0b0f87df) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Causative Passive Form: Be made to do an action; form the causative first and then its passive.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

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
      "n4_causative_form"
    ],
    "masteredSkillCodes": [
      "n4_passive_form"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_causative_form",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "causative-and-passive",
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
    "requestId": "91000000-0000-4000-8000-000000000241"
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
    "Kemampuan menghasilkan pasif didukung; selesai bab tidak membuktikan kausatif. Prioritaskan peserta dan bentuk kausatif dari snapshot, tanpa klaim baru bagi setiap orang/kegiatan.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "causative-and-passive"
    ],
    "target_skill_codes": [
      "n4_causative_form"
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

42 sumber dari 6 chunk eligible; 28 gain positif dan 14 gain 0. V1: 4 judgment; v2: 42. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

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

##### Gain 1: kotobahub:lesson_content_blocks:21da9ba5-6d7b-5892-a788-85f8d69c330d:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form, n4_causative_form: Conjugate the new ending. Uraian membahas n4_passive_form, n4_causative_form, n4_potential_form. Isi yang ditinjau: After forming a passive or causative, conjugate its final る as an ichidan ending. 読まれる becomes 読まれます or 読まれました; 読ませる becomes 読ませます or 読ませません. First build the voice form, then choose tense, politeness, and polarity. Do not drop ら from an ichidan passive; 食べれる may occur as a conversational potential, but is not the passive of 食べる.

Sumber ID, lesson causative-and-passive; checksum 233b21cd5b99bebc7a2c61f13b84cd49c49f3d5de08b2b53704698c263900b0d. [Katalog sumber](../SOURCES.md#source-3d1bb0b156c588305ae7).

```json
{
  "body": "<p>Setelah membentuk pasif atau kausatif, konjugasikan る terakhirnya sebagai akhiran ichidan. 読まれる menjadi 読まれます atau 読まれました; 読ませる menjadi 読ませます atau 読ませません. Bentuklah perubahan perannya terlebih dahulu, lalu tentukan waktu, kesopanan, dan bentuk positif atau negatifnya. Jangan hilangkan ら dari pasif ichidan; 食べれる dapat muncul sebagai potensial dalam percakapan, tetapi bukan pasif 食べる.</p>",
  "title": "Konjugasikan akhiran yang baru"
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

##### Gain 1: kotobahub:lesson_content_blocks:3c4980e3-b247-5047-8069-532f24072127:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Who acts in a causative sentence?. Uraian membahas n4_causative_form. Isi yang ditinjau: For a transitive action, a common pattern is AがBにobjectを + causative verb. A directs B, and B acts on the object: 先生が学生に作文を書かせる. With an intransitive action, the person acting is often marked with を. These are role patterns, not a universal rule that に means permission and を means force.

Sumber ID, lesson causative-and-passive; checksum 2777474f50fa901bbf6778eaec94060ad1b74b9919caeccb224935507728305f. [Katalog sumber](../SOURCES.md#source-7ff8f0619b1e78f944c5).

```json
{
  "body": "<p>Untuk tindakan transitif, pola yang umum adalah AがBにobjekを + verba kausatif. A mengarahkan B, lalu B bertindak terhadap objek: 先生が学生に作文を書かせる. Untuk tindakan intransitif, orang yang bertindak sering ditandai dengan を. Ini adalah pola peran, bukan aturan universal bahwa に berarti izin dan を berarti paksaan.</p>",
  "title": "Siapa yang bertindak dalam kalimat kausatif?"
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

##### Gain 1: kotobahub:lesson_content_blocks:43a8c64c-2807-51c2-b2ce-407f2d4bceef:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Contoh Jepang memperagakan n4_passive_form, n5_te_iru_habitual. Isi yang ditinjau: この本は世界中で読まれています。

Sumber ID, lesson causative-and-passive; checksum bc39b9e78f52e1ac5b264f02bbe180e22bdede60e93dfd3dcf1c0172c9b3efa2. [Katalog sumber](../SOURCES.md#source-37adcacfc6b53cf63bbc).

```json
{
  "japaneseSentence": "<p>この本は世界中で読まれています。</p>",
  "translation": "<p>Buku ini dibaca di seluruh dunia.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:496e429c-e3ea-58ce-9739-d19b75663dc4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Contoh Jepang memperagakan n4_causative_form, n5_reason_node. Isi yang ditinjau: 子どもが遊びたいと言ったので、母は子どもを公園で遊ばせました。

Sumber ID, lesson causative-and-passive; checksum 62683268d12d28c22dbefb35e4f2e8eb5184402490e565ba43edb34de86a86d8. [Katalog sumber](../SOURCES.md#source-0d301b58179cd2dee55a).

```json
{
  "japaneseSentence": "<p>子どもが遊びたいと言ったので、母は子どもを公園で遊ばせました。</p>",
  "translation": "<p>Anaknya mengatakan ingin bermain, jadi ibu mengizinkannya bermain di taman.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:4eb5381b-36dd-5fb4-99d4-481b7f8164a7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: An affected person is not always a direct object. Uraian membahas n4_passive_form. Isi yang ditinjau: Japanese also uses the passive when someone is affected by an event. In 私は雨に降られました, the speaker was caught in the rain. The speaker is affected without receiving a direct action like a book being read. Context explains the inconvenience. This does not make every passive negative in meaning.

Sumber ID, lesson causative-and-passive; checksum 5d7aacad1eda205fafc626bfca537393881ef6373d4e9438eebbe42b1bab28ac. [Katalog sumber](../SOURCES.md#source-471e596e080e1543bcee).

```json
{
  "body": "<p>Bahasa Jepang juga memakai pasif ketika seseorang terkena dampak kejadian. Dalam 私は雨に降られました, pembicara kehujanan. Pembicara terkena dampak tanpa menerima tindakan langsung seperti buku yang dibaca. Konteks menjelaskan ketidaknyamanannya. Ini tidak berarti semua bentuk pasif bermakna negatif.</p>",
  "title": "Orang yang terdampak tidak selalu objek langsung"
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

##### Gain 1: kotobahub:lesson_content_blocks:64d4a6a4-e101-5457-8f36-65fe1eea7ecf:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Aturan bentuk untuk n4_passive_form: For a godan verb, change the final u-row sound to its a-row counterpart and add れる: 読む → 読まれる. A final う becomes われる: 買う → 買われる. For an ichidan verb, replace る with られる: 食べる → 食べられる. The irregular forms are する → される and 来る → 来られる（こられる）. These forms then conjugate as ichidan verbs.

Sumber ID, lesson causative-and-passive; checksum 3e75096d7613afcc847f7b5e10759dbfd35b801c34eae74ab515d2c8b59fd154. [Katalog sumber](../SOURCES.md#source-df87dac71cdf02215f21).

```json
{
  "skillCode": "n4_passive_form",
  "ALL": "<p>Untuk verba godan, ubah bunyi terakhir dari baris u ke padanannya pada baris a, lalu tambahkan れる: 読む → 読まれる. Akhiran う menjadi われる: 買う → 買われる. Untuk verba ichidan, ganti る dengan られる: 食べる → 食べられる. Bentuk tidak beraturannya adalah する → される dan 来る → 来られる（こられる）. Bentuk-bentuk ini kemudian berkonjugasi sebagai verba ichidan.</p>",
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

##### Gain 1: kotobahub:lesson_content_blocks:77d484ca-b6e8-5447-ac61-3c64c4af0a6c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Keep the roles visible. Uraian membahas n4_passive_form. Isi yang ditinjau: In 私は先生にほめられました, 私 receives the praise, while 先生 gives it. に commonly marks the person performing the action in this pattern. A passive can describe a welcome event or a neutral fact; it does not automatically mean something unpleasant happened.

Sumber ID, lesson causative-and-passive; checksum fc7baf44bdea7682388ac4be6ed73ffcb81ab6c04cd745ce44a815ba0f240e9f. [Katalog sumber](../SOURCES.md#source-497c13589d7a8dc667a6).

```json
{
  "body": "<p>Dalam 私は先生にほめられました, 私 menerima pujian, sedangkan 先生 memberikan pujian. に biasanya menandai pelaku tindakan dalam pola ini. Bentuk pasif dapat menjelaskan kejadian yang menyenangkan atau fakta netral; bentuk ini tidak otomatis berarti sesuatu yang tidak menyenangkan terjadi.</p>",
  "title": "Perhatikan peran setiap orang"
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

##### Gain 1: kotobahub:lesson_content_blocks:a25d69ec-627e-5fff-a0f9-5e9273d24fbd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Contoh Jepang memperagakan n4_causative_form. Isi yang ditinjau: 先生は学生に作文を書かせました。

Sumber ID, lesson causative-and-passive; checksum de4cc275a6e0c4409123a032ef90813960af0a4e8a401d0ecb933c359d39b8fd. [Katalog sumber](../SOURCES.md#source-e333d2a9d12a4565f522).

```json
{
  "japaneseSentence": "<p>先生は学生に作文を書かせました。</p>",
  "translation": "<p>Guru menyuruh para siswa menulis karangan.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c41e2c8f-fd2c-510d-9896-c9f0e700a695:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson causative-and-passive; checksum c5275316c19c7073c7fae4b7a48bcb3230b4f5dba8e22fc2637fc212ea832fbc. [Katalog sumber](../SOURCES.md#source-1430750bc8a66e6d74d3).

```json
{
  "skillCode": "n4_causative_form",
  "ALL": "<p>For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c41e2c8f-fd2c-510d-9896-c9f0e700a695:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form: Aturan bentuk untuk n4_causative_form: For godan verbs, change the final u-row sound to its a-row counterpart and add せる: 読む → 読ませる. A final う becomes わせる: 買う → 買わせる. For ichidan verbs, replace る with させる: 食べる → 食べさせる. Irregular forms: する → させる; 来る → 来させる（こさせる）. Context determines whether this means make, have, or let someone do something.

Sumber ID, lesson causative-and-passive; checksum 4675a75ce18e60a88d42975f82a3a08fa03f3dff3e24e5efa48d88b95ca588b5. [Katalog sumber](../SOURCES.md#source-9c07d6a18db6926b8aab).

```json
{
  "skillCode": "n4_causative_form",
  "ALL": "<p>Untuk verba godan, ubah bunyi terakhir dari baris u ke padanannya pada baris a, lalu tambahkan せる: 読む → 読ませる. Akhiran う menjadi わせる: 買う → 買わせる. Untuk verba ichidan, ganti る dengan させる: 食べる → 食べさせる. Bentuk tidak beraturan: する → させる; 来る → 来させる（こさせる）. Konteks menentukan apakah artinya memaksa, menyuruh, atau mengizinkan seseorang bertindak.</p>",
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

##### Gain 1: kotobahub:lesson_content_blocks:eab989a0-3bf1-5332-9e28-d8f9c3c81a35:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form, n4_causative_form: Change whose experience you describe. Uraian membahas n4_passive_form, n4_causative_form, n4_causative_passive_form. Isi yang ditinjau: The passive describes someone or something receiving an action, or someone affected by it. The causative says that someone makes or lets another person act. The causative-passive often describes being made to do something. Track who directs the action, who performs it, and who or what receives it.

Sumber ID, lesson causative-and-passive; checksum b81d5854e972c0a2aef8aefaf166c7305e0d4cfb998208d31a01232ee8aa1618. [Katalog sumber](../SOURCES.md#source-ac7a915259723339f2ed).

```json
{
  "body": "<p>Bentuk pasif menjelaskan orang atau benda yang menerima tindakan, atau orang yang terkena dampaknya. Bentuk kausatif menyatakan bahwa seseorang menyuruh atau mengizinkan orang lain bertindak. Bentuk kausatif-pasif sering menjelaskan keadaan disuruh melakukan sesuatu. Perhatikan siapa yang mengarahkan tindakan, siapa yang melakukannya, serta siapa atau apa yang menerimanya.</p>",
  "title": "Mengubah sudut pandang pengalaman"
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

##### Gain 1: kotobahub:lesson_content_blocks:efd01c58-cf22-5c18-a67e-67f3bc6281b5:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_passive_form: Contoh Jepang memperagakan n4_passive_form. Isi yang ditinjau: 私は先生にほめられました。

Sumber ID, lesson causative-and-passive; checksum f8d54f5bbe1c9a2dfac73366fd5641336b73353e98af54c0a2ed552914739f2b. [Katalog sumber](../SOURCES.md#source-fd753444b41e89a3ec1f).

```json
{
  "japaneseSentence": "<p>私は先生にほめられました。</p>",
  "translation": "<p>Saya dipuji oleh guru saya.</p>"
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

##### Gain 1: kotobahub:lesson_content_blocks:f9b4f208-96dd-5d36-8539-50e67bece01c:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_causative_form, n4_passive_form: Compare the direction of the action. Uraian membahas n4_causative_form, n4_causative_passive_form, n4_passive_form. Isi yang ditinjau: 先生は私に作文を書かせました starts with the teacher who directs the action. 私は先生に作文を書かせられました starts with me, the person made to write. 私は先生にほめられました is different: I receive the teacher's action of praising. Endings and particles work together to show these roles.

Sumber ID, lesson causative-and-passive; checksum b278d2d7529530a2a2816ba5cf44eb7beef3604e21699c520012e5210b9e1d75. [Katalog sumber](../SOURCES.md#source-bc97b93267ffb5672fb7).

```json
{
  "body": "<p>先生は私に作文を書かせました dimulai dari guru yang mengarahkan tindakan. 私は先生に作文を書かせられました dimulai dari saya, orang yang disuruh menulis. 私は先生にほめられました berbeda: saya menerima tindakan guru yang memuji. Akhiran dan partikel bekerja bersama untuk menunjukkan peran-peran ini.</p>",
  "title": "Bandingkan arah tindakannya"
}
```

##### Gain 1: kotobahub:skills:b5cac2aa-0a05-5a42-a3e7-36c9a5e9697a:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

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

##### Gain 1: kotobahub:skills:b5cac2aa-0a05-5a42-a3e7-36c9a5e9697a:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_passive_form menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Passive Form: Describe an action from the viewpoint of its receiver or an affected person; passive does not inherently mean unpleasant.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson causative-and-passive; checksum 6d4e2e2b5df669518fd63d36ddac172bb5df2b192fec0479c161a009acc5aa2b. [Katalog sumber](../SOURCES.md#source-51708d13cdd35ea35145).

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
    "title": "Bentuk Pasif",
    "description": "Jelaskan tindakan dari sudut penerima atau orang yang terkena dampaknya; pasif tidak selalu bermakna tidak menyenangkan.",
    "grammar": {
      "meaning": "Jelaskan tindakan dari sudut penerima atau orang yang terkena dampaknya; pasif tidak selalu bermakna tidak menyenangkan."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:c284edba-cd64-5ca9-ba11-a2ddb2fdfbde:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Make or let someone do an action; the situation determines whether it is compulsion or permission. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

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

##### Gain 2: kotobahub:skills:c284edba-cd64-5ca9-ba11-a2ddb2fdfbde:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_causative_form: Definisi skill Causative Form: Make or let someone do an action; the situation determines whether it is compulsion or permission.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson causative-and-passive; checksum c379829c24895d1b0deec2790680d16a4ea1134f115a5e49b26d96d4b9f14e2e. [Katalog sumber](../SOURCES.md#source-dc0c04508a406a5c8260).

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
    "title": "Bentuk Kausatif",
    "description": "Menyuruh atau membiarkan seseorang bertindak; situasi menentukan apakah maknanya paksaan atau izin.",
    "grammar": {
      "meaning": "Menyuruh atau membiarkan seseorang bertindak; situasi menentukan apakah maknanya paksaan atau izin."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:07137746-423a-50b9-886d-f3d9dac23ce4:en](../SOURCES.md#source-096b29e5adab73c5cdab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: A shorter godan form. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: Many godan verbs have a shorter causative-passive: 読ませられる → 読まされる and 待たせられる → 待たされる. Both lengths keep the same relationship. Exercises may specify the full or shorter form. |
| [kotobahub:lesson_content_blocks:07137746-423a-50b9-886d-f3d9dac23ce4:id](../SOURCES.md#source-fdc36f2c0b7b5817dca2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: A shorter godan form. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: Many godan verbs have a shorter causative-passive: 読ませられる → 読まされる and 待たせられる → 待たされる. Both lengths keep the same relationship. Exercises may specify the full or shorter form. |
| [kotobahub:lesson_content_blocks:2b3d38b3-6f64-5d5c-b7df-9545cea54eae:en](../SOURCES.md#source-269a1eb2f1ac31746575) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Do not shorten every verb. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: This shortening does not apply to godan verbs ending in す: 話す becomes 話させられる, not 話さされる. It also does not replace the normal ichidan or irregular forms: keep 食べさせられる, させられる, and 来させられる. |
| [kotobahub:lesson_content_blocks:2b3d38b3-6f64-5d5c-b7df-9545cea54eae:id](../SOURCES.md#source-c25da2bef80371594c89) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Do not shorten every verb. Uraian membahas n4_causative_passive_form. Isi yang ditinjau: This shortening does not apply to godan verbs ending in す: 話す becomes 話させられる, not 話さされる. It also does not replace the normal ichidan or irregular forms: keep 食べさせられる, させられる, and 来させられる. |
| [kotobahub:lesson_content_blocks:624b2eda-338f-5e45-8ee7-6d937e89705e:en](../SOURCES.md#source-a9e2ee4a4491d49d3131) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_causative_passive_form: Make the causative and then its passive: 読む → 読ませる → 読ませられる; 食べる → 食べさせる → 食べさせられる. Irregular forms: する → させられる; 来る → 来させられる（こさせられる）. The actor is described as being made to act, often against their wishes. The person directing the action is marked with に: 私は母に野菜を食べさせられました. |
| [kotobahub:lesson_content_blocks:624b2eda-338f-5e45-8ee7-6d937e89705e:id](../SOURCES.md#source-11ddf86fc71e19777c26) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_causative_passive_form: Make the causative and then its passive: 読む → 読ませる → 読ませられる; 食べる → 食べさせる → 食べさせられる. Irregular forms: する → させられる; 来る → 来させられる（こさせられる）. The actor is described as being made to act, often against their wishes. The person directing the action is marked with に: 私は母に野菜を食べさせられました. |
| [kotobahub:lesson_content_blocks:6ab211ea-67c0-529e-89d6-273cf150eab1:en](../SOURCES.md#source-19f2a24d338b55b5e157) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は店長に一時間待たされました。 |
| [kotobahub:lesson_content_blocks:6ab211ea-67c0-529e-89d6-273cf150eab1:id](../SOURCES.md#source-d5da376ccdf17b008c0e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は店長に一時間待たされました。 |
| [kotobahub:lesson_content_blocks:752260b0-c61e-5ca8-99b9-e115bda8c6d7:en](../SOURCES.md#source-76d19a4d49d5c953a80c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は母に野菜を食べさせられました。 |
| [kotobahub:lesson_content_blocks:752260b0-c61e-5ca8-99b9-e115bda8c6d7:id](../SOURCES.md#source-1a2ff09f2c18d0935bab) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は母に野菜を食べさせられました。 |
| [kotobahub:lesson_content_blocks:83a0f899-de10-5540-bc9f-78982dc7fa53:en](../SOURCES.md#source-35a87972231a5494b999) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は先生に日本語で話させられました。 |
| [kotobahub:lesson_content_blocks:83a0f899-de10-5540-bc9f-78982dc7fa53:id](../SOURCES.md#source-c9fe66b046b8cccc3537) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_causative_passive_form. Isi yang ditinjau: 私は先生に日本語で話させられました。 |
| [kotobahub:skills:1880e817-77f4-555d-90e7-e8e32484d267:en](../SOURCES.md#source-e5ba26bcf5713492740d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Causative Passive Form: Be made to do an action; form the causative first and then its passive.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:1880e817-77f4-555d-90e7-e8e32484d267:id](../SOURCES.md#source-a84f14ec906f0b0f87df) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_causative_passive_form, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Causative Passive Form: Be made to do an action; form the causative first and then its passive.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:causative-and-passive tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-120 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
