# REVIEW-01A — Review kesiapan sebelum pilot

Tanggal: 9 Desember 2026. Commit yang diperiksa: `94e1b30fb0942cd1ab4f013b168460fa01b23334` (`feat: EXP-00 done`). Status: **REQUIRES_CHANGES**. Review telah dilakukan, tetapi acceptance REVIEW-01A belum terpenuhi karena dua blocker berikut. Pilot EXP-01 belum boleh dimulai berdasarkan hasil review ini.

Dependensi yang diperiksa adalah INT-01, TEST-02, OPS-01, EXP-00, DS-01 dan EVAL-02A. Review mencakup source/kontrak yang tersedia, dataset aktif DS-01 v3, prosedur penilaian dan verifikasi fixture. Implementasi, manifest aktif, dataset, prompt, threshold dan konfigurasi tidak diperbaiki dalam task read-only ini. Perubahan hanya berupa laporan, bukti pemeriksaan dan status checklist. Berkas TA serta catatan pengguna dipertahankan.

## Temuan yang menghalangi pilot

### R01A-01 — P1: binding manifest committed tidak cocok dengan berkasnya

Lokasi utama: `research/datasets/ds-01-v3/manifest.json:63` dan `research/evaluation/eval-02-v1/manifest.json:70`. Binding yang tidak cocok mencakup tiga berkas:

| Berkas | SHA-256 di manifest | SHA-256 aktual |
| --- | --- | --- |
| `tools/ds-01/dataset.mjs` | `ca4278f28ff8741f8154fcf8a630c844b1f8ab880e63663ad2fa62ac1e68775a` | `7fd78a7247b7fde116fda034ec5ad5484ddb8794456c06dd033d8113e30898bf` |
| `tools/ds-01/dataset.test.mjs` | `9cdb3644db45ebc2b2c200800a768c89c41716e47cba8a5a4226a67802d44114` | `c96d3b8b83381f18494cfca79d2253b5d909bfd23ee64a43b65443b7b924f908` |
| `tests/unit/evaluation/calibration.test.ts` | `9c720f91dd1bb13d84b615c941d5828dae7ab3de466d8ea7cd317872339b494c` | `7dcfe6efcf0024a30258f8cae401b955bcd0c10a98683da18cd4b41a32b781db` |

Dua binding pertama stale pada manifest DS-01 dan EVAL-02; binding ketiga stale pada EVAL-02. Hash aktual cocok dengan blob HEAD, sehingga mismatch sudah terdapat dalam commit yang diperiksa. Ini bukan akibat perubahan implementasi selama review. [Audit binding](evidence/review-01a-20261209/binding-audit.json) memuat hash lengkap, kecocokan HEAD dan hasil pemeriksaan seluruh binding aktif.

Guard `tools/ds-01/verify.mjs:17` dan `tools/eval-02/package.ts:34` menolak ketidakcocokan tersebut. `tools/exp-00/plan.ts:167` memanggil verifier EVAL-02 sebelum membuat plan; `loadPlan()` juga membangun ulang plan melalui jalur yang sama. Akibatnya plan/run/resume/export EXP-00 serta pembentukan paket penilaian EVAL-02 terblokir. Binding langsung EVAL-01 cocok, tetapi `tools/eval-01/verify.mjs:54` turut memeriksa binding DS-01 sehingga verifikasinya juga terdampak.

Reproduksi pada checkout yang diperiksa, dengan Node 24.22.1:

```sh
npm run check
# Gagal pada DS-01: Pinned file changed: tools/ds-01/dataset.mjs
npm run eval02:verify
npm run exp:verify
# Keduanya gagal: Binding EVAL-02 berubah: tests/unit/evaluation/calibration.test.ts
```

Suite unit lengkap menghasilkan 953 lulus dan 19 gagal. Seluruh 19 kegagalan berada pada jalur kalibrasi/packet/judge/harness yang berhenti di binding EVAL-02 tersebut. Log 972/972 pada penutupan EXP-00 tetap bukti historis; hasil itu belum dapat direproduksi pada HEAD saat review ini.

Handoff ke writer: audit perubahan ketiga berkas terhadap snapshot sebelumnya, lalu perbarui binding aktif menurut urutan DS-01 → EVAL-01 → instrumen EVAL-02 → manifest EVAL-02. Jangan menghapus verifier atau menyalin checksum baru tanpa audit. Pertahankan bukti historis, kemudian buat plan/bundle baru dan ulangi pemeriksaan integritas serta suite yang terdampak. Penutupan memerlukan hasil pemeriksaan pada source final yang sama dengan manifestnya.

### R01A-02 — P1: parent ID ekspor ditolak kontrak accounting

Lokasi producer: `tools/exp-00/plan.ts:200` dan `tools/exp-00/export.ts:355`. Lokasi consumer: `src/modules/observability/application/aggregation.ts:187` serta `tools/eval-01/operational.ts:88`.

Planner membentuk parent ID seperti `pilot-001/LLM_ONLY/1`. Exporter meneruskannya tanpa pemetaan ke `AccountingInput.parents[].parentId`. Schema OBS-02 hanya menerima pola `^[A-Za-z0-9][A-Za-z0-9_.:-]*$`, sehingga karakter `/` ditolak. Seluruh 72 parent memakai format tersebut. `aggregateAccounting()` dan `evaluateOperations()` akan menolak accounting hasil ekspor, sehingga biaya dan metrik operasional pilot belum dapat diproses melalui consumer yang dituju.

[Reproduksi terisolasi](evidence/review-01a-20261209/accounting-parent-repro.log) memakai case ID DS-01 v3 dan struktur parent yang sama dengan exporter. Kedua consumer menolak ID dengan `/`. Kontrol yang hanya mengganti separator menjadi `:` diterima. Reproduksi tidak menonaktifkan guard manifest dan tidak memodifikasi artefak run; ekspor end-to-end pada HEAD saat ini lebih dahulu tertahan R01A-01.

Reproduksi minimal dari root repository:

```sh
node --import tsx --input-type=module <<'JS'
import { aggregateAccounting } from './src/modules/observability/application/aggregation.ts';
const input = {
  executions: [], calls: [], resources: [], resourceInventoryComplete: false,
  priceSnapshots: [], parents: [{
    parentId: 'pilot-001/LLM_ONLY/1', mode: 'LLM_ONLY', executionIds: [],
    missingOperationCount: 1, noCallEvidenceHash: null,
  }],
};
aggregateAccounting(input);
// Error: Input agregasi accounting tidak valid
JS
```

Handoff ke writer: selaraskan format identitas producer/consumer atau tambahkan pemetaan eksplisit yang konsisten dengan parent outcomes. Pertahankan korelasi case/mode/repetition dan arsip lama. Tambahkan test yang benar-benar memanggil `aggregateAccounting(exported.accounting)` dan `evaluateOperations(exported.parents, exported.accounting)` pada ekspor fixture lengkap, termasuk onboarding, expected rejection, failure dan UNKNOWN. Setelah perubahan source/binding, buat plan baru; jangan menimpa plan historis. Pemeriksaan EXP-00 sebelumnya menguji accounting fields dan impor EVAL-02, tetapi belum membuktikan accounting hasil exporter dapat dikonsumsi OBS-02/EVAL-01.

## Cakupan yang diperiksa tanpa defect tambahan terkonfirmasi

| Area | Bukti dan batas hasil review |
| --- | --- |
| Kontrak dan mode | Validator KotobaHub aktual cocok dengan 32 source files yang dipin. Probe UC-01/02/03 lulus 313 skenario; INT-01 lulus 48 kombinasi/176 request HTTP dengan 16 replay failure. Working tree aplikasi tidak berubah. |
| Kesamaan pembanding | DI `src/modules/rag/infrastructure/di/index.ts:180` menggunakan retrieval/context bersama dan konfigurasi generator/policy yang sama untuk SINGLE_STAGE dan ADAPTIVE. Initial planner/helper dipakai kedua mode. LLM_ONLY tetap mode tersendiri tanpa retrieval. |
| Isolasi dan batas eksekusi | Router menerima fitur evidence struktural; generator mengambil field domain melalui allowlist. Deep path mempertahankan hard filters/fingerprint/scope, maksimum dua stages/satu rewrite, budget global retry/call/deadline, tanpa fallback mode/provider. Test runtime terkait lulus pada suite terbaru. |
| Dataset dan corpus | Perbandingan v2/v3 setelah normalisasi versi/corpus sama; tepat 24 binding berubah. Semua hash snapshot dataset v2 cocok. Profil/review/rubric byte-identik dan konfigurasi evaluator tetap setelah normalisasi binding. Qrels tetap provisional. R01A-01 menyangkut binding tooling, bukan bukti perubahan label atau reference. |
| Checkpoint/transcript | Source menyimpan checkpoint sebelum dispatch, tidak mengirim ulang slot started, memisahkan request/execution/attempt, dan merekam pesan generator aktual sebelum fetch. Capture failure mencegah dispatch; transcript privat terpisah dari redacted trace. Verifikasi capture/composition lulus; tujuh test harness tertahan R01A-01. |
| Accounting | Raw attempts, retry, null usage/cost dan pemisahan biaya online/indexing/judge tersedia pada runtime. Handoff accounting dari exporter belum lolos karena R01A-02. |
| Blinding dan instrumen | Public packet memisahkan supplied evidence dari reference dan menghilangkan identitas treatment/case; mapping tetap privat. Prosedur penguncian rating manusia sebelum paparan judge tersedia. Penguncian masih prosedur operator. Test packet/judge lengkap tertahan R01A-01; tidak ada klaim ICC atau validasi manusia baru. |
| Operasi | Template satu corpus, tiga mode, manifest fisik dan bundle sesuai DS-01 v3. Probe tidak menjalankan paid inference. Backup mencakup seluruh state; recovery/ekspor membutuhkan writer berhenti dan ledger eksklusif. Test OPS lokal lulus, serta dua test outage/scope Qdrant disposable lulus dan resource dibersihkan. Konfigurasi/kapasitas deployment aktual belum diperiksa. |

Review dibagi ke tiga subagent code-reviewer dengan scope runtime, harness/transcript, serta dataset/instrumen. Seluruh subagent read-only; agent utama mengonfirmasi kedua temuan dan menjalankan verifikasi. Ini review teknis berbantuan AI, bukan penilaian ahli Jepang atau validasi manusia independen.

## Verifikasi yang dijalankan

[Bukti terstruktur](REVIEW-01A-verification.json) mengikat command, hasil, source dan log dengan SHA-256. Log dan salinan report child tersimpan pada `docs/verification/evidence/review-01a-20261209/`.

| Pemeriksaan | Hasil |
| --- | --- |
| Suite unit lengkap, concurrency 4 | 972 test: 953 lulus, 19 gagal karena R01A-01; tidak ada skipped/cancelled. |
| `npm run check` | Gagal pada verifier DS-01 karena R01A-01. Sebelumnya test INF/DATA serta 12 test perilaku DS lulus. Tahap sesudah DS tidak dijalankan oleh command ini. |
| `npm run eval02:verify`; `npm run exp:verify` | Keduanya gagal karena R01A-01. |
| Reproduksi accounting | Penolakan ID `/` dan kontrol `:` diterima pada kedua consumer; R01A-02 terkonfirmasi. |
| Typecheck, lint, kontrak/OpenAPI, boundary dan build terpisah | Semua lulus. |
| `npm run test:test01:contracts` | Empat probe lulus; tidak mengklaim full acceptance TEST-01. |
| `npm run test:test02:integration` | Dua test Qdrant nyata disposable lulus, cleanup berhasil; tidak mengklaim full acceptance TEST-02. |
| `npm run ops:test` | 30 test Python lulus serta berkas test release Node lulus dengan fixture GitHub. |

Toolchain aktual Node 24.22.1/npm 11.19.1. Pin proyek Node 24.22.3 belum diuji. Tidak ada provider inference berbayar, deployment, perubahan index persistent atau database/source aplikasi. Provider dimock pada test; hasil ini tidak membuktikan kualitas semantik, ranking produksi atau ketahanan model nyata terhadap seluruh prompt injection. Format global tidak diuji ulang; command check sudah berhenti pada DS-01 sebelum tahap format.

## Penutupan dan prasyarat eksekusi

REVIEW-01A tetap terbuka sampai R01A-01 dan R01A-02 diperbaiki oleh writer lalu diverifikasi kembali. Urutan yang disarankan: selaraskan kontrak accounting beserta test consumer, audit dan segarkan binding terhadap source final, jalankan checks terkait, kemudian buat plan/bundle baru dan review ulang temuan.

Sesudah blocker teknis ditutup, operator masih perlu menyerahkan target/service, hash konfigurasi efektif yang tersanitasi, image/commit, corpus/index/bundle serta policy retrieval/router/model/retry yang benar-benar dipakai. Satu ledger khusus run dan akses ekspor eksklusif perlu disiapkan. Contoh opsi masih berisi config hash `null`; itu tidak dianggap konfigurasi eksekusi aktual yang telah direview.

Scope/budget paid pilot harus disetujui terpisah dengan hash plan final, penanggung jawab, jumlah dispatch maksimal 1–96 dan penerimaan biaya unknown. Runner membatasi dispatch, bukan ceiling dolar atau seluruh provider attempts; server call cap tetap berlaku. Review ini tidak membuat approval atau menjalankan pilot.

DS-02, output pilot, ICC aktual, kelayakan judge dan main freeze tidak menjadi syarat memulai review ini. Semuanya tetap pada task/gate masing-masing. Qrels provisional tidak boleh dilaporkan sebagai skor retrieval final; rating manusia harus dikunci sebelum paparan hasil judge. Setelah perbaikan, review ulang kesiapan pilot tidak boleh diklaim sebagai penutupan EVAL-02B, REVIEW-01 atau EXP-02.
