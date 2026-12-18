# EXP-03: paket penilaian manusia main

Tanggal: 18 Desember 2026. Status: **paket siap diisi; rating manusia, judge,
ICC main dan penutupan EXP-03 masih pending**.

Task ini melanjutkan EXP-03 untuk penilaian manusia setelah pelaksanaan main
dan amendemen pemilihan primer. Dependensinya adalah EXP-02 frozen,
DS-02 v2 yang disetujui, instrumen EVAL-02 v2 serta
[primer revisi pasca-main](EXP-03-primary-retry-v1.md). Tooling baru berada di
`tools/exp-03-human-review/`; runtime, dataset, instrumen dan artefak frozen
tidak diubah. Tidak ada inference atau sesi judge pada persiapan ini.

## Paket untuk penilai

Mulai dari [panduan pengisian](../../artifacts/exp-03/exp-03-main-v1-human-review-20261218/human/START_HERE.md),
lalu buka [indeks 360 parent](../../artifacts/exp-03/exp-03-main-v1-human-review-20261218/human/index.md).
Setiap halaman menautkan satu JSON yang dapat diisi pada
`human/working/ratings/`. Template gabungan `human/rating-sheet.json`
dipertahankan sebagai acuan. Identitas penilai dan kondisi paparan diisi pada
`human/working/rater.json`, sedangkan waktu aktif aktual dicatat dalam
`human/working/timing.csv`.

[ZIP khusus manusia](../../artifacts/exp-03/exp-03-main-v1-human-review-20261218-human-only.zip)
hanya memuat folder `human/`; mapping privat, outcome run dan hasil judge
tidak disertakan. Jika penilai mengerjakan salinan ZIP, pengembalian berikutnya
hanya mengganti berkas kerja pada bundle yang ID/hash template-nya sama;
jangan membuat paket baru dengan identitas review berbeda.

| Cakupan | Jumlah |
| --- | --- |
| Parent terpilih | 360 dari 1.800, 36 strata x 10 |
| Child terjadwal | 480, termasuk normalize/recommend pada onboarding |
| Output tersedia | 467 |
| Slot gagal, tetap unavailable | 13 |
| Slot terpilih dari retry primer revisi | 1 pada satu parent |
| Rating manusia aktual | 0 |
| Sesi judge main / inference baru | 0 / 0 |

Daftar sampling dan repetition cocok persis dengan `populations.json` frozen,
bukan dipilih ulang dari hasil sukses. Selected failure tidak diganti.
Pada view first-attempt, sampel yang sama memuat 466 sukses, 13 FAILED dan
satu TIMEOUT. Pada primer revisi, satu TIMEOUT tersebut memakai retry yang
telah disahkan peneliti; unit sampel tetap. Riwayat ini disimpan pada mapping
privat dan dilaporkan sebagai amendemen pasca-main.

## Dasar penilaian dan penyamaran

Output berasal dari response layanan dan dicocokkan dengan response ledger.
Evidence berasal dari transcript generator aktual, hash internalnya diverifikasi,
dan inputnya dicocokkan dengan serializer domain DS-02. Context tidak dibangun
ulang dari qrels atau reference. Salinan byte sumber terpilih disimpan pada
`private/transcripts/` dan `private/responses/`; seluruh sumber asli terikat
`source-bindings.json`. Manifest historis diverifikasi melalui provenance
EXP-03 dan 583 binding frozen, tanpa meregenerasi metadata Git saat ini.

Paket manusia tidak membawa case ID, mode, repetition, expected route,
complexity, skor judge, execution ID atau metadata latency/biaya per keluaran.
Secret HMAC dan mapping disimpan privat. Teks domain dan evidence kadang
mengungkap perlakuan; peneliti yang telah melihat artefak run harus mencatat
paparan aktual. ID anonim tidak memulihkan blinding yang sudah hilang.

Rubric dan panduan substantif disalin persis dari instrumen v2 yang diterima.
Status persiapan dan lokasi workspace pilot dalam panduan frozen dijelaskan
sebagai riwayat pada START_HERE main. Reference memakai DS-02 aktual; overlay
recommend pilot tidak diterapkan lagi. Seluruh rating dan attestasi masih
kosong. AI tidak dianggap sebagai penilai manusia independen.

## Verifikasi dan pekerjaan tersisa

Tujuh tes perilaku mencakup pending/completed, perubahan identitas/packet/slot,
larangan skor unavailable, anchor/count/pointer/evidence, difficulty normalize
N/A, transcript hash/input/output serta fence Markdown. Typecheck strict, lint
dan format diperiksa dengan Node 24.22.3. Pemeriksaan paket memastikan
360 parent/480 child tetap; `validate` menolak lembar awal yang belum diisi.
[Bukti verifikasi](../../research/experiments/exp-03-main-v1/human-review-preparation-20261218/verification.json)
memuat hasil command, audit aktual, hash tooling dan paket. Pemeriksaan ini
dilakukan agent utama; tidak ada klaim review manusia atau review independen.

Untuk memeriksa kemajuan setelah menyimpan isian, gunakan Node 24.22.3:

```sh
node --import tsx tools/exp-03-human-review/cli.ts progress artifacts/exp-03/exp-03-main-v1-human-review-20261218
```

Setelah semua output tersedia selesai, jalankan subcommand `validate`, lalu
arsipkan rating dan attestasi dengan waktu aktual sebelum hasil judge dibuka.
Tooling tidak membuat freeze atau attestasi otomatis. Validasi struktur tidak
membuktikan kebenaran semantik atau independensi penilai.

Audit 20% ini belum memenuhi cakupan manual penuh. Sesuai
[keputusan EXP-02](EXP-02-final-decisions.md), 18 kelompok komponen memerlukan
manual seluruh output terkait atau NE; komposit tetap memakai scope judge yang
disetujui dengan audit main, tanpa campuran komponen selektif. Rating sampel,
judge main, audit reliabilitas/ICC dan keputusan coverage/NE masih diperlukan
sebelum analisis akhir EXP-04. EXP-03 tetap terbuka.

Laporan ini menjadi tambahan status. PRD, arsitektur dan TASK_BREAKDOWN yang
terikat hash freeze dipertahankan sebagai bukti historis; checklist EXP-03
belum dicentang karena acceptance penilaian dan rekonsiliasi belum terpenuhi.
