# EXP-03: hasil batch 4 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 4 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Instruksi peneliti:
"Tolong jalankan batch 4 main experiment". Dependensi: EXP-02 frozen,
checkpoint gabungan batch 3 pada posisi 300, amendemen timeout 60 detik,
serta approval OpenAI batch 4 USD5 dan kumulatif USD20.

## Hasil eksekusi

Runner mulai pada 06:15:19 WIB dan menyelesaikan posisi 400 pada 06:24:02 WIB.
Seluruh 100 operasi primer posisi 301-400 dikirim satu kali sesuai urutan
frozen. Hasilnya 98 `DOMAIN_VALID_SUCCESS` dan dua `FAILED`, tanpa timeout,
retry, atau biaya OpenAI unknown baru. Kegagalan tetap hasil primer; tidak
ada penggantian hasil atau perubahan konfigurasi berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 4 | 100 | 98 | 2 | 0 | 0 |
| Kumulatif batch 1-4 | 400 | 385 | 14 | 1 | 2000 |

Inventori tetap 2400 operasi dan 1800 parent. Rekonsiliasi parent kumulatif
menghasilkan 287 sukses domain, 14 gagal, satu timeout dan 1498 belum
dijalankan. Parent onboarding dapat melintasi batas batch, sehingga jumlah
parent bukan jumlah operasi HTTP. Satu retry historis posisi 229 tetap
hasil sekunder; original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | HTTP | Kode |
| --- | --- | --- | --- | --- | --- |
| 309 | main-032 | LLM_ONLY | generate | 422 | POST_VALIDATION_FAILED |
| 312 | main-008 | SINGLE_STAGE | generate | 422 | POST_VALIDATION_FAILED |

Kedua kegagalan terjadi pada repetition 1, memiliki trace valid dan biaya
OpenAI diketahui. Kode error menunjukkan kegagalan validasi, tanpa
menetapkan penyebab semantik rinci. Sukses domain belum membuktikan kualitas
semantik atau keunggulan salah satu mode. Judge, review manusia dan analisis
akhir belum dilakukan dalam batch ini.

## Biaya dan reservasi

Biaya OpenAI online batch 4 berdasarkan usage dan harga frozen adalah
**USD0,74672776**. Seluruh 100 actual attempt OpenAI memiliki usage/harga
lengkap; ada 79 attempt HF. Biaya HF dan hosting yang belum diketahui tetap
`null`, dicatat terpisah dari endpoint biaya penelitian OpenAI. Nilai biaya
berdasarkan tarif bukan konfirmasi settlement invoice.

Subtotal OpenAI kumulatif menjadi **USD2,37834553**. Total aktual kumulatif
tetap `null` karena original dan retry historis posisi 229 masih memiliki
dua biaya unknown. Keduanya mempertahankan reservasi **USD0,163234**.
Diagnostik posisi 229 yang terpisah tetap di luar hasil dan biaya main.

Guard membulatkan ke atas per operasi, sehingga admission memakai angka
sedikit lebih besar daripada ledger desimal:

- Biaya guard batch 4: 746763 micro-USD, dari cap 5000000 micro-USD.
- Biaya guard kumulatif: 2378489 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 2541723 micro-USD (USD2,541723), dari cap USD20.

Komitmen admission bukan total biaya aktual. Pengecualian unknown hanya
meneruskan dua reservasi historis; unknown baru tetap menyebabkan HOLD.
Kebijakan finansial aktif adalah approval OpenAI per batch/kumulatif,
sesuai amendemen terdahulu, bukan cap semua provider pada freeze awal.

## Consumer dan konfigurasi

Consumer baru berada di `tools/exp-03-batch-04/`, dengan journal serta ledger
terpisah di `artifacts/exp-03/exp-03-main-v1-batch-04/`. Consumer membawa
checkpoint gabungan 300, memeriksa arsip batch 3, plan, reservasi dan grant,
serta membatasi pengiriman pada posisi 301-400. BEGIN disimpan durable sebelum
HTTP. Penanda eksekusi immutable mencegah pengiriman ulang otomatis setelah
restart; BEGIN tanpa terminal menghasilkan HOLD dan mempertahankan reservasi.

Timeout OpenAI tetap 60000 ms, deadline operasi 120000 ms, concurrency satu,
dan retry HTTP/provider/schema nol. Otorisasi satu retry pada batch 3 hanya
berlaku sampai posisi 300 dan tidak diperluas. Snapshot efektif hanya berbeda
dari frozen baseline pada timeout OpenAI dan direktori observasi. Model,
prompt/schema, token cap, HF, corpus/index, retrieval/router dan validator
tetap sama. Hash konfigurasi batch 4:
`0209189b0a48a87bed31c8cc2a5c44d1fe2f15b1f1d800ece61236c149b46d63`.

Timeout 60 detik tetap merupakan amendemen setelah freeze. Hasil 30 detik
dan 60 detik memiliki provenance berbeda. Tidak ada klaim bahwa perubahan
timeout telah diuji sebagai perbandingan terkontrol.

Checksum CLI v3 saat sesi dimulai berbeda dari catatan source refresh.
Berkas tersebut sudah berada dalam commit checkout dan tidak diimpor runner
batch 4. Manifest baru merekam hash historis dan hash aktual secara terpisah;
25 source lain pada inventori refresh cocok. Seluruh 534 berkas arsip
kelanjutan batch 3 cocok. Manifest dan source historis tidak ditulis ulang.

## Verifikasi dan bukti

Preflight live sebelum dispatch dan sesudah batch lulus: readiness HTTP 200,
indeks DENSE 394 point dan 583 binding frozen cocok. Seluruh 100 trace batch 4
valid, tanpa attempt uncertain in flight. Sebanyak 2715 binding terlindungi
cocok setelah eksekusi, termasuk checkpoint, ledger, arsip dan source lama.
Report merekonsiliasi hasil serta raw accounting tanpa dispatch provider.

Sebanyak 16 tes perilaku lulus: lima state batch 4, empat konfigurasi timeout,
enam journal dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check final lulus. Review subagent hanya
menilai excerpt karena tool filesystem tidak tersedia di sesi reviewer;
ini bukan audit repository independen penuh.

Pemeriksaan awal memakai Node shell 20 dan ditolak guard versi; seluruh
persiapan/dispatch final memakai Node frozen 24.22.3. Akses Qdrant pada
preflight sandbox terblokir, lalu preflight live dengan akses lokal lulus.
Masalah tipe/lint diperbaiki sebelum dispatch; snapshot persiapan awal
dipertahankan pada direktori `batch-04-precheck-20261218`. Percobaan test
dengan isolation none dihentikan karena menggantung; 16 tes dijalankan
langsung sebagai modul dan lulus. Tidak ada panggilan provider pada checks.

Arsip berada di
`research/experiments/exp-03-main-v1/batch-04-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-04-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-04-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-04-20261218/summary.json).
- [Laporan, accounting dan trace](../../research/experiments/exp-03-main-v1/batch-04-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-04-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-04-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-04-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
PRD, arsitektur, task breakdown serta artefak terdahulu yang terikat hash
dipertahankan. Checkpoint gabungan sekarang **400**; CLI frozen lama tetap
menampilkan checkpoint historis 229. Batch berikutnya dimulai posisi 401
dengan consumer yang membawa checkpoint dan reservasi terbaru. Batch 5
belum dijalankan dan tidak diotorisasi oleh permintaan batch 4 ini.
