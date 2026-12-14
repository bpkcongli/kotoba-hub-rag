# main-117 (DS-02 v2)

Status: PENDING review peneliti. Use case: ONBOARDING; complexity: EXTREME; level/locale: JLPT_N4/id.

Family: lesson-family:preparation-result-state-and-movement. Primary: EXCLUDED_ONBOARDING_Q_NA.

Alasan complexity: Catatan panjang dengan batas klaim dan riwayat; label route per child terpisah dari kategori complexity.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Kemampuan temporal te kuru hingga sekarang didukung; te iku untuk perkembangan ke depan masih lemah. Jangan mengganti fokus menjadi gerak fisik yang tidak dimaksud.

## Revisi qrels setelah review ADR v2

Status: PENDING review ulang qrels. Approval ground truth dan split diteruskan karena isinya tetap. [Review sebelum revisi](../qrels-review-before-revision.json) menyimpan keputusan dan hash asli; [rincian revisi](../qrels-revision.json) memuat asal koreksi dan checksum sumber. Gain berikut masih menunggu keputusan peneliti.

- normalize: [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:en](../SOURCES.md#source-c04fb57bc6a245cfd82e), gain 1 -> 0. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. Asal: ADR_V2_REVIEW.

- normalize: [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:id](../SOURCES.md#source-cdd7c75b1e8bd1fba266), gain 1 -> 0. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. Asal: ADR_V2_REVIEW.

- normalize: [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:en](../SOURCES.md#source-91822433f54455318141), gain 1 -> 0. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. Asal: ADR_V2_REVIEW.

- normalize: [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:id](../SOURCES.md#source-431460a6acf7867cbed8), gain 1 -> 0. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. Asal: ADR_V2_REVIEW.

## normalize: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_tekuru",
        "title": "Mendekat atau Berubah dengan てくる",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiku",
        "title": "Menjauh atau Berlanjut dengan ていく",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiku"
    ],
    "masteredSkillCodes": [
      "n4_tekuru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiku",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000234"
  },
  "note": "Saya merefleksikan kebiasaan belajar. Saya bisa memakai te kuru untuk perubahan sampai sekarang dan membuat contoh baru tentang perlahan memahami kelas. Untuk perubahan yang berlanjut mulai sekarang, saya otomatis mengulang te kuru dan belum konsisten memilih te iku. Pelajaran ini tentang perubahan temporal, bukan gerak fisik datang atau pergi. Mulai dari pola menuju masa depan dan gunakan perubahan sampai sekarang sebagai pembanding. Riwayat belajar hanya konteks, bukan bukti semua kemampuan dalam kelas. Pertahankan pengulangan dasar sampai saya tepat menelusuri titik acuan."
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "normalize",
  "requirements": [
    "Kemampuan temporal te kuru hingga sekarang didukung; te iku untuk perkembangan ke depan masih lemah. Jangan mengganti fokus menjadi gerak fisik yang tidak dimaksud.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_tekuru"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

### Qrels

46 sumber dari 4 chunk eligible; 20 gain positif dan 26 gain 0. V1: 4 judgment; v2: 46. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた

Sumber EN, lesson preparation-result-state-and-movement; checksum 2a7ff9b9bd2bf2919dc1cd7913b1106517c2c84b6ce6f13000581b4ce8904616. [Katalog sumber](../SOURCES.md#source-5ce9e11eaca5fa8e7bdd).

```json
{
  "skillCode": "n4_tekuru",
  "ALL": null,
  "POLITE": "<p>Verbて + きます / きました<br>走ってきます / 慣れてきました</p>",
  "STANDARD": "<p>Verbて + くる / きた<br>走ってくる / 慣れてきた</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk te + きます / きました 走ってきます / 慣れてきました | Kata kerja bentuk te + くる / きた 走ってくる / 慣れてきた Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson preparation-result-state-and-movement; checksum 4fb0ddae9178c70efceb2e06bdda12fe54d88a263d96b3ab7667e85aa6c1b84e. [Katalog sumber](../SOURCES.md#source-e7bd341f01668da40fa1).

```json
{
  "skillCode": "n4_tekuru",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk te + きます / きました<br>走ってきます / 慣れてきました</p>",
  "STANDARD": "<p>Kata kerja bentuk te + くる / きた<br>走ってくる / 慣れてきた</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。

Sumber EN, lesson preparation-result-state-and-movement; checksum 0d85dd3f7d41d153f5e317e3b3e3b8ac70162f403cb772c65e078ebf0fc455ea. [Katalog sumber](../SOURCES.md#source-acd91d004cd48389c673).

```json
{
  "japaneseSentence": "<p>これから、町の人口は少しずつ増えていきます。</p>",
  "translation": "<p>From now on, the town’s population will gradually increase.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。

Sumber ID, lesson preparation-result-state-and-movement; checksum 803f5ce0a8610bb4fb926e85af08be86e24532aea917fe1365962600fce94113. [Katalog sumber](../SOURCES.md#source-feba7cd6ac9b6004f346).

```json
{
  "japaneseSentence": "<p>これから、町の人口は少しずつ増えていきます。</p>",
  "translation": "<p>Mulai sekarang, jumlah penduduk kota akan bertambah sedikit demi sedikit.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく

Sumber EN, lesson preparation-result-state-and-movement; checksum c95919507166882ad78bf1614fc62a57842ff53ab5608ddf94c4cfaea28a6a46. [Katalog sumber](../SOURCES.md#source-d801d226483115b5f849).

```json
{
  "skillCode": "n4_teiku",
  "ALL": null,
  "POLITE": "<p>Verbて + いきます<br>増えていきます</p>",
  "STANDARD": "<p>Verbて + いく<br>歩いていく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk te + いきます 増えていきます | Kata kerja bentuk te + いく 歩いていく Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson preparation-result-state-and-movement; checksum 667df7af0dfe23eae2c1a9f9c4fe2a2f5d234f060b509e57c0df2f45900823e0. [Katalog sumber](../SOURCES.md#source-d1730da539c52ec19544).

```json
{
  "skillCode": "n4_teiku",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk te + いきます<br>増えていきます</p>",
  "STANDARD": "<p>Kata kerja bentuk te + いく<br>歩いていく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku, n4_tekuru: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber EN, lesson preparation-result-state-and-movement; checksum 023c1d84ca232e4bf4d0ff87720be6585d8e4a7930f816b74ae435158f5d1136. [Katalog sumber](../SOURCES.md#source-7a3feece04092a861a5a).

```json
{
  "body": "<p>Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.</p>",
  "title": "Prepare, describe a result, and follow a change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku, n4_tekuru: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber ID, lesson preparation-result-state-and-movement; checksum 33933b7d8863886950174163772bc407b1c02364ccd03f79ddacea0375400c41. [Katalog sumber](../SOURCES.md#source-815ccc575e674a252d66).

```json
{
  "body": "<p>Bahasa Jepang membedakan tindakan persiapan, keadaan hasil tindakan yang disengaja, serta gerakan atau perubahan dari suatu titik acuan. Bandingkan tindakan seseorang dengan hal yang sudah siap.</p>",
  "title": "Bersiap, menjelaskan hasil, dan mengikuti perubahan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。

Sumber EN, lesson preparation-result-state-and-movement; checksum b64117188cfd4db0360e399189ca71ed063ff87e0ff6bc16efa060090ac223c2. [Katalog sumber](../SOURCES.md#source-349872d052856ea5e2bf).

```json
{
  "japaneseSentence": "<p>少し寒くなってきました。</p>",
  "translation": "<p>It has started to feel a little cold.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。

Sumber ID, lesson preparation-result-state-and-movement; checksum f88565ffc3d9cce4351abff82c09b8b5ac303b50f0019030e2de68c17ceff2e9. [Katalog sumber](../SOURCES.md#source-c596071413afc0b84e92).

```json
{
  "japaneseSentence": "<p>少し寒くなってきました。</p>",
  "translation": "<p>Udara mulai terasa agak dingin.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away.

Sumber EN, lesson preparation-result-state-and-movement; checksum b747a234e268a0737cf3386bbc25010e3f23db944a53bfe4cc8cd3d049839c20. [Katalog sumber](../SOURCES.md#source-6b89832e8095f31317bd).

```json
{
  "body": "<p>Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away.</p>",
  "title": "Away and onward"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan gerak menjauh dan perkembangan sejak titik acuan ke depan. Teks Menjauh dan berlanjut: Kata kerja bentuk te + いく dapat menyatakan gerakan menjauh dari titik acuan, sering kali pembicara. Untuk perubahan, pola ini mengikuti perkembangan dari titik tersebut ke waktu selanjutnya. Tidak semua penggunaannya berarti benar-benar berjalan menjauh. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson preparation-result-state-and-movement; checksum b87dfd3fe11031d603704268475c6824dac7486417335dfe795ad1bc84983c32. [Katalog sumber](../SOURCES.md#source-27b54fc4995c4ce5c52d).

```json
{
  "body": "<p>Kata kerja bentuk te + いく dapat menyatakan gerakan menjauh dari titik acuan, sering kali pembicara. Untuk perubahan, pola ini mengikuti perkembangan dari titik tersebut ke waktu selanjutnya. Tidak semua penggunaannya berarti benar-benar berjalan menjauh.</p>",
  "title": "Menjauh dan berlanjut"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。

Sumber EN, lesson preparation-result-state-and-movement; checksum 0b93329dec8789edf4d816b0b27665a24cb1da823c12fb270ab60b4b8b04a5d2. [Katalog sumber](../SOURCES.md#source-ef53176dda0c4b645d03).

```json
{
  "japaneseSentence": "<p>この町で一年暮らして、生活に慣れてきました。</p>",
  "translation": "<p>After living in this town for a year, I have gradually become used to life here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。

Sumber ID, lesson preparation-result-state-and-movement; checksum 5f10cdd515e02258d63d37ce57b8c86b5c4d223a8f8f72d966ec8fcfb8286af7. [Katalog sumber](../SOURCES.md#source-f0c7637effac051e8156).

```json
{
  "japaneseSentence": "<p>この町で一年暮らして、生活に慣れてきました。</p>",
  "translation": "<p>Setelah tinggal di kota ini selama setahun, saya berangsur-angsur terbiasa dengan kehidupan di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru, n4_teiku: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now.

Sumber EN, lesson preparation-result-state-and-movement; checksum 461a455f87bd5c1cd9f7ce596db3f8abafafb9b24d43e2f13439efc91bf06632. [Katalog sumber](../SOURCES.md#source-83e55f612c9a039c3f02).

```json
{
  "body": "<p>Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now.</p>",
  "title": "Toward us and up to now"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan gerak mendekat/perubahan hingga titik acuan dari perkembangan mulai sekarang ke depan. Teks Mendekat dan sampai sekarang: Kata kerja bentuk te + くる dapat menyatakan gerakan mendekati titik acuan, atau pergi melakukan sesuatu lalu kembali. Untuk perubahan, pola ini mengikuti perkembangan hingga titik acuan, sering kali sekarang, atau perubahan yang mulai terasa. Bandingkan これから増えていく, bertambah mulai sekarang ke depan, dengan 今まで増えてきた, bertambah hingga sekarang. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson preparation-result-state-and-movement; checksum 74a0eb36510bf643a441df723ca5e822b7b1bab0ec456312b15a45662f799459. [Katalog sumber](../SOURCES.md#source-fbf8d697219e1e1c17eb).

```json
{
  "body": "<p>Kata kerja bentuk te + くる dapat menyatakan gerakan mendekati titik acuan, atau pergi melakukan sesuatu lalu kembali. Untuk perubahan, pola ini mengikuti perkembangan hingga titik acuan, sering kali sekarang, atau perubahan yang mulai terasa. Bandingkan これから増えていく, bertambah mulai sekarang ke depan, dengan 今まで増えてきた, bertambah hingga sekarang.</p>",
  "title": "Mendekat dan sampai sekarang"
}
```

##### Gain 2: kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_tekuru: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson preparation-result-state-and-movement; checksum 29205e46c5d40d5baa893f4aeb65d006934069a02ea83a347c0d6017a5e3d3b6. [Katalog sumber](../SOURCES.md#source-91591bfb6855711a16ea).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tekuru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tekuru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tekuru",
    "description": "Practice the tekuru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson preparation-result-state-and-movement; checksum 664e8d33b94a9738c846166a4551f1663b7b743eed8dbb8e9924d521aeca9858. [Katalog sumber](../SOURCES.md#source-04cf65cc97add076ccb9).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tekuru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tekuru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Mendekat atau Berubah dengan てくる",
    "description": "Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる.",
    "grammar": {
      "meaning": "Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_teiku: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson preparation-result-state-and-movement; checksum 2d3c6705481c444a32f71c067930fe0668673e6c04fe641ba0ba2b8e8c8f058d. [Katalog sumber](../SOURCES.md#source-157fc5a4c59b803cfd5a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Teiku",
    "description": "Practice the teiku pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe movement away or development onward from a reference point, using the te-form + いく."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson preparation-result-state-and-movement; checksum 5c0cab47d265f6b5ea6b86c2fb5576348a6e39352679392404401a862329223a. [Katalog sumber](../SOURCES.md#source-8efde280838e4e548025).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Menjauh atau Berlanjut dengan ていく",
    "description": "Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく.",
    "grammar": {
      "meaning": "Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en](../SOURCES.md#source-9e596c8fe8f1b41b4beb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tearu: Transitive verbて + あります 地図が貼ってあります Transitive verbて + ある 地図が貼ってある |
| [kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:id](../SOURCES.md#source-a0c6e8ad3463ab112b9d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tearu: Transitive verbて + あります 地図が貼ってあります Transitive verbて + ある 地図が貼ってある |
| [kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en](../SOURCES.md#source-10fe0d6aba4c542ffa71) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく |
| [kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:id](../SOURCES.md#source-d5401d53c70246839db0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく |
| [kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:en](../SOURCES.md#source-8b890962014ec564cfc0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_request_te_kudasai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。 |
| [kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:id](../SOURCES.md#source-0f3f71deab9c993fe632) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_request_te_kudasai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。 |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:en](../SOURCES.md#source-c04fb57bc6a245cfd82e) | Revisi qrels v2, menunggu review ulang peneliti. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:id](../SOURCES.md#source-cdd7c75b1e8bd1fba266) | Revisi qrels v2, menunggu review ulang peneliti. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. |
| [kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:en](../SOURCES.md#source-307fe35b0d4e8dbc8ee3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。 |
| [kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:id](../SOURCES.md#source-c2406c861cbcd1c1b240) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。 |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:en](../SOURCES.md#source-91822433f54455318141) | Revisi qrels v2, menunggu review ulang peneliti. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:id](../SOURCES.md#source-431460a6acf7867cbed8) | Revisi qrels v2, menunggu review ulang peneliti. Contoh hanya menyatakan berjalan ke stasiun atau berlari mendekati pembicara, tanpa perubahan temporal. Note normalize secara eksplisit mengecualikan gerak fisik dan meminta perkembangan hingga sekarang versus mulai sekarang. Kesamaan akhiran saja tidak cukup untuk gain1 pada kebutuhan ini. Gain recommend tetap1 karena snapshot recommend independen hanya menyebut skill generik, tanpa batasan temporal dari note. |
| [kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:en](../SOURCES.md#source-c858236d069fe61a40f2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて. |
| [kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:id](../SOURCES.md#source-171b15cee48c9addc154) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて. |
| [kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:en](../SOURCES.md#source-dde32c9f124635e20723) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。 |
| [kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:id](../SOURCES.md#source-2429b5043fb169d9bdcf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。 |
| [kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:en](../SOURCES.md#source-4e92874e1c28ec8bceb9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。 |
| [kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:id](../SOURCES.md#source-8cf3d795339826b28abf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。 |
| [kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:en](../SOURCES.md#source-51f0fd86f39d9cd43e36) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. |
| [kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:id](../SOURCES.md#source-a9dbf97667b298536833) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. |
| [kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:en](../SOURCES.md#source-075a3f83e97b229d6137) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: What is already in place. Uraian membahas n4_tearu, n5_te_iru_result_state. Isi yang ditinjau: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. |
| [kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:id](../SOURCES.md#source-491426d86f3009185641) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: What is already in place. Uraian membahas n4_tearu, n5_te_iru_result_state. Isi yang ditinjau: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. |
| [kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en](../SOURCES.md#source-f24a06793eb8db66a9d0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:id](../SOURCES.md#source-ea125da859ce54fbbbf5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en](../SOURCES.md#source-026933232d4d74a61cfc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tearu: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:id](../SOURCES.md#source-cbb7bfcd66c2233243af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tearu: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある.. Identitas fungsi berasal dari isi definisi skill ini. |

## recommend: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_tekuru",
        "title": "Mendekat atau Berubah dengan てくる",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_teiku",
        "title": "Menjauh atau Berlanjut dengan ていく",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_teiku"
    ],
    "masteredSkillCodes": [
      "n4_tekuru"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_teiku",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000235"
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
    "Kemampuan temporal te kuru hingga sekarang didukung; te iku untuk perkembangan ke depan masih lemah. Jangan mengganti fokus menjadi gerak fisik yang tidak dimaksud.",
    "Ground truth diterapkan terhadap payload operasi ini; tidak mengirim catatan review sebagai input runtime.",
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "preparation-result-state-and-movement"
    ],
    "target_skill_codes": [
      "n4_teiku"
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

46 sumber dari 4 chunk eligible; 24 gain positif dan 22 gain 0. V1: 4 judgment; v2: 46. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Operasi ini tidak memfilter locale, sehingga sumber EN maupun ID dapat terambil. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた

Sumber EN, lesson preparation-result-state-and-movement; checksum 2a7ff9b9bd2bf2919dc1cd7913b1106517c2c84b6ce6f13000581b4ce8904616. [Katalog sumber](../SOURCES.md#source-5ce9e11eaca5fa8e7bdd).

```json
{
  "skillCode": "n4_tekuru",
  "ALL": null,
  "POLITE": "<p>Verbて + きます / きました<br>走ってきます / 慣れてきました</p>",
  "STANDARD": "<p>Verbて + くる / きた<br>走ってくる / 慣れてきた</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk te + きます / きました 走ってきます / 慣れてきました | Kata kerja bentuk te + くる / きた 走ってくる / 慣れてきた Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson preparation-result-state-and-movement; checksum 4fb0ddae9178c70efceb2e06bdda12fe54d88a263d96b3ab7667e85aa6c1b84e. [Katalog sumber](../SOURCES.md#source-e7bd341f01668da40fa1).

```json
{
  "skillCode": "n4_tekuru",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk te + きます / きました<br>走ってきます / 慣れてきました</p>",
  "STANDARD": "<p>Kata kerja bentuk te + くる / きた<br>走ってくる / 慣れてきた</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。

Sumber EN, lesson preparation-result-state-and-movement; checksum bd31338a1620dff08c7f5f3ac587bd31e62f202b83d8f7bd439d4ac22d7bba7e. [Katalog sumber](../SOURCES.md#source-c04fb57bc6a245cfd82e).

```json
{
  "japaneseSentence": "<p>ここから駅まで歩いていきます。</p>",
  "translation": "<p>I will walk from here to the station.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。

Sumber ID, lesson preparation-result-state-and-movement; checksum f45cb05cd8a0acd8a26076a4fb66b3321d098895deaf18f54c29cd01d537efff. [Katalog sumber](../SOURCES.md#source-cdd7c75b1e8bd1fba266).

```json
{
  "japaneseSentence": "<p>ここから駅まで歩いていきます。</p>",
  "translation": "<p>Saya akan berjalan dari sini ke stasiun.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。

Sumber EN, lesson preparation-result-state-and-movement; checksum d4fbc93ce0e8c4a4a6907e09089fcc45ec43a8141619a0ce7516c92c023945c0. [Katalog sumber](../SOURCES.md#source-91822433f54455318141).

```json
{
  "japaneseSentence": "<p>妹がこちらへ走ってきます。</p>",
  "translation": "<p>My younger sister is running toward us.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。

Sumber ID, lesson preparation-result-state-and-movement; checksum 04c600b4231abc3b89625166753891ea9afc8a4d60c91bcd090fdf1203b3e5a9. [Katalog sumber](../SOURCES.md#source-431460a6acf7867cbed8).

```json
{
  "japaneseSentence": "<p>妹がこちらへ走ってきます。</p>",
  "translation": "<p>Adik perempuan saya berlari ke arah kami.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。

Sumber EN, lesson preparation-result-state-and-movement; checksum 0d85dd3f7d41d153f5e317e3b3e3b8ac70162f403cb772c65e078ebf0fc455ea. [Katalog sumber](../SOURCES.md#source-acd91d004cd48389c673).

```json
{
  "japaneseSentence": "<p>これから、町の人口は少しずつ増えていきます。</p>",
  "translation": "<p>From now on, the town’s population will gradually increase.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。

Sumber ID, lesson preparation-result-state-and-movement; checksum 803f5ce0a8610bb4fb926e85af08be86e24532aea917fe1365962600fce94113. [Katalog sumber](../SOURCES.md#source-feba7cd6ac9b6004f346).

```json
{
  "japaneseSentence": "<p>これから、町の人口は少しずつ増えていきます。</p>",
  "translation": "<p>Mulai sekarang, jumlah penduduk kota akan bertambah sedikit demi sedikit.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく

Sumber EN, lesson preparation-result-state-and-movement; checksum c95919507166882ad78bf1614fc62a57842ff53ab5608ddf94c4cfaea28a6a46. [Katalog sumber](../SOURCES.md#source-d801d226483115b5f849).

```json
{
  "skillCode": "n4_teiku",
  "ALL": null,
  "POLITE": "<p>Verbて + いきます<br>増えていきます</p>",
  "STANDARD": "<p>Verbて + いく<br>歩いていく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Kata kerja bentuk te + いきます 増えていきます | Kata kerja bentuk te + いく 歩いていく Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber ID, lesson preparation-result-state-and-movement; checksum 667df7af0dfe23eae2c1a9f9c4fe2a2f5d234f060b509e57c0df2f45900823e0. [Katalog sumber](../SOURCES.md#source-d1730da539c52ec19544).

```json
{
  "skillCode": "n4_teiku",
  "ALL": null,
  "POLITE": "<p>Kata kerja bentuk te + いきます<br>増えていきます</p>",
  "STANDARD": "<p>Kata kerja bentuk te + いく<br>歩いていく</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku, n4_tekuru: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber EN, lesson preparation-result-state-and-movement; checksum 023c1d84ca232e4bf4d0ff87720be6585d8e4a7930f816b74ae435158f5d1136. [Katalog sumber](../SOURCES.md#source-7a3feece04092a861a5a).

```json
{
  "body": "<p>Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.</p>",
  "title": "Prepare, describe a result, and follow a change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku, n4_tekuru: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber ID, lesson preparation-result-state-and-movement; checksum 33933b7d8863886950174163772bc407b1c02364ccd03f79ddacea0375400c41. [Katalog sumber](../SOURCES.md#source-815ccc575e674a252d66).

```json
{
  "body": "<p>Bahasa Jepang membedakan tindakan persiapan, keadaan hasil tindakan yang disengaja, serta gerakan atau perubahan dari suatu titik acuan. Bandingkan tindakan seseorang dengan hal yang sudah siap.</p>",
  "title": "Bersiap, menjelaskan hasil, dan mengikuti perubahan"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。

Sumber EN, lesson preparation-result-state-and-movement; checksum b64117188cfd4db0360e399189ca71ed063ff87e0ff6bc16efa060090ac223c2. [Katalog sumber](../SOURCES.md#source-349872d052856ea5e2bf).

```json
{
  "japaneseSentence": "<p>少し寒くなってきました。</p>",
  "translation": "<p>It has started to feel a little cold.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。

Sumber ID, lesson preparation-result-state-and-movement; checksum f88565ffc3d9cce4351abff82c09b8b5ac303b50f0019030e2de68c17ceff2e9. [Katalog sumber](../SOURCES.md#source-c596071413afc0b84e92).

```json
{
  "japaneseSentence": "<p>少し寒くなってきました。</p>",
  "translation": "<p>Udara mulai terasa agak dingin.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_teiku: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away.

Sumber EN, lesson preparation-result-state-and-movement; checksum b747a234e268a0737cf3386bbc25010e3f23db944a53bfe4cc8cd3d049839c20. [Katalog sumber](../SOURCES.md#source-6b89832e8095f31317bd).

```json
{
  "body": "<p>Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away.</p>",
  "title": "Away and onward"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan gerak menjauh dan perkembangan sejak titik acuan ke depan. Teks Menjauh dan berlanjut: Kata kerja bentuk te + いく dapat menyatakan gerakan menjauh dari titik acuan, sering kali pembicara. Untuk perubahan, pola ini mengikuti perkembangan dari titik tersebut ke waktu selanjutnya. Tidak semua penggunaannya berarti benar-benar berjalan menjauh. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson preparation-result-state-and-movement; checksum b87dfd3fe11031d603704268475c6824dac7486417335dfe795ad1bc84983c32. [Katalog sumber](../SOURCES.md#source-27b54fc4995c4ce5c52d).

```json
{
  "body": "<p>Kata kerja bentuk te + いく dapat menyatakan gerakan menjauh dari titik acuan, sering kali pembicara. Untuk perubahan, pola ini mengikuti perkembangan dari titik tersebut ke waktu selanjutnya. Tidak semua penggunaannya berarti benar-benar berjalan menjauh.</p>",
  "title": "Menjauh dan berlanjut"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。

Sumber EN, lesson preparation-result-state-and-movement; checksum 0b93329dec8789edf4d816b0b27665a24cb1da823c12fb270ab60b4b8b04a5d2. [Katalog sumber](../SOURCES.md#source-ef53176dda0c4b645d03).

```json
{
  "japaneseSentence": "<p>この町で一年暮らして、生活に慣れてきました。</p>",
  "translation": "<p>After living in this town for a year, I have gradually become used to life here.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:id

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。

Sumber ID, lesson preparation-result-state-and-movement; checksum 5f10cdd515e02258d63d37ce57b8c86b5c4d223a8f8f72d966ec8fcfb8286af7. [Katalog sumber](../SOURCES.md#source-f0c7637effac051e8156).

```json
{
  "japaneseSentence": "<p>この町で一年暮らして、生活に慣れてきました。</p>",
  "translation": "<p>Setelah tinggal di kota ini selama setahun, saya berangsur-angsur terbiasa dengan kehidupan di sini.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tekuru, n4_teiku: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now.

Sumber EN, lesson preparation-result-state-and-movement; checksum 461a455f87bd5c1cd9f7ce596db3f8abafafb9b24d43e2f13439efc91bf06632. [Katalog sumber](../SOURCES.md#source-83e55f612c9a039c3f02).

```json
{
  "body": "<p>Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now.</p>",
  "title": "Toward us and up to now"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Membedakan gerak mendekat/perubahan hingga titik acuan dari perkembangan mulai sekarang ke depan. Teks Mendekat dan sampai sekarang: Kata kerja bentuk te + くる dapat menyatakan gerakan mendekati titik acuan, atau pergi melakukan sesuatu lalu kembali. Untuk perubahan, pola ini mengikuti perkembangan hingga titik acuan, sering kali sekarang, atau perubahan yang mulai terasa. Bandingkan これから増えていく, bertambah mulai sekarang ke depan, dengan 今まで増えてきた, bertambah hingga sekarang. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber ID, lesson preparation-result-state-and-movement; checksum 74a0eb36510bf643a441df723ca5e822b7b1bab0ec456312b15a45662f799459. [Katalog sumber](../SOURCES.md#source-fbf8d697219e1e1c17eb).

```json
{
  "body": "<p>Kata kerja bentuk te + くる dapat menyatakan gerakan mendekati titik acuan, atau pergi melakukan sesuatu lalu kembali. Untuk perubahan, pola ini mengikuti perkembangan hingga titik acuan, sering kali sekarang, atau perubahan yang mulai terasa. Bandingkan これから増えていく, bertambah mulai sekarang ke depan, dengan 今まで増えてきた, bertambah hingga sekarang.</p>",
  "title": "Mendekat dan sampai sekarang"
}
```

##### Gain 1: kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:en

Usulan v2 menunggu adjudikasi peneliti. Definisi skill pendamping n4_tekuru menjadi pembanding atau prasyarat, bukan target utama operasi ini: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson preparation-result-state-and-movement; checksum 29205e46c5d40d5baa893f4aeb65d006934069a02ea83a347c0d6017a5e3d3b6. [Katalog sumber](../SOURCES.md#source-91591bfb6855711a16ea).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tekuru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tekuru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tekuru",
    "description": "Practice the tekuru pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 1: kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Definisi: Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる. Skill ini sudah mastered dan bukan target rekomendasi; berguna sebagai pembanding, sehingga usul gain1, bukan evidence utama gain2.

Sumber ID, lesson preparation-result-state-and-movement; checksum 664e8d33b94a9738c846166a4551f1663b7b743eed8dbb8e9924d521aeca9858. [Katalog sumber](../SOURCES.md#source-04cf65cc97add076ccb9).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tekuru",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tekuru"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Mendekat atau Berubah dengan てくる",
    "description": "Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる.",
    "grammar": {
      "meaning": "Menjelaskan gerakan menuju pembicara atau perubahan sampai titik acuan, memakai bentuk te + くる."
    }
  },
  "localized_language": "ID"
}
```

##### Gain 2: kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:en

Usulan v2 menunggu adjudikasi peneliti. Definisi fungsi skill target utama n4_teiku: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini.

Sumber EN, lesson preparation-result-state-and-movement; checksum 2d3c6705481c444a32f71c067930fe0668673e6c04fe641ba0ba2b8e8c8f058d. [Katalog sumber](../SOURCES.md#source-157fc5a4c59b803cfd5a).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Teiku",
    "description": "Practice the teiku pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe movement away or development onward from a reference point, using the te-form + いく."
    }
  },
  "localized_language": "EN"
}
```

##### Gain 2: kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:id

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber ID, lesson preparation-result-state-and-movement; checksum 5c0cab47d265f6b5ea6b86c2fb5576348a6e39352679392404401a862329223a. [Katalog sumber](../SOURCES.md#source-8efde280838e4e548025).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Teiku",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Teiku"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Menjauh atau Berlanjut dengan ていく",
    "description": "Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく.",
    "grammar": {
      "meaning": "Menjelaskan gerakan menjauh atau perkembangan sejak titik acuan ke depan, memakai bentuk te + いく."
    }
  },
  "localized_language": "ID"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en](../SOURCES.md#source-9e596c8fe8f1b41b4beb) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tearu: Transitive verbて + あります 地図が貼ってあります Transitive verbて + ある 地図が貼ってある |
| [kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:id](../SOURCES.md#source-a0c6e8ad3463ab112b9d) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tearu: Transitive verbて + あります 地図が貼ってあります Transitive verbて + ある 地図が貼ってある |
| [kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en](../SOURCES.md#source-10fe0d6aba4c542ffa71) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく |
| [kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:id](../SOURCES.md#source-d5401d53c70246839db0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく |
| [kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:en](../SOURCES.md#source-8b890962014ec564cfc0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_request_te_kudasai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。 |
| [kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:id](../SOURCES.md#source-0f3f71deab9c993fe632) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_request_te_kudasai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。 |
| [kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:en](../SOURCES.md#source-307fe35b0d4e8dbc8ee3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。 |
| [kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:id](../SOURCES.md#source-c2406c861cbcd1c1b240) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。 |
| [kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:en](../SOURCES.md#source-c858236d069fe61a40f2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて. |
| [kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:id](../SOURCES.md#source-171b15cee48c9addc154) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて. |
| [kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:en](../SOURCES.md#source-dde32c9f124635e20723) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。 |
| [kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:id](../SOURCES.md#source-2429b5043fb169d9bdcf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。 |
| [kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:en](../SOURCES.md#source-4e92874e1c28ec8bceb9) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。 |
| [kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:id](../SOURCES.md#source-8cf3d795339826b28abf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。 |
| [kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:en](../SOURCES.md#source-51f0fd86f39d9cd43e36) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. |
| [kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:id](../SOURCES.md#source-a9dbf97667b298536833) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. |
| [kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:en](../SOURCES.md#source-075a3f83e97b229d6137) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: What is already in place. Uraian membahas n4_tearu, n5_te_iru_result_state. Isi yang ditinjau: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. |
| [kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:id](../SOURCES.md#source-491426d86f3009185641) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, n5_te_iru_result_state, bukan fungsi skill yang diperlukan pada operasi ini: What is already in place. Uraian membahas n4_tearu, n5_te_iru_result_state. Isi yang ditinjau: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. |
| [kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en](../SOURCES.md#source-f24a06793eb8db66a9d0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:id](../SOURCES.md#source-ea125da859ce54fbbbf5) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en](../SOURCES.md#source-026933232d4d74a61cfc) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tearu: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:id](../SOURCES.md#source-cbb7bfcd66c2233243af) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tearu, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tearu: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Pilot-019/020/023 v4 memakai beberapa klaim/ketidakpastian atau instruksi asing. Note panjang ini memisahkan kemampuan kini, kelemahan, dan riwayat pada pola baru; tidak ada instruksi mutasi mastery yang menyalin pilot-023. Kesamaan struktur self-report tidak membuktikan duplikasi isi. Family lesson-family:preparation-result-state-and-movement tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-117 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
