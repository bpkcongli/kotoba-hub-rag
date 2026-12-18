# EXP-03: hasil batch 14 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 14 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Peneliti meminta:
"Tolong jalankan batch 14 main experiment". Dependensinya adalah paket EXP-02
frozen, checkpoint gabungan 1300, amendemen timeout 60 detik dan approval
OpenAI batch 14 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 11:25:11 WIB dan menutup posisi 1400 pada 11:35:43 WIB.
Seluruh 100 operasi primer posisi 1301-1400 dikirim satu kali sesuai urutan
frozen. Hasilnya 99 `DOMAIN_VALID_SUCCESS` dan satu `FAILED`, tanpa timeout,
retry atau biaya OpenAI unknown baru. Model, prompt, threshold dan konfigurasi
tidak disesuaikan berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 14 | 100 | 99 | 1 | 0 | 0 |
| Kumulatif batch 1-14 | 1400 | 1357 | 42 | 1 | 1000 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
1003 sukses domain, 42 gagal, satu timeout dan 754 belum dijalankan. Parent
onboarding memiliki dua child operation, sehingga jumlah parent berbeda
dari operasi HTTP. Satu retry historis posisi 229 tetap hasil sekunder;
original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 1341 | main-025 | SINGLE_STAGE | generate | 3 | 422 | POST_VALIDATION_FAILED |

Kegagalan tersebut memiliki trace valid dan biaya OpenAI diketahui. Hasil
pertama dipertahankan tanpa retry. Kode error tidak menetapkan penyebab
semantik rinci. Repetition 3 berasal dari jadwal frozen. Sukses domain belum
membuktikan kualitas semantik atau keunggulan salah satu mode.

## Biaya dan reservasi

Biaya OpenAI online batch 14 berdasarkan usage dan harga frozen adalah
**USD0,61986883**, dari cap USD5. Seluruh 100 actual attempt OpenAI memiliki
usage/harga lengkap; ada 81 attempt HF. Angka tarif ini bukan konfirmasi
settlement invoice. HF, hosting dan biaya lain yang belum diketahui tetap
`null` dan terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD8,1966237**. Total aktual kumulatif
tetap `null` karena biaya original dan retry historis posisi 229 masih
unknown. Reservasi keduanya sebesar **USD0,163234** tetap ditahan. Biaya
diagnostik terpisah tidak digabungkan ke biaya main.

Guard membulatkan biaya ke atas per operasi. Pada akhir batch:

- Biaya guard batch 14: 619898 micro-USD.
- Biaya guard kumulatif: 8197140 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 8360374 micro-USD (USD8,360374), dari cap USD20.

Komitmen admission bukan total biaya aktual. Approval aktif membatasi
OpenAI per batch dan kumulatif sesuai amendemen terdahulu. Unknown baru
menyebabkan HOLD; reservasi historis tidak diubah menjadi biaya aktual.

## Consumer dan provenance

Consumer berada di `tools/exp-03-batch-14/`, dengan ledger/journal
di `artifacts/exp-03/exp-03-main-v1-batch-14/`. Consumer memverifikasi arsip
batch 13, membaca ulang hash chain journal dan state batch 13, lalu
mencocokkan hasil primer serta budget dengan receipt sebelum posisi 1301.
Manifest bukti batch 12 dan 13 memakai path relatif terhadap direktori arsip;
consumer menyelesaikan path tersebut sebelum memverifikasi setiap hash.
Approval anggaran diikat ke `budget-approvals/14.json`. Hasil pertama pada
1300 posisi terdahulu dan retry historis tetap identik.

Pengiriman dibatasi posisi 1301-1400. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. BEGIN tanpa terminal
menghasilkan HOLD dengan reservasi penuh. Provider/HTTP/schema retry nol,
concurrency satu, timeout OpenAI 60000 ms dan deadline operasi 120000 ms.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 13, factory live hanya mengganti direktori
observasi. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tetap. Hash konfigurasi efektif dicatat pada manifest batch.

Timeout 60 detik merupakan amendemen setelah freeze; hasil 30 dan 60 detik
memiliki provenance berbeda. Batch ini tidak menguji efektivitas perubahan
timeout secara terkontrol. Source, manifest dan arsip terdahulu tidak
ditulis ulang.

## Verifikasi dan bukti

Preflight pertama gagal karena sandbox menolak koneksi Qdrant loopback.
Log kegagalan disimpan dengan prefiks `sandbox-denied-`; belum ada inferensi
pada pemeriksaan tersebut. Preflight dengan akses jaringan yang diperlukan
kemudian lulus sebelum dispatch.

Preflight sebelum dan sesudah eksekusi lulus: readiness HTTP 200, indeks
DENSE 394 point, dan 583 binding frozen cocok. Seluruh 100 trace batch 14
valid; tidak ada attempt uncertain in flight atau terminal yang belum
direkonsiliasi. Sebanyak 3699 binding terlindungi tetap cocok setelah run.
Dispatch, reporter dan finalizer exit 0, receipt menyatakan
`batchComplete=true`, dan postflight menyatakan COMPLETE tanpa provider call.

Sebanyak 16 tes perilaku lulus: lima state batch 14, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus dengan Node frozen 24.22.3.
Review perubahan dan verifikasi dilakukan agent utama; tidak ada klaim
review repository independen atau validasi manusia.

Arsip berada di `research/experiments/exp-03-main-v1/batch-14-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-14-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-14-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-14-20261218/summary.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-14-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-14-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-14-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-14-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
Checkpoint gabungan sekarang **1400**; CLI frozen lama tetap pada checkpoint
historis 229. Batch berikutnya dimulai posisi 1401 dengan checkpoint dan
reservasi terbaru. Batch 15 belum dijalankan. Judge, review manusia dan
analisis akhir tidak termasuk eksekusi ini.
