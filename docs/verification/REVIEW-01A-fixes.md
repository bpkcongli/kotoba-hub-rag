# REVIEW-01A — Penutupan temuan binding dan parent ID

Tanggal: 9 Desember 2026. Status: **dua blocker teknis ditutup dan diverifikasi**. Pengguna mengotorisasi perbaikan binding manifest stale dan parent ID yang tidak kompatibel setelah [review awal](REVIEW-01A-pilot-readiness.md). Review awal beserta log kegagalannya tetap menjadi snapshot commit `94e1b30`; dokumen ini mencatat hasil perbaikan pada working tree berikutnya. Tidak ada paid pilot atau deployment.

## R01A-01 — Binding manifest

[Audit perbaikan](REVIEW-01A-binding-repair.json) mencatat delapan perubahan checksum terarah: dua pada manifest DS-01 v3, satu binding turunannya pada EVAL-01, dan lima pada EVAL-02. Seluruh 131 binding file dalam tiga manifest aktif serta 10 binding instrumen pada protocol kini cocok dengan berkas aktual. Inventaris file dan metadata manifest tidak berubah.

Tiga berkas yang sebelumnya stale telah dibaca bersama diff commit EXP-00: `tools/ds-01/dataset.mjs`, `tools/ds-01/dataset.test.mjs`, dan `tests/unit/evaluation/calibration.test.ts`. Isinya sesuai amendemen corpus v3 yang telah disetujui: path dataset, pemeriksaan kesamaan corpus, test pelestarian kasus dan evaluator, serta pemeriksaan report CLI. Ketiganya tidak diedit dalam repair ini. Byte lama yang tidak cocok dengan checksum tidak tersedia; audit tidak mengklaim pembuktian kriptografis bahwa drift hanya akibat formatting.

`protocol.json` tetap byte-identik. Dataset, label, reference, qrels, profil, rubric, review dan approval tidak berubah. Verifier integritas tetap aktif; bukti historis dan dataset v2 tidak ditimpa. Snapshot manifest sebelum repair disimpan pada `evidence/review-01a-fix-20261209/bindings-before.json`.

## R01A-02 — Identitas parent dan consumer accounting

Planner `tools/exp-00/plan.ts` kini menghasilkan `case:mode:repetition`, misalnya `pilot-001:LLM_ONLY:1`. Format ini sesuai schema accounting OBS-02. Parent outcomes dan accounting memakai identitas yang sama tanpa pemetaan tambahan. Schema OBS-02, exporter dan consumer EVAL-01 tidak diubah.

Slot ID serta request UUID diturunkan dari parent ID, sehingga plan baru memperoleh identitas request baru. Semua plan lama, termasuk plan offline DS-01 v3, ditolak oleh pemeriksaan source binding. Jangan mengganti separator dalam checkpoint lama, memakai ulang approval atau memigrasikan run di tempat. Gunakan direktori/run baru dan pertahankan versi source/binding lama untuk ekspor historis.

Test harness sekarang memanggil `aggregateAccounting(exported.accounting)` dan `evaluateOperations(exported.parents, exported.accounting)`. Fixture lengkap mencakup 72 parent/96 operasi, dua child onboarding, child sukses dengan transcript, expected rejection tanpa model call, failure serta timeout. Test crash dan admission tanpa completion juga mengirim accounting ke kedua consumer, memastikan UNKNOWN/open parent tetap ada dan biaya/token yang tidak diketahui tetap `null`. Raw call count diperiksa sekali. Fixture lengkap tidak mempunyai parent sukses karena pasangan recommend sengaja timeout; tidak ada klaim coverage branch parent-success baru dari fixture tersebut.

`exp:verify` juga menjalankan kedua consumer pada seluruh jadwal yang belum dieksekusi. Sebelum perubahan parent ID, pemeriksaan ini gagal dengan `Input agregasi accounting tidak valid`; setelah perbaikan lulus. Log regresi sebelum perbaikan tetap disimpan.

## Hasil verifikasi

[Bukti penutupan](REVIEW-01A-fixes-verification.json) mencatat hasil, checksum source/manifest dan log pada `docs/verification/evidence/review-01a-fix-20261209/`.

| Pemeriksaan | Hasil |
| --- | --- |
| Suite unit final, concurrency empat | 972/972 lulus, tanpa failure/skipped/cancelled. Termasuk tujuh test harness dengan consumer nyata. |
| Harness terarah | 7/7 lulus. |
| `npm run check` | INF/DATA/DS/EVAL/EXP, kontrak/OpenAPI, boundary, typecheck dan lint lulus; berhenti pada format berkas ignored `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` yang sudah bermasalah sebelum repair. Unit/build tidak dijalankan oleh command ini dan diverifikasi terpisah. |
| Format source yang diubah dan build terpisah | Lulus. |
| Plan CLI baru, load, ekspor offline dan dua consumer | 72 parent/96 NOT_EXECUTED, nol provider call, tanpa approval. Plan lama ditolak. |
| Perbandingan plan lama/baru | Urutan 96 slot, dataset, seed dan controls sama; input domain sama setelah normalisasi request ID. Identitas run/parent/slot/request memakai plan baru. |

Satu invocation check awal menemukan tipe nullable pada assertion test baru; assertion diperbaiki dan seluruh checks terkait serta suite diulang. Log percobaan tetap disimpan. Runtime verifikasi Node 24.22.1/npm 11.19.1; pin Node 24.22.3 belum diuji. Masalah format Modernize tidak diubah dalam scope repair ini.

Dua reviewer subagent memeriksa ulang secara read-only: audit binding mengonfirmasi tepat delapan perubahan dan pelestarian instrumen, sedangkan reviewer harness mengonfirmasi konsistensi ID dan penolakan plan lama. Tidak ada temuan baru pada dua perbaikan tersebut. Ini review teknis berbantuan AI, tanpa validasi ahli/manusia, ICC atau inference provider nyata. Probe kontrak aplikasi dan integrasi Qdrant pada review awal tetap bukti terpisah; keduanya tidak diulang karena repair hanya mengubah tooling eksperimen dan binding.

## Status task dan penggunaan berikutnya

Acceptance teknis REVIEW-01A terpenuhi setelah kedua temuan ditutup dan diperiksa ulang. Plan offline pengganti ada di `artifacts/exp-00/offline-review-01a-fixed-20261209/`, dengan run ID `pilot-review01a-fixed-offline-20261209`. Ini artefak ignored yang belum dieksekusi, bukan konfigurasi pilot berbayar. Plan/bundle lama tidak ditimpa.

Sebelum EXP-01 dieksekusi, operator tetap perlu menetapkan target serta hash konfigurasi efektif server, image/commit, corpus/index/bundle, ledger khusus run dan scope/budget yang disetujui untuk hash plan final. Contoh config hash tetap `null`. Runner membatasi jumlah dispatch, bukan ceiling billing dolar; unknown-cost acceptance dan call cap server tetap berlaku. Penutupan dua temuan tidak memberi izin inference berbayar dan tidak membuktikan konfigurasi deployment aktual.

Tidak ada perubahan runtime retrieval/generator, model, prompt, threshold, kebijakan retry, index persistent atau database/source aplikasi. Qrels final, hasil pilot, kalibrasi judge/ICC, REVIEW-01 dan freeze tetap pada gate masing-masing. Berkas TA serta catatan pengguna dipertahankan.
