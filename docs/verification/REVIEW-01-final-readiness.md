# REVIEW-01 — Review akhir sebelum freeze

Tanggal review dan penutupan: 14 Desember 2026. Commit review awal: `01ad22b544f03ba8a66e09232ce00ed9c32abbef`. Status terkini: **DONE**. Ketiga temuan di bawah telah ditutup melalui [perbaikan dan verifikasi](REVIEW-01-fixes.md), dengan 1.054 test lulus serta replay lengkap cohort frozen identik. [Bukti terkini](REVIEW-01-fixes-verification.json) mengikat source consumer dan hasil pemeriksaan. [Snapshot review awal](evidence/review-01-fixes-20261214/REVIEW-01-final-readiness.md) mempertahankan kondisi REQUIRES_CHANGES sebelum perbaikan. Bagian temuan dan hasil review awal berikut adalah riwayat; handoff EXP-02 tetap berlaku.

Scope mencakup kontrak dan isolasi tiga mode, DS-02 yang telah diterima, instrumen EVAL-02 v2, pilot kalibrasi router v3, accounting dan handoff EXP-02. Dependensi REVIEW-01A, DS-02, EXP-01 beserta tindak lanjut F1–F4, serta EVAL-02 sudah memiliki deliverable/acceptance yang diperiksa. Penutupan dependensi tidak otomatis membuktikan semua consumer dapat berjalan pada checkout saat ini.

Implementasi, dataset, rating, prompt, threshold, manifest aktif dan artefak historis tidak diperbaiki dalam review ini. Perubahan terbatas pada laporan, skrip/log bukti review dan catatan task. Review teknis dibantu tiga subagent read-only; ini bukan validasi manusia independen baru, izin inference, atau keputusan freeze.

## Temuan review awal yang telah ditutup

### R01-01 — P1: binding aktif memblokir evaluator dan runner

Status terkini: **CLOSED**, lihat [bukti perbaikan](REVIEW-01-fixes.md).

Lokasi: `research/evaluation/eval-01-v1/manifest.json:27`, `research/evaluation/eval-02-v1/manifest.json:28–29`, `tools/eval-01/verify.mjs:14` dan `tools/eval-02/package.ts:34–40`.

Ada tiga binding aktif yang tidak cocok dengan berkas aktual:

| Manifest consumer   | Berkas                                     | SHA-256 terikat                                                    | SHA-256 aktual                                                     |
| ------------------- | ------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| EVAL-01             | `research/datasets/ds-01-v4/manifest.json` | `ef45f0b2fe100c7d945bb37b9e962ab44f72c78567edf87405139a38421fc15c` | `3b854a4c973a77bd6ce9a81b2605aaa35aad6ce61f5d9916c25089b2713f68d7` |
| EVAL-02 consumer v1 | `eslint.config.mjs`                        | `ddb0e713394c37a624d610b9a8a98f9c89eb8a01612305a211d124d6a00cdc86` | `ee4f63504e6637a5ca9db6257a596dc4e3535b87b0d0e20b61bbdbc7f319c972` |
| EVAL-02 consumer v1 | `package.json`                             | `a806e4314e28c7d664c04f2a1039cc62f3d1707a103088f4e824833717c68fe8` | `e6f568b5aa4dddc83d935b0a1aab6386e80b346e22eacf71b1395d2a9f2498db` |

Berkas terlacak bersih pada awal review; mismatch sudah terdapat pada commit yang diperiksa. Dokumen pengguna yang tidak terlacak, termasuk draf TA, tidak diubah. Manifest DS-01 sendiri cocok pada seluruh 49 binding dan manifest DS-02 cocok pada 322 binding. Temuan ini berada pada referensi consumer, bukan bukti kerusakan isi dataset.

Reproduksi aktual:

```sh
node --import tsx tools/eval-01/verify.mjs
# EVAL-01 binding changed: research/datasets/ds-01-v4/manifest.json
npm run eval02:verify
npm run exp:verify
# Binding EVAL-02 berubah: eslint.config.mjs
```

`createPilotPlan()` memanggil verifier tersebut pada `tools/exp-00/plan.ts:167`; `loadPlan()` membangun ulang plan melalui jalur yang sama pada baris 293. Akibatnya plan/run/resume/export saat ini tertahan sebelum pemrosesan run. Pemanggilan read-only `loadPlan('artifacts/exp-01-f4/v3-validation-20261212-01')` juga berhenti pada binding itu. Sebanyak 24 kegagalan unit, termasuk ketujuh test harness, memiliki penyebab sama. Verifikasi instrumen v2 turut bergantung pada consumer ini meskipun konfigurasi judge yang dipilih sudah v2.

Handoff writer: audit perubahan berkas terhadap versi yang diikat, pertahankan manifest/plan historis, lalu buat binding consumer aktif yang konsisten. Ulangi verifier EVAL-01/EVAL-02/EXP-00, test yang tertahan dan pembuatan plan baru. Jangan menghapus guard atau menimpa plan lama agar memakai source berbeda. Metadata historical plan dapat tetap memerlukan jalur replay berikat versi setelah binding aktif diperbaiki.

### R01-02 — P1: jalur penuh verifikasi instrumen v2 masih memakai binding historis yang tidak cocok

Status terkini: **CLOSED**, lihat [bukti perbaikan](REVIEW-01-fixes.md).

Lokasi: `research/evaluation/eval-02-v2/manifest.json:14–26`, `tools/eval-02/realignment.ts:110`, `artifacts/eval-02/eval02b-v2-human-frozen-final-20261213/freeze.json:60`, dan `tools/eval-02/v2-workflow.ts:305–312`.

Manifest persiapan v2 memiliki enam mismatch source/test yang telah dicatat dalam snapshot freeze: `realignment.ts`, `realignment.test.ts`, `rating-impact.ts`, `rating-audit-workspace.ts`, `rating-audit-review.ts`, dan `rating-impact.test.ts`. Delapan test realignment/rating-impact saat ini berhenti pada guard `Binding instrumen v2 berubah: tools/eval-02/realignment.ts`.

Snapshot frozen final juga mengikat `tools/eval-02/v2-workflow.ts` ke `bdfc72f3dea0611e2338be0b000c211899a63b1a40f5f75eec66dc558f205570`, sedangkan source sekarang `ff6ddc23d2e10ae81617d9ccdcdca37aba20fc380b0e7a1c472916059dcd10cb`. Drift source/test pelaksanaan sudah diakui pada [acceptance EVAL-02B](../../research/evaluation/eval-02-v2/acceptance-20261213/decision.json); penerimaan tersebut tidak menyatakan source berbeda ekuivalen.

Reproduksi [eval-replay.mts](evidence/review-01-20261214/eval-replay.mts) memanggil `verifyFrozenV2()` pada snapshot final. Pemanggilan berhenti lebih dahulu pada R01-01 melalui `loadV2()`. Sekalipun binding aktif tersebut diselaraskan, pemeriksaan `freeze.files` pada baris 312 masih akan menolak checksum workflow yang berbeda. Tidak ada guard yang dilewati dalam review ini.

Sebaliknya, replay numerik langsung terhadap paired units frozen dengan seed semula dan 10.000 bootstrap menghasilkan `parentQ`, `groups`, `differences`, `subgroups` serta `disagreementSummary` **identik**. Semua 20 binding catatan closure dan tujuh binding acceptance cocok. Hasil ini mendukung integritas angka yang diterima, tetapi tidak membuktikan ulang rantai packet → rating frozen → session/import → analisis memakai consumer sekarang.

Handoff writer: sediakan jalur reproduksi yang memakai source snapshot, atau consumer versi baru dengan audit perbedaan dan bukti replay seluruh rantai. Simpan freeze, instrumen persiapan, rating dan hasil lama utuh. Binding baru harus menerangkan ekuivalensi atau penyimpangan yang ditemukan; memperbarui checksum historis saja bukan penyelesaian. Verifikasi harus melewati pemeriksaan frozen dan test realignment/rating-impact tanpa menurunkan pengaman.

### R01-03 — P2: berkas bukti verifikasi closure yang diklaim tidak tersedia

Status terkini: **CLOSED**, lihat [bukti perbaikan](REVIEW-01-fixes.md).

Lokasi: `docs/research/EVAL-02-closure.md:100–103`. Laporan merujuk `research/evaluation/eval-02-closure-20261213/verification.json` dan menyatakan berkas itu memuat pemeriksaan status, binding, angka, tautan, sampling dan test penutupan. Direktori tersebut hanya berisi `closure.json`; pembacaan path menghasilkan `ENOENT`.

Bukti kalibrasi EVAL-02B yang tersedia memiliki scope berbeda. Writer perlu memulihkan bukti penutupan yang benar-benar pernah dicatat atau menerbitkan audit baru bertanggal aktual dan menyelaraskan klaim/tautannya. Jangan mengarang hasil command historis. Temuan ini tidak membatalkan acceptance numerik yang sudah berhasil direplay.

## Hasil yang berhasil diperiksa

| Area                      | Bukti dan batas kesimpulan                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kontrak dan mode          | `src/modules/rag/infrastructure/di/index.ts:196–240` merangkai instance/config bersama; `generation/input.ts:6–31` memakai allowlist. Probe murni 16 fixture × tiga mode memakai evidence kosong identik, menerima serializer dan initial plan kedua mode RAG yang identik, serta menolak field `expected_route`; probe ini tidak menguji retrieval rubric produksi. Label, mode/experiment dan metadata tidak menjadi input generator. Tidak ada defect tambahan terkonfirmasi. |
| Filter dan batas adaptive | `application/pipelines/adaptive.ts:84–109` mempertahankan filter, configuration hash, fingerprint dan profile pada stage kedua. Scope evaluate tetap skill soal tunggal. Shared grading dan domain checks normalize/recommend diperiksa; test runtime yang memerlukan socket berhasil berjalan setelah pembatas sandbox dilepas.                                                                                                                                                 |
| Dataset utama             | DS-02 DONE melalui [acceptance 14 Desember](../../research/datasets/ds-02-v2/acceptance-20261214/decision.json). Verifier v2 lulus: 120 kasus/160 operasi, 6.347 judgment, 2.400 validasi internal/HTTP, 322 binding serta 120 approval. Kuota, family, split dan desain ekstrem sudah diterima peneliti; review ini tidak membuka kembali keputusan itu.                                                                                                                        |
| Sampling main             | Jadwal aktual DS-02 terikat hash dataset, 360 parent/480 child pada 36 strata, seed/ID/repetition tetap. Ini jadwal sebelum main, belum rating keluaran. Pernyataan jadwal belum tersedia pada dokumen EVAL-02 tanggal 13 Desember merupakan histori sebelum DS-02 ditutup tanggal 14 Desember.                                                                                                                                                                                  |
| Pilot router terbaru      | Replay assertion F4 v3 lulus pada kedua cohort: 29 pasangan initial retrieval/context identik per cohort, 17 DEEP dengan rerank mapping per cohort, 192 dispatch dan 418 attempt unik secara keseluruhan, nol retry. Failure discovery `pilot-007:SINGLE_STAGE:1/generate` tetap `SOURCE_LANGUAGE_INVALID`; tidak diganti hasil sukses. Ini bukti pilot, bukan hasil 1.800 main outcomes.                                                                                        |
| Accounting pilot          | Seluruh checksum ekspor kedua cohort cocok. Agregasi ulang raw accounting mempertahankan 209 call/attempt unik per cohort, subtotal USD 0,51596929 + 0,31747918 = 0,83344847; total online lengkap tetap null karena HF/hosting tidak diketahui. Tidak ditemukan double-count atau penggantian unknown menjadi nol pada jalur yang diperiksa.                                                                                                                                    |
| Judge                     | Instrumen terpilih `eval-02-v2`, Codex GPT-6.1 Sol, reasoning medium, diterima untuk kalibrasi pilot. Replay ICC(A,1) Q = 0,8651188281; CI95% [0,7607678130; 0,9401618730], dari 45 pasangan/15 kasus lengkap. Keberhasilan replay angka tidak menutup R01-02.                                                                                                                                                                                                                   |

## Handoff sebelum EXP-02

Hal berikut merupakan keputusan/pekerjaan freeze yang sudah didelegasikan, bukan defect baru pada penerimaan DS-02 atau EVAL-02:

| Gate                     | Keputusan atau bukti yang masih perlu dikunci                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Populasi dan family      | Daftar primary-eligible/estimand serta penanganan dependensi 45 tuple family/11 kelompok lesson. Persetujuan mempertahankan dataset tidak membuktikan 120 unit pedagogis independen. Onboarding Q tetap null tanpa reweight; lima repetition diringkas per kasus.                                                                                                                                           |
| Statistik                | Asumsi paired differences, symmetry/ties/zeros/data degenerat, pilihan exact/permutation/sensitivitas, family tiga hipotesis/Holm dan padanan effect nonparametrik. Rank-biserial 0,30 tidak otomatis ekuivalen dengan d_z 0,30. Keputusan sebelum outcomes main.                                                                                                                                           |
| Kelayakan komponen judge | Q lolos ambang pilot, tetapi enam dari 15 ICC komponen terdefinisi masih di bawah 0,75, serta 13 kelompok NE/N/A dan enam CI ditahan. Penerimaan Q tidak mengesahkan semua skor komponen atau kriteria kritis.                                                                                                                                                                                              |
| Fallback manual          | Tetapkan perlakuan skor yang belum didukung. Jika manual dipilih, ukur waktu aktif dan pastikan kapasitas seluruh output terkait; maksimum 1.800 parent/2.400 child. Sampel 360 parent bukan pengganti penilaian seluruh skor judge yang tidak memadai. Tanpa bukti yang cukup, klaim terkait tetap NE; main tidak dipakai untuk retuning judge.                                                            |
| Consumer main            | Loader/CLI yang tersedia masih memakai pilot DS-01 v4 dan workflow v2 eksplisit; jangan menganggap default v1 otomatis menjadi instrumen v2 atau jadwal main. Integrasikan DS-02, approval qrels, sampling dan instrumen terpilih pada consumer/manifest main berikat versi. Flag final retrieval yang masih false bukan defect penutupan dataset.                                                          |
| Config runtime           | Adopsi eksplisit kandidat router `v3-support-1-signals-1` yang diterima; default v1/PROVISIONAL bukan bukti kandidat tersebut sedang dipakai. Pin model/prompt/schema, corpus/index/query compatibility, provider endpoint/revision, retry/deadline, cache/warmup dan harga. Unknown model revision tetap gate freeze; penerimaan fingerprint index sebelumnya tidak otomatis menjadi attestation revision. |
| Biaya dan otorisasi      | HF/hosting/judge cost yang tidak teramati tetap null beserta coverage. Manifest immutable, service/image/config aktual serta scope/budget main memerlukan persetujuan tersendiri. Tidak ada izin main dari review ini.                                                                                                                                                                                      |

Enam ICC rendah adalah generate target-skill adherence 0,587629; difficulty fit 0,600000; response relevancy mendekati nol; profile alignment 0,361702; syllabus compliance mendekati nol; serta evaluate faithfulness 0,501460. Tiga menyangkut komponen primer. Ketiadaan varians pada kelompok lain tidak boleh dilaporkan sebagai ICC sempurna. Batas post-disclosure recalibration v1 dan potensi pengungkapan mode melalui gaya/evidence tetap dicatat.

## Verifikasi aktual pada review awal

[Bukti terstruktur](REVIEW-01-verification.json) memuat command, hasil dan checksum log. Toolchain aktual Node 24.22.1; pin Node 24.22.3 belum diuji. Pemeriksaan source tidak mengubah dependency atau konfigurasi proyek.

| Pemeriksaan                                                     | Hasil                                                                                                                                                                                                                                        |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit suite, concurrency 4, izin fixture loopback/child process  | 1.051 test: 1.019 lulus, 32 gagal, nol skipped/cancelled. Sebanyak 24 berhenti pada binding aktif EVAL-02 dan delapan pada binding realignment v2. [Rincian](evidence/review-01-20261214/unit-failures.json).                                |
| Suite awal dalam sandbox                                        | Terbatas: 66 berkas, 48 lulus/18 gagal; beberapa fixture ditolak EPERM. Hasil utama memakai pengulangan di atas, bukan menyebut kegagalan lingkungan sebagai defect runtime.                                                                 |
| `npm run ds02:v2:check`                                         | Lulus seluruh pemeriksaan dataset/acceptance.                                                                                                                                                                                                |
| EVAL-01 verifier, `npm run eval02:verify`, `npm run exp:verify` | Gagal pada R01-01; tidak melewati guard.                                                                                                                                                                                                     |
| `npm run check`                                                 | Gagal lebih awal pada checker DS-02 v1, `quota-decision.json` stale. Ini batas manifest historis v1 yang sudah didokumentasikan; verifier v2 dijalankan terpisah dan lulus. Tahap setelah kegagalan tidak diklaim lulus oleh command global. |
| Kontrak/OpenAPI, architecture boundary, typecheck, lint, build  | Lulus saat dijalankan terpisah.                                                                                                                                                                                                              |
| `npm run format:check`                                          | Gagal pada `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` yang sudah ada. Tidak diformat ulang dalam review ini; formatter runtime mengecualikan dokumentasi/bukti. Berkas laporan baru diperiksa terpisah.           |
| Audit hash serta replay pilot/accounting dan angka ICC          | Selesai; mismatch consumer/history dan missing closure evidence dilaporkan secara eksplisit. Exit0 skrip audit berarti pencatatan audit selesai, bukan seluruh binding/frozen PASS.                                                          |

Tidak ada provider inference baru, main run, deployment, indexing atau mutasi database/aplikasi. Test memakai provider fixture. Qdrant produksi dan served model/revision tidak diprobe ulang; bukti retrieval nyata berasal dari artefak pilot yang direplay. Review tidak membuktikan kualitas semantik main, kekebalan model terhadap seluruh injection, atau kapasitas deployment sesungguhnya.

## Penutupan REVIEW-01

R01-01, R01-02 dan R01-03 ditutup melalui consumer berikat versi, replay seluruh rantai frozen dan audit closure baru. Verifier EVAL-01/EVAL-02/EXP-00 serta plan baru lulus; seluruh 32 test yang tertahan kini tercakup dalam suite 1.054 test lulus. Kontrak, architecture, typecheck, lint dan build lulus; formatter berkas perubahan lulus. Keterbatasan command global yang sudah ada tetap dicatat pada [laporan perbaikan](REVIEW-01-fixes.md). Dataset, rating, hasil dan manifest historis dipertahankan.

Checklist REVIEW-01 ditutup. EXP-02 tetap harus mengunci keputusan pada tabel handoff dan manifest freeze. Penutupan review ini tidak memberikan izin paid main execution atau menyatakan seluruh source historis yang tidak tersedia ekuivalen secara semantik.
