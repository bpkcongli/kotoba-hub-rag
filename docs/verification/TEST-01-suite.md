# TEST-01 — Suite unit, kontrak dan integrasi

Tanggal: 29 November 2026. Dependensi: RAG-03, ADP-03, UC-01–03 dan EVAL-01. Status: **DONE**. Hasil command tersedia pada [bukti verifikasi](TEST-01-verification.json).

TEST-01 menggabungkan bukti pengujian yang sudah tersedia dengan 12 skenario baru pada sambungan runtime/trace/accounting/evaluator dan tiga skenario baru dengan Qdrant nyata. Tidak ada perubahan source runtime, kontrak domain, prompt, model, threshold penelitian atau kebijakan retry. Fixture menetapkan policy khusus hanya untuk menguji batasnya.

## Hasil verifikasi

`npm run test:test01` lulus pada run penutupan: **894 unit test**, **29 integrasi Qdrant**, **313 skenario validator aplikasi**, serta **48 kombinasi HTTP** melalui 176 request, termasuk 16 replay failure terminal. Generated contracts, architecture check, typecheck, lint, format dan build lulus. Tidak ada test gagal, dibatalkan atau dilewati. Sepuluh test integrasi storage, 17 retrieval/pipeline dan dua adaptive retry dijalankan berurutan pada instance disposable yang sama; cleanup berhasil. Run lengkap mencatat `fullAcceptanceRun: true`.

## Pemetaan acceptance

| Acceptance | Bukti perilaku yang dijalankan |
| --- | --- |
| Retrieval dan profil | `tests/unit/retrieval/retrieval.test.ts`, `tests/unit/adapters/hf-inference.test.ts` serta `tests/integration/retrieval/retrieval.integration.ts`: dense-only valid pada DENSE, ditolak pada HYBRID, sparse malformed ditolak; named vectors dan RRF sintetis hanya pada HYBRID eksplisit. |
| Filter dan parity tahap awal | `tests/unit/pipelines/router.test.ts`, `tests/integration/pipelines/single-stage.integration.ts`: initial retrieval/context SINGLE_STAGE dan ADAPTIVE sama; published/corpus/level/skill/embedding config difilter pada Qdrant nyata. |
| Router dan bounded deep path | `tests/unit/pipelines/router.test.ts`, `adaptive.test.ts`, serta `tests/integration/pipelines/adaptive.integration.ts`: batas threshold inklusif, coverage selected evidence, dua stages/satu rewrite, scope asli dipertahankan, failure tanpa fallback. |
| Context | `tests/unit/context/context.test.ts`: dedup, coverage, cap/reserves, chunk Jepang utuh, sumber dari selected context dan input generation sesuai budget. |
| Schema kedua sisi | `tests/unit/contracts/contracts.test.ts`, test HTTP/generation existing, serta probe UC-01/02/03: fixture yang sama melewati validator service dan `AiServiceImpl` KotobaHub aktual. INT-01 menguji `RagAiServiceImpl`/`RagHttpAdapter` aktual melalui Fastify loopback, termasuk validator Zod/domain aplikasi. |
| Accounting dan evaluator | `tests/unit/observability/accounting.test.ts`, `tests/unit/evaluation/*`, khususnya `runtime-accounting.test.ts`: retry yang berhasil/habis, UNKNOWN akibat sink terminal gagal, raw attempts diekspor, replay tidak menggandakan biaya, retry observation harus cocok dengan ledger; missing usage/biaya/latency tetap null. |
| Retry, timeout dan ID mapping | `tests/unit/pipelines/execution.test.ts`, `tests/unit/adapters/hf-inference.test.ts`, `tests/unit/pipelines/adaptive.test.ts`: shared retry budget, deadline monotonic, cancellation/backoff, call cap, batching, stable ties/negative logits, invalid IDs/scores dan no provider/model/mode fallback. |
| Kegagalan antar-adapter nyata | `tests/integration/pipelines/test-01.integration.ts`: tiga kandidat lolos dan lima kandidat di luar scope ditolak pada kedua stages; batch rerank kedua menerima 429 atau malformed output. Retry hanya mengulang batch gagal, atau terminal failure tanpa generator; urutan selected, attempt count dan unknown billing direkonsiliasi. |
| Storage dan cleanup | Sepuluh regresi storage/indexing nyata termasuk persistensi setelah restart. Runner membaca ulang port Docker sesudah restart dan menghapus hanya project/volume unik milik invocation tersebut. |
| Mock default dan smoke opt-in | Runner tidak memuat `.env`, menghapus kredensial provider dari child environment dan menonaktifkan opt-in runtime. Semua transport model memakai fixture. Smoke nyata tidak dipanggil oleh suite; tetap memakai guard scope/budget pada tooling INF-01/BASE-01 existing. |

Path test pada tabel relatif terhadap root repository. Pengujian lama dipakai kembali ketika sudah membuktikan invariant; jumlah test baru bukan ukuran kelengkapan acceptance.

## Menjalankan ulang

Gunakan toolchain proyek dan dependency yang sudah terpasang. Run lengkap memerlukan Docker Engine/Compose serta checkout KotobaHub dengan dependency Zod/esbuild yang cocok:

```bash
npm run test:test01
```

Kelompok dapat dijalankan terpisah:

```bash
npm run test:test01:offline
KOTOBA_APP=../kotoba-hub npm run test:test01:contracts
npm run test:test01:integration
```

`offline` menjalankan `npm run check`, termasuk generated contracts, architecture check, typecheck, lint, format, seluruh unit test dan build. `contracts` menjalankan probe UC-01/02/03 dan integrasi INT-01 terhadap source aplikasi read-only. `integration` memakai Qdrant 1.20.2 Linux amd64 sesuai image digest Compose, port loopback acak dan volume disposable; embedding/generator/reranker dimock. Tidak ada opsi menerima URL index persistent.

Setiap invocation menyimpan log, hash log, command, status exit, versi toolchain, binding source dan hasil cleanup pada `artifacts/test-01/<run-id>/verification.json`. Run sebagian selalu memiliki `fullAcceptanceRun: false`; hanya run `--all` dengan seluruh langkah berhasil yang menghasilkan nilai true. Kegagalan suite tetap memberi exit nonzero. Log invocation lama tidak ditimpa. Ringkasan run penutupan disimpan pada bukti JSON di direktori laporan ini.

## Audit source dan binding

Snapshot CON-01 berasal dari checkout sebelum INT-01. Probe UC lama berhenti pada hash `ai-request.ts` yang berbeda, sebelum menjalankan skenario. Audit TEST-01 membaca diff terhadap commit CON-01 dan validator aktual: opsi execution/RAG ditambahkan, validator dipindahkan ke `ai-validation.ts`, metadata log/DI diperluas, dan execution diteruskan oleh consumer aplikasi. Schema domain, template model dan validator hasil tetap menjadi referensi aplikasi; kesesuaian perilakunya diuji ulang dengan fixture.

[Manifest TEST-01](../../tools/test-01/source-manifest.json) mencatat commit, 32 source hashes, enam berkas baseline yang berubah dan delapan berkas tambahan setelah INT-01. Runner memeriksa hash sebelum/sesudah probe dan membandingkan status working tree aplikasi. Probe UC menerima `KOTOBA_SOURCE_MANIFEST` eksplisit dari runner; bila dijalankan langsung tanpa variabel tersebut, default snapshot CON-01 tetap berlaku. Manifest historis CON-01 dan evidence UC/INT tidak ditulis ulang.

Pemeriksaan awal juga menemukan 11 binding EVAL-01 yang tidak cocok dengan source/test yang sudah committed pada baseline `bd546fd`. Seluruh binding lain, termasuk dataset, policy dan qrels, cocok. [Audit binding](../../tools/test-01/eval-binding-audit.json) menyimpan hash lama/baru, commit dan hash manifest sebelum/sesudah refresh. TEST-01 hanya memperbarui sebelas hash pada manifest EVAL-01 yang belum freeze; source/test evaluator existing, metric policy, dataset, rubric dan bukti historis EVAL-01 tetap. Source lama yang menghasilkan hash sebelumnya tidak tersedia dalam audit ini, sehingga tidak diklaim sebagai perbedaan formatting saja. Regresi dan contoh perhitungan evaluator dijalankan ulang.

## Batas bukti

Fixture membuktikan perilaku teknis dan kompatibilitas validator. Ia tidak membuktikan kualitas pedagogis/semantik, billing aktual, served revision provider, ataupun kapasitas produksi. Tidak ada paid call, judge call, pilot/main run, penulisan database aplikasi atau mutasi index persistent pada TEST-01. HYBRID hanya diuji dengan sparse sintetis; profil HF aktif tetap DENSE.

Runtime verifikasi tersedia pada Node 24.22.1; pin proyek tetap Node 24.22.3. Versi aktual npm dan Qdrant dicatat pada evidence. Patch Node yang dipin belum diuji dalam sesi ini. TEST-02, OPS-01, kalibrasi judge, validasi manusia dan freeze eksperimen tetap task terpisah. Dua assignment subagent tidak memperoleh tool filesystem pada sesi ini; implementasi dan pemeriksaan dilakukan agent utama, tanpa klaim independent review dari kedua assignment tersebut.
