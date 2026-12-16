# EXP-02: freeze penelitian final

Tanggal: 16 Desember 2026. Status: **DONE / FROZEN**.
Semua keputusan peneliti telah diterima, termasuk pagu USD20 untuk judge/HF
serta alias OpenAI dengan served revision null. [Keputusan dan batas](EXP-02-final-decisions.md)
menjadi acuan terbaru; tidak ada gate kebijakan yang masih meminta keputusan pengguna.

## Gate RES-01

| Gate       | Status untuk research freeze | Bukti                                                                                                                      |
| ---------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| G-DATA     | PASS                         | DS-02 v2: 120 kasus disetujui; 45 family; 11 komponen lesson; 80 Q4 dan 40 Q3                                              |
| G-PROVIDER | PASS dengan batas diterima   | Fingerprint index/query cocok; provider/model tetap; alias/revision null diterima; tanpa fallback                          |
| G-RUBRIC   | PASS                         | Q4 dan Q3 terpisah; dua child onboarding dan lima repetition diverifikasi offline                                          |
| G-JUDGE    | PASS dengan policy NE        | Q3 pilot diterima; judge v2 sesuai scope; manual seluruh kelompok low-ICC/NE atau hasil NE                                 |
| G-PILOT    | PASS                         | Konfigurasi hasil pilot disetujui dan benar-benar dipakai dry-run main; live equality tetap praeksekusi                    |
| G-ANALYSIS | PASS conditional             | Numerik sign-flip/Holm/CI, diagnostik, t/Wilcoxon dan omnibus diuji; asumsi empiris belum terbukti                         |
| G-RUNTIME  | PASS offline                 | Request internal/HTTP 2400 slot, checkpoint/resume, budget unknown hold, replay/receipt; bukti core pilot/integrasi diikat |
| G-FREEZE   | PASS                         | Manifest immutable, keputusan final, satu cohort dan pagu all-inclusive USD20                                              |

[Manifest](../../research/experiments/exp-02-v1/frozen-20261216/manifest.json),
[jadwal](../../research/experiments/exp-02-v1/frozen-20261216/schedule.json),
[populasi](../../research/experiments/exp-02-v1/frozen-20261216/populations.json),
[sumber skor](../../research/experiments/exp-02-v1/frozen-20261216/scoreSourcePolicy.json),
dan [gate](../../research/experiments/exp-02-v1/frozen-20261216/gates.json)
merupakan paket final. Candidate tanggal 14/16 Desember, keputusan scoped,
analysis-plan kandidat dan hasil Q3 historis tetap dipertahankan; field pending
di dalamnya merekam status ketika artefak itu dibuat.

## Pemeriksaan sebelum EXP-03

Research freeze tidak membuktikan layanan main live sudah berjalan.
`liveEffectiveConfigVerified=false`, `liveIndexChecked=false`,
`actualFinancialReservationBounds=null` dan `paidDispatchReady=false` pada
manifest. Sebelum pengiriman nyata, komposisi live harus memverifikasi paket
frozen dan konfigurasi server, memeriksa index tanpa drift, serta menyediakan
bukti batas konservatif seluruh charge OpenAI/HF/judge/other.

Consumer observed mengikat manifest yang diverifikasi dan hash bukti reservasi
finansial; budget USD20 mencakup judge/HF meskipun endpoint penelitian tetap
OpenAI online saja. Unknown biaya tanpa batas konservatif menahan dispatch;
status in-flight tidak pasti menahan resume tanpa pengiriman ulang. Tidak ada
cohort baru, top-up otomatis atau replacement failure yang diotorisasi.

Main belum dijalankan. Semua outcome dan biaya dry-run adalah fixture sintetis;
skor/usage/biaya main tetap belum tersedia. Audit manusia main tetap 360
parent/480 child, dan komponen low-ICC/NE memerlukan full-group manual coverage
sebelum klaim batas kualitasnya. Jika coverage tidak tersedia, hasil tetap NE.

Rincian parameter, metode dan reproduksi ada pada [keputusan final](EXP-02-final-decisions.md),
[rencana analisis](EXP-02-analysis-plan.md), dan [verifikasi](EXP-02-verification.json).
Tidak ada generator/judge/provider call baru, indexing, deployment, atau mutasi database.
