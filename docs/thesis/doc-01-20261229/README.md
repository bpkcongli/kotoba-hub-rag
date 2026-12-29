# Draf DOC-01: Bab III-V

Tanggal: 29 Desember 2026. Status: **DRAFT_READY_FOR_RESEARCHER_REVIEW**.
DOC-01 tetap **IN_PROGRESS**; penerimaan naskah oleh peneliti belum dilakukan.

[DOCX terintegrasi](Andrian_41522120004_TA_DOC-01_Draft.docx) memuat Bab III-V
baru di dalam salinan baseline. [Sumber Markdown](BAB_III-V.md) memuat naskah
yang sama untuk penyuntingan. Naskah berisi 6.557 kata berdasarkan whitespace,
20 subbab sesuai outline, 13 tabel, dan satu diagram.

Kesimpulan mengikuti hasil EXP-04: implementasi layanan dapat diuji, tetapi
keunggulan ADAPTIVE atas SINGLE_STAGE belum terbukti. Kriteria gabungan
NOT_MET, dengan endpoint MET terbatas dan beberapa NE. Bab 4.3.7 dan 5.1
menjawab kedua tujuan pada subbab 1.3; implementasi yang tersedia dibedakan
dari bukti peningkatan efektivitas dan manfaat belajar.

## Berkas dan batas perubahan

| Berkas | Fungsi |
| --- | --- |
| `BAB_III-V.md` | Sumber naskah yang ditulis dan direview |
| `Andrian_41522120004_TA_DOC-01_Draft.docx` | Salinan terintegrasi dengan baseline |
| `figures/pipeline.svg` dan `.png` | Diagram dapat diedit dan ekspor yang dimasukkan ke DOCX |
| `make_figure.py` | Pembentukan diagram deterministik, tanpa model gambar |
| `assemble.py` | Penggabungan OOXML dengan penyalinan bagian paket yang dipertahankan |
| `verify.py` | Pemeriksaan transkripsi, heading, preservasi, dan pembukaan ulang |
| `manifest.py` | Pembentukan ulang manifest setelah assembly dan verifikasi |
| `evidence-map.json` | Hash sumber, tujuan 1.3 verbatim, dan pointer 55 transkripsi numerik |
| `assembly-verification.json` | Batas penggantian body dan hasil preservasi paket |
| `verification.json` | Hasil pemeriksaan dokumen; validasi peneliti tetap pending |
| `review.md` | Temuan dan tindak lanjut review subagent |
| `artifact-manifest.json` | Identitas input dan hash keluaran paket penulisan |

Baseline `docs/Andrian_41522120004_TA_Draft.docx` tidak diubah. Pada salinan
terintegrasi, body Bab III lama dan
Bab IV Hasil yang Diharapkan diganti dengan Bab III-V. Bab I-II, tujuan 1.3,
daftar pustaka, lampiran, halaman administrasi, dan abstrak baseline
dipertahankan. Lima cache daftar di front matter dibangun kembali tanpa
mengarang nomor halaman. Bagian ZIP selain document XML, settings, dan
relationship media disalin identik; satu PNG ditambahkan.

Atas permintaan peneliti pada 29 Desember 2026, enam hasil generasi Bab IV
tanggal 1 Desember dihapus dari root `docs/thesis/`: DOCX terintegrasi lama,
DOCX/TXT Bab IV mandiri, catatan sumber, evidence map, dan verification JSON
lama. Semuanya telah digantikan oleh paket ini. Bukti preservasi 20.009
berkas pada `verification.json` merupakan pemeriksaan saat penulisan draf,
sebelum pembersihan tersebut; bukan klaim bahwa enam berkas itu masih ada.

## Pemetaan sumber menurut subbab

Semua path berikut relatif terhadap root repository. Hash berkas dan nilai
numerik penuh tersedia pada `evidence-map.json`. Tabel naskah membulatkan
angka untuk pelaporan; pemeriksaan ini tidak menghitung ulang statistik.

| Bagian naskah | Sumber utama dan lokasi bukti | Cakupan atau batas |
| --- | --- | --- |
| 3.1 | Baseline 1.2, 1.3, 1.5; `docs/research/RES-01-protocol.md` | Penelitian terapan, sistem luring, profil sintetis, tanpa hasil belajar |
| 3.2 | `docs/research/EXP-02-final-decisions.md`; `research/experiments/exp-02-v1/analysis-plan-final-20261216.json`; `main-config-approved-20261216.json`; `frozen-20261216/manifest.json`; amendemen RES-03 | Metode aktual dan penerimaan unknown; bukan aturan lama yang belum diamendemen |
| 4.1 | `docs/generation/BASE-01-baseline.md`; laporan RAG-03/ADP-02; kontrak operasi pada dokumentasi proyek | Implementasi layanan, bukan bukti pemakaian learner nyata |
| 4.1.1 | `docs/data/syllabus-refresh-20261129.md`; `docs/research/DS-02-closure.md` | 76 lesson, 2.986 dokumen, 392/394 chunk; 120 main; 6.347 qrels |
| 4.1.2 | `docs/data/DATA-02-chunking.md`, bagian chunker; refresh silabus | 512 termasuk special token; overlap maksimal dua unit/96 content token; dua indeks memakai 786 POST |
| 4.1.3 | BASE-01 dan konfigurasi final EXP-02 | Tidak ada semantic retrieval; supplied context tetap tersedia |
| 4.1.4 | `docs/retrieval/RAG-03-single-stage.md`; `docs/retrieval/RAG-02-context.md`; konfigurasi frozen | Satu tahap; utf8-bytes-v1 bukan token provider |
| 4.1.5 | `docs/adaptive/ADP-02-deep-path.md`; konfigurasi final EXP-02 | Maksimal dua tahap, rewrite OFF pada main, tanpa fallback tersembunyi |
| 4.2 | `docs/research/EXP-03-closure.md`; EXP-04 `originalPrimarySensitivity` | 1.800 parent/2.400 child/2.411 actual execution; primer asli dan amendemen |
| 4.3.1 | EXP-04 `hardRetrieval`; bagian Retrieval dan routing pada laporan | 90 pasangan sulit; selected-source nDCG@5; LLM_ONLY N/A |
| 4.3.2 | EXP-04 `q4.byMode`, `q3.byMode`, `parentMissingBreakdown`, `sourcePolicy`; `component-coverage.json`; closure EXP-03 | Komposit dan kelayakan individual berbeda; ICC bukan bukti efektivitas |
| 4.3.3 | `component-coverage.json`; EXP-04 `criteria`; perbandingan Q3 | Target skill/difficulty dan kepatuhan silabus tidak diisi dari skor komposit |
| 4.3.4 | EXP-04 `routing`, `escalationStrata`; `docs/research/EXP-01-F4-v3-calibration.md` | 800 child; 5 evidence escalation bukan seluruh 125 DEEP; pilot bukan holdout |
| 4.3.5 | EXP-04 `operational`; EXP-04 v2 `amended`/`criteria` | Tiga cakupan: all-attempt, estimasi imputasi biaya, amendemen 1887 |
| 4.3.6 | EXP-04 `q4.comparisons`, `q3.comparisons`, `hypotheticalHolmSensitivity`; `support-diagnostics.json` | Delta pasangan bukan selisih rerata marginal; p/CI aktual ditahan |
| 4.3.7 | Tujuan baseline 1.3; EXP-04 `criteria` dan `overallCriteria` | Implementasi terwujud; evaluasi dilakukan; superioritas belum terbukti |
| 4.3.8 | Bagian Threats To Validity EXP-04; closure EXP-03 | Missing, dependensi lesson, provider, satu peneliti, profil sintetis, biaya unknown |
| 5.1 dan 5.2 | Hasil pada 4.3 dan tujuan baseline 1.3 | Kesimpulan tanpa temuan baru; saran merupakan pekerjaan berikutnya |

## Reproduksi dokumen

Jalankan dari root repository. Interpreter yang dipakai pada pekerjaan ini
adalah `/home/user/.pyenv/versions/rag-pipeline/bin/python`, yang telah
memiliki `lxml` dan `python-docx`. Pembentukan PNG memakai `python3` dengan
Pillow. Tidak ada instalasi dependency atau akses provider pada DOC-01.

```sh
python3 docs/thesis/doc-01-20261229/make_figure.py
/home/user/.pyenv/versions/rag-pipeline/bin/python docs/thesis/doc-01-20261229/assemble.py
/home/user/.pyenv/versions/rag-pipeline/bin/python docs/thesis/doc-01-20261229/verify.py
/home/user/.pyenv/versions/rag-pipeline/bin/python docs/thesis/doc-01-20261229/manifest.py
git diff --check
```

Assembly menulis ulang **keluaran DOC-01 pada direktori ini**, sehingga
penyuntingan isi dilakukan pada Markdown sebelum assembly. Timestamp ZIP
dapat mengubah hash DOCX antar-assembly tanpa mengubah isi XML. Baseline
selalu dibaca, tidak ditulis. Pemeriksaan awal juga memakai snapshot hash
20.009 berkas yang sudah ada pada `/tmp/doc01-protected-before.json`;
snapshot sementara tersebut bukan dependency reproduksi permanen.
Lingkungan pembentukan dokumen yang teramati: Python 3.10.19, lxml 6.0.2,
dan python-docx 1.1.2; gambar memakai Python 3.14.4 dan Pillow 12.1.1.

## Menelusuri dan mereproduksi bukti penelitian

Untuk membaca hasil tanpa menghitung ulang, mulai dari:

```sh
python3 -m json.tool research/experiments/exp-04-v1/analysis-20261221/analysis.json
python3 -m json.tool research/experiments/exp-04-v2/retry-1887-20261221/analysis.json
```

[Runbook analisis EXP-04](../../../tools/exp-04/README.md) memuat command
analyzer, diagnostik, verifier, test, dan versi lingkungan yang digunakan
pada penelitian. [Runbook amendemen](../../research/EXP-04-retry-1887-accounting-amendment.md)
memisahkan endpoint posisi 1887. Keduanya merupakan analisis offline dan
menolak overwrite direktori hasil. DOC-01 tidak menjalankan ulang analisis.
Untuk replay yang ditugaskan tersendiri, pilih direktori tujuan baru:

```sh
node --import tsx tools/exp-04/analyze.ts /tmp/doc01-exp04-replay-new
node --import tsx tools/exp-04/retry-accounting.ts /tmp/doc01-exp04-1887-replay-new
```

Analyzer v1 perlu dilanjutkan dengan `support.py` dan `verify.py` menurut
runbook serta requirements analisis frozen; tidak cukup menjalankan
analyzer untuk menyebut reproduksi lengkap. Command replay tersebut tidak
dijalankan pada pekerjaan penulisan ini. Runtime, health, backup, dan
recovery tetap mengikuti [runbook OPS-01](../../operations/OPS-01-lighthouse.md)
beserta [catatan insiden/penutupan](../../operations/OPS-01-production-incidents-20261130.md).
Tidak ada deployment atau mutasi indeks pada DOC-01.

## Verifikasi dan pekerjaan peneliti yang tersisa

Pemeriksaan aktual mencakup kesamaan 23 heading, 13 tabel, satu media baru,
55 transkripsi angka dari JSON, integritas ZIP/XML, pembukaan melalui
python-docx, preservasi Bab I-II/bibliografi/lampiran, dan kesamaan hash
20.009 berkas yang sudah ada. Diagram PNG diperiksa secara visual. Review
subagent dilakukan pada naskah Markdown dan sumber berkas aktual; satu
temuan identitas judge telah diperbaiki.

Render halaman DOCX penuh belum dilakukan karena LibreOffice/pandoc tidak
tersedia pada lingkungan ini. Nomor halaman dan field daftar isi/tabel/gambar
perlu diperbarui di Word atau aplikasi kompatibel, kemudian tata letak tabel,
diagram, page break, header/footer, dan daftar perlu diperiksa sebelum cetak.
Jangan memakai cache nomor halaman baseline sebagai hasil pagination baru.

Halaman administrasi dan abstrak masih berbentuk proposal baseline; peneliti
perlu menyelaraskannya untuk versi penyerahan final, termasuk tanggal,
persetujuan, abstrak hasil, dan ketentuan kampus. DOC-01 ini tidak mengubah
pernyataan atau persetujuan bertanda tangan. Bab I-II dan daftar pustaka
dipertahankan; metadata dan dukungan klaim seluruh referensi eksternal belum
diverifikasi ulang. Tidak ada sitasi eksternal baru yang dikarang. Klaim
eksperimen baru ditelusuri ke artefak penelitian melalui catatan ini.

Peneliti tetap perlu membaca dan menerima rumusan tujuan-kesimpulan,
terminologi Jepang/pedagogis, cakupan klaim, serta kelengkapan rujukan.
Review AI, skor ICC, dan pemeriksaan paket bukan pengganti validasi akhir
tersebut. Checklist DOC-01 belum ditutup.
