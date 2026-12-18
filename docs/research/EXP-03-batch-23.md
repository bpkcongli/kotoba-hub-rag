# EXP-03: batch 23 selesai sampai posisi 2300

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 23 selesai**.
Peneliti meminta "Tolong jalankan batch 23 main experiment" untuk posisi
2201-2300. Dependensinya adalah paket EXP-02 frozen, checkpoint batch 22
yang selesai pada posisi 2200, amendemen timeout OpenAI 60 detik, serta
approval OpenAI batch 23 USD5 dengan cap kumulatif USD20.

Runner mulai pada 14:07:04 WIB dan selesai pada 14:16:36 WIB. Seluruh 100
operasi dikirim satu kali sesuai urutan frozen. Receipt mencatat
`batchComplete=true`, `next=COMPLETE`, dan checkpoint primer 2300.

| Cakupan primer | Selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 23 | 100 | 96 | 1 | 3 | 0 |
| Kumulatif | 2300 | 2224 | 70 | 6 | 100 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
1652 sukses domain, 70 FAILED, lima TIMEOUT, dan 73 belum dijalankan.
Onboarding memiliki dua child operation per parent. Sukses domain menunjukkan
hasil validasi layanan; penilaian kualitas semantik dan validasi manusia
belum dilakukan pada batch ini.

Satu kegagalan mengembalikan HTTP 422 dengan `POST_VALIDATION_FAILED`.
Tiga timeout mengembalikan HTTP 504. Seluruhnya memiliki trace valid dan tetap
menjadi hasil primer. Tidak ada UNKNOWN pada terminal layanan, retry baru,
atau HOLD.

| Posisi | Kasus | Mode | Operasi | Repetition | Hasil | HTTP |
| --- | --- | --- | --- | --- | --- | --- |
| 2247 | main-108 | SINGLE_STAGE | normalize | 5 | TIMEOUT | 504 |
| 2248 | main-108 | SINGLE_STAGE | recommend | 5 | TIMEOUT | 504 |
| 2250 | main-108 | ADAPTIVE | recommend | 5 | TIMEOUT | 504 |
| 2275 | main-033 | SINGLE_STAGE | generate | 5 | FAILED | 422 |

## Diagnosis timeout

Posisi 2247, 2248, dan 2250 masing-masing mencatat satu panggilan query
embedding HF `BAAI/bge-m3`, dengan `DEADLINE_EXCEEDED` dan kegagalan transport
`FETCH/LOCAL_TIMEOUT`. Outcome remote HF tetap `unknown`; usage dan biaya HF
tetap `null`. Terminal layanan diketahui sebagai TIMEOUT, dengan integritas
trace VALID. Diagnosis memakai ledger yang tersedia tanpa inference tambahan.

Ketiga operasi berhenti sebelum memanggil OpenAI. Biaya OpenAI nol pada
operasi tersebut berarti tidak ada panggilan OpenAI, bukan mengganti usage
yang hilang dengan nol. Karena itu, 100 operasi batch menghasilkan 97 attempt
OpenAI. Guard menahan eksekusi bila muncul biaya OpenAI baru yang unknown
atau terminal layanan UNKNOWN. Tiga timeout HF ini tidak memenuhi kondisi
HOLD tersebut dan tidak diulang.

Posisi 2247 dan 2248 merupakan dua child dari parent onboarding SINGLE_STAGE
yang sama; posisi 2250 berasal dari parent ADAPTIVE. Ketiga timeout operasi
ini menambah dua parent TIMEOUT. Denominator tetap 1800 parent, bukan jumlah
child operation atau actual model call.

## Biaya dan reservasi

| Cakupan OpenAI | Subtotal tarif yang diketahui (USD) | Total |
| --- | --- | --- |
| Batch 23, 97 attempt | 0.66307442 | 0.66307442 |
| Kumulatif main, 2296 attempt | 13.54217074 | null |

Seluruh usage dan harga untuk 97 attempt OpenAI batch 23 tersedia. Angka
tersebut merupakan estimasi tarif, bukan konfirmasi settlement invoice.
Batch ini juga mencatat 89 attempt HF. Biaya HF, hosting, dan komponen lain
yang belum tersedia tetap `null` dan terpisah dari endpoint penelitian OpenAI.

Tiga biaya OpenAI historis tetap unknown: original dan retry posisi 229,
serta original posisi 1887. Total kumulatif tetap `null`, dan reservasi
USD0.291746 tetap ditahan. Dua retry sekunder historis tetap terpisah dari
hasil primer; original 229 tetap TIMEOUT dan original 1887 tetap FAILED.

Guard membulatkan biaya per operasi ke atas. Known cost guard batch 23 adalah
663108 micro-USD, tanpa reservasi baru. Known cost guard kumulatif menjadi
13543023 micro-USD, ditambah reservasi historis 291746 micro-USD. Komitmen
admission kumulatif **USD13.834769** berada di bawah cap USD20; komitmen batch
USD0.663108 berada di bawah cap USD5. Komitmen admission bukan total biaya
aktual, dan reservasi tidak diperlakukan sebagai biaya aktual.

## Consumer dan preservasi

Consumer berada di `tools/exp-03-batch-23/`, dengan ledger dan journal aktif
di `artifacts/exp-03/exp-03-main-v1-batch-23/`. Consumer memverifikasi receipt,
journal, laporan, serta binding arsip batch 22, termasuk binding eksternal,
sebelum posisi 2201. Approval anggaran terikat pada `budget-approvals/23.json`.

BEGIN durable mendahului setiap HTTP; penanda eksekusi immutable menolak
pengiriman ulang otomatis. Concurrency satu, provider/schema/operational retry
nol, timeout OpenAI 60000 ms, dan deadline operasi 120000 ms tetap berlaku.
Cap guard tetap 5000000 micro-USD per batch dan 20000000 micro-USD kumulatif.

Model, input, prompt/schema, parameter generasi, token cap, corpus/index,
retrieval/router, dan validator tetap mengikuti konfigurasi terdahulu.
Factory live hanya mengganti direktori observasi dibanding batch 22.
Snapshot efektif cocok dengan baseline frozen setelah menormalkan timeout
OpenAI dan direktori observasi. Amendemen timeout 60 detik tetap bagian
provenance; batch ini tidak menguji efek kausal perubahan timeout.

Hasil primer posisi 1-2200 dan seluruh retry historis identik dengan laporan
sebelumnya. Reporter menggabungkan calls, executions, parents, serta resources
lintas segmen tanpa duplikasi attempt, mempertahankan price snapshot dan
kelengkapan inventory. Finalizer menghitung ulang biaya desimal serta
pembulatan guard per operasi tanpa inference.

## Verifikasi dan bukti

Preflight dan postflight lulus: readiness HTTP 200, indeks DENSE tetap 394
point dengan fingerprint/content digest sama, serta 583 binding frozen
cocok. Finalizer memverifikasi 3779 binding terlindungi dan 100 trace valid.
Tidak ada execution yang belum direkonsiliasi atau attempt tanpa accounting.

Seluruh 17 tes perilaku lulus: lima state batch 23, empat konfigurasi live,
satu regresi accounting lintas segmen, enam journal, serta satu transport
HTTP. Typecheck strict, lint, dan format lulus dengan Node 24.22.3.
Execute, report, postflight, dan finalizer exit 0. Verifikasi dilakukan agent
utama; tidak ada klaim review independen atau validasi manusia.

Arsip utama: `research/experiments/exp-03-main-v1/batch-23-20261218/`.

- [Receipt selesai](../../research/experiments/exp-03-main-v1/batch-23-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-23-20261218/summary.json).
- [Kegagalan dan timeout](../../research/experiments/exp-03-main-v1/batch-23-20261218/failures.json).
- [Diagnosis timeout HF](../../research/experiments/exp-03-main-v1/batch-23-20261218/timeout-diagnosis.json).
- [Laporan dan accounting](../../research/experiments/exp-03-main-v1/batch-23-20261218/report.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-23-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-23-20261218/evidence-manifest.json).

Checkpoint gabungan sekarang **2300**, dengan 100 operasi primer tersisa.
CLI frozen lama tetap pada checkpoint historis 229; laporan gabungan memuat
kemajuan terbaru. EXP-03 masih berjalan; batch 24, judge, review manusia,
dan analisis akhir belum dijalankan dalam cakupan ini.
