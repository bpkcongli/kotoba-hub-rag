# main-091

Status peneliti: PENDING. Family: lesson-family:i-adjective-core-usage+na-adjective-core-usage.

Use case: ONBOARDING; complexity: COMPLEX; level/locale: JLPT_N5/id.

Alasan complexity: Beberapa status kemampuan/target harus dipisahkan; label route per child terpisah dari kategori complexity.

Primary: EXCLUDED_ONBOARDING_Q_NA.

## normalize

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "Kata Sifat i Sebelum Kata Benda",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "Kata Sifat na Sebelum Kata Benda",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_noun_modifier"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
      },
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000182"
  },
  "note": "Saya bisa menaruh adjektiva-i sebelum nomina, misalnya takai yama. Untuk adjektiva-na saya masih menghilangkan na. Utamakan perbedaan itu daripada mengulang yang sudah saya gunakan."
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
      "n5_i_adjective_noun_modifier"
    ],
    "confidence_rule": "Nilai dalam [0,1] didukung note; tidak menetapkan exact confidence. Klaim positif tidak menulis mastery/profil.",
    "allow_additional_claims": false
  },
  "rubric_id": "normalize-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id

{"skillCode":"n5_na_adjective_noun_modifier","ALL":"Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat.な形容詞の語幹 ＋ な ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:id

{"skillCode":"n5_i_adjective_noun_modifier","ALL":"Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’い形容詞 ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:id

{"canonical":{"grammar":{"pattern":"I Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kata Sifat i Sebelum Kata Benda","description":"Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya.","grammar":{"meaning":"Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id

{"canonical":{"grammar":{"pattern":"NA Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kata Sifat na Sebelum Kata Benda","description":"Deskripsikan kata benda dengan kata sifat na yang diikuti な.","grammar":{"meaning":"Deskripsikan kata benda dengan kata sifat na yang diikuti な."}},"localized_language":"ID"}

## recommend

Input runtime:

```json
{
  "context": {
    "targetLevel": "JLPT_N5",
    "currentLevel": "BEGINNER",
    "currentUnitSlug": "n5-descriptions-and-preferences",
    "catalog": [
      {
        "skillCode": "n5_i_adjective_noun_modifier",
        "title": "Kata Sifat i Sebelum Kata Benda",
        "lessonSlug": "i-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      },
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "title": "Kata Sifat na Sebelum Kata Benda",
        "lessonSlug": "na-adjective-core-usage",
        "unitSlug": "n5-descriptions-and-preferences",
        "trackSlug": "jlpt-n5-foundation"
      }
    ],
    "weakSkillCodes": [
      "n5_na_adjective_noun_modifier"
    ],
    "masteredSkillCodes": [
      "n5_i_adjective_noun_modifier"
    ],
    "recentMistakes": [
      {
        "skillCode": "n5_na_adjective_noun_modifier",
        "summary": "Profil awal mencatat skill ini untuk diulang."
      }
    ],
    "lessonUnderstanding": [
      {
        "lessonSlug": "i-adjective-core-usage",
        "level": 3
      },
      {
        "lessonSlug": "na-adjective-core-usage",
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
    "requestId": "91000000-0000-4000-8000-000000000183"
  }
}
```

Expected: DOMAIN_VALID_SUCCESS; route: DEEP. Snapshot awal membutuhkan pemilihan prioritas lintas lesson berdasarkan weak/mastered skills; note tidak menjadi input recommend.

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
      "na-adjective-core-usage"
    ],
    "target_skill_codes": [
      "n5_na_adjective_noun_modifier"
    ],
    "difficulty_band": "REMEDIAL",
    "difficulty_role": "Acuan pedagogis evaluator, bukan field request recommend atau kewajiban DTO.",
    "recommendation_policy": "Utamakan weak skills pada snapshot awal, atau reinforcement katalog bila tidak ada weak skill. Alternatif sah dinilai dari snapshot dan evidence; DTO tidak diwajibkan memuat alasan tertulis."
  },
  "rubric_id": "recommend-v1"
}
```

Qrels berikut usulan metadata/struktur, belum adjudikasi final. Periksa teks setiap sumber, koreksi gain0/1/2, dan cari evidence relevan lain pada universe. Unlisted tetap UNJUDGED.

- Gain usulan 1: kotobahub:lesson_content_blocks:557e8fd2-0e3b-5877-bf89-1af2f62daf1d:id

{"skillCode":"n5_na_adjective_noun_modifier","ALL":"Gunakan な untuk menghubungkan bentuk dasar kata sifat dengan kata benda setelahnya: 静かな町 berarti ‘kota yang tenang.’ Bandingkan この町は静かです, ‘Kota ini tenang,’ dengan これは静かな町です, ‘Ini kota yang tenang.’ な digunakan sebelum kata benda, bukan sebelum です di akhir kalimat.な形容詞の語幹 ＋ な ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 1: kotobahub:lesson_content_blocks:66a5b36b-acc2-536d-87c4-4d9d0d4d4600:id

{"skillCode":"n5_i_adjective_noun_modifier","ALL":"Bentuk kata sifat tetap sama tepat sebelum kata benda: 小さいかばん berarti ‘tas kecil.’ Jangan menyisipkan な atau の. Bandingkan このかばんは小さいです, ‘Tas ini kecil,’ dengan これは小さいかばんです, ‘Ini tas kecil.’い形容詞 ＋ 名詞","POLITE":null,"STANDARD":null}

- Gain usulan 2: kotobahub:skills:25fa4476-c24d-5a1b-b4c3-c10886f962a2:id

{"canonical":{"grammar":{"pattern":"I Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["I Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kata Sifat i Sebelum Kata Benda","description":"Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya.","grammar":{"meaning":"Deskripsikan kata benda dengan menempatkan kata sifat i langsung sebelumnya."}},"localized_language":"ID"}

- Gain usulan 2: kotobahub:skills:523e223e-8829-5775-a93a-ad0a4df37f8a:id

{"canonical":{"grammar":{"pattern":"NA Adjective Noun Modifier","register":"GENERAL","bunproLevel":"N5","structureLines":["NA Adjective Noun Modifier"]}},"canonical_language":"JA with source EN metadata","localized":{"title":"Kata Sifat na Sebelum Kata Benda","description":"Deskripsikan kata benda dengan kata sifat na yang diikuti な.","grammar":{"meaning":"Deskripsikan kata benda dengan kata sifat na yang diikuti な."}},"localized_language":"ID"}

## Keputusan peneliti

Catat keputusan dan notes pada review.json. Persetujuan mencakup label kompleksitas/route, reference/variasi Jepang/assessment, relevansi setiap qrel, serta family dan split. Jika konten berubah, hash review dan sampling dibentuk ulang dengan versi/riwayat yang jelas.
