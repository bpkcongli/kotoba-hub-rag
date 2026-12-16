# EXP-02: agreement Q3 dari rating pilot yang tersedia

Tanggal: 16 Desember 2026. Status: **ACCEPTED_BY_RESEARCHER**.
Penerimaan eksplisit tercatat pada [keputusan final](EXP-02-final-decisions.md).
Hasil/verifikasi komputasi historis tetap menyimpan status saat perhitungan,
sedangkan keputusan terbaru menjadi overlay penerimaan; audit main tetap wajib.
ICC(A,1) parent Q3 onboarding adalah **0,943539**, dengan CI95%
**[0,626777; 0,966964]**, dari **19 pasangan lengkap pada tujuh kasus**.
Seluruh 24 parent pada delapan kasus onboarding tetap dicatat. Perhitungan
offline ini mengikuti [RES-03](RES-03-exp-02-amendment.md), tanpa generator,
judge, provider call, atau rating baru.

[Hasil terstruktur](../../research/experiments/exp-02-v1/q3-agreement-20261216/results.json)
memuat pasangan parent/child, komponen asal, alasan missing, mean squares,
bootstrap dan hash sumber. [Verifikasi](../../research/experiments/exp-02-v1/q3-agreement-20261216/verification.json)
menyimpan command dan evidence pemeriksaan.

## Definisi dan denominator

Untuk masing-masing penilai, Q3 child ialah mean faithfulness,
answer_correctness dan target_skill_adherence. Q3 parent ialah mean berbobot
setara Q3 normalize dan recommend. Keenam skor harus applicable dan scoreable
pada masing-masing penilai agar parent membentuk pasangan lengkap. Komponen
missing/NE tidak menjadi nol; child gagal tidak dibuang atau dibobot ulang.
Difficulty normalize tetap N/A dan difficulty recommend tidak masuk Q3.

Sumbernya adalah `paired-units.json` pada kalibrasi `eval-02-v2` tanggal
13 Desember, dengan SHA-256
`628190da6d94314f6149e0782321461912fc0c85a011ed1389eab5263dcc2d8d`.
File sumber memuat 96 child dari seluruh 24 kasus pilot; analisis Q3 memilih
48 child pada delapan kasus onboarding, tiga mode dan **satu repetisi aktual**.
Lima repetisi main tidak diterapkan atau dikarang untuk pilot.

| Unit                     | Slot terjadwal | Pasangan lengkap | Dikeluarkan dari ICC | ICC(A,1) | CI95%                |
| ------------------------ | -------------: | ---------------: | -------------------: | -------: | -------------------- |
| Parent Q3                |             24 |               19 |                    5 | 0,943539 | [0,626777; 0,966964] |
| Normalize Q3, diagnostik |             24 |               19 |                    5 | 0,943396 | [0,627451; 0,966777] |
| Recommend Q3, diagnostik |             24 |               21 |                    3 | 1,000000 | [1,000000; 1,000000] |

Coverage parent adalah 19/24 (79,17%). Ada tujuh kasus dengan sedikitnya satu
pasangan lengkap dan lima kasus dengan pasangan lengkap di ketiga mode.
Delapan kasus merupakan cluster bootstrap; 19 pasangan bukan 19 kasus
independen dan 48 child bukan ukuran sampel parent.

Lima parent yang tidak masuk ICC tetap ada dalam hasil:

| Kasus     | Mode        | Penyebab                                                            | Status parent                       |
| --------- | ----------- | ------------------------------------------------------------------- | ----------------------------------- |
| pilot-024 | Ketiga mode | Expected rejection, tidak ada domain output                         | N/A pada kedua penilai, tiga parent |
| pilot-022 | LLM_ONLY    | Faithfulness normalize tidak memiliki klaim yang dapat diverifikasi | NE pada kedua penilai               |
| pilot-019 | ADAPTIVE    | Assessment judge normalize invalid, tetap tidak diperbaiki          | NE judge; skor manusia tersedia     |

Skor parent manusia unavailable pada empat slot, judge pada lima slot. Jumlah
N/A tiga dan NE dua menghitung unit, bukan penjumlahan missing kedua penilai.
Missing tersebut tidak mengganti hasil dengan kasus atau mode lain.

## Metode dan arti hasil

Metode mengikuti protokol kalibrasi pilot: two-way mixed, absolute agreement,
single measurement **ICC(A,1)**. CI memakai 10.000 bootstrap case cluster
berstrata `use_case x complexity`, percentile type 7, dengan seed
`eval-02-v1-icc-bootstrap-proposed-20261130`. Semua mode dalam kasus tersampling
dibawa bersama. Strata dan cluster dibentuk sebelum membuang pasangan yang
tidak lengkap. Seluruh 10.000 draw parent terdefinisi; tidak ada redraw atau
draw undefined yang disembunyikan. Metode ini berbeda dari CI komponen lesson
untuk analisis kualitas main dan tidak memverifikasi asumsi main tersebut.

Bias mean judge minus human adalah **-0,017544** dan mean absolute difference
**0,017544**, pada skala Q3 0 sampai 1. Sebanyak 17/19 pasangan parent sama
persis. Pada `pilot-019/LLM_ONLY` dan `pilot-020/ADAPTIVE`, Q3 parent judge
lebih rendah 1/6; perbedaannya berasal dari normalize. Recommend memiliki
kesepakatan sempurna pada pasangan yang tersedia, dengan variasi skor sempit.
Hasil tersebut hanya berlaku pada sampel pilot dan skor yang lengkap.

Point estimate Q3 melampaui ambang reliabilitas instrumen **0,75**. Protokol
memakai point estimate, bukan batas bawah CI, sebagai pembanding. Namun batas
bawah CI masih 0,626777 dan jumlah kasus kecil. Hasil ini tidak menyatakan
bahwa semua komponen judge sudah reliabel atau bahwa kualitas onboarding
ADAPTIVE lebih baik. Tidak ada p-value konfirmatori, pooling Q3 dengan Q4,
atau pewarisan threshold keberhasilan kualitas Q4.

Penilai manusia adalah ADR, yang sudah melihat hasil judge v1. Rating v2
dikunci sebelum eksekusi judge v2. Ini kalibrasi setelah paparan v1, bukan
validasi manusia independen. Replay offline memverifikasi rantai paket,
rating frozen, 87 sesi tersimpan, strict import dan paired units terhadap
analisis historis. Replay tidak menjalankan ulang sesi atau mengubah rating.
ICC Q4 historis **0,865119** tetap dipertahankan sebagai hasil terpisah.

## Reproduksi dan gate

Gunakan Node **24.22.3** sesuai pin proyek, dari root repository. Output harus
berkas baru; skrip menolak overwrite:

```sh
node --import tsx tools/exp-02/q3-agreement.ts /tmp/q3-agreement-new.json
node --import tsx tools/exp-02/q3-agreement.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-02/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-02/eslint.config.mjs tools/exp-02/q3-agreement.ts tools/exp-02/q3-agreement.test.ts
```

Enam test perilaku lulus: bobot child, missing/N/A/NE, child gagal/hilang,
identitas pasangan, pemisahan mode/repetisi, preservasi sumber dan regresi
numerik pada data pilot aktual. Typecheck dan lint terarah lulus. Bukti
verifikasi mencatat format dan pemeriksaan numerik tambahan secara terpisah.

Perhitungan pilot selesai dan reliabilitas Q3 telah diterima peneliti pada
[keputusan final](EXP-02-final-decisions.md). Agregasi main lima repetition,
policy manual-all-or-NE, config dan numerik kini diverifikasi offline serta
diikat pada manifest freeze final. Audit main tetap 360 parent/480 child tanpa
mengganti selected failures; kapasitas manual penuh tidak diasumsikan.

Flag `reliabilityAccepted`, `mainAggregationVerified`, `experimentFrozen` dan
izin eksekusi pada hasil/verifikasi komputasi Q3 historis tetap false karena
merekam status saat perhitungan. Overlay keputusan dan manifest final merupakan
otoritas status terbaru; hasil numerik, rating serta biaya/usage unknown lama
tetap dipertahankan. Main belum dijalankan dan paid dispatch tetap memerlukan
admission live serta bukti reservasi konservatif dalam USD20 termasuk judge/HF.

Kandidat `candidate-20261216` tetap snapshot sebelum penambahan skrip dan bukti
Q3. Paket final baru berada pada `frozen-20261216`; manifest lama tidak ditulis
ulang untuk menutupi perubahan source. Perhitungan agreement tidak diulang
dengan generator atau judge baru.
