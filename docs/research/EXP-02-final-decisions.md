# EXP-02: keputusan final dan penutupan freeze

Tanggal: 16 Desember 2026. Status: **DONE / FROZEN**, berdasarkan manifest final
serta verifikasi offline. [Keputusan peneliti](../../research/experiments/exp-02-v1/final-decisions-20261216.json)
melengkapi keputusan scoped sebelumnya; tidak ada keputusan kebijakan yang
masih menunggu pengguna. Scope eksekusi disetujui secara bersyarat untuk satu
cohort frozen. Tidak ada generator, judge, atau provider call pada penutupan ini.

## Keputusan yang dibekukan

| Pokok                            | Ketetapan final                                                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Main                             | DENSE; sparse OFF/tanpa fusion; top-k 5; candidate 20; rerank pool 10; maksimal dua retrieval stage; rewrite OFF                                                          |
| Eksekusi                         | HTTP/provider/schema retry nol; deadline 120 detik; concurrency satu; response/query cache OFF; warmup NONE                                                               |
| Kontrol pilot yang dipertahankan | Evidence cap 8192; model-call cap 72; provider cache managed dan diamati dalam usage                                                                                      |
| Cohort                           | `exp-03-main-v1`; 120 kasus x lima repetition x tiga mode; 1800 parent/2400 operasi; tanpa cohort tambahan atau penggantian failure                                       |
| Pagu                             | USD 20 untuk seluruh cohort, termasuk OpenAI online, judge, HF dan charge terkait; tanpa kenaikan otomatis                                                                |
| Q3                               | Reliabilitas pilot diterima: ICC(A,1) 0,943539, CI95% [0,626777; 0,966964], 19/24 pasangan lengkap; audit main tetap wajib                                                |
| Analisis                         | Kandidat dijadikan dasar final: sign-flip komponen lesson, bobot kasus, Holm tiga pasangan Q4, CI bootstrap komponen; d_z >=0,30; asumsi tetap conditional                |
| Judge/manual                     | Judge v2 sesuai scope diterima; 18 kelompok low-ICC/NE memerlukan seluruh output terkait dinilai manual atau hasil kelompok NE; satu kelompok N/A tidak memerlukan manual |
| Identitas OpenAI                 | Alias generator `gpt-5.6-terra` dan normalizer `gpt-5.6-luna` beserta bukti respons pilot diterima; served revision tetap null/unverified                                 |

Pagu USD20 berbeda dari endpoint biaya penelitian. Endpoint penelitian tetap
inferensi OpenAI online saja, termasuk seluruh actual failed/retry attempts.
HF/judge yang dikecualikan dari endpoint tetap termasuk pengeluaran cohort.
Biaya unknown tidak menjadi nol. Tanpa batas konservatif yang memiliki bukti,
consumer menahan dispatch. Reservasi tidak dilepas karena biaya teramati lebih
rendah; jika pagu habis, hentikan dan pertahankan semua slot yang belum dijalankan.

## Sumber skor dan batas klaim

Pemilihan sumber skor ditetapkan menurut operasi x komponen untuk semua mode
dan repetition. Dari 28 kelompok, enam low-ICC dan 12 ICC NE memakai manual
seluruh kelompok atau NE; sembilan kelompok memakai judge v2 dengan audit main;
normalize difficulty tetap N/A. Coverage diperiksa berdasarkan identitas output,
bukan hitungan rating yang dapat memuat duplikat. Skor judge yang lebih tinggi
tidak dapat mengisi manual yang hilang.

Komposit Q4 generate/evaluate dan Q3 onboarding tetap memakai judge dalam scope
komposit yang diterima, dengan audit komposit main. Keduanya tidak dihitung ulang
secara selektif dari campuran komponen manual/judge. Audit komposit gagal/NE
memerlukan manual seluruh output endpoint terkait atau endpoint NE. Review main
360 parent/480 child tetap, tanpa mengganti selected failure. Kapasitas manual
penuh belum dijanjikan; NE adalah hasil sah bila coverage penuh tidak tersedia.

Persetujuan metode tidak membuktikan independensi/simetri/exchangeability
komponen. Tooling menahan p konfirmatori dan CI sesuai asumsi; uji kasus
pendamping tidak dipromosikan menjadi primer. Dataset sintetis dan paparan
penilai terhadap skor judge v1 tetap membatasi generalisasi/independensi validasi.

## Bukti teknis dan batas eksekusi

[Manifest final](../../research/experiments/exp-02-v1/frozen-20261216/manifest.json)
mengikat source, dependency, konfigurasi, dataset, index, prompt/schema, harga,
instrumen, rencana analisis serta evidence offline. Kandidat dan hasil/rating
historis dipertahankan. Persetujuan terbaru adalah overlay penerimaan;
`reliabilityAccepted=false` pada hasil Q3 historis merekam keadaan saat dihitung.

Consumer baru membentuk ulang DS-02 aktual, memvalidasi request internal/HTTP,
mencatat BEGIN durable sebelum pengiriman, dan memeriksa journal/receipt saat
resume. Status in-flight tidak pasti menahan proses tanpa redelivery. Dry-run
menggunakan konfigurasi main yang disetujui: 2400 pengiriman melalui fake
transport dan nol pengiriman ulang pada resume. Outcome serta reservasi fixture
berlabel `SYNTHETIC_TEST_ONLY`; bukan hasil kualitas atau biaya main.

Research freeze telah selesai. `paidDispatchReady=false` tetap disengaja:
sebelum dispatch EXP-03, komposisi live wajib memverifikasi frozen package,
kesamaan konfigurasi server, kondisi index saat itu, serta bukti batas biaya
konservatif OpenAI/HF/judge/other dalam USD20. Policy observed mengikat hash
manifest dan bukti finansial; tidak menerima sekadar string hash freeze.
Transport provider/live belum dijalankan pada EXP-02. Ini pemeriksaan teknis
praeksekusi, bukan permintaan persetujuan pengguna yang sama.

Python numerik memakai NumPy 2.3.5/SciPy 1.16.3 pada CPython 3.14.4; tooling
TypeScript memakai Node 24.22.3. Unknown revision HF/OpenAI, hardware/precision
remote dan biaya HF tetap null sesuai evidence. Tidak ada klaim backend provider
identik dapat direproduksi. Batas sumber working tree dicatat terpisah dari
commit; manifest tidak mengklaim release Git bersih.

## Reproduksi offline

Dari root repository dengan Node 24.22.3 dan dependency proyek terpasang:

```sh
node --import tsx tools/exp-02/finalize-cli.ts verify research/experiments/exp-02-v1/frozen-20261216
node --import tsx tools/exp-02/finalize-cli.ts freeze /tmp/exp02-new-frozen-package
node --import tsx tools/exp-02/finalize-cli.ts verify /tmp/exp02-new-frozen-package
node node_modules/typescript/bin/tsc -p tools/exp-02/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-02/eslint.config.mjs tools/exp-02/*.ts
python3 -m unittest discover -s tools/exp-02 -p 'test_support_statistics.py' -v
```

Instal dependency Python terpin dari `tools/exp-02/requirements-analysis.txt`
ke environment analisis sebelum menjalankan test Python. Bukti sesi menggunakan
library sementara `/tmp/exp02-analysis-libs`, tanpa mengubah Python sistem.
Finalizer menolak overwrite dan perubahan binding/jadwal/izin. Command kandidat
lama tetap menolak freeze karena format itu memang snapshot persiapan.
[Verifikasi terbaru](EXP-02-verification.json) mencatat command, hasil dan batasnya.
