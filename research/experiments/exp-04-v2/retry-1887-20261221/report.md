# EXP-04: amendemen accounting posisi 1887

Tanggal: 21 Desember 2026. Scope: rasio mean token dan mean biaya online
OpenAI ADAPTIVE/SINGLE_STAGE. Perhitungan offline selesai; kedua kriteria
**MET pada cakupan amendemen ini**. Hasil keseluruhan penelitian tetap
**NOT_MET** karena kriteria lain yang sudah terukur tidak memenuhi target.

## Keputusan dan perbedaan cakupan

Peneliti meminta: "Saya ingin agar posisi 1887 menggunakan usage lengkap
hasil retry yang berhasil agar rasio mean token dan rasio mean biaya OpenAI
bisa dievaluasi."

Instruksi tersebut diterapkan sebagai amendemen pasca-main pada dua
endpoint. Posisi 1887 memiliki tiga attempt OpenAI: awal yang gagal, retry
primer yang sukses dan retry historis sekunder yang juga sukses. Endpoint
amendemen memakai hanya retry primer terpilih untuk posisi tersebut.
Panggilan awal dan retry sekunder dikeluarkan dari penjumlahan endpoint.
Retry primer sudah berada dalam inventori actual calls, sehingga tidak
ditambahkan lagi. Semua posisi lain tetap mengikuti accounting sebelumnya,
termasuk failure dan retry pada mode lain. Ini bukan perubahan menjadi
selected-success-only untuk seluruh eksperimen.

Aturan frozen EXP-02 menghitung seluruh actual online call OpenAI, termasuk
failed attempt. Karena itu, hasil baru memiliki cakupan berbeda dari
endpoint frozen. Ia tidak membuktikan total konsumsi token/biaya seluruh
attempt telah diketahui. Perubahan ditetapkan setelah hasil main tersedia;
perlakuannya spesifik pada satu posisi SINGLE_STAGE dan tidak dapat
dianggap sebagai aturan yang sudah ditentukan sebelum eksperimen.

Trace/raw usage/biaya awal, jumlah kegagalan, hasil analisis v1 dan manifest
historis dipertahankan. Tidak ada imputasi usage atau biaya dalam rasio
amendemen. Nilai awal yang tidak diketahui tetap `null` pada ledger asal.
Imputasi biaya lama USD0,005919982814 tidak dimasukkan ke endpoint baru ini.

## Identitas posisi dan retry

| Atribut | Nilai |
| --- | --- |
| Posisi | 1887, batch 19 |
| Kasus / mode / operasi / repetition | main-100 / SINGLE_STAGE / recommend / 4 |
| Execution awal | e52b0d87-49cb-4973-a597-6dedde18fdd1 |
| Attempt OpenAI awal yang dikeluarkan | ba542cc5-fb75-47ae-954c-b1321174dddb |
| Hasil awal | Provider HTTP 503; usage dan biaya OpenAI null |
| Execution retry | fdca3d36-d27c-423d-8251-b61ba5ef4619 |
| Attempt OpenAI retry yang dipakai sekali | 7f6758d0-d9e4-44ce-9996-4da002650778 |
| Hasil retry | HTTP 200; DOMAIN_VALID_SUCCESS; PRIMARY_RETRY_V1 |
| Input / output / total token retry | 2365 / 117 / 2482 |
| Cached input / cache write / reasoning | 0 / 2362 / 31 |
| Biaya OpenAI retry | USD0,007315; TARIFF_ESTIMATE, bukan settlement provider |
| Execution retry sekunder yang dikeluarkan | 00d8d345-d65c-4fa8-92be-2b9c6fa4ac2d |
| Usage/biaya retry sekunder | 2490 token; USD0,0019784 |

Cache write merupakan bagian dari input dan reasoning bagian dari output;
keduanya tidak dijumlahkan lagi ke total token. Panggilan embedding HF
awal maupun retry tetap ada pada ledger; keduanya di luar endpoint OpenAI.
Biaya HF yang unknown tidak diganti nol.

## Hasil dua kriteria

Denominator tetap **600 scheduled parent per mode**, termasuk parent gagal.
Mean tidak dibagi hanya dengan jumlah parent sukses atau jumlah model call.
Onboarding tetap satu parent walaupun memiliki normalize dan recommend.

| Ukuran amendemen | SINGLE_STAGE | ADAPTIVE |
| --- | ---: | ---: |
| Panggilan OpenAI yang masuk endpoint | 800 | 800 |
| Panggilan dengan total token unknown | 0 | 0 |
| Total token LLM | 2551256 | 2543033 |
| Mean token per scheduled parent | 4252,093333 | 4238,388333 |
| Panggilan dengan biaya OpenAI unknown | 0 | 0 |
| Total biaya OpenAI, USD | 5,20960839 | 5,13956843 |
| Mean biaya OpenAI per scheduled parent, USD | 0,008682680650 | 0,008565947383 |

| Kriteria | Rasio ADAPTIVE/SINGLE_STAGE | Batas | Status amendemen |
| --- | ---: | ---: | --- |
| Mean token LLM | 0,996776881661 | <=1,40 | MET |
| Mean biaya online OpenAI | 0,986555619011 | <=1,40 | MET |

Rumus rasio token adalah `(2543033/600)/(2551256/600)`. Rasio biaya adalah
`(5,13956843/600)/(5,20960839/600)`. Pada cakupan ini, mean token ADAPTIVE
sekitar 0,32% lebih rendah dan mean biaya OpenAI sekitar 1,34% lebih rendah
daripada SINGLE_STAGE. Ini perbandingan deskriptif sesuai ambang kriteria,
bukan hasil uji signifikansi atau bukti keunggulan kualitas.

Subtotal known SINGLE_STAGE v1 sudah mencakup kedua retry yang sukses.
Amendemen mengurangi 2490 token dan USD0,0019784 milik retry sekunder dari
subtotal tersebut, serta mengecualikan attempt awal yang unknown. Hasilnya
total lengkap untuk cakupan baru. Ia tidak menambahkan 2482 token atau
USD0,007315 sekali lagi, dan tidak mengisi attempt awal dengan nol atau
nilai retry.

## Dampak pada laporan

- Dua kriteria token/biaya beralih dari NE menjadi MET **dalam versi amendemen**;
  kriteria frozen dengan accounting seluruh attempt tetap NE pada v1.
- Kriteria lainnya memakai hasil EXP-04 v1; enam dari 13 kriteria individual
  masih NE pada tampilan yang menggabungkan dua endpoint amendemen ini.
- Jumlah failure, skor kualitas, retrieval, routing, latency dan estimand
  kualitas tidak diubah. Konjungsi kriteria keseluruhan tetap NOT_MET.
- LLM_ONLY tetap memiliki dua actual call dengan usage/biaya unknown;
  amendemen ini tidak melengkapi perbandingan token/biaya terhadap LLM_ONLY.
- Total biaya all-inclusive HF/judge/hosting dan kepatuhan pagu USD20 belum
  dapat dipastikan. Endpoint biaya OpenAI tidak mewakili biaya all-inclusive.

## Bukti dan reproduksi

[Hasil terstruktur](../../research/experiments/exp-04-v2/retry-1887-20261221/analysis.json)
menyimpan accounting seluruh attempt berdampingan dengan cakupan amendemen,
dua ID panggilan yang dikeluarkan, usage retry dan dua kriteria.
[Manifest](../../research/experiments/exp-04-v2/retry-1887-20261221/manifest.json)
mengikat sumber EXP-03/frozen dan implementasi tanpa menulis ulang sumber.
[Verifikasi](../../research/experiments/exp-04-v2/retry-1887-20261221/verification.json)
mencatat pemeriksaan angka dan integritas. Tidak ada inference atau rating
baru.

```sh
node --import tsx tools/exp-04/retry-accounting.ts /tmp/exp04-retry-1887-replay
node --import tsx tools/exp-04/retry-accounting.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-04/tsconfig.json --noEmit
```

Analyzer memverifikasi sumber terikat, identitas kasus/operasi/repetition,
hasil retry sukses dan inventori panggilan unik. Ia menolak direktori tujuan
yang sudah ada. Payload analysis deterministik; timestamp manifest dapat
berbeda pada replay.
