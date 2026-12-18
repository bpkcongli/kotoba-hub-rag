# EXP-03: hasil batch 8 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 8 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Peneliti meminta:
"Tolong jalankan batch 8 main experiment". Prasyaratnya adalah paket EXP-02
frozen, checkpoint gabungan 700, amendemen timeout 60 detik dan approval
OpenAI batch 8 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 10:00:02 WIB dan menutup posisi 800 pada 10:13:18 WIB.
Seluruh 100 operasi primer posisi 701-800 dikirim satu kali sesuai urutan
frozen. Hasilnya 96 `DOMAIN_VALID_SUCCESS` dan empat `FAILED`, tanpa timeout,
retry atau biaya OpenAI unknown baru. Model, prompt, threshold dan
konfigurasi tidak disesuaikan berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 8 | 100 | 96 | 4 | 0 | 0 |
| Kumulatif batch 1-8 | 800 | 772 | 27 | 1 | 1600 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
568 sukses domain, 27 gagal, satu timeout dan 1204 belum dijalankan. Parent
onboarding memiliki dua child operation, sehingga jumlah parent berbeda
dari operasi HTTP. Satu retry historis posisi 229 tetap hasil sekunder;
original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 710 | main-031 | LLM_ONLY | generate | 2 | 422 | POST_VALIDATION_FAILED |
| 731 | main-062 | ADAPTIVE | evaluate | 2 | 422 | POST_VALIDATION_FAILED |
| 732 | main-062 | LLM_ONLY | evaluate | 2 | 422 | POST_VALIDATION_FAILED |
| 789 | main-032 | SINGLE_STAGE | generate | 2 | 422 | POST_VALIDATION_FAILED |

Seluruh kegagalan memiliki trace valid dan biaya OpenAI diketahui. Hasil
pertama dipertahankan tanpa retry. Kode error tidak menetapkan penyebab
semantik rinci. Repetition 2 berasal dari jadwal frozen. Sukses domain belum
membuktikan kualitas semantik atau keunggulan salah satu mode.

## Biaya dan reservasi

Biaya OpenAI online batch 8 berdasarkan usage dan harga frozen adalah
**USD0,94201922**, dari cap USD5. Seluruh 100 actual attempt OpenAI memiliki
usage/harga lengkap; ada 89 attempt HF. Angka tarif ini bukan konfirmasi
settlement invoice. HF, hosting dan biaya lain yang belum diketahui tetap
`null` dan terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD4,66765752**. Total aktual kumulatif
tetap `null` karena biaya original dan retry historis posisi 229 masih
unknown. Reservasi keduanya sebesar **USD0,163234** tetap ditahan. Biaya
diagnostik terpisah tidak digabungkan ke biaya main.

Guard membulatkan biaya ke atas per operasi. Pada akhir batch:

- Biaya guard batch 8: 942057 micro-USD.
- Biaya guard kumulatif: 4667955 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 4831189 micro-USD (USD4,831189), dari cap USD20.

Komitmen admission bukan total biaya aktual. Approval aktif membatasi
OpenAI per batch dan kumulatif sesuai amendemen terdahulu. Unknown baru
menyebabkan HOLD; reservasi historis tidak diubah menjadi biaya aktual.

## Consumer dan provenance

Consumer baru berada di `tools/exp-03-batch-08/`, dengan ledger/journal
di `artifacts/exp-03/exp-03-main-v1-batch-08/`. Consumer memverifikasi arsip
batch 7, membaca ulang hash chain journal dan state batch 7, lalu mencocokkan
hasil primer serta budget dengan receipt sebelum posisi 701. Hasil pertama
pada 700 posisi terdahulu dan retry historis tetap identik.

Pengiriman dibatasi posisi 701-800. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. BEGIN tanpa terminal
menghasilkan HOLD dengan reservasi penuh. Provider/HTTP/schema retry nol,
concurrency satu, timeout OpenAI 60000 ms dan deadline operasi 120000 ms.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 7, factory live hanya mengganti direktori
observasi. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tetap. Hash konfigurasi efektif batch 8:
`29e6d91aa4a9ca305ee1e80a21c8dcc31f9b7c3916d28c769f735e6e9a06e46c`.

Timeout 60 detik merupakan amendemen setelah freeze; hasil 30 dan 60 detik
memiliki provenance berbeda. Batch ini tidak menguji efektivitas perubahan
timeout secara terkontrol. Source, manifest dan arsip terdahulu tidak
ditulis ulang.

## Verifikasi dan bukti

Preflight sebelum dan sesudah eksekusi lulus: readiness HTTP 200, indeks
DENSE 394 point, dan 583 binding frozen cocok. Seluruh 100 trace batch 8
valid; tidak ada attempt uncertain in flight atau terminal yang belum
direkonsiliasi. Sebanyak 3657 binding terlindungi tetap cocok setelah run.
Dispatch dan reporter exit 0, receipt menyatakan `batchComplete=true`, dan
preflight sesudah run menyatakan COMPLETE tanpa provider call.

Sebanyak 16 tes perilaku lulus: lima state batch 8, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus dengan Node frozen 24.22.3.
Review perubahan dan verifikasi dilakukan agent utama; tidak ada klaim
review repository independen atau validasi manusia.

Arsip berada di `research/experiments/exp-03-main-v1/batch-08-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-08-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-08-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-08-20261218/summary.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-08-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-08-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-08-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-08-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
Checkpoint gabungan sekarang **800**; CLI frozen lama tetap pada checkpoint
historis 229. Batch berikutnya dimulai posisi 801 dengan checkpoint dan
reservasi terbaru. Batch 9 belum dijalankan. Judge, review manusia dan
analisis akhir tidak termasuk eksekusi ini.
