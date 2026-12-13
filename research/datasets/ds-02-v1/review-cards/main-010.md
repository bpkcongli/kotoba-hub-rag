# main-010

Status peneliti: PENDING. Family: lesson-family:necessity-prohibition-and-allowance.

Use case: PRACTICE_GENERATION; complexity: SIMPLE; level/locale: JLPT_N4/id.

Alasan complexity: Pelajar menafsirkan tidak wajib hadir sebagai larangan hadir.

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
        "skillCode": "n4_nakutemo_ii",
        "title": "Tidak Harus dengan なくてもいい",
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
        "summary": "Pelajar menafsirkan tidak wajib hadir sebagai larangan hadir."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "necessity-prohibition-and-allowance",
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
    "requestId": "91000000-0000-4000-8000-000000000020"
  },
  "questionCount": 2,
  "difficultyBand": "STANDARD",
  "questionMix": {
    "WEAK": 0.6,
    "REINFORCEMENT": 0.3,
    "STRETCH": 0.1
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: FAST. Kebutuhan latihan: Pelajar menafsirkan tidak wajib hadir sebagai larangan hadir. Satu target langsung dengan constraint terbatas.

Reference evaluator (tidak dikirim ke runtime):

```json
{
  "operation": "generate",
  "requirements": [
    "Jumlah, tipe, difficulty dan skill mengikuti request; variasi keluaran sah diperiksa dengan rubric eval-02-v2.",
    "Kebutuhan latihan pada recentMistakes menjadi konteks profil, bukan jawaban yang wajib disalin."
  ],
  "reference": {
    "question_count": 2,
    "difficulty_band": "STANDARD",
    "allowed_skill_codes": [
      "n4_nakutemo_ii"
    ],
    "answer_key_policy": "Nilai setiap soal dan kunci berdasarkan silabus serta constraint request. Tidak mewajibkan satu kalimat keluaran atau topik yang tidak ada pada input."
  },
  "rubric_id": "generate-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:e877fe97-804a-5fcc-95e0-b86c6856829c:id

{"skillCode":"n4_nakutemo_ii","ALL":"Ubah akhiran negatif ない menjadi なくてもいい: 行かない → 行かなくてもいい. Artinya &quot;tidak harus pergi&quot; atau &quot;boleh tidak pergi&quot;. Kegiatannya merupakan pilihan, bukan larangan. Perhatikan perbedaannya: 行かなければいけない mewajibkan pergi; 行かなくてもいい memperbolehkan tidak pergi.","POLITE":"明日は、学校に来なくてもいいです。 Tambahkan です untuk pernyataan sopan. Untuk situasi lampau, gunakan 来なくてもよかったです.","STANDARD":"明日は、学校に来なくてもいい。 Untuk situasi lampau, いい menjadi よかった: 昨日は、学校に来なくてもよかった。 Kehadiran tidak diwajibkan."}

- Gain usulan 2: kotobahub:skills:e949a2e3-282e-5192-8dc8-4ab092628d54:id

{"canonical":{"grammar":{"pattern":"Nakutemo II","register":"GENERAL","bunproLevel":"N4","structureLines":["Nakutemo II"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Tidak Harus dengan なくてもいい","description":"Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh.","grammar":{"meaning":"Menyatakan bahwa tindakan tidak wajib dilakukan atau tidak melakukannya pun boleh."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
