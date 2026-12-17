# EXP-03: hasil batch 5 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 5 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Peneliti meminta:
"Tolong jalankan batch 5 main experiment". Eksekusi bergantung pada paket
EXP-02 frozen, checkpoint gabungan 400, amendemen timeout 60 detik dan
approval OpenAI batch 5 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 06:30:50 WIB dan menutup posisi 500 pada 06:37:33 WIB.
Seluruh 100 operasi primer posisi 401-500 dikirim satu kali sesuai urutan
frozen. Hasilnya 98 `DOMAIN_VALID_SUCCESS` dan dua `FAILED`, tanpa timeout,
retry atau biaya OpenAI unknown baru. Tidak ada perubahan model, prompt,
threshold atau konfigurasi berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 5 | 100 | 98 | 2 | 0 | 0 |
| Kumulatif batch 1-5 | 500 | 483 | 16 | 1 | 1900 |

Inventori tetap 2400 operasi dan 1800 parent. Rekonsiliasi parent kumulatif
menghasilkan 360 sukses domain, 16 gagal, satu timeout dan 1423 belum
dijalankan. Parent onboarding mencakup dua child operation, sehingga jumlah
parent tidak sama dengan jumlah operasi HTTP. Satu retry historis posisi
229 tetap hasil sekunder; original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 454 | main-018 | ADAPTIVE | generate | 1 | 422 | POST_VALIDATION_FAILED |
| 496 | main-026 | ADAPTIVE | generate | 2 | 422 | POST_VALIDATION_FAILED |

Kedua kegagalan memiliki trace valid dan biaya OpenAI diketahui. Hasil
pertama dipertahankan tanpa retry. Kode error tidak menetapkan penyebab
semantik rinci. Repetition 2 pada posisi 496 berasal dari jadwal frozen,
bukan penggantian failure atau pengulangan di luar jadwal. Sukses domain
belum membuktikan kualitas semantik atau keunggulan salah satu mode.

## Biaya dan reservasi

Biaya OpenAI online batch 5 berdasarkan usage dan harga frozen adalah
**USD0,50469671**, dari cap USD5. Seluruh 100 actual attempt OpenAI memiliki
usage/harga lengkap; ada 90 attempt HF. Biaya berdasarkan tarif bukan
konfirmasi settlement invoice. HF, hosting dan biaya lain yang belum
diketahui tetap `null` dan terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD2,88304224**. Total aktual kumulatif
tetap `null` karena biaya original dan retry historis posisi 229 masih
unknown. Reservasi keduanya sebesar **USD0,163234** tetap ditahan. Biaya
diagnostik terpisah tidak digabungkan ke hasil atau biaya main.

Guard membulatkan biaya ke atas per operasi. Pada akhir batch:

- Biaya guard batch 5: 504732 micro-USD.
- Biaya guard kumulatif: 2883221 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 3046455 micro-USD (USD3,046455), dari cap USD20.

Komitmen admission bukan total biaya aktual. Approval aktif membatasi
OpenAI per batch dan kumulatif sesuai amendemen terdahulu. Unknown baru
menyebabkan HOLD; reservasi historis tidak diubah menjadi biaya aktual.

## Consumer dan provenance

Consumer baru berada di `tools/exp-03-batch-05/`, dengan ledger/journal
terpisah di `artifacts/exp-03/exp-03-main-v1-batch-05/`. Consumer memverifikasi
arsip batch 4, membaca ulang hash chain journal dan state batch 4, lalu
mencocokkan hasil primer serta budget dengan receipt sebelum posisi 401.
Hasil pertama pada 400 posisi terdahulu dan retry historis tetap identik.

Pengiriman dibatasi posisi 401-500. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. BEGIN tanpa terminal
menghasilkan HOLD dengan reservasi penuh. Provider/HTTP/schema retry nol,
concurrency satu, timeout OpenAI 60000 ms dan deadline operasi 120000 ms.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 4, factory live hanya mengganti direktori
observasi. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tetap. Hash konfigurasi efektif batch 5:
`b795e4aa251cdeb0b9ee0778c695c00b0c6f40f6a237e8ec2f573673d56d904b`.

Timeout 60 detik tetap amendemen setelah freeze; hasil 30 dan 60 detik
memiliki provenance berbeda. Batch ini tidak menguji efektivitas perubahan
timeout secara terkontrol. Source, manifest dan arsip terdahulu tidak
ditulis ulang.

## Verifikasi dan bukti

Preflight sebelum dan sesudah eksekusi lulus: readiness HTTP 200, indeks
DENSE 394 point, dan 583 binding frozen cocok. Seluruh 100 trace batch 5
valid; tidak ada attempt uncertain in flight atau terminal yang belum
direkonsiliasi. Sebanyak 3643 binding terlindungi tetap cocok setelah run.
Dispatch dan reporter exit 0, receipt menyatakan `batchComplete=true`, dan
preflight sesudah run menyatakan COMPLETE tanpa provider call.

Sebanyak 16 tes perilaku lulus: lima state batch 5, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus. Pemeriksaan memakai Node
frozen 24.22.3. Review perubahan serta verifikasi dilakukan agent utama;
tidak ada klaim review repository independen atau validasi manusia.

Arsip berada di `research/experiments/exp-03-main-v1/batch-05-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-05-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-05-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-05-20261218/summary.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-05-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-05-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-05-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-05-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
Dokumen serta artefak frozen yang terikat hash dipertahankan. Checkpoint
gabungan sekarang **500**; CLI frozen lama tetap pada checkpoint historis
229. Batch berikutnya dimulai posisi 501 dengan checkpoint dan reservasi
terbaru. Batch 6 belum dijalankan. Judge, review manusia dan analisis akhir
tidak termasuk eksekusi ini.
