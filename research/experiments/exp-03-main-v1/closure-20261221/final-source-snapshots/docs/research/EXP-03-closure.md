# Penutupan EXP-03

Tanggal: 21 Desember 2026. Status: **DONE_WITH_DOCUMENTED_LIMITATIONS**.
Pelaksanaan main, review berstrata, seluruh batch judge, keputusan sumber
skor dan rekonsiliasi artefak sudah diselesaikan. Analisis perbandingan
ADAPTIVE, SINGLE_STAGE dan LLM_ONLY berada pada EXP-04.

## Keputusan provider dan scope penutupan

Peneliti menyatakan bahwa ChatGPT login dan Orbit dapat diperlakukan setara
karena keduanya memakai GPT 6.1 Sol medium. Pernyataan tersebut diterapkan
sebagai asumsi kesetaraan untuk audit judge gabungan pada data yang sudah
tersedia. Model dan reasoning pada checkpoint terpilih adalah
`gpt-6.1-sol` dan `medium`; identitas kedua provider tetap dipertahankan.

[Keputusan beserta kutipan asli](../../research/experiments/exp-03-main-v1/closure-20261221/provider-assumption-decision.json)
direkam sebelum perhitungan ICC gabungan. Ini merupakan amendemen
analisis pasca-main. Kesetaraan backend, served revision, precision dan
prompt internal provider tetap belum diverifikasi secara empiris.
Provider mengikuti urutan dispatch, sehingga data tidak membuktikan
ekuivalensi provider melalui randomisasi atau penilaian output identik.

Audit historis batch 24 tetap `MAIN_AUDIT_INCOMPLETE`. Audit baru berada
pada paket terpisah dengan basis
`RESEARCHER_ACCEPTED_MODEL_ALIAS_AND_REASONING_EQUIVALENCE_ASSUMPTION`.
Hasilnya berlaku dengan asumsi tersebut; status provider tidak ditulis ulang
menjadi satu provider yang telah diverifikasi. Keputusan ini tidak mengubah
rating, prompt, respons, output generator, ambang ICC atau aturan fallback.
Pekerjaan penutupan memakai nol sesi judge baru, nol inference provider dan
nol penilaian manusia baru.

## Audit reliabilitas main

Audit menggunakan 480 child sampel frozen dari 360 parent, termasuk 13
output unavailable dan tiga kegagalan judge dalam sampel. Ada 467 output
dengan rating manusia lengkap dan 464 dengan respons judge valid. Slot
tanpa skor yang layak tetap berada dalam denominator jadwal.

Metode tetap ICC(A,1), two-way mixed absolute agreement, single measurement;
gate memakai point estimate 0,75. CI95% memakai bootstrap kasus berstrata
10.000 replikasi dengan seed frozen. Seluruh mode/pengulangan dalam kasus
ikut cluster yang sama. Bootstrap ini tidak mengatasi dependensi antarkasus
yang berbagi lesson.

| Endpoint | Parent sampel terjadwal | Pasangan lengkap | Kasus dengan pasangan lengkap | ICC(A,1) | CI95% | Sumber komposit |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| Q4 generate/evaluate | 240 | 224 | 80 dari 80 | 0,845967 | [0,786063; 0,894112] | JUDGE_V2 |
| Q3 onboarding | 120 | 108 | 37 dari 40 | 0,996191 | [0,989452; 1,000000] | JUDGE_V2 |

Kedua komposit memenuhi gate point estimate. Masing-masing memiliki 10.000
bootstrap valid dan nol draw undefined. Ini menunjukkan kesesuaian komposit
judge terhadap rating ADR pada sampel dan asumsi yang diterima; belum
menunjukkan peningkatan kualitas metode RAG.

## Keputusan per komponen

Dari 28 kelompok operasi × komponen, enam memakai judge, 21 NE dan satu
N/A. Delapan belas kelompok `MANUAL_ALL_OR_NE` tetap NE karena penilaian
manual belum mencakup seluruh output kelompok. ICC main yang tinggi tidak
mengubah kebijakan pilot untuk kelompok tersebut.

Sembilan kelompok kandidat judge memperoleh keputusan berikut:

| Operasi | Komponen | ICC main | Keputusan |
| --- | --- | ---: | --- |
| Generate | Faithfulness | 0,747220 | NE, di bawah 0,75 |
| Generate | Answer correctness | 0,749840 | NE, di bawah 0,75 |
| Normalize | Faithfulness | 0,966171 | JUDGE_V2 |
| Normalize | Answer correctness | 1,000000 | JUDGE_V2 |
| Normalize | Target skill adherence | 1,000000 | JUDGE_V2 |
| Normalize | Response relevancy | 1,000000 | JUDGE_V2 |
| Normalize | Profile alignment | 0,905392 | JUDGE_V2 |
| Recommend | Faithfulness | 1,000000 | JUDGE_V2 |
| Recommend | Difficulty fit | 0,187528 | NE, di bawah 0,75 |

Gate memakai nilai penuh sebelum pembulatan. Difficulty normalize tetap
N/A. NE tidak diganti nol atau dipromosikan berdasarkan hasil kelompok lain.

Kelayakan komposit dan kelayakan komponen merupakan scope audit terpisah
yang sudah diterima pada EXP-02. Q4 menggunakan empat komponen raw judge
dengan bobot sama. Q3 memakai tiga komponen raw judge pada tiap child,
kemudian mean normalize/recommend. Komposit menggunakan satu sumber judge
yang lolos audit komposit; tidak disusun dari campuran komponen manual dan
judge atau dengan menghapus komponen NE dari bobot. Keputusan NE pada
pelaporan komponen tetap berlaku walaupun kompositnya layak digunakan.

## Cakupan skor yang diserahkan ke EXP-04

| Endpoint | Parent main terjadwal | Skor komposit tersedia | NE | Failure operasi di dalam NE |
| --- | ---: | ---: | ---: | ---: |
| Q4 | 1.200 | 1.116 | 84 | 67 |
| Q3 onboarding | 600 | 538 | 62 | 0 |
| Total | 1.800 | 1.654 | 146 | 67 |

NE pada Q4 terdiri dari 67 failure operasi, tujuh failure judge dan sepuluh
parent dengan komponen raw judge wajib yang tidak dapat dinilai. NE pada
Q3 terdiri dari satu failure judge dan 61 parent dengan komponen raw judge
wajib yang tidak dapat dinilai. Ketiadaan komponen wajib tidak diatasi dengan
reweighting. Semua parent/child terjadwal tetap disertakan; ketersediaan skor
per mode, kasus dan pengulangan harus diperhitungkan lagi pada EXP-04.

Handoff menyediakan [2.400 baris child](../../research/experiments/exp-03-main-v1/closure-20261221/quality-children.json)
dan [1.800 baris parent](../../research/experiments/exp-03-main-v1/closure-20261221/quality-parents.json),
termasuk identitas primer, status operasi/judge, sumber komponen, nilai
komposit serta alasan missing. Komponen yang tidak memenuhi syarat tidak
memiliki nilai numerik pada handoff; raw judge tetap tersedia di arsip impor.

## Pelaksanaan, failure dan biaya

[Rekonsiliasi sebelum keputusan provider](EXP-03-reconciliation-and-calibration-plan.md)
tetap menjadi bukti pelaksanaan: 120 kasus × lima pengulangan × tiga mode,
1.800 parent dan 2.400 operasi terpilih. Primer amendemen memiliki 2.333
operasi sukses dan 67 FAILED; seluruh failure berkode
`POST_VALIDATION_FAILED`. Primer asli memiliki 2.324 sukses, 70 FAILED dan
enam TIMEOUT dan tetap tersedia.

Inventaris aktual mencakup 2.411 eksekusi operasi, termasuk sembilan retry
primer amendemen dan dua retry sekunder historis. Pemilihan primer amendemen
memakai terminal berizin tanpa membandingkan hasil kualitas. Penyimpangan
pasca-main ini tetap dicatat untuk analisis sensitivitas terhadap primer asli.

Seluruh 24 batch judge terminal: 2.333 hasil terpilih, terdiri dari 2.325
valid dan delapan gagal. Ada 2.346 sesi aktual dengan ID unik, termasuk
13 failure historis yang kemudian dipulihkan. Semua 21 failure aktual
dipertahankan. Tidak ada sesi unknown, in-flight atau task belum dicoba
pada antrean akhir. Failure terpilih tidak diperbaiki atau diulang pada
penutupan ini.

Accounting mencatat 2.405 call OpenAI online dan 2.033 call HF. Subtotal
OpenAI yang tersedia adalah USD14,21979872 dengan tiga call unknown;
total tercatat tetap `null`. Estimasi imputasi yang telah disetujui adalah
USD14,302339702814, berstatus `ESTIMATED_WITH_IMPUTATION`. Usage serta biaya
asli tidak ditimpa. Endpoint biaya penelitian tetap inferensi LLM OpenAI
online, termasuk retry. Biaya HF, judge, hosting dan total all-inclusive
belum diketahui; kepatuhan total tagihan terhadap pagu USD20 belum dapat
dibuktikan. Hal itu tetap menjadi keterbatasan pelaporan biaya.

## Verifikasi dan batas penutupan

[Paket penutupan](../../research/experiments/exp-03-main-v1/closure-20261221/closure.json)
dan [manifest bukti](../../research/experiments/exp-03-main-v1/closure-20261221/evidence-manifest.json)
mengikat keputusan provider, implementasi sebelum audit, hasil audit,
skor handoff dan laporan pemeriksaan. Snapshot delapan sumber/dokumen yang
dirujuk manifest rekonsiliasi sebelumnya dipertahankan sebelum dokumen progres
diperbarui; hash historis tidak diubah.

Audit strict diulang dari freeze manusia, packet, ledger dan lineage
recovery; payload identik dengan audit batch 24 selain timestamp.
Pemeriksa Python terpisah menghitung ulang ICC 28 kelompok serta dua
komposit dan mencocokkan seluruh 2.400 skor child serta 1.800 skor parent
dengan sumber raw. Test mencakup guard asumsi provider, sumber/threshold,
manual-all-or-NE, integritas input, parsing rating, formula komposit,
kelengkapan child onboarding dan propagasi missing. Command dan hasil
checks dicatat pada [verifikasi](../../research/experiments/exp-03-main-v1/closure-20261221/final-verification.json).

Seluruh 41 test lulus. Typecheck proyek dan tooling penutupan, lint terarah,
format tooling penutupan serta `git diff --check` lulus. Lint global tidak
selesai karena heap habis, termasuk setelah diulang dengan Node v24.22.3
dan heap 4 GiB. Pemeriksaan format global menandai dua berkas di luar
perubahan ini: `tools/exp-02/main-runtime.test.ts`, yang identik dengan HEAD,
dan `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`,
yang merupakan berkas runtime lokal. Kedua berkas tidak diubah pada task ini.
Karena itu, checks global tidak dinyatakan lulus seluruhnya.

Verifikasi dilakukan agent utama. Pemeriksa Python merupakan implementasi
perhitungan terpisah, bukan reviewer manusia independen. Subagent review
tidak memiliki alat filesystem/terminal, sehingga review terpisah tidak
terlaksana. Keterbatasan attestasi ADR, paparan historis dan blinding tetap
sesuai [laporan penilaian manusia](EXP-03-human-review-results.md).

EXP-03 ditutup untuk pengumpulan, penilaian dan rekonsiliasi dengan scope
sumber skor yang telah diputuskan. EXP-04 tetap terbuka untuk agregasi
pengulangan per kasus, pasangan lengkap, ketergantungan lesson, analisis
primer/asli, reliability seluruh request, CI/effect size, uji berpasangan
dan pembahasan trade-off. Penutupan ini belum menyimpulkan bahwa ADAPTIVE
lebih baik daripada SINGLE_STAGE atau LLM_ONLY.
