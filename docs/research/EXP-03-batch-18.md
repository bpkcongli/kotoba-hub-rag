# EXP-03: hasil batch 18 main experiment

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 18 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Peneliti meminta:
"Tolong jalankan batch 18 main experiment". Dependensinya adalah paket EXP-02
frozen, checkpoint gabungan 1700, amendemen timeout 60 detik dan approval
OpenAI batch 18 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 12:32:43 WIB dan menutup posisi 1800 pada 12:40:39 WIB.
Seluruh 100 operasi primer posisi 1701-1800 dikirim satu kali sesuai urutan
frozen. Hasilnya 99 `DOMAIN_VALID_SUCCESS` dan satu `FAILED`, tanpa timeout,
retry atau biaya OpenAI unknown baru. Model, prompt, threshold dan konfigurasi
tidak disesuaikan berdasarkan hasil main.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 18 | 100 | 99 | 1 | 0 | 0 |
| Kumulatif batch 1-18 | 1800 | 1744 | 55 | 1 | 600 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
1294 sukses domain, 55 gagal, satu timeout dan 450 belum dijalankan. Parent
onboarding memiliki dua child operation, sehingga jumlah parent berbeda
dari operasi HTTP. Satu retry historis posisi 229 tetap hasil sekunder;
original posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 1749 | main-032 | ADAPTIVE | generate | 4 | 422 | POST_VALIDATION_FAILED |

Kegagalan tersebut memiliki trace valid dan biaya OpenAI diketahui. Hasil
pertama dipertahankan tanpa retry. Kode error tidak menetapkan penyebab
semantik rinci. Repetition mengikuti jadwal frozen. Sukses domain belum
membuktikan kualitas semantik atau keunggulan salah satu mode.

## Biaya dan reservasi

Biaya OpenAI online batch 18 berdasarkan usage dan harga frozen adalah
**USD0,63579583**, dari cap USD5. Seluruh 100 actual attempt OpenAI memiliki
usage/harga lengkap; ada 84 attempt HF. Angka tarif ini bukan konfirmasi
settlement invoice. HF, hosting dan biaya lain yang belum diketahui tetap
`null` dan terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD10,62502911**. Total aktual kumulatif
tetap `null` karena biaya original dan retry historis posisi 229 masih
unknown. Reservasi keduanya sebesar **USD0,163234** tetap ditahan. Biaya
diagnostik terpisah tidak digabungkan ke biaya main.

Guard membulatkan biaya ke atas per operasi. Pada akhir batch:

- Biaya guard batch 18: 635834 micro-USD.
- Biaya guard kumulatif: 10625701 micro-USD.
- Reservasi unknown kumulatif: 163234 micro-USD.
- Komitmen admission kumulatif: 10788935 micro-USD (USD10,788935), dari cap USD20.

Komitmen admission bukan total biaya aktual. Unknown baru menyebabkan HOLD;
reservasi historis tidak diubah menjadi biaya aktual.

## Consumer dan provenance

Consumer berada di `tools/exp-03-batch-18/`, dengan ledger/journal
di `artifacts/exp-03/exp-03-main-v1-batch-18/`. Consumer memverifikasi arsip
batch 17, membaca ulang hash chain journal dan state batch 17, lalu
mencocokkan hasil primer serta budget dengan receipt sebelum posisi 1701.
Manifest bukti batch 16 dan 17 memakai path relatif terhadap direktori arsip;
consumer menyelesaikan path tersebut sebelum memverifikasi setiap hash.
Approval anggaran diikat ke `budget-approvals/18.json`. Hasil pertama pada
1700 posisi terdahulu dan retry historis tetap identik.

Pengiriman dibatasi posisi 1701-1800. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. BEGIN tanpa terminal
menghasilkan HOLD dengan reservasi penuh. Provider/HTTP/schema retry nol,
concurrency satu, timeout OpenAI 60000 ms dan deadline operasi 120000 ms.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 17, factory live hanya mengganti direktori
observasi. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tetap. Hash konfigurasi efektif dicatat pada manifest batch.

Timeout 60 detik merupakan amendemen setelah freeze; hasil 30 dan 60 detik
memiliki provenance berbeda. Batch ini tidak menguji efektivitas perubahan
timeout secara terkontrol. Source, manifest dan arsip terdahulu tidak
ditulis ulang.

## Verifikasi dan bukti

Preflight sebelum dan sesudah eksekusi lulus: readiness HTTP 200, indeks
DENSE 394 point, dan 583 binding frozen cocok. Seluruh 100 trace batch 18
valid; tidak ada attempt uncertain in flight atau terminal yang belum
direkonsiliasi. Sebanyak 3727 binding terlindungi tetap cocok setelah run.
Dispatch, reporter dan finalizer exit 0, receipt menyatakan
`batchComplete=true`, dan postflight menyatakan COMPLETE tanpa provider call.

Sebanyak 16 tes perilaku lulus: lima state batch 18, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus dengan Node frozen 24.22.3.
Review perubahan dan verifikasi dilakukan agent utama; tidak ada klaim
review repository independen atau validasi manusia.

Arsip berada di `research/experiments/exp-03-main-v1/batch-18-20261218/`:

- [Keputusan eksekusi](../../research/experiments/exp-03-main-v1/batch-18-20261218/decision.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-18-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-18-20261218/summary.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-18-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-18-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-18-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-18-20261218/evidence-manifest.json).

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
Checkpoint gabungan sekarang **1800**; CLI frozen lama tetap pada checkpoint
historis 229. Batch berikutnya dimulai posisi 1801 dengan checkpoint dan
reservasi terbaru. Batch 19 belum dijalankan. Judge, review manusia dan
analisis akhir tidak termasuk eksekusi ini.
