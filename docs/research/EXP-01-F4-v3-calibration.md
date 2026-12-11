# EXP01-F4 - Kalibrasi router v3 pada pilot DS-01 v4

Tanggal: 12 Desember 2026. **EXP01-F4 DONE. Discovery dan validation selesai;
target routing pilot tercapai dan hasil diterima peneliti.** Threshold terpilih
adalah `v3-support-1-signals-1`. Metadata policy tetap `PROVISIONAL`, default
service tetap router v1, dan penelitian belum siap main atau freeze.

[Hasil terstruktur](../../research/experiments/exp-01-f4-v2/calibration-results-20261212.json),
[seleksi grid](../../research/experiments/exp-01-f4-v2/calibration-selection-20261212.json),
[policy validation](../../research/experiments/exp-01-f4-v2/validation-policy-20261212.json)
dan [audit live](EXP-01-F4-v3-calibration-live-verification.json) menyimpan hasil
serta binding. Hasil lama EXP-01/F4 dan smoke tiga kasus tetap historis.

## Scope, izin, dan kontrol

Task EXP01-F4 bergantung pada EXP-01, ADP-01/02, RAG-02, EVAL-01 dan tindak lanjut
F1/F2/F3. Input aktif adalah 24 kasus DS-01 v4 yang telah disetujui, dengan 32
operasi: 12 berlabel FAST, 17 DEEP dan tiga NONE. Onboarding tetap satu parent
dengan normalize/recommend sebagai child; 29 keputusan eligible bukan 29 kasus
independen. Input, label, reference, rubric dan index tidak diubah dalam task ini.

Peneliti meminta kalibrasi menggunakan service lokal dan biaya tanpa plafon.
[Catatan izin](../../research/experiments/exp-01-f4-v2/calibration-consent-20261212.json)
mengikat rancangan/grid/source aktual. Sesudah automatic approval review meminta
kejelasan tujuan dan payload, peneliti secara eksplisit menjawab
"Setujui payload, HF/OpenAI, dan biaya tanpa plafon" untuk discovery dan validation,
maksimal 192 dispatch. [Konfirmasi provider](../../research/experiments/exp-01-f4-v2/calibration-explicit-provider-consent-20261212.json)
mencakup query sintetis ke HF serta profil sintetis dan evidence silabus privat
ke model OpenAI yang sudah dikonfigurasi. Service dan Qdrant lokal; inference
tetap remote. Preflight lokal lulus sebelum dispatch, tanpa bypass.

Masing-masing cohort menjalankan 24 kasus x tiga mode x satu repetition:
72 parent dan 96 operasi. Discovery mengumpulkan fitur v3 aktual dan mereplay
delapan kandidat; validation memakai policy terpilih pada plan/config baru tanpa
replay atau tuning ulang. Urutan counterbalance EXP-00 tetap, concurrency 1,
tanpa warmup/cache query-response, nol retry HTTP/provider/schema. Cache provider
dikelola provider dan diamati melalui usage.

Kontrol retrieval/generasi tetap DENSE, top-k 5, candidate limit 20, evidence cap
8.192 unit `utf8-bytes-v1`, rerank pool 10, rewrite nonaktif, maksimal dua stages.
Cap tersebut bukan token tagihan provider. Provider/model/prompt/schema/validator,
hard filters, chunking dan index existing dipertahankan. Main set tidak dipakai.

## Pemilihan threshold

| Kandidat replay discovery | Macro-F1 | FAST menjadi DEEP |
| --- | ---: | ---: |
| baseline-v1 | 0,465789 | 0/12 |
| baseline-v2-support-2-cosine-disabled | 0,757467 | 0/12 |
| v3-support-1-signals-disabled | 0,465789 | 0/12 |
| **v3-support-1-signals-1** | **1,000000** | **0/12** |
| v3-support-1-signals-2 | 0,683636 | 0/12 |
| v3-support-2-signals-disabled | 0,757467 | 0/12 |
| v3-support-2-signals-1 | 1,000000 | 0/12 |
| v3-support-2-signals-2 | 0,896057 | 0/12 |

Dua kandidat mencapai macro-F1 1. Setelah tie-break false escalation FAST yang
sama, minimum support 1 menang karena lebih sedikit predikat tambahan aktif.
Tidak ada target kuota DEEP. Policy terpilih sama dengan kandidat awal v3:

```json
{
  "version": "exp01-f4-router-v3",
  "calibrationStatus": "PROVISIONAL",
  "minUniqueCandidates": 1,
  "minSelectedChunks": 1,
  "minSkillCoverage": 1,
  "minTargetSelectedSupport": 1,
  "minWeakestTargetCosine": null,
  "minInputSignalCount": 1
}
```

Gate evidence tetap independen dari sinyal input. Threshold sinyal 1 menerapkan
aturan OR lintas lesson/uncertainty/compositional/conflict sesuai operasi yang
telah dirancang. Label evaluasi hanya dicocokkan setelah keputusan router.
Baseline v1/v2 pada tabel adalah replay keputusan terhadap fitur stage-1 aktual
v3, bukan pengamatan output/biaya/latency counterfactual atau run live v2 baru.

## Hasil routing dan cabang nyata

Discovery dan validation menghasilkan confusion matrix identik:

| Label | Prediksi FAST | Prediksi DEEP | Missing |
| --- | ---: | ---: | ---: |
| FAST | 12 | 0 | 0 |
| DEEP | 0 | 17 | 0 |

Macro-F1, F1 DEEP, recall DEEP dan accuracy masing-masing 1,00 pada kedua cohort.
Tiga NONE tetap tercatat di luar denominator; tidak ada keputusan tak semestinya
pada NONE. Aktivasi DEEP 17/29 (58,62%) adalah diagnostik.

Per cohort, tiga DEEP mempunyai alasan campuran input dan evidence kurang.
Ketiganya berakhir dengan evidence final memadai menurut gate runtime serta
output domain valid: **escalation success 3/3 = 1,00**. Empat belas DEEP lainnya
hanya dipicu input dan juga sukses 14/14; kelompok itu tidak dimasukkan ke
denominator escalation success RES-01. Tidak ada eskalasi evidence-only sehingga
rasio kelompok tersebut null, bukan nol atau satu. Sampel tiga eskalasi kecil.

Seluruh 17 DEEP per cohort memiliki stage-2 retrieval sukses, attempt BGE reranker
HTTP 200, pemetaan pool-ke-skor bijektif, final evidence memadai dan output domain
valid. Ada 47 rerank batch calls per cohort, bukan 17 calls tunggal. Kecukupan
evidence menurut gate struktural tidak menggantikan qrels atau rating semantik.

## Outcome, latency, usage, dan biaya

| Cohort | Parent sukses | Expected rejection | Failure tambahan | Operasi sukses / rejection / failure |
| --- | ---: | ---: | ---: | --- |
| Discovery | 65 | 6 | 1 | 86 / 9 / 1 |
| Validation | 66 | 6 | 0 | 87 / 9 / 0 |

Seluruh 144 parent/192 operasi ditutup; nol TIMEOUT, UNKNOWN dan NOT_EXECUTED.
Failure discovery `pilot-007:SINGLE_STAGE:1/generate` adalah
`POST_VALIDATION_FAILED`: diagnosis `SOURCE_LANGUAGE_INVALID`, `questionIndex=13`
(indeks berbasis nol). Tidak ada retry atau perbaikan prompt/validator di tengah
run. Keberhasilan kasus itu pada validation tidak menghapus failure discovery dan
tidak membuktikan penyebab historis F3 telah diperbaiki.

Latency berikut adalah p50/p95 parent dalam detik, termasuk jumlah durasi child
onboarding dan seluruh 24 parent per mode, termasuk expected rejection:

| Cohort | LLM_ONLY p50 / p95 | SINGLE_STAGE p50 / p95 | ADAPTIVE p50 / p95 | Rasio p95 A/S |
| --- | ---: | ---: | ---: | ---: |
| Discovery | 2,991 / 9,036 | 4,513 / 8,715 | 6,339 / 19,177 | 2,2005 |
| Validation | 3,322 / 8,475 | 4,717 / 11,571 | 5,425 / 16,175 | 1,3979 |

Rasio validation berada di bawah target 1,50, sedangkan discovery melampauinya.
Kedua hasil dilaporkan; satu pengulangan pada host/provider bersama belum cukup
untuk menyatakan performa stabil. Statistik success/failure dan coverage lengkap
tersedia dalam hasil JSON. Rejection parent enam per cohort juga mempertahankan
lantai error semua request sebesar 8,33%; keberhasilan routing tidak menutup gate
reliabilitas main.

Rata-rata token LLM input+output per parent pada discovery adalah 1.620,792
(LLM_ONLY), 3.771,875 (SINGLE_STAGE), dan 3.819,792 (ADAPTIVE); pada validation
1.631,042, 3.783,000, dan 3.776,208. Rasio A/S masing-masing 1,0127 dan 0,9982.
Total kedua cohort 390.430 input dan 51.235 output, yakni 441.665 token LLM;
cached/reasoning adalah rincian subset yang tidak dijumlahkan lagi.

Tercatat **418 actual model attempts**: 150 query embedding, 94 rerank dan 174 LLM,
dengan 174 transcript generator. Nol retry/rewrite/repair. Accounting raw attempt
direkonsiliasi sekali, tanpa attempt hilang atau ganda. Usage LLM lengkap;
usage/billing HF yang tidak tersedia tetap null.

Subtotal estimasi tarif OpenAI discovery **USD 0,51596929** dan validation
**USD 0,31747918**, total **USD 0,83344847**. Biaya HF, hosting dan total lengkap
tetap null. Pricing direct-call lengkap mencakup 174/418 calls (41,63%);
subtotal known bukan total tagihan. Cache-read input berubah dari 80.859 menjadi
186.618 token, dan cache-write dari 105.759 menjadi nol. Perbedaan subtotal dan
latency antar-cohort tidak diatribusikan secara kausal ke routing. Rasio biaya
online lengkap A/S tidak evaluable. Tidak ada indexing atau judge call baru.

## Tooling dan verifikasi

Launcher baru `tools/exp-00/f4-v3-local.ts` memakai policy v3 dan binding review
protocol/grid/source. Analyzer `f4-v3-analyze.ts` mempertahankan outcome/missing,
mereplay grid hanya pada discovery, dan memisahkan alasan evidence/input melalui
`f4-v3-live-metrics.ts`. Binding source juga mencakup ketiga berkas tersebut.
Launcher/analyzer v2 tetap tersedia untuk riwayatnya. Tidak ada perubahan runtime
router, extractor, provider, schema atau prompt.

Preflight menemukan pin tooling lama yang tidak cocok pada manifest DS-01/EVAL-02.
[Perbaikan binding](../../research/experiments/exp-01-f4-v2/calibration-binding-repair-20261212.json)
mencatat hash sebelumnya dan aktual, dengan snapshot manifest sebelum perubahan.
Isi dataset, test dan skrip historis tidak ditulis ulang. Guard tetap aktif.

Pemeriksaan aktual:

- `npm run exp:test`: tujuh berkas suite lulus, termasuk dua test baru tentang
  denominator evidence dan input-only serta test harness 72 parent/96 slot.
- `npm run ds:check`: 12 test lulus, audit 24 kasus/32 operasi/96 request-schema
  checks lulus; metadata evaluasi tetap terisolasi.
- Dua berkas test router F4/v3 lulus; typecheck, lint tooling terdampak,
  architecture check, build, format berkas terdampak dan `exp:verify` lulus.
- Audit live memverifikasi 29/29 initial retrieval/context pairs per cohort,
  tiga pasangan rejection tanpa retrieval, scope stage 2, evidence cap,
  maksimal dua stages, nol rewrite/retry, 34 pemetaan rerank bijektif,
  418 ID attempt unik dan checksum seluruh ekspor.
- Semua 87 admitted executions per cohort mempunyai trace/response integrity
  VALID. Resume offline dengan transport yang menolak dispatch menghasilkan
  nol dispatch baru dan 96 skipped-started pada masing-masing cohort.

Runtime live dan checks final memakai Node 24.22.1; pin 24.22.3 belum diuji.
Typecheck awal juga lulus pada Node 20.20.0, sebelum checks Node 24. Full suite
repository dan integrasi Qdrant disposable tidak diulang; live memakai index lokal
yang sudah ada. Subagent reviewer tidak memiliki akses tool/filesystem sehingga
tidak ada klaim review repository independen atau validasi manusia dari subagent.

Ekspor validation sempat ditolak lock karena dipanggil saat analyzer masih
membuka ledger. Ekspor berurutan setelah analyzer selesai lulus; audit baru
dijalankan setelah ekspor lengkap. Insiden offline ini tidak menambah inference,
mengubah outcome, atau memerlukan pelepasan lock paksa.

## Keputusan dan batas penerapan

Pemilihan threshold dan validation teknis yang diminta telah selesai. Kedua target
routing minimal 0,80 tercapai pada pilot terbaru dengan policy yang sama. Artifact
validation dapat dipakai sebagai konfigurasi opt-in yang terukur untuk review
peneliti. Pada 12 Desember 2026, peneliti menginstruksikan "Oke, tolong tandai
EXP01-F4 sudah DONE". [Acceptance akhir](../../research/experiments/exp-01-f4-v2/calibration-final-acceptance-20261212.json)
mengikat hasil dan policy terpilih dengan SHA-256; EXP01-F4 ditutup. Parser policy
runtime masih memakai metadata `PROVISIONAL` dan default service tetap v1.
Penutupan administratif ini tidak menjalankan inference tambahan. Snapshot
sebelum acceptance serta status analyzer mentah tetap dipertahankan sebagai riwayat.

Kedua cohort mengulang 24 kasus yang sama; tidak ada holdout atau bukti generalisasi
main. Input/label telah direvisi sebelum task ini sehingga perbandingan dengan
live F4 lama bukan A/B dengan input identik. Top-k/cap/chunking tetap kontrol yang
divalidasi secara teknis, belum terbukti optimal secara semantik. Qrels final,
rating/ICC, DS-02, review akhir, revision provider dan EXP-02 tetap gate terpisah.
Tidak ada freeze atau eksperimen utama yang dijalankan.

## Reproduksi artefak

Direktori privat lokal:

- Discovery: `artifacts/exp-01-f4/v3-discovery-20261212-01`, plan SHA-256
  `251cd31ec39a0b740eee2427c56c69433b9c226f49a14767c697f97036d01efc`.
- Validation: `artifacts/exp-01-f4/v3-validation-20261212-01`, plan SHA-256
  `8fd6d4ed85b9169a9da3e1475c5f2cabbc1b03f01899146e8b3bd388d84b5e6f`.

Setiap direktori memuat plan, snapshot config/environment, review/scope, ledger,
analysis, ekspor EVAL-02 dan resume check. Artefak mentah berisi konteks privat
dan tidak ditambahkan ke git. Perintah audit hanya membaca artefak lokal:

```bash
node docs/research/evidence/exp-01-f4-v3-calibration-20261212/audit.mjs /tmp/f4-v3-audit-baru.json
```

Ringkasan hasil terstruktur dan hash artefak disimpan di repository. Snapshot
proposal protocol dan approval historis tetap; izin serta hasil terbaru dicatat
terpisah agar riwayat sebelum eksekusi tidak berubah menjadi klaim hasil.
