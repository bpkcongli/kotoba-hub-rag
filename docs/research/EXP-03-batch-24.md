# EXP-03: batch 24 selesai, seluruh operasi utama ditutup

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 24 selesai;
pelaksanaan 2400 operasi utama selesai**.
Peneliti meminta "Tolong jalankan batch 24 main experiment" untuk posisi
2301-2400. Dependensinya adalah paket EXP-02 frozen, checkpoint batch 23
yang selesai pada posisi 2300, amendemen timeout OpenAI 60 detik, serta
approval OpenAI batch 24 USD5 dengan cap kumulatif USD20.

Runner mulai pada 14:33:16 WIB dan selesai pada 14:40:37 WIB. Seluruh 100
operasi dikirim satu kali sesuai urutan frozen. Receipt mencatat
`batchComplete=true`, `next=COMPLETE`, dan checkpoint primer 2400.

| Cakupan primer | Selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 24 | 100 | 100 | 0 | 0 | 0 |
| Kumulatif operasi | 2400 | 2324 | 70 | 6 | 0 |
| Kumulatif parent | 1800 | 1725 | 70 | 5 | 0 |

Inventori tetap 2400 operasi dan 1800 parent. Seluruh scheduled operation
dan parent memiliki status terminal; tidak ada NOT_EXECUTED atau UNKNOWN
pada hasil primer gabungan. Onboarding memiliki dua child operation per
parent. Dua child timeout pada parent SINGLE_STAGE main-108 repetition 5
di batch 23 menjelaskan perbedaan enam timeout operasi dan lima timeout
parent. Jumlah child operation tidak menambah ukuran sampel penelitian.

Batch 24 tidak memiliki FAILED, TIMEOUT, retry baru, atau HOLD. Seluruh
kegagalan dan timeout historis tetap menjadi hasil primer. Sukses domain
menunjukkan hasil validasi layanan; penilaian kualitas semantik dan validasi
manusia belum dilakukan pada batch ini. Selesainya pelaksanaan operasi belum
menutup seluruh task EXP-03.

## Biaya dan reservasi

| Cakupan OpenAI | Subtotal tarif yang diketahui (USD) | Total |
| --- | --- | --- |
| Batch 24, 100 attempt | 0.56698743 | 0.56698743 |
| Kumulatif main, 2396 attempt | 14.10915817 | null |

Seluruh usage dan harga untuk 100 attempt OpenAI batch 24 tersedia. Angka
tersebut merupakan estimasi tarif, bukan konfirmasi settlement invoice.
Batch ini juga mencatat 76 attempt HF. Biaya HF, hosting, dan komponen lain
yang belum tersedia tetap `null` dan terpisah dari endpoint penelitian OpenAI.

Tiga biaya OpenAI historis tetap unknown: original dan retry posisi 229,
serta original posisi 1887. Total kumulatif tetap `null`, dan reservasi
USD0.291746 tetap ditahan meskipun seluruh operasi telah ditutup. Dua retry
sekunder historis tetap terpisah dari hasil primer; original 229 tetap
TIMEOUT dan original 1887 tetap FAILED. Penutupan operasi tidak
merekonsiliasi biaya remote yang belum diketahui.

Guard membulatkan biaya per operasi ke atas. Known cost guard batch 24 adalah
567017 micro-USD, tanpa reservasi baru. Known cost guard kumulatif menjadi
14110040 micro-USD, ditambah reservasi historis 291746 micro-USD. Komitmen
admission kumulatif **USD14.401786** berada di bawah cap USD20; komitmen batch
USD0.567017 berada di bawah cap USD5. Komitmen admission bukan total biaya
aktual, dan reservasi tidak diperlakukan sebagai biaya aktual.

## Consumer dan preservasi

Consumer berada di `tools/exp-03-batch-24/`, dengan ledger dan journal aktif
di `artifacts/exp-03/exp-03-main-v1-batch-24/`. Consumer memverifikasi receipt,
journal, laporan, serta binding arsip batch 23, termasuk binding eksternal,
sebelum posisi 2301. Approval anggaran terikat pada `budget-approvals/24.json`.

BEGIN durable mendahului setiap HTTP; penanda eksekusi immutable menolak
pengiriman ulang otomatis. Concurrency satu, provider/schema/operational retry
nol, timeout OpenAI 60000 ms, dan deadline operasi 120000 ms tetap berlaku.
Cap guard tetap 5000000 micro-USD per batch dan 20000000 micro-USD kumulatif.
Biaya OpenAI baru yang unknown atau terminal layanan UNKNOWN memicu HOLD.

Model, input, prompt/schema, parameter generasi, token cap, corpus/index,
retrieval/router, dan validator tetap mengikuti konfigurasi terdahulu.
Factory live hanya mengganti direktori observasi dibanding batch 23.
Snapshot efektif cocok dengan baseline frozen setelah menormalkan timeout
OpenAI dan direktori observasi. Amendemen timeout 60 detik tetap bagian
provenance; batch ini tidak menguji efek kausal perubahan timeout.

Hasil primer posisi 1-2300 dan seluruh retry historis identik dengan laporan
sebelumnya. Reporter menggabungkan calls, executions, parents, serta resources
lintas segmen tanpa duplikasi attempt, mempertahankan price snapshot dan
kelengkapan inventory. Finalizer menghitung ulang biaya desimal serta
pembulatan guard per operasi tanpa inference, dan memverifikasi tidak ada
scheduled operation atau parent yang tersisa sebagai NOT_EXECUTED.

## Verifikasi dan bukti

Preflight dan postflight lulus: readiness HTTP 200, indeks DENSE tetap 394
point dengan fingerprint/content digest sama, serta 583 binding frozen
cocok. Finalizer memverifikasi 3785 binding terlindungi dan 100 trace valid.
Tidak ada execution yang belum direkonsiliasi atau attempt tanpa accounting.

Seluruh 17 tes perilaku lulus: lima state batch 24, empat konfigurasi live,
satu regresi accounting lintas segmen, enam journal, serta satu transport
HTTP. Typecheck strict, lint, dan format lulus dengan Node 24.22.3.
Execute, report, postflight, dan finalizer exit 0. Verifikasi dilakukan agent
utama; tidak ada klaim review independen atau validasi manusia.

Arsip utama: `research/experiments/exp-03-main-v1/batch-24-20261218/`.

- [Receipt selesai](../../research/experiments/exp-03-main-v1/batch-24-20261218/batch-receipt.json).
- [Ringkasan batch dan seluruh cohort](../../research/experiments/exp-03-main-v1/batch-24-20261218/summary.json).
- [Daftar kegagalan batch 24, kosong](../../research/experiments/exp-03-main-v1/batch-24-20261218/failures.json).
- [Laporan dan accounting gabungan](../../research/experiments/exp-03-main-v1/batch-24-20261218/report.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-24-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-24-20261218/evidence-manifest.json).

Checkpoint gabungan sekarang **2400/2400**, mencakup **1800/1800 parent**.
CLI frozen lama tetap pada checkpoint historis 229; laporan gabungan memuat
seluruh hasil terbaru. Judge, review manusia, rekonsiliasi biaya historis,
dan analisis akhir belum diselesaikan dalam cakupan batch ini. EXP-03 tetap
terbuka untuk tahap evaluasi dan rekonsiliasi tersebut; belum ada klaim
efektivitas metode atau penerimaan seluruh kriteria penelitian.
