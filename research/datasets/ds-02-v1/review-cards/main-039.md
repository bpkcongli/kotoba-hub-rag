# main-039

Status peneliti: PENDING. Family: lesson-family:if-when-and-possible-cases.

Use case: PRACTICE_GENERATION; complexity: EXTREME; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar menerapkan akhiran syarat yang sama pada hasil otomatis, saran hipotetis, dan prosedur darurat.

Primary: CANDIDATE_PENDING_FREEZE.

## generate

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N4",
    "currentLevel": "JLPT_N5",
    "currentUnitSlug": "n4-conditions-reasons-and-advice",
    "catalog": [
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
      },
      {
        "skillCode": "n4_baai_wa",
        "title": "Dalam Keadaan Tertentu dengan 場合は",
        "lessonSlug": "if-when-and-possible-cases",
        "unitSlug": "n4-conditions-reasons-and-advice",
        "trackSlug": "jlpt-n4-expansion"
      }
    ],
    "weakSkillCodes": [
      "n4_ba_conditional"
    ],
    "masteredSkillCodes": [],
    "recentMistakes": [
      {
        "skillCode": "n4_ba_conditional",
        "summary": "Pelajar menerapkan akhiran syarat yang sama pada hasil otomatis, saran hipotetis, dan prosedur darurat."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "if-when-and-possible-cases",
        "level": 1
      }
    ],
    "allowedQuestionTypes": [
      "FREE_RESPONSE",
      "SLOT_FILL"
    ]
  },
  "language": {
    "instructionLocale": "id",
    "feedbackLocale": "id",
    "translationLocale": "id"
  },
  "metadata": {
    "requestId": "91000000-0000-4000-8000-000000000078"
  },
  "questionCount": 16,
  "difficultyBand": "STRETCH",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Kebutuhan latihan: Pelajar menerapkan akhiran syarat yang sama pada hasil otomatis, saran hipotetis, dan prosedur darurat. Perlu menyatukan constraint/kontras target, bukan hanya lookup satu fakta.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 16,
    "difficulty_band": "STRETCH",
    "allowed_skill_codes": [
      "n4_ba_conditional",
      "n4_to_conditional",
      "n4_baai_wa"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:00f2d234-08e2-5503-b089-12c3ab2c6019:id

{"skillCode":"n4_ba_conditional","ALL":"ば menyatakan syarat yang mengarah pada suatu hasil. Untuk verba godan, ubah bunyi akhir dari baris う ke bunyi baris え, lalu tambahkan ば: 行く → 行けば. Untuk verba ichidan, ganti る dengan れば: 食べる → 食べれば. Bentuk tidak beraturannya adalah する → すれば dan 来る → くれば. Untuk adjektiva い, ganti い terakhir dengan ければ: 安い → 安ければ. Akhiran negatif ない menjadi なければ: 降らない → 降らなければ. Untuk nomina dan adjektiva な, gunakan ならば tanpa だ: 学生ならば・静かならば. Bentuk singkat なら juga digunakan. Bentuk-bentuk ini menyatakan syarat, bukan kemampuan yang berarti &quot;bisa&quot;.","POLITE":"この道をまっすぐ行けば、駅に着きます。 Bentuk kondisional tetap 行けば. Verba akhir 着きます memberikan akhiran sopan.","STANDARD":"この道をまっすぐ行けば、駅に着く。 Berjalan lurus di jalan ini menjadi syaratnya; tiba di stasiun menjadi hasilnya."}

- Gain usulan 1: kotobahub:lesson_content_blocks:5045da4a-7a0f-56e1-aaf9-6aa5b48117f0:id

{"skillCode":"n4_to_conditional","ALL":"と kondisional sering menghubungkan situasi dengan akibat yang alami, otomatis, atau berulang: 春になると、暖かくなります。 Tambahkan pola ini pada verba nonlampau bentuk biasa atau adjektiva い. Setelah nomina atau adjektiva な, sertakan だ: 子どもだと・静かだと. Penggunaan ini menjelaskan hasil yang mengikuti dalam situasi tersebut. Pola ini tidak berarti semua hasil di dunia nyata pasti terjadi. Jangan gunakan pola akibat ini untuk permintaan atau ajakan seperti &quot;tolong telepon&quot; atau &quot;ayo pergi&quot;.","POLITE":"このボタンを押すと、ドアが開きます。 Pertahankan bentuk biasa 押す sebelum と; verba akhir 開きます membuat kalimat ini sopan.","STANDARD":"このボタンを押すと、ドアが開く。 Terbukanya pintu merupakan hasil otomatis dari menekan tombol ini."}

- Gain usulan 1: kotobahub:lesson_content_blocks:bdae8c3f-73ff-513e-b04d-b55e2abbf6f6:id

{"skillCode":"n4_baai_wa","ALL":"場合は, dibaca ばあいは, berarti &quot;jika terjadi&quot; atau &quot;dalam keadaan&quot;. Pola ini berguna untuk memberikan petunjuk bagi situasi tertentu: 雨の場合は、教室に集まってください。 Gunakan verba bentuk biasa atau adjektiva い sebelum 場合は. Hubungkan adjektiva な dengan な, dan nomina dengan の: 簡単な場合は・雨の場合は. Situasinya boleh menjadi kemungkinan dalam acara yang sudah direncanakan; tidak harus sepenuhnya tidak terduga.","POLITE":"雨が降る場合は、教室に集まってください。 Akhiran permintaan membuat petunjuknya sopan. Pertahankan bentuk biasa 降る sebelum 場合は.","STANDARD":"雨が降る場合は、教室に集まる。 Klausa pertama menentukan keadaannya; klausa kedua menyatakan apa yang dilakukan dalam keadaan itu."}

- Gain usulan 2: kotobahub:skills:027581fd-d083-52b0-ab4c-f3867dce4c3f:id

{"canonical":{"grammar":{"pattern":"BA Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["BA Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Syarat dengan ば","description":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif.","grammar":{"meaning":"Menyatakan syarat dengan bentuk ば pada kata kerja, kata sifat, atau bentuk negatif."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:3350057e-674c-5f0a-9df5-dec9fee9adb2:id

{"canonical":{"grammar":{"pattern":"TO Conditional","register":"GENERAL","bunproLevel":"N4","structureLines":["TO Conditional"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Hasil yang Biasa Terjadi dengan と","description":"Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と.","grammar":{"meaning":"Menghubungkan syarat dengan hasil yang lazim, otomatis, atau berulang memakai と."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:3b8bb1af-a313-5ffe-a86f-2e2f769bcef2:id

{"canonical":{"grammar":{"pattern":"Baai WA","register":"GENERAL","bunproLevel":"N4","structureLines":["Baai WA"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Dalam Keadaan Tertentu dengan 場合は","description":"Menjelaskan tindakan dalam kasus atau keadaan tertentu, memakai 場合は.","grammar":{"meaning":"Menjelaskan tindakan dalam kasus atau keadaan tertentu, memakai 場合は."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
