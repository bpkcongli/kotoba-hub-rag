# EXP-03: hasil penilaian manusia dan audit judge main

Tanggal: 19 Desember 2026. Penilaian manusia sudah diterima, divalidasi dan
dikunci. Batch judge 01 sampai 03 selesai. Pemulihan batch 03 melalui Orbit
menyelesaikan tiga retry manual berizin dan 68 task yang belum dicoba, seluruhnya
valid. Kumulatif 300 task memiliki 298 penilaian valid dan dua kegagalan
historis. Seluruh 303 percobaan aktual, termasuk lima kegagalan, dipertahankan.
Sebanyak 2.033 task judge belum dicoba. EXP-03 belum ditutup.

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

## Judge dan sumber skor

[Tooling scoring](../../tools/exp-03-scoring/README.md) membentuk 2.333 task
untuk seluruh output main yang valid. Sebanyak 67 operasi gagal tetap dalam
mapping tanpa task judge. Dari task tersebut, 467 termasuk sampel audit manusia;
seluruh packet sampel cocok persis dengan snapshot yang dikunci.

Judge memakai model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3,
satu sesi baru per output dan maksimal tiga sesi paralel. Prompt hanya memuat
instrumen serta packet domain/evidence/reference. Rating manusia dan mapping
mode tidak dimasukkan. Pemilihan model dibuktikan oleh konfigurasi client;
served revision, retry internal provider dan biaya tidak terverifikasi.
Usage/biaya yang tidak teramati tetap null. Amendemen anggaran EXP-03 pada
16 Desember 2026 menetapkan batas Pro-only judge tanpa pembelian kredit.
Koreksi peneliti 19 Desember mengganti provider khusus delapan task sisa batch
02 menjadi Orbit; autentikasi/provider tersebut dicatat sebagai cohort baru.

Pelaksanaan dimulai dari sampel audit. Checkpoint ditulis sebelum dispatch;
event sesi diperiksa untuk session ID, turn selesai, error dan tool eksternal.
Response divalidasi terhadap request, anchor, klaim dan evidence. Task gagal,
unknown, belum dieksekusi dan checkpoint belum selesai dicatat terpisah.
Tidak ada retry atau perbaikan skor otomatis. Tiga retry manual pada pemulihan
batch 03 dicatat sebagai amendemen berizin dengan lineage terpisah.

## Batas eksekusi dan antrean

Peneliti membatasi gelombang ini sampai total 100 sesi judge. Sesi gagal ikut
dihitung sebagai satu sesi, tanpa diganti oleh percobaan baru pada task yang sama.
Batch setelahnya hanya dijalankan ketika peneliti meminta lanjut. Amendemen
pemulihan batch 03 berikutnya mengizinkan tiga retry manual secara eksplisit;
jumlah task unik dan jumlah percobaan aktual dilaporkan terpisah.

[Antrean batch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/manifest.json)
mencakup seluruh 2.333 task secara unik dengan urutan sampel audit lebih dahulu:

| Batch        | Sesi     | Pelaksanaan                                                |
| ------------ | -------- | ---------------------------------------------------------- |
| 01           | 100      | Terminal: 99 valid, 1 gagal tanpa retry                    |
| 02           | 100      | Terminal: 99 valid, 1 gagal; 8 sesi terakhir melalui Orbit |
| 03           | 100      | Terminal: 100 valid; 103 attempt termasuk 3 gagal awal     |
| 04 sampai 23 | 20 x 100 | Menunggu permintaan lanjut                                 |
| 24           | 33       | Menunggu permintaan lanjut                                 |

Setelah batch pertama, tersisa 2.233 task dalam 23 batch. Sebanyak 367 task
sampel audit berada pada batch 02 sampai 05. Pembentukan antrean tidak
menjalankan judge dan tidak memberi izin dispatch otomatis.
[Verifikasi antrean](../../research/experiments/exp-03-main-v1/human-review-return-20261219/queue-verification.json)
mengikat manifest dan memastikan semua attempt awal berada dalam batch 01.

[Receipt batch 01](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-01-receipt.json)
mencatat 100 session ID unik, tidak ada sesi in-flight/unknown, tidak ada
tool eksternal, dan tidak ada retry aplikasi. Pelaksanaan berakhir pada
`2026-12-19T06:52:34.953+07:00`. Sebanyak 57 sesi memakai launcher awal dan
43 sesi memakai launcher dengan batas batch eksplisit. Pembagian batch
berdasarkan sampel audit serta ID task, tanpa memakai nilai judge.

[Audit batch 01](../../research/experiments/exp-03-main-v1/human-review-return-20261219/audit-batch-01/analysis.json)
mempertahankan 99 skor valid, satu kegagalan judge, 67 output main unavailable,
dan 2.233 task belum dieksekusi. Pada sampel audit, 113 dari 480 slot terminal
mencakup 100 sesi judge serta 13 output unavailable. ICC dan keputusan sumber
judge masih ditahan; kegagalan maupun nilai belum tersedia tidak diganti nol.
[Status antrean](../../research/experiments/exp-03-main-v1/human-review-return-20261219/queue-state.json)
setelah batch 01 menunjuk batch 02 sebagai batch berikutnya dan menonaktifkan dispatch otomatis.

Launcher awal berhenti pada 57 sesi terminal karena satu response judge
menyalin `taskId` kurang satu karakter. Respons asli disimpan sebagai `FAILED`
tanpa skor semantik, perbaikan ID, atau retry. Setelah
[rekonsiliasi kegagalan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/failure-reconciliation-01.json),
pelaksanaan dilanjutkan hanya pada 43 task yang belum dicoba di batch 01.
Model, prompt, rubric, packet dan kebijakan kegagalan tidak diubah.

Pembatasan gelombang aktif dicatat pada
[receipt penyesuaian batas](../../research/experiments/exp-03-main-v1/human-review-return-20261219/active-batch-limit-adjustment.json).
Source launcher yang benar-benar dipakai disalin sebelum perubahan tooling;
hash source tercatat pada checkpoint setiap sesi. Jalur berikutnya hanya
menerima satu file batch berisi maksimal 100 task. Artefak tanpa checkpoint,
checkpoint tanpa hasil, dan task asing menahan eksekusi. Log dibuka eksklusif
sebelum dispatch. Task yang pernah dicoba tidak dikirim ulang.

### Kelanjutan batch 02

Peneliti meminta batch 02 dan menyetujui pengiriman paket anonim ke Codex/OpenAI.
Pelaksanaan pada 19 Desember 2026 pukul 07:33:14.222 sampai 07:54:43.114 WIB
menghasilkan 91 penilaian valid dan satu kegagalan batas penggunaan. Delapan task
belum dicoba. Launcher menghentikan penjadwalan baru setelah kegagalan dan
menunggu seluruh sesi aktif selesai, tanpa retry atau pembelian kredit.

[Receipt batch 02](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-02-receipt.json)
dan [laporan pelaksanaan](EXP-03-judge-batch-02.md) mencatat 92 session ID unik,
nol unknown atau sesi aktif, dan maksimum tiga sesi paralel. Kumulatif menjadi
192 sesi: 190 valid dan dua gagal. Sebanyak 2.141 task judge belum dieksekusi,
termasuk delapan sisa batch 02; 275 task di antaranya termasuk sampel audit.

[Audit batch 02](../../research/experiments/exp-03-main-v1/human-review-return-20261219/audit-batch-02/analysis.json)
mencatat 205 dari 480 slot sampel terminal, termasuk 13 output unavailable.
ICC dan keputusan sumber judge tetap ditahan. Status antrean saat itu menunjuk
batch 02 dengan hold batas penggunaan. Pada pemeriksaan kelanjutan 19 Desember
2026 pukul 08:12:22 WIB, kuota masih 100% dan penggunaan biasa ditolak layanan;
reset tercatat pukul 11:22:10 WIB. Dukungan rekonsiliasi kegagalan kuota exit
code 1 telah diverifikasi offline, tetapi tidak ada sesi judge baru. Delapan
task tetap belum dicoba. Pada pemeriksaan tersebut, batch 03 belum dijalankan.

Pada koreksi provider berikutnya, peneliti meminta `orbit` dari
`/home/user/.codex/config.toml`, tetap `gpt-6.1-sol` reasoning `medium`.
Launcher sebelumnya mengabaikan config pengguna dan memakai login ChatGPT;
identitas lokal saat pemeriksaan adalah `andrian8367@gmail.com` (Plus).
Launcher baru mengunci provider Orbit, env auth `ORBIT_API_KEY`, dan nol
retry request/stream client. Config global dan artefak frozen tidak diubah.
[Amendemen Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/amendment.json)
mengikat perubahan provider hanya pada delapan task yang belum dicoba.

Kelanjutan pada 08:26:57.335 sampai 08:28:52.172 WIB menyelesaikan seluruh
delapan task dengan penilaian valid, tanpa failure baru atau retry. Batch 02
menjadi 99 valid/satu gagal; kumulatif 200 sesi, 198 valid/dua gagal dan 2.133
task belum dieksekusi. Sampel audit memiliki 213/480 slot terminal, dengan
267 task sampel tersisa. [Receipt Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/receipt.json)
serta [audit baru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/audit/analysis.json)
mempertahankan audit/receipt sebelumnya sebagai snapshot historis. Seluruh
960 artefak sesi lama terverifikasi identik. Antrean saat itu menunjuk batch 03;
amendemen delapan task tidak mengotorisasi batch berikutnya.

### Batch 03 melalui Orbit

Atas permintaan peneliti berikutnya, batch 03 diotorisasi untuk tepat 100 task
melalui Orbit dengan model dan reasoning yang sama. Pelaksanaan pada
08:41:42.903 sampai 08:56:15.679 WIB menutup 32 sesi: 29 valid dan tiga
`FAILED` dengan pesan `stream disconnected before completion: Transport error:
timeout`. Launcher menghentikan penjadwalan dan menunggu sesi aktif selesai;
68 task belum dicoba, tanpa retry aplikasi/klien atau task historis dikirim ulang.

[Laporan batch 03](EXP-03-judge-batch-03.md) dan
[receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/receipt.json)
mencatat 32 session ID baru, concurrency maksimum tiga, nol tool eksternal,
serta tidak ada sesi aktif atau status ledger UNKNOWN. Guard kelanjutan
menolak timeout transport exit code 1 karena exception yang tersedia hanya
untuk batas penggunaan. Penyelesaian backend dan biaya tidak terverifikasi;
hasil gagal tidak diberi skor semantik atau dilabel ulang. Kelanjutan 68 task
memerlukan keputusan amendemen peneliti.

[Audit baru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/audit/analysis.json)
mencatat kumulatif 232 sesi, 227 valid/lima gagal dan 2.101 task belum dicoba.
Sampel audit mencapai 245/480 slot terminal dengan 235 task tersisa. Cohort
Orbit kini 40 sesi, sedangkan login ChatGPT tetap 192 sesi. Seluruh 1.000
hash artefak sebelumnya identik dan 1.160 hash artefak sesi terverifikasi;
hanya 32 baris import yang berubah. Antrean tetap pada batch 03 dengan hold
timeout transport. Batch 04 belum dijalankan.

### Pemulihan batch 03 yang diotorisasi

Peneliti melaporkan bahwa laptop ditutup saat sesi gagal, sehingga koneksi
internet mungkin terputus, lalu mengotorisasi ulang tepat tiga sesi gagal dan
68 task belum dicoba. Penjelasan jaringan tersebut dicatat sebagai self-report;
akar masalah tidak diverifikasi secara independen.

[Pemulihan versi baru](EXP-03-judge-batch-03-recovery-v1.md) berjalan pada
10:42:52.026 sampai 11:04:44.697 WIB. Seluruh 71 respons lulus impor strict,
tanpa kegagalan baru, retry otomatis atau sesi aktif tersisa. Batch 03 memiliki
100 hasil task valid dari 103 attempt aktual. Ketiga attempt gagal asli tetap
immutable di workspace lama. Workspace recovery memilih attempt terbaru yang
diotorisasi secara eksplisit, tanpa memilih berdasarkan nilai skor.

[Receipt pemulihan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/receipt.json)
dan [audit recovery](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/audit/analysis.json)
mencatat 300 hasil task terpilih: 298 valid dan dua kegagalan historis. Riwayat
aktual mencakup 303 attempt, dengan 298 valid dan lima gagal; usage/biaya
kegagalan asli tetap null jika tidak diketahui. Sebanyak 2.033 task belum dicoba.
Sampel manusia memiliki 313/480 slot terminal, dengan 167 task judge tersisa.
Seluruh 1.160 artefak attempt asli dan 1.145 salinan baseline tetap identik;
audit memverifikasi 1.500 hash artefak terpilih. Antrean menunjuk batch 04,
tanpa dispatch otomatis. Batch 04 belum dijalankan.

## Keputusan sumber skor

ICC baru dapat dipakai sebagai gate setelah seluruh sampel mencapai status
terminal. Audit memakai ICC(A,1), ambang point estimate 0,75, bootstrap kasus
berstrata 10.000 kali dan seed frozen. Q4 generate/evaluate serta Q3 onboarding
diaudit terpisah. Bootstrap kasus tidak menyelesaikan ketergantungan antarkasus
yang berbagi lesson; batas ini tetap dilaporkan.

Sebanyak 108 hasil task terpilih Orbit masuk cohort `exp-03-judge-orbit-v1`,
terpisah dari 192 hasil `exp-03-judge-chatgpt-login-v1`. Dengan tiga attempt
gagal yang telah diulang, riwayat aktual Orbit mencakup 111 attempt. Analyzer
menahan pooling ICC lintas
provider dengan alasan `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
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

Verifikasi tooling mencakup delapan test scoring, tujuh test human review,
typecheck TypeScript, lint, dan format tooling. Review terpisah memeriksa
penolakan dispatch ulang, binding checkpoint dan pemisahan kebijakan skor.
Importer lama `collect` dihapus; import main hanya melalui `audit` yang
memverifikasi seluruh jenis artefak attempt. Source launcher aktual tetap
disimpan sebagai bukti historis, termasuk jalur lama yang tidak dipakai.
