# EVAL-02 — Penutupan instrumen dan kalibrasi judge

Tanggal: 13 Desember 2026. Status: **DONE** untuk instrumen, kalibrasi pilot dan
handoff analisis. EVAL-02A selesai dengan persetujuan instrumen; EVAL-02B selesai
dengan penerimaan hasil kalibrasi v2 oleh peneliti. Pengguna kemudian meminta:
“Tolong selesaikan task EVAL-02”. [Catatan penutupan](../../research/evaluation/eval-02-closure-20261213/closure.json)
mengikat bukti, versi instrumen serta pekerjaan sebelum main yang masih terbuka.

## Bukti acceptance

| Kebutuhan EVAL-02 | Bukti dan hasil |
| --- | --- |
| Instrumen dan persetujuan peneliti | [EVAL-02A](EVAL-02A-pilot-readiness.md): rubric/prompt/schema, lembar manusia, ICC/CI dan sampling disetujui. [Instrumen v2](EVAL-02B-instrument-v2.md) dilengkapi review manusia dan penguncian sebelum judge v2. |
| Kalibrasi memakai keluaran pilot aktual | [Laporan v2](EVAL-02B-v2-calibration.md): cohort validation router v3 DS-01 v4, 72 parent/96 slot, 87 sesi, 86 assessment valid, satu invalid dan sembilan expected rejection tetap dicatat. |
| ICC, CI, coverage dan audit | ICC(A,1) Q 0,865119; CI95% [0,760768; 0,940162], 45 pasangan dari 15 kasus generate/evaluate. Point memenuhi ambang 0,75. [Hasil dan audit](../../research/evaluation/eval-02-v2/execution-20261213/results.json) tetap. |
| Penerimaan hasil | [Keputusan ADR](../../research/evaluation/eval-02-v2/acceptance-20261213/decision.json) menerima kalibrasi v2 dan menutup EVAL-02B. Tidak ada penerimaan baru yang dikarang untuk komponen atau main. |
| Rencana review manusia | 20% dari 1.800 parent: 360 parent/480 slot child, 36 strata × 10 kasus berbeda, repetition berpasangan lintas mode; failure terpilih tidak diganti. Algoritme tersedia; jadwal DS-02 aktual belum dibuat. |
| Handoff analisis dan fallback | Aturan yang sudah disepakati, batas hasil, kebutuhan kapasitas manual serta keputusan sebelum main dicatat di bawah dan pada catatan penutupan. |

## Versi instrumen dan batas penerapan

Instrumen hasil kalibrasi yang diterima adalah `eval-02-v2`, Codex GPT-6.1 Sol
reasoning medium, sesi baru per paket anonim tanpa skor manusia atau mapping
privat. Rubric, scoring guide, prompt, schema, overlay reference, protokol,
applicability dan tooling aktual diikat dengan SHA-256 pada catatan penutupan.
Hash tersebut mencatat versi yang tersedia saat handoff; bukan bukti served
revision provider atau bukti kesetaraan source yang berbeda dari manifest lama.

Konfigurasi/prompt/rubric tidak diubah pada penutupan ini. Jalur v2 yang tersedia
adalah `tools/eval-02/v2-workflow.ts`; default CLI v1 tetap historis dan tidak
boleh dianggap otomatis memakai v2. Consumer untuk dataset utama, schedule dan
manifest frozen harus diverifikasi pada REVIEW-01/EXP-02. Status persiapan dalam
protokol/config lama dan flag approval pada snapshot komputasi tetap historis;
keputusan EVAL-02B dan catatan penutupan ini menyatakan status terkini.

Sembilan dari 15 ICC komponen terdefinisi memenuhi ambang; enam belum, 13 kelompok
NE/N/A dan enam CI ditahan. Faithfulness evaluate masih menunjukkan perbedaan
penafsiran kecukupan evidence. Penerimaan Q tidak membuktikan reliabilitas semua
komponen. Q onboarding tetap null tanpa reweight; difficulty normalize N/A.
ADR telah melihat skor v1, sehingga kalibrasi v2 merupakan post-disclosure
recalibration, bukan validasi manusia independen dari v1. Kesimpulan terbatas pada
pilot dan pasangan penilai/config ini.

## Sampling, blinding dan jalur manual

Rencana yang disetujui mempertahankan 120 kasus × lima repetition × tiga mode.
Seed `eval-02-v1-main-review-proposed-20261130` mengurutkan sepuluh kasus pada tiap
sel use case × complexity. Setiap repetition 1–5 dipilih untuk dua kasus per sel,
dengan repetition yang sama pada ketiga mode. Semua 120 kasus terwakili dan tiap
stratum mode × use case × complexity memuat sepuluh parent. Sebanyak 120 parent
onboarding masing-masing menyertakan normalize dan recommend, sehingga total
review adalah 360 parent/480 slot child. Sampel dipilih sebelum outcomes dilihat;
selected failure tetap unevaluable dan tidak diganti.

Mapping HMAC dengan secret privat dipisahkan dari lembar manusia dan paket judge.
Rating manusia serta provenance dikunci sebelum skor judge dibuka. Mode/path,
latency/cost dan skor pihak lain tidak ditampilkan; gaya serta evidence masih
mungkin mengungkap mode secara tidak langsung. Jadwal utama harus dibentuk dari
DS-02 tervalidasi, bukan fixture 120 kasus yang dipakai untuk menguji algoritme.

Fallback manual tidak diaktifkan untuk Q pilot yang sudah memenuhi ambang dan
diterima. Jika audit main menghasilkan ICC di bawah 0,75 atau tidak evaluable,
judge tidak dituning memakai main. Pilih penilaian manual dengan kapasitas
memadai atau laporkan kualitas terkait NE. Review 360 parent saja tidak cukup
untuk mengesahkan seluruh skor judge yang tidak memadai. Kapasitas maksimum
adalah 1.800 parent/2.400 slot operasi; rating manusia frozen dapat dipakai dengan
provenance. Estimasi jam adalah `2400 × detik aktif per child / 3600`, disertai
jumlah scoreable aktual. Waktu aktif dan kapasitas manusia belum terukur, tetap
null; penerimaan kalibrasi tidak menyatakan kapasitas manual sudah tersedia.

## Handoff REVIEW-01 dan EXP-02

Penutupan EVAL-02 mengikuti pembagian kerja yang sudah dicatat pada
[EVAL-02A](EVAL-02A-pilot-readiness.md): keputusan `analysisHandoff` dikunci pada
EXP-02 sebelum main. Tidak ada perubahan threshold, bobot, populasi atau pilihan
uji yang diputuskan dari hasil pilot untuk meluluskan penelitian.

| Pekerjaan sebelum main | Pemilik dan status |
| --- | --- |
| Primary eligibility/estimand, termasuk onboarding Q null, serta included/excluded per pasangan | DS-02/EXP-02; perlu keputusan eksplisit dan daftar kasus frozen. |
| Padanan effect size nonparametrik | EXP-02; rank-biserial 0,30 tidak dianggap setara d_z 0,30. Usulan magnitude d_z bersama belum disetujui. |
| Diagnostik paired differences dan pilihan uji, symmetry/ties/zeros, data degenerat, exact/permutation, sensitivitas serta family/koreksi | EXP-02; dipraregistrasi sebelum main, tanpa memilih p yang menguntungkan. |
| Family/overlap dan jadwal manusia utama | DS-02/EXP-02; 360 parent/480 child terikat dataset aktual dan seed sebelum outcomes. |
| Perlakuan enam komponen di bawah ambang dan kelompok NE; kapasitas bila manual dipilih | REVIEW-01/EXP-02; penerimaan Q tidak otomatis menyelesaikan batas tiap komponen. |
| Binding source dan consumer v2, served revision/config, accounting dan izin inference | REVIEW-01/EXP-02; tiga drift source/test yang sudah ada tercatat pada acceptance EVAL-02B, unknown usage/biaya tetap null. |

Untuk perbandingan Q, lima repetition harus scoreable pada kedua mode sebelum
mean kasus menjadi pasangan lengkap. Family tiga hipotesis dipertahankan;
missing tidak diimputasi nol atau dihapus untuk memperkecil family. Bila keputusan
estimand/asumsi/effect atau coverage tidak memadai, klaim efektivitas keseluruhan
tetap NE sesuai RES-01. Kapasitas manual dan identitas revision yang belum
terverifikasi tetap harus diselesaikan sesuai kebutuhan freeze.

EVAL-02 DONE menyatakan deliverable instrumen, hasil kalibrasi yang diterima dan
handoff sudah lengkap. REVIEW-01/EXP-02 tetap terbuka; penelitian belum freeze
dan tidak ada inference atau eksperimen tambahan pada penutupan ini.

## Verifikasi

REVIEW-01 pada 14 Desember menemukan bahwa berkas `verification.json` yang
sebelumnya dirujuk di direktori closure 13 Desember tidak tersedia. Bukti
historis tersebut tidak direkonstruksi sebagai hasil command lama.
[Audit baru 14 Desember](../../research/evaluation/eval-02-closure-audit-20261214/verification.json)
memeriksa ulang status acceptance, binding, angka hasil, tautan dan sampling
terhadap dataset DS-02 aktual. Bukti test dan replay consumer diperinci pada
[penutupan REVIEW-01](../verification/REVIEW-01-fixes.md). Jadwal DS-02 kini
tersedia setelah acceptance 14 Desember; pernyataan belum tersedia di atas
merupakan riwayat handoff 13 Desember. Hasil teknis tidak menggantikan validasi
semantik manusia atau menyelesaikan gate EXP-02 yang masih terbuka.
