# EVAL-02B — Kalibrasi judge dari pilot aktual

Lanjutan 13 Desember 2026: [audit rating manusia v1 ke v2](EVAL-02B-human-rating-audit.md)
menandai 609 posisi: 497 dapat dipertahankan sebagai usulan, 42 perlu dikonfirmasi
dan 70 perlu direvisi. Workspace baru menyediakan 112 komponen untuk diperiksa,
dengan skor asal, rationale dan inventaris sebagai bahan awal. Rating v1 tetap
utuh; review/penilaian manusia v2, sign-off dan ICC baru belum tersedia.

Pembaruan 13 Desember 2026: [instrumen v2](EVAL-02B-instrument-v2.md) memperjelas
reference recommend, unit klaim/evidence dan anchor bersama manusia–Codex untuk
kalibrasi berikutnya. Paket offline baru mempertahankan 72 parent/96 slot dengan
87 output scoreable dan sembilan expected rejection. Hasil dan rating v1 di bawah
tetap historis; belum ada penilaian atau ICC v2. Review semantik peneliti,
pemilihan penilai dan scope pelaksanaan berikutnya masih pending.

Tanggal: 13 Desember 2026. Status: **hasil ICC/CI dan audit tersedia; keputusan
akhir peneliti belum dicatat**. ICC parent Q mencapai 0,752064 dengan CI 95%
[0,670941; 0,807555] pada 42 pasangan lengkap. Point estimate melewati ambang
0,75, sedangkan hasil per komponen belum merata. Seluruh 87 sesi ditutup;
83 assessment valid, tiga invalid dan satu sesi gagal tetap dipertahankan.

## Hasil kalibrasi aktual

[Hasil terstruktur](../../research/evaluation/eval-02b-v1/calibration-results-20261213.json)
mengikat analisis, impor, ledger sesi dan arsip ADR pada cohort validation v3
DS-01 v4. Discovery dan pilot lama tidak digabungkan sebagai repetition lain.

| Item | Hasil aktual |
| --- | --- |
| Jadwal | 24 kasus, 72 parent, 96 slot operasi |
| Output generator scoreable / expected rejection | 87 / 9 |
| Sesi Codex dimulai / JSON dikembalikan | 87 / 86 |
| Assessment diterima / invalid / gagal | 83 / 3 / 1 |
| Unknown / not-executed / operator retry | 0 / 0 / 0 |
| Pasangan komponen lengkap | 560 dari 672 posisi terjadwal |
| Selisih komponen nonzero / sama | 87 / 473 dari 560 pasangan lengkap |
| Pasangan parent Q lengkap | 42 dari 72 parent; 15 kasus mempunyai pasangan lengkap |
| ICC(A,1) parent Q | 0,7520644148 |
| CI 95% parent Q | [0,6709407803; 0,8075550420] |
| Bootstrap parent Q | 10.000 valid, nol undefined |
| Point Q ≥0,75 | Ya; tidak ada syarat tambahan lower CI ≥0,75 |
| Actual served revision / total biaya judge | Unknown / null |
| Acceptance / main freeze | Pending / belum freeze |

Tiga assessment invalid adalah generate `pilot-001/LLM_ONLY`,
`pilot-004/LLM_ONLY` dan `pilot-007/ADAPTIVE`: nilai faithfulness tidak sama
dengan rasio dari claim inventory. JSON serta respons mentah tetap disimpan;
tidak ada perbaikan angka atau rejudge. Sesi gagal adalah
`pilot-019/SINGLE_STAGE/normalize` pada CLI 0.128.0. Tidak ada kegagalan proses
lain, timeout, penggantian model atau penggunaan tools pada log sesi.

Dari 30 parent tanpa pasangan Q lengkap, 24 adalah onboarding dengan Q null
tanpa reweight, tiga expected rejection generate, dan tiga generate dengan
assessment judge invalid. N/A dan NE dipertahankan menurut penyebabnya; keduanya
tidak diubah menjadi nol. ICC tidak mempool tujuh komponen sebagai target
independen dan tidak memasukkan repetition main yang belum dijalankan.

| Operasi | Faithfulness | Answer correctness | Target-skill adherence | Difficulty fit |
| --- | ---: | ---: | ---: | ---: |
| Generate | 0,514427 | 0,376963 | 0,049689 | 0,622222 |
| Evaluate | ≈0 | NE | NE | NE |
| Normalize | 0,992701 | 1,000000 | 0,919149 | N/A |
| Recommend | ≈0 | NE | NE | 0,801700 |

Tabel menampilkan point ICC, bukan mean kualitas output. Jumlah pasangan generate
18, evaluate 24, recommend 21; normalize 19 untuk faithfulness dan 20 untuk
komponen applicable lain. Normalize difficulty mempunyai nol pasangan karena
intrinsik N/A. Seluruh estimasi dan CI per kelompok tersedia di
`artifacts/eval-02/eval02b-calibration-20261213/icc-summary.csv`.

Dari 28 kelompok komponen, 15 mempunyai point ICC yang dapat dihitung: lima
mencapai 0,75 dan sepuluh berada di bawahnya. Tiga belas kelompok NE terdiri atas
12 kelompok dengan dua kolom rating konstan dan satu difficulty normalize N/A.
NE pada dua kolom konstan tidak membuktikan reliabilitas: sebelas kelompok
mempunyai rating sama-sama satu, tetapi correctness recommend mempunyai manusia
selalu satu dan judge selalu 0,5, dengan bias judge−human −0,5 dan MAE 0,5.

CI komponen tersedia pada enam kelompok. Sembilan kelompok dengan point terdefinisi
menahan CI karena sebagian draw bootstrap undefined, sesuai policy yang sudah
disetujui. Tidak ada pengulangan bootstrap sampai interval menjadi tersedia.
Estimasi negatif sangat kecil sekitar 10⁻¹⁶ pada beberapa kelompok tetap ada pada
JSON/CSV; tabel membulatkannya sebagai ≈0, bukan mengganti nilai raw.

## Audit selisih dan mismatch instrumen

Audit ini membandingkan paket, kontrak, reference dan rationale yang sudah dikunci;
tidak mengubah rating ADR atau Codex dan bukan penilaian manusia independen.
Seluruh 672 posisi perbandingan, termasuk missing/N/A, tersedia pada
`artifacts/eval-02/eval02b-calibration-20261213/disagreements.csv`.
Sepuluh kartu contoh memilih selisih terbesar per operasi × komponen primer,
dengan tie-break case ID/mode; ini pemilihan deskriptif sesudah scoring selesai.

1. **Reference recommend meminta alasan yang tidak tersedia pada DTO.**
   Reference `pilot-017` meminta penjelasan prioritas weak skill, sedangkan
   [schema recommend](../../contracts/v1/domain.schema.json) hanya menyediakan
   enam field tuple/target/difficulty/question types, tanpa field alasan.
   Judge memberi correctness 0,5 pada seluruh 21 output recommend, antara lain
   karena tidak ada penjelasan tekstual; ADR memberi satu karena tuple serta
   prioritas memenuhi snapshot/reference. Ini mismatch instrumen dan kontrak
   yang memerlukan keputusan peneliti sebelum revisi evaluator. Runtime/DTO
   tidak ditambah field baru untuk mengejar skor.
2. **Batas profesi dan register pada generate ditafsirkan berbeda.**
   `pilot-001/SINGLE_STAGE` meminta latihan identitas profesi, tetapi satu soal
   memakai nama “Mina”. ADR memberi target adherence 0,5; judge memberi satu
   dengan alasan kopula dan skill code tetap sesuai. Pada variasi soal yang
   menyediakan です dan だ tanpa clue register, ADR menilai kunci parsial,
   sedangkan judge menerima kunci satu. Perbedaan ini perlu adjudikasi tingkat
   severity, bukan hanya pemeriksaan JSON atau skill code yang sah.
3. **Unit klaim dan entailment evidence pada faithfulness belum konsisten.**
   Pada `pilot-007/LLM_ONLY/generate`, ADR menghitung 101/129 supported claims
   (0,782946), judge 20/99 (0,202020). Keduanya tidak memakai evaluatorReference
   sebagai supplied evidence, tetapi berbeda dalam pemisahan metadata,
   pemetaan skill, klaim difficulty dan dukungan yang dianggap cukup.
   Pada `pilot-010/LLM_ONLY/evaluate`, ADR memberi 2/7 dan judge 7/7;
   perbedaannya adalah apakah aturan penilaian dan teks input sudah mendukung
   inferensi atas padanan じゃありません/ではありません. Correctness tetap
   dipisahkan dari faithfulness. Audit ini tidak mengubah inventaris agar
   rasio menjadi sama.
4. **Severity pada normalize dan difficulty recommend berbeda.**
   `pilot-022/SINGLE_STAGE/normalize` mendapat target adherence nol dari ADR
   dan 0,5 dari judge: keduanya mengenali kode yang sah tetapi berbeda dalam
   menimbang kegagalan mengekstrak klaim positif. Pada
   `pilot-019/ADAPTIVE/recommend`, REMEDIAL versus acuan STANDARD dinilai 0,5
   oleh ADR dan nol oleh judge. Ini perbedaan anchor/severity; acuan difficulty
   recommend bukan field request atau syarat validator runtime.

Diagnostik kelompok juga tersedia pada
`artifacts/eval-02/eval02b-calibration-20261213/subgroup-bias.csv`.
Untuk faithfulness generate, rerata judge−human adalah −0,2642 pada LLM_ONLY
(lima pasangan), +0,0342 pada SINGLE_STAGE (tujuh) dan +0,0142 pada ADAPTIVE
(enam). Pada evaluate, LLM_ONLY +0,2337 (delapan), sedangkan kedua mode RAG nol
(masing-masing delapan). CSV mempertahankan denominator per locale, level dan
complexity; kelompok extreme generate hanya dua pasangan. Ini diagnostik
selisih penilaian pada sampel pilot, bukan estimasi pengaruh kausal mode atau
uji subgroup konfirmatori.

ICC parent Q yang melewati 0,75 tidak membuktikan setiap komponen andal.
Rekomendasi teknis adalah memperjelas mismatch reference/DTO, unit klaim,
entailment dan anchor pada versi evaluator baru, lalu mengalibrasi ulang hanya
pada pilot. Revisi tersebut belum diterapkan dan tidak termasuk izin 87 sesi
yang sudah habis digunakan. Peneliti dapat menerima hasil pada scope Q dengan
keterbatasan yang dinyatakan, memilih manual fallback dengan kapasitas memadai,
atau menetapkan kalibrasi ulang dalam versi/scope baru. Tidak ada pilihan yang
dianggap disetujui hanya dari hasil perhitungan.

## Usage, bukti dan keputusan akhir

Ledger mencatat 87 thread unik dan nol event penggunaan tools. Importer mencatat
86 referensi sesi yang mempunyai metadata lengkap; satu thread gagal tetap
tercatat pada ledger dengan metadata model/isolasi yang tidak dapat dibuktikan.
Perbedaan 87 versus 86 bukan sesi yang dihapus.

Usage CLI tersedia pada 86 sesi: subtotal 1.275.777 input dan 158.073 output,
atau 1.433.850 token input+output. Sebanyak 511.104 cached input adalah subset
input, dan 16.306 reasoning output adalah subset output. Usage sesi gagal serta
jumlah underlying model calls tetap unknown/null; total lengkap tidak diisi
nol. Biaya kuota/credits Codex tetap null, tanpa tarif token API atau penggabungan
ke biaya online generator.

Audit arithmetic independen memeriksa 29 kelompok ICC, coverage, aturan CI,
retensi sembilan expected rejection, Q onboarding null dan binding seluruh
input analisis. Delapan guard test launcher/collector memakai data sintetis,
terpisah dari hasil actual judge; 42 test evaluator sebelumnya tetap menjadi
bukti tooling. Hasil arithmetic bukan acceptance atau validasi semantik manusia.

Keputusan akhir peneliti masih **PENDING**. Tidak ada penerimaan judge atau
manual fallback yang dikarang oleh agent. Kapasitas manual fallback masih
unknown karena catatan waktu aktif pilot belum tersedia; bila dipilih,
perkirakan maksimal 2.400 slot dari waktu aktif per child dan konfirmasikan
kapasitas sebelum gate tersebut ditutup. EVAL-02B tetap terbuka sampai keputusan
serta scope penerimaan dicatat; penelitian belum freeze.

## Lanjutan setelah penilaian manusia

Peneliti menyatakan penilaian selesai dan mengonfirmasi: “Identitas penilai:
ADR, dan saya konfirmasi bahwa rating diselesaikan sebelum penilai melihat
skor Codex”. Berkas kerja yang terisi dipertahankan. Salinan frozen pada
`artifacts/eval-02/eval02b-human-frozen-20261212/rating-sheet.json` hanya
menambahkan identitas ADR dan waktu penguncian aktual
`2026-12-12T16:33:02.637809+00:00`; tanggal penilaian yang tidak dilaporkan
tetap unknown. Catatan freeze mengikat hash sumber, salinan final dan attestasi.

Seluruh 87 assessment lolos schema, anchor, claim/evidence binding, pointer
output dan rasio/jumlah klaim. Setelah applicability outcome dipulihkan,
96 slot × tujuh komponen memuat 587 rating OK, 84 N/A dan satu NE
`NO_VERIFIABLE_CLAIMS`. Sembilan expected rejection tetap tercatat. Pemeriksaan
ini memvalidasi struktur dan konsistensi isian, bukan adjudikasi semantik oleh
agent. [Catatan progres](../../research/evaluation/eval-02b-v1/human-rating-progress-20261212.json)
memuat binding dan status pelaksanaan.

Sebanyak 87 task diekspor ke
`artifacts/eval-02/eval02b-codex-tasks-20261212`, dengan ZIP terpisah di path
yang sama bersufiks `.zip`. Task tidak memuat rating manusia atau mapping mode.
Percobaan CLI Codex 0.128.0 dengan GPT-6.1 Sol medium gagal sebelum thread judge
dibuat karena direktori state Codex read-only. Percobaan dengan eskalasi belum
dijalankan: automatic approval review menolak pengiriman output/evidence
internal ke Codex/OpenAI karena belum ada izin payload/destinasi yang spesifik.
Pertanyaan persetujuan 87 paket, penggunaan kuota/credits Codex dan state normal
`~/.codex` telah diajukan. Tidak ada retry inference, penggantian model atau
jalur alternatif untuk melewati penolakan tersebut.

Pemakaian CLI diperiksa terhadap [dokumentasi non-interactive mode resmi](https://learn.chatgpt.com/docs/non-interactive-mode)
dan [referensi konfigurasi](https://learn.chatgpt.com/docs/config-file/config-reference).
Dokumentasi mendukung sesi CLI baru, stdin dan logging JSONL; kemampuan isolasi
aktual tetap harus diperiksa dari sesi yang berhasil. Flag yang diminta saja
tidak membuktikan model terlayani, tidak adanya konteks tambahan, atau tidak
adanya penggunaan tools. Usage dan biaya judge tetap null.

## Eksekusi Codex yang disetujui

Peneliti menyetujui: “Setujui payload, layanan Codex/OpenAI, 87 sesi dan penggunaan
kuota/credits Codex”. [Catatan izin](../../research/evaluation/eval-02b-v1/codex-execution-consent-20261212.json)
mengikat manifest 87 paket anonim; rating manusia dan mapping mode tidak dikirim.
Izin mencakup login ChatGPT yang tersedia dan penulisan state normal Codex,
tanpa perubahan konfigurasi pengguna.

Sesudah akses dibuka, sesi pertama pada CLI 0.128.0 mengembalikan HTTP 400
`model_not_in_accessible_catalog`. Client tersebut juga gagal membaca katalog
karena nilai reasoning `max`. Sesi ini tetap FAILED dan tidak diulang.

[Catatan kompatibilitas](../../research/evaluation/eval-02b-v1/codex-client-compatibility-20261213.json)
mencatat pemasangan CLI resmi 0.177.3 hanya di `/tmp`, beserta integrity paket
serta hash katalog akun. Katalog terbaru memuat `gpt-6.1-sol` dengan effort
medium. Instalasi global 0.128.0 dan konfigurasi pengguna tidak diubah. Tidak ada
penggantian model, prompt, rubric atau schema. Versi client yang dipakai untuk
assessment yang dihasilkan adalah 0.177.3; served revision tetap unknown.

Sesi kedua menghasilkan assessment yang lolos validator. Sebanyak 85 paket
berikutnya dijalankan dengan maksimum tiga sesi bersamaan, checkpoint sebelum
dispatch dan satu proses per packet. Setiap sesi memakai cwd kosong tersendiri
serta prompt anonim dari ekspor; tidak ada akses ke rating ADR, mapping mode,
riwayat generator atau repository penelitian. Instruksi umum client dan
preferensi personal CBS tetap ada; preferensi CBS tidak berlaku pada cwd ini.
Antarmuka tools tetap tersedia meskipun flag menonaktifkan fitur. Karena itu,
isolasi dicatat terbatas pada konteks penelitian dan log wajib menunjukkan nol
penggunaan tools; tidak diklaim bahwa tools tidak didaftarkan pada model.

[Plan eksekusi](../../research/evaluation/eval-02b-v1/codex-execution-plan-20261213.json)
mengunci batas total 87 sesi, termasuk satu kegagalan awal. Launcher tidak
mengulang checkpoint yang sudah ada dan berhenti meluncurkan pekerjaan baru
bila ada kegagalan proses/unknown atau pelanggaran penggunaan tools. Assessment
invalid tetap disimpan untuk importer; tidak diperbaiki atau dinilai ulang.

Usage yang tersedia dari event CLI disimpan pada ledger sesi secara terpisah.
Cached input adalah subset input; reasoning adalah rincian output. Total yang
memerlukan usage sesi gagal tetap null, dengan subtotal serta coverage yang
diketahui. Metadata usage importer lama tetap null sesuai schema. Tarif token
API tidak dipakai sebagai tarif kuota/credits Codex; biaya aktual tetap null.

## Tooling impor dan analisis

Tiga berkas baru menyiapkan pekerjaan setelah judge tersedia:

- `human-rating.ts` memvalidasi lembar manusia terhadap template/packet awal,
  mapping, shared assessment validator dan inventaris klaim.
- `calibration-analysis.ts` menyusun 28 kelompok operasi × komponen serta
  parent Q terpisah, memakai ICC(A,1)/bootstrap existing. Tidak ada pooled ICC
  atas tujuh komponen. Missing, N/A, expected rejection dan Q onboarding
  dipertahankan, tanpa semantic zero atau pembagian ulang bobot.
- `calibration-cli.ts` memeriksa arsip sumber/frozen dan attestasi, mengimpor
  ulang raw submission melalui importer existing, lalu mengikat hasil ke hash
  dataset/instrumen/source tooling. Laporan selisih mencakup tanda judge−human,
  MAE, coverage dan diagnostik mode/locale/level/complexity. Subgroup kecil tidak
  diberi CI tambahan yang tidak dipraregistrasi.

Perintah validasi manusia yang telah dijalankan:

```bash
node --import tsx tools/eval-02/calibration-cli.ts human-verify artifacts/eval-02/eval02b-v3-validation-20261212 artifacts/eval-02/eval02b-human-frozen-20261212/freeze.json
```

Setelah `submissions.json` aktual tersedia, gunakan direktori laporan baru:

```bash
node --import tsx tools/eval-02/calibration-cli.ts analyze artifacts/eval-02/eval02b-v3-validation-20261212 artifacts/eval-02/eval02b-human-frozen-20261212/freeze.json artifacts/eval-02/eval02b-codex-tasks-20261212 submissions.json artifacts/eval-02/eval02b-calibration-report-new
```

Metode, prompt/rubric, konfigurasi judge dan manifest instrumen existing tidak
diubah. Tooling baru diikat terpisah dalam laporan task; hash historis pada plan
pilot dan bundle tetap dipertahankan. Semua laporan komputasi tetap
`finalCalibrationApproved=false` sampai peneliti menerima bukti aktual.

Verifikasi lanjutan pada Node 24.22.1: 42 test lulus (30 test instrumen existing,
12 test baru), termasuk alur CLI sintetis yang mengimpor ulang assessment,
mempertahankan 72 parent/96 slot, menolak overwrite dan menolak hash frozen yang
berubah. Typecheck, lint enam berkas baru, pemeriksaan format dan audit bundle
awal lulus. [Bukti lanjutan](EVAL-02B-human-rating-verification-20261212.json)
memisahkan hasil test sintetis dari rating manusia aktual; hasil test tidak
dianggap penilaian judge atau ICC proyek.

## Scope dan dependensi

Task bergantung pada EVAL-02A, EXP-00 dan EXP-01. Instrumen/rubric yang disetujui
pada EVAL-02A dipertahankan, dengan binding dataset v4 yang sudah tersedia.
Bahan berasal dari `artifacts/exp-01-f4/v3-validation-20261212-01/export/`.
Discovery, pilot lama dan smoke tetap menjadi cohort historis yang terpisah.
Pemilihan validation tidak menghapus failure discovery atau menggabungkan
observasi dua cohort sebagai repetition tambahan.

Tahap awal menyiapkan paket offline dan bukti keterlacakan. Runtime, policy,
dataset/reference, rubric, prompt, skema rating, metode ICC/CI dan konfigurasi
judge tidak diubah. Tahap persiapan awal tidak menjalankan inference; eksekusi
Codex berikutnya mengikuti scope dan izin terpisah di atas.

## Hasil persiapan awal

| Item | Hasil aktual |
| --- | --- |
| Kasus / parent / slot | 24 / 72 / 96 |
| Output siap dinilai | 87 |
| Expected rejection tanpa output | 9 slot, tetap dalam jadwal |
| Failure tambahan / timeout / unknown / not-executed | 0 / 0 / 0 / 0 |
| Rating manusia / judge terkumpul | 0 / 0 |
| ICC / CI / kapasitas fallback | Belum tersedia |
| Inference baru dalam persiapan ini | 0 |
| Usage/biaya sesi judge | Null; sesi belum dijalankan |
| Final calibration / main freeze | Belum disetujui / belum freeze |

Bundle disimpan pada `artifacts/eval-02/eval02b-v3-validation-20261212`.
Bagian `human` berisi template awal, salinan kerja, rubric/schema, indeks,
72 halaman bacaan anonim dan template pencatatan waktu untuk 87 child.
Arsip `artifacts/eval-02/eval02b-v3-validation-20261212-human.zip` hanya
memuat bagian manusia. Mapping privat tidak dibagikan kepada penilai.
Artefak lokal tersebut diabaikan Git; hash inventory dan keterlacakan sumber
dicatat pada bukti persiapan, tanpa menyalin isi silabus ke dokumentasi publik.

Mulai dari [panduan penilaian manusia](EVAL-02B-human-rating-guide.md).
Template kosong dan salinan kerja tidak dianggap sebagai rating yang diamati.
Tidak ada tugas judge yang diekspor pada tahap ini. Tooling ekspor tetap
tersedia untuk digunakan setelah rating manusia dikunci.

## Verifikasi

Perintah persiapan aktual:

```bash
npm run eval02:packets -- artifacts/exp-01-f4/v3-validation-20261212-01/export/eval02-input.json artifacts/eval-02/eval02b-v3-validation-20261212
npm run eval02:verify
npm run eval02:test
node docs/research/evidence/eval-02b-preparation-20261212/audit.mjs
```

Audit memeriksa checksum seluruh ekspor sumber dan bundle awal, plan/cohort,
hash transcript aktual, korespondensi satu-ke-satu slot/packet/mapping,
kesamaan output dan evidence terhadap sumber, field identitas yang tidak
ditampilkan pada packet, serta tidak adanya rating pada template awal.
Inventaris arsip manusia diperiksa saat pembuatan; SHA-256 arsip diikat dalam
bukti persiapan. Audit tidak membuktikan blinding sempurna dari gaya keluaran
atau kelengkapan semantik inventaris klaim yang belum dinilai manusia.
Hasil aktual tersedia pada [bukti verifikasi](EVAL-02B-preparation-verification-20261212.json).

Instrumen diverifikasi kembali pada Node 24.22.1. Selain `eval02:test` yang
melaporkan tiga berkas suite, ketiga berkas dijalankan langsung dengan
`node --import tsx tests/unit/evaluation/<nama>.test.ts`: calibration 15,
packets enam dan judge sembilan test, seluruhnya lulus. Pemeriksaan format
berkas baru dan `git diff --check` lulus. Pin Node 24.22.3 belum diuji.

Review subagent terpisah sempat dicoba, tetapi sesi reviewer tidak mempunyai
tool filesystem/exec. Tidak ada temuan atau klaim review independen dari sesi
tersebut; verifikasi persiapan dilakukan oleh agent utama.

## Handoff dan acceptance yang tersisa

1. Rating ADR dan attestasi blinding sudah dikunci; kapasitas manual fallback
   belum diukur karena catatan waktu aktif masih kosong.
2. Selesaikan scope Codex GPT-6.1 Sol medium yang sudah disetujui, pada
   sesi baru per packet tanpa tools atau konteks repository. Impor JSON dan
   metadata sesi aktual, pertahankan seluruh failed/unknown/missing attempts.
3. Validasi rating manusia dan pasangan dengan mapping privat. Susun ICC per
   operasi × komponen serta parent Q terpisah memakai agregasi EVAL-01;
   tujuh komponen tidak dipool sebagai target independen. Tooling baru di atas
   menyediakan validasi manusia dan penyusunan pasangan; hasil aktual tetap
   menunggu submission judge.
4. Hitung ICC(A,1), CI 95% dengan 10.000 bootstrap cluster kasus terstratifikasi,
   coverage dan bias per operasi/locale/level/kelompok kasus. Nilai negatif
   tetap dilaporkan; missing bukan nol; CI ditahan bila ada draw undefined.
5. Peneliti menerima point ICC ≥0,75 atau menyetujui manual fallback dengan
   kapasitas memadai. Ukur waktu pilot dan estimasikan kebutuhan maksimal
   `2400 × detik_per_child / 3600` jam. Catat versi evaluator dan keputusan
   analisis untuk REVIEW-01/EXP-02. Tidak ada syarat tambahan lower CI ≥0,75.

EVAL-02B dan task induk EVAL-02 tetap terbuka. Qrels final, DS-02, provider
revision, keputusan estimand/effect equivalence dan freeze tetap gate terpisah.
