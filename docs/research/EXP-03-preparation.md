# EXP-03: persiapan main dengan kontrol biaya per batch

> Pembaruan terbaru 18 Desember 2026: [kelanjutan posisi 230-300 selesai](EXP-03-batch-03-continuation.md)
> dengan timeout OpenAI 60 detik: 67 sukses domain, empat gagal, tanpa timeout
> atau retry baru. Batch 3 gabungan: 91 sukses, delapan gagal dan satu timeout.
> Checkpoint gabungan 300; CLI frozen tetap pada checkpoint historis 229.
> Subtotal OpenAI main diketahui USD1,63161777; total tetap `null` karena dua
> biaya timeout lama unknown, dengan reservasi USD0,163234 tetap ditahan.
> Instruksi melanjutkan posisi 230 menerima retensi kedua reservasi untuk
> admission; hasil lama tidak diubah. Uraian HOLD di bawah adalah riwayat.
> Batch 4 belum dijalankan.

> Pembaruan 18 Desember 2026: [amendemen timeout v2](EXP-03-timeout-60s-amendment.md)
> menyiapkan OpenAI timeout 60 detik untuk sisa batch 3. Konfigurasi dan
> source berversi terpisah; hasil lama tetap pada timeout 30 detik.
> Checkpoint tetap 229 dan belum ada inferensi v2. Hold finansial atas charge
> unknown retry serta reservasi gabungan USD0,163234 tetap berlaku.

> Pembaruan 18 Desember 2026, setelah persetujuan amendemen finansial dan retry:
> [satu retry posisi 229 kembali TIMEOUT](EXP-03-batch-03-amendment.md) pada
> 30,007 detik. Runner segmen berversi berhenti dengan
> `NEW_UNKNOWN_OPENAI_CHARGE`; posisi 230-300 belum dikirim. Outcome primer
> dan seluruh 1647 berkas main awal tetap identik. Ada dua charge OpenAI
> unknown, reservasi total USD0,163234 tetap ditahan. Total biaya tetap `null`.
> Consumer/status kelanjutan memakai `tools/exp-03-resume-v1/`; CLI frozen
> tetap menampilkan checkpoint awal 229. Batas provider 60 detik belum diterapkan.

> Pembaruan 18 Desember 2026, setelah hold batch 3: [satu uji diagnostik terpisah](EXP-03-position-229-diagnostic.md)
> untuk input posisi 229 menerima HTTP 200 dalam 24,77 detik dengan timeout
> tetap 30 detik, biaya OpenAI USD0,035311 dari pagu diagnostik USD0,10.
> Hasil main TIMEOUT dan hold `UNKNOWN_OPENAI_CHARGE` tetap; batch tidak dilanjutkan.

> Pembaruan 18 Desember 2026, setelah batch 2: [batch 3 berhenti parsial](EXP-03-batch-03.md)
> pada 29/100 operasi, dengan 24 sukses domain, empat failure dan satu timeout.
> Hold `UNKNOWN_OPENAI_CHARGE` menahan posisi 230-300. Subtotal OpenAI batch 3
> USD0,0945058; total batch dan kumulatif tetap `null`. Batch 4 belum dijalankan.

> Pembaruan 18 Desember 2026: [batch 2 selesai](EXP-03-batch-02.md), 96 sukses
> domain dan empat failure dari 100 operasi. Biaya OpenAI batch 2 USD0,40522066,
> kumulatif USD0,85627419. Checkpoint berikutnya batch 3; belum dijalankan.

> Pembaruan 17 Desember 2026: batch 1 sudah selesai. Peneliti menyetujui
> USD5 per batch untuk seluruh 24 batch dan cap kumulatif OpenAI USD20,
> termasuk biaya batch 1. Persetujuan ini tidak menjalankan batch berikutnya.
> Lihat [keputusan dan verifikasi terbaru](EXP-03-cohort-budget-approval.md)
> serta [hasil batch 1](EXP-03-batch-01.md). Uraian bertanggal 16 Desember
> berikut mempertahankan riwayat persiapan dan kebijakan saat itu.

Tanggal: 16 Desember 2026. Scope: verifikasi paket frozen, rekonsiliasi commit,
komposisi runtime, batch/checkpoint, guard biaya dan ekspor. Dependensi: EXP-02
DONE/FROZEN, DS-02 v2, EVAL-02 v2 dan indeks rubric DATA-03 v2. Implementasi
berada di `tools/exp-03/`; source runtime service dan paket frozen EXP-02 tetap.

**Kebijakan aktif adalah `exp-03-main-policy-v2`: hanya batch 1 memiliki batas
OpenAI USD5. Hard cap total cohort USD20 dicabut sementara sebelum main.**
Batch 2-24 belum memiliki persetujuan anggaran. Keputusan anggaran tidak memberi
izin inferensi pada sesi persiapan ini. EXP-03 tetap IN_PROGRESS; main, judge dan
review manusia belum dijalankan.

Preflight terakhir berstatus **READY_TO_DISPATCH**, `paidDispatchReady=true`,
`financialScope=OPENAI_ONLY`, `requestedBatch=1`. Status ini menyatakan kesiapan
teknis dan anggaran batch 1; tidak menjalankan inferensi atau memberi izin batch
berikutnya. [Receipt preflight](../../research/experiments/exp-03-preparation-20261216/preflight.json)
menyimpan pemeriksaan lokal dan nol provider call.

[Keputusan peneliti](../../research/experiments/exp-03-preparation-20261216/budget-amendment-20261216.json)
dan [amendemen anggaran](EXP-03-batch-spending-proposal.md) menggantikan ketetapan
USD20 all-inclusive serta reservasi yang terus ditahan pada kebijakan dispatch
lama. Angka USD20 pada [PRD](../../PRD.md), [arsitektur](../../ARCHITECTURE.md),
[task](../../TASK_BREAKDOWN.md) dan keputusan EXP-02 merupakan riwayat frozen.
Dokumen terikat hash itu tidak ditulis ulang. Guide dan verifikasi sebelum
amendemen disimpan dalam direktori bukti persiapan.

## Verifikasi teknis dan provenance

- Paket frozen: 583 binding isi dan lima digest artefak cocok dengan receipt final.
- Commit asal `4d7b808662c487344680ad29b8c65c790056acf9` merupakan ancestor checkout `cd491eab9488bd39534a72b05d4fa89fc44795e7`.
- Snapshot reader/composition runtime aktual cocok dengan config frozen; hash `f41679a12b2b6cc77d1a084b533c12e8c97a10bb98b85f29e892c520137c2ceb`.
- Indeks lokal `kotoba_uc02_full_20261129_v3`, DENSE, 394 point; fingerprint/content digest dan stored-vector smoke cocok.
- Readiness HTTP 200 pada aplikasi yang dipakai CLI main; preflight memblokir fetch provider eksternal dan redirect.

Verifier lama meregenerasi `manifest.serviceCommit` dari HEAD sehingga checkout
penutupan berbeda dari commit asal. Verifier EXP-03 memeriksa hubungan ancestor,
lima digest yang didaftarkan dan seluruh isi regenerated package setelah
menyamakan hanya provenance `serviceCommit`. Drift source/config/dataset/jadwal
atau field lain tetap menggagalkan verifikasi. Manifest frozen tidak diubah.
Served model revisions yang belum terverifikasi tetap unknown sesuai acceptance.

## Jadwal dan checkpoint

Satu cohort `exp-03-main-v1`: 120 kasus unik x lima repetition x tiga mode,
1800 parent dan **2400 operasi HTTP**. Jadwal dibagi menjadi **24 batch x 100
operasi**, dari posisi 1-100 sampai 2301-2400. Urutan frozen tidak diacak ulang.
Normalize/recommend tetap dua child dalam satu parent dan boleh melintasi batas
batch dengan input frozen yang sama. Denominator tidak bertambah karena batching.

Satu invocation hanya menjalankan batch yang diminta, lalu berhenti. Tidak ada
loop ke batch berikutnya. Batch selesai direplay dengan nol pengiriman; posisi
sebelumnya yang belum selesai menghalangi lompatan batch. Failure tidak diganti.
Concurrency satu, seluruh retry nol, deadline 120 detik, rewrite OFF dan cache
policy tetap frozen.

BEGIN beserta hash persetujuan anggaran ditulis durable sebelum dispatch;
TERMINAL ditulis sesudah hasil tersedia. Journal memiliki hash chain dan receipt
fsync. Crash setelah BEGIN, outcome unknown, receipt rusak, perubahan bukti atau
biaya OpenAI yang melebihi bound menahan proses. Jangan menghapus journal/lock
atau mengirim ulang request uncertain. Lock sisa crash memerlukan investigasi
operator sebelum rekonsiliasi.

## Guard OpenAI batch 1 USD5

Sebelum request berikutnya, consumer memeriksa:

```text
biaya OpenAI tercatat dalam batch + bound konservatif request berikutnya <= USD5
```

Setelah terminal dengan biaya OpenAI diketahui dan sesuai bound, reservasi
request diganti oleh biaya tercatat. Bound tidak terus dijumlahkan untuk request
lama. Jika ruang anggaran tidak cukup, batch berhenti sebelum 100 operasi dengan
`BATCH_OPENAI_CEILING`. UNKNOWN outcome/biaya OpenAI menghentikan kelanjutan,
termasuk saat resume. Biaya per request untuk guard dibulatkan ke atas sekali ke
integer micro-USD; laporan mempertahankan desimal ledger asli. Tidak ada top-up
atau kenaikan batas otomatis.

Bound per operasi memakai [derivasi offline yang sudah tersedia](../../research/experiments/exp-03-preparation-20261216/openai-reservation-basis.json):
serializer aktual LLM_ONLY, context cap RAG, margin framing BASE-01, tarif input
tertinggi dan seluruh output cap 4096. Ini asumsi konservatif byte-counter yang
dipakai proyek, bukan tokenizer provider atau hard cap settlement terverifikasi.
Jumlah seluruh bound USD206.3208 tetap aritmetika worst-case; pada v2 angka itu
bukan estimasi tagihan atau syarat menyediakan seluruh uang sebelum batch 1.

`budget-approvals/1.json` mengikat keputusan pengguna, plan dan batas USD5.
Tidak ada approval batch 2-24, dan tidak ada hard cap OpenAI total cohort saat
ini. Setelah batch 1 ditinjau, peneliti dapat menetapkan batas baru. Jalur approval
mendukung cap OpenAI kumulatif yang menghitung pengeluaran batch terdahulu;
nominal dan scope harus dinyatakan pada keputusan baru. Hard cap all-inclusive
memerlukan bukti/kebijakan biaya lain tersendiri. Approval lama tidak ditimpa
atau diperbesar diam-diam, dan scope 2400 operasi tidak bertambah.

## Biaya di luar OpenAI

Batas USD5 **khusus inferensi OpenAI online**, termasuk actual failed attempts.
HF, indexing, judge dan hosting tetap terpisah; guard ini tidak menjamin total
seluruh pengeluaran RAG berada di bawah USD5.

Pengguna mengoreksi HF: USD5 adalah saldo kredit, akun belum memiliki spending
limit. Saldo bukan hard cap. PAYG, auto-recharge dan perilaku setelah saldo habis
belum diketahui. Grafik historis BGE-M3 1.23k requests `< USD0.01` dan reranker
113 requests `< USD0.01` tidak diubah menjadi tarif pasti. Unknown HF/hosting
cost tetap null dan tidak menahan endpoint OpenAI pada kebijakan v2 yang telah
mengganti guard all-inclusive. Tidak ada provisioning atau pembelian credits
baru yang diotorisasi melalui keputusan ini.

Judge tetap GPT-6.1 Sol medium pada **Codex Pro included-only**, tanpa purchased
credits yang sudah ada, pembelian credits baru, API-key billing atau fallback
model. Hentikan judge ketika included quota habis; operator harus mencegah
pemakaian purchased credits otomatis. Usage/biaya internal serta alokasi
langganan tetap null. Angka credits resmi tidak dikonversi ke harga USD per sesi
Pro. [Catatan biaya dan sumber resmi](../../research/experiments/exp-03-preparation-20261216/cost-evidence.json)
menyimpan snapshot dan batas klaim.

## Paket aktif dan perintah

Direktori aktif `artifacts/exp-03/exp-03-main-v1` diabaikan Git dan wajib disimpan
untuk resume. Preparation nol-execution sebelum perubahan tooling diarsipkan,
tidak ditimpa. [Salinan bukti yang dapat ditinjau](../../research/experiments/exp-03-preparation-20261216)
memuat plan, batch, config, source bindings, amendment, approval dan financial
input v2. Hash plan tetap `dccfa19343a096873991447b1d43af3e2be495aebd42dd206a46dd801e18515a`.

Gunakan Node 24.22.3, dependencies terpin, `.env` lokal, indeks Qdrant frozen dan
mount runtime yang sesuai. CLI menyusun aplikasi langsung; server dev terpisah
tidak diperlukan. `loadPrepared` memeriksa ulang source tooling, config, plan,
jadwal dan paket frozen. Jangan mengedit source/config setelah main dimulai.

Pemeriksaan tanpa inferensi:

```sh
node --import tsx tools/exp-03/cli.ts verify
node --import tsx tools/exp-03/cli.ts preflight
node --import tsx tools/exp-03/cli.ts status
node --import tsx tools/exp-03/cli.ts cost-report
node --import tsx tools/exp-03/cli.ts cost-report --json
```

Preparation dan admission v2 telah disiapkan pada workspace ini. Admission pada
checkout baru, setelah `prepare`, memakai bukti yang sama dan path root repo:

```sh
node --import tsx tools/exp-03/cli.ts admit-finance research/experiments/exp-03-preparation-20261216/batch-financial-input-v2.json
node --import tsx tools/exp-03/cli.ts admit-budget research/experiments/exp-03-preparation-20261216/batch-1-budget-approval.json
node --import tsx tools/exp-03/cli.ts preflight
```

Command berikut **belum dijalankan**. Perintah hanya digunakan setelah pengguna
meminta main dijalankan dan preflight batch terkait lulus:

```sh
node --import tsx tools/exp-03/cli.ts execute 1 --dispatch-paid
node --import tsx tools/exp-03/cli.ts cost-report
```

CLI menyimpan `batch-1-<uuid>.json` dan `cost-batch-1-<uuid>.json`, menampilkan
biaya per batch/kumulatif, lalu berhenti. Tinjau `batchComplete`, `holdReason`,
status execution serta coverage biaya sebelum memutuskan kelanjutan. Persetujuan
USD5 tidak berarti batch 1 pasti mencapai 100 operasi atau batch 2 diizinkan.

Laporan biaya memakai usage actual attempts dan harga frozen atau biaya provider
yang tercatat, bukan settlement invoice/dashboard. Failed attempts ikut masuk;
replay identik dihitung sekali. JSON memuat token input/output/cached, coverage,
subtotal diketahui dan unknown. Total tidak diisi nol untuk usage hilang atau
main yang belum dimulai. `summedDispatchOpenAiBoundsMicroUsd` adalah jumlah bound
pada saat dispatch, bukan biaya terpakai atau reservasi yang masih ditahan.

Ekspor tanpa inferensi, termasuk saat cohort berhenti:

```sh
node --import tsx tools/exp-03/cli.ts export <direktori-arsip-baru>
```

Ekspor mempertahankan 2400 posisi, 1800 parent, failed/timeout/unknown/
NOT_EXECUTED, accounting, events/transcript yang tersedia dan rencana review
frozen. Pengemasan packet judge main dan impor rating tetap pekerjaan setelah
output tersedia; CLI pilot tidak diklaim menerima identitas main. Audit 360
parent/480 child dan fallback manual seluruh kelompok atau NE tetap berlaku.

## Verifikasi dan batas kesiapan

[Bukti verifikasi](EXP-03-verification.json) mencatat 30 test deterministik,
typecheck/lint/format, verifikasi frozen dan preflight lokal. Fixture tidak
membuktikan availability provider atau jumlah biaya aktual main.

Kesiapan berlaku untuk **batch 1 dengan batas OpenAI USD5**, tanpa hard cap total
cohort dan tanpa klaim cap biaya HF/hosting. Tidak ada inference main/provider/
judge yang dilakukan selama persiapan. EXP-03 belum selesai: pelaksanaan main,
review/penilaian dan rekonsiliasi hasil aktual masih diperlukan.
