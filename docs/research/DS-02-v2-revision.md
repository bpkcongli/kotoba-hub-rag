# DS-02: revisi 120 kartu setelah review ADR

Penutupan 14 Desember 2026: [DS-02 DONE](DS-02-closure.md) setelah 120 keputusan APPROVED dan persetujuan family serta kuota/desain ekstrem. Uraian revisi/pending berikut dipertahankan sebagai riwayat authoring; dataset belum freeze.

Pembaruan 14 Desember 2026: [revisi lanjutan qrels pada 17 kartu](DS-02-v2-qrels-revision.md) telah diterapkan setelah review ADR v2. Status terbaru adalah 103 APPROVED dan 17 PENDING review ulang; 47 koreksi eksplisit dan 28 koreksi sumber setara memiliki binding baru. Angka gain dan status 120 PENDING pada uraian berikut merupakan keadaan authoring awal sebelum review tersebut.

Tanggal: 14 Desember 2026. Status: **IN_PROGRESS, kandidat v2 menunggu review peneliti**.

Seluruh 120 kartu diperbarui dari catatan ADR pada `ds-02-v1/review.json`, yang menandai seluruh kasus NEEDS_REVISION. Kandidat baru berada pada [ds-02-v2](../../research/datasets/ds-02-v2/REVIEW.md). Isi v1 dan anotasi pengguna dipertahankan; salinan byte hasil review tersimpan pada [prior-review.json](../../research/datasets/ds-02-v2/prior-review.json), dengan SHA-256 `68fd819cae28e4e445ffedc41015f6566c4aa1928b5da95100daf08f70c7d96b`.

Scope DS-02 meliputi authoring dataset, ground truth, qrels, kartu dan audit offline. Dependensinya adalah DS-01, corpus DATA-01 v3 dan policy UC-02 v3; instrumen penilaian tetap EVAL-02 v2. Acuan penelitian adalah PRD, arsitektur, RES-01 serta draf TA bagian 3.4.1, 3.8 dan 3.10. Revisi ini tidak menjalankan main atau mengubah parameter hasil pilot.

## Artefak untuk review

| Berkas | Isi |
| --- | --- |
| [REVIEW.md](../../research/datasets/ds-02-v2/REVIEW.md) | Indeks 120 kartu revisi |
| [review.json](../../research/datasets/ds-02-v2/review.json) | Workspace baru, 120 keputusan PENDING dengan hash kasus v2 |
| [revisions.json](../../research/datasets/ds-02-v2/revisions.json) | Tanggapan ground truth/split, rincian perubahan qrels dan delapan evidence di luar filter |
| [main.json](../../research/datasets/ds-02-v2/main.json) | Input dan ground truth kandidat v2 |
| [qrels-universes.json](../../research/datasets/ds-02-v2/qrels-universes.json) | Filter runtime, chunk dan seluruh source ID per operasi |
| [SOURCES.md](../../research/datasets/ds-02-v2/SOURCES.md) | Teks asli sumber, termasuk sumber dengan usulan gain 0 |
| [manifest.json](../../research/datasets/ds-02-v2/manifest.json) | Binding konten, histori review, snapshot, mapping, kontrak dan tooling |
| [inherited-binding-drift.json](../../research/datasets/ds-02-v2/inherited-binding-drift.json) | Empat hash v1 yang sudah stale sebelum revisi, dengan hash input aktual v2 yang eksplisit |
| [verification.json](../../research/datasets/ds-02-v2/verification.json) | Audit teknis kandidat, family, split dan sampling |

Kartu menampilkan input runtime, ground truth, alasan tiap gain, teks sumber positif, tautan teks sumber gain 0 dan catatan split. Catatan ADR dan tanggapan revisi disimpan per kasus. Seluruh usulan gain, termasuk yang berasal dari review v1, perlu dibaca dalam konteks input v2. Approval manusia tidak dipindahkan otomatis.

## Qrels sesuai unit retrieval

V1 hanya memiliki 512 judgment definisi/struktur. Daftar tersebut belum mencakup paragraf, contoh, vocabulary maupun sumber lain yang berada pada chunk terambil. Filter aktual bekerja pada metadata **chunk**. Satu chunk dapat membawa beberapa source ID, sehingga penilaian pada metadata skill sumber individual tidak menggambarkan semua sumber yang dapat muncul di context.

V2 membentuk universe dari gabungan seluruh source ID pada semua chunk silabus yang lolos `retrievalPlan` dan filter knowledge, tanpa membatasinya ke hasil top-k. Aturan pentingnya:

- Generate, normalize dan recommend memakai level/corpus dan skill katalog, tanpa hard filter locale. Sumber EN dan ID dapat berada dalam universe yang sama.
- Evaluate memakai level/corpus, skill utama `question.skillCode` dan locale terjemahan. Evidence pendamping dalam chunk terambil tetap dapat relevan untuk menilai kalimat lengkap.
- Guidance resmi grading tetap terpisah dari denominator silabus. Evaluator-only reference dan assessment tidak masuk index atau request runtime.
- Sumber di luar daftar tidak diberi gain 0 secara otomatis; statusnya tetap UNJUDGED dan gain null.

Hasil authoring adalah **6.347 judgment per pasangan kasus–operasi–sumber**, mencakup 1.167 sumber lokal unik. Jumlah ini bukan 6.347 dokumen unik. Dibanding v1, terdapat 2.239 tambahan positif dan 3.596 tambahan dengan usulan gain 0.

| Gain | Jumlah usulan | Dasar |
| --- | ---: | --- |
| 2 | 418 | Definisi skill utama operasi |
| 1 | 2.333 | Aturan, contoh, paragraf dan definisi pendamping yang membantu kebutuhan kasus |
| 0 | 3.596 | Isi sumber tidak membantu kebutuhan kasus, meskipun ikut berada dalam chunk eligible |

Pemetaan isi sumber disimpan pada `tools/ds-02-v2/evidence-topics.json`: 585 source owner, mencakup 105 definisi grammar, 215 aturan, 150 contoh, 30 overview dan 85 materi lexical. Gain usulan mempertimbangkan kebutuhan katalog kasus dan prioritas weak/mastered, dengan usulan eksplisit ADR dipertahankan. Alasan topik bersama disusun dari teks EN; kesepadanan teks ID dan relevansi tiap pasangan kasus tetap memerlukan adjudikasi peneliti. Kelengkapan universe secara teknis tidak membuktikan seluruh gain benar.

Sebanyak 241 tambahan evidence disebut secara eksplisit pada review ADR: **233 masuk universe runtime**, sedangkan **delapan berada di luar filter evaluate**, pada main-051/052/056/059/060/074/076/077. Pengguna memilih pada 14 Desember 2026: “Pertahankan filter; review 8 evidence sebagai catatan di luar cakupan (disarankan)”. Delapan sumber beserta gain usulan/alasan/teks dipertahankan pada kartu dan revisions.json, terpisah dari qrels retrieval. Sumber tersebut tidak dianggap tidak relevan atau diberi gain 0. Keputusan ini menyetujui cakupan filter, bukan seluruh isi qrels.

Dua puluh definisi skill mastered pada recommend main-091–100 dan main-111–120 diturunkan dari gain 2 menjadi gain 1 sesuai review. Definisi tersebut menjadi pembanding bagi target weak, bukan target utama rekomendasi. Filter dan corpus tetap sama.

## Perbaikan ground truth

| Kasus | Perubahan |
| --- | --- |
| main-048/051/054/056/059/075/079/080 | Meaning menjadi 20 karena predikat, negasi, fase/waktu, perbandingan atau peran inti berubah. Assessment 20/30/10 memberi skor 49 menurut cap UC-02 v3. |
| main-053 | Dua kekeliruan ある/いる tetap grammar 10; kalimat masih dapat dipahami tanpa rekonstruksi besar. Usulan assessment 60/10/5 memberi skor 75. |
| main-042 | Skor 79 dipertahankan dengan alasan bahwa berat/ringan adalah modifier pendukung pada tindakan membawa tas, berbeda dari predikasi harga inti main-051. |
| main-061 | Konteks izin dinyatakan eksplisit agar can/bisa dapat diselesaikan dari sumber. |
| main-064 | Hubungan sebab dibuat eksplisit; variasi 姉/妹 tetap sah karena usia saudara perempuan tidak ditentukan. |
| main-066/067/068 | Speaker ujaran disebut eksplisit agar pelaku dan rujukan pronomina dapat ditentukan. Seluruh ujaran diterjemahkan. |
| main-084/088 | Reference recommend memakai STANDARD; STANDARD/STRETCH menjadi alternatif dari snapshot mastered tanpa weak, tanpa mengambil preferensi dari note normalize. |

Koreksi mengikuti policy UC-02 v3 yang tersedia. Material source ambiguity tetap menghasilkan UNGRADABLE. Label AMBIGUOUS pada lima input baru merujuk kebutuhan disambiguasi yang dapat diselesaikan dari konteks, atau variasi leksikal yang sah; tidak menerima ketidakpastian material dengan skor angka. Reference Jepang tetap contoh non-eksklusif dan pola kutipan tidak diwajibkan sebagai satu-satunya terjemahan.

Seluruh 120 kartu mendapat requirements yang menanggapi catatan ground truth peneliti. Hanya lima payload runtime yang berubah, yaitu main-061/064/066/067/068. Sebanyak 115 payload lain tetap identik. Dua child onboarding tetap memakai input tetap tanpa chaining. Difficulty recommend tetap acuan pedagogis evaluator, bukan field DTO yang harus dikembalikan; alternatif yang ditambahkan masih usulan untuk peneliti.

## Split dan komposisi

Komposisi tetap 120 kasus: tiga use case × empat complexity × sepuluh kasus, 60 N5/60 N4 sesuai keputusan pengguna, dengan usulan 60 EN/60 ID. Tiap sel memiliki lima kasus setiap level dan lima setiap locale. Lima repetition × tiga mode tetap merencanakan 1.800 parent/2.400 operasi. Label route tetap 73 FAST/87 DEEP dan tidak dipakai untuk tuning main.

Catatan split ADR dipertahankan pada tiap kartu. Audit otomatis terhadap empat versi pilot memeriksa lesson katalog, family, input terproyeksi dan reference; pemeriksaan tersebut tidak membuktikan tidak ada parafrasa atau overlap prasyarat. Ujaran eksplisit pada main-066/067/068 menambah prasyarat yang juga muncul pada pilot sehingga perlu review split ulang. Main masih mempunyai 45 tuple family dan 11 kelompok lesson terhubung; keputusan dependensi dan analisis family menunggu EXP-02.

Sampling 20% memakai seed dan ID/repetition/mode yang sama dengan v1, dengan hash dataset v2 yang diperbarui: 360 parent/480 slot child pada 36 strata. Ini rencana review keluaran main yang belum dijalankan, terpisah dari review 120 kartu sebelum main.

## Verifikasi dan acceptance

Tooling baru berada pada `tools/ds-02-v2`. Tooling historis `tools/ds-02` tidak diubah karena terikat manifest v1. Perintah baru:

```bash
npm run ds02:v2:test
npm run ds02:v2:check
```

Checker memeriksa schema, kuota, 2.400 input internal/HTTP, universe qrels lengkap tanpa duplikasi, pemisahan delapan sumber tambahan, rekonstruksi dari review sebelumnya, kartu, hash dan sampling. Metrik EVAL-01 tetap NOT_EVALUABLE untuk qrels PROVISIONAL, walaupun semua source ID dalam universe telah memperoleh usulan gain. Hasil command dan batas lingkungan dicatat pada [bukti verifikasi](DS-02-v2-verification.json).

Pemeriksaan aktual lulus: 16 test v2, 11 test regresi DS-02 v1, 12 test/pemeriksa DS-01, typecheck, lint, format tooling yang diubah dan `git diff --check`. Verifier v2 mencocokkan 308 binding serta seluruh 120 kartu dengan hasil rekonstruksi. Review AI terpisah tidak menemukan defect correctness yang tersisa dan memeriksa tautan lokal/1.167 anchor sumber; ini bantuan verifikasi teknis, bukan approval manusia. Checks memakai Node 24.22.1 yang tersedia; pin repository 24.22.3 belum terpasang.

Verifikasi historis `npm run ds02:check` gagal pada binding v1 yang sudah stale: `quota-decision.json` serta `tools/ds-02/{build,dataset,dataset.test}.mjs`. Keempat berkas sama dengan versi Git HEAD ketika diperiksa dan tidak diubah pada revisi ini. Manifest v1 dipertahankan sebagai riwayat; kandidat v2 mencatat keempat perbedaan pada inherited-binding-drift.json dan mengikat hash input aktual secara eksplisit. Hasil pemeriksaan v2 tidak diklaim memperbaiki verifikasi historis v1. Karena `npm run check` juga memanggil checker v1, pemeriksaan global tersebut masih akan tertahan pada kondisi historis ini.

Peneliti mengisi review.json v2 dengan keputusan per kasus dan persetujuan ground truth/qrels/split, kemudian keputusan family serta locale/desain ekstrem. Audit teknis tidak menutup DS-02 otomatis. REVIEW-01 dan EXP-02 tetap menangani kesiapan akhir serta freeze; identitas revision model yang belum terbukti tetap menjadi batas reproducibility terpisah.

Sumber review dibaca dari snapshot immutable DATA-01 v3 dan inventory eligibility terikat hash. Snapshot menyediakan teks silabus yang diperlukan, sehingga kredensial `.env` dan database KotobaHub tidak diakses. Tidak ada paid inference, penulisan database, perubahan corpus/index, promosi loader atau main run pada revisi ini.
