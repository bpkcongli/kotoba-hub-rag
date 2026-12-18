# EXP-03: batch 20 selesai sampai posisi 2000

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 20 selesai**.
Peneliti meminta "Tolong jalankan batch 20 main experiment" untuk posisi
1901-2000. Dependensinya adalah paket EXP-02 frozen, checkpoint gabungan
1900 dari kelanjutan batch 19, amendemen timeout OpenAI 60 detik, dan approval
OpenAI batch 20 USD5 dengan cap kumulatif USD20.

Runner mulai pada 13:20:48 WIB dan selesai pada 13:28:30 WIB. Seluruh 100
operasi dikirim satu kali sesuai urutan frozen. Receipt mencatat
`batchComplete=true`, `next=COMPLETE`, dan checkpoint primer 2000.

| Cakupan primer | Selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 20 | 100 | 96 | 4 | 0 | 0 |
| Kumulatif | 2000 | 1938 | 61 | 1 | 400 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
1437 sukses domain, 61 FAILED, satu TIMEOUT, dan 301 belum dijalankan.
Onboarding memiliki dua child operation per parent. Sukses domain menunjukkan
hasil validasi layanan; penilaian kualitas semantik dan validasi manusia
belum dilakukan pada batch ini.

Empat kegagalan berikut mengembalikan HTTP 422 dengan
`POST_VALIDATION_FAILED`. Seluruhnya memiliki trace valid dan biaya OpenAI
yang diketahui. Tidak ada timeout, UNKNOWN, retry baru, atau HOLD finansial.
Kegagalan dipertahankan sebagai hasil primer.

| Posisi | Kasus | Mode | Operasi | Repetition |
| --- | --- | --- | --- | --- |
| 1937 | main-026 | LLM_ONLY | generate | 5 |
| 1938 | main-026 | ADAPTIVE | generate | 5 |
| 1966 | main-065 | SINGLE_STAGE | evaluate | 5 |
| 1967 | main-065 | ADAPTIVE | evaluate | 5 |

## Biaya dan reservasi

| Cakupan OpenAI | Subtotal tarif yang diketahui (USD) | Total |
| --- | --- | --- |
| Batch 20, 100 attempt | 0.57063496 | 0.57063496 |
| Kumulatif main, 2001 attempt | 11.69585632 | null |

Seluruh usage dan harga OpenAI batch 20 tersedia. Angka tersebut adalah
estimasi tarif, bukan konfirmasi settlement invoice. Batch ini juga mencatat
93 attempt HF. Biaya HF, hosting, dan komponen lain yang belum tersedia tetap
`null` dan terpisah dari endpoint penelitian OpenAI.

Total OpenAI kumulatif tetap `null` karena tiga biaya historis belum
diketahui: original dan retry posisi 229, serta original posisi 1887.
Reservasi USD0.291746 tetap ditahan. Retry sekunder yang berhasil pada 1887
tidak mengubah biaya atau hasil FAILED attempt awal. Dua retry sekunder
historis tetap tercatat terpisah dari hasil primer.

Guard membulatkan biaya per operasi ke atas. Known cost guard batch 20 adalah
570674 micro-USD, tanpa reservasi baru. Known cost guard kumulatif menjadi
11696597 micro-USD, ditambah reservasi historis 291746 micro-USD. Komitmen
admission kumulatif adalah **USD11.988343**, di bawah cap USD20; komitmen batch
USD0.570674 berada di bawah cap USD5. Komitmen admission bukan total biaya
aktual, dan reservasi tidak diperlakukan sebagai biaya aktual.

## Consumer dan preservasi

Consumer berada di `tools/exp-03-batch-20/`, dengan ledger dan journal aktif
di `artifacts/exp-03/exp-03-main-v1-batch-20/`. Consumer memverifikasi receipt
selesai, hash chain journal, laporan, dan binding arsip batch 19 lanjutan
sebelum mengirim posisi 1901. Approval anggaran terikat pada
`budget-approvals/20.json` dari keputusan finansial seluruh batch.

BEGIN durable mendahului setiap HTTP; penanda eksekusi immutable menolak
pengiriman ulang otomatis. Concurrency satu, provider/schema retry nol,
timeout OpenAI 60000 ms, dan deadline operasi 120000 ms tetap berlaku.
Unknown baru atau outcome remote yang tidak pasti memicu HOLD.

Model, input, prompt/schema, parameter generasi, token cap, corpus/index,
retrieval/router, dan validator tetap mengikuti konfigurasi terdahulu.
Factory live hanya mengganti direktori observasi dibanding batch sebelumnya.
Snapshot efektif cocok dengan baseline frozen setelah menormalkan timeout
OpenAI dan direktori observasi. Amendemen timeout 60 detik tetap bagian
provenance; batch ini tidak menguji efek kausal perubahan timeout.

Hasil primer posisi 1-1900 dan seluruh retry historis identik dengan laporan
sebelumnya. Reporter menggabungkan calls, executions, parents, dan resources
lintas segmen, mempertahankan price snapshot serta kelengkapan inventory.
Finalizer memeriksa keunikan attempt ID, penjumlahan biaya desimal, dan
pembulatan guard per operasi tanpa mengirim inference.

## Verifikasi dan bukti

Preflight dan postflight lulus: readiness HTTP 200, indeks DENSE tetap 394
point dengan fingerprint/content digest sama, serta 583 binding frozen
cocok. Finalizer memverifikasi 2557 binding terlindungi dan 100 trace valid.
Tidak ada execution yang belum direkonsiliasi atau attempt tanpa accounting.

Seluruh 17 tes perilaku lulus: lima state batch 20, empat konfigurasi live,
satu regresi accounting lintas segmen, enam journal, dan satu transport HTTP.
Typecheck strict, lint, dan format lulus dengan Node 24.22.3. Execute, report,
postflight, dan finalizer exit 0.

Preflight pertama pada sandbox gagal dengan `QDRANT_PROBE_FAILED`, tanpa
inference. Log kegagalan dipertahankan; pemeriksaan dengan akses jaringan
lokal kemudian lulus sebelum dispatch. Review subagent tidak dapat dilakukan
karena subagent melaporkan tidak memiliki tool filesystem. Verifikasi
dilakukan agent utama, tanpa klaim review independen atau validasi manusia.

Arsip utama: `research/experiments/exp-03-main-v1/batch-20-20261218/`.

- [Receipt selesai](../../research/experiments/exp-03-main-v1/batch-20-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-20-20261218/summary.json).
- [Empat kegagalan](../../research/experiments/exp-03-main-v1/batch-20-20261218/failures.json).
- [Laporan dan accounting](../../research/experiments/exp-03-main-v1/batch-20-20261218/report.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-20-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-20-20261218/evidence-manifest.json).

Checkpoint gabungan sekarang **2000**, dengan 400 operasi primer tersisa.
CLI frozen lama tetap pada checkpoint historis 229. EXP-03 masih berjalan;
batch 21, judge, review manusia, dan analisis akhir belum dijalankan dalam
cakupan ini.
