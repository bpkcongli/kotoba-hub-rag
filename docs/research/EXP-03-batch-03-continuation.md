# EXP-03: penyelesaian batch 3 dari posisi 230

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 3 selesai secara
operasional; eksperimen utama masih IN_PROGRESS**. Segmen kelanjutan:
`exp-03-main-v1-continue-v3`, memakai konfigurasi timeout v2.

Peneliti memberi instruksi "Lanjutkan pengerjaan batch 3 dari posisi 230"
setelah meminta timeout OpenAI menjadi 60 detik. Instruksi terbaru dicatat
sebagai persetujuan melanjutkan posisi 230-300 dengan mempertahankan kedua
reservasi biaya unknown sebelumnya. Keputusan ini memperluas pengecualian
admission historis ke original dan satu retry posisi 229. Nilai biaya aktual
keduanya tetap `null`; reservasi tidak diubah menjadi biaya aktual.

## Eksekusi dan hasil

Runner mulai pada 05:59:14 WIB dan menutup posisi 300 pada 06:07:39 WIB.
Sebanyak 71 operasi HTTP primer dikirim sesuai urutan frozen, tepat posisi
230-300. Tidak ada timeout, retry baru, atau eksekusi ulang posisi 229.
Batch 4 belum dijalankan.

| Cakupan | Operasi primer | Sukses domain | FAILED | TIMEOUT |
| --- | --- | --- | --- | --- |
| Awal batch 3, posisi 201-229, timeout 30 detik | 29 | 24 | 4 | 1 |
| Kelanjutan posisi 230-300, timeout 60 detik | 71 | 67 | 4 | 0 |
| Batch 3 gabungan | 100 | 91 | 8 | 1 |
| Kumulatif batch 1-3 | 300 | 287 | 12 | 1 |

Satu retry historis posisi 229 tetap TIMEOUT dan dilaporkan sebagai hasil
sekunder, di luar 100 operasi primer batch 3. Hasil primer tidak diganti oleh
retry atau diagnostik. Dari inventori 2400 operasi, 300 sudah ditutup dan
2100 belum dijalankan. Inventori parent tetap 1800: 206 sukses domain,
12 gagal, satu timeout dan 1581 belum dijalankan.

Empat kegagalan baru memiliki response service dan trace yang lengkap:

| Posisi | Kasus | Mode | Operasi | HTTP service | Kode |
| --- | --- | --- | --- | --- | --- |
| 243 | main-016 | LLM_ONLY | generate | 422 | POST_VALIDATION_FAILED |
| 247 | main-040 | LLM_ONLY | generate | 502 | PROVIDER_FAILED |
| 250 | main-062 | SINGLE_STAGE | evaluate | 422 | POST_VALIDATION_FAILED |
| 252 | main-062 | ADAPTIVE | evaluate | 422 | POST_VALIDATION_FAILED |

Seluruhnya repetition 1. Retry yang disetujui berlaku untuk timeout, sehingga
empat kegagalan ini tetap hasil pertama tanpa retry. Penyebab semantik rinci
post-validation tidak ditetapkan dari kode error saja. Pada posisi 247,
respons HTTP provider 200 diterima setelah 38,138 detik, tetapi adapter
mencatat `PROVIDER_FAILED` dan service mengembalikan 502. Respons provider
tersebut bukan sukses domain atau bukti keluaran valid.

## Biaya dan reservasi

| Cakupan OpenAI online | Subtotal diketahui, USD | Total aktual, USD |
| --- | --- | --- |
| Kelanjutan posisi 230-300 | 0.68083778 | 0.68083778 |
| Batch 3, termasuk retry historis | 0.77534358 | null |
| Kumulatif batch 1-3, termasuk retry historis | 1.63161777 | null |

Angka yang diketahui berasal dari usage dan harga frozen, bukan konfirmasi
settlement invoice. Segmen baru mencatat 71 actual attempt OpenAI dengan
usage/harga lengkap dan 67 attempt HF. Batch 3 gabungan memiliki 100 attempt
OpenAI: 98 diketahui dan dua unknown. Kumulatif main memiliki 300 attempt
OpenAI: 298 diketahui dan dua unknown. Semua biaya kegagalan serta retry
dihitung sekali. Diagnostik terpisah USD0,035311 tetap di luar biaya main.
Biaya HF, hosting dan total semua provider tetap dilaporkan terpisah dengan
unknown dipertahankan; kelengkapan biaya OpenAI tidak berarti HF gratis.

Guard membulatkan biaya ke atas per operasi, sehingga berbeda sedikit dari
subtotal desimal ledger. Pada akhir batch, guard mencatat:

- Biaya diketahui batch 3: 775377 micro-USD; kumulatif: 1631726 micro-USD.
- Dua reservasi historis tetap ditahan: 163234 micro-USD (USD0,163234).
- Komitmen admission batch 3: USD0,938611 dari cap USD5.
- Komitmen admission kumulatif: USD1,794960 dari cap USD20.

Komitmen admission adalah biaya guard diketahui ditambah reservasi, bukan
total pengeluaran aktual. Reservasi tidak dilepas berdasarkan keberhasilan
diagnostik atau operasi lain. Tidak ada unknown baru pada kelanjutan ini.

## Konfigurasi, provenance dan batas analisis

`tools/exp-03-continue-v3/` menggunakan factory timeout v2 dengan OpenAI
60000 ms, deadline operasi 120000 ms, concurrency satu, dan retry internal
provider/schema nol. Ledger baru berada di
`artifacts/exp-03/exp-03-main-v1-timeout-60s-v2/ledger`; journal kelanjutan
berada di `artifacts/exp-03/exp-03-main-v1-continue-v3/journal`.
Hash konfigurasi efektif tetap
`20a7a45bb20bc2d938448d3ddc983df4f433caeead305b4b5f51012776314f68`.

Perbedaan konfigurasi terhadap baseline frozen hanya timeout OpenAI dan
lokasi observasi. Model, prompt/schema, token cap, HF, corpus/index,
retrieval/router dan validator tetap sesuai baseline. Consumer dibatasi
posisi 230-300. Timeout baru memiliki maksimal satu retry operasi penuh
dengan request ID baru; unknown baru tetap menyebabkan HOLD setelah retry,
meskipun retry sukses. Jatah retry posisi 229 tidak direset.

Perubahan timeout setelah freeze tetap amendemen metode. Hasil segmen
30 detik dan 60 detik memiliki label provenance berbeda dan tidak boleh
diklaim memakai timeout identik. Tidak ada timeout pada 71 operasi baru,
tetapi pengamatan ini tidak membuktikan timeout tidak akan berulang atau
menjadi perbandingan terkontrol efektivitas 30 versus 60 detik. Sukses domain
juga belum membuktikan kualitas semantik atau keunggulan ADAPTIVE.

CLI frozen tetap melaporkan checkpoint historis 229. **Checkpoint gabungan
yang berlaku setelah kelanjutan adalah 300**, berdasarkan laporan v3 yang
menggabungkan hasil awal, retry historis dan segmen baru. Jangan memakai
execute frozen untuk mengirim ulang posisi 230. Kelanjutan berikutnya mulai
posisi 301 dan memerlukan consumer yang membawa checkpoint gabungan,
reservasi, serta instruksi eksekusi batch berikutnya.

Dokumen ini menjadi overlay status EXP-03, protokol dan komposisi runtime.
PRD, arsitektur, task breakdown root dan source terdahulu yang terikat hash
tetap dipertahankan. Judge, review manusia dan analisis akhir belum dijalankan.

## Verifikasi dan bukti

Preflight tanpa inferensi lulus: readiness HTTP 200, indeks DENSE 394 point
dan 583 binding frozen cocok. Verifikasi setelah eksekusi kembali lulus.
Semua 1647 berkas main awal, 10 berkas segmen retry, 40 berkas arsip retry,
sembilan berkas arsip timeout serta source yang diikat manifest tetap identik.
Seluruh 71 trace baru valid; tidak ada attempt uncertain in flight.

Sebanyak 24 tes offline lulus: 13 tes state kelanjutan, enam journal,
satu admission HTTP retry dan empat konfigurasi timeout. Typecheck strict,
lint dan format check lulus. Review source terpisah tidak menemukan blocker
dispatch. Eksekusi dan reporter terpisah sama-sama exit 0; status batch
selesai ditentukan receipt dan terminal, bukan exit code saja.

Arsip berada di
`research/experiments/exp-03-main-v1/batch-03-continuation-20261218/`:

- [Keputusan dan scope](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/decision.json).
- [Receipt eksekusi](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/batch-receipt.json).
- [Ringkasan gabungan](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/summary.json).
- [Laporan lengkap, accounting dan trace](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/report.json).
- [Kegagalan primer dan retry sekunder](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/failures.json).
- [Verifikasi integritas](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/verification.json).
- [Log dispatch](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/execute.stdout.log).
- [Hasil command](../../research/experiments/exp-03-main-v1/batch-03-continuation-20261218/command-results.json).
