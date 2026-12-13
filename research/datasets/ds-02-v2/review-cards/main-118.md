# main-118 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/en.

Family: lesson-family:ease-difficulty-and-emotional-signals. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Yasui yang dibentuk dari pangkal verba mendukung klaim positif. Catatan lama kedua pola mastered ditarik; nikui tetap weak, bukan rekomendasi belanja alat.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_yasui",
        "title": "Yasui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nikui"
    ],
    "masteredSkillCodes": [
      "n4_yasui"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_nikui",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000236"
  },
  "note": "I am comparing tools for a club. I can form yasui with a verb stem to describe an easy-to-write-with pen. For a difficult tool I add a general word for difficult after the whole verb instead of nikui. My old sheet marked both mastered because they shared a chapter, but that rating was too generous. Use my current description and teach nikui first. Tool prices are context; I want grammar practice, not shopping advice. Knowing an easy action does not establish the contrasting difficult-action form, and I want basic construction before harder comparisons."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Yasui yang dibentuk dari pangkal verba mendukung klaim positif. Catatan lama kedua pola mastered ditarik; nikui tetap weak, bukan rekomendasi belanja alat.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_yasui"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

48 sumber dari 6 chunk eligible; 20 gain positif dan 28 gain 0. V1: 4 judgment; v2: 48. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 35eb812c6ab15838238386ab3b95d2e1009621871f1472103fb830b726de30bb. [Katalog sumber](../SOURCES.md#source-02da743081a35dacafb9).

```json
{
  "skillCode": "n4_yasui",
  "ALL": "<p>Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Aturan bentuk untuk n4_yasui: Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum c7972830780ea39045716d32e5563e8eee17aad0bbbccd97ab33a61ad7c59eef. [Katalog sumber](../SOURCES.md#source-161c560c3af6f7a333e3).

```json
{
  "skillCode": "n4_yasui",
  "ALL": "<p>Tambahkan やすい pada pangkal bentuk ます verba: 書きます → 書きやすい; 食べます → 食べやすい. Artinya tindakan mudah dilakukan atau sesuatu mudah terjadi. Hasilnya berperilaku sebagai adjektiva-i: 書きやすかった berarti dahulu mudah dipakai untuk menulis. Akhiran ini berbeda dari 安い, murah.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2786de02-f90b-57ca-b5b5-a9699968fb4b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: An action's difficulty or a person's wish?. Uraian membahas n4_nikui, n4_zurai, n4_tagaru. Isi yang ditinjau: 飲みにくい says drinking something is difficult. 飲みづらい can draw attention to discomfort in doing it. 飲みたがらない says a person does not want to drink it. Difficulty may explain unwillingness, but these expressions do not state the same thing.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum ff9deebfa2e89581999398da14b43c8f1fdfb2b73a0c4924dc5f84698d51dbb3. [Katalog sumber](../SOURCES.md#source-6393a635d518d4078a7c).

```json
{
  "body": "<p>飲みにくい says drinking something is difficult. 飲みづらい can draw attention to discomfort in doing it. 飲みたがらない says a person does not want to drink it. Difficulty may explain unwillingness, but these expressions do not state the same thing.</p>",
  "title": "An action's difficulty or a person's wish?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2786de02-f90b-57ca-b5b5-a9699968fb4b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: An action's difficulty or a person's wish?. Uraian membahas n4_nikui, n4_zurai, n4_tagaru. Isi yang ditinjau: 飲みにくい says drinking something is difficult. 飲みづらい can draw attention to discomfort in doing it. 飲みたがらない says a person does not want to drink it. Difficulty may explain unwillingness, but these expressions do not state the same thing.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 09c474f8a709602cd6a5ea4be54cada6caf5f10fba1c1b0a133b83b7bfc6c7c4. [Katalog sumber](../SOURCES.md#source-ab081adb6e762013514b).

```json
{
  "body": "<p>飲みにくい menyatakan bahwa meminum sesuatu itu sulit. 飲みづらい dapat menyoroti ketidaknyamanan saat melakukannya. 飲みたがらない menyatakan bahwa seseorang tidak ingin meminumnya. Kesulitan mungkin menjelaskan keengganan, tetapi ungkapan ini tidak menyatakan hal yang sama.</p>",
  "title": "Kesulitan tindakan atau keinginan seseorang?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:55ac684b-1d8f-545d-9e38-9837e0d44794:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このコップは割れやすいです。

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 70f6ddeba0150ca9dee1cc155fe4f6f3497e94cbb030be8d7ca65ed62cc0271f. [Katalog sumber](../SOURCES.md#source-9b0eb2b648f7abae5b3a).

```json
{
  "japaneseSentence": "<p>このコップは割れやすいです。</p>",
  "translation": "<p>This glass breaks easily.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:55ac684b-1d8f-545d-9e38-9837e0d44794:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このコップは割れやすいです。

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum b427414dd4ea85d3b106bd4b3e69e7dba99d4259b5717c38c6b04d6a65092423. [Katalog sumber](../SOURCES.md#source-abd8ffcb09b9f96d6069).

```json
{
  "japaneseSentence": "<p>このコップは割れやすいです。</p>",
  "translation": "<p>Gelas ini mudah pecah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:65c37f79-79b9-54f4-bd38-4f7980ebd9bf:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このペンは書きやすいです。

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum c48250fc1abc28b69bc9752411d2079c6dcd8bd90bbc5d92e0258f534fd2d12b. [Katalog sumber](../SOURCES.md#source-a25fdb7e2112c96c8d26).

```json
{
  "japaneseSentence": "<p>このペンは書きやすいです。</p>",
  "translation": "<p>This pen is easy to write with.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:65c37f79-79b9-54f4-bd38-4f7980ebd9bf:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このペンは書きやすいです。

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 8fa4e626c4818879cc971311a8a83fe2098d79852c30a9f3649628e54e798dd3. [Katalog sumber](../SOURCES.md#source-a5461887a73a3fbb3461).

```json
{
  "japaneseSentence": "<p>このペンは書きやすいです。</p>",
  "translation": "<p>Pena ini mudah dipakai untuk menulis.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8363569e-886b-5d1c-ab1d-697861055ea7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: Contoh Jepang memperagakan n4_nikui, n5_adjective_te_joining. Isi yang ditinjau: この字は小さくて、読みにくいです。

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 698d2335a4676e7f48b0dfc9122089334a488dcab55fc94e35054796788200e7. [Katalog sumber](../SOURCES.md#source-d68488d9cd544b8ae988).

```json
{
  "japaneseSentence": "<p>この字は小さくて、読みにくいです。</p>",
  "translation": "<p>These characters are small and hard to read.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8363569e-886b-5d1c-ab1d-697861055ea7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: Contoh Jepang memperagakan n4_nikui, n5_adjective_te_joining. Isi yang ditinjau: この字は小さくて、読みにくいです。

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 16fc298bf011638ddc1c320176fa81ace35cc9302a69fcae7a0ab6d03360c727. [Katalog sumber](../SOURCES.md#source-c6bb53fd1fcf29c5f323).

```json
{
  "japaneseSentence": "<p>この字は小さくて、読みにくいです。</p>",
  "translation": "<p>Tulisan ini kecil dan sulit dibaca.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum fff92e1daecc1074d1b6333f0f802bc6027ac20faa889f1a3bbd88c0b30151b3. [Katalog sumber](../SOURCES.md#source-384045054d94cee39d2e).

```json
{
  "skillCode": "n4_nikui",
  "ALL": "<p>Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: Aturan bentuk untuk n4_nikui: Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 7a299d992c6541d3f70f5fd4cda2e485a1b0a409b99727c2c104f2cdd40be1b9. [Katalog sumber](../SOURCES.md#source-3d62d8ba001cc4728c41).

```json
{
  "skillCode": "n4_nikui",
  "ALL": "<p>Tambahkan にくい pada pangkal bentuk ます: 読みます → 読みにくい. Bentuk ini menjelaskan tindakan yang sulit dilakukan atau sesuatu yang tidak mudah terjadi, seperti 割れにくい, sulit pecah. Kesulitan dapat berasal dari kondisi praktis atau keadaan orangnya; penggunaannya tidak terbatas pada satu kategori objektif.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a020baaf-4344-5770-a17b-19b28cdcacbd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui, n4_yasui: Meaning overlaps; the endings still change. Uraian membahas n4_nikui, n4_zurai, n4_yasui, n5_i_adjective_past, n5_i_adjective_negative. Isi yang ditinjau: にくい and づらい can both fit some situations. づらい often draws attention to the person's burden, but there is no absolute physical-versus-emotional division. All three ease/difficulty expressions conjugate as i-adjectives: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 9832687c49fe068d8c45bf69304fd70feaae41fd989d422dddd64c131fe24979. [Katalog sumber](../SOURCES.md#source-a1a61e4407afae655391).

```json
{
  "body": "<p>にくい and づらい can both fit some situations. づらい often draws attention to the person's burden, but there is no absolute physical-versus-emotional division. All three ease/difficulty expressions conjugate as i-adjectives: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.</p>",
  "title": "Meaning overlaps; the endings still change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a020baaf-4344-5770-a17b-19b28cdcacbd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui, n4_yasui: Meaning overlaps; the endings still change. Uraian membahas n4_nikui, n4_zurai, n4_yasui, n5_i_adjective_past, n5_i_adjective_negative. Isi yang ditinjau: にくい and づらい can both fit some situations. づらい often draws attention to the person's burden, but there is no absolute physical-versus-emotional division. All three ease/difficulty expressions conjugate as i-adjectives: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum ac30bef67a68fb5b91e3f3d47a45c6f06b01feb3649cfb8f920401e5ea8a93d1. [Katalog sumber](../SOURCES.md#source-a80021ae87275f127530).

```json
{
  "body": "<p>にくい dan づらい dapat sama-sama cocok dalam beberapa situasi. づらい sering menyoroti beban orangnya, tetapi tidak ada pembagian mutlak antara fisik dan emosional. Ketiga ungkapan kemudahan/kesulitan berkonjugasi sebagai adjektiva-i: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.</p>",
  "title": "Maknanya bertumpang tindih; akhirannya tetap berubah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cd26895a-41bb-54ee-9a10-9b7b7b1f88ac:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan kemudahan/kesulitan tindakan dari tanda keinginan; mendukung pemetaan pola yang dimaksud pelajar. Teks Describe ease and signs of feeling: Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum a91b284405c788b8b93b1b8d645a39917b4823ab24a93b2cbe8542fac17ab483. [Katalog sumber](../SOURCES.md#source-83019a514769a9f2184f).

```json
{
  "body": "<p>Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read.</p>",
  "title": "Describe ease and signs of feeling"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cd26895a-41bb-54ee-9a10-9b7b7b1f88ac:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui, n4_nikui: Describe ease and signs of feeling. Uraian membahas n4_yasui, n4_nikui, n4_zurai, n4_garu, n4_tagaru. Isi yang ditinjau: Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum b39c5320f85aa2b96d49916b566e71adda4954920c2cd28144f07e4b3b0e57fc. [Katalog sumber](../SOURCES.md#source-f03a4429d511652b1f40).

```json
{
  "body": "<p>Gunakan やすい, にくい, dan づらい untuk menjelaskan mudah atau sulitnya tindakan. Gunakan がる dan たがる untuk tanda perasaan atau keinginan yang terlihat. 読みにくい menjelaskan kesulitan membaca, sedangkan 読みたがっている menjelaskan keinginan seseorang untuk membaca.</p>",
  "title": "Menyatakan kemudahan dan tanda perasaan"
}
```

##### Gain 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 5ce03da5ee901f60e7444399411d8989c0d57d8f0feffa262697161da647e143. [Katalog sumber](../SOURCES.md#source-c7179af2847d5ff47955).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nikui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nikui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nikui",
    "description": "Practice the nikui pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nikui: Definisi skill Nikui: Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum a8453545dc5b1adf1f16d2e15410e5ebda70c816898e16688afcb2ad27061b96. [Katalog sumber](../SOURCES.md#source-22958c417aad3418546f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nikui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nikui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sulit Dilakukan dengan にくい",
    "description": "Pangkal verba + にくい menyatakan tindakan yang sulit atau kejadian yang tidak mudah terjadi.",
    "grammar": {
      "meaning": "Pangkal verba + にくい menyatakan tindakan yang sulit atau kejadian yang tidak mudah terjadi."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Verb stem + やすい describes ease or a tendency for an event to happen. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 6ac5c59169449f63d3c1596cd43b67ccbb59769b4a04b92beef1c1dec61debd9. [Katalog sumber](../SOURCES.md#source-35d306c727c8c4558c03).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yasui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Yasui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Yasui",
    "description": "Practice the yasui pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Verb stem + やすい describes ease or a tendency for an event to happen."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_yasui: Definisi skill Yasui: Verb stem + やすい describes ease or a tendency for an event to happen.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 202fd7f704ea6c9dcd54cb1cef682bcea09e4f0ed69639da5542e7cd3f5da0a6. [Katalog sumber](../SOURCES.md#source-6bd181e71ecb03f5fbc5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yasui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Yasui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Mudah Dilakukan dengan やすい",
    "description": "Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi.",
    "grammar": {
      "meaning": "Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:2dbe3c7b-44a1-5d95-bb48-c023cd1c210a:en](../SOURCES.md#source-4187916edb97a92fae05) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai. Isi yang ditinjau: その知らせは友だちに言いづらいです。 |
| [kotobahub:lesson_content_blocks:2dbe3c7b-44a1-5d95-bb48-c023cd1c210a:id](../SOURCES.md#source-dee03c105daaddd68aa0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai. Isi yang ditinjau: その知らせは友だちに言いづらいです。 |
| [kotobahub:lesson_content_blocks:3229e865-1f60-5f1b-aeaf-654df96fcdec:en](../SOURCES.md#source-6f0a0898aaa229a65a2e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_garu: がる turns certain feeling adjectives into verbs describing signs of the feeling. Remove final い: 怖い → 怖がる; 欲しい → 欲しがる. Some na-adjectives attach directly without な, as in 嫌がる. For a feeling currently displayed, がっている is common. This applies to suitable feeling words, not every adjective. |
| [kotobahub:lesson_content_blocks:3229e865-1f60-5f1b-aeaf-654df96fcdec:id](../SOURCES.md#source-d2b68f07bb0b61c90ab9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_garu: がる turns certain feeling adjectives into verbs describing signs of the feeling. Remove final い: 怖い → 怖がる; 欲しい → 欲しがる. Some na-adjectives attach directly without な, as in 嫌がる. For a feeling currently displayed, がっている is common. This applies to suitable feeling words, not every adjective. |
| [kotobahub:lesson_content_blocks:38647de1-ef7e-5254-81d0-da1bbb05dcfa:en](../SOURCES.md#source-038daffce09ac6a94a4e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Conjugate がる and たがる as verbs. Uraian membahas n4_garu, n4_tagaru. Isi yang ditinjau: These are godan verbs: 怖がる → 怖がらない; 飲みたがる → 飲みたがりませんでした. Use がっている or たがっている for an ongoing display; simple forms can describe a tendency or unwillingness. Keep object を with 欲しがる and transitive actions described through たがる. 欲しがる concerns a wanted thing; たがる concerns the wish to act. てほしい instead expresses wanting someone else to act. |
| [kotobahub:lesson_content_blocks:38647de1-ef7e-5254-81d0-da1bbb05dcfa:id](../SOURCES.md#source-15c35aba25558dbfaa33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Conjugate がる and たがる as verbs. Uraian membahas n4_garu, n4_tagaru. Isi yang ditinjau: These are godan verbs: 怖がる → 怖がらない; 飲みたがる → 飲みたがりませんでした. Use がっている or たがっている for an ongoing display; simple forms can describe a tendency or unwillingness. Keep object を with 欲しがる and transitive actions described through たがる. 欲しがる concerns a wanted thing; たがる concerns the wish to act. てほしい instead expresses wanting someone else to act. |
| [kotobahub:lesson_content_blocks:52da1c57-0638-5d78-a55e-d97a30362da3:en](../SOURCES.md#source-51207925f667bde2e0de) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 私は子どものころ、犬を怖がっていました。 |
| [kotobahub:lesson_content_blocks:52da1c57-0638-5d78-a55e-d97a30362da3:id](../SOURCES.md#source-2ec3ba438e676e8a0ed2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 私は子どものころ、犬を怖がっていました。 |
| [kotobahub:lesson_content_blocks:a25b890a-f226-516c-aa13-ee2a0a346e7e:en](../SOURCES.md#source-8ec29de00a4217e8dd4c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Describe the evidence for the feeling. Uraian membahas n4_garu. Isi yang ditinjau: がる describes behaviour showing a feeling, rather than speaking from inside that feeling. It is common with other people, but this is not an absolute ban on first-person use or on third-person adjectives. You can look back at your own childhood behaviour or report another person's own words about a feeling. |
| [kotobahub:lesson_content_blocks:a25b890a-f226-516c-aa13-ee2a0a346e7e:id](../SOURCES.md#source-9d916537167d8d25543f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Describe the evidence for the feeling. Uraian membahas n4_garu. Isi yang ditinjau: がる describes behaviour showing a feeling, rather than speaking from inside that feeling. It is common with other people, but this is not an absolute ban on first-person use or on third-person adjectives. You can look back at your own childhood behaviour or report another person's own words about a feeling. |
| [kotobahub:lesson_content_blocks:a92f414c-606c-586b-8328-bdc6d604437a:en](../SOURCES.md#source-72805ce39e7206c12cfe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zurai: Attach づらい to the ます stem: 歩きます → 歩きづらい; 言います → 言いづらい. It often highlights strain, discomfort, or reluctance experienced when doing something. The burden can be physical or emotional, and usage overlaps with にくい. Write the suffix with づ, not ず. |
| [kotobahub:lesson_content_blocks:a92f414c-606c-586b-8328-bdc6d604437a:id](../SOURCES.md#source-ce21a68aabeaba9a613f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zurai: Attach づらい to the ます stem: 歩きます → 歩きづらい; 言います → 言いづらい. It often highlights strain, discomfort, or reluctance experienced when doing something. The burden can be physical or emotional, and usage overlaps with にくい. Write the suffix with づ, not ず. |
| [kotobahub:lesson_content_blocks:b93d1311-02da-569c-94e5-a0683ac16116:en](../SOURCES.md#source-994263ca9a3b7955511d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai, n5_reason_node. Isi yang ditinjau: 足をけがしているので、歩きづらいです。 |
| [kotobahub:lesson_content_blocks:b93d1311-02da-569c-94e5-a0683ac16116:id](../SOURCES.md#source-f57181cffed46705a466) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai, n5_reason_node. Isi yang ditinjau: 足をけがしているので、歩きづらいです。 |
| [kotobahub:lesson_content_blocks:c531db1b-5308-5e10-92a6-b7a3a9ad8137:en](../SOURCES.md#source-78949a95505d8bbc19d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tagaru: Attach たがる to the ます stem for signs of wanting to act: 買います → 買いたがる. 買いたがっている commonly describes a wish currently displayed. With transitive verbs, mark the action's object with を: 自転車を買いたがっている. Do not automatically keep the object-marking が that can appear with たい. |
| [kotobahub:lesson_content_blocks:c531db1b-5308-5e10-92a6-b7a3a9ad8137:id](../SOURCES.md#source-1c0c05d495e66057caa4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tagaru: Attach たがる to the ます stem for signs of wanting to act: 買います → 買いたがる. 買いたがっている commonly describes a wish currently displayed. With transitive verbs, mark the action's object with を: 自転車を買いたがっている. Do not automatically keep the object-marking が that can appear with たい. |
| [kotobahub:lesson_content_blocks:d43d8985-6d62-5e28-95fd-0b7f4cacb645:en](../SOURCES.md#source-151449543ddf93009935) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 子どもは薬を飲みたがりません。 |
| [kotobahub:lesson_content_blocks:d43d8985-6d62-5e28-95fd-0b7f4cacb645:id](../SOURCES.md#source-5f6d3e2c5c0e2765c51e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 子どもは薬を飲みたがりません。 |
| [kotobahub:lesson_content_blocks:d46d5454-5e8e-55ca-aa3a-0b4b31d4db95:en](../SOURCES.md#source-1e0f1be8dd6f3a691616) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 弟は新しい自転車を買いたがっています。 |
| [kotobahub:lesson_content_blocks:d46d5454-5e8e-55ca-aa3a-0b4b31d4db95:id](../SOURCES.md#source-cf3065740dd52f74a52a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 弟は新しい自転車を買いたがっています。 |
| [kotobahub:lesson_content_blocks:deb08aa3-525c-5137-bb83-de042e544766:en](../SOURCES.md#source-4d8087cd0381af641adf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 子どもは犬を怖がっています。 |
| [kotobahub:lesson_content_blocks:deb08aa3-525c-5137-bb83-de042e544766:id](../SOURCES.md#source-729228890e5365987837) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 子どもは犬を怖がっています。 |
| [kotobahub:skills:235e3a59-e031-5511-8c9a-513b0ed8cb5b:en](../SOURCES.md#source-b336778afd0374c8f548) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Garu: Describe observable signs of a feeling; がっている often describes current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:235e3a59-e031-5511-8c9a-513b0ed8cb5b:id](../SOURCES.md#source-927ac7707b3c156dc586) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Garu: Describe observable signs of a feeling; がっている often describes current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9fa47a40-865d-58f6-b019-0250fb93ad6e:en](../SOURCES.md#source-24e5c5b4338a4fe16e83) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zurai: Verb stem + づらい emphasizes difficulty or discomfort for the person doing an action; usage overlaps with にくい.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9fa47a40-865d-58f6-b019-0250fb93ad6e:id](../SOURCES.md#source-d820fd82d38bb664359d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zurai: Verb stem + づらい emphasizes difficulty or discomfort for the person doing an action; usage overlaps with にくい.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f6bb3341-4a2f-5655-acfd-02eff04793eb:en](../SOURCES.md#source-1d386e5edea29235c901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tagaru: Verb stem + たがる describes observable desire to act, often as たがっている for current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f6bb3341-4a2f-5655-acfd-02eff04793eb:id](../SOURCES.md#source-13b2b58cf2ab7c5a4440) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tagaru: Verb stem + たがる describes observable desire to act, often as たがっている for current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-state-changes-and-viewpoint-shifts",
    "catalog": [
      {
        "skillCode": "n4_yasui",
        "title": "Yasui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_nikui",
        "title": "Nikui",
        "lessonSlug": "ease-difficulty-and-emotional-signals",
        "unitSlug": "n4-state-changes-and-viewpoint-shifts",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_nikui"
    ],
    "masteredSkillCodes": [
      "n4_yasui"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_nikui",
        "summary": "The initial profile records this skill for review."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "ease-difficulty-and-emotional-signals",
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
    "requestId": "91000000-0000-4000-8000-000000000237"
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
    "Yasui yang dibentuk dari pangkal verba mendukung klaim positif. Catatan lama kedua pola mastered ditarik; nikui tetap weak, bukan rekomendasi belanja alat.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "ease-difficulty-and-emotional-signals"
    ],
    "target_skill_codes": [
      "n4_nikui"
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

48 sumber dari 6 chunk eligible; 20 gain positif dan 28 gain 0. V1: 4 judgment; v2: 48. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 35eb812c6ab15838238386ab3b95d2e1009621871f1472103fb830b726de30bb. [Katalog sumber](../SOURCES.md#source-02da743081a35dacafb9).

```json
{
  "skillCode": "n4_yasui",
  "ALL": "<p>Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:24d7bba1-41ec-5911-a2d5-cc820fd70268:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Aturan bentuk untuk n4_yasui: Attach やすい to a verb's ます stem: 書きます → 書きやすい; 食べます → 食べやすい. It means an action is easy to do or something readily happens. The result behaves as an i-adjective: 書きやすかった means was easy to write with. This suffix is not 安い, cheap.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum c7972830780ea39045716d32e5563e8eee17aad0bbbccd97ab33a61ad7c59eef. [Katalog sumber](../SOURCES.md#source-161c560c3af6f7a333e3).

```json
{
  "skillCode": "n4_yasui",
  "ALL": "<p>Tambahkan やすい pada pangkal bentuk ます verba: 書きます → 書きやすい; 食べます → 食べやすい. Artinya tindakan mudah dilakukan atau sesuatu mudah terjadi. Hasilnya berperilaku sebagai adjektiva-i: 書きやすかった berarti dahulu mudah dipakai untuk menulis. Akhiran ini berbeda dari 安い, murah.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2786de02-f90b-57ca-b5b5-a9699968fb4b:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: An action's difficulty or a person's wish?. Uraian membahas n4_nikui, n4_zurai, n4_tagaru. Isi yang ditinjau: 飲みにくい says drinking something is difficult. 飲みづらい can draw attention to discomfort in doing it. 飲みたがらない says a person does not want to drink it. Difficulty may explain unwillingness, but these expressions do not state the same thing.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum ff9deebfa2e89581999398da14b43c8f1fdfb2b73a0c4924dc5f84698d51dbb3. [Katalog sumber](../SOURCES.md#source-6393a635d518d4078a7c).

```json
{
  "body": "<p>飲みにくい says drinking something is difficult. 飲みづらい can draw attention to discomfort in doing it. 飲みたがらない says a person does not want to drink it. Difficulty may explain unwillingness, but these expressions do not state the same thing.</p>",
  "title": "An action's difficulty or a person's wish?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:2786de02-f90b-57ca-b5b5-a9699968fb4b:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: An action's difficulty or a person's wish?. Uraian membahas n4_nikui, n4_zurai, n4_tagaru. Isi yang ditinjau: 飲みにくい says drinking something is difficult. 飲みづらい can draw attention to discomfort in doing it. 飲みたがらない says a person does not want to drink it. Difficulty may explain unwillingness, but these expressions do not state the same thing.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 09c474f8a709602cd6a5ea4be54cada6caf5f10fba1c1b0a133b83b7bfc6c7c4. [Katalog sumber](../SOURCES.md#source-ab081adb6e762013514b).

```json
{
  "body": "<p>飲みにくい menyatakan bahwa meminum sesuatu itu sulit. 飲みづらい dapat menyoroti ketidaknyamanan saat melakukannya. 飲みたがらない menyatakan bahwa seseorang tidak ingin meminumnya. Kesulitan mungkin menjelaskan keengganan, tetapi ungkapan ini tidak menyatakan hal yang sama.</p>",
  "title": "Kesulitan tindakan atau keinginan seseorang?"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:55ac684b-1d8f-545d-9e38-9837e0d44794:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このコップは割れやすいです。

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 70f6ddeba0150ca9dee1cc155fe4f6f3497e94cbb030be8d7ca65ed62cc0271f. [Katalog sumber](../SOURCES.md#source-9b0eb2b648f7abae5b3a).

```json
{
  "japaneseSentence": "<p>このコップは割れやすいです。</p>",
  "translation": "<p>This glass breaks easily.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:55ac684b-1d8f-545d-9e38-9837e0d44794:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このコップは割れやすいです。

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum b427414dd4ea85d3b106bd4b3e69e7dba99d4259b5717c38c6b04d6a65092423. [Katalog sumber](../SOURCES.md#source-abd8ffcb09b9f96d6069).

```json
{
  "japaneseSentence": "<p>このコップは割れやすいです。</p>",
  "translation": "<p>Gelas ini mudah pecah.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:65c37f79-79b9-54f4-bd38-4f7980ebd9bf:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このペンは書きやすいです。

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum c48250fc1abc28b69bc9752411d2079c6dcd8bd90bbc5d92e0258f534fd2d12b. [Katalog sumber](../SOURCES.md#source-a25fdb7e2112c96c8d26).

```json
{
  "japaneseSentence": "<p>このペンは書きやすいです。</p>",
  "translation": "<p>This pen is easy to write with.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:65c37f79-79b9-54f4-bd38-4f7980ebd9bf:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui: Contoh Jepang memperagakan n4_yasui. Isi yang ditinjau: このペンは書きやすいです。

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 8fa4e626c4818879cc971311a8a83fe2098d79852c30a9f3649628e54e798dd3. [Katalog sumber](../SOURCES.md#source-a5461887a73a3fbb3461).

```json
{
  "japaneseSentence": "<p>このペンは書きやすいです。</p>",
  "translation": "<p>Pena ini mudah dipakai untuk menulis.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8363569e-886b-5d1c-ab1d-697861055ea7:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: Contoh Jepang memperagakan n4_nikui, n5_adjective_te_joining. Isi yang ditinjau: この字は小さくて、読みにくいです。

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 698d2335a4676e7f48b0dfc9122089334a488dcab55fc94e35054796788200e7. [Katalog sumber](../SOURCES.md#source-d68488d9cd544b8ae988).

```json
{
  "japaneseSentence": "<p>この字は小さくて、読みにくいです。</p>",
  "translation": "<p>These characters are small and hard to read.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8363569e-886b-5d1c-ab1d-697861055ea7:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: Contoh Jepang memperagakan n4_nikui, n5_adjective_te_joining. Isi yang ditinjau: この字は小さくて、読みにくいです。

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 16fc298bf011638ddc1c320176fa81ace35cc9302a69fcae7a0ab6d03360c727. [Katalog sumber](../SOURCES.md#source-c6bb53fd1fcf29c5f323).

```json
{
  "japaneseSentence": "<p>この字は小さくて、読みにくいです。</p>",
  "translation": "<p>Tulisan ini kecil dan sulit dibaca.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category. Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum fff92e1daecc1074d1b6333f0f802bc6027ac20faa889f1a3bbd88c0b30151b3. [Katalog sumber](../SOURCES.md#source-384045054d94cee39d2e).

```json
{
  "skillCode": "n4_nikui",
  "ALL": "<p>Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:88513c93-00bb-5097-baf2-a95da00ca7e0:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui: Aturan bentuk untuk n4_nikui: Attach にくい to the ます stem: 読みます → 読みにくい. It describes an action that is hard to do or something that does not readily happen, such as 割れにくい, hard to break. The difficulty can come from practical conditions or the person's situation; it is not limited to one objective category.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 7a299d992c6541d3f70f5fd4cda2e485a1b0a409b99727c2c104f2cdd40be1b9. [Katalog sumber](../SOURCES.md#source-3d62d8ba001cc4728c41).

```json
{
  "skillCode": "n4_nikui",
  "ALL": "<p>Tambahkan にくい pada pangkal bentuk ます: 読みます → 読みにくい. Bentuk ini menjelaskan tindakan yang sulit dilakukan atau sesuatu yang tidak mudah terjadi, seperti 割れにくい, sulit pecah. Kesulitan dapat berasal dari kondisi praktis atau keadaan orangnya; penggunaannya tidak terbatas pada satu kategori objektif.</p>",
  "POLITE": null,
  "STANDARD": null
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a020baaf-4344-5770-a17b-19b28cdcacbd:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui, n4_yasui: Meaning overlaps; the endings still change. Uraian membahas n4_nikui, n4_zurai, n4_yasui, n5_i_adjective_past, n5_i_adjective_negative. Isi yang ditinjau: にくい and づらい can both fit some situations. づらい often draws attention to the person's burden, but there is no absolute physical-versus-emotional division. All three ease/difficulty expressions conjugate as i-adjectives: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 9832687c49fe068d8c45bf69304fd70feaae41fd989d422dddd64c131fe24979. [Katalog sumber](../SOURCES.md#source-a1a61e4407afae655391).

```json
{
  "body": "<p>にくい and づらい can both fit some situations. づらい often draws attention to the person's burden, but there is no absolute physical-versus-emotional division. All three ease/difficulty expressions conjugate as i-adjectives: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.</p>",
  "title": "Meaning overlaps; the endings still change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:a020baaf-4344-5770-a17b-19b28cdcacbd:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_nikui, n4_yasui: Meaning overlaps; the endings still change. Uraian membahas n4_nikui, n4_zurai, n4_yasui, n5_i_adjective_past, n5_i_adjective_negative. Isi yang ditinjau: にくい and づらい can both fit some situations. づらい often draws attention to the person's burden, but there is no absolute physical-versus-emotional division. All three ease/difficulty expressions conjugate as i-adjectives: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum ac30bef67a68fb5b91e3f3d47a45c6f06b01feb3649cfb8f920401e5ea8a93d1. [Katalog sumber](../SOURCES.md#source-a80021ae87275f127530).

```json
{
  "body": "<p>にくい dan づらい dapat sama-sama cocok dalam beberapa situasi. づらい sering menyoroti beban orangnya, tetapi tidak ada pembagian mutlak antara fisik dan emosional. Ketiga ungkapan kemudahan/kesulitan berkonjugasi sebagai adjektiva-i: 読みやすい → 読みやすかった; 読みにくい → 読みにくくない.</p>",
  "title": "Maknanya bertumpang tindih; akhirannya tetap berubah"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cd26895a-41bb-54ee-9a10-9b7b7b1f88ac:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan kemudahan/kesulitan tindakan dari tanda keinginan; mendukung pemetaan pola yang dimaksud pelajar. Teks Describe ease and signs of feeling: Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum a91b284405c788b8b93b1b8d645a39917b4823ab24a93b2cbe8542fac17ab483. [Katalog sumber](../SOURCES.md#source-83019a514769a9f2184f).

```json
{
  "body": "<p>Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read.</p>",
  "title": "Describe ease and signs of feeling"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:cd26895a-41bb-54ee-9a10-9b7b7b1f88ac:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_yasui, n4_nikui: Describe ease and signs of feeling. Uraian membahas n4_yasui, n4_nikui, n4_zurai, n4_garu, n4_tagaru. Isi yang ditinjau: Use やすい, にくい, and づらい to describe how easy or difficult an action is. Use がる and たがる for outward signs of feelings or wishes. 読みにくい describes difficulty reading, while 読みたがっている describes someone's wish to read.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum b39c5320f85aa2b96d49916b566e71adda4954920c2cd28144f07e4b3b0e57fc. [Katalog sumber](../SOURCES.md#source-f03a4429d511652b1f40).

```json
{
  "body": "<p>Gunakan やすい, にくい, dan づらい untuk menjelaskan mudah atau sulitnya tindakan. Gunakan がる dan たがる untuk tanda perasaan atau keinginan yang terlihat. 読みにくい menjelaskan kesulitan membaca, sedangkan 読みたがっている menjelaskan keinginan seseorang untuk membaca.</p>",
  "title": "Menyatakan kemudahan dan tanda perasaan"
}
```

##### Gain 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 5ce03da5ee901f60e7444399411d8989c0d57d8f0feffa262697161da647e143. [Katalog sumber](../SOURCES.md#source-c7179af2847d5ff47955).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nikui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nikui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Nikui",
    "description": "Practice the nikui pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:2097b5a2-3416-5c14-b5e4-d0f4be4b1a44:id

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_nikui: Definisi skill Nikui: Verb stem + にくい describes an action as difficult or an event as unlikely to occur readily.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum a8453545dc5b1adf1f16d2e15410e5ebda70c816898e16688afcb2ad27061b96. [Katalog sumber](../SOURCES.md#source-22958c417aad3418546f).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Nikui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Nikui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Sulit Dilakukan dengan にくい",
    "description": "Pangkal verba + にくい menyatakan tindakan yang sulit atau kejadian yang tidak mudah terjadi.",
    "grammar": {
      "meaning": "Pangkal verba + にくい menyatakan tindakan yang sulit atau kejadian yang tidak mudah terjadi."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 1: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Verb stem + やすい describes ease or a tendency for an event to happen. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber EN, lesson ease-difficulty-and-emotional-signals; checksum 6ac5c59169449f63d3c1596cd43b67ccbb59769b4a04b92beef1c1dec61debd9. [Katalog sumber](../SOURCES.md#source-35d306c727c8c4558c03).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yasui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Yasui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Yasui",
    "description": "Practice the yasui pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Verb stem + やすい describes ease or a tendency for an event to happen."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:a6529bbb-d66f-59b9-b12c-3327c2d59ec3:id

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_yasui menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Yasui: Verb stem + やすい describes ease or a tendency for an event to happen.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber ID, lesson ease-difficulty-and-emotional-signals; checksum 202fd7f704ea6c9dcd54cb1cef682bcea09e4f0ed69639da5542e7cd3f5da0a6. [Katalog sumber](../SOURCES.md#source-6bd181e71ecb03f5fbc5).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Yasui",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Yasui"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Mudah Dilakukan dengan やすい",
    "description": "Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi.",
    "grammar": {
      "meaning": "Pangkal verba + やすい menyatakan kemudahan atau kecenderungan suatu kejadian terjadi."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:2dbe3c7b-44a1-5d95-bb48-c023cd1c210a:en](../SOURCES.md#source-4187916edb97a92fae05) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai. Isi yang ditinjau: その知らせは友だちに言いづらいです。 |
| [kotobahub:lesson_content_blocks:2dbe3c7b-44a1-5d95-bb48-c023cd1c210a:id](../SOURCES.md#source-dee03c105daaddd68aa0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai. Isi yang ditinjau: その知らせは友だちに言いづらいです。 |
| [kotobahub:lesson_content_blocks:3229e865-1f60-5f1b-aeaf-654df96fcdec:en](../SOURCES.md#source-6f0a0898aaa229a65a2e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_garu: がる turns certain feeling adjectives into verbs describing signs of the feeling. Remove final い: 怖い → 怖がる; 欲しい → 欲しがる. Some na-adjectives attach directly without な, as in 嫌がる. For a feeling currently displayed, がっている is common. This applies to suitable feeling words, not every adjective. |
| [kotobahub:lesson_content_blocks:3229e865-1f60-5f1b-aeaf-654df96fcdec:id](../SOURCES.md#source-d2b68f07bb0b61c90ab9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_garu: がる turns certain feeling adjectives into verbs describing signs of the feeling. Remove final い: 怖い → 怖がる; 欲しい → 欲しがる. Some na-adjectives attach directly without な, as in 嫌がる. For a feeling currently displayed, がっている is common. This applies to suitable feeling words, not every adjective. |
| [kotobahub:lesson_content_blocks:38647de1-ef7e-5254-81d0-da1bbb05dcfa:en](../SOURCES.md#source-038daffce09ac6a94a4e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Conjugate がる and たがる as verbs. Uraian membahas n4_garu, n4_tagaru. Isi yang ditinjau: These are godan verbs: 怖がる → 怖がらない; 飲みたがる → 飲みたがりませんでした. Use がっている or たがっている for an ongoing display; simple forms can describe a tendency or unwillingness. Keep object を with 欲しがる and transitive actions described through たがる. 欲しがる concerns a wanted thing; たがる concerns the wish to act. てほしい instead expresses wanting someone else to act. |
| [kotobahub:lesson_content_blocks:38647de1-ef7e-5254-81d0-da1bbb05dcfa:id](../SOURCES.md#source-15c35aba25558dbfaa33) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Conjugate がる and たがる as verbs. Uraian membahas n4_garu, n4_tagaru. Isi yang ditinjau: These are godan verbs: 怖がる → 怖がらない; 飲みたがる → 飲みたがりませんでした. Use がっている or たがっている for an ongoing display; simple forms can describe a tendency or unwillingness. Keep object を with 欲しがる and transitive actions described through たがる. 欲しがる concerns a wanted thing; たがる concerns the wish to act. てほしい instead expresses wanting someone else to act. |
| [kotobahub:lesson_content_blocks:52da1c57-0638-5d78-a55e-d97a30362da3:en](../SOURCES.md#source-51207925f667bde2e0de) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 私は子どものころ、犬を怖がっていました。 |
| [kotobahub:lesson_content_blocks:52da1c57-0638-5d78-a55e-d97a30362da3:id](../SOURCES.md#source-2ec3ba438e676e8a0ed2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 私は子どものころ、犬を怖がっていました。 |
| [kotobahub:lesson_content_blocks:a25b890a-f226-516c-aa13-ee2a0a346e7e:en](../SOURCES.md#source-8ec29de00a4217e8dd4c) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Describe the evidence for the feeling. Uraian membahas n4_garu. Isi yang ditinjau: がる describes behaviour showing a feeling, rather than speaking from inside that feeling. It is common with other people, but this is not an absolute ban on first-person use or on third-person adjectives. You can look back at your own childhood behaviour or report another person's own words about a feeling. |
| [kotobahub:lesson_content_blocks:a25b890a-f226-516c-aa13-ee2a0a346e7e:id](../SOURCES.md#source-9d916537167d8d25543f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Describe the evidence for the feeling. Uraian membahas n4_garu. Isi yang ditinjau: がる describes behaviour showing a feeling, rather than speaking from inside that feeling. It is common with other people, but this is not an absolute ban on first-person use or on third-person adjectives. You can look back at your own childhood behaviour or report another person's own words about a feeling. |
| [kotobahub:lesson_content_blocks:a92f414c-606c-586b-8328-bdc6d604437a:en](../SOURCES.md#source-72805ce39e7206c12cfe) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zurai: Attach づらい to the ます stem: 歩きます → 歩きづらい; 言います → 言いづらい. It often highlights strain, discomfort, or reluctance experienced when doing something. The burden can be physical or emotional, and usage overlaps with にくい. Write the suffix with づ, not ず. |
| [kotobahub:lesson_content_blocks:a92f414c-606c-586b-8328-bdc6d604437a:id](../SOURCES.md#source-ce21a68aabeaba9a613f) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_zurai: Attach づらい to the ます stem: 歩きます → 歩きづらい; 言います → 言いづらい. It often highlights strain, discomfort, or reluctance experienced when doing something. The burden can be physical or emotional, and usage overlaps with にくい. Write the suffix with づ, not ず. |
| [kotobahub:lesson_content_blocks:b93d1311-02da-569c-94e5-a0683ac16116:en](../SOURCES.md#source-994263ca9a3b7955511d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai, n5_reason_node. Isi yang ditinjau: 足をけがしているので、歩きづらいです。 |
| [kotobahub:lesson_content_blocks:b93d1311-02da-569c-94e5-a0683ac16116:id](../SOURCES.md#source-f57181cffed46705a466) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_zurai, n5_reason_node. Isi yang ditinjau: 足をけがしているので、歩きづらいです。 |
| [kotobahub:lesson_content_blocks:c531db1b-5308-5e10-92a6-b7a3a9ad8137:en](../SOURCES.md#source-78949a95505d8bbc19d9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tagaru: Attach たがる to the ます stem for signs of wanting to act: 買います → 買いたがる. 買いたがっている commonly describes a wish currently displayed. With transitive verbs, mark the action's object with を: 自転車を買いたがっている. Do not automatically keep the object-marking が that can appear with たい. |
| [kotobahub:lesson_content_blocks:c531db1b-5308-5e10-92a6-b7a3a9ad8137:id](../SOURCES.md#source-1c0c05d495e66057caa4) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tagaru: Attach たがる to the ます stem for signs of wanting to act: 買います → 買いたがる. 買いたがっている commonly describes a wish currently displayed. With transitive verbs, mark the action's object with を: 自転車を買いたがっている. Do not automatically keep the object-marking が that can appear with たい. |
| [kotobahub:lesson_content_blocks:d43d8985-6d62-5e28-95fd-0b7f4cacb645:en](../SOURCES.md#source-151449543ddf93009935) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 子どもは薬を飲みたがりません。 |
| [kotobahub:lesson_content_blocks:d43d8985-6d62-5e28-95fd-0b7f4cacb645:id](../SOURCES.md#source-5f6d3e2c5c0e2765c51e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 子どもは薬を飲みたがりません。 |
| [kotobahub:lesson_content_blocks:d46d5454-5e8e-55ca-aa3a-0b4b31d4db95:en](../SOURCES.md#source-1e0f1be8dd6f3a691616) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 弟は新しい自転車を買いたがっています。 |
| [kotobahub:lesson_content_blocks:d46d5454-5e8e-55ca-aa3a-0b4b31d4db95:id](../SOURCES.md#source-cf3065740dd52f74a52a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tagaru. Isi yang ditinjau: 弟は新しい自転車を買いたがっています。 |
| [kotobahub:lesson_content_blocks:deb08aa3-525c-5137-bb83-de042e544766:en](../SOURCES.md#source-4d8087cd0381af641adf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 子どもは犬を怖がっています。 |
| [kotobahub:lesson_content_blocks:deb08aa3-525c-5137-bb83-de042e544766:id](../SOURCES.md#source-729228890e5365987837) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_garu. Isi yang ditinjau: 子どもは犬を怖がっています。 |
| [kotobahub:skills:235e3a59-e031-5511-8c9a-513b0ed8cb5b:en](../SOURCES.md#source-b336778afd0374c8f548) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Garu: Describe observable signs of a feeling; がっている often describes current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:235e3a59-e031-5511-8c9a-513b0ed8cb5b:id](../SOURCES.md#source-927ac7707b3c156dc586) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_garu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Garu: Describe observable signs of a feeling; がっている often describes current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9fa47a40-865d-58f6-b019-0250fb93ad6e:en](../SOURCES.md#source-24e5c5b4338a4fe16e83) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zurai: Verb stem + づらい emphasizes difficulty or discomfort for the person doing an action; usage overlaps with にくい.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:9fa47a40-865d-58f6-b019-0250fb93ad6e:id](../SOURCES.md#source-d820fd82d38bb664359d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_zurai, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Zurai: Verb stem + づらい emphasizes difficulty or discomfort for the person doing an action; usage overlaps with にくい.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f6bb3341-4a2f-5655-acfd-02eff04793eb:en](../SOURCES.md#source-1d386e5edea29235c901) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tagaru: Verb stem + たがる describes observable desire to act, often as たがっている for current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:f6bb3341-4a2f-5655-acfd-02eff04793eb:id](../SOURCES.md#source-13b2b58cf2ab7c5a4440) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tagaru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tagaru: Verb stem + たがる describes observable desire to act, often as たがっている for current behavior.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:ease-difficulty-and-emotional-signals tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-118 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
