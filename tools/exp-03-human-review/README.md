# EXP-03: penyiapan penilaian manusia

Tooling offline untuk paket audit main. Dependensi: EXP-02 frozen, DS-02 v2
yang disetujui, instrumen EVAL-02 v2, serta hasil primer revisi
`exp-03-amended-primary-v1`. Tidak ada transport provider atau sesi judge.

Gunakan Node 24.22.3 dari root repository:

```sh
node --import tsx tools/exp-03-human-review/cli.ts prepare /tmp/new-exp03-human-bundle
node --import tsx tools/exp-03-human-review/cli.ts verify /tmp/new-exp03-human-bundle
node --import tsx tools/exp-03-human-review/cli.ts progress /tmp/new-exp03-human-bundle
node --import tsx tools/exp-03-human-review/cli.ts validate /tmp/new-exp03-human-bundle
```

`prepare` menolak direktori yang sudah ada. Sampling memakai daftar frozen
360 parent/480 child. Secret HMAC privat mengacak ID dan urutan bacaan;
identitas case/mode/repetition, outcome, riwayat retry, serta sumber aktual
disimpan di `private/`. Packet manusia memakai domain output, transcript
aktual dan reference DS-02; label route/complexity dan skor judge tidak ikut.
Reference recommend DS-02 sudah memuat penyesuaian DTO dan tidak diberi
overlay pilot lagi.

Bagikan hanya folder `human/`. Isi JSON per parent di `human/working/ratings/`
dan metadata penilai di `human/working/rater.json`. Template, packet dan
halaman bacaan terikat hash; berkas kerja serta timing dapat diperbarui.
Salinan byte transcript/response terpilih ada di `private/transcripts/` dan
`private/responses/`. `source-bindings.json` merekam sumber asli, termasuk
artefak awal di `artifacts/` yang perlu disimpan untuk replay verifikasi.

`verify` memeriksa hash paket dan seluruh sumber. `progress` memeriksa semua
berkas kerja, menolak perubahan packet/slot, dan memvalidasi child yang sudah
lengkap menurut schema assessment, anchor, pointer, evidence ID serta jumlah
klaim. Child parsial tetap pending. `validate` juga menuntut seluruh output
tersedia selesai dan metadata penilai/paparan aktual terisi. Command tersebut
tidak membekukan rating, menjalankan judge, menghitung ICC atau memutuskan
kebenaran semantik. Penguncian berikutnya memerlukan arsip baru, waktu aktual
dan attestasi penilai sebelum paparan hasil judge.

Paket 20% ini tidak memenuhi manual seluruh kelompok. Kebijakan frozen
18 kelompok komponen manual-all-or-NE dan audit komposit main tetap berlaku.
Hasil asli, sembilan pemilihan retry primer revisi dan biaya dipertahankan;
tooling tidak mengubah endpoint statistik, sumber skor atau hasil main.

Verifikasi tooling:

```sh
node --import tsx tools/exp-03-human-review/review.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-03-human-review/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-03-human-review/eslint.config.mjs tools/exp-03-human-review/*.ts
node node_modules/prettier/bin/prettier.cjs --check tools/exp-03-human-review
```
