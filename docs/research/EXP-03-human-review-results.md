# EXP-03: hasil penilaian manusia dan audit judge main

Tanggal: 19 Desember 2026. Penilaian manusia sudah diterima, divalidasi dan
dikunci. Gelombang pertama 100 sesi judge selesai; sisa batch menunggu permintaan
lanjut. EXP-03 belum ditutup.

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

| Hasil pemeriksaan | Jumlah |
| --- | --- |
| Parent dalam sampel frozen | 360 |
| Child terjadwal | 480 |
| Output tersedia dengan penilaian lengkap | 467 |
| Rating tersedia yang masih pending | 0 |
| Output unavailable, tetap tanpa skor semantik | 13 |
| Generate / evaluate / normalize / recommend tersedia | 114 / 113 / 120 / 120 |
| Klaim SUPPORTED / UNSUPPORTED | 1.829 / 1.890 |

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
16 Desember 2026 mempertahankan batas Pro-only judge tanpa pembelian kredit.

Pelaksanaan dimulai dari sampel audit. Checkpoint ditulis sebelum dispatch;
event sesi diperiksa untuk session ID, turn selesai, error dan tool eksternal.
Response divalidasi terhadap request, anchor, klaim dan evidence. Task gagal,
unknown, belum dieksekusi dan checkpoint belum selesai dicatat terpisah.
Tidak ada retry aplikasi atau perbaikan skor otomatis.

## Batas eksekusi dan antrean

Peneliti membatasi gelombang ini sampai total 100 sesi judge. Sesi gagal ikut
dihitung sebagai satu sesi, tanpa diganti oleh percobaan baru pada task yang sama.
Batch setelahnya hanya dijalankan ketika peneliti meminta lanjut.

[Antrean batch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/manifest.json)
mencakup seluruh 2.333 task secara unik dengan urutan sampel audit lebih dahulu:

| Batch | Sesi | Pelaksanaan |
| --- | --- | --- |
| 01 | 100 | Terminal: 99 valid, 1 gagal tanpa retry |
| 02 sampai 23 | 22 x 100 | Menunggu permintaan lanjut |
| 24 | 33 | Menunggu permintaan lanjut |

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
menunjuk batch 02 sebagai batch berikutnya dan menonaktifkan dispatch otomatis.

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

## Keputusan sumber skor

ICC baru dapat dipakai sebagai gate setelah seluruh sampel mencapai status
terminal. Audit memakai ICC(A,1), ambang point estimate 0,75, bootstrap kasus
berstrata 10.000 kali dan seed frozen. Q4 generate/evaluate serta Q3 onboarding
diaudit terpisah. Bootstrap kasus tidak menyelesaikan ketergantungan antarkasus
yang berbagi lesson; batas ini tetap dilaporkan.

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
