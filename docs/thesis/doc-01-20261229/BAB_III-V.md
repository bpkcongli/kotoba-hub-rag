# BAB III METODE PENELITIAN

## 3.1 Jenis Penelitian

Penelitian ini merupakan penelitian terapan dengan pendekatan rekayasa perangkat lunak dan evaluasi eksperimental secara luring. Penelitian menghasilkan penerapan arsitektur Adaptive/Multi-Stage Retrieval-Augmented Generation (RAG) pada layanan pendukung pembelajaran bahasa Jepang KotobaHub. Evaluasi membandingkan perilaku dan kualitas keluaran arsitektur tersebut dengan dua pendekatan pembanding pada kasus yang sama. Dengan demikian, penelitian mencakup pembangunan sistem dan pengukuran kinerjanya berdasarkan prosedur yang ditetapkan sebelum eksperimen utama.

Sesuai tujuan pertama pada subbab 1.3, implementasi diarahkan untuk mendukung pembuatan latihan pertanyaan adaptif, evaluasi jawaban, dan rekomendasi materi. Silabus terkurasi menjadi sumber pengetahuan pedagogis yang dapat ditelusuri. Profil pengguna dan progres belajar menjadi konteks terstruktur yang disertakan dalam permintaan. Keduanya mempunyai fungsi berbeda: silabus menyediakan materi rujukan, sedangkan profil dan progres merepresentasikan kebutuhan belajar dalam kasus uji. Pengelolaan profil, pembaruan progres, dan penetapan penguasaan materi tetap menjadi tanggung jawab aplikasi KotobaHub.

Tujuan kedua ditelaah melalui perbandingan tiga mode, yaitu LLM_ONLY, SINGLE_STAGE, dan ADAPTIVE. LLM_ONLY menghasilkan keluaran tanpa pencarian semantik terhadap korpus, tetapi tetap menerima konteks terstruktur yang diperbolehkan oleh operasi. SINGLE_STAGE menggunakan satu tahap retrieval sebelum pembangkitan keluaran. ADAPTIVE menggunakan retrieval awal yang sama, kemudian menentukan apakah bukti cukup untuk Fast Path atau memerlukan pemrosesan tambahan melalui Deep Path. Perbandingan utama adalah ADAPTIVE terhadap SINGLE_STAGE; LLM_ONLY merupakan pembanding tambahan.

Variabel perlakuan adalah mode pemrosesan. Variabel yang diamati mencakup kualitas retrieval, kualitas keluaran, kesesuaian personalisasi yang dapat dinilai dari keluaran, routing, latensi, penggunaan token, biaya, dan reliabilitas. Korpus, model pembangkit menurut operasi, prompt utama, schema, validator, parameter retrieval awal, dan batas konteks dikendalikan bersama pada kedua mode RAG. Perbedaan routing, tahap retrieval tambahan, dan reranking menjadi perlakuan eksplisit. Penelitian tidak menjalankan ablation untuk mengidentifikasi efek kausal masing-masing komponen Deep Path.

Unit utama analisis adalah kasus uji. Setiap kasus dijalankan lima kali pada setiap mode. Kelima pengulangan diringkas menjadi satu rerata kasus hanya apabila seluruh pengulangan dapat dinilai. Pengulangan bukan sampel independen. Kasus juga dapat berhubungan melalui materi dan sumber pelajaran, sehingga jumlah kasus tidak langsung menyatakan jumlah pengamatan pedagogis independen. Ketergantungan ini diperhitungkan dalam pembatasan inferensi statistik.

Eksperimen menggunakan profil dan progres sintetis, tanpa responden atau data pribadi pengguna. Personalisasi yang diamati berarti kecocokan keluaran dengan kondisi belajar yang direpresentasikan dalam masukan. Penelitian tidak mengukur perubahan kemampuan, retensi materi, usability, atau hasil belajar longitudinal. Batas tersebut mengikuti subbab 1.5 dan membatasi kesimpulan manfaat pedagogis.

## 3.2 Tahapan Penelitian

Penelitian dimulai dengan penelaahan kebutuhan KotobaHub, penentuan batas layanan RAG, dan penyusunan protokol. Kebutuhan diterjemahkan menjadi tiga kelompok penggunaan: pembuatan latihan, evaluasi jawaban bebas, dan onboarding untuk normalisasi serta rekomendasi materi. Kelompok onboarding memuat dua operasi anak, normalize dan recommend, tetapi tetap dihitung sebagai satu kasus. Dalam eksperimen, kedua operasi menggunakan masukan tetap; keluaran normalize tidak dirangkai menjadi masukan recommend. Pengaturan ini menjaga kesetaraan masukan antarmode.

Tahap berikutnya adalah penyiapan korpus dan dataset evaluasi secara terpisah. Materi N5/N4 dikurasi, dinormalisasi, dibagi menjadi chunk, direpresentasikan sebagai embedding, dan disimpan pada Qdrant. Dataset evaluasi menyimpan masukan kasus, referensi jawaban, relevansi sumber bertingkat, rubric, kompleksitas, dan rute acuan. Answer key, label expected_route, kompleksitas evaluasi, dan qrels tidak menjadi masukan tersembunyi router atau pembangkit. Pedoman penilaian resmi dalam korpus dibedakan dari kunci jawaban kasus uji.

Dataset terdiri atas 24 kasus pilot dan 120 kasus utama. Dataset utama mencakup tiga kelompok penggunaan dan empat kompleksitas, yaitu SIMPLE, COMPLEX, AMBIGUOUS, dan EXTREME, dengan sepuluh kasus setiap kombinasi. Sebanyak 60 kasus berada pada tingkat N5 dan 60 pada N4; komposisi bahasa keluaran juga seimbang, yaitu 60 Inggris dan 60 Indonesia. Kompleksitas routing dibedakan dari tingkat kesulitan pedagogis soal. Keseimbangan rancangan menjaga cakupan suite, tetapi tidak menjadikan dataset sampel acak seluruh pengguna atau seluruh materi bahasa Jepang.

Setelah data disiapkan, ketiga mode diimplementasikan dengan kontrak masukan dan keluaran bersama. Pengujian fungsi memeriksa validasi, penanganan kegagalan, batas tahap, dan pencatatan eksekusi. Pengujian dengan provider tiruan, smoke inferensi nyata, pilot, dan eksperimen utama dipisahkan karena masing-masing mendukung kesimpulan berbeda. Kelulusan pengujian fungsi menunjukkan perilaku perangkat lunak sesuai kontrak, sedangkan kualitas semantik memerlukan penilaian keluaran aktual.

Pilot digunakan untuk memeriksa kesiapan dan mengalibrasi router sebelum pembekuan konfigurasi. Kalibrasi terakhir menggunakan kembali 24 kasus pilot pada discovery dan validation. Oleh sebab itu, validation pilot tidak disebut holdout independen. Label rute digunakan untuk kalibrasi dan evaluasi, bukan sebagai masukan router. Pada eksperimen utama, konfigurasi tidak diubah berdasarkan kualitas hasil yang diamati.

Konfigurasi dibekukan pada 16 Desember 2026. Pembekuan mencakup versi korpus dan dataset, prompt, schema, validator, model per operasi, parameter pencarian, policy routing, batas eksekusi, serta kebijakan penilaian dan kegagalan. Identitas revisi model yang benar-benar disajikan layanan jarak jauh tidak seluruhnya terverifikasi. Ketidakpastian ini diterima melalui keputusan penelitian yang terdokumentasi dan tetap dilaporkan, sehingga pembekuan konfigurasi tidak diartikan sebagai verifikasi backend provider yang identik.

Tabel 3.1 Kontrol konfigurasi eksperimen utama

| Komponen | Konfigurasi aktual |
| --- | --- |
| Retrieval awal | DENSE; BGE-M3 melalui HF hf-inference; sparse dan RRF tidak aktif |
| Kandidat dan pemilihan | candidate 20; top-k 5; pool rerank 10 |
| Jalur adaptif | Maksimal dua tahap retrieval; rewrite tidak aktif; BGE Reranker v2 M3 pada DEEP |
| Model per operasi | Alias gpt-5.6-terra untuk generate/evaluate/recommend; gpt-5.6-luna untuk normalize |
| Anggaran konteks | Evidence cap 8.192 unit perencanaan utf8-bytes-v1; window 32.768, output reserve 4.096, margin 1.024 |
| Eksekusi | Deadline 120 detik; concurrency 1; model-call cap 72; retry HTTP/provider/schema internal 0 |
| Cache dan warmup | Response/query cache OFF; warmup NONE; cache yang dikelola provider diamati dalam usage |

Sumber: konfigurasi frozen EXP-02 dan dokumentasi context builder. Satuan utf8-bytes-v1 merupakan ukuran konservatif berbasis byte UTF-8, bukan token aktual provider.

Eksperimen utama dijadwalkan sebanyak 120 kasus × lima pengulangan × tiga mode, sehingga terdapat 1.800 eksekusi induk atau parent. Karena onboarding mempunyai dua operasi, jadwal operasi anak atau child berjumlah 2.400. Urutan dijadwalkan melalui counterbalance deterministik pada harness. Pengaturan ini tidak menghilangkan kemungkinan pengaruh waktu, cache, jaringan, atau beban provider remote. Retry eksternal yang disetujui setelah pelaksanaan dibedakan dari retry internal dan tidak menambah jumlah kasus penelitian.

Penilaian retrieval membandingkan sumber terpilih dengan qrels. Endpoint peningkatan retrieval adalah selected-source nDCG@5 pada 90 kasus COMPLEX, AMBIGUOUS, dan EXTREME. nDCG@5 menormalkan discounted cumulative gain terhadap urutan ideal menurut relevansi bertingkat, sehingga relevansi dan posisi sumber sama-sama diperhatikan. Skor similarity dan reranker merupakan sinyal pemilihan, bukan pengganti qrels atau probabilitas kebenaran. Untuk LLM_ONLY, metrik retrieval tidak berlaku atau N/A.

Kualitas keluaran dinilai menggunakan dua komposit pada skala 0 sampai 1. Q4 digunakan untuk 80 kasus generate/evaluate dan memberi bobot sama pada faithfulness, correctness, target skill, serta difficulty. Q3 digunakan untuk 40 kasus onboarding, tidak memasukkan difficulty, dan mengikuti agregasi kedua child wajib. Nilai yang tidak tersedia pada komponen wajib tidak diatasi dengan mengganti bobot atau memasukkan nol. Q4 dan Q3 dilaporkan terpisah karena konstruk serta populasi eligible berbeda.

Penilaian otomatis memakai instrumen judge v2 dengan model gpt-6.1-sol dan reasoning medium dalam sesi Codex terpisah dari pembangkitan. Pada main, hasil ChatGPT login dan Orbit digabungkan berdasarkan asumsi kesetaraan alias model serta reasoning yang diterima peneliti; identitas backend tidak terbukti sama. Rating judge dibandingkan dengan rating peneliti pada sampel terstratifikasi 20%, yaitu 360 parent atau 480 child. Kesepakatan diperiksa dengan ICC(A,1), yaitu agreement absolut untuk pengukuran tunggal, dengan ambang point estimate 0,75 sesuai protokol. Pemeriksaan komposit dan komponen individual dibedakan. Kelulusan audit komposit tidak otomatis mengesahkan seluruh komponen. Peneliti merupakan satu penilai manusia; bantuan AI tidak disebut validasi manusia independen.

Analisis membentuk selisih berpasangan dari rerata lima pengulangan yang lengkap pada kedua mode. Besaran d_z didefinisikan sebagai rerata selisih kasus dibagi simpangan baku sampel selisih kasus. Family primer Q4 memuat tiga perbandingan dengan koreksi Holm pada alpha 0,05. Rencana analisis mempertimbangkan keterkaitan lesson melalui sign-flip dan bootstrap komponen dengan bobot kasus. CI inferensial dan p-value hanya layak ditafsirkan jika kelengkapan populasi serta asumsi independensi dan exchangeability dapat dipertanggungjawabkan. Skenario bersyarat dipisahkan dari inferensi konfirmatori aktual.

Tabel 3.2 Kriteria keberhasilan yang menjadi acuan pembahasan

| Aspek | Target |
| --- | --- |
| Q4 ADAPTIVE terhadap SINGLE_STAGE | Delta minimal 0,05; Holm p kurang dari 0,05; d_z minimal 0,30 |
| Faithfulness dan correctness | Selisih nondegradasi minimal -0,02 pada komponen yang eligible |
| Kepatuhan silabus | Compliance minimal 0,95; out-of-syllabus maksimal 0,01 |
| Retrieval kasus sulit | Delta selected-source nDCG@5 minimal 0,05 |
| Routing | Macro-F1 minimal 0,80; keberhasilan eskalasi berbasis bukti minimal 0,80 |
| Reliabilitas | Schema success minimal 0,99; parent error maksimal 0,02 |
| Operasional | Rasio p95 latensi maksimal 1,50; rasio mean token dan biaya OpenAI maksimal 1,40 |

Sumber: protokol dan keputusan final EXP-02. Cakupan biaya OpenAI dibedakan dari biaya keseluruhan layanan.

Pencatatan operasional mempertahankan seluruh actual attempt beserta failure dan retry. Missing usage atau biaya tetap null. Latensi merupakan elapsed terminal service yang dijumlahkan per parent, termasuk retry; ukuran ini mencakup jaringan provider dalam layanan, tetapi tidak mencakup roundtrip klien atau jeda operator. Biaya indexing, judge, dan hosting dipisahkan dari pemrosesan online. Setelah eksperimen, primer asli, primer dengan retry berizin, estimasi biaya imputasi, dan amendemen accounting khusus dilaporkan terpisah agar keputusan pasca-main tidak tampak sebagai prosedur awal.

# BAB IV PEMBAHASAN

## 4.1 Implementasi Algoritma RAG

Implementasi memisahkan pengetahuan pembelajaran, konteks pengguna, orkestrasi retrieval, pembangkitan keluaran, dan pencatatan eksekusi. Layanan menggunakan TypeScript pada Node.js, Fastify untuk antarmuka HTTP, dan Qdrant untuk indeks vektor. Embedding, reranking, dan pembangkitan menggunakan layanan jarak jauh sesuai konfigurasi eksperimen. Tidak terdapat perpindahan otomatis ke provider atau model lokal ketika layanan gagal; kegagalan tetap menjadi bagian hasil pelaksanaan.

Antarmuka menyediakan operasi generate, evaluate, normalize, dan recommend. Keempat operasi mendukung tiga kelompok penggunaan pada tujuan penelitian. Profil dan progres diteruskan dalam permintaan, tidak dimasukkan ke indeks vektor bersama, dan tidak diperbarui oleh layanan RAG sebagai keputusan penguasaan materi. Dengan batas tersebut, implementasi memanfaatkan konteks learner tanpa mengambil alih kepemilikan domain KotobaHub.

### 4.1.1 Dataset

Korpus pengetahuan dan dataset pengujian mempunyai peran berbeda. Korpus menyediakan bukti yang boleh ditemukan sistem, sedangkan dataset menentukan kondisi dan acuan evaluasi. Snapshot aktif mencakup 76 pelajaran, yaitu 36 N5 dan 40 N4, dengan 2.986 dokumen sumber. Pengolahan menghasilkan 392 chunk silabus. Koleksi evaluasi mempunyai 394 chunk, yang terdiri atas 392 chunk silabus dan dua guidance resmi EN/ID. Kedua koleksi bukan 786 potongan materi silabus yang berbeda.

Tabel 4.1 Cakupan korpus dan dataset

| Komponen | Jumlah | Peran |
| --- | --- | --- |
| Pelajaran N5/N4 | 76 | Cakupan materi terkurasi |
| Dokumen sumber | 2.986 | Bahan pembentukan pengetahuan |
| Chunk silabus / koleksi evaluasi | 392 / 394 | Retrieval materi; evaluasi menambahkan dua guidance |
| Kasus pilot / utama | 24 / 120 | Kalibrasi; perbandingan utama |
| Relevansi bertingkat | 6.347 keputusan | Qrels untuk pengukuran retrieval |
| Keseimbangan main | 60 N5/60 N4; 60 EN/60 ID | Cakupan level dan bahasa |

Sumber: refresh korpus 29 November 2026 dan penutupan DS-02.

Qrels memuat tingkat relevansi 0, 1, dan 2. Guidance resmi merupakan pengetahuan kebijakan penilaian yang diperbolehkan; guidance tersebut dibedakan dari answer key dataset. Pada proyeksi sumber silabus untuk retrieval, guidance dikecualikan agar tidak dihitung sebagai kecocokan materi silabus.

Dataset utama memiliki 45 tuple family dan 11 komponen keterkaitan lesson. Empat komponen lesson terbesar mencakup 94 kasus. Struktur ini memperlihatkan bahwa variasi 120 kasus masih bertumpu pada materi yang berhubungan. Oleh sebab itu, keseimbangan level dan bahasa tidak cukup untuk menyatakan independensi atau representativitas populasi pedagogis.

### 4.1.2 Implementasi Chunking, Embedding, dan Indexing

Chunking membagi materi menjadi unit yang dapat ditemukan kembali tanpa memutus hubungan pedagogis secara sembarang. Normalisasi memakai Unicode NFC, merapikan line ending dan whitespace, serta mempertahankan makna karakter Jepang. Pembagian mengikuti unit teks pedagogis yang utuh dengan batas 512 token tokenizer BGE, termasuk dua special token. Overlap mengambil maksimal dua unit terakhir dan 96 content token, selama masih menyisakan ruang bagi unit baru. Tidak terdapat overlap lintas lesson atau locale.

Setiap chunk menyimpan identitas sumber, metadata, dan provenance yang memungkinkan penelusuran kembali ke materi asal. Identitas dan checksum mengikat teks serta konfigurasi, sehingga perubahan chunking tidak diam-diam diterapkan pada indeks yang telah dibekukan. Metadata digunakan untuk membatasi pencarian menurut ruang materi dan kebijakan operasi.

Embedding dokumen dan query menggunakan BGE-M3 pada profil DENSE melalui HF hf-inference. Vektor disimpan pada Qdrant dan dicari dengan konfigurasi yang kompatibel. Sparse retrieval dan RRF tidak aktif dalam cohort utama. Dukungan opsional pada kode tidak diperlakukan sebagai fitur yang digunakan pada hasil penelitian ini.

Pengisian kedua indeks 392 dan 394 point menggunakan 786 POST HF pada tahap indexing. Aktivitas persiapan tersebut dipisahkan dari embedding query dan reranking online. Pemisahan mencegah biaya persiapan korpus dicampur atau dihitung dua kali dalam biaya permintaan. Model alias dan konfigurasi diikat pada manifest; revisi layanan yang belum terverifikasi tetap dinyatakan belum terverifikasi.

### 4.1.3 Implementasi Mode LLM-only

LLM_ONLY membangkitkan keluaran tanpa pencarian semantik terhadap korpus. Masukan tetap memuat informasi terstruktur yang disediakan operasi, termasuk konteks profil dan progres yang diperbolehkan. Mode ini menguji pendekatan generatif tanpa bukti tambahan hasil retrieval, bukan pembangkitan tanpa konteks sama sekali.

Prompt utama, schema, validator, dan pemetaan model menurut operasi diselaraskan dengan mode lain. Dengan demikian, perbedaan hasil tidak berasal dari penggantian model pembangkit secara sengaja. Keluaran yang benar tetap dapat dihasilkan LLM_ONLY, tetapi keberadaannya tidak menunjukkan bahwa model menggunakan chunk silabus tertentu. Metrik retrieval pada mode ini berstatus N/A.

### 4.1.4 Implementasi Single-Stage RAG

SINGLE_STAGE melakukan satu tahap dense retrieval, memilih bukti, menyusun konteks, lalu membangkitkan keluaran. Konfigurasi awal memakai candidate 20 dan top-k 5. Filter wajib membatasi pencarian pada ruang materi serta kebijakan operasi. Mode ini tidak menggunakan router, rewrite, atau reranking tambahan.

Context builder bersama melakukan deduplikasi, pemilihan chunk utuh, serta pembatasan anggaran bukti. Evidence cap 8.192 memakai utf8-bytes-v1, sehingga nilainya tidak disebut 8.192 token provider. Sumber yang dipilih dan yang dikeluarkan dari konteks dicatat untuk audit. Gate evidence serta validator tetap berlaku; satu tahap retrieval tidak berarti keluaran selalu diterima ketika persyaratannya tidak terpenuhi.

Mode ini menjadi pembanding utama karena mewakili penambahan bukti eksternal dengan alur sederhana. Retrieval awalnya sama dengan ADAPTIVE, sehingga perbandingan dapat menilai nilai tambah pemrosesan adaptif di atas fondasi pencarian yang sama.

### 4.1.5 Implementasi Adaptive/Multi-Stage RAG (mode Fast Path dan Deep Path)

ADAPTIVE menjalankan retrieval awal yang sama dengan SINGLE_STAGE. Router deterministik memeriksa sinyal masukan yang diizinkan dan kecukupan bukti berdasarkan policy hasil kalibrasi pilot. Expected_route, kompleksitas evaluasi, qrels, dan jawaban acuan tidak menjadi input runtime. Skor pencarian digunakan sebagai sinyal, bukan probabilitas kebenaran atau kualitas respons.

Fast Path mempertahankan bukti tahap awal ketika policy tidak memerlukan pendalaman. Deep Path menambahkan retrieval kedua, menggabungkan dan mendeduplikasi kandidat, lalu menggunakan BGE Reranker v2 M3 untuk mengurutkan pasangan query-kandidat. Pool rerank dibatasi sepuluh kandidat. Bukti melewati gate akhir sebelum penyusunan konteks dan pembangkitan keluaran.

![Gambar 4.1 Alur ketiga mode pada konfigurasi eksperimen utama](figures/pipeline.png)

Gambar 4.1 Alur ketiga mode pada konfigurasi eksperimen utama. Retrieval awal kedua mode RAG sama; hanya ADAPTIVE memiliki keputusan FAST/DEEP dan tahap kedua. Sumber: dokumentasi pipeline dan konfigurasi frozen EXP-02.

Eksekusi dibatasi paling banyak dua tahap retrieval, dengan rewrite tidak aktif. Tidak terdapat tahap ketiga atau fallback provider tersembunyi. Deadline, anggaran model call, dan retry internal mengikuti kontrol pada Tabel 3.1. Retry eksternal setelah main merupakan amendemen pelaksanaan, bukan kemampuan retry internal yang aktif pada request semula.

Adaptasi kedalaman pemrosesan dan personalisasi pedagogis mempunyai makna berbeda. Routing memilih banyaknya pemrosesan bukti, sedangkan personalisasi menyesuaikan isi dengan profil serta progres. Aktivasi Deep Path tidak otomatis menunjukkan personalisasi yang lebih tepat. Keberhasilan implementasi baru menunjukkan tersedianya mekanisme yang dapat diuji; efektivitasnya dibahas melalui hasil berikut.

## 4.2 Pengujian Algoritma (Pengujian Adaptive/Multi-Stage RAG)

Pengujian membandingkan manfaat pemrosesan adaptif dengan retrieval satu tahap dan keluaran tanpa retrieval. Ketiga mode dijalankan pada 120 kasus yang sama dengan lima pengulangan. Jadwal 1.800 parent mencakup 2.400 child. Setelah sembilan retry primer berizin dan dua retry sekunder historis diperhitungkan, inventaris pelaksanaan memuat 2.411 actual operation execution. Eksekusi tambahan tidak diperlakukan sebagai penambahan sampel kasus.

Pengujian fungsi, pilot, dan main memberikan jenis bukti yang berbeda. Pengujian fungsi memeriksa kontrak dan batas perilaku sistem; pilot menguji kesiapan serta kalibrasi; main mengukur kinerja konfigurasi frozen. Hasilnya tidak digabungkan untuk memperbesar jumlah observasi atau mengesahkan keunggulan metode. Analisis EXP-04 diselesaikan pada 21 Desember 2026 tanpa inference, rating, tuning, atau ablation baru.

Penilaian manusia dipilih pada 360 parent atau 480 child terstratifikasi. Sebanyak 467 rating manusia lengkap dan 464 respons judge valid tersedia pada inventaris sampel. Jumlah tersebut tidak seluruhnya menjadi pasangan komposit karena pembentukan pasangan juga mensyaratkan kelengkapan komponen dan child. Audit komposit Q4 menggunakan 224 dari 240 pasangan yang ditargetkan, sedangkan Q3 menggunakan 108 dari 120. Penilaian manusia dilakukan oleh satu peneliti, sehingga bukan agreement beberapa penilai manusia independen.

Tabel 4.2 Rekonsiliasi hasil primer asli dan primer amendemen

| Ukuran | Primer asli | Primer amendemen |
| --- | --- | --- |
| Parent berhasil / 1.800 | 1.725 | 1.733 |
| Child berhasil / 2.400 | 2.324 | 2.333 |
| Child FAILED / TIMEOUT | 70 / 6 | 67 / 0 |
| Komposit scoreable / 1.800 | 1.648 | 1.654 |
| Q4 ADAPTIVE-SINGLE_STAGE | 53 pasangan; delta +0,006076 | 53 pasangan; delta +0,006076 |
| Q3 ADAPTIVE-SINGLE_STAGE | 28 pasangan; delta -0,007440 | 31 pasangan; delta +0,001882 |

Sumber: penutupan EXP-03 dan sensitivitas primer EXP-04. Accounting seluruh attempt tetap mempertahankan percobaan historis meskipun terminal retry menjadi hasil primer amendemen.

Retry primer dipilih melalui amendemen berizin tanpa membandingkan skor kualitas untuk memilih keluaran terbaik. Keluaran asli yang gagal tetap tidak dapat dinilai; skor retry tidak ditempelkan pada keluaran asli. Perubahan arah delta Q3 menunjukkan sensitivitas terhadap pemilihan primer dan irisan kasus, bukan efek kausal retry. Ketiga perbandingan kasus lengkap Q4 mempunyai jumlah pasangan serta delta yang sama pada kedua primer, tetapi hal itu tidak berarti semua skor parent atau coverage identik.

Status pelaporan menggunakan MET untuk target terpenuhi, NOT_MET untuk target terukur yang tidak terpenuhi, NE untuk belum dapat dievaluasi, dan N/A untuk tidak berlaku. NE tidak diganti dengan nol, keberhasilan, atau p-value lebih besar dari 0,05. Analisis kualitas memakai keluaran eligible; reliabilitas mempertahankan seluruh jadwal; accounting mempertahankan actual attempt menurut cakupannya.

## 4.3 Analisis Hasil Pengujian

Hasil dianalisis dengan membedakan keberhasilan implementasi dari bukti efektivitas. Arsitektur adaptif dapat dijalankan, tetapi manfaat tambahannya harus diperiksa melalui kualitas dan sumber daya. Pembahasan berikut memisahkan rerata marginal, selisih pasangan lengkap, inferensi aktual yang ditahan, skenario bersyarat, dan amendemen biaya.

### 4.3.1 Analisis Kualitas Retrieval

Endpoint retrieval menggunakan selected-source nDCG@5 pada 90 kasus sulit, yaitu COMPLEX, AMBIGUOUS, dan EXTREME. Seluruh kasus memiliki lima pengulangan yang dapat dinilai pada kedua mode RAG, sehingga tersedia 90/90 pasangan lengkap. Pada onboarding, kedua child harus dapat dinilai sebelum nilai parent dibentuk. Guidance resmi dikecualikan dari proyeksi sumber silabus. LLM_ONLY berstatus N/A karena tidak melakukan retrieval.

Tabel 4.3 Kualitas retrieval pada kasus sulit

| Ukuran | SINGLE_STAGE | ADAPTIVE | Delta ADAPTIVE-SINGLE_STAGE |
| --- | --- | --- | --- |
| Selected-source nDCG@5 | 0,417731 | 0,415848 | -0,001883 |
| Pasangan lima pengulangan lengkap | 90/90 | 90/90 | Target delta +0,05: NOT_MET |

Sumber: endpoint hardRetrieval EXP-04, menggunakan qrels frozen.

Pemrosesan tambahan pada konfigurasi ADAPTIVE belum menghasilkan pemilihan sumber yang lebih relevan daripada SINGLE_STAGE pada endpoint ini. Besaran penurunannya kecil, tetapi arahnya berlawanan dengan target peningkatan. Skor tersebut berkaitan dengan sumber terpilih, sehingga tidak disamakan dengan kualitas kandidat awal atau kebenaran jawaban akhir. Context Recall dan diagnostik retrieval lain tetap tersedia sebagai pendamping; endpoint tidak diganti setelah hasil diketahui.

Temuan ini juga tidak mengidentifikasi penyebab tunggal. Routing yang jarang mengaktifkan DEEP, cakupan kandidat, dan reranking merupakan penjelasan yang perlu diperiksa melalui eksperimen terpisah. Penelitian ini belum memisahkan pengaruhnya. Rewrite tidak aktif pada main, sehingga hasil tidak diatribusikan pada keberhasilan atau kegagalan rewrite.

### 4.3.2 Analisis Kualitas Keluaran Model Generatif

Q4 dan Q3 menilai komposit dengan cakupan berbeda sebagaimana dijelaskan pada Bab III. Rerata marginal memakai kasus yang lengkap pada masing-masing mode. Karena irisan kasus berbeda, selisih dua rerata marginal tidak menjadi estimasi berpasangan.

Tabel 4.4 Ketersediaan dan rerata marginal komposit

| Endpoint dan mode | Parent scoreable / jadwal | Kasus lengkap / eligible | Rerata |
| --- | --- | --- | --- |
| Q4 LLM_ONLY | 380/400 | 68/80 | 0,742434 |
| Q4 SINGLE_STAGE | 365/400 | 61/80 | 0,832652 |
| Q4 ADAPTIVE | 371/400 | 62/80 | 0,827326 |
| Q3 LLM_ONLY | 175/200 | 32/40 | 0,833247 |
| Q3 SINGLE_STAGE | 182/200 | 32/40 | 0,833420 |
| Q3 ADAPTIVE | 181/200 | 33/40 | 0,824411 |

Sumber: Q4 dan Q3 EXP-04, primer amendemen.

Dari 1.800 parent, sebanyak 1.654 mempunyai skor komposit dan 146 NE. Q4 mempunyai 84 NE, terdiri atas 67 failure operasi, tujuh failure judge, dan sepuluh komposit dengan raw komponen wajib NE. Q3 mempunyai 62 NE, terdiri atas satu failure judge dan 61 komposit dengan komponen wajib NE. Ketiadaan skor tidak diasumsikan acak; kualitas kasus yang berhasil dinilai dapat berbeda dari kasus yang tidak tersedia.

Pada Q4, kedua mode RAG mempunyai rerata marginal lebih tinggi daripada LLM_ONLY. Hasil pasangan lengkap pada subbab 4.3.6 juga memperlihatkan selisih positif terhadap LLM_ONLY. Pola ini mendukung perbedaan deskriptif dalam suite yang diuji, tetapi belum membuktikan efek retrieval secara umum. Pada Q3, rerata berdekatan dan tidak menunjukkan keunggulan ADAPTIVE yang konsisten.

Kelayakan instrumen harus dibedakan dari tingginya skor. Dari 28 kelompok operasi-komponen, enam dapat menggunakan judge, 21 NE, dan satu N/A. Semua komponen generate/evaluate untuk klaim individual tetap NE. Komposit dinilai melalui audit tersendiri dan tetap memerlukan seluruh raw komponen wajib tanpa penghilangan bobot. Oleh sebab itu, Q4 tidak mengesahkan klaim terpisah bahwa faithfulness atau correctness tidak menurun, atau bahwa kepatuhan silabus mencapai target.

Audit komposit menghasilkan ICC(A,1) Q4 sebesar 0,845967 dengan CI95% [0,786063; 0,894112] pada 224/240 pasangan. Q3 menghasilkan 0,996191 dengan CI95% [0,989452; 1,000000] pada 108/120 pasangan. CI ICC berasal dari bootstrap kasus terstratifikasi untuk instrumen, berbeda dari bootstrap komponen lesson untuk perbandingan mode. Nilai ICC memenuhi ambang point 0,75 pada cakupannya, tetapi tidak membuktikan efektivitas RAG, independensi penilai manusia, atau kelayakan semua dimensi individual.

### 4.3.3 Analisis Kesesuaian Personalisasi Pembelajaran

Personalisasi diterapkan melalui pemanfaatan profil dan progres terstruktur bersama materi silabus. Pada pembuatan latihan, konteks tersebut mengarahkan target skill dan kesulitan; pada evaluasi jawaban, konteks membantu penilaian serta feedback; pada onboarding, konteks membatasi normalisasi dan rekomendasi sesuai katalog. Mekanisme ini menunjukkan bagaimana tujuan implementasi diwujudkan, tetapi pemakaian profil belum cukup untuk membuktikan kualitas penyesuaian.

Klaim peningkatan personalisasi memerlukan penilaian dimensi yang relevan, bukan hanya skor gabungan. Komponen generate/evaluate untuk klaim individual masih NE. Bukti yang diperlukan untuk target syllabus compliance minimal 0,95 dan out-of-syllabus maksimal 0,01 juga belum lengkap. Oleh sebab itu, nilai Q4/Q3 tidak digunakan untuk mengisi kekosongan bukti personalisasi atau menganggap target tersebut telah terpenuhi.

Hasil onboarding pun tidak memberikan pola keuntungan yang konsisten. Pada pasangan lengkap, delta Q3 ADAPTIVE-SINGLE_STAGE hanya +0,001882, sedangkan ADAPTIVE-LLM_ONLY -0,002151. Pergantian primer dari asli ke amendemen mengubah jumlah pasangan dan arah delta utama Q3. Temuan ini memperkuat kebutuhan untuk mempertahankan coverage dan missing dalam interpretasi, bukan menyimpulkan personalisasi lebih baik dari satu angka komposit.

Profil sintetis memungkinkan pengendalian serta pengulangan kondisi, tetapi tidak mengamati motivasi atau perkembangan kemampuan peserta didik. Penelitian ini memberikan bukti penggunaan konteks learner pada sistem dan hasil evaluasi terbatas atas respons. Peningkatan hasil belajar, retensi, dan efektivitas personalisasi pada pengguna nyata memerlukan studi tersendiri.

### 4.3.4 Analisis Routing dan Kontribusi Deep Path

Routing dinilai pada 800 operasi ADAPTIVE, bukan hanya 600 parent, karena onboarding mempunyai dua child. Inventaris keputusan awal dan path akhir lengkap. Sebanyak 675 operasi menggunakan FAST dan 125 menggunakan DEEP. Label rute acuan dipakai pada analisis dan tidak diberikan kepada router.

Tabel 4.5 Keputusan routing pada eksperimen utama

| Expected route | Teramati FAST | Teramati DEEP | Total |
| --- | --- | --- | --- |
| FAST | 365 | 0 | 365 |
| DEEP | 310 | 125 | 435 |
| Total | 675 | 125 | 800 |

Sumber: routing EXP-04.

Accuracy sebesar 0,612500, macro-F1 0,574176, DEEP F1 0,446429, dan recall DEEP 0,287356. Target macro-F1 0,80 tidak tercapai. Semua expected FAST diarahkan ke FAST, tetapi 310 dari 435 expected DEEP juga tetap FAST. Terhadap label acuan penelitian, masalah dominan adalah kebutuhan pendalaman yang tidak terdeteksi. Label tersebut tetap merupakan konstruk evaluasi yang tidak membuktikan kebutuhan pedagogis setiap kasus secara mutlak.

Dari 125 aktivasi DEEP, sebanyak 120 termasuk input-only dan lima evidence-only, tanpa mixed. Keberhasilan eskalasi berbasis bukti mencapai 5/5 atau 1,00 dan memenuhi target 0,80 pada denominator tersebut. Ukuran ini tidak mencakup seluruh DEEP dan tidak membuktikan kualitas jawaban. Keberhasilan lima eskalasi juga tidak meniadakan rendahnya recall DEEP.

Pilot router v3 mencapai macro-F1 1,00 pada 29 operasi eligible per cohort, dengan 12 FAST dan 17 DEEP. Discovery dan validation memakai 24 kasus pilot yang sama, sehingga bukan holdout independen. Penurunan pada main menunjukkan bahwa hasil kalibrasi pilot tidak cukup untuk menjamin kinerja pada suite yang lebih luas.

Kontribusi Deep Path yang dapat dipastikan adalah tersedianya serta teramatinya retrieval kedua dan reranking pada jalur tersebut. Besarnya manfaat kausal belum dapat ditentukan karena tidak ada ablation yang memisahkan routing, retrieval tambahan, dan reranking. Rewrite tidak aktif pada main. Perbandingan hasil antarrute juga berpotensi dipengaruhi karakter kasus yang sejak awal berbeda.

### 4.3.5 Analisis Latensi, Token, Biaya, dan Reliabilitas

Seluruh ukuran per mode mempertahankan denominator 600 parent terjadwal. Latensi menjumlahkan elapsed terminal service seluruh actual attempt per parent, termasuk retry historis. Ukuran ini mencakup jaringan provider dan antrean di dalam layanan, tetapi tidak mencakup roundtrip HTTP klien, waktu antarmuka, atau jeda operator. Persentil mengikuti metode type 7 yang ditetapkan.

Tabel 4.6 Latensi layanan dan parent error

| Mode | Mean / p50 / p95, detik | Parent berhasil | Parent error |
| --- | --- | --- | --- |
| LLM_ONLY | 5,458 / 3,608 / 19,567 | 582/600 | 3,00% |
| SINGLE_STAGE | 6,559 / 5,123 / 19,022 | 574/600 | 4,33% |
| ADAPTIVE | 7,521 / 5,800 / 19,630 | 577/600 | 3,83% |

Sumber: operational EXP-04. Latensi memakai seluruh attempt; status berhasil memakai primer amendemen.

ADAPTIVE mempunyai mean dan median latensi tertinggi. Mean bertambah sekitar 0,963 detik dibanding SINGLE_STAGE. Rasio p95 ADAPTIVE/SINGLE_STAGE sebesar 1,031973 masih memenuhi batas 1,50. Pemenuhan batas tersebut berarti overhead p95 berada dalam toleransi penelitian, bukan bahwa ADAPTIVE lebih cepat.

Ketiga mode melampaui batas parent error 2%. Pada primer amendemen terdapat 67 child gagal: 18 LLM_ONLY, 26 SINGLE_STAGE, dan 23 ADAPTIVE. Seluruhnya berstatus POST_VALIDATION_FAILED. Tidak terdapat expected rejection, UNKNOWN, atau NOT_EXECUTED pada primer amendemen. Domain success dibedakan dari schema success: observasi schema-valid tersendiri belum lengkap untuk setiap output gagal. Karena itu, target schema success 99% tetap NE dan tidak diganti dengan tingkat domain success atau validitas envelope error HTTP.

Accounting seluruh attempt mencakup 2.411 eksekusi operasi serta 4.438 model call, yaitu 2.405 OpenAI dan 2.033 HF. Eksekusi operasi per mode berjumlah 803, 806, dan 802; jumlah model call dapat lebih banyak karena satu operasi RAG memakai lebih dari satu layanan. OpenAI call per mode berjumlah 803, 802, dan 800, sedangkan HF call berjumlah 0, 806, dan 1.227. Tambahan 421 HF call pada ADAPTIVE dibanding SINGLE_STAGE harus diperhatikan bersama biaya HF yang belum diketahui.

Tabel 4.7 Subtotal OpenAI pada accounting seluruh attempt

| Mode | Known total token | Known biaya, USD | Call dengan usage/biaya unknown |
| --- | --- | --- | --- |
| LLM_ONLY | 1.097.171 | 3,86864350 | 2 |
| SINGLE_STAGE | 2.553.746 | 5,21158679 | 1 |
| ADAPTIVE | 2.543.033 | 5,13956843 | 0 |

Sumber: operational EXP-04. Angka known merupakan subtotal; total tercatat LLM_ONLY dan SINGLE_STAGE tetap null karena call unknown.

Mean token ADAPTIVE yang lengkap adalah 4.238,388333 per parent. Rasio mean token serta biaya OpenAI tercatat ADAPTIVE/SINGLE_STAGE pada seluruh attempt tetap NE karena satu call SINGLE_STAGE tidak mempunyai usage/biaya lengkap. Cached dan reasoning token merupakan subset pencatatan yang tidak ditambahkan lagi sebagai token terpisah.

Estimasi imputasi biaya yang telah disetujui menghasilkan total OpenAI USD14,302339702814, dibanding subtotal known USD14,21979872. Estimasi per mode ialah USD3,94526450, USD5,217506772814, dan USD5,13956843. Rasio biaya estimasi ADAPTIVE/SINGLE_STAGE sebesar 0,985062. Estimasi tersebut tidak mengimputasi usage token dan tidak menggantikan endpoint biaya tercatat yang incomplete.

Amendemen accounting posisi 1887 mempunyai cakupan berbeda. Pada main-100, mode SINGLE_STAGE, operasi recommend, pengulangan keempat, panggilan OpenAI awal yang unknown dan retry sekunder historis dikeluarkan hanya dari endpoint token/biaya amendemen; retry primer sukses dimasukkan sekali. Posisi lain mempertahankan aturan seluruh actual attempt. Amendemen tidak mengubah ledger historis, kualitas, routing, retrieval, failure, atau latensi.

Tabel 4.8 Endpoint khusus amendemen accounting posisi 1887

| Ukuran | SINGLE_STAGE | ADAPTIVE | Rasio ADAPTIVE/SINGLE_STAGE |
| --- | --- | --- | --- |
| Mean token per parent | 4.252,093333 | 4.238,388333 | 0,996776881661 |
| Mean biaya OpenAI, USD | 0,008682680650 | 0,008565947383 | 0,986555619011 |
| Denominator | 600 parent | 600 parent | Kedua rasio MET terhadap batas 1,40 |

Sumber: EXP-04 v2 retry-1887. Tidak ada imputasi usage atau biaya pada endpoint ini. Angka bukan total konsumsi seluruh actual attempt.

Biaya HF, judge, hosting, dan total all-inclusive tetap null. Subtotal OpenAI maupun hasil amendemen tidak membuktikan kepatuhan pada pagu all-inclusive USD20 atau biaya total ADAPTIVE lebih rendah. Kesimpulan biaya dibatasi pada provider dan cakupan accounting yang benar-benar tersedia.

### 4.3.6 Analisis Statistik Perbandingan Ketiga Mode

Analisis berpasangan menggunakan irisan kasus dengan lima pengulangan scoreable pada kedua mode. Rerata marginal pada Tabel 4.4 tidak dikurangkan untuk memperoleh delta ini. Q4 dan Q3 tetap menjadi endpoint terpisah; repetition dan operasi anak tidak dipromosikan menjadi sampel independen.

Tabel 4.9 Perbandingan deskriptif Q4 pada pasangan lengkap

| Arah perbandingan | Pasangan / 80 | Delta rerata | d_z |
| --- | --- | --- | --- |
| ADAPTIVE-SINGLE_STAGE | 53 | +0,006076 | 0,132529 |
| ADAPTIVE-LLM_ONLY | 59 | +0,091412 | 1,055996 |
| SINGLE_STAGE-LLM_ONLY | 58 | +0,084086 | 0,966556 |

Sumber: perbandingan Q4 EXP-04, primer amendemen.

Pada perbandingan utama, rerata pasangan ADAPTIVE sebesar 0,850900 dan SINGLE_STAGE 0,844825. Delta +0,006076 serta d_z 0,132529 berada di bawah target +0,05 dan 0,30. Angka tabel dibulatkan dari nilai penuh, sehingga pengurangan dua angka yang telah dibulatkan dapat berbeda pada digit terakhir. Dua perbandingan dengan LLM_ONLY mempunyai delta deskriptif lebih besar. Temuan tersebut terbatas pada suite dan kelayakan instrumen yang tersedia.

Pada Q3, ADAPTIVE-SINGLE_STAGE menghasilkan delta +0,001882 dan d_z 0,028378 pada 31/40 pasangan. ADAPTIVE-LLM_ONLY menghasilkan delta -0,002151 pada 31 pasangan, sedangkan SINGLE_STAGE-LLM_ONLY -0,013611 pada 30 pasangan. Hasil ini tidak menunjukkan keuntungan onboarding ADAPTIVE yang konsisten. Q3 tidak memiliki p-value atau family Holm sebagaimana Q4.

P-value konfirmatori, Holm aktual, dan CI inferensial aktual tetap NE. Populasi primer tidak lengkap, dan independensi serta exchangeability komponen lesson belum terverifikasi. Terdapat 11 komponen lesson dengan ukuran tidak seimbang; empat komponen terbesar mencakup 94 kasus. Struktur bersama melalui korpus, model, dan rubric juga dapat menyisakan dependensi. d_z adalah ukuran deskriptif yang tidak mengesahkan asumsi tersebut.

EXP-04 menyediakan skenario eksploratif dengan asumsi hipotetis bahwa independensi dan invariansi sign-flip komponen terpenuhi pada pasangan lengkap. Pada Q4, 11 komponen menghasilkan 2^11 atau 2.048 enumerasi sign-flip. CI skenario menggunakan 10.000 draw bootstrap komponen dan bobot kasus sesuai rencana. Angka ini tidak menggantikan p/CI aktual yang ditahan.

Tabel 4.10 Sensitivitas bersyarat Q4, bukan inferensi konfirmatori aktual

| Perbandingan | CI95% delta skenario | p exact skenario | p Holm skenario |
| --- | --- | --- | --- |
| ADAPTIVE-SINGLE_STAGE | [-0,001182; +0,015418] | 0,152344 | 0,152344 |
| ADAPTIVE-LLM_ONLY | [+0,060071; +0,131864] | 0,000977 | 0,002930 |
| SINGLE_STAGE-LLM_ONLY | [+0,056102; +0,131189] | 0,000977 | 0,002930 |

Sumber: conditional complete-pair sensitivity EXP-04. Asumsi skenario belum dinyatakan terpenuhi; angka tidak menjadi dasar klaim signifikansi konfirmatori.

Batas missing dengan asumsi skor hilang berada pada [0,1] menghasilkan interval delta seluruh jadwal ADAPTIVE-SINGLE_STAGE [-0,078719; +0,081281]. Batas ini mencakup penurunan maupun peningkatan dan merupakan skenario, bukan observasi atau imputasi skor. Analisis pasangan lengkap belum mengidentifikasi selisih pada seluruh suite eligible jika missing bersifat informatif.

Diagnostik normalitas pada selisih kasus tidak mengesahkan independensi. Gate frozen menahan paired t, Wilcoxon, repeated-measures ANOVA, serta Friedman; tidak dilakukan pemilihan uji pengganti berdasarkan hasil yang lebih menguntungkan. Omnibus Q4 mempunyai 52 kasus lengkap pada seluruh mode, tetapi p-value dan efek omnibus tetap NE pada gate yang sama. Tidak ada kesimpulan ekuivalensi, noninferiority, atau ketiadaan efek hanya dari status NE.

### 4.3.7 Pembahasan Ketercapaian Tujuan Penelitian

Tujuan pertama pada subbab 1.3 adalah merancang dan menerapkan arsitektur Adaptive/Multi-Stage RAG dengan silabus terkurasi, profil, dan progres untuk latihan, evaluasi jawaban, serta rekomendasi materi. Bukti implementasi pada subbab 4.1 menunjukkan bahwa rancangan tersebut diwujudkan menjadi layanan yang dapat diuji. Silabus menjadi sumber retrieval, sedangkan profil dan progres menjadi konteks permintaan. FAST/DEEP berjalan dalam batas dua tahap, dan empat operasi layanan mendukung tiga kelompok penggunaan.

Pencapaian tujuan pertama terbatas pada implementasi dan pengujian layanan dalam skenario penelitian. Eksperimen tidak membuktikan pembaruan progres pengguna nyata, peningkatan penguasaan materi, atau kesiapan operasional penuh. Tingkat error dan kesalahan routing menunjukkan pekerjaan yang masih diperlukan. Dengan demikian, keberhasilan rekayasa tidak disamakan dengan pemenuhan seluruh target mutu.

Tabel 4.11 Hubungan tujuan penelitian dengan bukti dan batas kesimpulan

| Tujuan pada subbab 1.3 | Bukti utama | Jawaban berdasarkan hasil |
| --- | --- | --- |
| Merancang dan menerapkan arsitektur pada tiga kelompok penggunaan | Implementasi 4.1; pelaksanaan 1.800 parent/2.400 child; routing FAST/DEEP | Terwujud sebagai layanan yang diuji; konteks learner sintetis dan reliabilitas masih terbatas |
| Mengevaluasi kualitas retrieval | 90 pasangan sulit; delta nDCG@5 -0,001883 | Evaluasi terlaksana; target peningkatan tidak tercapai |
| Mengevaluasi kualitas keluaran dan personalisasi | Q4/Q3; coverage komponen; pasangan utama Q4 53/80 | Delta Q4 kecil; klaim individual/personalization menyeluruh dan inferensi aktual belum dapat dievaluasi |
| Mempertimbangkan kecepatan dan efisiensi biaya | p95 ratio 1,031973; error 3,83%; accounting tiga cakupan | Toleransi p95 terpenuhi; error gagal; biaya/token bergantung cakupan, biaya total unknown |

Sumber: tujuan baseline subbab 1.3 dan hasil EXP-04 beserta amendemen.

Tujuan kedua telah dilaksanakan sebagai evaluasi empiris, tetapi peningkatan efektivitas ADAPTIVE atas SINGLE_STAGE belum terbukti. Target retrieval dan macro-F1 routing tidak terpenuhi. Delta Q4 berpasangan positif tetapi kecil, sedangkan kriteria kualitas primer tetap NE karena inferensi dan populasi belum memenuhi syarat evaluasi lengkap. Personalisasi individual juga tidak disahkan oleh komposit. Pada aspek operasional, batas p95 terpenuhi, tetapi error melampaui target; token dan biaya OpenAI hanya memenuhi batas dalam cakupan amendemen tersendiri.

Kriteria keberhasilan gabungan berstatus NOT_MET karena terdapat pelanggaran terukur, walaupun beberapa endpoint MET dan beberapa NE. Kesimpulan ini menjawab pertanyaan kedua pada subbab 1.2 dan tujuan kedua pada subbab 1.3 tanpa mengubah hasil negatif menjadi keberhasilan. Pemahaman empiris yang diperoleh adalah bahwa tambahan tahap pada konfigurasi ini belum memberikan manfaat kualitas yang konsisten di atas SINGLE_STAGE, sementara reliabilitas, routing, dan kelengkapan bukti perlu diperbaiki.

### 4.3.8 Keterbatasan Penelitian

Ketidaklengkapan keluaran dan penilaian membatasi estimand. Sebanyak 146 parent tidak mempunyai komposit yang dapat dipakai; missing tidak diasumsikan acak. Pasangan lengkap dapat lebih banyak mencakup kasus yang berhasil ditangani. Batas sensitivitas tidak mengembalikan skor yang tidak teramati atau menjamin representativitas seluruh suite.

Ketergantungan materi membatasi inferensi. Lima pengulangan tidak memperbanyak jumlah kasus independen lima kali. Sebanyak 11 komponen lesson mempunyai ukuran tidak seimbang dan empat komponen mencakup 94 kasus. Pembentukan graph serta bootstrap tidak dengan sendirinya membuktikan independensi atau exchangeability, sehingga p/CI aktual ditahan.

Instrumen komposit dan komponen memiliki kelayakan berbeda. Agreement komposit yang memenuhi ambang tidak mengesahkan seluruh faithfulness, correctness, target skill, difficulty, dan kepatuhan silabus sebagai klaim individual. Satu peneliti melakukan rating manusia; attestasi blinding merupakan self-report, bukan audit independen. Riwayat paparan judge pilot v1 tetap menjadi keterbatasan dan tidak dihapus oleh pernyataan belum melihat judge main.

Judge memakai pooling ChatGPT login dan Orbit dengan asumsi kesetaraan alias model serta reasoning yang diterima peneliti. Backend, served revision, dan precision belum terbukti identik; provider berubah menurut urutan dispatch. Tanpa randomisasi provider atau penilaian keluaran identik lintas provider, pengaruh provider tidak terpisah sempurna dari pengaruh urutan.

Pilot dan validation router menggunakan kasus yang sama; tidak ada ablation main untuk mengidentifikasi efek kausal retrieval kedua atau reranking. Hasil routing terhadap expected_route juga merupakan kesesuaian terhadap label suite, bukan verifikasi kebutuhan pedagogis absolut. Rewrite tidak aktif dan tidak menjadi perlakuan yang dapat disimpulkan hasilnya pada main.

Generalisasi dibatasi dataset sintetis N5/N4, keluaran EN/ID, dan katalog tetap. Seluruh kasus utama memiliki nol expected rejection. Hasil tidak menjelaskan kinerja pada materi di luar silabus, pengguna nyata, beban concurrent, atau peningkatan hasil belajar. Pengujian jangka panjang serta usability berada di luar cakupan penelitian.

Pengukuran operasional bergantung pada layanan remote bersama, jaringan, cache provider, dan karakteristik backend yang tidak seluruhnya teramati. Latensi sisi klien belum diukur. Usage/biaya tiga call OpenAI, biaya HF/judge/hosting, dan biaya all-inclusive tidak lengkap. Retry primer, pooling, imputasi biaya, dan accounting khusus merupakan amendemen pasca-main yang dipisahkan dari prosedur frozen. Pemisahan ini menjaga keterlacakan, tetapi tidak menghilangkan ancaman validitasnya.

# BAB V KESIMPULAN DAN SARAN

## 5.1 Kesimpulan

Tujuan pertama pada subbab 1.3 terwujud melalui penerapan layanan Adaptive/Multi-Stage RAG untuk pembuatan latihan, evaluasi jawaban bebas, dan rekomendasi materi KotobaHub. Silabus N5/N4 menjadi sumber retrieval, sedangkan profil serta progres sintetis menjadi konteks terstruktur. Retrieval awal bersama, keputusan FAST/DEEP, retrieval kedua, dan reranking dijalankan dengan batas eksekusi yang dapat ditelusuri. Pencapaian ini berlaku pada lingkup implementasi yang diuji, dengan kepemilikan progres tetap pada aplikasi dan kesiapan operasional masih dibatasi reliabilitas.

Tujuan kedua dilaksanakan melalui evaluasi 120 kasus, lima pengulangan, dan tiga mode. Bukti yang tersedia belum menunjukkan keunggulan ADAPTIVE atas SINGLE_STAGE. Pada 53 pasangan Q4 lengkap, delta sebesar +0,006076 dan d_z 0,132529 berada di bawah target peningkatan. Pada 90 pasangan retrieval sulit, delta nDCG@5 -0,001883 tidak memenuhi target +0,05. Macro-F1 routing 0,574176 juga belum mencapai 0,80. Komponen personalisasi dan inferensi konfirmatori aktual tetap NE, sehingga manfaat personalisasi menyeluruh maupun peningkatan hasil belajar tidak dapat disimpulkan.

Dari sisi operasional, rasio p95 layanan 1,031973 memenuhi toleransi 1,50, tetapi mean latensi ADAPTIVE lebih tinggi dan parent error 3,83% melampaui batas 2%. Rasio token 0,996777 dan biaya OpenAI 0,986556 memenuhi batas 1,40 pada amendemen accounting posisi 1887. Rasio tercatat seluruh attempt tetap NE dan biaya total layanan belum diketahui. Karena itu, hasil tersebut tidak menjadi bukti biaya total ADAPTIVE lebih murah.

Kriteria keberhasilan gabungan berstatus NOT_MET, dengan beberapa endpoint MET pada cakupan terbatas dan beberapa NE. Penelitian memberikan pemahaman empiris bahwa arsitektur adaptif dapat diterapkan, tetapi tambahan pemrosesan pada konfigurasi yang diuji belum menghasilkan manfaat kualitas yang konsisten di atas baseline SINGLE_STAGE. Penyelesaian evaluasi menjawab tujuan memperoleh bukti empiris, sementara dugaan peningkatan efektivitas belum memperoleh dukungan yang memadai.

## 5.2 Saran

Pengembangan berikutnya perlu memprioritaskan kegagalan post-validation dan sensitivitas router terhadap expected DEEP. Perubahan threshold, prompt, atau kebijakan validasi perlu dikalibrasi pada pilot baru dan dibekukan sebagai versi eksperimen berikutnya. Data main yang telah selesai dipertahankan agar perbaikan sistem tidak mengubah pembanding secara retrospektif.

Kontribusi routing, retrieval kedua, dan reranking perlu diperiksa melalui ablation terkontrol dengan korpus, pembangkit, batas konteks, serta instrumen yang setara. Rewrite yang tidak aktif pada penelitian ini dapat diteliti sebagai perlakuan terpisah pada cohort baru. Dengan demikian, perubahan kualitas dan penggunaan sumber daya dapat dikaitkan lebih jelas dengan komponen yang diuji.

Kelengkapan dan validitas dimensi penilaian perlu diperkuat sebelum menyimpulkan personalisasi atau nondegradasi komponen. Penelitian selanjutnya dapat menggunakan beberapa penilai manusia independen, mendokumentasikan blinding dan paparan skor, serta menguji kesetaraan provider judge pada keluaran identik. Perencanaan statistik harus memperhitungkan pengelompokan lesson/family dan missing sejak desain, termasuk himpunan validasi yang terpisah dari kalibrasi.

Manfaat pembelajaran perlu diuji melalui studi yang melibatkan peserta didik dengan pengukuran kemampuan sebelum dan sesudah penggunaan, retensi, dan periode pengamatan yang memadai. Evaluasi tersebut memisahkan kesesuaian keluaran terhadap profil dari perubahan hasil belajar yang belum diukur dalam penelitian ini.

Evaluasi operasional perlu melengkapi seluruh biaya provider, judge, indexing, dan hosting serta mengukur latensi dari sisi klien pada beban penggunaan yang relevan. Biaya yang teramati, estimasi, dan unknown tetap dilaporkan terpisah. Kelengkapan ini diperlukan agar pemilihan arsitektur dapat didasarkan pada mutu layanan dan biaya yang dapat ditelusuri.
