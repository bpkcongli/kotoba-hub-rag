# EXP-02: kandidat preregistrasi analisis

Tanggal: 14 Desember 2026. Status: **PENDING_RESEARCHER_APPROVAL**. Ini rancangan
untuk ditinjau sebelum main, belum preregistrasi yang disahkan. Angka hasil main,
p-value, CI dan ukuran efek belum tersedia. Bentuk terstruktur disimpan pada
[analysis-plan.json](../../research/experiments/exp-02-v1/analysis-plan.json).

## Estimand dan populasi

Estimand yang diusulkan ialah mean selisih Q ADAPTIVE minus SINGLE_STAGE pada
80 kasus generate/evaluate DS-02 v2, dengan bobot sama per kasus. Q tetap mean
empat komponen berbobot 0,25: faithfulness, answer correctness, target-skill
adherence dan difficulty fit. Lima repetition diringkas menjadi mean kasus per
mode hanya bila kelimanya scoreable. Daftar ID dihasilkan pada `populations.json`
kandidat, terpisah dari payload runtime. Populasi observed complete pairs belum
dapat ditetapkan sebelum ada keluaran main.

Empat puluh kasus onboarding tetap dijalankan dalam 1.800 parent/2.400 operasi,
termasuk untuk reliability, routing, biaya, latency dan metrik suboperasi. Q
onboarding tetap null karena difficulty normalize N/A dan aturan agregasi
memerlukan seluruh required children applicable. Tidak ada reweight atau
penggantian Q onboarding dengan Q recommend. Pengecualian 40 kasus ini dari
estimand primer memerlukan persetujuan eksplisit; kesimpulan Q hanya berlaku
untuk generate/evaluate, bukan seluruh tiga use case.

Setiap pasangan mode memerlukan lima repetition scoreable pada kedua mode.
Family Holm tetap tiga hipotesis: ADAPTIVE-SINGLE_STAGE, ADAPTIVE-LLM_ONLY dan
SINGLE_STAGE-LLM_ONLY. Jika satu hipotesis tidak evaluable, family dan klaim
konfirmatori keseluruhan NE; hipotesis tidak dibuang dan p-value tidak diisi.
LLM_ONLY memakai input aktual sebagai evidence faithfulness sesuai rubric v2;
reference evaluator tidak disuplai ke generator. Kelayakan per output masih
diperiksa, sehingga label expected-valid tidak menjamin Q dapat dinilai.

## Dependensi dan batas inferensi

Persetujuan DS-02 menerima 45 tuple family dan 11 komponen lesson terhubung.
Tooling membentuk komponen dari irisan `lessonSlug` dalam katalog runtime tiap
kasus, termasuk hubungan transitif. Semua mode/repetition/children kasus tetap
bersama. Seratus dua puluh ID tidak diperlakukan sebagai 120 unit pedagogis
independen; 11 komponen adalah proksi dependensi, bukan bukti independensi.

Usulan mempertahankan estimand berbobot kasus. Resampling CI memakai 11 komponen
lesson, mengambil G komponen dengan replacement dan membawa seluruh kasus,
mode, repetition serta children pada komponen tersebut. Mean tiap replikasi
tetap dibobot jumlah kasus yang terbawa. Gunakan percentile type 7, 10.000
replikasi dan seed tetap. Laporkan juga CI bootstrap kasus berstrata use case x
complexity sebagai sensitivitas yang mengasumsikan independensi antarkasus;
CI tersebut tidak menyelesaikan dependensi family. Bila ada replikasi undefined,
tahan CI dan laporkan jumlahnya. Tidak ada angka effective sample size tunggal
yang dikarang dari 45 atau 11 kelompok.

Uji t/Wilcoxon tingkat kasus pada draf mengasumsikan independensi selisih
antarkasus. Asumsi tersebut belum dibuktikan pada desain ini. Usulan melaporkan
hasilnya sebagai analisis conditional, disertai uji sign-flip tingkat komponen
lesson untuk sensitivitas dependensi: enumerasi semua 2^G tanda, satu tanda
untuk seluruh selisih dalam komponen, statistik absolute mean selisih berbobot
kasus, p dua sisi termasuk observasi. Ini memerlukan simetri/exchangeability
vektor selisih pada tingkat komponen. Jika asumsi tidak dapat dipertahankan,
hasil inferensial tetap NE; tidak ada pemilihan uji yang memberi p terkecil.

Untuk klaim konfirmatori, peneliti harus memilih sebelum freeze: menerima
analisis conditional terbatas pada suite ini dengan seluruh batas asumsi, atau
mengamendemen uji primer ke prosedur komponen lesson yang disepakati. Rancangan
ini tidak mengubah uji primer secara sepihak. Jika dipilih prosedur komponen,
family Holm tiga pasangan juga diterapkan pada tiga p-value komponen, terpisah
dari family conditional. Kedua family tidak digabung atau ditukar setelah hasil
dilihat. Klaim generalisasi ke learner/hasil belajar tidak dibuat.

## Diagnostik, uji dan ukuran efek

Berikut kandidat aturan deterministik sebelum melihat main:

1. Periksa selisih mean kasus, bukan skor tiap repetition. Untuk n<3, data
   nonfinite, atau variance nol, uji/effect terkait NE dengan alasan. Semua
   selisih nol dilaporkan sebagai delta observed nol; p/effect degenerat tidak
   dibuat untuk melengkapi family.
2. Shapiro-Wilk pada selisih dengan alpha 0,05 digunakan sebagai diagnostik
   normalitas. Paired t dua sisi digunakan bila p>=0,05 dan asumsi independensi
   dipertahankan. Pemeriksaan QQ dan outlier tetap dilaporkan; bukan alasan
   memilih p yang menguntungkan. Implementasi numerik Shapiro belum dipilih
   dan belum diverifikasi, sehingga aturan ini belum runnable.
3. Jika diagnostik normalitas menolak, kandidat Wilcoxon hanya dipakai bila
   adjusted Fisher-Pearson skewness absolut <=1. Ambang ini adalah usulan
   operasional, tidak membuktikan simetri. Jika tidak, uji conditional NE dan
   sensitivitas sign-flip hanya ditafsirkan sesuai asumsinya.
4. Wilcoxon memakai `wilcox` zero policy (nol dikeluarkan), midranks ties pada
   absolute differences, dan enumerasi tanda exact untuk n_nonzero<=20.
   Selebihnya 100.000 permutasi deterministik dengan p=(b+1)/(B+1), dua sisi
   memakai deviasi signed rank sum dari nol. Laporkan zero/tie counts. Software
   dan algoritme numerik harus diuji sebelum freeze.
5. Effect magnitude kriteria TA diusulkan tetap d_z=mean(d)/sample_sd(d) >=0,30
   untuk kedua cabang; rank-biserial tambahan pada Wilcoxon. Ini memerlukan
   persetujuan peneliti karena handoff EVAL-02 belum mengesahkannya. Tidak ada
   anggapan rank-biserial 0,30 setara d_z 0,30. Jika sd=0, d_z NE.

CI95% mean delta dan d_z memakai resampling komponen lesson tersebut dengan
seluruh kasus eligible yang terbawa. Jika efek undefined pada replikasi mana
pun, tahan CI efek dan laporkan counts. Uji omnibus tiga mode memakai common
complete-case set; repeated-measures ANOVA memerlukan normalitas residual dan
sphericity dengan koreksi Greenhouse-Geisser yang dipin, selain itu Friedman
dengan tie correction. Karena asumsi independensi tetap bermasalah, omnibus
bersifat tambahan/conditional dan bukan syarat untuk menjalankan pasangan
primer yang sudah ditetapkan. Partial eta squared/Kendall's W sesuai uji.

## Retrieval dan kriteria keseluruhan

Endpoint retrieval sulit mengikuti keputusan EVAL-01: selected-source nDCG.
Kandidat binding main memakai **nDCG@5** pada COMPLEX/AMBIGUOUS/EXTREME, kedua
mode RAG. Tahap initial dilaporkan terpisah;
Context Recall@5 adalah pendamping, tidak menggantikan endpoint setelah hasil
terlihat. k=5 mengikuti evaluator/pilot yang tersedia dan harus dicocokkan
dengan effective main config. Gain 0/1/2 memakai (2^gain-1)/log2(rank+1),
dedup stable source, tie policy evaluator EVAL-01 yang diikat; unjudged/mapping
hilang menahan skor, empty retrieval expected-evidence mendapat nol. LLM_ONLY
retrieval N/A. Untuk onboarding laporkan kedua child dan parent hanya bila
keduanya applicable sesuai aturan evaluator, tanpa menambah unit kasus.

Batas TA tetap conjunction: delta Q>=0,05; Holm p<0,05; d_z>=0,30 yang
diusulkan; delta faithfulness/correctness>=-0,02; syllabus compliance>=0,95;
out-of-syllabus<=0,01; delta hard nDCG>=0,05; routing macro-F1 dan escalation
success>=0,80; schema success>=0,99; error<=0,02; rasio p95 latency<=1,50;
rasio mean token dan total biaya online<=1,40. Batas kritis bukan klaim formal
noninferiority. Subgroup/komponen tambahan deskriptif atau eksploratori tanpa
menggantikan family Q. Tidak ada retuning threshold dari main.

## Missing, judge dan biaya

Semua 1.800 parent terjadwal dipertahankan, termasuk failed/timeout/unknown dan
not executed. Quality gagal tidak diisi nol. Complete-pair quality bersifat
conditional; primary-eligible yang tidak lengkap menahan klaim keseluruhan
sesuai RES-01. Laporkan bounds mean delta dengan setiap skor missing pada
rentang 0-1, sebagai asumsi sensitivitas, bukan skor observed. Laporkan mean,
median, SD, IQR, range, CI, N, kasus/replication missing dan seluruh denominators.

Judge v2 Q pilot diterima, tetapi enam ICC komponen di bawah 0,75 dan 13
kelompok NE/N/A tetap batas bukti. Usulan konservatif: Q hanya memakai judge
sesuai scope calibration yang diterima; komponen low-ICC/NE tidak dipakai untuk
mengklaim batas kritis lulus sampai seluruh output terkait dinilai manual,
atau hasilnya NE. Sumber manual/judge tidak dicampur secara selektif menurut
mode/skor. Main audit memakai 360 parent/480 child yang sudah dijadwalkan,
tanpa mengganti selected failures, rating manusia dikunci sebelum disclosure.
Jika ICC main Q<0,75/NE, jangan tune judge; manual seluruh output terkait atau
Q NE. Kapasitas manual maksimal 1.800 parent/2.400 child, waktu aktif dan
komitmen peneliti masih perlu diukur/disahkan.

Retry dan seluruh actual calls dijumlah sekali per parent. Unknown usage/cost
tetap null, known subtotal dan coverage terpisah. Biaya indexing/judge terpisah
dari online; hosting yang mencakup inference tidak ditambah lagi per call.
Usulan alokasi overhead hosting proporsional durasi observed per parent hanya
bila ledger hosting lengkap dan durasi seluruh parent teramati; jika tidak,
alokasi/total tetap unknown. Warmup NONE dan cache response/query OFF diusulkan
sama dengan pilot, provider cache tetap managed/teramati di usage. Tidak ada
harga HF atau biaya total yang dikarang. Rasio biaya/latency/token NE bila
denominator nol atau coverage tidak lengkap.

## Keputusan sebelum freeze

Persetujuan dibutuhkan untuk estimand 80 kasus, perlakuan dependensi/tingkat uji,
aturan diagnostik dan effect d_z bersama, serta kebijakan komponen judge/manual.
Identitas served revision HF dan kompatibilitas index/query memerlukan bukti
atau amendemen protokol eksplisit; keputusan acceptance INF-01 sebelumnya tidak
menghapus gate ini. Effective config/consumer main, uji numerik statistik,
sign-off manifest, run/cohort, dan scope/budget berbayar tetap wajib. Rancangan
ini tidak mengotorisasi inference atau menyatakan EXP-02 DONE.
