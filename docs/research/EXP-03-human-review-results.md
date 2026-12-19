# EXP-03: hasil penilaian manusia dan audit judge main

Tanggal: 19 Desember 2026. Penilaian manusia sudah diterima, divalidasi dan
dikunci. Batch judge 01–04 telah terminal; audit judge dan EXP-03 masih terbuka.

Laporan ini melanjutkan [persiapan penilaian manusia](EXP-03-human-review.md).
Dasarnya tetap primer `exp-03-amended-primary-v1`, instrumen EVAL-02 v2,
sampling EXP-02 frozen, dan keputusan manual-all-or-NE yang telah disetujui.
Generator, output main, dataset, rubric, prompt serta ambang penilaian tidak
diubah.

## Penerimaan dan penguncian

Peneliti mengembalikan
`artifacts/exp-03/exp-03-main-v1-human-review-20261218-human-only-after-review.zip`.
ZIP asli dipertahankan dengan SHA-256
`1dbf5ed94a87ea3372607ce7075deb777143a2c453481b5628963043cc77a6b1`.
Prefix `tes/` pada arsip dinormalisasi saat impor; paket tidak dibuat ulang
dengan ID baru.

Pemeriksaan menemukan 729 berkas: 367 berkas manusia immutable cocok persis
dengan paket awal dan 362 berkas kerja diimpor ke salinan terpisah.
Tidak ada path traversal, symlink, nama berulang atau berkas tambahan.
Sebanyak 1.306 binding paket dan 7.994 binding sumber asli terverifikasi.
ZIP kiriman dan bundle persiapan tidak ditimpa.

| Hasil pemeriksaan                                    | Jumlah                |
| ---------------------------------------------------- | --------------------- |
| Parent dalam sampel frozen                           | 360                   |
| Child terjadwal                                      | 480                   |
| Output tersedia dengan penilaian lengkap             | 467                   |
| Rating tersedia yang masih pending                   | 0                     |
| Output unavailable, tetap tanpa skor semantik        | 13                    |
| Generate / evaluate / normalize / recommend tersedia | 114 / 113 / 120 / 120 |
| Klaim SUPPORTED / UNSUPPORTED                        | 1.829 / 1.890         |

Seluruh penilaian tersedia lulus schema strict, anchor, pointer output,
ID evidence, aturan difficulty normalize N/A, dan aritmetika inventaris klaim.
Pemeriksaan tersebut membuktikan konsistensi struktur, bukan kebenaran semantik
atau validasi manusia independen. Agent tidak menulis ulang rating atau alasan.

Metadata penilai pada ZIP masih kosong. Peneliti kemudian memberikan pernyataan
eksplisit melalui percakapan: ID ADR; selesai pada
`2026-12-19T06:00:00+07:00`; belum melihat hasil judge main maupun identitas
mode/artefak run sebelum atau selama penilaian; paparan pilot/lainnya dinyatakan
belum ada. Pernyataan tersebut disimpan terpisah beserta teks aslinya.

Catatan historis EXP-02 menyebut paparan ADR terhadap judge v1. Perbedaan itu
dipertahankan dalam attestasi. Laporan ini mencatat pernyataan terbaru sebagai
self-report dan mempertahankan keterbatasan historis; tidak mengklaim blinding
yang diverifikasi secara independen.

Penguncian dilakukan pada `2026-12-19T06:16:25.268014+07:00`, setelah validasi
lengkap dan sebelum sesi judge main pertama. Waktu ini terpisah dari waktu
selesai penilaian. Snapshot gabungan, 360 berkas rating, metadata, packet,
mapping privat, salinan sumber dan receipt terikat manifest arsip.

- [Manifest penguncian](../../artifacts/exp-03/exp-03-main-v1-human-frozen-20261219/freeze.json)
- [ZIP penilaian terkunci](../../artifacts/exp-03/exp-03-main-v1-human-frozen-20261219.zip)
- [Receipt beserta hash ZIP](../../research/experiments/exp-03-main-v1/human-review-return-20261219/freeze-receipt.json)
- [Audit kiriman](../../research/experiments/exp-03-main-v1/human-review-return-20261219/audit.json)

`summary.json` dan template dari paket persiapan tetap snapshot historis.
Status penguncian aktual berada pada `freeze.json`; status belum frozen pada
output command validasi menjelaskan bahwa command itu sendiri tidak membuat
penguncian.

## Waktu aktif yang dilaporkan

CSV kiriman memiliki 537 baris untuk 480 identitas child. Ada 57 slot dengan
sepasang baris kosong dan baris terisi; tidak ada durasi terisi yang bertentangan.
Salinan normalisasi mempertahankan satu nilai terisi per identitas, sedangkan
CSV asli tetap disimpan dalam arsip.

Sebanyak 467 slot memiliki durasi positif dan 13 slot unavailable tetap kosong.
Total yang dilaporkan adalah 8.342,260 detik, sekitar 2 jam 19 menit 2 detik;
rentangnya 7,466 sampai 118,99 detik per child. Durasi berasal dari catatan penilai
dan tidak diobservasi secara independen. Durasi kosong tidak diganti nol.
[Rincian normalisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/timing-normalization.json)
menyimpan kedua nilai asli dan hasil per slot.

## Pelaksanaan judge

[Tooling scoring](../../tools/exp-03-scoring/README.md) membentuk 2.333 task
untuk output main valid, termasuk 467 task sampel manusia. Sebanyak 67 operasi
main gagal tetap dalam mapping tanpa task judge. Packet sampel cocok dengan
snapshot manusia yang dikunci; rating manusia dan identitas mode tidak masuk
prompt judge.

Judge memakai `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3, satu sesi
baru per output dan maksimum tiga sesi bersamaan. Eksekusi dimulai dengan login
ChatGPT; delapan task terakhir batch 02 serta batch 03–04 memakai Orbit atas
permintaan peneliti. Kedua provider dicatat sebagai cohort terpisah. Served
revision, retry internal provider, usage dan biaya yang tidak teramati tetap
null; Orbit tidak diklaim memakai kuota ChatGPT Pro atau berbiaya nol.

Checkpoint dibuat sebelum dispatch dan respons divalidasi terhadap request,
anchor, klaim serta evidence. Pengiriman ulang task terminal memerlukan
otorisasi retry eksplisit. Kegagalan
harus direkonsiliasi dengan hash result sebelum kelanjutan; UNKNOWN atau
checkpoint belum selesai menahan eksekusi. Tidak ada retry otomatis,
perbaikan skor, fallback atau pembelian kredit. Tiga retry manual batch 03
merupakan pengecualian berizin yang dicatat terpisah.

## Rekap batch

[Antrean](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/manifest.json)
memuat 24 batch: 23 batch masing-masing 100 task dan batch terakhir 33 task,
dengan 467 task sampel audit lebih dahulu. Setiap batch dijalankan hanya atas
permintaan peneliti; antrean tidak memberi izin dispatch otomatis.

| Batch | Provider             | Task terminal | Valid terpilih | Gagal terpilih | Attempt aktual | Bukti                                                                                                   |
| ----- | -------------------- | ------------- | -------------- | -------------- | -------------- | ------------------------------------------------------------------------------------------------------- |
| 01    | ChatGPT              | 100           | 99             | 1              | 100            | [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-01-receipt.json) |
| 02    | ChatGPT 92 / Orbit 8 | 100           | 99             | 1              | 100            | [Laporan](EXP-03-judge-batch-02.md)                                                                     |
| 03    | Orbit                | 100           | 100            | 0              | 103            | [Pemulihan](EXP-03-judge-batch-03-recovery-v1.md)                                                       |
| 04    | Orbit                | 100           | 99             | 1              | 100            | [Laporan](EXP-03-judge-batch-04.md)                                                                     |
| Total |                      | 400           | 397            | 3              | 403            |                                                                                                         |

Tiga kegagalan terpilih berasal dari task ID tidak cocok pada batch 01, batas
penggunaan pada batch 02, dan faithfulness yang tidak sesuai inventaris klaim
pada batch 04. Ketiganya tetap tanpa skor semantik atau retry. Kelanjutan task
belum dicoba mengikuti guard rekonsiliasi yang tersedia.

[Eksekusi awal batch 03](EXP-03-judge-batch-03.md) mengalami tiga timeout
transport. Peneliti kemudian mengotorisasi satu retry untuk tiap task gagal
serta kelanjutan 68 task belum dicoba. Semua 71 respons baru valid; pemilihan
mengikuti `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`, tanpa membandingkan skor.
Ketiga attempt gagal asli tetap tersimpan, sehingga riwayat aktual mencakup
403 attempt dengan enam kegagalan, sedangkan hasil terpilih mencakup 400 task
dengan tiga kegagalan. Salinan workspace tidak dihitung sebagai call baru.

## Status audit terkini

Tersisa 1.933 task judge: batch 05–23 masing-masing 100 task dan batch 24
sebanyak 33 task. Sampel manusia memiliki 413/480 slot terminal, termasuk
13 output unavailable; 67 task judge sampel masih menunggu. Antrean menunjuk
batch 05 dengan `automaticDispatch=false`; batch tersebut belum dijalankan.

[Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/audit/analysis.json)
dan [receipt terbaru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/receipt.json)
menjadi acuan angka terkini. Audit memverifikasi 2.000 hash artefak terpilih;
rekonsiliasi memastikan 403 session ID aktual unik dan seluruh artefak historis
tetap identik. Rincian sesi, perubahan launcher, otorisasi, diagnostik dan hash
tersimpan pada laporan serta evidence masing-masing batch.

## Keputusan sumber skor

ICC baru dapat dipakai sebagai gate setelah seluruh sampel mencapai status
terminal. Audit memakai ICC(A,1), ambang point estimate 0,75, bootstrap kasus
berstrata 10.000 kali dan seed frozen. Q4 generate/evaluate serta Q3 onboarding
diaudit terpisah. Bootstrap kasus tidak menyelesaikan ketergantungan antarkasus
yang berbagi lesson; batas ini tetap dilaporkan.

Sebanyak 208 hasil task terpilih Orbit masuk cohort `exp-03-judge-orbit-v1`,
terpisah dari 192 hasil `exp-03-judge-chatgpt-login-v1`. Dengan tiga attempt
gagal yang telah diulang, riwayat aktual Orbit mencakup 211 attempt. Analyzer
menahan pooling ICC lintas provider dengan alasan `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Selain kelengkapan sampel, penggunaan skor Orbit memerlukan keputusan atau
kalibrasi provider tersendiri; model alias yang sama tidak membuktikan backend
identik. Biaya, identitas akun Orbit dan served revision tetap tidak terverifikasi.

Delapan belas kelompok manual-all-or-NE belum memiliki penilaian seluruh output
main. Sampel 20% tidak memenuhi cakupan tersebut, sehingga kebijakan frozen
mengarahkannya ke NE. Sembilan kelompok judge masih memerlukan audit main.
Normalize difficulty tetap N/A. Komposit tidak dicampur dari komponen manual
dan judge; audit komposit gagal/NE memerlukan manual seluruh endpoint atau NE.

## Status EXP-03

Pengumpulan dan penguncian sampel manusia sudah selesai. Penutupan EXP-03
masih memerlukan audit judge lengkap, keputusan sumber skor/NE dan cakupannya,
serta rekonsiliasi akhir seluruh hasil dan biaya untuk handoff EXP-04.
Analisis statistik berpasangan, CI/effect size akhir dan pembahasan trade-off
tetap berada di EXP-04. Checklist dokumen frozen belum diubah.

[Verifikasi batch terbaru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/verification.json)
mencatat test tooling, typecheck, lint, format serta pemeriksaan integritas
artefak. Batas review dan bukti historis dijelaskan pada laporan tiap batch.
