# EXP01-F4 — Kandidat router dan protokol kalibrasi pilot

Tanggal: 9 Desember 2026. Status: **discovery dan validation selesai; belum terkalibrasi**. Task EXP01-F4 tetap terbuka. Peneliti menyetujui rancangan dan grid melalui sesi pada 9 Desember 2026, sesuai [acceptance task](../../TASK_BREAKDOWN.md).
Izin pengguna dan konfirmasi payload/provider telah dicatat; [laporan live](EXP-01-F4-live-pilot.md) memuat hasil 192 dispatch. Bagian rancangan di bawah mempertahankan konteks sebelum eksekusi.

## Scope dan dasar keputusan

Dependensi: EXP-01, ADP-01, ADP-02, RAG-02 dan EVAL-01; pelaksanaan live juga
menunggu tindak lanjut F1/F2/F3 dan scope baru. Ketiga tindak lanjut telah ditutup
menurut acceptance masing-masing; penutupan itu tidak menjamin provider bebas
failure atau runtime siap main. EXP-01 tetap diarsipkan apa adanya.

[Pilot EXP-01](EXP-01-pilot.md#routing-dan-keputusan-parameter) menghasilkan
28 FAST dan satu missing dari 29 operasi eligible, macro-F1 0,275. Seluruh
keputusan yang teramati mempunyai 3–5 kandidat/selected chunks dan coverage
metadata 1. Grid lama jumlah kandidat 1–3, selected 1–2 dan coverage 0,5–1 tidak
memisahkannya. Coverage struktural belum menunjukkan kecocokan isi evidence.

Implementasi baru menambah policy opt-in `exp01-f4-router-v2` dan fitur
`exp01-f4-features-v2`. Default tetap `adp-01-router-v1`; hash konfigurasi v1
identik. Ini kandidat eksperimen, belum konfigurasi yang dipilih dari pilot.
Tidak ada perubahan planner, index, top-k, context cap, generator, schema,
validator domain, provider atau retry. Tidak ada reindex.

Berkas baru penelitian berada di
[exp-01-f4-v1](../../research/experiments/exp-01-f4-v1/protocol.json);
tooling berada di `tools/exp-00/{f4-calibration,f4-analyze,exp01-f4-local}.ts`.
Runtime berubah hanya pada router, pemilih fitur initial stage dan kontrak/parser
trace routing. Test baru berada di `tests/unit/pipelines/router-f4.test.ts` dan
`tests/unit/experiments/f4-calibration.test.ts`.

## Fitur yang dapat diamati runtime

Fitur v1 tetap dicatat. Dua fitur tambahan hanya membaca target skill planner,
metadata kandidat stage 1 dan ID evidence terpilih setelah dedup/budget:

| Fitur | Definisi | Alasan dan batas |
| --- | --- | --- |
| `minTargetSelectedSupport` | Minimum jumlah `contentChecksum` berbeda pada selected chunk non-rubric yang mendukung setiap target skill | Mendeteksi dukungan yang tipis pada satu skill meskipun coverage keseluruhan penuh. Chunk tambahan bukan bukti kualitas; threshold 2 dapat mengeskalasi skill yang sebenarnya cukup satu sumber. |
| `weakestTargetBestSelectedCosine` | Untuk setiap target, ambil cosine tertinggi dari selected chunk non-rubric yang mendukungnya; ambil minimum antar-target | Menilai kecocokan terlemah yang tertutup oleh coverage metadata. Ini similarity mentah khusus model/index/query, bukan probabilitas, confidence atau retrieval quality. |

Guidance dengan metadata `rubric` dikecualikan. Kesesuaian rubric/policy tetap
diperiksa gate UC-02 tersendiri. Metadata guidance tidak boleh menaikkan dukungan
silabus. Evidence yang dibuang karena budget tidak menambah kedua fitur. Support
kosong bernilai 0 dan score bernilai null; nilai yang hilang tidak diganti nol.
Skor rubric tertinggi tidak boleh menutupi skor silabus skill yang lemah.

V2 hanya menerima score type cosine (DENSE aktif); input noncosine ditolak,
tanpa downgrade atau fallback. Retrieval kosong tetap dapat memilih DEEP dengan
alasan eksplisit. Minimum yang aktif memakai operator inklusif `>=`. Semua alasan
eskalasi dicatat dalam urutan tetap, termasuk `LOW_TARGET_SELECTED_SUPPORT`,
`MISSING_TARGET_COSINE` dan `LOW_WEAKEST_TARGET_COSINE`.

Router tidak menerima request text, jawaban, reference answer domain, ID kasus,
profil learner, expected_route, complexity, qrels, answer key dataset atau rating
judge sebagai fitur. Evaluator mencocokkan label sesudah fungsi router mengembalikan
keputusan. Planner/generator tetap menerima input domain resmi sesuai kontrak;
reference answer grading yang sah berbeda dari answer key penelitian.

Fitur ini belum mendeteksi konflik semantik, ambiguitas bebas dalam note atau
kebutuhan pedagogis secara langsung. Jika distribusinya tetap tidak membedakan
FAST/DEEP, hasilnya dilaporkan sebagai kegagalan kandidat, bukan alasan mengubah
label atau memaksa kuota DEEP.

## Grid dan pemilihan yang diusulkan

Baseline v1 1/1/1 ditambah enam kandidat v2:

- Minimum support per target: `{1, 2}`.
- Minimum weakest-target cosine: `{disabled, 0.4, 0.5}`.
- Minima v1 tetap 1/1/1 pada seluruh kandidat.

Angka cosine adalah proposal terbatas sebelum melihat distribusi fitur v2 dan
sebelum replay label. Tidak ada dasar menyebutnya threshold terkalibrasi. Grid
kecil ini tetap berisiko overfit pada 24 kasus. Peneliti dapat menolak atau merevisi
rancangan sebelum menerima binding; revisi grid/protokol memerlukan versi baru
serta plan baru jika plan sudah dibuat.

Tujuan seleksi: macro-F1 diagnostik operasi tertinggi, dengan missing tetap FN
kelas label. Tie-break: jumlah predikat tambahan paling sedikit, lalu ID kandidat
leksikografis `en`. Kompleksitas baseline = 0; v2 = 1 + indikator support >1 +
indikator cosine aktif. Baseline boleh menang. Tidak ada target jumlah DEEP.
Latency/biaya counterfactual tidak menjadi tie-break karena tidak teramati.
`proposedCandidateId` adalah usulan untuk validasi, bukan keputusan bahwa router
sudah terkalibrasi. Tanpa dukungan kedua kelas, usulan bernilai null.

Kriteria TA/RES-01 tetap macro-F1 ≥0,80 dan **escalation success ≥0,80**.
Escalation success berarti evidence final memadai dan output domain valid dibagi
seluruh eskalasi karena evidence awal kurang; ini berbeda dari recall label DEEP.
Replay saja tidak dapat menghitung keberhasilan eskalasi atau mutu keluaran.

## Dua cohort baru yang diusulkan

1. **Discovery:** 24 kasus DS-01 v3 × tiga mode × satu repetition = 72 parent,
   96 operasi. Policy discovery v2 memakai support 1 dan cosine disabled untuk
   mencatat fitur terpilih aktual. Seluruh mode memakai schema pasca-F1 dan
   diagnosis F2/F3 yang sama. Setelah run berhenti, replay grid memakai fitur
   actual v2; fitur historis EXP-01 tidak direkayasa dari count/score ringkas.
2. **Validation:** policy usulan discovery diikat pada plan/config baru dengan
   review dan scope tersendiri; 24 kasus pilot yang sama × tiga mode × satu
   repetition = 72 parent/96 operasi. Jalankan cabang aktual dan laporkan seluruh
   outcome. Analyzer tidak menjalankan grid ulang pada validation.

Kedua cohort telah diotorisasi dan dijalankan, masing-masing 96 dispatch/192 total. Plan discovery dan validation tersimpan terpisah; hasil ada pada [laporan live](EXP-01-F4-live-pilot.md). Ini pengulangan
pada pilot yang sama, bukan holdout baru atau bukti generalisasi main. Main set
120 kasus tidak dibaca untuk seleksi fitur/parameter; 1.800 parent utama tidak
dijalankan. Onboarding tetap satu parent dengan normalize/recommend sebagai child.

Kontrol tetap: concurrency 1, tanpa warmup/cache query/response, provider cache
diamati lewat usage, nol HTTP/provider/schema retry, DENSE/top-k 5/candidate pool
20, cap evidence 8.192 unit `utf8-bytes-v1`, chunking/index existing, pool rerank
10, rewrite nonaktif. Batas runtime tetap dua stages/satu actual rewrite;
pengujian fixture juga menguji rewrite aktif untuk batas kontrak tersebut.

Tanpa rewrite, query/limit stage 2 sama seperti stage 1; manfaat potensial datang
dari reranking/pemilihan konteks. Ini batas kandidat yang harus dilaporkan, bukan
klaim bahwa pencarian kedua memperluas evidence. Perubahan rewrite/top-k/cap atau
chunking memerlukan rancangan dan cohort baru, bukan tuning di tengah run.

Top-k/cap/chunking dipertahankan sebagai kontrol terukur dari EXP-01. Belum ada
bukti qrels final atau rating semantik untuk menyatakan ketiganya optimal.
Kelayakan parameter tetap menunggu validasi dan gate penelitian yang sesuai.

## Plan, review dan eksekusi

[Launcher F4](../../tools/exp-00/exp01-f4-local.ts) membaca `.env` tanpa menulisnya,
memakai policy JSON eksplisit dan ledger terpisah. `prepare` tidak membuat koneksi
provider. Snapshot tersanitasi mengikat phase, protokol/grid, policy serta config
aktual; plan EXP-00 mengikat seluruh source runtime/tooling dan dataset.

```bash
node --import tsx tools/exp-00/exp01-f4-local.ts prepare artifacts/exp-01-f4/discovery-20261209-r2 research/experiments/exp-01-f4-v1/discovery-policy.json discovery
```

Plan discovery aktif `discovery-20261209-r2` disiapkan offline setelah pembaruan
source pengguna, dengan SHA-256 `44d8519ea00d589acd9badb0d93f5ddeaeff2496bdb1bfcd3c21f039935b96ea`.
Config efektif SHA-256 `f5a90d5801b323f2867f5182baae70b873842c1f6391d296eda3fdcea8807112`.
Plan awal `discovery-20261209` dengan hash
`dd42e9f3e2c60cb25e2c675c4c03370f31095eaa8176f183ad35f8f2b3a17555` tetap disimpan sebagai riwayat;
binding source-nya tidak cocok dengan working tree terbaru dan tidak ditulis ulang.
Binding lengkap ada pada [manifest F4](../../research/experiments/exp-01-f4-v1/manifest.json).

Sebelum `execute` atau analisis kalibrasi, peneliti perlu menerima rancangan lewat
`researcher-review.json` pada direktori run. Schema review memuat version
`exp01-f4-design-review-v1`, `protocolSha256`, `gridSha256`, `planSha256`,
`reviewedBy`, `reviewedAt` dan decision `APPROVED_FOR_PILOT_CALIBRATION`.
Tool memeriksa seluruh binding; berkas ini mencatat keputusan nyata peneliti,
bukan pengganti keputusan tersebut. [Catatan persetujuan pengguna](../../research/experiments/exp-01-f4-v1/design-acceptance-20261209.json)
menyimpan jawaban "Setujui rancangan dan grid". Keputusan desain dicatat pada
review plan pengganti dengan protokol/grid yang sama. Ini tidak memberi izin
payload/provider atau biaya. Izin eksekusi yang diberikan kemudian dicatat pada [konfirmasi terpisah](../../research/experiments/exp-01-f4-v1/explicit-provider-consent-20261209.json). Snapshot
`protocol.json` awal dipertahankan dengan status proposal; catatan acceptance
terpisah merekam keputusan terbaru tanpa mengubah hash rancangan yang ditinjau.

Eksekusi juga memerlukan `approved-scope.json` EXP-00 dengan hash plan yang sama,
provenance OBSERVED_OUTPUTS dan scope/budget baru. Persetujuan EXP-01 dan smoke F1/F3
terbatas pada run masing-masing. Izin payload/provider serta biaya F4 kemudian diberikan secara eksplisit untuk dua cohort, tanpa plafon dolar; null pada snapshot proposal awal tetap berbeda dari izin eksplisit itu.

```bash
node --import tsx tools/exp-00/exp01-f4-local.ts execute artifacts/exp-01-f4/discovery-20261209-r2 research/experiments/exp-01-f4-v1/discovery-policy.json discovery
node --import tsx tools/exp-00/f4-analyze.ts artifacts/exp-01-f4/discovery-20261209-r2 artifacts/exp-01-f4/discovery-analysis.json
```

Discovery sudah dijalankan. Analyzer awal menemukan defect grouping executionId null, lalu analisis dilakukan melalui adapter yang dicatat pada [laporan live](EXP-01-F4-live-pilot.md); validation memakai plan dan analyzer yang diperbaiki. Jika source,
policy atau protokol berubah setelah prepare, buat plan/run baru. Output laporan
baru ditulis tanpa menimpa berkas lama. Jangan mengganti failure atau ID untuk
memperbaiki skor. Konfigurasi validation dan persetujuannya baru dapat disiapkan
setelah usulan discovery tersedia.

## Pelaporan dan keputusan

Analyzer baru mempertahankan seluruh 72 parent/96 slot, semua failure, missing,
UNKNOWN dan NOT_EXECUTED. Laporan memuat:

- Confusion matrix expected FAST/DEEP × predicted FAST/DEEP/MISSING, NONE terpisah,
  accuracy, macro-F1 dan F1 DEEP, beserta initial decision dan final path.
- Hasil seluruh kandidat replay; latency/output/usage/cost counterfactual null.
- Outcome parent/operasi, latency p50/p95 dan coverage melalui evaluator EVAL-01,
  accounting OBS-02 raw sekali, usage/known subtotal/coverage dengan unknown null.
- Referensi execution DEEP, stage 2 sukses, actual reranker HTTP 200, mapping
  `deep_reranked`, domain validity dan terminal/reconciliation. Prediksi DEEP saja
  tidak membuktikan reranker berjalan. Fixture diberi provenance sintetis.

Kegagalan sebelum routing menjadi missing decision, bukan FAST/DEEP buatan. Label
NONE tidak dipakai untuk menyembunyikan error. Bootstrap/analisis inferensial main
nantinya memakai unit kasus, bukan child/repetition independen. Rating, ICC dan
qrels final tetap task terpisah; analyzer tidak membuat rating atau metrik kualitas
retrieval dari raw score.

Jika target routing atau bukti cabang nyata belum terpenuhi, status tetap belum
terkalibrasi. Tidak ada perubahan hasil EXP-01, klaim causal fix, kesiapan main
atau freeze. Revision provider/model yang belum terverifikasi tetap memblokir
EXP-02. Hasil F4 juga tidak dapat menutup DS-02/EVAL-02/REVIEW-01.

## Bukti offline

[Bukti verifikasi](EXP-01-F4-verification.json) mencatat checks, plan discovery
serta hash artefak. Test baru membuktikan boundary inklusif, dukungan selected
non-rubric, missing/null, penolakan noncosine/label, kompatibilitas trace v1/v2,
hash v1, parity retrieval/context awal, hard filters, budget, dua stages/satu
rewrite dan actual-attempt accounting melalui fixture. Test replay membuktikan
confusion/missing, tie-break dan binding review. Ini bukan hasil kalibrasi.

Verifikasi 9 Desember 2026: 999/999 unit test (10 baru), empat integrasi adaptive
Qdrant nyata (dua skenario v2 baru), typecheck/lint/boundary/build, format berkas
terdampak dan `exp:verify` lulus. Runtime verifikasi Node 24.22.1; pin 24.22.3
belum diuji. Percobaan suite di sandbox tertahan izin subprocess/socket; rerun
dengan izin fixture lokal lulus. Integrasi memakai container Qdrant sementara
dan mock provider, lalu cleanup; bukan HF/OpenAI nyata. Pemeriksaan hash 16
artefak privat dan sembilan ekspor EXP-01 tidak menemukan mismatch. `npm run check`
keseluruhan tidak dijalankan; tidak ada klaim format global repository lulus.

Sesi subagent yang ditugaskan tidak mempunyai akses filesystem/tool, sehingga
implementasi dan verifikasi dilakukan agent utama. Tidak ada klaim review repository
independen atau validasi manusia dari sesi tersebut. Peneliti tetap validator akhir.

Pembaruan checksum 9 Desember 2026 mempertahankan seluruh source hasil suntingan
pengguna. Enam checksum source diperbarui, termasuk `router.ts` yang juga berbeda
dari manifest awal. Sepuluh test F4, typecheck dan lint berkas terkait lulus pada
source terbaru. Suite 999 test dan empat integrasi di atas tetap bukti snapshot
sebelum penyuntingan; keduanya tidak dijalankan ulang untuk refresh ini. Plan aktif
baru berisi 72 parent/96 operasi dengan nol dispatch.
