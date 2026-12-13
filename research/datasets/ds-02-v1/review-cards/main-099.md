# main-099

Status peneliti: PENDING. Family: lesson-family:if-when-and-possible-cases.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N4/id.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_tara_conditional",
        "title": "Jika atau Ketika dengan たら",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_ba_conditional",
        "title": "Syarat dengan ば",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_to_conditional",
        "title": "Hasil yang Biasa Terjadi dengan と",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional",
      "n4_to_conditional"
    ],
    "masteredSkillCodes": [
      "n4_tara_conditional"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_to_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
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
    "requestId": "91000000-0000-4000-8000-000000000198"
  },
  "note": "Saya bisa memakai tara untuk rencana satu kali setelah syarat terpenuhi. Saya tertukar memakai ba dan to untuk kondisi umum dan hasil otomatis. Ulang pola lemah itu dahulu."
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Perlu membedakan klaim positif dari negasi/ketidakpastian/riwayat atau memisahkan beberapa target pada note.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "normalize",
  "requirements": [
    "Ekstrak hanya kemampuan positif yang cukup eksplisit. Hafalan, ketidakpastian, negasi dan klaim historis yang ditarik tidak menjadi mastery.",
    "Bandingkan klaim dengan note dan katalog; tidak menjadikan setiap benda atau peserta sebagai skill baru."
  ],
  "reference": {
    "expected_claim_skill_codes": [
      "n4_tara_conditional"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:id

{"skillCode":"n4_ba_conditional","ALL":"ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;.","POLITE":"この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan.","STANDARD":"この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya."}

- Gain usulan 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:id

{"skillCode":"n4_to_conditional","ALL":"と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;.","POLITE":"このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan.","STANDARD":"このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini."}

- Gain usulan 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:id

{"skillCode":"n4_tara_conditional","ALL":"Bentuk たら dari bentuk lampau biasa ditambah ら: 食べた → 食べたら. Untuk adjektiva い, gunakan 安かったら; untuk nomina atau adjektiva な, gunakan 学生だったら・暇だったら. Hasilnya mengikuti setelah syarat terpenuhi. Pola ini dapat menyatakan kemungkinan pada masa mendatang, ajakan, atau permintaan. Bentuk yang menyerupai lampau tidak otomatis menunjukkan waktu lampau: 明日、暇だったら berarti &quot;jika besok kamu senggang&quot;. Dalam cerita lampau, pola ini juga dapat memperkenalkan sesuatu yang ditemukan setelah kegiatan pertama: 家に帰ったら、手紙がありました。","POLITE":"昼ご飯を食べたら、出かけます。 Letakkan kesopanan pada verba akhir. Pertahankan bentuk biasa 食べたら sebelumnya, bukan menambahkan ら pada 食べました。","STANDARD":"昼ご飯を食べたら、出かける。 Kegiatan makan selesai dahulu, lalu pembicara pergi. Verba akhir 出かける membuat kalimat ini berbentuk biasa."}

- Gain usulan 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:id

{"canonical":{"grammar":{"pattern":"BA Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["BA Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Syarat dengan ば","description":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif.","grammar":{"meaning":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:id

{"canonical":{"grammar":{"pattern":"TO Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["TO Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hasil yang Biasa Terjadi dengan と","description":"Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と.","grammar":{"meaning":"Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:id

{"canonical":{"grammar":{"pattern":"Tara Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["Tara Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Jika atau Ketika dengan たら","description":"Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau.","grammar":{"meaning":"Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau."}},"localized_language":"ID"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
      {
        "skillCode": "n4_tara_conditional",
        "title": "Jika atau Ketika dengan たら",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_ba_conditional",
        "title": "Syarat dengan ば",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      },
      {
        "skillCode": "n4_to_conditional",
        "title": "Hasil yang Biasa Terjadi dengan と",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional",
      "n4_to_conditional"
    ],
    "masteredSkillCodes": [
      "n4_tara_conditional"
    ],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      },
      {
        "skillCode": "n4_to_conditional",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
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
    "requestId": "91000000-0000-4000-8000-000000000199"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Snapshot awal memberi satu lesson/fokus yang langsung; panjang dan ambiguitas note tidak menjadi input recommend.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "recommend",
  "requirements": [
    "Pilih tuple lesson/unit/track dan skill dari katalog awal dengan prioritas weak skills; tidak membaca note atau hasil normalize.",
    "Output DTO tidak diwajibkan memuat alasan tertulis. Penilai menjelaskan dasar penerimaan pada rationale assessment."
  ],
  "reference": {
    "allowed_lesson_slugs": [
      "if-when-and-possible-cases"
    ],
    "target_skill_codes": [
      "n4_ba_conditional",
      "n4_to_conditional"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:id

{"skillCode":"n4_ba_conditional","ALL":"ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;.","POLITE":"この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan.","STANDARD":"この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya."}

- Gain usulan 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:id

{"skillCode":"n4_to_conditional","ALL":"と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;.","POLITE":"このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan.","STANDARD":"このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini."}

- Gain usulan 1: kotobahub:lesson_content_blocks:5e23d902-3442-5b59-a166-b8d696ce6da5:id

{"skillCode":"n4_tara_conditional","ALL":"Bentuk たら dari bentuk lampau biasa ditambah ら: 食べた → 食べたら. Untuk adjektiva い, gunakan 安かったら; untuk nomina atau adjektiva な, gunakan 学生だったら・暇だったら. Hasilnya mengikuti setelah syarat terpenuhi. Pola ini dapat menyatakan kemungkinan pada masa mendatang, ajakan, atau permintaan. Bentuk yang menyerupai lampau tidak otomatis menunjukkan waktu lampau: 明日、暇だったら berarti &quot;jika besok kamu senggang&quot;. Dalam cerita lampau, pola ini juga dapat memperkenalkan sesuatu yang ditemukan setelah kegiatan pertama: 家に帰ったら、手紙がありました。","POLITE":"昼ご飯を食べたら、出かけます。 Letakkan kesopanan pada verba akhir. Pertahankan bentuk biasa 食べたら sebelumnya, bukan menambahkan ら pada 食べました。","STANDARD":"昼ご飯を食べたら、出かける。 Kegiatan makan selesai dahulu, lalu pembicara pergi. Verba akhir 出かける membuat kalimat ini berbentuk biasa."}

- Gain usulan 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:id

{"canonical":{"grammar":{"pattern":"BA Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["BA Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Syarat dengan ば","description":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif.","grammar":{"meaning":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:id

{"canonical":{"grammar":{"pattern":"TO Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["TO Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hasil yang Biasa Terjadi dengan と","description":"Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と.","grammar":{"meaning":"Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:935ccc8a-93ac-5354-9182-a40e1cb7747a:id

{"canonical":{"grammar":{"pattern":"Tara Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["Tara Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Jika atau Ketika dengan たら","description":"Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau.","grammar":{"meaning":"Jika atau ketika syarat terpenuhi, memakai bentuk lampau biasa diikuti ら; syaratnya tidak harus merujuk waktu lampau."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
