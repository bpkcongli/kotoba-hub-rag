# EXP01-F4 — Discovery dan validation melalui service lokal

Tanggal: 9 Desember 2026. Status pelaksanaan: **dua cohort selesai**.
Status parameter: **belum terkalibrasi**, macro-F1 validation belum mencapai 0,80.
Task EXP01-F4 tetap terbuka; runtime NOT_READY_FOR_MAIN.

## Otorisasi dan kontrol

Pengguna menyetujui rancangan/grid terlebih dahulu, kemudian meminta pelaksanaan
rencana dengan service lokal dan tanpa plafon biaya. Automatic approval review
menolak perintah pertama sebelum proses dibuat karena payload/destinasi belum
disebut eksplisit; percobaan tersebut menghasilkan nol provider call. Pengguna
kemudian mengonfirmasi: "Saya mengizinkan payload ke OpenAI dan HF, tanpa plafon biaya".

[Catatan izin eksplisit](../../research/experiments/exp-01-f4-v1/explicit-provider-consent-20261209.json)
mencakup input/profil sintetis, soal/jawaban dan excerpt silabus/rubric ke OpenAI
Responses dan HF router, dua cohort masing-masing 96 dispatch/192 total,
concurrency satu, tanpa warmup atau HTTP/provider/schema retry. Approval per plan
tersimpan sebelum dispatch. Izin ini tidak mencakup eksperimen utama, indexing,
judge berbayar atau tuning tambahan.

[Protokol awal](../../research/experiments/exp-01-f4-v1/protocol.json) dipertahankan
immutable dengan status proposal saat dibuat. Acceptance desain dan izin eksekusi
tersimpan terpisah; status proposal itu bukan penolakan pengguna terbaru. Dataset
DS-01 v3 tetap 24 kasus yang sama, tiga mode dan satu pengulangan pada setiap
cohort. Onboarding tetap satu parent dengan dua child. Dua cohort bukan 48 kasus
independen atau holdout baru. Main set tidak digunakan.

Kontrol tetap DENSE/top-k 5/candidate limit 20, evidence cap 8.192 unit
`utf8-bytes-v1`, index/chunking existing, generator/prompt/schema/validator bersama,
pool rerank 10, rewrite nonaktif, call cap 72 per operasi dan deadline 120 detik.
Model/endpoint existing tidak diganti; served revision tetap belum terverifikasi.
Cache query/response nonaktif; cache provider tetap dikelola provider dan diamati
melalui usage. Tidak ada reindex, fallback atau promosi default router.

## Run, artefak dan hasil terminal

| Cohort | Run | Parent sukses | Expected rejection | Failure tambahan | Actual calls |
| --- | --- | --- | --- | --- | --- |
| discovery | `discovery-20261209-r2` | 66/72 | 6 | 0 | 145 |
| validation | `validation-20261209` | 66/72 | 6 | 0 | 149 |

Pada setiap cohort seluruh 96 operasi ditutup: 87 sukses domain/HTTP 200 dan
sembilan expected rejection/HTTP 400. Nol failure tambahan, TIMEOUT, UNKNOWN atau
NOT_EXECUTED. Rejection berasal dari input yang memang mengharapkan penolakan,
bukan HTTP 400 provider evaluate seperti EXP-01 lama. Semua 24 operasi evaluate
per cohort menghasilkan HTTP 200 dan output domain valid. Ini tidak membuktikan
akurasi grading semantik atau menulis ulang 23 failure evaluate historis.

Seluruh mode pada setiap cohort mempunyai 22 parent sukses dan dua expected
rejection dari 24 parent. All-request error rate tetap 2/24 = 8,33%; expected-valid
error rate 0/22. Expected rejection dipertahankan dalam denominator, sehingga hasil
ini belum memenuhi batas error penelitian 2%. Schema/domain-valid output belum
membuktikan kualitas Jepang atau pedagogis.

Sebanyak 174 transcript generator aktual cocok dengan 174 actual generator
attempt. Total 294 call terdiri dari 117 query embedding, tiga rerank dan 174
generator. Semua berjenis INITIAL, nol retry; tidak ada document indexing, judge,
warmup atau rewrite. Daftar prepared-without-attempt, unaccounted-attempt dan
masalah rekonsiliasi kosong. Resume validation dengan transport yang dijaga
melewati seluruh 96 checkpoint, menghasilkan nol dispatch/transport call baru.

Arsip privat berada di `artifacts/exp-01-f4/{discovery-20261209-r2,validation-20261209}/`.
Masing-masing mempunyai plan/config/environment, approval/consent, ledger,
`export/` sembilan berkas plus manifest dan `analysis.json`. Ekspor EVAL-02
menyediakan 87 output scoreable dan sembilan unavailable per cohort; rating/ICC
belum dilakukan. Simpan direktori ignored ini bersama repository untuk audit.
[Hasil terstruktur](../../research/experiments/exp-01-f4-v1/results.json),
[manifest](../../research/experiments/exp-01-f4-v1/manifest.json) dan
[bukti verifikasi](EXP-01-F4-verification.json) mengikat artefaknya.

## Seleksi grid dan routing aktual

Discovery memakai v2 support 1/cosine disabled untuk mengamati fitur actual.
Seluruh 29 keputusan eligible adalah FAST; tiga label NONE dikecualikan, nol
missing. Macro-F1 aktual discovery 0,292683. Label/evaluation hanya masuk analyzer,
bukan fitur router atau generator.

Replay tujuh kandidat dilakukan setelah discovery berhenti, tanpa inference ulang:

| Kandidat | Macro-F1 replay |
| --- | --- |
| `baseline-v1` | 0.292683 |
| `v2-support-1-cosine-disabled` | 0.292683 |
| `v2-support-1-cosine-0.4` | 0.292683 |
| `v2-support-1-cosine-0.5` | 0.275000 |
| `v2-support-2-cosine-disabled` | 0.355556 |
| `v2-support-2-cosine-0.4` | 0.355556 |
| `v2-support-2-cosine-0.5` | 0.334683 |

[Selection record](../../research/experiments/exp-01-f4-v1/selection.json) memilih
`v2-support-2-cosine-disabled`: macro-F1 tertinggi seri dengan cosine 0,4, lalu
menang melalui predikat aktif lebih sedikit. Cosine 0,5 memberi satu false DEEP
pada label FAST tanpa meningkatkan DEEP recall. Baseline tetap disertakan dan
hasil semua kandidat dipertahankan. Tidak ada quota cabang atau pengubahan label.

Policy terpilih diikat pada plan validation baru sebelum dispatch. Validation
tidak menjalankan grid ulang. Confusion matrix aktual pada 29 operasi eligible:

| Expected | Predicted FAST | Predicted DEEP | Missing |
| --- | --- | --- | --- |
| FAST | 12 | 0 | 0 |
| DEEP | 16 | 1 | 0 |

Accuracy 13/29 = 0,448276; F1 FAST 0,60, F1 DEEP 0,111111; macro-F1 **0,355556**.
Recall label DEEP hanya 1/17 = 0,058824. Tiga NONE terpisah, nol missing decision
atau final path. Angka routing adalah diagnostik operasi dengan korelasi parent
onboarding; child bukan sampel independen untuk uji inferensial.

Hasil ini menunjukkan dua fitur kandidat belum cukup memisahkan kebutuhan
FAST/DEEP pada pilot tersebut. Coverage/dukungan selected evidence dan raw cosine
bukan ukuran kebutuhan penalaran domain secara menyeluruh, maupun retrieval
quality. Temuan ini tidak dipakai untuk mengubah label, menambah threshold setelah
hasil terlihat, atau menggunakan main set untuk tuning.

## Bukti cabang DEEP dan batas eksekusi

`pilot-006:ADAPTIVE:1/generate`, execution
`4f45bbe7-63bd-402b-bdce-72b4eecc84ed`, mengeksekusi DEEP dengan HTTP 200 dan output
domain valid. Trace membuktikan stage 1/2 sukses, scope dan hash retrieval sama,
tiga actual BGE reranker HTTP 200 dengan mapping `deep_reranked`, satu generator,
serta total enam model calls: dua query, tiga rerank batch dan satu generate.
Rewrite/provider retry/schema retry semuanya nol. Prediksi DEEP dan final path
sama-sama tercatat.

Escalation success adalah 1/1 = 1,00 pada gate evidence struktural dan domain
validity. Ini bukan recall label DEEP dan bukan bukti kualitas semantik atau
reliabilitas populasi dari satu sampel. Bukti cabang nyata terpenuhi pada scope
tersebut, tetapi macro-F1 tetap gagal target.

[Audit invariant live](../../research/experiments/exp-01-f4-v1/live-invariants.json)
membandingkan 29 pasangan initial retrieval SINGLE_STAGE/ADAPTIVE per cohort:
query/config/scope/ranked candidates serta config/selected context/budget awal
identik pada seluruh pasangan. Tiga pasangan rejection sebelum admission
terpisah. Maksimum stage aktual dua pada validation, tanpa rewrite. Seluruh
context READY, selected 3–5 chunk, maksimum evidence 7.880 unit dan reserve total
21.260 dari window 32.768. Tidak ada overflow atau pelepasan hard filters.

## Latency, usage dan biaya

Latency parent menjumlah durasi dispatch/checkpoint-through-response-body semua
child yang diwajibkan. Seluruh 24 parent per mode teramati; p50/p95 memakai
evaluator EVAL-01. Queue/cold start/network provider masuk durasi yang teramati,
namun tidak dapat dipisahkan tanpa telemetry remote.

| Cohort | Mode | p50 (detik) | p95 (detik) |
| --- | --- | --- | --- |
| discovery | LLM_ONLY | 4.190 | 8.369 |
| discovery | SINGLE_STAGE | 4.880 | 11.260 |
| discovery | ADAPTIVE | 5.031 | 8.409 |
| validation | LLM_ONLY | 3.820 | 9.881 |
| validation | SINGLE_STAGE | 5.324 | 21.079 |
| validation | ADAPTIVE | 4.503 | 14.429 |

Rasio p95 ADAPTIVE/SINGLE_STAGE validation 0,6845; rasio mean LLM input+output
1,0007. Campuran ini hanya mempunyai satu DEEP, satu pengulangan per kasus, dan
host/provider bersama; rasio latency tersebut bukan bukti efisiensi causal atau
keberhasilan seluruh kriteria penelitian. Rasio total online cost NOT_EVALUABLE
karena HF/hosting unknown.

| Cohort | LLM input | LLM output | Cached input | Known tariff subtotal USD | Fully priced direct calls |
| --- | --- | --- | --- | --- | --- |
| discovery | 192,212 | 24,363 | 113,172 | 0.43608317 | 87/145 |
| validation | 192,212 | 23,838 | 181,779 | 0.30882614 | 87/149 |

Gabungan known subtotal **USD 0,74490931** adalah estimasi tarif snapshot OBS-02,
bukan settlement atau total billing. HF, hosting dan total gabungan tetap null.
Usage seluruh 174 generator tersedia; usage/token HF tidak direkayasa dari teks.
Biaya call/retry dihitung sekali; tidak menjumlahkan detail dan subtotal ganda.
Input token kedua cohort sama, tetapi cached input validation jauh lebih tinggi;
selisih known subtotal antar-cohort tidak dapat diatribusikan kepada routing.
Counter evidence UTF-8 terpisah dari billed token provider.

## Perbaikan analyzer dan reproducibility

Analyzer awal mengelompokkan `executionId:null` pada rejection sebelum admission.
Ekspor memuat sembilan event demikian dari tiga mode; pemanggilan trace adapter
kemudian gagal dengan `Trace execution/mode berbeda`. Export dan ledger sudah
lengkap, sehingga defect ini tidak memerlukan inference atau penggantian failure.

Source analyzer asli yang diikat plan discovery diarsipkan sebagai
`research/experiments/exp-01-f4-v1/analysis-before-null-rejection-fix.ts`.
Discovery dianalisis melalui salinan dengan guard null
`analyze-null-rejection-fix.ts`, sementara seluruh source yang diikat plan masih
cocok. Rejection tanpa execution mendapat event list kosong; NONE/missing tidak
dipalsukan. Hasil discovery dibuat sekali pada file baru.

Guard kemudian diterapkan ke `tools/exp-00/f4-analyze.ts` sebelum prepare
validation. Typecheck/lint lulus. Plan validation mengikat analyzer yang diperbaiki;
analisis validation sukses pada sembilan rejection aktual sebagai regresi perilaku.
Perubahan hanya pada analisis offline; runtime, prompt, policy domain, dataset dan
hasil discovery tidak diubah. Plan discovery tetap menyimpan hash source lamanya;
`loadPlan` pada source terbaru akan menolaknya. Reproduksi discovery memakai
snapshot source yang cocok, kemudian adapter analisis yang hash-nya tercatat.
Jangan menulis ulang plan historis atau mengklaim source baru menjalankan run lama.

Plan discovery SHA-256:
`44d8519ea00d589acd9badb0d93f5ddeaeff2496bdb1bfcd3c21f039935b96ea`.
Plan validation SHA-256:
`4b2f169650d958f7dbdc1b9659ecb7eaebdb4cecd477d42765f9263fb63b23de`.

Node aktual 24.22.1; pin 24.22.3 belum diuji. Checks 999 unit/empat integrasi
sebelumnya tetap bukti snapshot offline yang disebut pada laporan awal, bukan
suite yang diulang setelah live analysis fix. Peneliti tetap validator akhir;
tidak ada klaim independent human validation atau rating AI aktual dari run ini.

## Keputusan dan pekerjaan yang masih terbuka

Pelaksanaan rencana yang diotorisasi selesai tepat 192 dispatch tanpa menambah
kuota cabang. Parameter tetap PROVISIONAL dan default router v1 tidak dipromosikan.
EXP01-F4 belum ditutup karena macro-F1 0,355556 <0,80; escalation success 1/1 tidak
mengatasi kegagalan klasifikasi tersebut. Tuning fitur/grid berikutnya memerlukan
rancangan/version dan scope baru; tidak dijalankan otomatis.

Top-k 5/cap 8.192/chunking existing tetap kontrol, belum terbukti optimal tanpa
qrels final dan rating semantik. Rating/ICC EVAL-02B, DS-02, review akhir, verified
served revisions dan EXP-02 tetap gate terpisah. Tidak ada eksperimen utama atau
freeze. Audit checksum 16 artefak privat dan sembilan ekspor EXP-01 lama tidak
menemukan mismatch; seluruh failure historis tetap tersimpan.

