# EXP-02: persiapan freeze dan gate yang masih terbuka

Tanggal: 14 Desember 2026. Status: **IN_PROGRESS / PREPARED_NOT_FROZEN**.
Dependensi EXP-01/EXP01-F1-F4, DS-02, EVAL-02 dan REVIEW-01 tercatat selesai.
EXP-02 belum memenuhi acceptance karena keputusan analisis, identitas revision,
consumer main, konfigurasi final dan otorisasi masih terbuka. Tidak ada main run,
inference, indexing, deployment atau mutasi database pada pekerjaan ini.

## Artefak yang tersedia

[Kandidat manifest](../../research/experiments/exp-02-v1/candidate/manifest.json)
mengikat source runtime, prompt/schema, kontrak, dependency lock, harga,
corpus/chunking/index, dataset/review, instrumen judge v2, bukti pilot dan
consumer baru melalui SHA-256. Commit Git dicatat terpisah; hash konten working
tree adalah acuan kandidat, bukan klaim release bersih. Artefak historis tidak
ditulis ulang agar cocok dengan consumer baru.

[Jadwal main](../../research/experiments/exp-02-v1/candidate/schedule.json)
dibentuk dari DS-02 v2 yang sudah disetujui, bukan fixture atau loader pilot:
120 kasus, lima repetition, tiga mode, 1.800 parent dan 2.400 operasi.
Enam urutan mode masing-masing muncul dalam 100 blok case x repetition.
Request ID deterministik mengikat run/case/mode/repetition/operation; run baru
mendapat ID berbeda. Materialisasi hanya mengambil operasi dan payload runtime,
mengganti request ID, dan mempertahankan input tetap kedua child onboarding.
Reference, qrels, route dan label complexity tidak ditambahkan ke payload.

[Populasi dan sampling](../../research/experiments/exp-02-v1/candidate/populations.json)
memuat kandidat 80 ID eligible Q, 40 onboarding Q null, 45 family, pemetaan 11
komponen lesson terhubung, serta review 360 parent/480 child. Sampling diregenerasi
dengan seed yang sudah disepakati dan harus identik dengan jadwal DS-02.
Daftar pasangan observed tetap null karena main belum dijalankan.

[Kandidat analisis](EXP-02-analysis-plan.md) dan
[JSON analisis](../../research/experiments/exp-02-v1/analysis-plan.json)
menetapkan usulan estimand, aturan missing, family Holm, diagnostik/uji/effect,
CI dengan resampling lesson, endpoint nDCG@5, batas operasional, serta penggunaan
judge/manual. Status tetap PENDING_RESEARCHER_APPROVAL. Aturan baru tidak
dinyatakan sebagai keputusan peneliti dan belum menjadi implementasi numerik
yang terverifikasi untuk main.

## Delapan gate RES-01

| Gate       | Status                        | Bukti atau pekerjaan tersisa                                                                                                                                                                                                                                          |
| ---------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-DATA     | PASS untuk acceptance dataset | Schema dan seluruh binding DS-02 diperiksa; hash dataset/review cocok dengan acceptance; 120 approval ground truth/qrels/split, persetujuan family dan kuota tersedia. Populasi inferensial tetap G-RUBRIC/G-ANALYSIS.                                                |
| G-PROVIDER | PENDING                       | Manifest HF/index tetap memuat served model/tokenizer/processing revision null. Revision Hub kandidat tidak membuktikan revision yang melayani index/query. Region/retention/billing unknown dicatat. Identitas generator/judge juga belum diverifikasi untuk freeze. |
| G-RUBRIC   | PENDING                       | Persetujuan estimand 80 kasus Q dan batas generalisasi diperlukan. Q onboarding null tanpa reweight mengikuti keputusan lama, bukan defect yang diperbaiki dengan bobot baru.                                                                                         |
| G-JUDGE    | PENDING                       | Q pilot diterima; enam komponen ICC rendah dan 13 kelompok NE/N/A perlu policy main. Usulan manual seluruh output terkait atau NE belum disahkan; waktu aktif/kapasitas manual belum tersedia.                                                                        |
| G-PILOT    | PENDING untuk binding main    | Policy `v3-support-1-signals-1` sudah diterima pilot. Snapshot config validation diperiksa beserta binding-nya; effective main config belum dibentuk dan didry-run.                                                                                                   |
| G-ANALYSIS | PENDING                       | Pilihan analisis atas dependensi 45 family/11 komponen lesson, estimand, diagnostik/effect/CI memerlukan sign-off. Perhitungan numerik dan consumer statistik main belum diverifikasi.                                                                                |
| G-RUNTIME  | PENDING untuk main            | REVIEW-01 selesai untuk scope-nya. Consumer baru hanya membentuk artefak offline; runner/evaluator main v2, terminal closure/replay/reconciliation dan konfigurasi environment main memerlukan dry-run. Node teramati 24.22.1 berbeda dari pin 24.22.3.               |
| G-FREEZE   | PENDING                       | Manifest release immutable, cohort, sign-off peneliti dan scope/budget main berbayar belum tersedia. Persetujuan pilot/INF-01/DS-02 tidak mencakupnya.                                                                                                                |

[gates.json](../../research/experiments/exp-02-v1/candidate/gates.json)
menyimpan hasil yang sama dalam bentuk terstruktur. PENDING bukan failure
eksperimen. Kandidat ini memiliki `experimentFrozen=false`,
`mainExecutionAuthorized=false`, `paidExecutionAuthorized=false` dan
`executable=false`. Field effective main config, sign-off dan budget tetap null.
Command `freeze-check` memverifikasi integritas lalu menolak kandidat dengan
exit nonzero. Format kandidat memang belum menyediakan finalizer freeze atau
jalur dispatch, dan bukan guard yang sudah dipasang pada runner main.

## Konfigurasi dan biaya

Policy hasil pilot disalin sebagai kandidat, tanpa mengubah default runtime
PROVISIONAL. Kontrol kandidat: DENSE, sparse OFF/tanpa fusion, top-k 5, candidate
limit 20, context evidence cap 8.192, rerank pool 10, maksimal dua retrieval
stage, rewrite OFF, provider/schema/HTTP retry nol, model-call cap 72, deadline
120.000 ms, concurrency satu, warmup NONE, response/query cache OFF dan provider
cache managed/teramati di usage. Ini mengikuti snapshot validation; konfigurasi
main efektif belum disahkan. Perubahan selanjutnya memakai kandidat versi baru.

Harga OBS-02 diikat dengan checksum. Harga exact HF, total online cost dan
alokasi hosting final tetap unknown/null; known subtotal tidak menjadi complete
cost. Indeks dokumen dan judge terpisah dari online. Tidak ada angka budget
yang disimpulkan dari biaya pilot. Unknown cost dapat membuat ceiling biaya
TA tidak evaluable, meskipun keterbatasan billing diterima untuk task INF-01.

Acceptance promosi index 30 November menerima asumsi revision untuk promosi
alias, dengan revision tetap null. Itu tidak menghapus aturan RES-01/EXP-02
bahwa identitas revision yang belum terverifikasi memblokir freeze. Jika
peneliti ingin menerima keterbatasan tersebut untuk penelitian, diperlukan
amendemen protokol eksplisit beserta dampaknya pada reproducibility dan laporan.
Pekerjaan ini tidak mengarang konfirmasi provider atau menerapkan pengecualian.

## Reproduksi dan verifikasi

Gunakan Node 24. Seluruh command berjalan offline; tidak memerlukan `.env`
atau token. Direktori output `prepare` harus baru dan parent-nya sudah ada:

```sh
node --import tsx tools/exp-02/cli.ts prepare /tmp/exp02-new-candidate
node --import tsx tools/exp-02/cli.ts verify /tmp/exp02-new-candidate
node --import tsx tools/exp-02/cli.ts freeze-check /tmp/exp02-new-candidate
node --import tsx --test --test-isolation=none tools/exp-02/prepare.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-02/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-02/eslint.config.mjs tools/exp-02/*.ts
```

`verify` membentuk ulang kandidat dari source yang diikat dan membandingkan
seluruh artefak; penghilangan binding, perubahan jadwal, serta flag freeze/izin
yang dipalsukan ditolak. Penulisan kandidat menolak overwrite. Versi Node,
commit atau hash source yang berubah memerlukan kandidat baru. Kandidat yang
lulus pemeriksaan integritas tetap tidak memenuhi gate freeze.

Hasil command aktual beserta hash log dicatat pada
[EXP-02-verification.json](EXP-02-verification.json). Unit test menguji data
DS-02 aktual, keseimbangan jadwal, keunikan ID, preservasi payload, kuota,
komponen lesson, sampling, refusal overwrite/tampering dan penolakan freeze.
Pemeriksaan numerik statistik, semantic quality main, provider revision dan
paid budget tidak dibuktikan oleh test ini. Check global yang sudah gagal pada
binding historis DS-02 v1 dan formatter berkas modernize tetap di luar scope;
tidak dilaporkan sebagai lulus.

Dua subagent ditugaskan untuk rancangan/audit, tetapi melaporkan tidak mendapat
tool filesystem/shell. Tidak ada hasil mereka yang dipakai sebagai bukti review
independen. Seluruh inspeksi berkas dan command pada laporan ini dijalankan oleh
agent utama. DOCX TA, transkrip dan `docs/thesis/` yang sudah ada dipertahankan.

## Keputusan peneliti berikutnya

Tinjau rancangan estimand dan analisis pada dokumen terkait, lalu putuskan
perlakuan dependensi serta komponen judge/manual. Sesudah keputusan tersebut,
consumer/dry-run main dan preregistrasi numerik dapat diselesaikan. Bukti model
revision atau amendemen eksplisit, konfigurasi environment, sign-off manifest
serta scope/budget main harus tersedia sebelum EXP-02 dapat dicentang selesai.
EXP-03 tetap belum diotorisasi.
