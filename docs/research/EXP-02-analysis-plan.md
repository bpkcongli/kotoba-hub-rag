# EXP-02: rencana analisis final

Tanggal: 16 Desember 2026. Status: **APPROVED / OFFLINE_VERIFIED / FROZEN**.
[Keputusan final peneliti](EXP-02-final-decisions.md) mengesahkan kandidat metode,
kriteria efek dan policy judge/manual. Implementasi numerik telah diuji sebelum
freeze; asumsi statistik empiris tetap belum terbukti. P-value, effect, CI dan
hasil kualitas main belum tersedia. Acuan terstruktur terbaru adalah
[analysis-plan-final-20261216.json](../../research/experiments/exp-02-v1/analysis-plan-final-20261216.json);
`analysis-plan.json` tetap snapshot kandidat sebelum keputusan lengkap.

## Estimand dan populasi

Estimand primer yang disetujui ialah mean selisih Q4 ADAPTIVE minus SINGLE_STAGE pada
80 kasus generate/evaluate DS-02 v2, dengan bobot sama per kasus. Q4 tetap mean
empat komponen berbobot 0,25: faithfulness, answer correctness, target-skill
adherence dan difficulty fit. Lima repetition diringkas menjadi mean kasus per
mode hanya bila kelimanya scoreable. Daftar ID dihasilkan pada `populations.json`
kandidat, terpisah dari payload runtime. Populasi observed complete pairs belum
dapat ditetapkan sebelum ada keluaran main.

Empat puluh kasus onboarding tetap dijalankan dalam 1.800 parent/2.400 operasi.
Q3 onboarding menjadi endpoint kualitas sekunder tersendiri:
`(faithfulness + answer_correctness + target_skill_adherence) / 3`.
Spesifikasi parent memakai mean Q3 normalize dan recommend dengan bobot setara;
seluruh enam skor harus applicable dan scoreable. Ringkas lima repetition
lengkap per kasus/mode, tanpa reweight atau membuang anak gagal. Difficulty
normalize tetap N/A; difficulty recommend diagnostik. Q4 onboarding pada
instrumen lama tetap null. Agregasi Q3 dan seluruh lima repetition telah diverifikasi pada consumer offline main.

Q3 dilaporkan deskriptif: mean, paired delta, coverage dan CI cluster dengan
batas asumsi yang sama. Tidak ada p-value konfirmatori atau threshold sukses
Q3 baru; delta 0,05/d 0,30 Q4 tidak diwariskan. Q3 dan Q4 tidak dipool menjadi
satu skor 120 kasus. Klaim kualitas primer hanya untuk generate/evaluate.
Reliabilitas Q3 telah dihitung dari pasangan pilot v2 dan diterima peneliti;
ICC Q4 tidak digunakan sebagai pengganti bukti Q3. Audit main tetap wajib.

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

Label komponen dibentuk pada seluruh 120 kasus dan dipertahankan pada subset
Q4, Q3 serta complete pairs. Audit dengan union-find independen cocok dengan
mapping preparation; semua 45 family berada dalam komponen masing-masing.
Jika graph dihitung ulang setelah menyaring use case, jumlahnya berubah menjadi
13 untuk Q4 dan 21 untuk Q3; prosedur tersebut tidak dipakai.

| Komponen (akhiran ID) | Seluruh kasus |  Q4 |  Q3 |
| --------------------- | ------------: | --: | --: |
| main-001              |            22 |  15 |   7 |
| main-004              |            27 |  18 |   9 |
| main-006              |             5 |   4 |   1 |
| main-007              |            21 |  15 |   6 |
| main-009              |            24 |  15 |   9 |
| main-010              |             3 |   2 |   1 |
| main-015              |             5 |   3 |   2 |
| main-022              |             3 |   2 |   1 |
| main-027              |             3 |   2 |   1 |
| main-033              |             3 |   2 |   1 |
| main-036              |             4 |   2 |   2 |
| Total                 |           120 |  80 |  40 |

Analisis primer diarahkan ke sign-flip komponen lesson berpasangan. Untuk
`d_gi` selisih mean kasus, `S_g=sum_i(d_gi)` dan `n_g` jumlah kasus lengkap
pada kelompok g, statistiknya `abs(sum_g S_g / sum_g n_g)`. Enumerasi seluruh
`2^G` tanda (2.048 pada G=11), dengan satu tanda untuk semua selisih dalam satu
komponen. P dua sisi adalah proporsi statistik permutasi >= statistik observed,
termasuk observasi. Semua selisih nol menghasilkan delta 0 dan exact p=1,
sementara d_z tetap NE. Input required missing/nonfinite menahan inferensi dan
klaim sesuai failure policy. Family primer Holm tetap tiga pasangan Q4.
Implementasi exact dan fixture pembanding telah diverifikasi offline.

Persetujuan peneliti bersyarat pemeriksaan asumsi. Sign-flip membutuhkan
invariansi distribusi vektor selisih terhadap pembalikan tanda kelompok dan
pembalikan antarkelompok yang dapat dipertanggungjawabkan. Mean nol saja tidak
cukup. Audit mapping tidak membuktikan independensi atau simetri/exchangeability.
Shared corpus/rubric, kemiripan antarlesson dan provider load dapat menciptakan
dependensi antarkelompok. Jika asumsi tidak layak, p/klaim konfirmatori NE;
mean delta dan coverage tetap dapat dilaporkan. Uji kasus tidak menggantikannya.

CI mempertahankan estimand berbobot kasus. Ambil G komponen dengan replacement,
bawa seluruh kasus/mode/repetition/children, lalu hitung `sum S_g / sum n_g`
dengan multiplicity kelompok yang tersampling. Jangan menghitung mean tanpa
bobot atas mean kelompok. Gunakan percentile type 7, 10.000 replikasi dan seed
tetap. Ini membutuhkan asumsi sampling/exchangeability kelompok; G=11 dan
empat kelompok terbesar mencakup 94/120 kasus (63/80 Q4, 31/40 Q3), sehingga
stabilitas dan coverage nominal CI tidak dijamin. CI bootstrap kasus berstrata
use case x complexity hanya sensitivitas conditional. Replikasi undefined
menahan CI terkait dan jumlahnya dilaporkan. Effective sample size tidak
dikarang dari 45 family atau 11 kelompok.

Uji t/Wilcoxon per kasus menjadi analisis pendamping conditional; family Holm
pendamping terpisah dari primer kelompok. Independensi selisih antarkasus belum
terbukti. Tidak ada pemilihan antara family menurut p terkecil, dan hasil
pendamping tidak mengesahkan klaim yang tidak layak pada analisis primer.
Tidak ada generalisasi ke learner atau peningkatan hasil belajar.

## Diagnostik, uji dan ukuran efek

Berikut diagnostik/analisis pendamping final sebelum melihat main. Aturan
ini tidak menentukan penggantian uji primer komponen lesson:

1. Periksa selisih mean kasus, bukan skor tiap repetition. Untuk n<3, data
   nonfinite, atau variance nol, uji/effect terkait NE dengan alasan. Semua
   selisih nol dilaporkan sebagai delta observed nol; p/effect degenerat tidak
   dibuat untuk melengkapi family.
2. Shapiro-Wilk pada selisih dengan alpha 0,05 digunakan sebagai diagnostik
   normalitas. Paired t dua sisi digunakan bila p>=0,05 dan asumsi independensi
   dipertahankan. Pemeriksaan QQ dan outlier tetap dilaporkan; bukan alasan
   memilih p yang menguntungkan. Implementasi Shapiro-Wilk memakai
   SciPy 1.16.3 dengan fixture numerik yang sudah diuji.
3. Jika diagnostik normalitas menolak, kandidat Wilcoxon hanya dipakai bila
   adjusted Fisher-Pearson skewness absolut <=1. Ambang ini adalah aturan
   operasional yang disetujui, tetapi, tidak membuktikan simetri. Jika tidak, uji conditional NE dan
   sensitivitas sign-flip hanya ditafsirkan sesuai asumsinya.
4. Wilcoxon memakai `wilcox` zero policy (nol dikeluarkan), midranks ties pada
   absolute differences, dan enumerasi tanda exact untuk n_nonzero<=20.
   Selebihnya 100.000 permutasi deterministik dengan p=(b+1)/(B+1), dua sisi
   memakai deviasi signed rank sum dari nol. Laporkan zero/tie counts. Software
   dan algoritme numerik telah diuji. Seed `exp-02-v1-wilcoxon-20261214`
   memakai SHA256 UTF-8 delapan byte pertama unsigned big-endian untuk PCG64
   NumPy 2.3.5; numeric seed 15388759967036728656.
5. Effect magnitude kriteria TA disetujui tetap d_z=mean(d)/sample_sd(d) >=0,30
   untuk kedua cabang; rank-biserial tambahan pada Wilcoxon. Persetujuan peneliti
   tercatat pada keputusan final. Tidak ada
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
Binding main memakai **nDCG@5** pada COMPLEX/AMBIGUOUS/EXTREME, kedua
mode RAG. Tahap initial dilaporkan terpisah;
Context Recall@5 adalah pendamping, tidak menggantikan endpoint setelah hasil
terlihat. k=5 mengikuti evaluator/pilot yang tersedia dan harus dicocokkan
dengan effective main config. Gain 0/1/2 memakai (2^gain-1)/log2(rank+1),
dedup stable source, tie policy evaluator EVAL-01 yang diikat; unjudged/mapping
hilang menahan skor, empty retrieval expected-evidence mendapat nol. LLM_ONLY
retrieval N/A. Untuk onboarding laporkan kedua child dan parent hanya bila
keduanya applicable sesuai aturan evaluator, tanpa menambah unit kasus.

Batas TA tetap conjunction: delta Q>=0,05; Holm p<0,05; d_z>=0,30 yang
disetujui; delta faithfulness/correctness>=-0,02; syllabus compliance>=0,95;
out-of-syllabus<=0,01; delta hard nDCG>=0,05; routing macro-F1 dan escalation
success>=0,80; schema success>=0,99; error<=0,02; rasio p95 latency<=1,50;
rasio mean token dan biaya inferensi LLM OpenAI<=1,40. Biaya HF/hosting
tidak masuk endpoint biaya penelitian menurut RES-03; batas numeriknya tetap. Batas kritis bukan klaim formal
noninferiority. Subgroup/komponen tambahan deskriptif atau eksploratori tanpa
menggantikan family Q. Tidak ada retuning threshold dari main.

## Missing, judge dan biaya

Semua 1.800 parent terjadwal dipertahankan, termasuk failed/timeout/unknown dan
not executed. Quality gagal tidak diisi nol. Complete-pair quality bersifat
conditional; primary-eligible yang tidak lengkap menahan klaim keseluruhan
sesuai RES-01. Laporkan bounds mean delta dengan setiap skor missing pada
rentang 0-1, sebagai asumsi sensitivitas, bukan skor observed. Laporkan mean,
median, SD, IQR, range, CI, N, kasus/replication missing dan seluruh denominators.

Judge v2 Q pilot diterima, tetapi enam ICC komponen di bawah 0,75 dan 12
kelompok ICC NE dan satu N/A tetap batas bukti. N/A tidak memerlukan manual. Policy final: Q hanya memakai judge
sesuai scope calibration yang diterima; komponen low-ICC/NE tidak dipakai untuk
mengklaim batas kritis lulus sampai seluruh output terkait dinilai manual,
atau hasilnya NE. Sumber manual/judge tidak dicampur secara selektif menurut
mode/skor. Main audit memakai 360 parent/480 child yang sudah dijadwalkan,
tanpa mengganti selected failures, rating manusia dikunci sebelum disclosure.
Jika ICC main Q<0,75/NE, jangan tune judge; manual seluruh output terkait atau
Q NE. Maksimum output terkait mencakup 1.800 parent/2.400 child. Kapasitas manual
penuh belum dijanjikan; peneliti menerima fallback NE jika full-group manual
coverage tidak tersedia. Sumber komposit tidak diganti selektif dari komponen
manual/judge; policy sumber per kelompok diikat pada manifest final.

Biaya penelitian hanya actual online inference OpenAI, dijumlah sekali per
parent termasuk normalize/generate/evaluate/recommend/rewrite/repair dan seluruh
retry/failed attempt. Usage serta snapshot harga bertanggal menentukan estimasi;
settlement tetap dibedakan. Coverage memerlukan inventori call OpenAI lengkap,
bukan hanya menjumlahkan call yang tersedia. Mean per mode memakai 600
scheduled parent; unknown OpenAI tetap null, known subtotal terpisah.
HF, hosting, document indexing dan judge dikecualikan dari endpoint ini.
Unknown HF tidak menahan endpoint OpenAI dan tidak diubah menjadi nol. Raw
accounting/total online legacy tetap dipertahankan dan tidak dilabel ulang
sebagai endpoint baru. Rasio biaya/token/latency NE bila denominator nol atau
coverage relevan tidak lengkap. Latency tetap end-to-end termasuk HF.

Served revision HF tidak lagi blocker freeze sesuai keputusan 16 Desember;
nilai tetap null/unverified dengan batas reproduksibilitas. Kompatibilitas
index/query, provider/model/config, initial parity kedua mode RAG dan larangan
fallback tetap berlaku. Keputusan terbaru menerima alias generator/normalizer OpenAI beserta bukti
respons pilot, dengan served revision tetap null. Judge v2 tetap dalam scope
kalibrasi yang telah diterima; tanpa fallback atau klaim revision terverifikasi.

## Status final dan praeksekusi

Seluruh keputusan pengguna tersedia; tidak ada approval kebijakan yang pending.
Finalizer mengikat metode, config, source serta evidence numerik/offline main.
CI komponen memakai seed `exp-02-v1-main-cluster-ci-20261214`, FNV1a-32/Mulberry32,
10.000 draw dan percentile type 7; perbandingan p exact memiliki toleransi
floating-point yang dilaporkan. Batas enumerasi G<=20 mencakup G=11 terjadwal.

Omnibus memeriksa residual dua arah dengan Shapiro-Wilk. Bila diagnostik menolak
normalitas residual, Friedman dipilih sesuai aturan yang ditetapkan sebelum
main. Flag independensi false tetap menghasilkan NE. Uji ini tidak menggantikan
family primer lesson. Numerik ANOVA memakai koreksi GG dari covariance contrast;
Friedman memakai tie correction serta Kendall W.

Pagu total USD20 termasuk HF/judge berbeda dari endpoint penelitian OpenAI.
Guard praeksekusi memerlukan konfigurasi live sesuai frozen config serta bukti
batas konservatif finansial. Main belum dijalankan; tidak ada estimasi biaya
fixture yang menjadi bukti harga/settlement aktual. Lihat [status freeze](EXP-02-freeze-readiness.md).
