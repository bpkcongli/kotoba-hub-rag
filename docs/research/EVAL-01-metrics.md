# EVAL-01 — Implementasi dan spesifikasi metrik offline

Tanggal: 29 November 2026. Status: **implementasi instrumen offline; penelitian belum freeze**. Dependensi DS-01, OBS-02, dan RAG-03 tersedia. Task ini tidak menjalankan judge, pilot, inference berbayar, deployment atau mutasi corpus/index. Evaluator tidak dipasang ke prompt, router, atau endpoint operasi.

Acuan: draf TA 3.10.1–3.10.6, [RES-01 §5–10](RES-01-protocol.md), [amendemen DENSE](RES-02-dense-amendment.md), [DS-01](DS-01-pilot-dataset.md), dan [accounting OBS-02](../observability/OBS-02-accounting.md). Artefak protokol lama tetap snapshot historis. Untuk pekerjaan berikutnya, pilihan metrik EVAL-01 melengkapi v1 + overlay DENSE; nilai endpoint null pada template historis tidak menggantikan keputusan di bawah.

## Keputusan peneliti dan batas acceptance

Dua keputusan pengguna pada sesi EVAL-01:

1. **nDCG@k** menjadi endpoint konfirmatori retrieval sulit; Context Recall@k tetap diagnostik. Endpoint dioperasionalkan pada **final selected context**, dengan initial ranking tetap dilaporkan terpisah. Subset: COMPLEX/AMBIGUOUS/EXTREME yang retrieval-applicable. Nilai k dipilih melalui pilot, bukan ditetapkan dari fixture.
2. **Difficulty fit normalize = N/A; Q parent onboarding = null tanpa reweight.** Komponen lain dan seluruh outcomes/biaya tetap dihitung. Dataset tetap 24 pilot/120 main, lima repetition main, tiga mode; dua child onboarding tidak menjadi dua kasus.

Keputusan kedua berarti komposit empat komponen belum tersedia untuk seluruh kelompok onboarding. Instrumen mempertahankan N/A dan attrition, tidak diam-diam membatasi populasi primer atau mengganti komponennya. DS-02/EVAL-02/EXP-02 harus menetapkan primary eligibility dan estimand yang dapat dipertanggungjawabkan sebelum main; klaim efektivitas keseluruhan tetap tertahan bila gate konservatif RES-01 tidak terpenuhi. EVAL-01 selesai untuk implementasi/specifikasi, bukan persetujuan bahwa semua gate penelitian siap freeze.

## Artefak dan cara menjalankan

| Artefak | Fungsi |
| --- | --- |
| [Kode evaluator](../../tools/eval-01/batch.ts) | Parsing strict batch dan orkestrasi metrik offline |
| [Schema input](../../tools/eval-01/input.schema.json) | Kontrak observasi evaluator, terpisah dari wire API |
| [Metric policy](../../research/evaluation/eval-01-v1/metric-policy.json) | Formula/convention, unit, keputusan, missing dan gate |
| [Applicability](../../research/evaluation/eval-01-v1/applicability.json) | 12 kombinasi operasi × mode dan empat komponen Q |
| [Contoh input](../../research/evaluation/eval-01-v1/example-input.json) | Dua kasus sintetis untuk hitungan manual; bukan output DS-01/main |
| [Manifest](../../research/evaluation/eval-01-v1/manifest.json) | Checksum source, policy, fixture, schema dan dependency |
| [Test](../../tests/unit/evaluation/) | Hitungan manual, negative cases, accounting dan adapter trace |
| [Verifikasi](EVAL-01-verification.json) | Hasil offline dan probe gate DS-01; bukan skor eksperimen |

```bash
npm run eval:check
npm run eval:run -- research/evaluation/eval-01-v1/example-input.json /tmp/eval01-new-report.json
node --import tsx tools/eval-01/verify.mjs --write
npm run check
```

CLI menolak mengganti file output yang sudah ada; gunakan nama baru. Ukuran input maksimal 32 MiB. Batch memuat rencana kasus, repetition count, k_source bersama, mapping, observasi retrieval/rating/routing/operasional dan input raw accounting OBS-02. Replay accounting dideduplikasi oleh attempt ID. Duplicate scheduled unit, mode/execution/purpose yang tidak cocok, serta child di luar rencana ditolak. Missing observasi tetap terlihat sebagai missing, bukan dibuat ulang. EXP-00 tetap pemilik schedule, join output/trace dan reconciliation seluruh unit; CLI ini hanya mengevaluasi artefak yang diberikan.

`datasetSha256` adalah binding ke dataset; verifier memeriksanya pada fixture terpin. Harness EXP-00 harus memeriksa binding aktual saat mengekspor batch penelitian. Status `VALIDATED`/reviewer qrels merupakan attestasi sumber input, bukan bukti validasi manusia yang dihasilkan evaluator. Ratings juga masukan evaluator yang telah disiapkan penilai; EVAL-01 tidak mengarang rating dari schema pass atau raw similarity. Status completeness pasangan hanya menyatakan coverage, bukan kelayakan judge atau sign-off penelitian.

## Status nilai

Seluruh metrik membawa status, value, numerator, denominator dan reason. `OK` dapat berisi nol yang terukur. `NOT_APPLICABLE` berarti metrik tidak berlaku. `NOT_EVALUABLE` berarti data yang diperlukan hilang/tidak valid untuk penilaian. Dua status terakhir membawa value null. Numerator/denominator yang teramati tetap disimpan bila tersedia; tidak diganti nol untuk menutupi missing.

## Retrieval: unit sumber, tie, dan qrels

Qrels memakai stable DATA-01 **source_id**, konsisten dengan DS-01. k adalah **jumlah unique source documents**, berbeda dari limit chunk yang diminta ke vector store. Keduanya harus dicatat/freeze; k_source yang sama dipakai initial/selected dan kedua mode RAG. Pengukuran ini menilai retrieval provenance sumber, bukan membuktikan bagian sumber yang relevan benar-benar muncul dalam fragmen chunk atau cukup untuk menjawab. Penilaian grounding/kecukupan evidence tetap terpisah.

Proyeksi memakai mapping corpus+chunk→source IDs. Pertahankan urutan chunk trace; pada setiap chunk ambil hanya sumber yang belum pernah ditemukan. Semua sumber baru dari chunk yang sama membentuk satu **tie group**. Source IDs tidak diurutkan berdasarkan relevance, dan nama ID tidak menentukan discount. Official guidance UC-02 dipisahkan dari denominator silabus; guidance yang hadir tidak menggantikan skill evidence. Unknown mapping/corpus atau rank malformed menjadi defect input eksplisit.

Qrels final mensyaratkan reviewer, status VALIDATED, dan satu judgment 0/1/2 untuk setiap source dalam universe eligible yang dinyatakan. Universe harus sesuai corpus/filter dan sumber dari chunk yang mungkin terambil, termasuk bagian lintas skill pada chunk yang sama. Tidak ada default zero bagi sumber yang belum dinilai. Sumber terambil di luar universe/judgments membuat skor NE. Universe kosong/tanpa positive pada kasus expected-evidence adalah dataset defect. Gain 0/1/2 berarti tidak relevan/pendukung/utama; relevance biner adalah gain>0.

| Metrik | Formula pada k_source |
| --- | --- |
| Label Precision | unique relevant hits / k; slot kosong tidak relevan |
| Context Recall | unique relevant hits / seluruh positive qrels |
| Rank-aware Context Precision | `sum(P@i × rel_i) / sum(rel_i)` pada top-k; 0 jika tidak ada hit; denominator bukan seluruh GT positives |
| nDCG | `sum((2^gain_i−1)/log2(i+1)) / IDCG`; IDCG dari seluruh judgment universe |
| MRR tambahan | `1/rank` satu gain-2 utama; 0 bila tidak ditemukan; N/A bila jumlah gain-2 bukan satu |

Tie dihitung sebagai ekspektasi atas seluruh urutan seragam di dalam group, termasuk group yang terpotong k. Precision/recall memakai expected hits; DCG memakai average exponential gain dalam setiap posisi tie. Context Precision memakai **E[AP]**, bukan rasio E[numerator]/E[hits]. Implementasi menggunakan distribusi hypergeometric untuk jumlah hits pada prefix tie. Ini memperluas formula RES-01 secara eksplisit tanpa memberi peringkat source berdasarkan label. MRR memakai expected reciprocal rank. Error floating point hingga 10⁻¹² pada batas 0/1 ditangani tanpa mengubah numerator/denominator.

Contoh manual tanpa tie: GT `a:2,b:1,c:0,d:0,e:1`, ranking `c,a,d,b`, k=4. Precision=0,5; Recall=2/3; CP=(1/2+2/4)/2=0,5; MRR=1/2. DCG=`3/log2(3)+1/log2(5)` dan IDCG=`3+1/log2(3)+1/log2(4)`. Sumber e yang tidak ditemukan tetap masuk IDCG.

Contoh tie: GT `a:2,b:0,c:1`, satu tie `a,b,c`, k=2. Precision=Recall=2/3; CP=5/6; MRR=1/2; nDCG=`(4/3)×(1+1/log2(3))/(3+1/log2(3))`. Enam permutasi diuji langsung untuk memeriksa hitungan, termasuk prefix sebelum tie. Mengganti urutan nama source tidak mengubah hasil.

Ranking kosong yang benar-benar teramati pada expected-evidence case bernilai 0 dengan qrels final positif. Trace hilang berbeda dari ranking kosong dan menghasilkan NE. LLM_ONLY serta expected abstention/rejection mempunyai retrieval N/A. Qrels provisional/unjudged tetap NE walaupun ranking tersedia. Initial dan selected tidak digabung atau diberi skor dari reranker/cosine mentah.

Endpoint retrieval sulit menghitung selected-source nDCG per child, lalu mean setara seluruh required children yang scoreable pada satu parent. Child hilang/tidak scoreable membuat parent null. Rata-rata repetition dibuat per kasus sebelum delta ADAPTIVE–SINGLE_STAGE; daftar included/excluded dilaporkan. LLM_ONLY tidak dimasukkan ke perbandingan retrieval konfirmatori. Statistik inferensial dan family tambahan tetap mengikuti analysis plan EVAL-02/EXP-02.

## Kualitas, personalisasi, dan komposit

Ratings berada pada [0,1]. Empat komponen primer tetap faithfulness, answer correctness, target-skill adherence dan difficulty fit, bobot masing-masing 0,25. Response relevancy, profile alignment, dan syllabus compliance dilaporkan terpisah; tidak ditambahkan ke Q.

| Operasi | Correctness/target skill | Difficulty fit |
| --- | --- | --- |
| Generate | Soal dapat dijawab, kunci benar, target sesuai request/katalog | Kompleksitas soal sesuai difficultyBand dan level learner |
| Evaluate | Grading semantik sesuai policy dan sumber; feedback tetap pada skill soal | Kedalaman koreksi/penjelasan sesuai learner/target level; bukan nilai jawaban learner |
| Normalize | Hanya keputusan klaim yang didukung note dan katalog; tanpa konfirmasi mastery | N/A menurut keputusan pengguna |
| Recommend | Tuple katalog serta prioritas profil awal dapat dibenarkan | Materi/difficulty sesuai level serta kebutuhan weak/mastered awal |

Definisi tersebut sama untuk tiga mode. Rubric/judge dan validasi semantik aktual masih EVAL-02. Field difficulty atau reference evaluator tidak disisipkan ke request operasi yang tidak memilikinya.

Faithfulness adalah supported assessable claims / seluruh assessable claims. Basis LLM_ONLY hanya structured input/context yang benar-benar diberikan, termasuk note/question/referenceAnswer domain yang sah. Basis RAG dapat mencakup selected evidence yang benar-benar diberikan. Evaluator-only keys tidak menjadi bukti yang seolah dilihat baseline. Klaim dapat berupa pernyataan terstruktur, bukan hanya kalimat. Zero assessable claims menghasilkan NE, bukan otomatis 1; claim inventory disusun penilai pada EVAL-02. Correctness menilai kebenaran terhadap reference, sedangkan faithfulness menilai dukungan context; keduanya tidak saling menggantikan.

Q hanya terisi bila empat komponen OK. N/A tidak dibobot ulang; komponen missing tetap null. Expected rejection tanpa domain output N/A, kegagalan/timeout/unknown NE; tidak ada semantic zero/one otomatis. Parent onboarding merata-ratakan setiap komponen dengan bobot anak setara hanya bila seluruh required children scoreable. Karena normalize difficulty N/A, Q onboarding null; correctness dan komponen lain yang tersedia tetap tampil.

Analisis pasangan memerlukan seluruh repetition terjadwal pada kedua mode scoreable (main lima). Masing-masing kasus hanya menyumbang satu mean. Pasangan ADAPTIVE–SINGLE_STAGE, ADAPTIVE–LLM_ONLY, SINGLE_STAGE–LLM_ONLY mempunyai included/excluded IDs sendiri. Family tetap tiga; missing pasangan tidak memperkecil family. Hasil lengkap secara coverage tidak otomatis valid secara semantik/statistik. P-value, Holm, ICC, effect equivalence, bootstrap/CI dan keputusan uji belum diimplementasikan task ini; EVAL-02/EXP-02/04 tetap pemiliknya.

## Routing

Routing hanya ADAPTIVE. Expected NONE dikeluarkan dari denominator routable; keputusan yang justru muncul pada NONE tetap dicatat. Accuracy = correct initial decisions / seluruh scheduled routable units. Missing initial decision menjadi FN kelas sebenarnya. Untuk tiap kelas, `F1=2TP/(2TP+FP+FN)`; macro-F1 rata-rata FAST dan DEEP, terpisah dari F1 DEEP. Kedua kelas harus mempunyai support dan F1 terdefinisi; zero denominator tidak diganti skor sempurna atau nol tanpa alasan.

Deep activation memakai actual final DEEP / seluruh scheduled routable units, dengan missing final path count terpisah. Escalation success memerlukan evidence akhir memadai **dan** domain-valid output, dibagi seluruh eskalasi karena evidence awal tidak memadai, termasuk gagal. Missing inventory eskalasi menahan rasio; tidak ada eskalasi berarti denominator nol, NE. Eskalasi bukan provider retry dan tidak otomatis membuktikan kualitas semantik.

## Operasional dan accounting

Unit utama adalah scheduled parent yang telah ditutup/reconciled. Laporkan scheduled/closed/open IDs; closed UNKNOWN dan NOT_EXECUTED tetap masuk denominator. Expected rejection tetap error karena tidak menghasilkan semua domain outputs. Expectation adherence dan expected-valid-subset error dilaporkan terpisah. Schema-parse success hanya melihat schema domain setelah attempt final; error-envelope JSON valid tidak dihitung. Post-validation failure dapat mempunyai schema pass tetapi domain fail. Child denominator dilaporkan menurut required operation sehingga onboarding tidak menggandakan parent.

Latency parent memakai end-to-end monotonic yang diekspor harness, bukan penjumlahan child durations. p50/p95 memakai interpolasi Hyndman–Fan type 7. Distribusi seluruh closed units serta sukses/gagal terpisah memuat mean/quantiles/observed/missing; missing duration tidak diisi nol. Contoh `[100,200,400]` ms mempunyai p50=200, p95=380, mean=700/3. Rasio ADAPTIVE/SINGLE_STAGE memerlukan jadwal case×repetition identik, seluruh scheduled units closed, coverage lengkap dan denominator positif; selain itu NE. Ringkasan subset teramati tetap deskriptif.

Biaya memakai `aggregateAccounting()` OBS-02 atas actual calls, price snapshots dan resources. Parent/execution/mode/purpose harus terikat ke observasi yang sama. Duplicate identical attempts tidak menambah biaya; konflik ditolak. ONLINE memasukkan query embedding, rerank, LLM, rewrite dan retries; judge/document indexing/warmup mempunyai phase terpisah. Hosting yang mencakup attempts dihitung sekali melalui alokasi. Exact decimal total/known subtotal disimpan; statistik biaya menggunakan representasi number USD, tidak mengganti ledger exact.

Mean LLM token memakai input+output seluruh calls ONLINE; cache read/write adalah subset input dan reasoning subset output, tidak ditambahkan kembali. Provider total token juga dilaporkan tersendiri dengan missing coverage. Unit BGE tidak diubah menjadi token LLM. Unknown billing/query cost membuat total/rasio biaya null dengan known subtotal terpisah. Fase yang terbukti tidak dipanggil boleh nol menurut proof accounting OBS-02, bukan karena daftar observasi kosong.

Retry rate adalah parent dengan actual provider/schema retry pada salah satu child / seluruh closed parents. Missing retry inventory dilaporkan NE; stage escalation, scheduled retry yang belum benar-benar dieksekusi, dan replay bukan retry aktual. Adapter trace menghitung retry dari unique actual ONLINE attempt accounting, bukan hanya event retry_scheduled. Legacy attempt tanpa accounting menahan kepastian retry count.

Out-of-syllabus frequency mencakup seluruh output yang dapat diperiksa, **termasuk output yang ditolak post-validation karena melanggar katalog**. Denominator conditional output, jumlah judgment yang hilang, unassessable scheduled children dan parent violations / seluruh scheduled parents dilaporkan terpisah. Skor rubric syllabus compliance tetap metrik lain; tidak otomatis diberi 1 karena validator lolos.

## Bukti verifikasi dan handoff

Probe DS-01 mencakup 32 child × tiga mode = 96 kombinasi. Karena qrels masih provisional, hasil yang diharapkan adalah **0 skor final, 58 NE, dan 38 N/A** (32 LLM_ONLY serta enam RAG rejection). k=4 pada probe hanya fixture untuk gate, bukan parameter yang dipilih dari pilot. Isi kasus/profil/reference/qrels DS-01 tidak dimutasi atau dianggap telah mendapat sign-off. Tiga hash tooling pada manifest DS-01 sudah stale pada commit awal sesi; [audit refresh binding](../../research/evaluation/eval-01-v1/ds01-binding-refresh.json) menyimpan hash lama/baru dan commit baseline. Hanya metadata manifest diperbarui agar checker kembali dapat dipakai; bukti verifikasi DS-01 historis dipertahankan.

Test meliputi hitungan manual untied/tied retrieval, exhaustive permutation check, dedup source/guidance, qrels incomplete, empty vs missing, 12 kombinasi applicability, Q/parent missing, lima repetition dan tiga pair populations, missing route/F1, escalation failure, schema/domain/error, unknown billing, hosted charges, replay, child correlation, strict batch serta trace runner FAST/DEEP nyata dengan provider fixture. `npm run check` exit 0: 882 test repository lulus, termasuk 44 test EVAL-01, beserta audit INF/DATA/DS/EVAL, kontrak/OpenAPI, boundary 153 berkas runtime TypeScript, typecheck, lint, format dan build. Setelah pemisahan kelompok import, lint serta 44 test/probe EVAL-01 diperiksa ulang dan lulus. Runtime aktual Node 24.22.1; pin proyek 24.22.3 dipertahankan. `git diff --check` dan pemeriksaan tautan lokal juga lulus. Suite penuh memakai akses subprocess/fixture HTTP lokal; tidak ada provider nyata atau paid call.

Berikutnya TEST-01/02 dapat menguji kontrak evaluator dan runtime memakai fixtures; OPS-01 tetap terpisah. Corpus yang dilengkapi memerlukan snapshot/chunk/index baru serta revisi DS-01/mapping/qrels sebelum kalibrasi final EVAL-02. Main dataset, validasi manusia, judge/ICC, pilot berbudget, provider revision dan manifest freeze belum diselesaikan oleh EVAL-01.
