# Analisis EXP-04

Amendemen pasca-main posisi 1887 tersedia pada
`tools/exp-04/retry-accounting.ts`, terpisah dari analyzer v1. Atas permintaan
peneliti, endpoint token/biaya baru memakai hanya retry primer sukses untuk
posisi 1887; panggilan OpenAI awal dan retry sekundernya dikeluarkan. Semua
posisi lain serta denominator 600 parent per mode tetap. Hasil ini bukan
total konsumsi seluruh actual attempt. Unknown awal dan analisis v1 tidak
ditulis ulang. Lihat
[laporan amendemen](../../docs/research/EXP-04-retry-1887-accounting-amendment.md).

```sh
node --import tsx tools/exp-04/retry-accounting.ts /tmp/exp04-retry-1887-replay
node --import tsx tools/exp-04/retry-accounting.test.ts
```

Tooling ini membaca handoff EXP-03, dataset dan rencana analisis frozen,
primer asli/amendemen, trace setiap eksekusi serta accounting actual calls.
Tidak ada client provider, dispatch, rating atau mutasi runtime.

Jalankan dari root repository dengan Node 24.22.3, CPython 3.14.4 dan
dependency proyek. Library Python mengikuti versi frozen dalam
`tools/exp-02/requirements-analysis.txt`; instal pada environment analisis
terisolasi. Contoh berikut memakai lokasi library sementara dari sesi ini.
Gunakan direktori tujuan baru karena analyzer menolak overwrite.

```sh
node --import tsx tools/exp-04/analyze.ts /tmp/exp04-replay
PYTHONPATH=/tmp/exp04-analysis-libs python3 tools/exp-04/support.py /tmp/exp04-replay
PYTHONPATH=/tmp/exp04-analysis-libs python3 tools/exp-04/verify.py /tmp/exp04-replay
node --import tsx tools/exp-04/quality.test.ts
node --import tsx tools/exp-02/cluster-statistics.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-04/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-04/eslint.config.mjs tools/exp-04/*.ts
```

`analysis.json` memisahkan Q4, Q3, primer asli, reliabilitas operasi, sumber
skor, routing, retrieval dan kriteria. `case-means.json` serta
`original-case-means.json` mempertahankan seluruh 360 agregat kasus/mode
masing-masing. `retrieval-children.json` mencatat 2400 child, termasuk N/A
LLM_ONLY. Subgroup dan coverage komponen disimpan terpisah. Manifest
mengikat input, implementasi dan output; timestamp manifest berbeda pada
replay, sedangkan payload analisis harus identik.

Mean kasus hanya tersedia bila kelima parent repetition scoreable. Q4
tidak digabung dengan Q3; normalize/recommend memakai komposit parent dari
handoff. Delta berpasangan memakai irisan kasus lengkap pada kedua mode,
bukan selisih mean marginal dari himpunan berbeda. Label komponen lesson
tetap berasal dari seluruh 120 kasus, termasuk ketika subset difilter.

P-value konfirmatori, Holm aktual dan CI inferensial ditahan karena missing
serta asumsi komponen belum terverifikasi. Bagian
`conditionalCompletePairSensitivity` menghitung skenario hipotetis asumsi
komponen terpenuhi pada subset pasangan lengkap; hasilnya eksploratif dan
tidak mengesahkan asumsi, mengatasi seleksi missing, atau menggantikan
estimand seluruh kasus. Q3 tidak memiliki sign-flip/p-value/Holm. Bootstrap
kasus berstrata disimpan sebagai sensitivitas tambahan yang tidak mengatasi
dependensi lesson. CI efek ditahan jika ada draw undefined. Batas missing
memakai seluruh jadwal dengan asumsi skor yang hilang berada pada [0,1],
bukan hasil observasi atau imputasi skor.

Latensi memakai elapsed terminal service untuk setiap actual attempt,
dijumlahkan per parent termasuk retry historis. Ukuran ini mencakup jaringan
ke provider dan antrean yang ada dalam request service, tetapi tidak mencakup
roundtrip HTTP client atau jeda operator antar-run. Persentil memakai type 7
sesuai EVAL-01. Distribusi sukses/gagal, primer terpilih dan asli disimpan
terpisah. Biaya/token memakai setiap call OpenAI online sekali, termasuk
failure/retry; cached/reasoning adalah subset, tidak ditambahkan lagi ke
total. Mean menggunakan 600 scheduled parent per mode. Unknown tetap null;
estimasi imputasi yang telah disetujui disimpan terpisah dari biaya tercatat.

`support.py` menjalankan diagnostik Shapiro/skewness dan gate case-level
frozen. Independensi kasus tidak dianggap terpenuhi, sehingga paired
t/Wilcoxon dan omnibus tidak menghasilkan p-value. `verify.py` memakai
implementasi Python terpisah untuk memeriksa 720 mean kasus, delta, d_z,
batas missing, enumerasi sign-flip, Holm hipotetis, serta 10000 draw CI pada
12 perbandingan endpoint/primer. Pemeriksa ini bukan validasi manusia.
