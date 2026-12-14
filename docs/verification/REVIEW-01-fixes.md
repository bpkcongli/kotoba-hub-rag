# REVIEW-01 — Perbaikan dan verifikasi penutupan

Tanggal: 14 Desember 2026. Status: **DONE**. Scope: R01-01, R01-02 dan R01-03 pada [review awal](evidence/review-01-fixes-20261214/REVIEW-01-final-readiness.md). Dependensi REVIEW-01A, DS-02, EXP-01 dan EVAL-02 telah diterima. Perbaikan ini menyangkut consumer evaluasi dan runner offline; kontrak runtime, dataset, rating, threshold serta hasil penelitian dipertahankan.

## R01-01 — Consumer aktif berikat versi

[Consumer `review-01-consumer-v1`](../../research/evaluation/review-01-consumer-v1/manifest.json) mengikat empat manifest/freeze historis pada hash aslinya. Setiap amendemen mengikat pasangan hash historis dan hash source consumer. Seluruh entri yang tidak diamendemen tetap diperiksa. Consumer juga memverifikasi source, snapshot dan audit yang diikat. Tidak ada whitelist path yang menerima sembarang perubahan source.

[Audit source](../../research/evaluation/review-01-consumer-v1/source-audit.json) menyimpan baseline source sebelum perbaikan, source historis yang berhasil ditemukan dan diff. Tiga drift binding aktif telah ditelusuri:

- Manifest DS-01 v4 hanya berubah pada dua checksum tooling: test dataset dan salinan verifier historis. Input, label, reference dan qrels tetap. Verifier dataset serta seluruh binding aktual diperiksa kembali.
- `eslint.config.mjs` menambah scope lint untuk tooling DS-02 v1/v2.
- `package.json` menambah command/check DS-02; dependency, versi dan kontrak evaluator tetap.

EVAL-01, `verifyBindings()` EVAL-02 dan verifier realignment memakai lock consumer tersebut. Planner menambahkan direktori consumer pada source bindings. [Plan baru](evidence/review-01-fixes-20261214/new-plan-final.json) berhasil ditulis dan dimuat ulang: 72 parent, 96 operasi, 280 binding. Plan validation v3 lama tetap identik dan ditolak dengan pesan `Plan/binding berubah; buat run/cohort baru`. Artefak lama direplay lewat jalur offline; tidak ada migrasi checkpoint atau dispatch ulang.

## R01-02 — Replay lengkap cohort frozen

Source enam tooling/test persiapan v2 dan workflow yang diikat freeze tidak tersedia pada hash historisnya di histori Git yang diperiksa. Snapshot source sebelum perbaikan disimpan; ketidaktersediaan source lama dicatat, tanpa klaim kesetaraan semantik umum terhadap source yang hilang. Enam hash tooling yang diamati saat freeze cocok dengan baseline sebelum perbaikan. Lock consumer baru menetapkan versi yang benar-benar diuji.

`loadV2()` memverifikasi lock sebelum mencatat drift historis. `verifyFrozenV2()` memverifikasi manifest frozen asli melalui amendemen eksplisit, lalu membentuk ulang rating dari working sheet dan keputusan manusia, termasuk normalisasi 96 notes null ke string kosong. Rating sumber, provenance dan rating frozen harus identik. Freeze baru mengikat 15 berkas wajib melalui daftar bersama writer/verifier; entri wajib yang hilang atau hash yang berubah ditolak. [Roundtrip freeze baru](evidence/review-01-fixes-20261214/new-freeze.json) juga lulus pada direktori sementara yang kemudian dibersihkan, dengan 87 assessment manusia dan tanpa mengubah freeze historis.

[Replay lengkap](evidence/review-01-fixes-20261214/v2-full-replay-closure.json) menjalankan rantai berikut tanpa model: source packet dan overlay → audit pewarisan → working rating/signoff → frozen rating → request/prompt ekspor → 87 sesi mentah → strict import → paired units → analisis. Setiap sesi diperiksa terhadap checkpoint, ledger, response/event/stderr, hash request/prompt, waktu sesudah freeze, ID unik serta nol retry/tool/error. Usage/cost provider tetap null; usage yang teramati pada event dipertahankan sebagai observasi terpisah.

Seluruh `judge-import.json` dan `paired-units.json` identik. Seluruh field analisis identik kecuali timestamp replay `recordedAt`: ICC(A,1) Q 0,8651188281409237, CI95% [0,7607678130144411; 0,9401618730123459], 45 pasangan/15 kasus lengkap. Satu assessment invalid dan sembilan expected rejection tetap. Ini membuktikan reproduksi cohort frozen dengan consumer baru, bukan validasi semantik manusia baru atau kesetaraan seluruh kemungkinan input terhadap source historis yang tidak tersedia.

## R01-03 — Audit closure baru

[Dokumen closure EVAL-02](../research/EVAL-02-closure.md) kini merujuk [audit 14 Desember](../../research/evaluation/eval-02-closure-audit-20261214/verification.json). Bukti 13 Desember yang hilang tidak dibuat ulang sebagai hasil command historis. Audit baru memeriksa status acceptance, 20 binding closure (19 identik dan satu workflow diselesaikan melalui baseline/consumer/replay), tujuh binding acceptance, angka hasil, seluruh tautan lokal serta sampling 360 parent/480 child pada dataset aktual. Jadwal diregenerasi dari seed dan dibandingkan dengan 36 strata serta seluruh 120 kasus.

## Verifikasi dan batas

[Bukti terstruktur](REVIEW-01-fixes-verification.json) memuat command, hasil dan hash log. Pemeriksaan akhir memakai Node 24.22.1/npm 11.19.1; pin Node 24.22.3 belum diuji. Shell awal memakai Node 20.20.0; hasil utama memakai pengulangan eksplisit Node 24. Tidak ada dependency atau konfigurasi package yang diubah.

| Pemeriksaan                                                              | Hasil                                                                                                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Unit suite dengan provider mock dan fixture loopback/child process lokal | 1.054 lulus, nol gagal/skipped/cancelled; mencakup 32 test yang semula tertahan dan tiga test baru.                                                          |
| Verifier EVAL-01/EVAL-02/EXP-00, plan baru dan frozen v2                 | Lulus.                                                                                                                                                       |
| Replay lengkap v2, termasuk bootstrap 10.000 dengan seed semula          | Impor, paired units dan analisis identik sesuai batas di atas.                                                                                               |
| DS-02 v2                                                                 | Lulus, 120 kasus, 322 binding, 120 approval.                                                                                                                 |
| Kontrak/OpenAPI, architecture, typecheck, lint dan build                 | Lulus.                                                                                                                                                       |
| Formatter berkas perubahan                                               | Lulus terarah.                                                                                                                                               |
| `npm run format:check` global                                            | Masih gagal pada `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`, sama dengan review awal; berkas tersebut tidak disentuh.             |
| `npm run check` global                                                   | Masih berhenti di verifier DS-02 v1 historis (`quota-decision.json` stale). Tidak diklaim lulus; verifier v2 dan pemeriksaan sesudahnya dijalankan terpisah. |
| Preservasi histori                                                       | 5.295 berkas research serta artefak evaluasi/pilot lama identik, nol mismatch.                                                                               |

Review statis terpisah atas patch yang dikirim tidak menyisakan temuan terkonfirmasi; pertanyaan kelengkapan binding freeze baru ditindaklanjuti dengan daftar wajib dan regresi penghilangan entri. Subagent tidak memiliki akses filesystem/shell pada sesi ini, sehingga review tersebut tidak diklaim sebagai inspeksi diff atau test independen. Seluruh command dijalankan agent utama. Dokumen TA dan perubahan pengguna yang sudah ada dipertahankan.

Tidak ada inference baru, eksperimen utama, deployment, indexing atau mutasi database. Gate EXP-02 pada [laporan readiness](REVIEW-01-final-readiness.md#handoff-sebelum-exp-02) tetap: estimand/primary eligibility dan dependensi family, preregistrasi statistik, perlakuan komponen judge/manual fallback, consumer main DS-02, konfigurasi/model revision, accounting serta otorisasi scope/budget. REVIEW-01 tidak membekukan penelitian atau mengizinkan main run.

## Reproduksi offline

Gunakan Node 24 yang tersedia di environment proyek. Jalankan:

```sh
node --import tsx tools/eval-01/verify.mjs
npm run eval02:verify
npm run exp:verify
node --import tsx tools/review-01/plan-check.mjs /tmp/review01-new-plan-final.json
node --import tsx tools/eval-02/replay-v2.ts /tmp/review01-v2-replay.json
node --import tsx --test --test-concurrency=4 'tests/unit/**/*.test.ts'
node --import tsx tools/review-01/closure-audit.mjs /tmp/review01-closure-audit.json
```

Berkas output harus baru; writer bukti menolak overwrite. Audit closure memerlukan log unit dan bukti replay final pada path yang dicatat di repository. Fixture unit memerlukan izin loopback/child process lokal. Script replay tidak mengimpor launcher sesi model.
