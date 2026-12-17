# EXP-03: hasil parsial batch 3 main experiment

> Pembaruan terbaru 18 Desember 2026: [kelanjutan posisi 230-300 selesai](EXP-03-batch-03-continuation.md)
> dengan timeout OpenAI 60 detik: 67 sukses domain, empat gagal, tanpa timeout
> atau retry baru. Batch 3 gabungan: 91 sukses, delapan gagal dan satu timeout.
> Checkpoint gabungan 300; CLI frozen tetap pada checkpoint historis 229.
> Subtotal OpenAI main diketahui USD1,63161777; total tetap `null` karena dua
> biaya timeout lama unknown, dengan reservasi USD0,163234 tetap ditahan.
> Instruksi melanjutkan posisi 230 menerima retensi kedua reservasi untuk
> admission; hasil lama tidak diubah. Uraian HOLD di bawah adalah riwayat.
> Batch 4 belum dijalankan.

> Pembaruan 18 Desember 2026: [amendemen finansial dan satu retry](EXP-03-batch-03-amendment.md)
> telah dijalankan pada segmen berversi. Retry posisi 229 kembali TIMEOUT
> dalam 30,007 detik; charge retry juga unknown. Runner berhenti sebelum
> posisi 230, reservasi original+retry USD0,163234 ditahan. Hasil primer dan
> seluruh berkas main awal tetap identik; uraian berikut adalah hasil awal
> sebelum amendemen. Status gabungan ada pada laporan segmen baru.

Tanggal: 18 Desember 2026. Run: `exp-03-main-v1`. Batch 3 dijalankan pada
04:00:06-04:02:20 WIB atas instruksi peneliti "Tolong jalankan batch 3 main
experiment". Scope awal adalah posisi frozen 201-300, maksimal 100 operasi,
dengan batas OpenAI USD5 per batch dan USD20 kumulatif termasuk batch terdahulu.

**Batch 3 belum selesai.** Runner berhenti setelah posisi 229 dengan
`holdReason=UNKNOWN_OPENAI_CHARGE`. Sisa 71 operasi batch ini tetap
`NOT_EXECUTED`; kelanjutan ditahan sampai biaya attempt timeout direkonsiliasi
dengan bukti yang dapat diaudit. Tidak ada eksekusi batch 4.

## Hasil eksekusi

- 29/100 operasi batch 3 ditutup: 24 `DOMAIN_VALID_SUCCESS`, empat `FAILED`
  dan satu `TIMEOUT`.
- Tidak ada terminal operasi `UNKNOWN`, expected rejection, retry atau replacement.
- Mode yang sudah dijalankan: 10 LLM_ONLY, sembilan SINGLE_STAGE dan 10 ADAPTIVE.
- Operasi: tujuh generate, tiga evaluate, sembilan normalize dan 10 recommend.
- Kumulatif: 229/2400 operasi ditutup, terdiri dari 220 sukses domain, delapan
  gagal dan satu timeout; 2171 posisi berikutnya tetap `NOT_EXECUTED`.
- Parent kumulatif: 157 sukses domain, delapan gagal, satu timeout dan 1634
  `NOT_EXECUTED`. Tidak ada parent dengan child yang baru sebagian dijalankan.

Batch tetap unit penghentian operasional, bukan jumlah kasus unik. Sukses
domain belum membuktikan kualitas semantik atau efektivitas metode.

| Posisi frozen | Kasus | Mode | Operasi | Terminal / HTTP | Kode |
| --- | --- | --- | --- | --- | --- |
| 201 | main-084 | ADAPTIVE | recommend | FAILED / 502 | INFERENCE_FAILED |
| 205 | main-064 | SINGLE_STAGE | evaluate | FAILED / 422 | POST_VALIDATION_FAILED |
| 206 | main-064 | LLM_ONLY | evaluate | FAILED / 422 | POST_VALIDATION_FAILED |
| 207 | main-064 | ADAPTIVE | evaluate | FAILED / 422 | POST_VALIDATION_FAILED |
| 229 | main-031 | LLM_ONLY | generate | TIMEOUT / 504 | TIMEOUT |

Seluruhnya repetition 1. Posisi 201 gagal pada query embedding HF dengan
`PROVIDER_UNAVAILABLE` dan transport `FETCH / UND_ERR_CONNECT_TIMEOUT`;
tidak ada attempt OpenAI untuk operasi itu. Tiga failure evaluate tercatat
sesudah validasi keluaran; penyebab semantik spesifik belum ditetapkan.
Posisi 229 timeout pada attempt OpenAI sekitar 30 detik, tanpa respons HTTP
provider yang tercatat. Kode HTTP 504 pada tabel adalah respons service.

## Biaya dan accounting yang belum lengkap

Subtotal OpenAI yang diketahui untuk batch 3 adalah **USD0,0945058**.
Subtotal kumulatif yang diketahui menjadi **USD0,95077999**, termasuk batch 1-2
sebesar USD0,85627419. **Total biaya batch 3 dan kumulatif tetap `null`** karena
usage dan biaya satu attempt OpenAI belum diketahui. Subtotal bukan total
pengeluaran; saldo cap aktual juga belum dapat ditetapkan.

Ada 28 actual attempt OpenAI: 27 memiliki usage/harga lengkap dan satu unknown,
tanpa retry. Seluruh attempt masuk accounting; inventori lengkap tidak berarti
seluruh usage/biaya diketahui. Subtotal token yang diketahui adalah 56680 input
dan 5125 output, termasuk 31292 cached input token. Total token tetap `null`
dengan satu missing call. HF mencatat 19 query embedding, termasuk attempt
gagal pada posisi 201; tidak ada rerank. Biaya HF, hosting dan all-inclusive
tetap `null` dan terpisah dari cap OpenAI.

Guard mencatat biaya diketahui USD0,094516 untuk batch 3 dan USD0,950865
kumulatif setelah pembulatan ke atas per request. Reservasi konservatif
USD0,081617 untuk posisi 229 masih ditahan. Reservasi ini bukan biaya aktual
atau pengganti usage yang hilang, dan tidak memberi izin melanjutkan.

## Hold dan pemeriksaan rekonsiliasi

Request yang menahan kelanjutan:

- Request ID: `56555a8a-f7e0-4eeb-8a57-40c1a1397783`.
- Execution ID: `ee01622b-7fd4-4898-838e-be1d471b2bb8`.
- Attempt ID: `c632defe-f3eb-4332-b4c0-7e31a6c3fa83`.
- Waktu attempt: 18 Desember 2026 pukul 04:01:50 WIB.
- Model yang dikonfigurasi: `gpt-5.6-terra`; served revision tidak diketahui.

Trace, accounting, response service dan transcript request sudah diperiksa
tanpa inference tambahan. Attempt memiliki `remoteOutcome=unknown`,
`httpStatus=null`, `providerRequestIdHash=null`, `usage=null` dan biaya `null`.
Transcript menyimpan instruksi/input/schema request, tanpa respons atau usage
provider untuk merekonsiliasi attempt tersebut. Tidak ada bukti billing provider
yang tersedia dalam arsip lokal ini.

Terminal service `TIMEOUT` telah dicatat durable, sehingga status journal
`uncertainInFlight=false`. Hal itu tidak membuktikan provider berhenti memproses
atau tidak menagih. Guard menahan biaya unknown meskipun tidak ada terminal
operasi berlabel `UNKNOWN`. Timeout tetap berada dalam denominator dan tidak
diubah menjadi sukses atau dikirim ulang, meskipun response service menyatakan
`retryable=true`.

Kelanjutan membutuhkan bukti usage/biaya atau billing yang dapat diatribusikan
ke attempt tersebut serta prosedur rekonsiliasi yang mempertahankan riwayat
immutable. Belum ada rekonsiliasi yang mengubah charge atau melepaskan hold.
Jangan mengisi unknown dengan nol, menghapus journal/lock, mengubah timeout,
atau menjalankan ulang request untuk mengatasi masalah accounting.

## Verifikasi dan kendala pelaporan

Preflight sebelum dispatch lulus: 583 binding frozen, konfigurasi efektif yang
sama, indeks DENSE 394 point, readiness HTTP 200 dan approval batch 3.
Sesudah eksekusi, 23 binding tooling dan 1441 berkas aktif terdahulu selain
journal tetap identik. Journal sebelumnya menjadi prefix byte-identik dari
journal baru. CLI status memverifikasi hash chain dan 459 receipt; seluruh
229 trace dan response kumulatif valid. Urutan 29 operasi cocok dengan plan;
200 hasil operasi dan laporan biaya batch 1-2 tetap identik.

Laporan biaya otomatis mengalami kendala writer lock yang sama seperti batch
terdahulu: `ObservationError: TRACE_WRITE_FAILED`. Command keluar dengan kode 1
sesudah receipt parsial tersimpan, dengan `batchComplete=false` dan hold biaya
yang eksplisit. Error reporter terpisah dari timeout dan hold accounting.
Sesudah aplikasi ditutup, `cost-report --json` serta `export` terpisah berhasil
dengan exit 0. Kedua writer lock dilepas normal; tidak ada inference ulang,
perubahan source, konfigurasi, policy atau artefak frozen.

## Bukti dan status

- [Otorisasi](../../research/experiments/exp-03-main-v1/batch-03-20261218/authorization.json).
- [Preflight](../../research/experiments/exp-03-main-v1/batch-03-20261218/preflight-live.json).
- [Receipt parsial](../../research/experiments/exp-03-main-v1/batch-03-20261218/batch-receipt.json).
- [Inventori failure dan timeout](../../research/experiments/exp-03-main-v1/batch-03-20261218/failures.json).
- [Laporan biaya](../../research/experiments/exp-03-main-v1/batch-03-20261218/cost-report.json).
- [Pemeriksaan rekonsiliasi](../../research/experiments/exp-03-main-v1/batch-03-20261218/charge-reconciliation.json).
- [Verifikasi hasil](../../research/experiments/exp-03-main-v1/batch-03-20261218/verification.json).
- [Ekspor hasil, accounting dan transcript](../../research/experiments/exp-03-main-v1/batch-03-20261218/export).
- [Manifest checksum bukti](../../research/experiments/exp-03-main-v1/batch-03-20261218/evidence-manifest.json).

EXP-03 tetap IN_PROGRESS. Checkpoint masih batch 3, posisi berikutnya 230,
dengan kelanjutan ditahan. Judge, review manusia dan analisis akhir belum
dijalankan. Persetujuan anggaran seluruh batch tetap berlaku, tetapi tidak
menghapus hold accounting atau mengizinkan lompatan ke batch 4.
