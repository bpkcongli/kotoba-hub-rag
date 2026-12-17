# EXP-03: hasil batch 1 main experiment

Tanggal: 17 Desember 2026. Run: `exp-03-main-v1`. Batch 1 selesai pada
06:08:08-06:15:19 WIB, dengan 100 operasi HTTP dan batas OpenAI USD5.
Eksekusi diotorisasi melalui instruksi peneliti "Tolong jalankan batch 1 main experiment".

## Hasil eksekusi

- 100/100 operasi `DOMAIN_VALID_SUCCESS`; failed, timeout dan unknown masing-masing nol.
- 75 parent selesai, satu parent onboarding baru sebagian dan 1724 parent belum dimulai.
- Urutan 100 slot pertama cocok dengan jadwal frozen; 2300 slot berikutnya tetap `NOT_EXECUTED`.
- Mode: 34 LLM_ONLY, 33 SINGLE_STAGE dan 33 ADAPTIVE.
- Operasi: 12 generate, 39 evaluate, 25 normalize dan 24 recommend.
- Seluruh 100 trace dan response valid; journal hash chain dan 201 receipt lulus pemeriksaan CLI status.

Batch adalah unit penghentian operasional. Seratus operasi bukan seratus kasus
unik. Normalize/recommend dapat melintasi batas batch dan tetap satu parent.
Sukses domain belum membuktikan kualitas semantik atau efektivitas metode.

## Biaya dan usage

Biaya inferensi OpenAI menurut usage tercatat dan harga frozen adalah
**USD0,45105353**, atau sekitar 9,02% dari pagu batch USD5. Biaya yang dibulatkan
ke atas untuk guard adalah USD0,451091. Perbedaan berasal dari pembulatan per
request ke integer micro-USD; laporan mempertahankan desimal ledger.

Ada 100 actual attempt OpenAI, nol retry, 216423 token input dan 24071 token
output, termasuk 118242 cached input token. Seluruh attempt OpenAI memiliki
usage/harga lengkap dan tidak ada attempt yang tidak teraccounting.

HF mencatat 98 call: 76 query embedding dan 22 rerank. Biaya HF tetap `null`.
Biaya hosting dan total all-inclusive juga belum diketahui. Angka OpenAI di
atas bukan settlement invoice provider dan bukan total seluruh biaya RAG.
Judge maupun review manusia belum dijalankan.

## Kendala laporan otomatis

Perintah execute selesai mengirim dan mencatat 100 terminal, menyimpan receipt
batch dengan `batchComplete=true` dan `holdReason=null`, lalu keluar dengan kode
1 ketika laporan biaya otomatis memunculkan `ObservationError: TRACE_WRITE_FAILED`.

Jalur CLI memanggil `reportMainCosts` sebelum aplikasi eksekusi ditutup. Reporter
membuat aplikasi/registry kedua terhadap ledger yang writer lock-nya masih
dipegang aplikasi pertama. Laporan biaya terpisah setelah aplikasi ditutup
berhasil dengan exit 0, begitu juga ekspor. Tidak ada inference ulang, replay,
penghapusan lock atau perubahan source runtime untuk pemulihan ini. Keterbatasan
jalur laporan otomatis perlu diperhatikan pada eksekusi selanjutnya; pembuatan
laporan terpisah tersedia sebagai prosedur operasional.

## Verifikasi dan bukti

Preflight sebelum dispatch lulus: 583 binding frozen, konfigurasi efektif,
indeks DENSE 394 point, readiness HTTP 200 dan anggaran OpenAI batch 1 USD5.
Checksum 23 berkas tooling tetap cocok setelah batch. Runner lock dan ledger
writer lock sudah dilepas secara normal.

- [Otorisasi](../../research/experiments/exp-03-main-v1/batch-01-20261217/authorization.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-01-20261217/batch-receipt.json).
- [Laporan biaya](../../research/experiments/exp-03-main-v1/batch-01-20261217/cost-report.json).
- [Verifikasi hasil dan kendala operasional](../../research/experiments/exp-03-main-v1/batch-01-20261217/verification.json).
- [Ekspor hasil, accounting dan transcript](../../research/experiments/exp-03-main-v1/batch-01-20261217/export).
- [Manifest checksum bukti](../../research/experiments/exp-03-main-v1/batch-01-20261217/evidence-manifest.json).

## Kelanjutan

Checkpoint menunjuk batch 2. Preflight sesudah batch 1 memverifikasi ulang paket
teknis dan menahan batch 2 dengan `BATCH_BUDGET_NOT_APPROVED`, exit 2, tanpa
provider call. Batch 2 belum dijalankan. Peneliti perlu menetapkan anggarannya
serta hard cap kumulatif bila diperlukan sebelum memberi instruksi kelanjutan.
Sisa anggaran batch 1 tidak otomatis menjadi approval batch 2.

EXP-03 tetap IN_PROGRESS: baru 100 dari 2400 operasi dijalankan. Seluruh output,
termasuk hasil aktual batch ini, dipertahankan; penilaian dan rekonsiliasi cohort
akhir tetap diperlukan. Dokumen persiapan dan receipt historis tidak ditulis ulang.
