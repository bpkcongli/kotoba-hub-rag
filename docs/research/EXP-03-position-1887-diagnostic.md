# EXP-03: diagnostik provider untuk posisi 1887

Tanggal: 18 Desember 2026. Task: EXP-03-DIAG-1887. **Satu panggilan diagnostik
menerima HTTP 200; HTTP 503 tidak terulang pada tes ini.** Durasi attempt
2203,36057 ms (sekitar 2,20 detik), tanpa timeout atau retry. Estimasi biaya
OpenAI berdasarkan usage dan harga frozen adalah USD0,0014864.

## Scope dan pelaksanaan

Peneliti meminta: "Tolong lakukan diagnostik atau tes untuk posisi 1887,
apakah provider OpenAI mengembalikan HTTP 503 lagi?". Pelaksanaan dibatasi
satu panggilan OpenAI langsung dengan batas admission lokal USD0,15. Bound
konservatif payload yang sama dari financial evidence main adalah
128512 micro-USD (USD0,128512). Biaya diagnostik dicatat terpisah.

Run `exp-03-position-1887-diagnostic-20261218` memakai transcript attempt
`ba542cc5-fb75-47ae-954c-b1321174dddb` pada execution main
`e52b0d87-49cb-4973-a597-6dedde18fdd1`. Sumbernya adalah kasus `main-100`,
mode SINGLE_STAGE, operasi recommend, repetition 4, posisi 1887.

Panggilan diagnostik dimulai pada 13:00:50 WIB dan bukti hasil selesai ditulis
pada 13:00:52 WIB. Adapter `createOpenAiGenerator` memakai instruksi, input
termasuk evidence hasil retrieval lama, model `gpt-5.6-terra`, schema, endpoint,
service tier `default`, `store=false` dan output cap 4096 token yang sama.
Timeout provider tetap 60000 ms, concurrency satu, retry dan warmup nol.
Execution/attempt ID diagnostik berbeda dari main.

Tidak ada retrieval HF baru. JSON keluaran diperiksa terhadap schema
generator; pipeline REST dan seluruh validasi domain layanan tidak dijalankan
kembali. Karena itu hasil tes tidak diberi label DOMAIN_VALID_SUCCESS main.

## Hasil dan biaya

| Observasi | Hasil |
| --- | --- |
| Panggilan OpenAI aktual | 1 |
| Panggilan HF / retry / warmup | 0 / 0 / 0 |
| HTTP provider | 200 |
| HTTP 503 terulang | Tidak pada tes ini |
| Durasi attempt | 2,20336057 detik |
| Error / timeout | Tidak ada |
| JSON schema generator | Valid |
| Token input | 2365 |
| Cached input token, bagian dari input | 2362 |
| Token output | 84 |
| Reasoning token | 0 |
| Total token | 2449 |
| Estimasi tarif OpenAI | USD0,0014864 |
| Batas admission lokal | USD0,15 |

Usage dan harga diagnostik lengkap. Harga memakai snapshot frozen yang sama
dengan main; estimasi tarif bukan konfirmasi settlement invoice. Biaya tes
tidak ditambahkan sebagai call pada ledger main dan tidak menetapkan biaya
attempt lama. Cache dan kondisi provider dapat berbeda antar panggilan.

## Integritas dan keterbatasan

Harness terpisah berada di `tools/exp-03-diagnostic-1887/`. Guard yang sudah
tersedia membatasi satu POST ke endpoint serta payload yang diikat. Penanda
`started.json` dan receipt dispatch immutable mendahului jaringan, sehingga
invocation kedua tidak mengirim ulang. Tidak ada retry otomatis setelah
503 atau timeout.

Typecheck, lint, format dan dua tes dispatch guard lulus. Harness memeriksa
paket frozen, konfigurasi 60 detik batch 19, transcript sumber dan bound biaya
sebelum dispatch. Setelah tes, seluruh 5002 binding artefak/source main yang
diikat plan tetap cocok, termasuk arsip dan ledger/journal batch 19.
Transcript diagnostik identik pada operasi, model, instruksi, input dan schema
dengan sumber, serta identitas execution/attempt berbeda.

Main tetap pada checkpoint **1887**, dengan posisi 1887 FAILED, respons
provider lama HTTP 503, biaya lama `null` dan reservasi 128512 micro-USD tetap
ditahan. Batch 19 tetap HOLD; posisi 1888-1900 belum dikirim. Total reservasi
main tetap 291746 micro-USD dan subtotal OpenAI main tetap USD11,03410586.

Satu respons HTTP 200 menunjukkan payload yang sama berhasil pada saat tes.
Hasil ini belum menetapkan penyebab HTTP 503 awal atau tingkat ketersediaan
provider. Kelanjutan batch memerlukan rekonsiliasi biaya lama atau amendemen
eksplisit peneliti sesuai laporan HOLD.

## Bukti

- [Plan, scope dan hash main](../../research/experiments/exp-03-position-1887-diagnostic-20261218/plan.json).
- [Receipt dispatch](../../research/experiments/exp-03-position-1887-diagnostic-20261218/provider-dispatch.json).
- [Attempt dan usage](../../research/experiments/exp-03-position-1887-diagnostic-20261218/attempt.json).
- [Accounting](../../research/experiments/exp-03-position-1887-diagnostic-20261218/accounting.json).
- [Hasil diagnostik](../../research/experiments/exp-03-position-1887-diagnostic-20261218/result.json).
- [Verifikasi](../../research/experiments/exp-03-position-1887-diagnostic-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-position-1887-diagnostic-20261218/evidence-manifest.json).
- [Laporan HOLD batch 19](EXP-03-batch-19.md).
