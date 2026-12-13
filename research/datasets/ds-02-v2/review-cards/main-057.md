# main-057 (DS-02 v2)

Status: PENDING review peneliti. Use case: ANSWER_EVALUATION; complexity: COMPLEX; level/locale: JLPT_N4/en.

Family: lesson-family:preparation-result-state-and-movement. Primary: CANDIDATE_PENDING_FREEZE.

Alasan complexity: Dua keadaan hasil benar tetapi klausa sebab hilang; kelengkapan dan grammar diperiksa terpisah.

[Indeks review](../REVIEW.md) | [Keputusan v2](../review.json) | [Review ADR v1](../prior-review.json) | [Jejak revisi](../revisions.json)

## Tanggapan review sebelumnya

Tambahkan batas penilaian yang disampaikan peneliti ke requirements evaluator; pertahankan input/reference yang tidak diminta berubah.

Catatan ground truth ADR v1:

Klausa sebab tamu akan datang hilang, tetapi kedua keadaan hasil dipertahankan. Meaning40/final79 didukung sebagai hilangnya detail pendukung; grammar/naturalness jawaban tetap30/10.

## evaluate: input runtime

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-sequencing-and-ongoing-actions",
    "catalog": [
      {
        "skillCode": "n4_tearu",
        "title": "Tearu",
        "lessonSlug": "preparation-result-state-and-movement",
        "unitSlug": "n4-sequencing-and-ongoing-actions",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_tearu"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_tearu",
        "summary": "Synthetic learner is practising this catalog skill; the submitted answer is assessed separately."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "preparation-result-state-and-movement",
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
    "requestId": "91000000-0000-4000-8000-000000000114"
  },
  "question": {
    "skillCode": "n4_tearu",
    "questionType": "FREE_RESPONSE",
    "promptLanguage": "EN",
    "answerLanguage": "JA",
    "sourceSentence": "Because guests are coming, the windows have been opened and name cards have been placed on the seats.",
    "referenceAnswer": "お客さんが来るので、窓が開けてあって、席に名札が置いてあります。"
  },
  "userAnswer": {
    "rawInputRomaji": "",
    "normalizedKana": "まどがあけてあって、せきになふだがおいてあります。",
    "normalizedKanji": "窓が開けてあって、席に名札が置いてあります。"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS. Route usulan: DEEP. Dua keadaan hasil benar tetapi klausa sebab hilang; kelengkapan dan grammar diperiksa terpisah. Label FAST/DEEP tetap kandidat kebutuhan evidence per operasi; tidak dituning dari hasil main.

### Ground truth

Reference dan requirements berikut untuk evaluator. Reference soal dalam input domain adalah contoh terjemahan; kunci dataset, assessment dan catatan review tidak dikirim ke runtime.

```json
{
  "operation": "evaluate",
  "requirements": [
    "Klausa sebab tamu akan datang hilang, tetapi kedua keadaan hasil dipertahankan. Meaning40/final79 didukung sebagai hilangnya detail pendukung; grammar/naturalness jawaban tetap30/10.",
    "Acuan anchor: UC-02 v3 policy.json dan gradingInstructions; materialSourceAmbiguity tetap UNGRADABLE, feedback mengikuti locale, reference hanya contoh non-eksklusif.",
    "Dua keadaan hasil benar tetapi klausa sebab hilang; kelengkapan dan grammar diperiksa terpisah.",
    "Skor memakai policy FREE_RESPONSE UC-02 v3; feedback mengikuti locale. Reference input adalah contoh non-eksklusif."
  ],
  "reference": {
    "expected_numeric_score": 79,
    "expected_is_correct": false,
    "assessment": {
      "meaning": 40,
      "grammar": 30,
      "naturalness": 10
    },
    "equivalent_submitted_answers": [
      "窓が開けてあって、席に名札が置いてあります。",
      "まどがあけてあって、せきになふだがおいてあります。"
    ],
    "reference_answer_role": "NON_EXHAUSTIVE_EXAMPLE"
  },
  "rubric_id": "evaluate-v1"
}
```

### Qrels

23 sumber dari 2 chunk eligible; 6 gain positif dan 17 gain 0. V1: 2 judgment; v2: 23. Seluruh gain v2 adalah usulan berbantuan AI yang menunggu adjudikasi peneliti. Lengkap secara universe bukan berarti sudah tervalidasi manusia.

Gain 2 = definisi skill utama; gain 1 = evidence pendukung; gain 0 = sumber yang dinilai tidak membantu kebutuhan kasus ini. Alasan disusun dari isi sumber, bukan metadata lesson saja. Periksa juga sumber yang diberi 0. Sumber yang tidak tercantum tetap UNJUDGED (gain null), bukan otomatis 0. Guidance resmi terpisah dari denominator silabus.

Filter aktual dan daftar source/chunk lengkap: [qrels-universes.json](../qrels-universes.json). Evaluate memakai locale EN dan skill utama soal. Sumber pendamping yang berada di chunk eligible tetap dinilai menurut kebutuhan isi kasus.

#### Evidence gain positif

##### Gain 1: kotobahub:lesson_content_blocks:0dbfcd2f-d062-5dc7-96ec-9abbf811c40e:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Struktur/contoh: Transitive verbて + あります 地図が貼ってあります | Transitive verbて + ある 地図が貼ってある Bentuk/contoh membantu penalaran pola yang diminta; gain1 sebagai pendukung dapat dipertahankan.

Sumber EN, lesson preparation-result-state-and-movement; checksum 5a71b240d5b36f31d304f1c0bd386c270ecc325fd5cdf52742ba9d2b367eca0c. [Katalog sumber](../SOURCES.md#source-9e596c8fe8f1b41b4beb).

```json
{
  "skillCode": "n4_tearu",
  "ALL": null,
  "POLITE": "<p>Transitive verbて + あります<br>地図が貼ってあります</p>",
  "STANDARD": "<p>Transitive verbて + ある<br>地図が貼ってある</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:8ef65753-f978-5267-ba21-fd0e902e98e6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 会議室には、いすが十脚並べてあります。

Sumber EN, lesson preparation-result-state-and-movement; checksum 4f60b978bf00e8ea6ee04cf5a0a689b0bbedddda969b93d549c4a8e8e994383e. [Katalog sumber](../SOURCES.md#source-dde32c9f124635e20723).

```json
{
  "japaneseSentence": "<p>会議室には、いすが十脚並べてあります。</p>",
  "translation": "<p>Ten chairs have been arranged in the meeting room and are ready.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:97e65c61-c6e3-5343-ad02-6c44d6c240b6:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Contoh Jepang memperagakan n4_tearu. Isi yang ditinjau: 入口に地図が貼ってあります。

Sumber EN, lesson preparation-result-state-and-movement; checksum 4bec9993c2b94fdeb42ccfaad24384610bd827a225dc5d141a8f2bdcd43da626. [Katalog sumber](../SOURCES.md#source-4e92874e1c28ec8bceb9).

```json
{
  "japaneseSentence": "<p>入口に地図が貼ってあります。</p>",
  "translation": "<p>A map has been put up at the entrance and is there now.</p>"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:9afa14f6-43c2-5a68-83e7-e14b297e0cf4:en

Usulan v2 menunggu adjudikasi peneliti. Teks mendukung n4_tearu: Prepare, describe a result, and follow a change. Uraian membahas n4_teoku, n4_tearu, n4_teiku, n4_tekuru. Isi yang ditinjau: Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.

Sumber EN, lesson preparation-result-state-and-movement; checksum 023c1d84ca232e4bf4d0ff87720be6585d8e4a7930f816b74ae435158f5d1136. [Katalog sumber](../SOURCES.md#source-7a3feece04092a861a5a).

```json
{
  "body": "<p>Japanese distinguishes doing something in advance, describing a state left by an intentional action, and following movement or change from a reference point. Compare what someone does with what is already ready.</p>",
  "title": "Prepare, describe a result, and follow a change"
}
```

##### Gain 1: kotobahub:lesson_content_blocks:b4139a3c-a88b-549a-bbce-f61e6e9ae5fb:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 1 dari review ADR v1: Menjelaskan keadaan hasil tindakan disengaja dan membatasi penggantian ている dengan てある. Teks What is already in place: Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter. Sumber eligible, terpetakan, dan sesuai level/locale/skill; saat ini belum tercantum dalam qrels operasi.

Sumber EN, lesson preparation-result-state-and-movement; checksum a048cc1d3c635bd1cf44f803a7c7fd538f23a562dcd3d8e0ebb1247a0c39517a. [Katalog sumber](../SOURCES.md#source-075a3f83e97b229d6137).

```json
{
  "body": "<p>Use a transitive verb in the te-form + ある for a state resulting from an intentional action. A transitive verb describes an action done to something, such as 貼る, to put something up. が focuses on the resulting state; を is also possible when describing preparations. Do not replace every ている with てある: the intentional action and its remaining result matter.</p>",
  "title": "What is already in place"
}
```

##### Gain 2: kotobahub:skills:d33ee947-6a60-523d-864c-9574603220e0:en

Usulan v2 menunggu adjudikasi peneliti. Terapkan usulan gain 2 dari review ADR v1: Definisi: Describe a state resulting from an intentional action using a transitive verb in the te-form + ある. Definisi menjelaskan fungsi skill yang diperlukan dalam kasus ini; gain2 mengikuti definisi lokal evidence-map, bukan skor kualitas retrieval.

Sumber EN, lesson preparation-result-state-and-movement; checksum d29f80d5aa27c849994017bd47ae652783db1a6f24c4dce6c76d3575384e4d7b. [Katalog sumber](../SOURCES.md#source-026933232d4d74a61cfc).

```json
{
  "canonical": {
    "grammar": {
      "pattern": "Tearu",
      "register": "GENERAL",
      "bunproLevel": "N4",
      "structureLines": [
        "Tearu"
      ]
    }
  },
  "canonical_language": "JA with source EN metadata",
  "localized": {
    "title": "Tearu",
    "description": "Practice the tearu pattern in the context of the lesson objective.",
    "grammar": {
      "meaning": "Describe a state resulting from an intentional action using a transitive verb in the te-form + ある."
    }
  },
  "localized_language": "EN"
}
```

#### Evidence gain 0

Teks asli tersedia melalui tautan tiap sumber. Semua baris berikut adalah keputusan usulan eksplisit yang perlu diperiksa, bukan pengisian otomatis untuk sumber yang belum dibaca.

| Sumber | Alasan usulan gain 0 |
| --- | --- |
| [kotobahub:lesson_content_blocks:226bc411-05df-5f1e-8c3b-af87f825f465:en](../SOURCES.md#source-5ce9e11eaca5fa8e7bdd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_tekuru: Verbて + きます / きました 走ってきます / 慣れてきました Verbて + くる / きた 走ってくる / 慣れてきた |
| [kotobahub:lesson_content_blocks:2f6ef3bf-eb75-5efb-b1b5-7f69fad7994c:en](../SOURCES.md#source-10fe0d6aba4c542ffa71) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teoku: Verbて + おきます 読んでおきます Verbて + おく 読む → 読んでおく |
| [kotobahub:lesson_content_blocks:3d37d700-88c8-5546-8407-19a1a775fe76:en](../SOURCES.md#source-8b890962014ec564cfc0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_request_te_kudasai, n5_reason_node, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_request_te_kudasai, n5_reason_node. Isi yang ditinjau: まだ使うので、電気はつけておいてください。 |
| [kotobahub:lesson_content_blocks:49cb61d9-88ed-54b7-8fca-6eafffe1aeb4:en](../SOURCES.md#source-c04fb57bc6a245cfd82e) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: ここから駅まで歩いていきます。 |
| [kotobahub:lesson_content_blocks:5f99dbeb-7273-53c7-a463-1d71dae13ca6:en](../SOURCES.md#source-307fe35b0d4e8dbc8ee3) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, n5_before_mae_ni, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teoku, n5_before_mae_ni. Isi yang ditinjau: 会議の前に資料を読んでおきます。 |
| [kotobahub:lesson_content_blocks:60641636-d036-57c3-a155-09e576f7f51a:en](../SOURCES.md#source-91822433f54455318141) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: 妹がこちらへ走ってきます。 |
| [kotobahub:lesson_content_blocks:77ffbe27-0319-5e01-b892-03afbdb070d1:en](../SOURCES.md#source-acd91d004cd48389c673) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_teiku. Isi yang ditinjau: これから、町の人口は少しずつ増えていきます。 |
| [kotobahub:lesson_content_blocks:8d97b003-8cbb-51cd-81aa-7af70f6283f2:en](../SOURCES.md#source-c858236d069fe61a40f2) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Casual contractions. Uraian membahas n4_teoku. Isi yang ditinjau: In casual speech, ておく becomes とく and でおく becomes どく: 買っておく → 買っとく; 読んでおく → 読んどく. Use the full form in formal situations. The request 置いておいて can become 置いといて. |
| [kotobahub:lesson_content_blocks:941a8f99-c041-5f6e-b1ed-5d504f46bc1f:en](../SOURCES.md#source-d801d226483115b5f849) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Aturan bentuk untuk n4_teiku: Verbて + いきます 増えていきます Verbて + いく 歩いていく |
| [kotobahub:lesson_content_blocks:ae6adbb0-43c3-55b2-9995-6e9dc07883ff:en](../SOURCES.md#source-349872d052856ea5e2bf) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n5_becoming_ni_naru_ku_naru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru, n5_becoming_ni_naru_ku_naru. Isi yang ditinjau: 少し寒くなってきました。 |
| [kotobahub:lesson_content_blocks:afbcd9b3-b3fd-5481-a17b-bbd19cf770e3:en](../SOURCES.md#source-51f0fd86f39d9cd43e36) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Do something for later. Uraian membahas n4_teoku. Isi yang ditinjau: Use the te-form + おく to do something for a later purpose. It also describes deliberately leaving something as it is. The purpose may be stated or understood from the situation. |
| [kotobahub:lesson_content_blocks:c2479260-db92-5bdd-803a-958b57d3d714:en](../SOURCES.md#source-6b89832e8095f31317bd) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Away and onward. Uraian membahas n4_teiku. Isi yang ditinjau: Verbて + いく can describe movement away from a reference point, often the speaker. With change, it follows development from that point onward. Not every use means physically walking away. |
| [kotobahub:lesson_content_blocks:e705351f-dd69-54c7-ba14-b34de8e61ba3:en](../SOURCES.md#source-ef53176dda0c4b645d03) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Contoh Jepang memperagakan n4_tekuru. Isi yang ditinjau: この町で一年暮らして、生活に慣れてきました。 |
| [kotobahub:lesson_content_blocks:fdd41d6f-e570-59b7-a48f-7cb505e79da1:en](../SOURCES.md#source-83e55f612c9a039c3f02) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Toward us and up to now. Uraian membahas n4_tekuru, n4_teiku. Isi yang ditinjau: Verbて + くる can describe movement toward a reference point, or going to do something and returning. With change, it follows development up to the reference point, often now, or a change beginning to become noticeable. Compare これから増えていく, increase from now onward, with 今まで増えてきた, increase leading up to now. |
| [kotobahub:skills:2f15d59a-a5f1-5145-b8a7-7dfc66e21b8f:en](../SOURCES.md#source-91591bfb6855711a16ea) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_tekuru, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Tekuru: Describe movement toward the speaker or change leading up to a reference point, using the te-form + くる.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:7fccf0b5-934d-5655-bc53-4363d20d08ef:en](../SOURCES.md#source-f24a06793eb8db66a9d0) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teoku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teoku: Do something in preparation for later, or leave a state as it is, using the te-form + おく.. Identitas fungsi berasal dari isi definisi skill ini. |
| [kotobahub:skills:cbfefe80-324d-57cf-a693-e25f974ae088:en](../SOURCES.md#source-157fc5a4c59b803cfd5a) | Usulan v2 menunggu adjudikasi peneliti. Teks membahas n4_teiku, bukan fungsi skill yang diperlukan pada operasi ini: Definisi skill Teiku: Describe movement away or development onward from a reference point, using the te-form + いく.. Identitas fungsi berasal dari isi definisi skill ini. |

## Split semantics

Catatan ADR v1:

TIDAK DITEMUKAN DUPLIKASI MAKNA LANGSUNG dalam pembandingan input/reference/note DS-01 v1, v2, v3, v4; bukan bukti statistik independensi. Sumber, contoh reference dan submitted dibandingkan dengan pilot-009–016 pada v1–v4. Tidak ditemukan terjemahan/parafrasa proposisi pilot; partikel dasar, kopula, atau negasi yang muncul sebagai prasyarat tidak otomatis menjadi target pedagogis yang diulang. Family lesson-family:preparation-result-state-and-movement tetap memerlukan adjudikasi manusia dan keputusan dependensi 45 tuple/11 kelompok lesson pada EXP-02.

Tanggapan v2:

Catatan perbandingan peneliti pada v1 dipertahankan sebagai bukti review sebelumnya, bukan approval v2 atau bukti independensi statistik. Dependensi family masih menunggu EXP-02.

Audit otomatis memeriksa ID, katalog lesson, family, proyeksi input dan reference terhadap seluruh versi pilot. Audit ini tidak membuktikan tidak ada parafrasa atau pola setara. Periksa overlap proposisi/target/prasyarat secara manual.

Main tetap 45 tuple family dan 11 kelompok lesson terhubung. Keputusan dependensi/analisis family menunggu EXP-02; 120 ID tidak berarti 120 family independen.

## Keputusan peneliti

Isi baris main-057 pada [review.json](../review.json): status, reviewer, reviewed_at, ground_truth_approved, qrels_approved, split_semantics_approved dan notes. Keputusan v1 tidak dipindahkan sebagai approval v2. Koreksi konten/label melalui versi dan binding baru sebelum persetujuan, lalu jalankan npm run ds02:v2:check. Review 120 kartu adalah review dataset sebelum main; sampling 20% menilai keluaran main pada tahap berikutnya.
