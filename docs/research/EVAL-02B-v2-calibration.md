# EVAL-02B — Kalibrasi Codex dan rating manusia v2

Tanggal: 13 Desember 2026. Status: **DONE berdasarkan penerimaan akhir
peneliti; 87 sesi selesai, 86 assessment diterima dan satu invalid**. ICC(A,1) Q parent 0,865119
dengan CI95% [0,760768; 0,940162] dari 45 pasangan memenuhi ambang point 0,75.
Peneliti menerima hasil kalibrasi v2 dan meminta penutupan EVAL-02B pada
13 Desember 2026.

Kalibrasi ini memakai [instrumen v2](EVAL-02B-instrument-v2.md) dan output
validation router v3 DS-01 v4 yang sama dengan kalibrasi v1. Tidak ada output
generator, dataset, threshold atau repetition eksperimen baru. Seluruh 72 parent,
96 child slot, 87 output scoreable dan sembilan expected rejection dipertahankan.

## Keputusan penerimaan peneliti

Pada 13 Desember 2026 pukul 16.17 WIB, ADR menyatakan: “Saya terima hasil
kalibrasi judge, dan tolong tandai EVAL-02B sebagai DONE”.
[Catatan penerimaan](../../research/evaluation/eval-02-v2/acceptance-20261213/decision.json)
mengikat keputusan tersebut pada instrumen v2, konfigurasi Codex GPT-6.1 Sol
medium, cohort dan hasil yang dilaporkan. EVAL-02B ditutup berdasarkan penerimaan
peneliti atas hasil kalibrasi tersebut.

Enam ICC komponen di bawah ambang, 13 kelompok NE/N/A, enam CI yang ditahan,
satu respons invalid serta paparan hasil v1 tetap merupakan bagian dari hasil.
Penerimaan ini tidak menyatakan seluruh komponen mencapai ICC 0,75. EVAL-02 dan
freeze EXP-02 tetap ditangani pada task masing-masing; keputusan ini tidak
menjalankan inference atau eksperimen tambahan.

Berkas pada `execution-20261213/` dipertahankan sebagai snapshot sebelum
penerimaan, termasuk flag `finalCalibrationApproved: false` di dalamnya. Status
terbaru berada pada [current.json](../../research/evaluation/eval-02-v2/current.json)
dan catatan penerimaan. Salinan laporan dan pointer sebelum pembaruan disimpan
pada `acceptance-20261213/before-acceptance/`; pemetaan checksum historis dicatat
pada keputusan penerimaan.

Saat pencatatan penerimaan, tiga checksum source/test tooling v2 sudah berbeda
dari manifest pelaksanaan. Selisih tersebut dicatat pada keputusan penerimaan;
berkas tooling tidak diubah dan kesetaraan perilakunya tidak diasumsikan. Hash
hasil numerik, audit, verifikasi dan artefak penilaian tetap sesuai snapshot.

## Rating manusia dan penguncian

ADR mengonfirmasi di chat bahwa review rubric v2 dan 497 usulan carry-forward
disetujui, serta hasil Codex v2 belum dilihat. Semua 112 posisi komponen pending
memakai keputusan `REPLACE` dan sudah terisi. Fungsi resolusi existing memeriksa
rating, rationale serta inventaris klaim; 497 posisi carry-forward tetap sama
dengan sumber v1. Agent tidak memilih skor pengganti.

Sign-off dicatat pada 13 Desember 2026 pukul 15.01 WIB. Snapshot final dikunci
pukul 15.08.35,759 WIB, sebelum sesi judge v2 pertama dimulai. [Freeze
final](../../artifacts/eval-02/eval02b-v2-human-frozen-final-20261213/freeze.json)
mengikat sumber, lembar final, provenance komponen dan tooling yang dipakai.
Snapshot penguncian awal untuk pemeriksaan tetap disimpan; hanya snapshot final
yang dipakai pada ekspor dan analisis.

Kolom `notes` pada 96 child berisi `null`, sedangkan schema mengharuskan string.
Pada salinan resolusi, nilai ini dinormalisasi menjadi string kosong. Skor,
rationale dan klaim tidak diubah. Berkas kerja asli beserta salinannya tetap
tersedia untuk audit.

ADR sudah melihat skor Codex v1. Karena itu, hasil ini adalah
`POST_DISCLOSURE_RECALIBRATION`, dengan penguncian sebelum paparan hasil **v2**.
Hasil ini tidak membuktikan penilaian manusia baru yang independen dari v1.
Persetujuan review tidak sama dengan penerimaan reliabilitas judge untuk main.

## Pelaksanaan judge dan binding v2

Pengguna menyetujui langsung pengiriman input/profil sintetis anonim, output
generator, reference evaluator dan evidence silabus internal ke Codex/OpenAI,
87 sesi v2 serta penggunaan kuota/credits Codex. [Persetujuan
payload](../../research/evaluation/eval-02-v2/execution-20261213/direct-payload-consent.json)
dicatat terpisah dari persetujuan rating manusia. Dua permintaan peluncuran
sebelumnya ditolak automatic approval review sebelum proses dibuat; keduanya
tidak dihitung sebagai sesi judge atau failure assessment.

Konfigurasi tetap GPT-6.1 Sol, reasoning medium, CLI resmi 0.177.3 yang dipasang
hanya di `/tmp`. Setiap paket mendapat thread baru dan direktori kerja kosong;
hanya prompt anonim paket tersebut yang diberikan. Skor manusia serta mapping
mode/kasus tidak diberikan kepada judge. Repository instructions, skills,
memories, apps dan tools diminta nonaktif; event aktual diaudit untuk membuktikan
tidak ada penggunaan tool. Instruksi/interface standar client tetap merupakan
batas isolasi. Pemilihan model merupakan attestasi operator, bukan konfirmasi
served revision oleh provider.

Sesi pertama divalidasi sebelum sisa scope dijalankan. Maksimum tiga sesi
paralel, tanpa operator retry atau fallback. Checkpoint dibuat sebelum dispatch;
task yang sudah mempunyai checkpoint tidak dikirim ulang. Respons mentah tidak
diperbaiki. Validator mempertahankan assessment invalid, failure, unknown dan
slot tanpa output sebagai status tersendiri.

Enam hash tooling pada manifest persiapan v2 sudah tidak cocok dengan source
di HEAD sebelum pekerjaan ini. Penyebabnya tidak diasumsikan hanya formatting.
Manifest historis tidak ditulis ulang. Jalur
[v2-workflow.ts](../../tools/eval-02/v2-workflow.ts) memverifikasi ulang semua
binding instrumen/data dan paket, mencocokkan input/output/evidence terhadap
cohort asal, lalu mengikat hash source aktual pada snapshot pelaksanaan baru.
Hanya overlay reference evaluator recommend dan ID anonim yang berbeda dari
paket v1. Default CLI/impor v1 tidak diganti. Protokol dan manifest persiapan tetap
merupakan snapshot historis; keputusan aktivasi dan status aktual dicatat pada
`research/evaluation/eval-02-v2/execution-20261213/` serta `current.json`.

## Metode perhitungan

Analisis memakai implementasi ICC dan bootstrap existing. Desain tetap two-way
mixed, fixed ADR dan fixed judge, absolute agreement, single measurement,
`ICC(A,1)`. Threshold 0,75 berlaku pada point estimate, bukan batas bawah CI.
Nilai negatif dipertahankan; variasi target degenerat menghasilkan NE.

CI95% memakai 10.000 bootstrap berstrata use case × complexity, dengan kasus
sebagai cluster, seed protokol v1 yang sama dan percentile type 7. Mode serta
child dalam kasus ikut bersama. CI ditahan jika ada draw yang undefined; jumlah
draw tetap dilaporkan. Komponen tidak dipool sebagai target independen.

Q parent memakai empat bobot 0,25 yang sama. Difficulty normalize tetap N/A dan
Q onboarding tetap null tanpa reweight. Pasangan tidak lengkap tidak diberi nol;
coverage seluruh scheduled outcomes dilaporkan terpisah. Subgroup mode, locale,
level dan complexity merupakan diagnostik, dengan CI null sesuai analyzer.

## Hasil

Scope 87 sesi ditutup pada 13 Desember 2026 pukul 15.34.15 WIB. Seluruh sesi
menghasilkan respons JSON dan lolos audit proses; strict importer menerima 86
assessment serta menolak satu respons. Tidak ada failure proses, timeout,
unknown, task yang tidak dieksekusi, operator retry, fallback atau penggunaan tool.
Sembilan expected rejection sumber tetap dipertahankan.

Respons `pilot-019 / ADAPTIVE / normalize` ditolak karena `requestSha256`
tidak memenuhi pola 64 karakter heksadesimal huruf kecil. Respons mentah
dipertahankan, tanpa perbaikan metadata atau penilaian ulang. Ini mengurangi
pasangan komponen normalize, tetapi tidak mengurangi Q parent yang memang
tidak mencakup onboarding.

| Ukuran                  |          V1 historis |                   V2 |
| ----------------------- | -------------------: | -------------------: |
| Assessment diterima     |                   83 |                   86 |
| Pasangan Q lengkap      |                   42 |                   45 |
| ICC(A,1) Q              |             0.752064 |             0.865119 |
| CI95% Q                 | [0.670941; 0.807555] | [0.760768; 0.940162] |
| Bias Q, judge − manusia |             0.017105 |            -0.036411 |
| MAE Q                   |             0.060005 |             0.061252 |

Point Q v2 memenuhi ambang 0,75. Seluruh 10.000 bootstrap Q terdefinisi. Sebanyak
45 pasangan berasal dari 15 kasus generate/evaluate; 24 parent onboarding dan
tiga generate expected rejection tidak membentuk pasangan Q. Semua 72 parent
tetap masuk accounting. Nilai v1–v2 merupakan perbandingan deskriptif dengan
rating, coverage dan realisasi judge berbeda. ICC yang lebih tinggi tidak
membuktikan penurunan MAE atau efek kausal instrumen.

### ICC per operasi dan komponen

Dari 28 kelompok, 15 mempunyai ICC terdefinisi: sembilan mencapai 0,75 dan
enam di bawahnya. Dua belas kelompok memiliki variasi degenerat; satu kelompok
difficulty normalize N/A. Kesepakatan skor konstan tidak diberi ICC 1.

| Operasi   | Komponen               | Pasangan |  ICC(A,1) | CI95%                 | Draw undefined/attempted |
| --------- | ---------------------- | -------: | --------: | --------------------- | -----------------------: |
| generate  | faithfulness           |       21 |  0.858901 | [0.750395; 0.972664]  |                  0/10000 |
| generate  | answer_correctness     |       21 |  0.807692 | [0.676056; 1.000000]  |                  0/10000 |
| generate  | target_skill_adherence |       21 |  0.587629 | [0.379562; 0.777778]  |                  0/10000 |
| generate  | difficulty_fit         |       21 |  0.600000 | ditahan               |                628/10000 |
| generate  | response_relevancy     |       21 | -9.71e-17 | [-3.75e-16; 4.37e-16] |                  0/10000 |
| generate  | profile_alignment      |       21 |  0.361702 | [-5.10e-16; 0.439024] |                  0/10000 |
| generate  | syllabus_compliance    |       21 | -1.46e-16 | ditahan               |               2498/10000 |
| evaluate  | faithfulness           |       24 |  0.501460 | [0.226270; 0.870879]  |                  0/10000 |
| evaluate  | answer_correctness     |       24 |        NE | tidak dihitung        |                      0/0 |
| evaluate  | target_skill_adherence |       24 |        NE | tidak dihitung        |                      0/0 |
| evaluate  | difficulty_fit         |       24 |        NE | tidak dihitung        |                      0/0 |
| evaluate  | response_relevancy     |       24 |        NE | tidak dihitung        |                      0/0 |
| evaluate  | profile_alignment      |       24 |        NE | tidak dihitung        |                      0/0 |
| evaluate  | syllabus_compliance    |       24 |        NE | tidak dihitung        |                      0/0 |
| normalize | faithfulness           |       19 |  0.827586 | [0.687500; 0.938416]  |                  0/10000 |
| normalize | answer_correctness     |       20 |  0.936455 | ditahan               |                651/10000 |
| normalize | target_skill_adherence |       20 |  1.000000 | ditahan               |               2534/10000 |
| normalize | difficulty_fit         |        0 |       N/A | tidak dihitung        |                      0/0 |
| normalize | response_relevancy     |       20 |  0.791209 | ditahan               |               2534/10000 |
| normalize | profile_alignment      |       20 |  1.000000 | ditahan               |               2534/10000 |
| normalize | syllabus_compliance    |       20 |        NE | tidak dihitung        |                      0/0 |
| recommend | faithfulness           |       21 |  1.000000 | [1.000000; 1.000000]  |                  0/10000 |
| recommend | answer_correctness     |       21 |        NE | tidak dihitung        |                      0/0 |
| recommend | target_skill_adherence |       21 |        NE | tidak dihitung        |                      0/0 |
| recommend | difficulty_fit         |       21 |  1.000000 | [1.000000; 1.000000]  |                  0/10000 |
| recommend | response_relevancy     |       21 |        NE | tidak dihitung        |                      0/0 |
| recommend | profile_alignment      |       21 |        NE | tidak dihitung        |                      0/0 |
| recommend | syllabus_compliance    |       21 |        NE | tidak dihitung        |                      0/0 |

Enam CI ditahan karena terdapat draw undefined, termasuk beberapa kelompok
dengan point tinggi. Draw tersebut tetap dihitung; CI tidak dihitung ulang
hanya dari draw yang terdefinisi. Angka negatif yang mendekati nol pada tabel
adalah hasil floating-point dan dipertahankan pada JSON, tanpa clipping.

### Selisih dan batas penerapan

Terdapat 581 pasangan komponen numerik dari 672 posisi terjadwal; 44 berbeda
dan 91 tidak lengkap atau N/A. Sebanyak 25 selisih berasal dari generate,
14 dari evaluate, lima dari normalize dan nol dari recommend. Pasangan
komponen ini adalah accounting diagnostik, bukan 581 target independen untuk
satu ICC gabungan.

Faithfulness evaluate masih menjadi masalah utama: ICC 0,501460, bias
judge − manusia −0,245999 dan MAE 0,279530. Pada `pilot-014`, ADR menganggap
reference pada input dan policy natural ellipsis cukup untuk menilai jawaban
yang hanya menghilangkan 私は. Judge tetap meminta bukti aturan penerapan
linguistik yang lebih spesifik. Pada `pilot-009`, exact match dengan reference
input mendukung makna/keputusan benar bagi judge, tetapi belum dianggap cukup
untuk klaim naturalness dan skor maksimal. Ini menunjukkan perbedaan penerapan
entailment yang masih tersisa; laporan ini tidak mengubah verdict kedua pihak.

Pada generate, ICC adherence 0,587629, difficulty fit 0,600000 dan profile
alignment 0,361702 belum mencapai ambang. Relevancy mendekati nol meskipun
MAE 0,142857; kepatuhan silabus juga mendekati nol dengan MAE 0,023810. Skala
yang kurang bervariasi ikut memengaruhi interpretasi ICC, sehingga bias, MAE
dan coverage tetap disajikan. Contoh `pilot-002 / SINGLE_STAGE` mempunyai
relevancy manusia 1 dan judge 0,5 karena judge memasukkan kebutuhan register
target ke penilaian relevansi.

Inventaris klaim juga belum sepenuhnya sama pada evaluate: 167 klaim manusia
dibanding 137 klaim judge pada 24 output; jumlahnya berbeda pada 15 output.
Pada pasangan valid generate, normalize dan recommend, jumlah klaim masing-masing
sama (324/324, 68/68 dan 85/85). Kesamaan jumlah bukan bukti kesamaan proposisi
atau verdict. [Audit selisih](../../research/evaluation/eval-02-v2/execution-20261213/audit.json)
menyimpan ringkasan dan contoh perbedaan tanpa mengubah rating.

Point Q memenuhi kriteria protokol; enam ICC komponen tetap di bawah ambang.
Peneliti telah menerima hasil kalibrasi v2 sebagaimana dilaporkan dan menutup
EVAL-02B. Keterbatasan per komponen tetap dicatat untuk handoff EVAL-02 dan
review sebelum EXP-02. Penelitian belum freeze.

## Verifikasi dan batas

Typecheck dan lint untuk tooling baru lulus. Lima berkas test yang dijalankan
langsung pada Node 24.22.1 menghasilkan 38 test lulus: impor v2, rating manusia,
judge, kalibrasi dan analisis. Workflow dijalankan pada Node 20.20.0 melalui tsx;
patch pin proyek 24.22.3 tidak tersedia. Tidak ada perubahan runtime service. Analisis ulang pada Node 24 menghasilkan
seluruh ICC, CI, pasangan selisih dan subgroup yang identik dengan hasil Node 20.
Sebanyak 29 point ICC juga diperiksa ulang melalui dekomposisi sum of squares
dengan toleransi 1e-10. Rekonsiliasi membuktikan 87 thread unik, seluruhnya
dimulai setelah freeze manusia, dengan nol tool events.
[Catatan checks](../../research/evaluation/eval-02-v2/execution-20261213/checks.json)
membedakan pemeriksaan terarah dari full repository check.

Review subagent hanya mencakup uraian dan potongan kode yang disediakan parent;
tidak ditemukan defect konkret pada bahan tersebut. Subagent tidak mempunyai
akses filesystem atau menjalankan test, sehingga tidak ada klaim review kode
atau verifikasi rumus secara independen. Pemeriksaan numerik dan artefak aktual
dilakukan oleh agent utama. Pemeriksaan struktur tidak menggantikan review
semantik atau validasi manusia.

Hasil hanya berlaku pada pilot dan pasangan penilai/config ini. Paparan hasil
v1, ukuran sampel serta perubahan coverage membatasi perbandingan v1–v2.
Perubahan ICC tidak boleh ditafsirkan sebagai efek kausal perbaikan instrumen.
Usage/biaya internal Codex, jumlah model call/retry internal provider dan served
revision yang tidak teramati tetap null. Biaya judge dipisahkan dari biaya
generator/embedding/rerank cohort sumber. Kapasitas manual belum dapat dihitung
tanpa waktu aktif manusia yang terukur.

## Artefak dan reproduksi

- [Hasil numerik](../../research/evaluation/eval-02-v2/execution-20261213/results.json), [verifikasi](../../research/evaluation/eval-02-v2/execution-20261213/verification.json) dan [audit](../../research/evaluation/eval-02-v2/execution-20261213/audit.json).
- [Status dan binding pelaksanaan](../../research/evaluation/eval-02-v2/execution-20261213/execution.json).
- [Paket judge v2](../../artifacts/eval-02/eval02b-v2-codex-tasks-20261213/manifest.json).
- [Sesi dan respons mentah](../../artifacts/eval-02/eval02b-v2-codex-sessions-20261213/).
- [Workflow v2](../../tools/eval-02/v2-workflow.ts) dan [launcher/collector](../../tools/eval-02/v2-sessions.ts).
- [Pengujian impor v2](../../tests/unit/evaluation/v2-workflow.test.ts).
- [Official OpenAI CLI reference](https://learn.chatgpt.com/docs/cli/reference),
  diperiksa untuk opsi client; dukungan versi yang dipakai juga diperiksa melalui
  bantuan lokal CLI 0.177.3.

Analisis ulang ke direktori baru, tanpa inference:

```bash
node --import tsx --input-type=module - <<'JS'
import { analyzeV2 } from './tools/eval-02/v2-workflow.ts';
await analyzeV2(
  'artifacts/eval-02/eval02b-v2-human-frozen-final-20261213',
  'artifacts/eval-02/eval02b-v2-codex-tasks-20261213',
  'artifacts/eval-02/eval02b-v2-codex-sessions-20261213/submissions.json',
  '/tmp/eval02b-v2-reanalysis-new',
);
JS
```
