# EXP-01 - Pilot lokal dan kesiapan runtime

Tanggal: 9 Desember 2026. Dependensi: EXP-00, EVAL-02A dan REVIEW-01A.
Run: `pilot-local-20261209`. Status: pilot dan rekonsiliasi selesai; runtime
**belum layak untuk eksperimen utama**. Bukti pilot tidak membekukan penelitian.

## Scope dan otorisasi

Pengguna menyetujui 24 kasus DS-01 v3 pada tiga mode, satu pengulangan,
maksimum 96 dispatch operasi, concurrency satu, tanpa warmup atau retry HTTP,
dengan target service lokal dari `.env`. Jadwal berisi 72 parent dan 96 slot;
normalize/recommend tetap dua child dari satu parent onboarding.

Plan SHA-256: `686b6fb2ddcf984d5585487efa4f9c53c139a9ea4868307111293938a0f31b40`.
Hash konfigurasi efektif:
`688234e89cb4948751a42847c374f84c8bfaa77e012ff6478b529a81fa68fea8`.

Automatic approval review menolak perintah inference pertama sebelum proses
dijalankan. Alasannya: persetujuan dinilai belum eksplisit mencakup payload
ke OpenAI/HF dan scope biaya tanpa plafon dolar. Konfirmasi tambahan diminta
melalui sesi pengguna. Penolakan tersebut tidak menghasilkan provider attempt.

Pengguna kemudian menyatakan: "Iya saya mengizinkan service lokal mengirim input
tersebut, tanpa plafon dollar untuk pilot ini". Persetujuan tambahan mencakup
input/profil sintetis, soal/jawaban serta potongan silabus/rubric ke
`https://api.openai.com/v1/responses` dan `https://router.huggingface.co`, model yang
tercantum dalam plan, maksimum 96 dispatch, nol retry dan deadline 120 detik.
Perintah berikutnya diizinkan dan selesai. [Catatan persetujuan](../../research/experiments/exp-01-v1/consent.json)
mempertahankan kedua pernyataan pengguna; scope tersebut tidak mengotorisasi main run.

## Konfigurasi dan batas pengamatan

[Launcher lokal](../../tools/exp-00/exp01-local.ts) membaca `.env` tanpa menulisnya.
Override proses mengaktifkan HF/OpenAI/Qdrant/retrieval, membuat token service
sementara, membatasi concurrency HTTP menjadi satu dan memilih ledger khusus
`artifacts/exp-01/pilot-local-20261209/ledger`. Qdrant API key kosong dihapus
dari konfigurasi proses karena parser runtime membedakan key tidak ada dan kosong.
Credential tidak disalin ke snapshot, plan atau laporan.

| Parameter | Nilai awal |
| --- | --- |
| Target lokal | `http://127.0.0.1:3000` |
| Corpus/index | `uc-02-rubric-v3` / `kotoba_uc02_full_20261129_v3`, 394 point |
| Retrieval | DENSE, top-k 5, candidate limit 20 |
| Context | Window 32.768, evidence cap 8.192, output reserve 4.096, margin 1.024 |
| Router | Minimum kandidat 1, selected chunk 1, skill coverage 1; PROVISIONAL |
| Deep path | Rewrite nonaktif, rerank pool maksimum 10, batch rerank 2 |
| Generator | `gpt-5.6-terra`; normalize `gpt-5.6-luna` |
| Embedding/reranker | HF `BAAI/bge-m3` / `BAAI/bge-reranker-v2-m3` |
| Deadline | Request 120 detik; OpenAI 30 detik; HF 15 detik; retrieval 5 detik |
| Retry/call cap | Provider/schema/total retry 0; maksimum 72 model calls per operasi |
| Cache/warmup | Response/query cache OFF; provider cache diamati lewat usage; tanpa warmup |

Parameter awal dipertahankan selama satu run ini. Tidak ada reindex, perubahan
chunking, prompt, model, schema, label atau main set. Evaluasi sesudah run menentukan
apakah konfigurasi layak dipertahankan atau perlu pilot versi berikutnya. Tidak ada
grid tuning yang disetujui atau counterfactual branch yang dijalankan dalam scope ini.
Konfigurasi tidak dinyatakan terkalibrasi hanya karena pilot telah berjalan.

Harga OBS-02 memakai snapshot `obs-02-2026-11-25-v1`; estimasi tarif dibedakan
dari settlement aktual. Tarif/quantity HF dan alokasi hosting yang tidak teramati
tetap null. Hardware lokal dicatat pada `environment.json`; host digunakan bersama,
tanpa kapasitas CPU/RAM yang direservasi. Hardware, precision, region dan served
revision remote yang tidak teramati tetap null. Revision yang belum terverifikasi
tetap menghalangi freeze EXP-02.

## Prosedur dan verifikasi persiapan

```bash
node --import tsx tools/exp-00/exp01-local.ts prepare artifacts/exp-01/pilot-local-20261209
node --import tsx tools/exp-00/exp01-local.ts execute artifacts/exp-01/pilot-local-20261209
```

Perintah `prepare` membuat plan, snapshot konfigurasi tersanitasi dan metadata
lingkungan secara immutable, tanpa koneksi provider. Perintah `execute` memerlukan
`approved-scope.json` dengan hash plan persis cocok, provenance OBSERVED_OUTPUTS
dan konfigurasi efektif yang sama. Startup memakai composition yang sama dengan
`src/main.ts`; readiness memeriksa metadata dan exact count Qdrant tanpa inference.
Service ditutup dalam `finally`, sebelum ledger dibuka untuk ekspor offline.

Preflight 9 Desember 2026 pukul 09:09:52 UTC memverifikasi config, source corpus,
rubric, kompatibilitas metadata index dan exact count 394. Nol provider call.
`exp:verify`, `ds:check` (12 test), `eval02:verify`, `exp:test` (11 test), typecheck
dan lint launcher lulus. Node aktual 24.22.1; pin 24.22.3 belum diuji.
Review subagent dibatasi pada kutipan source launcher/runner yang disediakan oleh
agent utama karena sesi tersebut tidak mempunyai tool filesystem. Tidak ada defect
pasti dari kutipan itu; pemeriksaan tersebut bukan audit repository independen.

## Hasil dan kelengkapan

[Hasil terstruktur](../../research/experiments/exp-01-v1/results.json),
[manifest artefak](../../research/experiments/exp-01-v1/manifest.json) dan
[bukti verifikasi](EXP-01-verification.json) mengikat sumber, konfigurasi, output
dan checks. Arsip privat berada di `artifacts/exp-01/pilot-local-20261209/` dan
diabaikan Git; simpan direktori tersebut bersama repository untuk audit lengkap.

Tepat 96 operasi dikirim dan ditutup. Dari 72 parent, 40 menghasilkan output domain
valid, enam expected rejection dan 26 failure. Pada tingkat operasi terdapat 61
sukses, sembilan expected rejection dan 26 failure. Tidak ada terminal timeout,
UNKNOWN atau NOT_EXECUTED. Expected rejection tetap berada dalam denominator;
error floor yang sudah direncanakan adalah 6/72 = 8,33% parent. Validitas
schema/domain belum membuktikan kualitas Jepang atau kualitas pedagogis.

| Mode | Parent sukses / terjadwal | Expected rejection | Failure tambahan | All-request error | Latency p50 / p95 |
| --- | --- | --- | --- | --- | --- |
| LLM_ONLY | 14/24 | 2 | 8 | 41,67% | 3,141 / 8,309 detik |
| SINGLE_STAGE | 12/24 | 2 | 10 | 50,00% | 4,280 / 10,088 detik |
| ADAPTIVE | 14/24 | 2 | 8 | 41,67% | 4,441 / 10,126 detik |

Setiap mode memiliki 24/24 observasi latency. p50/p95 memakai interpolasi type 7;
subset sukses/gagal tersedia terpisah dalam hasil JSON. Rasio p95 ADAPTIVE terhadap
SINGLE_STAGE sekitar 1,004 pada campuran outcome ini. Kegagalan evaluate yang cepat
mempengaruhi distribusi; rasio ini bukan bukti bahwa deep path efisien atau target
penelitian telah tercapai. Dua child onboarding tetap dijumlah sebagai satu parent.

Seluruh 143 model attempt memiliki ID unik dan accounting: 58 query HF, 20 generate,
23 evaluate, 21 normalize dan 21 recommend. Semuanya INITIAL, tanpa retry provider
atau schema. Terdapat 85 transcript aktual untuk tepat 85 attempt generator.
`preparedWithoutAttemptIds`, `unaccountedAttemptIds` dan daftar masalah rekonsiliasi
kosong. Resume dengan transport yang dijaga menghasilkan nol dispatch, melewati
96 checkpoint started dan mempertahankan budget yang sudah habis.

Evaluator operasional existing mengembalikan retry rate NOT_EVALUABLE karena
retryCount pada rejection sebelum admission tetap null. Ini dibedakan dari jumlah
retry yang teramati: ledger lengkap memuat nol retry dari 143 attempt. Schema-valid
pada arsip juga tidak membedakan seluruh failure parsing dari post-validation;
laporan memakai domain-valid success sebagai angka reliabilitas yang terbukti.

### Failure aktual

| Temuan | Bukti | Implikasi |
| --- | --- | --- |
| EXP01-F1: evaluate tidak menghasilkan output valid | 23 request OpenAI HTTP 400 / PROVIDER_REJECTED; satu operasi evaluate lain gagal pada embedding sebelum generator | Coverage evaluate 0/24. Periksa kompatibilitas wire schema assessment UC-02 sebelum pilot perbaikan. |
| EXP01-F2: transport HF gagal | Dua attempt query tanpa HTTP response, error PROVIDER_UNAVAILABLE, terminal INFERENCE_FAILED; masing-masing satu operasi generate dan evaluate | Remote outcome dan biaya tidak diasumsikan nol; tidak ada retry/fallback. |
| EXP01-F3: post-validation generate gagal | Satu output generate SINGLE_STAGE berstatus POST_VALIDATION_FAILED setelah provider HTTP 200 | Keberhasilan provider/schema tidak menjamin constraint domain terpenuhi. |
| EXP01-F4: router belum memisahkan label FAST/DEEP | 28 keputusan FAST, satu keputusan hilang; tiga operasi NONE dikecualikan | Macro-F1 diagnostik 0,275; tidak ada bukti jalur DEEP/reranker nyata. |

F1 terbukti pada status HTTP dan trace. Alasan rinci body error provider tidak
diarsipkan adapter, sehingga akar penyebab 400 belum dikonfirmasi. Schema yang
dikirim tersedia pada transcript privat. Pemeriksaan awal menunjuk
`src/modules/rag/application/generation/grading.ts` dan penggunaan
`assessmentSchema` pada generator sebagai titik audit; tidak ada perbaikan atau
request diagnostik tambahan dalam cohort ini. Label, expectation dan failure lama
dipertahankan.

### Routing dan keputusan parameter

Routing dihitung sebagai diagnostik operasi: 29 eligible (12 FAST, 17 DEEP), tiga
NONE, satu missing initial decision. Accuracy 11/29 = 0,3793; F1 FAST 0,55 dan F1 DEEP
0. Maka macro-F1 0,275. Missing decision tetap FN kelas label. Child onboarding
tidak diperlakukan sebagai kasus independen, dan angka diagnostik ini tidak
digunakan untuk menyimpulkan efek statistik pada 24 kasus.

Seluruh 56 context yang terbentuk berstatus READY dan mencakup seluruh target
skill secara struktural. Selected context berisi 3-5 chunk, memakai 4.284-7.880
unit evidence `utf8-bytes-v1`; maksimum total reserve 21.260 dari window 32.768.
Sebanyak 30 kandidat dijatuhkan karena TOKEN_BUDGET. Counter ini bukan jumlah token
tagihan provider. Pada 28 keputusan router, kandidat unik dan selected chunk
masing-masing berada pada 3-5, dengan skill coverage selalu 1. Kondisi tersebut
selalu melewati threshold awal 1/1/1 meskipun 17 label mengharapkan DEEP.

Top-k 5, cap 8.192 dan chunking existing dipertahankan sebagai konfigurasi pilot
yang terukur. Belum ada dasar qrels final atau rating semantik untuk memilih
alternatif; menaikkan cap atau reindex tidak dibenarkan dari status READY saja.
Threshold tetap PROVISIONAL. Grid struktural usulan ADP-01 (kandidat 1-3, selected
1-2, coverage 0,5-1) juga tidak dapat membedakan fitur 28 keputusan yang teramati
ini. Tidak ada kandidat baru yang dipilih atau hasil counterfactual quality yang
diklaim. Tindak lanjut memerlukan rancangan fitur/kandidat pilot yang ditinjau
peneliti dan validasi cabang DEEP pada scope baru.

### Usage, biaya dan lingkungan

Usage tersedia pada 62/85 attempt generator; 23 request evaluate yang ditolak
tetap null. Known subtotal adalah 131.056 input dan 21.454 output tokens, termasuk
detail cache/reasoning pada accounting; total usage seluruh run tetap null.
Biaya berdasarkan usage dan snapshot tarif menghasilkan subtotal
**USD 0,34906587**: generate 0,2578989, normalize 0,00808267 dan recommend 0,0830843.
Ini estimasi tarif, bukan settlement. Biaya 58 attempt HF dan 23 evaluate tetap
unknown, dengan 62/143 direct calls yang dapat dihargai lengkap (43,36%).
Resource inventory/hosting juga belum lengkap; total run tetap null.
Tidak ada attempt document indexing, judge, warmup, rewrite atau rerank pada run.

Skenario perkalian 25 untuk 1.800 parent/2.400 slot dengan campuran kasus dan
failure pilot yang sama memberikan sekitar 3.575 model attempt, 2,13 jam HTTP
serial dan subtotal tarif yang teramati USD 8,72664675. Total anggaran utama tetap
null: skenario ini mengecualikan komponen unknown dan tidak mencerminkan biaya
setelah evaluate diperbaiki atau DEEP diaktifkan. Angka tersebut bukan ceiling
biaya atau dasar mengizinkan EXP-03.

Host lokal: AMD Ryzen 7 260, 16 logical CPU, RAM sekitar 14,40 GiB; lingkungan
development pada host bersama. Satu sampel proses service+runner mencatat RSS
sekitar 221,36 MiB dan VmHWM 366,48 MiB. Sampel itu bukan profil memory seluruh
run, bukan gabungan Qdrant, dan bukan uji kapasitas Lighthouse 2 vCPU/4 GB.
Hardware/precision/region serta served revision remote tetap tidak terverifikasi.

## Handoff dan keputusan kesiapan

Paket EVAL-02B mempertahankan 72 parent/96 slot: 61 output dapat dinilai dan 35
slot unavailable (26 failure dan sembilan expected rejection). Transcript untuk
attempt gagal tetap berada pada arsip runtime; paket penilai tidak menerima
output/transcript buatan. Seluruh 24 slot evaluate unavailable dan harus terlihat
dalam laporan coverage kalibrasi. Bundle anonim menyediakan lembar manusia; 61
task Codex diekspor tanpa memanggil model judge.

Lokasi privat:

- `artifacts/exp-01/pilot-local-20261209/export/`: output, trace, accounting dan transcript aktual.
- `artifacts/exp-01/pilot-local-20261209/review-bundle/human/`: review dan rating-sheet kosong.
- `artifacts/exp-01/pilot-local-20261209/review-bundle/private/`: mapping mode yang tidak dibuka penilai.
- `artifacts/exp-01/pilot-local-20261209/codex-judge-export/`: 61 paket untuk sesi Codex terpisah.

EXP-01 menutup pelaksanaan pilot, keputusan mempertahankan parameter cohort ini,
pengukuran, laporan kesiapan dan handoff. Hasil kesiapan adalah NOT_READY_FOR_MAIN.
Perbaikan evaluate, keandalan HF dan rancangan routing memerlukan tindak lanjut
sebelum validasi parameter/freeze; run baru memerlukan plan serta scope/budget
baru dan tidak mengganti failure pada run ini. EVAL-02B tetap menangani rating,
ICC dan keputusan judge/manual fallback; qrels/DS-02 serta REVIEW-01/EXP-02 tetap
memiliki gate tersendiri.

## Reproduksi dan batas bukti

Seluruh slot terjadwal direkonsiliasi, termasuk rejection, failure, timeout,
UNKNOWN dan NOT_EXECUTED. Tidak ada penggantian ID atau pengulangan inference
untuk memperbaiki hasil. Resume hanya mengirim slot yang belum started dan memakai
approval serta budget run yang sama.

Latency runner mencakup dispatch/checkpoint awal, HTTP, network, antrean dan
pembacaan respons yang teramati; parent onboarding menjumlah durasi kedua child.
Queue/cold start provider tidak dapat dipisahkan tanpa telemetry provider. Laporkan
latency keseluruhan serta subset sukses/gagal, usage dan seluruh attempt OBS-02
sekali, dengan coverage biaya dan missing secara eksplisit.

Ekspor output, transcript dan evidence aktual disiapkan untuk EVAL-02B setelah
service berhenti. Rating manusia/judge, ICC dan keputusan kelayakan judge atau
manual fallback tetap EVAL-02B. Qrels DS-01 provisional tidak diubah menjadi
ground truth final; metrik retrieval final dan kualitas semantik menunggu bukti
yang sesuai.

```bash
npm run exp:export -- artifacts/exp-01/pilot-local-20261209 artifacts/exp-01/pilot-local-20261209/ledger artifacts/exp-01/new-export
node --import tsx research/experiments/exp-01-v1/analyze.ts artifacts/exp-01/pilot-local-20261209 artifacts/exp-01/new-analysis.json
npm run eval02:packets -- artifacts/exp-01/pilot-local-20261209/export/eval02-input.json artifacts/exp-01/new-review-bundle
```

Gunakan checkout/source binding yang sama dengan plan. Direktori/berkas target
harus baru; ekspor tidak menimpa arsip atau rating. Token service sementara tidak
disimpan. Sumber `.env` tidak diubah oleh launcher. Checks proyek, termasuk
typecheck/lint, lulus sampai `format:check`; `npm run check` keseluruhan berhenti
pada format berkas Modernize ignored yang sudah bermasalah sebelum task ini.
Unit penuh/build tidak dijalankan oleh command tersebut setelah format gagal;
`npm run build` dijalankan terpisah dan lulus. Sebelas test runner diulang pada
source final dan semuanya lulus. Script analisis diperiksa dengan
`tsc --noEmit --project research/experiments/exp-01-v1/tsconfig.json` dan lulus;
verifikasi perubahan menggunakan test runner/dataset, validasi paket aktual,
typecheck khusus script analisis serta uji config mismatch/resume. Tidak ada klaim
semua checks proyek hijau.

Setelah pengguna menyunting `analyze.ts` dan `exp01-local.ts` pada 9 Desember 2026,
checksum source terbaru dicatat pada `publicFiles` manifest EXP-01. Bagian
`sourceChecksumRefresh` mempertahankan hash source historis. Plan, persetujuan,
hasil analisis dan log pilot tetap merekam eksekusi sebelumnya; pilot maupun
analisis tidak dijalankan ulang saat pembaruan checksum. Source launcher terbaru
tidak cocok dengan binding plan historis, sehingga ekspor/analisis melalui runner
tetap memerlukan checkout source yang cocok dengan plan tersebut.
