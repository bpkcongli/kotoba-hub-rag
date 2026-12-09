# EVAL-02 — Judge Codex GPT-6.1 Sol melalui ekspor/impor JSON

Tanggal: 5 Desember 2026. Status: adapter berkas tersedia; kalibrasi aktual belum tersedia. Pengguna mengoreksi maksud pemilihan model: **judge adalah Codex dengan GPT-6.1 Sol**, memakai paket di sesi Codex terpisah, lalu hasil JSON diimpor. Perubahan ini menggantikan adapter pemanggilan Responses API langsung yang dibuat sebelumnya. Tidak ada pemanggilan judge aktual pada kedua tahap implementasi.

Pembaruan 9 Desember 2026: [instrumen EVAL-02A](EVAL-02A-pilot-readiness.md) telah disetujui untuk pilot. Gunakan bundle baru dengan binding konfigurasi yang disetujui; bundle/template historis tetap menjadi bukti versi sebelumnya.

## Alur dan ownership

```text
Output generator dan transcript aktual
  → paket anonim manusia/judge
  → ekspor satu task penilaian per paket scoreable
  → operator membuka sesi Codex baru dengan GPT-6.1 Sol
  → simpan respons JSON dan metadata sesi
  → impor serta validasi hasil
  → pasangkan dengan rating manusia yang sudah dikunci
  → analisis EVAL-01/ICC
```

`tools/eval-02/packets.ts` membentuk paket dari output/transcript DS-01 v2. `judge.ts` membentuk request, instruksi dan schema respons serta memvalidasi assessment. `judge-run.ts` menyediakan plan, ekspor dan impor berkas. `workflow-cli.ts` menjadi entrypoint. Tooling ini tidak menjalankan Codex, SDK, subprocess model, HTTP inference atau pembelian kredit. Tidak diperlukan API key untuk ekspor/impor. Runtime generator dan tiga mode eksperimen tidak berubah.

Model dan reasoning yang harus dipilih operator adalah `gpt-6.1-sol`/medium. Sesi baru per paket, tanpa tools atau repository context, telah disetujui untuk pilot pada 9 Desember 2026. Konfigurasi tersebut belum dikalibrasi atau disetujui untuk freeze. Parameter yang tidak dapat diamati, termasuk temperature, seed dan output cap client, tetap null. Client version dicatat jika tersedia. Model/revision yang benar-benar dilayani tidak dibuktikan oleh label model di UI atau oleh pernyataan model sendiri.

## 1. Bentuk paket dari output pilot

```bash
mkdir -p artifacts/eval-02
npm run eval02:packets -- output-pilot.json artifacts/eval-02/pilot-bundle-new
```

Kontrak impor generator tetap `eval-02-output-import-v1`. Contoh lengkap ada pada `research/evaluation/eval-02-v1/packet-example.json`, berlabel **SYNTHETIC_TEST**, dengan tiga output evaluasi buatan. Contoh ini tidak menjadi rating atau hasil pilot aktual.

Root impor berisi `schemaVersion`, `provenance` (`OBSERVED_OUTPUTS` atau `SYNTHETIC_TEST`), `datasetSha256`, `transcriptAttestation=ACTUAL_GENERATOR_MESSAGES_WITHOUT_RECONSTRUCTION` dan `observations`. Setiap observasi memiliki `caseId`, `mode`, `repetition=1`, `operation`, `outcome`, `domainOutput`, `transcript` serta `transcriptSha256`. Subset observasi diperbolehkan; seluruh jadwal 72 parent/96 slot operasi tetap dipertahankan. Main dataset/repetition lain memerlukan versi/harness tersendiri.

Output `DOMAIN_VALID_SUCCESS` harus lolos schema/domain validation. Transcript berisi tepat `{instructions, input}`, yaitu pesan aktual yang diberikan kepada generator. `input` adalah JSON dari serializer `generationInput()`, termasuk evidence terpilih yang benar-benar diberikan. Hash transcript adalah SHA-256 dari UTF-8 `JSON.stringify(transcript)` dengan urutan properti seperti contoh. Input dibandingkan dengan serializer atas payload DS-01; selected evidence tidak diambil dari qrels atau dicari ulang. LLM_ONLY dengan selected context ditolak.

Status selain success memakai `domainOutput`, `transcript` dan `transcriptSha256` null. `EXPECTED_REJECTION` hanya diterima bila DS-01 mengharapkannya. Detail kegagalan tetap berada pada arsip runtime. Hash/attestasi tidak membuktikan secara independen bahwa transcript pernah dikirim ke provider. EXP-00 belum menyediakan ekspor transcript; exporter aktual perlu merekam pesan saat call berlangsung, mengikatnya ke execution dan menyimpan arsip privat.

Direktori bundle memiliki:

- `human/review.md`, `human/rating-sheet.json`, `human/rubric.json`: paket dan lembar rating manusia tanpa skor judge/identitas mode.
- `judge/packets.json`: output sukses yang siap dinilai.
- `private/identity-key.json`: mapping identitas, outcome asli dan evidence; tidak dibagikan kepada judge atau penilai manusia.
- `summary.json`, `bindings.json`: coverage, provenance serta checksum.

Output unavailable ditampilkan seragam pada lembar manusia dan tidak dinilai semantik. Private mapping mempertahankan N/A expected rejection versus NE failure/missing. Keduanya tidak diganti nol. Evidence memakai ID lokal `input`, `instructions` dan `context-N`; reference correctness terpisah dari supplied evidence faithfulness. Teks domain tidak diubah. Rubric bersama dapat menyebut definisi semua mode; mode aktual suatu output tidak diberikan. Isi output/evidence tetap dapat mengungkap perlakuan secara tidak langsung.

## 2. Ekspor task untuk Codex

Plan offline bersifat read-only:

```bash
npm run eval02:judge -- artifacts/eval-02/pilot-bundle-new
```

Ekspor task ke direktori baru:

```bash
npm run eval02:judge -- artifacts/eval-02/pilot-bundle-new artifacts/eval-02/codex-tasks-new
```

Setiap task memiliki folder `<reviewId>-<operation>` berisi `prompt.txt`, `request.json`, `packet.json`, `rubric.json` dan `response.schema.json`. `prompt.txt` sudah memuat instruksi, rubric, packet dan schema yang diperlukan; kirim isi file itu saja ke sesi baru. Ekspor juga menghasilkan `manifest.json`, `submissions.schema.json`, `submission-template.json` dan `README.md` untuk operator. Target harus belum ada; direktori dibuat 0700 dan berkas 0600.

Request memiliki task ID anonim dan hash yang mengikat packet/config/prompt/rubric/schema. Importer memeriksa hash inventory serta membangun ulang konten task yang diharapkan. Mengedit prompt lalu menghitung ulang checksum manifest tidak membuat hasilnya cocok dengan task asli.

## 3. Penilaian di sesi Codex terpisah

Jika operator Codex juga menjadi penilai manusia, isi dan kunci rating manusia **sebelum menjalankan sesi judge**. Menyalin JSON manual dapat memperlihatkan skor/rationale judge, sehingga menyimpan report di direktori terpisah saja tidak cukup. Urutan judge lalu manusia hanya dipakai jika operator berbeda menyimpan hasil judge tanpa memperlihatkannya kepada penilai. Jangan memakai rating yang telah terpapar skor judge sebagai rating blind untuk ICC. Importer tidak dapat membuktikan urutan paparan ini; attestasi blinding pada instrumen ICC tetap diperlukan.

1. Buka sesi Codex baru di workspace kosong, tanpa repository penelitian, riwayat generator atau instruksi proyek ini. Pilih GPT-6.1 Sol dan reasoning medium secara eksplisit. Jangan memakai model auto atau fallback.
2. Berikan hanya `prompt.txt` dari satu folder task. Jangan memberi direktori parent, private mapping, dataset, rating manusia atau hasil judge lain. Jangan memakai sesi implementasi percakapan ini sebagai sesi judge.
3. Judge diminta tidak memakai tools, web, subagent atau berkas di luar paket. Jika client/instruksi sesi tidak memungkinkan isolasi tersebut, catat sebagai gagal/unknown dan jangan mengklaim hasil terisolasi. Instruksi dalam prompt tidak dapat meniadakan instruksi platform yang lebih tinggi.
4. Simpan respons mentah sebagai objek JSON, tanpa code fence atau pengeditan skor. Respons memiliki tepat `taskId`, `requestSha256` dan `assessment`. `assessment` berisi claim inventory, ratings dan rationale sesuai schema EVAL-02.
5. Operator mengisi salinan `submission-template.json`. Gunakan `status=SCORED`, tempel objek JSON pada `response`, lalu isi metadata `session` yang benar-benar diamati. Jangan meminta judge mengarang model/version/usage/biaya.

Contoh bentuk metadata sesi, dengan placeholder yang harus diganti operator:

```json
{
  "model": "gpt-6.1-sol",
  "reasoningEffort": "medium",
  "sessionReference": "<ID sesi atau label operator yang unik>",
  "referenceKind": "OPERATOR_LABEL",
  "modelSelectionEvidence": "<catatan pemilihan model dan reasoning yang diamati operator>",
  "clientVersion": null,
  "contextIsolated": true,
  "externalToolsUsed": false,
  "usage": null,
  "costUsd": null
}
```

Gunakan `referenceKind=CLIENT_SESSION_ID` hanya jika client menyediakan ID sesi tersebut. Label operator bukan provider request ID. Satu referensi sesi tidak boleh dipakai untuk dua task. Metadata ini adalah attestasi operator, bukan verifikasi otomatis serving, konteks tersembunyi atau independensi evaluator. Saat gagal atau outcome belum diketahui, gunakan `FAILED`/`UNKNOWN` dan `response=null`; bila sesi belum dijalankan, gunakan `NOT_EXECUTED` dengan `session=null`. Simpan transcript/refusal/error asli secara privat untuk audit.

Tidak ada auto-retry. Jangan memperbaiki skor atau mengulang penilaian diam-diam. Rejudge membutuhkan versi/cohort dan catatan seluruh upaya; salinan hasil lama tetap disimpan. Default satu sesi per paket perlu diuji pada pilot, termasuk kapasitas kerja operator dan penggunaan kuota.

## 4. Impor hasil JSON

```bash
npm run eval02:judge-import -- artifacts/eval-02/pilot-bundle-new artifacts/eval-02/codex-tasks-new submissions-filled.json artifacts/eval-02/codex-import-new
```

Root berkas submission memakai `schemaVersion=eval-02-codex-submissions-v1`, provenance sama dengan bundle dan array `submissions`. Setiap entri memiliki `taskId`, `requestSha256`, `status`, `response` serta `session`. Salin template ke berkas baru; jangan mengubah artefak task asli. Subset hasil boleh diimpor, tetapi entri task tidak boleh duplikat. Hasil tetap terikat model dan config saat ekspor; perubahan config membuat bundle lama stale.

Importer menolak task/hash yang tidak cocok, model/reasoning yang berbeda, reuse sesi, contextIsolated false, tools yang dipakai, provenance salah dan metadata/status yang bertentangan. Schema/anchor, dukungan claim/evidence, pointer output, applicability dan rasio faithfulness diperiksa dengan evaluator lokal. Mode asli berasal dari mapping privat, tidak dari tebakan judge.

Assessment tidak valid dicatat sebagai `INVALID_RESPONSE`, dengan pesan validasi dan raw submission yang tetap tersimpan. Nilai kualitasnya NE, bukan nol. Report memuat seluruh 96 slot: hasil valid, invalid, failure/unknown, belum diimpor serta output generator unavailable. Outputnya `submissions.json` (salinan byte input) dan `report.json` pada direktori baru yang tidak boleh sudah ada. Jangan bagikan direktori import kepada penilai manusia sebelum rating manusia dikunci.

Pemilihan model/isolasi yang diattestasi tidak membuktikan akurasi semantik. Validasi struktur juga tidak membuktikan kelengkapan claim inventory atau kesesuaian dengan manusia.

## Accounting dan kalibrasi

Ekspor/impor mencatat `toolingProviderCalls=0`, karena tooling tidak memanggil model. Jumlah sesi yang dicatat operator dipisahkan dari jumlah inference internal Codex, retry provider dan usage yang tidak dapat diamati. Field terakhir tetap null; jangan menyebut satu sesi Codex sebagai tepat satu panggilan model.

Tarif token Responses API tidak digunakan untuk memperkirakan biaya langganan/kuota Codex. Estimasi maupun biaya aktual yang belum diketahui tetap null, bukan nol atau gratis. Alokasi langganan/credits, bila dibutuhkan penelitian, memerlukan aturan dan bukti terpisah sebelum freeze. Seluruh biaya judge tetap terpisah dari online request generator.

Penilai manusia memakai rubric yang sama dan mengunci rating beserta hash/timestamp sebelum melihat hasil judge. Setelahnya gunakan mapping privat untuk memasangkan hasil, hitung child/parent dengan EVAL-01 dan susun input ICC. Skor judge/manusia tidak langsung dirata-ratakan. Tidak ada seal/import rating manusia atau ekspor ICC otomatis dalam adapter ini. Instrumen ICC yang sudah tersedia menerima konfigurasi Codex manual dan tetap menghasilkan `finalCalibrationApproved=false` sampai peneliti menilai bukti.

Reference/rubric dan metode instrumen telah disetujui untuk pilot pada EVAL-02A. Pilot aktual, ICC ≥0,75 atau manual fallback serta gate main freeze masih belum selesai. Menggunakan Codex tidak menjadikan AI validator manusia independen, dan tidak menghapus kebutuhan kalibrasi.

## Bukti dan riwayat

`npm run check` lulus dengan 959 test unit, termasuk 27 test EVAL-02 (sembilan test jalur Codex manual), checks kontrak/boundary, typecheck, lint, format dan build. CLI ekspor tiga task serta impor satu assessment sintetis berhasil; dua slot scoreable lain tetap belum diimpor dan seluruh 96 slot tetap tercatat. Tidak ada sesi judge aktual. Node yang diuji 24.22.1/npm 11.19.1; pin 24.22.3 belum diuji.

[Bukti Codex manual](EVAL-02-codex-verification-20261205.json) dan [audit binding koreksi](EVAL-02-codex-binding-20261205.json) mencatat verifikasi perubahan ini. Bukti `EVAL-02-adapter-verification-20261205.json` serta `EVAL-02-adapter-binding-20261205.json` adalah snapshot historis tahap API langsung yang telah digantikan. Angka/checksum lama tidak menjadi bukti untuk adapter Codex baru. Keduanya tidak memuat hasil penilaian model aktual.

[OpenAI Docs: Models](https://learn.chatgpt.com/docs/models?surface=cli) mencantumkan GPT-6.1 Sol di Codex. [OpenAI Docs: Pricing](https://learn.chatgpt.com/docs/pricing) menjelaskan penggunaan paket/credits Codex; tarif API tidak dipakai sebagai tarif sesi berlangganan. Ketersediaan akun, konfigurasi sesi aktual dan revision tetap perlu dicatat operator.
