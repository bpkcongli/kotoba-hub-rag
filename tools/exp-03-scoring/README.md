# EXP-03: judge dan rekonsiliasi penilaian main

Tooling ini melanjutkan penilaian manusia EXP-03. Dependensinya adalah primer
`exp-03-amended-primary-v1`, paket manusia yang telah dikunci, instrumen
`eval-02-v2`, DS-02 v2, dan kebijakan sumber skor EXP-02 frozen.

Gunakan Node 24.22.3 dari root repository. `verify-freeze` memeriksa snapshot
rating beserta metadata penilai, seluruh binding arsip, packet, serta sumber
asli. `export` membuat direktori baru secara eksklusif. Ekspor berisi 2.333
task untuk output valid; 67 operasi gagal dipertahankan dalam mapping privat.
Sampel manusia tetap 360 parent/480 child, dengan 467 task judge tersedia.

```sh
node --import tsx tools/exp-03-scoring/cli.ts verify-freeze artifacts/exp-03/exp-03-main-v1-human-frozen-20261219
node --import tsx tools/exp-03-scoring/cli.ts export artifacts/exp-03/exp-03-main-v1-human-frozen-20261219 /tmp/new-exp03-scoring
node --import tsx tools/exp-03-scoring/sessions.ts plan /tmp/new-exp03-scoring/export /tmp/new-exp03-scoring/sessions
```

Setiap task menerima prompt/rubric/schema frozen dan packet aktual. Tidak ada
rating manusia, mapping mode, label evaluasi router, atau riwayat implementasi
dalam prompt. Packet audit dicocokkan persis dengan snapshot manusia.
Reference memakai DS-02 aktual; overlay reference pilot tidak diterapkan ulang.

## Eksekusi judge

Launcher diadaptasi dari `tools/eval-02/v2-sessions.ts`; source pilot tidak
diubah. Client tetap Codex 0.177.3, model `gpt-6.1-sol`, reasoning `medium`.
Client sementara dipasang di `/tmp/exp03-codex-client-0.177.3`, tanpa
instalasi global. Hanya login ChatGPT yang diterima. API key, pembelian kredit,
model fallback dan retry aplikasi ditolak. Keputusan anggaran yang berlaku
adalah amendemen EXP-03 pada 16 Desember 2026, termasuk batas Pro-only judge;
pengeluaran dan usage yang tidak tersedia tetap null.

```sh
node --import tsx tools/exp-03-scoring/cli.ts batches /tmp/new-exp03-scoring /tmp/new-exp03-batches
```

Planner membagi seluruh task ke 24 batch: 23 batch berisi 100 sesi dan satu
batch terakhir 33 sesi. Sebanyak 467 task sampel audit ditempatkan lebih dahulu.
Manifest batch mengikat ekspor dan request; membuat antrean tidak menjalankan
judge atau memberi izin untuk dispatch otomatis.

Antrean aktual berada di
`research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/`.
Batch setelah 100 sesi pertama hanya dijalankan saat peneliti meminta lanjut.
Untuk menjalankan satu batch yang sudah diotorisasi, gunakan file batch tersebut:

```sh
node --import tsx tools/exp-03-scoring/sessions.ts run-batch artifacts/exp-03/exp-03-main-v1-scoring-20261219/export artifacts/exp-03/exp-03-main-v1-scoring-20261219/sessions research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/batch-02.json research/experiments/exp-03-main-v1/human-review-return-20261219/failure-reconciliation-01.json
```

`run-batch` hanya memilih task pada file batch yang belum memiliki artefak attempt.
Task terminal dilewati, sehingga melanjutkan batch yang sama tidak mengirim ulang.
Sesi baru memakai direktori kosong, konteks repository dan tool dinonaktifkan,
dengan maksimum tiga sesi bersamaan. Event JSONL diaudit untuk session ID,
turn selesai, error dan pemakaian tool. Output langsung divalidasi terhadap
request dan assessment frozen. Bukti pemilihan model berasal dari argumen
client; served revision dan retry internal provider tidak terverifikasi.

Checkpoint ditulis dan kedua log dibuka secara eksklusif sebelum dispatch.
Proses berhenti ketika ada sesi gagal atau tidak pasti; checkpoint tanpa hasil,
artefak tanpa checkpoint, dan task asing menahan kelanjutan. Jangan menghapus
checkpoint untuk mengulangi task. Riwayat kegagalan terminal harus direkonsiliasi
dengan hash result sebelum melanjutkan task lain. Receipt tersebut tidak
mengizinkan retry. `UNKNOWN` tetap menahan eksekusi.

Sesi awal memakai launcher sebelum pembatasan batch; salinan source historisnya
disimpan pada `launcher-before-batches/` dalam evidence pengembalian. Batas
gelombang awal diubah saat penjadwalan, tanpa menghentikan sesi model aktif.
Satu response menyalin task ID kurang satu karakter dan dipertahankan sebagai
`FAILED`, tanpa perbaikan response atau retry. Receipt rekonsiliasi mencatat
alasan tersebut. Import main dilakukan lewat `audit`.

## Audit dan sumber skor

```sh
node --import tsx tools/exp-03-scoring/cli.ts audit artifacts/exp-03/exp-03-main-v1-human-frozen-20261219 artifacts/exp-03/exp-03-main-v1-scoring-20261219 /tmp/new-exp03-audit
```

Command ini membuat snapshot import, pasangan manusia/judge, serta laporan.
Snapshot parsial mencatat task belum dieksekusi dan checkpoint belum selesai;
ICC serta keputusan judge ditahan sampai seluruh sampel mencapai status
terminal. Gagal dan unknown tidak menjadi nol. Tidak ada inference pada
command audit.

Audit lengkap memakai ICC(A,1), ambang point estimate 0,75, bootstrap cluster
kasus berstrata 10.000 kali dan seed instrumen frozen. Q4 generate/evaluate
dan Q3 onboarding diaudit terpisah. Hasil constant/undefined tetap NE.
Delapan belas kelompok manual-all-or-NE tidak dapat memakai skor judge
berdasarkan ICC sampel yang tinggi. Cakupan manual dihitung menurut identitas
output valid seluruh mode/repetition; sampel saja tidak memenuhi seluruh
kelompok. Komposit tidak dibentuk dari campuran komponen manusia/judge.

Audit belum menjadi analisis statistik akhir EXP-04 atau penutupan EXP-03.
Penutupan memerlukan rekonsiliasi cakupan judge, keputusan sumber skor/NE,
seluruh outcome dan biaya, serta bukti handoff yang dapat diverifikasi.

## Verifikasi

```sh
node --import tsx tools/exp-03-scoring/scoring.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-03-scoring/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-03-scoring/eslint.config.mjs tools/exp-03-scoring/*.ts
node node_modules/prettier/bin/prettier.cjs --check tools/exp-03-scoring
```
