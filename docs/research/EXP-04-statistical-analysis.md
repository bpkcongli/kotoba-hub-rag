# EXP-04: analisis statistik dan trade-off main

Tanggal: 21 Desember 2026. Status pekerjaan: **DONE_WITH_DOCUMENTED_LIMITATIONS**.
Analisis offline selesai pada handoff EXP-03. Kriteria keberhasilan gabungan
**NOT_MET**, dengan beberapa kriteria tetap NE. Data ini belum membuktikan
keunggulan ADAPTIVE atas SINGLE_STAGE. Tidak ada inference, sesi judge,
penilaian manusia, tuning atau ablation baru.

**Amendemen accounting, 21 Desember 2026:** atas permintaan peneliti,
[versi posisi 1887](EXP-04-retry-1887-accounting-amendment.md) memakai retry
sukses primer sekali dan mengecualikan panggilan OpenAI awal serta retry
sekunder posisi tersebut hanya untuk endpoint token/biaya. Rasio mean token
**0,996777** dan mean biaya OpenAI **0,986556**, keduanya **MET pada cakupan amendemen**. Angka/NE v1
di bawah tetap hasil accounting seluruh attempt, yang cakupannya berbeda.
Kriteria gabungan tetap NOT_MET; tidak ada perubahan pada analisis kualitas.

Pada 53 pasangan kasus Q4 lengkap, delta ADAPTIVE–SINGLE_STAGE adalah
**+0,006076** dengan **d_z=0,132529**. Kedua estimasi deskriptif berada di
bawah target +0,05 dan 0,30. P-value konfirmatori, Holm aktual dan CI
inferensial tetap NE karena populasi primer tidak lengkap dan asumsi
independensi/exchangeability komponen lesson belum terverifikasi. NE bukan
bukti tidak ada efek, dan perbedaan deskriptif bukan bukti signifikansi.

## Sumber dan unit analisis

Sumber metode adalah [rencana analisis frozen EXP-02](../../research/experiments/exp-02-v1/analysis-plan-final-20261216.json),
[manifest freeze](../../research/experiments/exp-02-v1/frozen-20261216/manifest.json)
dan [amendemen RES-03](RES-03-exp-02-amendment.md). Data berasal dari
[penutupan EXP-03](EXP-03-closure.md), primer asli/amendemen serta trace dan
accounting yang diikat manifest tiap segmen. Paket analisis mengikat 66
berkas input beserta implementasi dan output pada
[manifest EXP-04](../../research/experiments/exp-04-v1/analysis-20261221/manifest.json).

Jadwal tetap 120 kasus × lima repetition × tiga mode: 1800 parent dan
2400 child. Terdapat 2411 actual operation executions, termasuk sembilan
retry primer amendemen dan dua retry sekunder historis. Semua dipertahankan
dalam accounting. Lima repetition diringkas menjadi satu mean kasus/mode
hanya jika semuanya scoreable. Tidak ada pengisian skor nol, pembuangan
repetition gagal, atau perubahan bobot komposit.

Q4 memakai 80 kasus generate/evaluate. Q3 memakai 40 kasus onboarding,
dengan mean kedua required children normalize/recommend sesuai handoff.
Keduanya tidak digabung. Graph lesson dibentuk dari seluruh 120 kasus;
label 11 komponen itu tetap dipakai setelah filtering. Sebanyak 45 tuple
family dan empat komponen terbesar yang mencakup 94 kasus membatasi
independensi serta generalisasi. Repetition bukan unit independen.

Mean marginal di bawah memakai kasus lengkap masing-masing mode, sehingga
populasinya dapat berbeda. Delta berpasangan memakai irisan kasus lengkap
pada dua mode. Karena itu, delta tidak dihitung dengan mengurangkan dua
mean marginal yang populasinya berbeda.

## Ketersediaan dan missing

| Endpoint | Mode | Parent scoreable / jadwal | Kasus lima repetition lengkap / eligible | Mean kasus lengkap |
| --- | --- | ---: | ---: | ---: |
| Q4 | LLM_ONLY | 380/400 | 68/80 | 0,742434 |
| Q4 | SINGLE_STAGE | 365/400 | 61/80 | 0,832652 |
| Q4 | ADAPTIVE | 371/400 | 62/80 | 0,827326 |
| Q3 | LLM_ONLY | 175/200 | 32/40 | 0,833247 |
| Q3 | SINGLE_STAGE | 182/200 | 32/40 | 0,833420 |
| Q3 | ADAPTIVE | 181/200 | 33/40 | 0,824411 |

Dari 1800 parent, 1654 memiliki komposit dan 146 NE. Q4 memiliki 84 NE:
67 failure operasi, tujuh failure judge dan sepuluh komposit dengan raw
komponen wajib NE. Q3 memiliki 62 NE: satu failure judge dan 61 komposit
dengan raw komponen wajib NE. Per mode, jumlah NE keseluruhan adalah 45
LLM_ONLY, 53 SINGLE_STAGE dan 48 ADAPTIVE. Failure/NE tetap dalam denominator
jadwal, walaupun tidak memiliki nilai kualitas numerik.

Missing tidak diasumsikan acak. Analisis pasangan lengkap mengestimasi
perbedaan pada subset yang berhasil dinilai di kedua mode. Ia belum
mengidentifikasi estimand seluruh suite eligible. Batas missing di bawah
memakai seluruh parent terjadwal dan mengizinkan setiap skor hilang berada
pada [0,1]. Batas ini adalah skenario, bukan skor yang diobservasi atau
imputasi hasil.

## Q4 dan family primer

| Pasangan, arah kiri minus kanan | Kasus lengkap / 80 | Mean kiri pada pasangan | Mean kanan pada pasangan | Delta | d_z | Batas delta seluruh jadwal |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| ADAPTIVE–SINGLE_STAGE | 53 | 0,850900 | 0,844825 | +0,006076 | 0,132529 | [−0,078719; +0,081281] |
| ADAPTIVE–LLM_ONLY | 59 | 0,838771 | 0,747359 | +0,091412 | 1,055996 | [+0,011808; +0,134308] |
| SINGLE_STAGE–LLM_ONLY | 58 | 0,840794 | 0,756708 | +0,084086 | 0,966556 | [+0,003027; +0,140527] |

Family Holm tetap berisi ketiga hipotesis. Semua p-value konfirmatori dan
adjusted p aktual null; tidak ada hipotesis yang dikeluarkan atau diberi
p-value sintetis. Besaran d_z adalah mean selisih kasus dibagi sample SD
selisih, bersifat deskriptif dan tidak membuktikan independensi kasus.

ADAPTIVE dan SINGLE_STAGE memiliki kualitas lebih tinggi daripada LLM_ONLY
pada pasangan lengkap masing-masing. Bahkan batas missing [0,1] untuk
kedua perbandingan tersebut tetap positif pada suite ini. Ini mendukung
perbedaan deskriptif pada skor yang tersedia dan asumsi batas skor, tetapi
tidak mengatasi keterbatasan instrumen, provider, atau generalisasi. Untuk
ADAPTIVE–SINGLE_STAGE, batas missing mencakup penurunan maupun peningkatan.

### Sensitivitas bersyarat, bukan inferensi konfirmatori

Sebagai pemeriksaan eksploratif pasca-main, subset pasangan lengkap
dihitung ulang dengan asumsi hipotetis bahwa independensi dan invariansi
sign-flip vektor komponen lesson terpenuhi. Ini tidak merupakan sign-off
atas asumsi tersebut. Setiap pasangan Q4 masih mencakup 11 komponen,
sehingga enumerasi exact berjumlah 2^11=2048. CI percentile type 7 memakai
10000 draw bootstrap komponen dengan seed frozen; bobot mengikuti jumlah
kasus pada komponen yang tersampel.

| Pasangan | CI95% delta skenario | CI95% d_z skenario | p exact skenario | p Holm skenario |
| --- | --- | --- | ---: | ---: |
| ADAPTIVE–SINGLE_STAGE | [−0,001182; +0,015418] | [−0,025751; +0,376892] | 0,152344 | 0,152344 |
| ADAPTIVE–LLM_ONLY | [+0,060071; +0,131864] | [+0,707774; +1,610730] | 0,000977 | 0,002930 |
| SINGLE_STAGE–LLM_ONLY | [+0,056102; +0,131189] | [+0,723348; +1,573317] | 0,000977 | 0,002930 |

Ketiga CI delta dan CI efek memiliki 10000 draw valid. Angka skenario ini
tidak menggantikan p/CI primer yang ditahan, tidak mengisi kasus missing,
dan tidak menjadi dasar klaim konfirmatori. Bootstrap kasus berstrata
use case × complexity juga tersedia dalam JSON sebagai sensitivitas;
resampling kasus tersebut tidak menyelesaikan dependensi lesson.

### Diagnostik dan omnibus

Shapiro–Wilk pada selisih kasus menghasilkan p=0,000655 untuk
ADAPTIVE–SINGLE_STAGE, p=0,089167 untuk ADAPTIVE–LLM_ONLY, dan p=0,409390
untuk SINGLE_STAGE–LLM_ONLY. Skewness terkoreksi masing-masing −0,098933,
0,076965, dan 0,135477. Dalam perhitungan diagnostik ini, normalitas tidak
ditolak pada dua pasangan terakhir. P diagnostik tersebut juga tidak
mengesahkan asumsi independensi pada data yang berkelompok.

Gate frozen menahan paired t/Wilcoxon karena independensi kasus tidak
dapat dipertanggungjawabkan dari desain ini. Walaupun selisih pasangan
pertama lolos screen skewness untuk kandidat Wilcoxon, uji tersebut tidak
dipromosikan menjadi pengganti analisis kelompok lesson. Omnibus mempunyai
52 kasus lengkap pada seluruh tiga mode; repeated-measures ANOVA/Friedman
dan effect omnibus tetap NE pada gate independensi yang sama. Tidak ada
family post-hoc baru yang dijalankan. [Diagnostik lengkap](../../research/experiments/exp-04-v1/analysis-20261221/support-diagnostics.json)
mempertahankan alasan NE dan versi numeriknya.

## Q3 onboarding

Q3 adalah endpoint deskriptif tersendiri tanpa p-value, Holm atau threshold
keberhasilan Q4. Semua komponen wajib kedua child diperlukan; ketiadaan
komponen tidak diatasi dengan reweighting.

| Pasangan | Kasus lengkap / 40 | Delta | d_z deskriptif | CI95% delta skenario komponen | Batas delta seluruh jadwal |
| --- | ---: | ---: | ---: | --- | --- |
| ADAPTIVE–SINGLE_STAGE | 31 | +0,001882 | 0,028378 | [−0,031585; +0,021265] | [−0,089583; +0,095417] |
| ADAPTIVE–LLM_ONLY | 31 | −0,002151 | −0,081345 | [−0,008000; +0,001667] | [−0,118750; +0,101250] |
| SINGLE_STAGE–LLM_ONLY | 30 | −0,013611 | −0,315553 | [−0,029464; −0,001075] | [−0,119167; +0,095833] |

CI pada tabel adalah sensitivitas hipotetis dengan batas interpretasi yang
sama seperti Q4; CI inferensial aktual ditahan. Pasangan pertama mencakup
delapan komponen, dua lainnya tujuh. Pada dua pasangan terakhir, satu dari
10000 bootstrap draw menghasilkan variansi efek nol sehingga CI d_z
ditahan seluruhnya, bukan dihitung dari 9999 draw yang tersisa. Seluruh
CI delta tetap memiliki 10000 draw valid. Ada 29 kasus Q3 lengkap pada
semua tiga mode. Data ini tidak mendukung klaim keuntungan onboarding
ADAPTIVE yang konsisten pada seluruh suite.

## Sensitivitas primer asli dan amendemen

Amendemen pasca-main memilih terminal retry berizin tanpa membandingkan
skor kualitas. Primer asli dipertahankan sebagai analisis terpisah.
Output asli yang gagal tetap NE; skor output retry tidak ditempelkan pada
output asli. Output asli sukses yang dipakai ulang diverifikasi identik.

| Ukuran | Primer asli | Primer amendemen |
| --- | --- | --- |
| Parent sukses / 1800 | 1725 | 1733 |
| Operasi sukses / 2400 | 2324 | 2333 |
| Operasi FAILED / TIMEOUT | 70 / 6 | 67 / 0 |
| Komposit parent scoreable / 1800 | 1648 | 1654 |
| Pasangan Q4 ADAPTIVE–SINGLE_STAGE | 53; delta +0,006076 | 53; delta +0,006076 |
| Pasangan Q3 ADAPTIVE–SINGLE_STAGE | 28; delta −0,007440 | 31; delta +0,001882 |

Ketiga perbandingan kasus lengkap Q4 memiliki jumlah pasangan dan delta
yang sama pada kedua primer. Kesamaan agregat lengkap ini tidak berarti
seluruh skor parent atau coverage identik. Pada Q3, arah delta pasangan
utama berubah setelah amendemen dan perubahan irisan kasus. Perubahan
tersebut memperlihatkan sensitivitas hasil onboarding terhadap pemilihan
primer dan missing; tidak dapat dipisahkan menjadi efek retry kausal.
Biaya dan latensi actual seluruh retry tetap dihitung sekali pada kedua
pelaporan, bukan dihapus mengikuti pilihan skor primer.

## Retrieval dan routing

Endpoint sulit tetap selected-source nDCG@5 pada 90 kasus COMPLEX,
AMBIGUOUS dan EXTREME. Seluruh lima repetition kedua mode RAG memiliki
skor retrieval yang dapat dievaluasi: 90/90 pasangan lengkap. Child
onboarding dihitung terlebih dahulu dan parent hanya tersedia jika kedua
child applicable/scoreable. LLM_ONLY tetap N/A. Official rubric guidance
dikecualikan dari proyeksi sumber silabus; qrels frozen digunakan tanpa
memakai raw similarity sebagai kualitas retrieval.

Mean nDCG@5 kasus sulit adalah **0,417731 SINGLE_STAGE** dan
**0,415848 ADAPTIVE**, delta **−0,001883**. Target delta +0,05 tidak
tercapai. Skor ranking awal dan selected context, beserta Context Recall, tersedia
terpisah per child dalam [artefak retrieval](../../research/experiments/exp-04-v1/analysis-20261221/retrieval-children.json);
endpoint tidak dialihkan ke metrik lain setelah melihat hasil.

Routing dinilai pada seluruh 800 operasi ADAPTIVE, dengan nol missing
keputusan awal, path akhir, atau inventaris eskalasi. Label evaluasi hanya
digunakan untuk analisis.

| Expected route | Teramati FAST | Teramati DEEP | Total |
| --- | ---: | ---: | ---: |
| FAST | 365 | 0 | 365 |
| DEEP | 310 | 125 | 435 |

Accuracy 0,612500, macro-F1 **0,574176**, DEEP F1 0,446429 dan DEEP recall
0,287356. Target macro-F1 0,80 tidak tercapai. Sebanyak 125/800 operasi
memakai DEEP: 120 input-only dan lima evidence-only, tanpa kelompok mixed.
Escalation success evidence-driven adalah **5/5=1,00**, memenuhi target
0,80 pada denominator kecil. Kelompok input-only tidak dimasukkan ke
denominator tersebut. Keberhasilan lima eskalasi tidak meniadakan 310
expected DEEP yang diputuskan FAST, dan tidak membuktikan kualitas jawaban.

## Reliabilitas instrumen dan operasi

Audit komposit [EXP-03](EXP-03-closure.md) tetap sumber kelayakan skor:
Q4 ICC(A,1)=0,845967, CI95% [0,786063; 0,894112], 224/240 pasangan;
Q3 ICC(A,1)=0,996191, CI95% [0,989452; 1,000000], 108/120 pasangan.
CI ICC menggunakan bootstrap kasus berstrata sesuai instrumen, bukan
bootstrap komponen lesson untuk perbandingan kualitas. Agreement ini
berlaku pada sampel dan asumsi provider yang diterima; ia bukan bukti
efektivitas RAG atau validasi manusia independen.

Dari 28 kelompok operasi × komponen, enam memakai judge, 21 NE dan satu
N/A. Semua komponen generate/evaluate untuk klaim terpisah tetap NE.
Komposit yang lolos audit tersendiri tetap dihitung dari seluruh raw
komponen wajib, tanpa campuran sumber atau penghilangan bobot. Karena itu,
hasil Q4 tidak membuktikan nondegradasi faithfulness/correctness maupun
kepatuhan silabus. [Coverage komponen](../../research/experiments/exp-04-v1/analysis-20261221/component-coverage.json)
mempertahankan null pada kelompok yang tidak layak.

| Mode | Parent sukses / 600 | Parent error | Operasi gagal / 800 |
| --- | ---: | ---: | ---: |
| LLM_ONLY | 582 | 3,00% | 18 |
| SINGLE_STAGE | 574 | 4,33% | 26 |
| ADAPTIVE | 577 | 3,83% | 23 |

Seluruh 67 failure operasi amendemen adalah `POST_VALIDATION_FAILED`.
Tidak ada expected rejection, UNKNOWN atau NOT_EXECUTED pada primer
amendemen. Ketiga mode melampaui batas error 2%; ADAPTIVE lebih rendah
0,50 poin persentase daripada SINGLE_STAGE secara deskriptif. Domain
success dilaporkan terpisah dari schema success. Bukti tidak menyediakan
observasi schema-valid tersendiri bagi setiap output yang gagal, sehingga
schema success 99% tetap NE, bukan disamakan dengan domain success atau
kevalidan envelope error HTTP.

## Latensi, token dan biaya

Denominator setiap mode adalah 600 scheduled parent. Latensi berikut
menjumlahkan elapsed terminal service seluruh actual attempt per parent,
termasuk retry historis. Ini mencakup pemanggilan/jaringan provider dan
antrean dalam request service. Roundtrip HTTP client, waktu antarmuka dan
jeda operator antar-run tidak tersedia dalam ukuran ini. Persentil type 7
sesuai EVAL-01; distribusi parent sukses/gagal dan pilihan primer tersimpan
terpisah dalam JSON.

| Mode | Actual executions | Mean service (detik) | p50 (detik) | p95 (detik) | OpenAI / HF calls |
| --- | ---: | ---: | ---: | ---: | --- |
| LLM_ONLY | 803 | 5,458 | 3,608 | 19,567 | 803 / 0 |
| SINGLE_STAGE | 806 | 6,559 | 5,123 | 19,022 | 802 / 806 |
| ADAPTIVE | 802 | 7,521 | 5,800 | 19,630 | 800 / 1227 |

Rasio p95 service ADAPTIVE/SINGLE_STAGE **1,031973**, di bawah batas 1,50.
Mean ADAPTIVE bertambah sekitar 0,963 detik. HF actual calls bertambah
421, sedangkan mean kualitas berpasangan hanya bertambah 0,006076 pada
53 kasus Q4 lengkap. Ringkasan seluruh jenis kasus ini tidak membuktikan
bahwa tiap cabang atau tiap kasus memiliki trade-off yang sama.

| Mode | Known OpenAI cost subtotal (USD) | Unknown calls | Known total LLM tokens subtotal | Total tercatat (USD) | Estimasi biaya dengan imputasi disetujui (USD) |
| --- | ---: | ---: | ---: | --- | ---: |
| LLM_ONLY | 3,86864350 | 2 | 1097171 | null | 3,94526450 |
| SINGLE_STAGE | 5,21158679 | 1 | 2553746 | null | 5,217506772814 |
| ADAPTIVE | 5,13956843 | 0 | 2543033 | 5,13956843 | 5,13956843 |

Accounting mencakup seluruh 4438 actual model calls: 2405 OpenAI dan
2033 HF, tanpa duplikasi attempt. Provider/schema retry dalam request nol;
11 retry operasi di luar request tetap terhitung. Cached/reasoning token
adalah subset, tidak ditambahkan lagi ke total input/output.

SINGLE_STAGE mempunyai satu call tanpa usage/biaya lengkap, sehingga
rasio mean token dan rasio biaya OpenAI tercatat ADAPTIVE/SINGLE_STAGE
tetap **NE**. Mean token ADAPTIVE yang lengkap adalah 4238,388333 per
scheduled parent. Imputasi lama tidak mengimputasi usage. Rasio biaya
berdasarkan estimasi imputasi adalah **0,985062**, tetapi tidak menggantikan
endpoint biaya tercatat yang incomplete.

Known subtotal OpenAI keseluruhan USD14,21979872; estimasi dengan tiga
imputasi yang sudah disetujui USD14,302339702814. HF, judge, hosting dan
biaya all-inclusive tetap null. Angka tersebut bukan settlement tagihan,
tidak membuktikan kepatuhan pagu all-inclusive USD20, dan tidak mendukung
klaim biaya total RAG lebih murah.

## Subgroup eksploratif

| Subgroup Q4 | Pasangan ADAPTIVE–SINGLE_STAGE / eligible | Delta kasus lengkap |
| --- | ---: | ---: |
| Generate | 21/40 | +0,020977 |
| Evaluate | 32/40 | −0,003703 |
| SIMPLE | 16/20 | +0,001575 |
| COMPLEX | 14/20 | +0,007908 |
| AMBIGUOUS | 11/20 | +0,022399 |
| EXTREME | 12/20 | −0,005025 |

Perbedaan terbesar pada pasangan lengkap terlihat di generate dan
AMBIGUOUS, tetapi coverage lebih rendah dan tidak ada uji subgroup
konfirmatori. Subgroup ini tidak dipakai untuk mengganti hasil primer,
menentukan threshold baru atau menyatakan mekanisme kausal. Rincian level,
locale dan Q3 tersedia pada [subgroups.json](../../research/experiments/exp-04-v1/analysis-20261221/subgroups.json).

## Penilaian kriteria

| Kriteria | Hasil | Status |
| --- | --- | --- |
| Q4: delta ≥0,05, Holm p<0,05, d_z≥0,30 | Delta subset +0,006076; d_z 0,132529; inferensi primer NE | NE |
| Nondegradasi faithfulness dan correctness ≥−0,02 | Kelompok komponen yang diwajibkan NE | NE |
| Syllabus compliance ≥0,95; out-of-syllabus ≤0,01 | Anotasi/komponen lengkap tidak tersedia | NE |
| Delta nDCG@5 sulit ≥0,05 | −0,001883 pada 90 pasangan lengkap | NOT_MET |
| Routing macro-F1 ≥0,80 | 0,574176 pada 800 operasi | NOT_MET |
| Evidence escalation success ≥0,80 | 5/5=1,00 | MET pada scope tersebut |
| Schema success ≥0,99 | Coverage observasi schema terpisah tidak lengkap | NE |
| Error parent ≤0,02 | ADAPTIVE 23/600=0,038333 | NOT_MET |
| Rasio p95 latency ≤1,50 | 1,031973 pada scope service yang terukur | MET pada scope tersebut |
| Rasio mean token dan biaya OpenAI ≤1,40 | Usage/biaya tercatat SINGLE_STAGE incomplete | NE |

Konjungsi kriteria gagal karena ada pelanggaran terukur. Ini berbeda dari
menyebut semua endpoint gagal: beberapa MET pada scope terbatas dan
beberapa NE. Tidak ada klaim noninferiority atau bukti konfirmatori bahwa
ADAPTIVE meningkatkan kualitas. Penyelesaian task analisis tidak berarti
tujuan efektivitas penelitian tercapai.

## Threats To Validity

1. Validitas internal: provider judge berubah menurut urutan dispatch.
   Pooling memakai asumsi kesetaraan model alias/reasoning yang diterima
   peneliti sesudah main, tanpa randomisasi provider atau penilaian output
   identik lintas provider. Backend/revision/precision belum terverifikasi.
   Retry primer serta imputasi biaya merupakan amendemen pasca-main dan
   dapat memengaruhi coverage; hasil asli dan estimasi terpisah dipertahankan.
2. Validitas statistik: hanya 11 komponen lesson, ukuran tidak seimbang,
   serta model/corpus/rubric bersama dapat menyisakan dependensi antarkomponen.
   Graph tidak membuktikan simetri, exchangeability atau independensi.
   Bootstrap tidak memperbaiki missing informatif atau membuat suite fixed
   menjadi sampel acak populasi pedagogis. Inferensi aktual tetap ditahan.
3. Validitas konstruk: Q4/Q3 adalah skor berbasis rubric, bukan hasil
   belajar, retensi, atau keberhasilan personalisasi pada pengguna nyata.
   Audit komposit yang lolos tidak mengesahkan seluruh komponen individual.
   nDCG mengukur kecocokan ranking terhadap qrels, bukan kualitas jawaban;
   skor routing tidak membuktikan kebutuhan pedagogis setiap kasus.
4. Penilaian manusia: satu penilai ADR dan attestasi self-report tidak
   membuktikan blinding atau validasi independen. Pernyataan terbaru belum
   melihat judge main dipertahankan bersama riwayat paparan judge pilot v1
   yang berbeda, sesuai laporan EXP-03. Agent tidak menjadi validator manusia.
5. Validitas eksternal: dataset sintetis N5/N4, EN/ID, fixed catalog serta
   desain ekstrem valid dengan nol expected rejection membatasi cakupan.
   Hasil tidak digeneralisasi ke learner nyata, materi N3 ke atas, beban
   concurrent atau provider lain. Pilot dan ablation tidak digabung dengan main.
6. Pengukuran operasional: layanan remote bersama, cache provider, jaringan
   dan beban dapat memengaruhi latency. Latensi client dan jeda operator
   tidak tercakup. Hardware/revision remote, tiga usage/cost OpenAI serta
   biaya HF/judge/hosting yang unknown membatasi reproduksi backend identik
   dan kesimpulan biaya. Unknown tidak diubah menjadi nol.

## Reproduksi, verifikasi dan handoff

[Tooling EXP-04](../../tools/exp-04/README.md) menyediakan analyzer TypeScript,
diagnostik Python frozen dan verifier Python dengan perhitungan terpisah.
Paket [analysis.json](../../research/experiments/exp-04-v1/analysis-20261221/analysis.json)
menyimpan semua nilai penuh, coverage, kriteria, alasan NE, sensitivitas
primer, serta skenario CI/Holm. Angka tabel dibulatkan untuk pelaporan.

Verifikasi numerik mencocokkan 720 agregat kasus/mode dari handoff raw
(360 amendemen dan 360 asli), 12 perbandingan endpoint/primer, d_z, batas
missing, enumerasi exact, Holm skenario dan 10000 bootstrap draw per
perbandingan. Pemeriksaan hash meliputi input, implementasi serta output.
Replay menghasilkan delapan payload output identik; manifest hanya berbeda
pada timestamp. Seluruh 73 test terarah lulus, termasuk test agregasi/NE,
kernel frozen, retrieval/routing serta failure verifier. Typecheck proyek
dan tooling, lint terarah, format tooling, boundary arsitektur dan
`git diff --check` lulus. Formatter proyek mengecualikan dokumen penelitian
dan Markdown root; tidak ada klaim format atau lint global lulus. Command,
hasil test dan batas pemeriksaan dicatat dalam
[verification.json](../../research/experiments/exp-04-v1/analysis-20261221/verification.json).

Verifikasi dilakukan agent utama dengan pemeriksa numerik terpisah.
Subagent eksplorasi tidak menyediakan alat filesystem/terminal sehingga
inspeksi atau review terpisah tidak terlaksana; ini tidak dilaporkan sebagai
review independen. Tidak ada klaim seluruh checks global lulus hanya dari
checks terarah. Berkas DOCX dan draf tesis yang ada tidak diubah pada EXP-04.

EXP-04 selesai untuk analisis dan laporan pada bukti yang tersedia.
DOC-01 dapat memakai hasil ini untuk sinkronisasi akhir dan penulisan
Bab IV/V, dengan validasi akhir tetap pada peneliti. Keterbatasan inferensi,
komponen NE, amendemen dan unknown cost harus ikut dalam narasi TA.
