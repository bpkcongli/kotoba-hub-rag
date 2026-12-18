# EXP-03: hasil batch 11 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 11 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Peneliti meminta:
"Tolong jalankan batch 11 main experiment". Prasyaratnya adalah paket EXP-02
frozen, checkpoint gabungan 1000, amendemen timeout 60 detik dan approval
OpenAI batch 11 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 10:42:00 WIB dan menutup posisi 1100 pada 10:48:35 WIB.
Seluruh 100 operasi primer posisi 1001-1100 dikirim satu kali sesuai urutan
frozen. Hasilnya 98 `DOMAIN_VALID_SUCCESS` dan dua `FAILED`, tanpa timeout,
retry atau biaya OpenAI unknown baru. Model, prompt, threshold dan
konfigurasi tidak disesuaikan berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 11 | 100 | 98 | 2 | 0 | 0 |
| Kumulatif batch 1-11 | 1100 | 1066 | 33 | 1 | 1300 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
789 sukses domain, 33 gagal, satu timeout dan 977 belum dijalankan. Parent
onboarding memiliki dua child operation, sehingga jumlah parent berbeda
dari operasi HTTP. Satu retry historis posisi 229 tetap hasil sekunder;
original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 1097 | main-063 | SINGLE_STAGE | evaluate | 3 | 422 | POST_VALIDATION_FAILED |
| 1098 | main-063 | LLM_ONLY | evaluate | 3 | 422 | POST_VALIDATION_FAILED |

Kedua kegagalan memiliki trace valid dan biaya OpenAI diketahui. Hasil
pertama dipertahankan tanpa retry. Kode error tidak menetapkan penyebab
semantik rinci. Repetition 3 berasal dari jadwal frozen. Sukses domain belum
membuktikan kualitas semantik atau keunggulan salah satu mode.

## Biaya dan reservasi

Biaya OpenAI online batch 11 berdasarkan usage dan harga frozen adalah
**USD0,43092780**, dari cap USD5. Seluruh 100 actual attempt OpenAI memiliki
usage/harga lengkap; ada 86 attempt HF. Angka tarif ini bukan konfirmasi
settlement invoice. HF, hosting dan biaya lain yang belum diketahui tetap
`null` dan terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD6,25898955**. Total aktual kumulatif
tetap `null` karena biaya original dan retry historis posisi 229 masih
unknown. Reservasi keduanya sebesar **USD0,163234** tetap ditahan. Biaya
diagnostik terpisah tidak digabungkan ke biaya main.

Guard membulatkan biaya ke atas per operasi. Pada akhir batch:

- Biaya guard batch 11: 430964 micro-USD.
- Biaya guard kumulatif: 6259396 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 6422630 micro-USD (USD6,422630), dari cap USD20.

Komitmen admission bukan total biaya aktual. Approval aktif membatasi
OpenAI per batch dan kumulatif sesuai amendemen terdahulu. Unknown baru
menyebabkan HOLD; reservasi historis tidak diubah menjadi biaya aktual.

## Consumer dan provenance

Consumer baru berada di `tools/exp-03-batch-11/`, dengan ledger/journal
di `artifacts/exp-03/exp-03-main-v1-batch-11/`. Consumer memverifikasi arsip
batch 10, membaca ulang hash chain journal dan state batch 10, lalu
mencocokkan hasil primer serta budget dengan receipt sebelum posisi 1001.
Hasil pertama pada 1000 posisi terdahulu dan retry historis tetap identik.

Pengiriman dibatasi posisi 1001-1100. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. BEGIN tanpa terminal
menghasilkan HOLD dengan reservasi penuh. Provider/HTTP/schema retry nol,
concurrency satu, timeout OpenAI 60000 ms dan deadline operasi 120000 ms.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 10, factory live hanya mengganti direktori
observasi. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tetap. Hash konfigurasi efektif batch 11:
`12e86b1890ec5f23e5e5378e1b9b296167ece5cd791b3301c35bb5994da6800b`.

Timeout 60 detik merupakan amendemen setelah freeze; hasil 30 dan 60 detik
memiliki provenance berbeda. Batch ini tidak menguji efektivitas perubahan
timeout secara terkontrol. Source, manifest dan arsip terdahulu tidak
ditulis ulang.

## Verifikasi dan bukti

Preflight sebelum dan sesudah eksekusi lulus: readiness HTTP 200, indeks
DENSE 394 point, dan 583 binding frozen cocok. Seluruh 100 trace batch 11
valid; tidak ada attempt uncertain in flight atau terminal yang belum
direkonsiliasi. Sebanyak 3678 binding terlindungi tetap cocok setelah run.
Dispatch dan reporter exit 0, receipt menyatakan `batchComplete=true`, dan
preflight sesudah run menyatakan COMPLETE tanpa provider call.

Sebanyak 16 tes perilaku lulus: lima state batch 11, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus dengan Node frozen 24.22.3.
Review perubahan dan verifikasi dilakukan agent utama; tidak ada klaim
review repository independen atau validasi manusia.

Arsip berada di `research/experiments/exp-03-main-v1/batch-11-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-11-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-11-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-11-20261218/summary.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-11-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-11-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-11-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-11-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
Checkpoint gabungan sekarang **1100**; CLI frozen lama tetap pada checkpoint
historis 229. Batch berikutnya dimulai posisi 1101 dengan checkpoint dan
reservasi terbaru. Batch 12 belum dijalankan. Judge, review manusia dan
analisis akhir tidak termasuk eksekusi ini.
