# EXP-03: hasil penilaian manusia dan audit judge main

Tanggal: 21 Desember 2026. **EXP-03 DONE_WITH_DOCUMENTED_LIMITATIONS** menurut
[laporan penutupan](EXP-03-closure.md). Penilaian manusia sudah diterima,
divalidasi dan dikunci. Batch judge 01–24 telah terminal, termasuk pemulihan batch 03, 05, 07 dan 18.
Pemulihan kedua batch 18 berhasil: 100 valid terpilih dari 102 attempt aktual.
Batch 24 terminal dengan 32 respons valid dan 1 respons gagal dari 33 sesi baru.

Peneliti menerima asumsi kesetaraan ChatGPT login dan Orbit berdasarkan
model/reasoning yang sama. Audit gabungan offline memenuhi gate komposit:
ICC Q4 0,845967 dan Q3 onboarding 0,996191. Kesetaraan provider tetap
asumsi yang diterima, belum dibuktikan secara empiris. Rekonsiliasi serta
keputusan sumber skor selesai; enam kelompok komponen memakai judge,
21 NE dan satu N/A. Paket skor sudah disiapkan untuk EXP-04.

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
ChatGPT; delapan task terakhir batch 02 serta batch 03–24 memakai Orbit atas
permintaan peneliti. Kedua provider dicatat sebagai cohort terpisah. Served
revision, retry internal provider, usage dan biaya yang tidak teramati tetap
null; Orbit tidak diklaim memakai kuota ChatGPT Pro atau berbiaya nol.

[Observasi token client batch 24](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220/observed-cli-usage.json)
tersedia untuk 33/33 sesi: 613.303 input token (termasuk 274.560 cached
input) dan 52.085 output token (termasuk 3.321 reasoning output). Subset
cache/reasoning tidak dijumlahkan ulang. Observasi ini terpisah dari usage
billable, tarif serta settlement Orbit yang belum terverifikasi.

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
| 05    | Orbit                | 100           | 100            | 0              | 106            | [Pemulihan](EXP-03-judge-batch-05-recovery-v2.md)                                                       |
| 06    | Orbit                | 100           | 100            | 0              | 100            | [Laporan](EXP-03-judge-batch-06.md)                                                                     |
| 07 | Orbit | 100 | 100 | 0 | 102 | [Pemulihan](EXP-03-judge-batch-07-recovery-v1.md) |
| 08 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-08.md) |
| 09 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-09.md) |
| 10 | Orbit | 100 | 99 | 1 | 100 | [Laporan](EXP-03-judge-batch-10.md) |
| 11 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-11.md) |
| 12 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-12.md) |
| 13 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-13.md) |
| 14 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-14.md) |
| 15 | Orbit | 100 | 99 | 1 | 100 | [Laporan](EXP-03-judge-batch-15.md) |
| 16 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-16.md) |
| 17 | Orbit | 100 | 99 | 1 | 100 | [Laporan](EXP-03-judge-batch-17.md) |
| 18 | Orbit | 100 | 100 | 0 | 102 | [Pemulihan kedua](EXP-03-judge-batch-18-recovery-v2.md) |
| 19 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-19.md) |
| 20 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-20.md) |
| 21 | Orbit | 100 | 99 | 1 | 100 | [Laporan](EXP-03-judge-batch-21.md) |
| 22 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-22.md) |
| 23 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-23.md) |
| 24 | Orbit | 33 | 32 | 1 | 33 | [Laporan](EXP-03-judge-batch-24.md) |
| Total | | 2333 | 2325 | 8 | 2346 | |

Tiga kegagalan terpilih sampai batch 04 berasal dari task ID tidak cocok pada batch 01, batas
penggunaan pada batch 02, dan faithfulness yang tidak sesuai inventaris klaim
pada batch 04. Ketiganya tetap tanpa skor semantik atau retry. Kelanjutan task
belum dicoba mengikuti guard rekonsiliasi yang tersedia.

[Eksekusi awal batch 03](EXP-03-judge-batch-03.md) mengalami tiga timeout
transport. Peneliti kemudian mengotorisasi satu retry untuk tiap task gagal
serta kelanjutan 68 task belum dicoba. Semua 71 respons baru valid; pemilihan
mengikuti `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`, tanpa membandingkan skor.
Ketiga attempt gagal asli tetap tersimpan, sehingga riwayat aktual mencakup
2346 attempt dengan 21 kegagalan, sedangkan hasil terpilih mencakup 2333
task dengan 8 kegagalan setelah pemulihan kedua batch 18 serta batch 19–24. Salinan workspace
tidak dihitung sebagai call baru.

## Status audit terkini

[Segmen awal batch 05](EXP-03-judge-batch-05.md) berhenti setelah 41 respons
valid dan tiga gagal transport. Pemulihan pertama menutup 36 sesi baru,
termasuk tiga retry valid dan tiga failure baru pada attempt pertama.
Peneliti kemudian meminta pengulangan failure terbaru dan kelanjutan 23 task
tersisa. [Pemulihan kedua](EXP-03-judge-batch-05-recovery-v2.md) menutup tepat
26 sesi baru: 26 valid dan 0 gagal. Enam failure asli batch 05 serta tiga
failure asli recovery batch 03 tetap dalam riwayat aktual. Pemilihan memakai
attempt terbaru yang diotorisasi, tanpa membandingkan skor.

[Pemulihan batch 07](EXP-03-judge-batch-07-recovery-v1.md) selesai:
51 sesi baru, 51 valid dan 0 gagal. Dua sesi merupakan retry berizin
untuk failure schema/hash dan network pada attempt pertama; 49
sesi merupakan attempt pertama. Failure asli serta ledger parsial tetap
identik. Batch 07 memiliki 100 outcome terpilih
(100 valid/0 gagal) dari
102 attempt aktual.

Pemilihan memakai attempt terbaru yang diotorisasi, tanpa membandingkan skor.
Metadata v4 menambah lapisan keempat dan mempertahankan sebelas failure asli
pemulihan dalam accounting. Tidak ada attempt ketiga atau perubahan guard
kelanjutan biasa. Seluruh sesi telah terminal; 0 task scope pemulihan belum dicoba.

[Batch 08](EXP-03-judge-batch-08.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 09](EXP-03-judge-batch-09.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 10](EXP-03-judge-batch-10.md) selesai: 100 sesi baru,
99 respons valid, 1 gagal dan 0 task batch belum dicoba.
Eksekusi dilakukan setelah persetujuan eksplisit payload/biaya Orbit;
penolakan awal sebelum dispatch tetap tersimpan sebagai riwayat.
Satu respons gagal schema karena taskId kehilangan dua karakter tetap tanpa
skor semantik. Setelah rekonsiliasi, hanya 92 task yang belum dicoba
dilanjutkan. Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 11](EXP-03-judge-batch-11.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 12](EXP-03-judge-batch-12.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 13](EXP-03-judge-batch-13.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 14](EXP-03-judge-batch-14.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 15](EXP-03-judge-batch-15.md) selesai: 100 sesi baru,
99 respons valid, 1 gagal dan 0 task batch belum dicoba.
Satu respons gagal schema karena taskId menduplikasi 12 karakter. Setelah
rekonsiliasi, kelanjutan menjalankan 73 task yang belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 16](EXP-03-judge-batch-16.md) selesai: 100 sesi baru,
100 respons valid, 0 gagal dan 0 task batch belum dicoba.
Percobaan launcher pertama berhenti sebelum dispatch karena sandbox menolak
pemeriksaan versi client; log dipertahankan dan task belum dikirim.
Eksekusi dengan izin yang diperlukan memakai seluruh task yang belum dicoba
pada scope yang sama. Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 17](EXP-03-judge-batch-17.md) selesai: 100 sesi baru,
99 respons valid, 1 gagal dan 0 task batch belum dicoba.
Percobaan launcher pertama berhenti sebelum dispatch karena sandbox menolak
pemeriksaan versi client; log dipertahankan dan task belum dikirim.
Eksekusi dengan izin yang diperlukan memakai seluruh task yang belum dicoba
pada scope yang sama. Setelah 25 sesi (24 valid/satu gagal schema karena
`requestSha256` memiliki 79 karakter), failure direkonsiliasi tanpa skor semantik
atau retry. Kelanjutan hanya menjalankan 75 task yang belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

[Batch 18](EXP-03-judge-batch-18.md) parsial / HOLD: 94 sesi baru,
93 respons valid, 1 gagal dan enam task batch belum dicoba.
Stream Orbit terputus saat decoding response body (exit code 1, bukan batas
penggunaan), sehingga guard kelanjutan biasa menahan dispatch.
Tidak ada sesi aktif atau retry. Pemulihan memerlukan keputusan eksplisit.

[Pemulihan batch 18](EXP-03-judge-batch-18-recovery-v1.md) menutup
seluruh tujuh sesi baru: 6 valid/1 gagal, termasuk satu retry berizin dan enam
attempt pertama. Batch 18 memiliki 99 valid/1 gagal terpilih dari 101
attempt aktual. Lapisan recovery kelima mempertahankan seluruh dua belas
failure asli pemulihan dalam accounting; guard kelanjutan biasa tetap.
Retry failure awal berhasil; satu task attempt pertama mengalami failure
transport baru dengan pesan decoding response body. Tidak ada task batch
yang belum dicoba. Guard menahan kelanjutan sampai ada keputusan recovery baru.
Tidak ada attempt ketiga, UNKNOWN atau sesi aktif.

[Pemulihan kedua batch 18](EXP-03-judge-batch-18-recovery-v2.md) kemudian
menutup satu retry berizin: satu respons valid tanpa failure baru. Batch 18
kini memiliki 100 valid terpilih dari 102 attempt aktual. Metadata v6
menambahkan lapisan keenam serta mempertahankan 13 failure asli recovery.
Guard kelanjutan biasa dipertahankan; tidak ada attempt ketiga.

[Batch 19](EXP-03-judge-batch-19.md) selesai dengan 100 respons valid dari
100 sesi baru melalui Orbit, tanpa failure atau retry operator. Otorisasi
awal batch 19 dijalankan setelah pemulihan batch 18 berhasil.

[Batch 20](EXP-03-judge-batch-20.md) selesai dengan 100 respons valid dari
100 sesi baru melalui Orbit, tanpa failure atau retry operator. Seluruh 9.500
artefak baseline dan lineage enam lapisan dipertahankan.

[Batch 21](EXP-03-judge-batch-21.md) terminal dengan 99 respons valid dan
satu failure schema dari 100 sesi baru melalui Orbit, tanpa retry operator. Seluruh 10.000
artefak baseline dan lineage enam lapisan dipertahankan.

[Batch 22](EXP-03-judge-batch-22.md) terminal dengan 100 respons valid dan
0 respons gagal dari 100 sesi baru melalui Orbit, tanpa retry operator. Seluruh
10.500 artefak baseline dan lineage enam lapisan dipertahankan.

[Batch 23](EXP-03-judge-batch-23.md) terminal dengan 100 respons valid dan
0 respons gagal dari 100 sesi baru melalui Orbit, tanpa retry operator. Seluruh
11.000 artefak baseline dan lineage enam lapisan dipertahankan.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Seluruh 2.333 task judge telah terminal;
tidak ada task yang belum dicoba. `nextBatch=null` dan `automaticDispatch=false`.

[Batch 24](EXP-03-judge-batch-24.md) menutup 33 sesi baru melalui Orbit:
32 valid dan 1 gagal. Penolakan approval awal diselesaikan melalui
persetujuan payload/biaya eksplisit peneliti. Satu respons gagal schema karena
`requestSha256` berisi 65 karakter; setelah rekonsiliasi, hanya 30 task belum
dicoba yang dilanjutkan. Failure asli dipertahankan tanpa retry atau perbaikan.
Seluruh 11.500 artefak baseline serta lineage enam lapisan identik.

[Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220/audit/analysis.json)
dan [receipt terbaru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220/receipt.json) menjadi acuan angka terkini.
Audit memverifikasi seluruh hash artefak terpilih dan 2346 session ID
aktual unik; seluruh ledger lama dan lineage enam lapisan dipertahankan.

## Keputusan sumber skor

Seluruh sampel sudah mencapai status terminal. Audit memakai ICC(A,1), ambang point estimate 0,75, bootstrap kasus
berstrata 10.000 kali dan seed frozen. Q4 generate/evaluate serta Q3 onboarding
diaudit terpisah. Bootstrap kasus tidak menyelesaikan ketergantungan antarkasus
yang berbagi lesson; batas ini tetap dilaporkan.

Sebanyak 2141 hasil task terpilih Orbit masuk cohort `exp-03-judge-orbit-v1`,
terpisah dari 192 hasil `exp-03-judge-chatgpt-login-v1`. Dengan tiga belas attempt
gagal yang telah diulang, riwayat aktual Orbit mencakup 2154 attempt. Analyzer historis
menahan pooling ICC lintas provider dengan alasan `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Pada 21 Desember peneliti menerima asumsi kesetaraan model/reasoning dan
audit gabungan dijalankan pada paket baru. [Keputusan provider](../../research/experiments/exp-03-main-v1/closure-20261221/provider-assumption-decision.json)
direkam sebelum perhitungan ICC gabungan; metadata cohort dan audit historis
tetap disimpan. Model alias sama belum membuktikan backend identik.
Biaya, identitas akun Orbit dan served revision tetap tidak terverifikasi.

Delapan belas kelompok manual-all-or-NE belum memiliki penilaian seluruh output
main. Sampel 20% tidak memenuhi cakupan tersebut, sehingga kebijakan frozen
mengarahkannya ke NE. Dari sembilan kelompok kandidat judge, enam memenuhi
gate dan tiga NE karena ICC main di bawah 0,75: generate faithfulness
0,747220, generate answer correctness 0,749840, dan recommend difficulty fit
0,187528. Jadi keputusan akhir adalah enam JUDGE_V2, 21 NE dan satu N/A.
Normalize difficulty tetap N/A. Komposit tidak dicampur dari komponen manual
dan judge; audit komposit gagal/NE memerlukan manual seluruh endpoint atau NE.

Gate komposit Q4 dan Q3 lolos pada audit gabungan dengan asumsi provider
yang diterima. Q4 memiliki 224 pasangan lengkap dari 240 parent sampel,
ICC 0,845967 dan CI95% [0,786063; 0,894112]. Q3 memiliki 108 pasangan dari
120 parent sampel, ICC 0,996191 dan CI95% [0,989452; 1,000000]. Kedua CI
memakai 10.000 bootstrap valid. Kelayakan komposit tidak mengubah keputusan
NE per komponen; scope komposit dinilai tersendiri sesuai EXP-02.

## Status EXP-03

EXP-03 selesai untuk pengumpulan, penilaian dan rekonsiliasi dengan
keterbatasan yang dicatat. [Paket penutupan](EXP-03-closure.md) memuat audit
baru dan handoff, sementara primer asli, amendemen pasca-main, seluruh
failure serta audit historis `MAIN_AUDIT_INCOMPLETE` tetap dipertahankan.
Pada jadwal main, Q4 memiliki 1.116 skor tersedia dari 1.200 parent, dan Q3
538 dari 600 parent. Sebanyak 146 parent tetap NE, termasuk 67 failure operasi.
Analisis statistik berpasangan, CI/effect size akhir dan pembahasan trade-off
tetap berada di EXP-04. Checklist dokumen frozen belum diubah.

[Verifikasi batch terbaru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220/final-verification.json)
mencatat test tooling, typecheck, lint, format serta pemeriksaan integritas
artefak. Batas review dan bukti historis dijelaskan pada laporan tiap batch.
