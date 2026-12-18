# EXP-03: hasil batch 7 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 7 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Peneliti meminta:
"Tolong jalankan batch 7 main experiment". Eksekusi bergantung pada paket
EXP-02 frozen, checkpoint gabungan 600, amendemen timeout 60 detik dan
approval OpenAI batch 7 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 07:14:12 WIB dan menutup posisi 700 pada 07:19:57 WIB.
Seluruh 100 operasi primer posisi 601-700 dikirim satu kali sesuai urutan
frozen. Hasilnya 94 `DOMAIN_VALID_SUCCESS` dan enam `FAILED`, tanpa timeout,
retry atau biaya OpenAI unknown baru. Tidak ada perubahan model, prompt,
threshold atau konfigurasi berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 7 | 100 | 94 | 6 | 0 | 0 |
| Kumulatif batch 1-7 | 700 | 676 | 23 | 1 | 1700 |

Inventori tetap 2400 operasi dan 1800 parent. Rekonsiliasi parent kumulatif
menghasilkan 497 sukses domain, 23 gagal, satu timeout dan 1279 belum
dijalankan. Parent onboarding mencakup dua child operation, sehingga jumlah
parent tidak sama dengan jumlah operasi HTTP. Satu retry historis posisi
229 tetap hasil sekunder; original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 616 | main-063 | ADAPTIVE | evaluate | 2 | 422 | POST_VALIDATION_FAILED |
| 617 | main-063 | LLM_ONLY | evaluate | 2 | 422 | POST_VALIDATION_FAILED |
| 661 | main-069 | SINGLE_STAGE | evaluate | 2 | 422 | POST_VALIDATION_FAILED |
| 662 | main-069 | LLM_ONLY | evaluate | 2 | 422 | POST_VALIDATION_FAILED |
| 684 | main-028 | ADAPTIVE | generate | 2 | 422 | POST_VALIDATION_FAILED |
| 685 | main-064 | SINGLE_STAGE | evaluate | 2 | 422 | POST_VALIDATION_FAILED |

Seluruh kegagalan memiliki trace valid dan biaya OpenAI diketahui. Hasil
pertama dipertahankan tanpa retry. Kode error tidak menetapkan penyebab
semantik rinci. Repetition 2 berasal dari jadwal frozen. Sukses domain belum
membuktikan kualitas semantik atau keunggulan salah satu mode.

## Biaya dan reservasi

Biaya OpenAI online batch 7 berdasarkan usage dan harga frozen adalah
**USD0,42116230**, dari cap USD5. Seluruh 100 actual attempt OpenAI memiliki
usage/harga lengkap; ada 78 attempt HF. Biaya berdasarkan tarif bukan
konfirmasi settlement invoice. HF, hosting dan biaya lain yang belum
diketahui tetap `null` dan terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD3,72563830**. Total aktual kumulatif
tetap `null` karena biaya original dan retry historis posisi 229 masih
unknown. Reservasi keduanya sebesar **USD0,163234** tetap ditahan. Biaya
diagnostik terpisah tidak digabungkan ke hasil atau biaya main.

Guard membulatkan biaya ke atas per operasi. Pada akhir batch:

- Biaya guard batch 7: 421205 micro-USD.
- Biaya guard kumulatif: 3725898 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 3889132 micro-USD (USD3,889132), dari cap USD20.

Komitmen admission bukan total biaya aktual. Approval aktif membatasi
OpenAI per batch dan kumulatif sesuai amendemen terdahulu. Unknown baru
menyebabkan HOLD; reservasi historis tidak diubah menjadi biaya aktual.

## Consumer dan provenance

Consumer baru berada di `tools/exp-03-batch-07/`, dengan ledger/journal
terpisah di `artifacts/exp-03/exp-03-main-v1-batch-07/`. Consumer memverifikasi
arsip batch 6, membaca ulang hash chain journal dan state batch 6, lalu
mencocokkan hasil primer serta budget dengan receipt sebelum posisi 601.
Hasil pertama pada 600 posisi terdahulu dan retry historis tetap identik.

Pengiriman dibatasi posisi 601-700. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. BEGIN tanpa terminal
menghasilkan HOLD dengan reservasi penuh. Provider/HTTP/schema retry nol,
concurrency satu, timeout OpenAI 60000 ms dan deadline operasi 120000 ms.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 6, factory live hanya mengganti direktori
observasi. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tetap. Hash konfigurasi efektif batch 7:
`e1339e3aedeefd02a45f4b65b30d81e34193cae86096736454b799c3061361b5`.

Timeout 60 detik tetap amendemen setelah freeze; hasil 30 dan 60 detik
memiliki provenance berbeda. Batch ini tidak menguji efektivitas perubahan
timeout secara terkontrol. Source, manifest dan arsip terdahulu tidak
ditulis ulang.

## Verifikasi dan bukti

Preflight sebelum dan sesudah eksekusi lulus: readiness HTTP 200, indeks
DENSE 394 point, dan 583 binding frozen cocok. Seluruh 100 trace batch 7
valid; tidak ada attempt uncertain in flight atau terminal yang belum
direkonsiliasi. Sebanyak 3650 binding terlindungi tetap cocok setelah run.
Dispatch dan reporter exit 0, receipt menyatakan `batchComplete=true`, dan
preflight sesudah run menyatakan COMPLETE tanpa provider call.

Sebanyak 16 tes perilaku lulus: lima state batch 7, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus. Pemeriksaan memakai Node
frozen 24.22.3. Review perubahan serta verifikasi dilakukan agent utama;
tidak ada klaim review repository independen atau validasi manusia.

Arsip berada di `research/experiments/exp-03-main-v1/batch-07-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-07-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-07-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-07-20261218/summary.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-07-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-07-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-07-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-07-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
Dokumen serta artefak frozen yang terikat hash dipertahankan. Checkpoint
gabungan sekarang **700**; CLI frozen lama tetap pada checkpoint historis
229. Batch berikutnya dimulai posisi 701 dengan checkpoint dan reservasi
terbaru. Batch 8 belum dijalankan. Judge, review manusia dan analisis akhir
tidak termasuk eksekusi ini.
