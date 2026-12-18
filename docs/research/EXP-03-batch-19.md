# EXP-03: batch 19 main experiment dalam HOLD

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **HOLD; batch 19 belum
selesai**. Peneliti meminta "Tolong jalankan batch 19 main experiment" untuk
posisi 1801-1900. Dependensinya adalah paket EXP-02 frozen, checkpoint gabungan
1800, amendemen timeout 60 detik dan approval OpenAI batch 19 USD5/kumulatif USD20.

## Eksekusi dan hasil

Runner mulai pada 12:46:09 WIB dan berhenti pada 12:51:35 WIB setelah posisi
1887. Sebanyak 87 operasi dikirim satu kali sesuai urutan frozen: 85
`DOMAIN_VALID_SUCCESS` dan dua `FAILED`. Tidak ada timeout atau retry baru.
Posisi 1888-1900, sebanyak 13 operasi dalam batch ini, belum dikirim.

| Cakupan | Operasi primer selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 19 | 87 | 85 | 2 | 0 | 13 |
| Kumulatif sampai HOLD batch 19 | 1887 | 1829 | 57 | 1 | 513 |

Inventori tetap 2400 operasi dan 1800 parent. Status parent kumulatif adalah
1352 sukses domain, 57 gagal, satu timeout dan 390 belum dijalankan. Parent
onboarding memiliki dua child operation, sehingga jumlah parent berbeda
dari operasi HTTP. Retry historis posisi 229 tetap hasil sekunder; original
posisi 229 tetap TIMEOUT.

| Posisi | Kasus | Mode | Operasi | Repetition | HTTP Layanan | Kode |
| --- | --- | --- | --- | --- | --- | --- |
| 1832 | main-038 | SINGLE_STAGE | generate | 4 | 422 | POST_VALIDATION_FAILED |
| 1887 | main-100 | SINGLE_STAGE | recommend | 4 | 502 | PROVIDER_FAILED |

Kedua kegagalan memiliki trace valid. Posisi 1832 memiliki biaya OpenAI
diketahui. Pada posisi 1887, retrieval HF selesai HTTP 200, kemudian satu
attempt OpenAI mengembalikan HTTP 503 dengan `retryAfterMs=6000`, tanpa usage
atau biaya yang diketahui. Layanan mengembalikan HTTP 502; terminalnya FAILED,
bukan TIMEOUT atau UNKNOWN. Unknown terdapat pada biaya, bukan pada status
terminal layanan. Sinyal retry provider tidak mengubah policy retry nol.

Runner menegakkan `HOLD / NEW_UNKNOWN_OPENAI_CHARGE` sesudah terminal 1887.
Receipt mencatat `batchComplete=false`; exit 0 menunjukkan runner menutup
proses secara normal setelah HOLD, bukan menyelesaikan seluruh batch.
Tidak ada BEGIN yang masih in flight atau terminal yang belum direkonsiliasi.

## Biaya dan reservasi

Subtotal estimasi tarif OpenAI yang diketahui untuk batch ini adalah
**USD0,40907675**. Total batch tetap `null`: dari 87 actual attempt OpenAI,
86 memiliki usage/harga lengkap dan satu tidak diketahui. Ada 66 attempt HF.
Angka tarif bukan konfirmasi settlement invoice. HF, hosting dan komponen
lain yang belum diketahui tetap `null`, terpisah dari endpoint penelitian OpenAI.

Subtotal OpenAI kumulatif menjadi **USD11,03410586**. Total aktual kumulatif
tetap `null`, kini dengan tiga komponen unknown: original dan retry historis
posisi 229, serta attempt posisi 1887. Biaya diagnostik terpisah tidak
digabungkan ke biaya main.

Guard membulatkan biaya yang diketahui ke atas per operasi dan menahan
reservasi penuh untuk attempt dengan biaya unknown:

- Biaya guard batch 19: 409100 micro-USD.
- Biaya guard kumulatif: 11034801 micro-USD.
- Reservasi baru posisi 1887: 128512 micro-USD (USD0,128512).
- Reservasi historis: 163234 micro-USD; total reservasi kumulatif: 291746 micro-USD.
- Komitmen admission batch: 537612 micro-USD (USD0,537612), dari cap USD5.
- Komitmen admission kumulatif: 11326547 micro-USD (USD11,326547), dari cap USD20.

Komitmen admission bukan total biaya aktual. Biaya yang belum diketahui
tidak diisi nol, dan reservasi tidak diubah menjadi biaya aktual. Bukti lokal
hanya mencatat respons provider HTTP 503 tanpa usage, sehingga belum cukup
untuk menetapkan biaya attempt tersebut.

## Consumer dan provenance

Consumer berada di `tools/exp-03-batch-19/`, dengan ledger/journal
di `artifacts/exp-03/exp-03-main-v1-batch-19/`. Consumer memverifikasi arsip,
hash chain journal, state dan receipt batch 18 sebelum posisi 1801. Manifest
bukti batch 17 dan 18 diverifikasi dengan path relatif terhadap direktori
arsip. Approval anggaran diikat ke `budget-approvals/19.json`.

Pengiriman dibatasi posisi 1801-1900. BEGIN durable mendahului HTTP; penanda
eksekusi immutable menolak pengiriman ulang otomatis. Provider/HTTP/schema
retry nol, concurrency satu, timeout OpenAI 60000 ms dan deadline operasi
120000 ms. Hasil pertama pada 1800 posisi terdahulu serta retry historis tetap
identik. Model, prompt/schema, token cap, HF, corpus/index, retrieval/router
dan validator tidak diubah berdasarkan hasil main.

Snapshot hanya berbeda dari baseline frozen pada timeout OpenAI dan lokasi
observasi. Dibanding batch 18, factory live hanya mengganti direktori
observasi. Timeout 60 detik merupakan amendemen setelah freeze; hasil 30 dan
60 detik memiliki provenance berbeda. Batch ini tidak menguji efektivitas
perubahan timeout secara terkontrol. Source dan arsip terdahulu tetap utuh.

## Verifikasi dan bukti

Preflight dan postflight lulus: readiness HTTP 200, indeks DENSE 394 point,
583 binding frozen dan 3734 binding terlindungi cocok. Seluruh 87 trace
valid, termasuk kegagalan provider. Postflight mengonfirmasi HOLD dan saldo
yang sama dengan receipt, tanpa provider call. Verifikasi integritas lulus;
hasil ini tidak menyatakan batch selesai atau biaya seluruh attempt diketahui.

Sebanyak 16 tes perilaku lulus: lima state batch 19, empat konfigurasi timeout,
enam journal, dan satu integrasi HTTP transport dengan provider fixture.
Typecheck strict, lint dan format check lulus dengan Node 24.22.3. Reporter
dan finalizer exit 0. Verifikasi dilakukan agent utama; tidak ada klaim
review independen, validasi manusia, atau penilaian kualitas semantik.

Arsip berada di `research/experiments/exp-03-main-v1/batch-19-20261218/`:

- [Receipt HOLD](../../research/experiments/exp-03-main-v1/batch-19-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-19-20261218/summary.json).
- [Diagnosis HOLD dan 13 operasi tersisa](../../research/experiments/exp-03-main-v1/batch-19-20261218/hold-diagnosis.json).
- [Laporan lengkap dan accounting](../../research/experiments/exp-03-main-v1/batch-19-20261218/report.json).
- [Kegagalan](../../research/experiments/exp-03-main-v1/batch-19-20261218/failures.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-19-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-19-20261218/evidence-manifest.json).

Checkpoint gabungan sekarang **1887**; CLI frozen lama tetap pada checkpoint
historis 229. Kelanjutan posisi 1888-1900 memerlukan rekonsiliasi biaya 1887
atau amendemen eksplisit peneliti yang menerima unknown dengan reservasi
tetap ditahan. Hasil 1887 tidak diganti atau diulang. Batch 20 belum
dijalankan; judge, review manusia dan analisis akhir juga belum tercakup.
