# EXP-03: batch 21 selesai sampai posisi 2100

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **batch 21 selesai**.
Peneliti meminta "Tolong jalankan batch 21 main experiment" untuk posisi
2001-2100. Dependensinya adalah paket EXP-02 frozen, checkpoint batch 20
yang selesai pada posisi 2000, amendemen timeout OpenAI 60 detik, serta
approval OpenAI batch 21 USD5 dengan cap kumulatif USD20.

Runner mulai pada 13:34:39 WIB dan selesai pada 13:40:10 WIB. Seluruh 100
operasi dikirim satu kali sesuai urutan frozen. Receipt mencatat
`batchComplete=true`, `next=COMPLETE`, dan checkpoint primer 2100.

| Cakupan primer | Selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 21 | 100 | 97 | 3 | 0 | 0 |
| Kumulatif | 2100 | 2035 | 64 | 1 | 300 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
1504 sukses domain, 64 FAILED, satu TIMEOUT, dan 231 belum dijalankan.
Onboarding memiliki dua child operation per parent. Sukses domain menunjukkan
hasil validasi layanan; penilaian kualitas semantik dan validasi manusia
belum dilakukan pada batch ini.

Ketiga kegagalan mengembalikan HTTP 422 dengan `POST_VALIDATION_FAILED`.
Seluruhnya memiliki trace valid serta biaya OpenAI diketahui, dan tetap
menjadi hasil primer. Tidak ada timeout, UNKNOWN, retry baru, atau HOLD.

| Posisi | Kasus | Mode | Operasi | Repetition |
| --- | --- | --- | --- | --- |
| 2056 | main-063 | LLM_ONLY | evaluate | 5 |
| 2057 | main-063 | ADAPTIVE | evaluate | 5 |
| 2099 | main-014 | LLM_ONLY | generate | 5 |

## Biaya dan reservasi

| Cakupan OpenAI | Subtotal tarif yang diketahui (USD) | Total |
| --- | --- | --- |
| Batch 21, 100 attempt | 0.33017997 | 0.33017997 |
| Kumulatif main, 2101 attempt | 12.02603629 | null |

Seluruh usage dan harga OpenAI batch 21 tersedia. Angka tersebut merupakan
estimasi tarif, bukan konfirmasi settlement invoice. Batch ini juga mencatat
83 attempt HF. Biaya HF, hosting, dan komponen lain yang belum tersedia tetap
`null` dan terpisah dari endpoint penelitian OpenAI.

Tiga biaya OpenAI historis tetap unknown: original dan retry posisi 229,
serta original posisi 1887. Total kumulatif tetap `null`, dan reservasi
USD0.291746 tetap ditahan. Dua retry sekunder historis tetap terpisah dari
hasil primer; original 229 tetap TIMEOUT dan original 1887 tetap FAILED.

Guard membulatkan biaya per operasi ke atas. Known cost guard batch 21 adalah
330217 micro-USD, tanpa reservasi baru. Known cost guard kumulatif menjadi
12026814 micro-USD, ditambah reservasi historis 291746 micro-USD. Komitmen
admission kumulatif **USD12.318560** berada di bawah cap USD20; komitmen batch
USD0.330217 berada di bawah cap USD5. Komitmen admission bukan total biaya
aktual, dan reservasi tidak diperlakukan sebagai biaya aktual.

## Consumer dan preservasi

Consumer berada di `tools/exp-03-batch-21/`, dengan ledger dan journal aktif
di `artifacts/exp-03/exp-03-main-v1-batch-21/`. Consumer memverifikasi receipt,
journal, laporan, serta binding arsip batch 20 sebelum posisi 2001.
Approval anggaran terikat pada `budget-approvals/21.json`.

BEGIN durable mendahului setiap HTTP; penanda eksekusi immutable menolak
pengiriman ulang otomatis. Concurrency satu, provider/schema retry nol,
timeout OpenAI 60000 ms, dan deadline operasi 120000 ms tetap berlaku.
Unknown baru atau outcome remote yang tidak pasti memicu HOLD.

Model, input, prompt/schema, parameter generasi, token cap, corpus/index,
retrieval/router, dan validator tetap mengikuti konfigurasi terdahulu.
Factory live hanya mengganti direktori observasi dibanding batch 20.
Snapshot efektif cocok dengan baseline frozen setelah menormalkan timeout
OpenAI dan direktori observasi. Amendemen timeout 60 detik tetap bagian
provenance; batch ini tidak menguji efek kausal perubahan timeout.

Hasil primer posisi 1-2000 dan seluruh retry historis identik dengan laporan
sebelumnya. Reporter menggabungkan calls, executions, parents, serta resources
lintas segmen tanpa duplikasi attempt, mempertahankan price snapshot dan
kelengkapan inventory. Finalizer menghitung ulang biaya desimal serta
pembulatan guard per operasi tanpa inference.

## Verifikasi dan bukti

Preflight dan postflight lulus: readiness HTTP 200, indeks DENSE tetap 394
point dengan fingerprint/content digest sama, serta 583 binding frozen
cocok. Finalizer memverifikasi 3771 binding terlindungi dan 100 trace valid.
Tidak ada execution yang belum direkonsiliasi atau attempt tanpa accounting.

Seluruh 17 tes perilaku lulus: lima state batch 21, empat konfigurasi live,
satu regresi accounting lintas segmen, enam journal, serta satu transport
HTTP. Typecheck strict, lint, dan format lulus dengan Node 24.22.3.
Execute, report, postflight, dan finalizer exit 0. Verifikasi dilakukan agent
utama; tidak ada klaim review independen atau validasi manusia.

Persiapan offline pertama disimpan di `batch-21-precheck-20261218/`.
Pemeriksaan diff menemukan penggantian substring angka posisi yang ikut
mengubah konstanta cap replay menjadi 21000000 micro-USD. Guard luar CLI
tetap 20000000, tetapi salinan replay tersebut tetap dikoreksi sebelum
dispatch. Snapshot source, manifest, dan hasil pemeriksaan awal dipertahankan;
tidak ada BEGIN atau inference pada persiapan tersebut. Manifest final dibuat
ulang dari source yang benar, kemudian seluruh pemeriksaan offline dan
preflight diulang sebelum paid dispatch. Log tes awal yang lulus tidak
dianggap bukti bahwa konstanta yang salah telah teruji dengan memadai.

Arsip utama: `research/experiments/exp-03-main-v1/batch-21-20261218/`.

- [Receipt selesai](../../research/experiments/exp-03-main-v1/batch-21-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-21-20261218/summary.json).
- [Tiga kegagalan](../../research/experiments/exp-03-main-v1/batch-21-20261218/failures.json).
- [Laporan dan accounting](../../research/experiments/exp-03-main-v1/batch-21-20261218/report.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-21-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-21-20261218/evidence-manifest.json).

Checkpoint gabungan sekarang **2100**, dengan 300 operasi primer tersisa.
CLI frozen lama tetap pada checkpoint historis 229. EXP-03 masih berjalan;
batch 22, judge, review manusia, dan analisis akhir belum dijalankan dalam
cakupan ini.
