# EVAL-02B — Audit pewarisan rating manusia v1 ke v2

Tanggal: 13 Desember 2026. Status: **audit dampak dan daftar kerja tersedia;
review manusia v2 belum dilakukan**. Pengguna meminta seluruh rating manusia v1
diaudit, lalu ditandai sebagai dapat dipertahankan, perlu dikonfirmasi, atau
perlu direvisi. Audit ini tidak memakai skor Codex atau hasil ICC untuk memilih
rating yang dibawa. Agent tidak menetapkan skor pengganti.

## Hasil dan unit hitung

Sebanyak 87 output scoreable mempunyai tujuh posisi komponen, total **609**:
587 skor numerik, 21 difficulty normalize N/A dan satu faithfulness normalize NE.
Sembilan child unavailable tetap dipertahankan, dengan 63 posisi yang tidak
masuk audit rating semantik. Unit ini berbeda dari jumlah parent atau pasangan
yang nantinya dapat masuk ICC.

| Kategori | Posisi komponen | Tindak lanjut |
| --- | ---: | --- |
| Dapat dipertahankan — RETAINABLE | 497 | Disalin persis sebagai usulan carry-forward; tidak perlu ditulis ulang. Memerlukan persetujuan global peneliti atas pemakaian ulang. |
| Perlu dikonfirmasi — CONFIRM | 42 | Periksa aturan v2 dan bukti asal. Pilih KEEP_V1 jika rating, alasan dan inventaris masih sesuai; pilih REPLACE jika perlu diperbaiki. |
| Perlu direvisi — REVISE | 70 | Perbaiki inventaris, alasan atau penerapan skor melalui REPLACE. Angka akhir tidak harus berubah bila yang diperbaiki adalah inventaris/alasan. |
| Total | 609 | Seluruh posisi pada output scoreable diaudit. |

497 posisi yang dapat dipertahankan terdiri atas **475 skor numerik, 21 N/A dan
satu NE**. Jadi, peneliti mengerjakan **112 komponen pending**, bukan menilai
seluruh 609 posisi dari awal. Label RETAINABLE adalah usulan audit berbantuan AI,
bukan validasi manusia baru atau persetujuan evaluator.

| Operasi | Dapat dipertahankan | Perlu dikonfirmasi | Perlu direvisi |
| --- | ---: | ---: | ---: |
| Generate | 121 | 1 | 25 |
| Evaluate | 144 | 24 | 0 |
| Normalize | 129 | 7 | 11 |
| Recommend | 103 | 10 | 34 |

## Dasar klasifikasi

Audit menggunakan rating frozen ADR, rationale dan inventaris klaim manusia,
packet v1/v2, serta rubric v2. Parser/validator existing memeriksa 87 assessment
asal. Join privat memakai case, mode, repetition dan operasi; classifier tidak
menerima skor Codex, ICC, expected route atau complexity. Semua 96 slot dijoin
satu-ke-satu. Input, output dan evidence harus identik; perbedaan reference
dibatasi overlay recommend yang sudah ditetapkan. Source/rubric dipin dengan
checksum; perubahan sumber mengharuskan audit berversi baru.

Bagian yang tidak terkena perubahan makna kriteria dan sudah mempunyai alasan
manusia yang konkret dibawa sebagai usulan. Ini mencakup banyak rating target,
correctness, difficulty, profile dan syllabus; nilai nol atau parsial tidak
dihapus hanya karena rendah. Pada faithfulness, skor hanya dibawa bersama
inventaris dan rationale yang sesuai, bukan dipisah dari denominator asalnya.

Temuan yang memerlukan revisi:

- **21 faithfulness generate:** inventaris/dasar dukungan perlu disesuaikan untuk
  struktur, label difficulty dan tuntutan aktual menurut aturan klaim v2.
- **21 faithfulness recommend:** tuple hierarkis dan enum tipe dihitung berbeda
  dari unit klaim v2. Nilai satu tidak otomatis dibawa jika inventarisnya berubah.
- **11 faithfulness normalize:** skill dan confidence masih digabung dalam satu
  proposisi; v2 memeriksa keduanya secara terpisah.
- **11 relevansi recommend:** rationale manusia v1 mengurangi skor karena output
  tidak menuliskan alasan prioritas. Field alasan tidak tersedia pada DTO dan
  tuntutan itu dihapus pada v2.
- **2 difficulty recommend:** skor parsial lama berbeda dari patokan jarak dua
  band v2. Peneliti perlu meninjau anchor dan menetapkan rating yang sesuai.
- **4 correctness generate:** penerapan nol/parsial perlu disesuaikan dengan
  fungsi esensial unit soal. Dua rationale mengakui soal yang dapat dipakai
  tetapi memberi nol untuk seluruh batch; dua lainnya menyebut seluruh soal
  ambigu untuk grading deterministik tetapi memberi skor parsial. Ini penanda
  konflik penerapan anchor, bukan skor pengganti otomatis.

Bagian yang memerlukan konfirmasi meliputi 24 inventaris/entailment evaluate,
satu dukungan confidence normalize, sepuluh rationale difficulty recommend yang
angkanya cocok tetapi masih menyebut tuntutan alasan output, serta tujuh posisi
lain mengenai scope silabus, confidence, profile dan relevansi normalize.
Setiap posisi menyimpan rule ID, alasan audit, rating dan rationale asal.

Klasifikasi tidak membuktikan semua rating retained benar secara substantif.
Peneliti dapat menolak usulan tersebut dan memilih REPLACE. Fokusnya adalah
kompatibilitas dengan perubahan instrumen; ini bukan expert validation atau
pengukuran ulang reliabilitas.

## Mulai bekerja

Gunakan workspace baru:

`artifacts/eval-02/eval02b-v2-human-audit-20261213/human/`

1. Buka [START_HERE](../../artifacts/eval-02/eval02b-v2-human-audit-20261213/human/START_HERE.md),
   baca rubric serta panduan v2, lalu buka
   [queue](../../artifacts/eval-02/eval02b-v2-human-audit-20261213/human/queue.md).
2. Buka halaman review yang ditautkan. Halaman memuat packet v2, label audit,
   alasan, serta rating/rationale/inventaris manusia v1 sebagai bahan awal.
3. Isi [review-decisions.json](../../artifacts/eval-02/eval02b-v2-human-audit-20261213/human/working/review-decisions.json).
   Kerjakan 112 action yang masih null. Untuk CONFIRM, KEEP_V1 meneruskan nilai
   asal saat command resolve dijalankan; tidak perlu menyalinnya secara manual.
4. Untuk REPLACE, isi komponen dan rationale pada
   [rating-sheet.json](../../artifacts/eval-02/eval02b-v2-human-audit-20261213/human/working/rating-sheet.json).
   Jika mengganti faithfulness, isi claims final dan rasionya. REVISE tidak boleh
   ditutup dengan KEEP_V1 atau perubahan ID klaim saja.
5. Setelah review selesai, isi identitas/waktu aktual dan persetujuan rubric serta
   carry-forward pada berkas keputusan. Tidak perlu menulis ulang posisi
   RETAINABLE, tetapi usulannya belum menjadi keputusan manusia sebelum tahap ini.

Periksa progres:

```bash
node --import tsx tools/eval-02/rating-audit-cli.ts inspect \
  artifacts/eval-02/eval02b-v2-human-audit-20261213
```

Setelah semua keputusan dan isian selesai, buat hasil reviewed ke direktori baru:

```bash
node --import tsx tools/eval-02/rating-audit-cli.ts resolve \
  artifacts/eval-02/eval02b-v2-human-audit-20261213 \
  /tmp/eval02b-v2-human-reviewed
```

Resolve memeriksa kelengkapan keputusan, kesamaan packet, sumber nilai yang
dipertahankan, inventaris/rasio serta schema assessment. Hasilnya **belum frozen**;
proses penguncian sebelum paparan hasil judge v2 tetap tahap tersendiri. Checkbox,
timestamp dan schema tidak membuktikan bahwa review manusia benar-benar terjadi.

Workspace menyediakan `audit.json` dan `audit.csv` untuk semua 609 posisi.
`queue.md` memuat hanya bagian yang membutuhkan pemeriksaan. Source frozen v1,
lembar kerja v1 dan paket v2 kosong sebelumnya tidak ditimpa.

## Provenance, versi dan batas penelitian

Rating yang dibawa tetap menunjuk event ADR v1 yang dikunci sebelum paparan hasil
Codex v1. Audit, pemilihan ulang, konfirmasi atau revisi saat ini merupakan event
baru setelah paparan. Keduanya dicatat terpisah; mewariskan nilai tidak berarti
seluruh review v2 kembali blinded. Workflow ini mempertahankan manusia yang sama,
ADR, agar tidak mencampur penilai pada desain fixed-human ICC. Penilai baru
memerlukan desain dan paket yang sesuai, bukan mengganti identitas pada sheet ini.

Kebijakan v2 sebelumnya yang meminta semua rating manusia ditulis ulang diarsipkan
di `research/evaluation/eval-02-v2/history/before-rating-audit-20261213/`.
Protokol/panduan aktif kini memakai audit dampak dan persetujuan carry-forward.
Rubric, prompt judge, reference overlay, model, data generator, jumlah kasus/mode,
Q/bobot/applicability, ICC/CI/threshold dan failure policy tidak berubah pada audit
ini. Semua task judge v2 tetap memerlukan penilaian baru pada scope berikutnya;
audit manusia ini tidak menggunakan hasil judge lama sebagai rating v2.

[Policy audit](../../research/evaluation/eval-02-v2/human-rating-audit-policy.json),
[verifikasi sumber/workspace](EVAL-02B-human-rating-audit-verification-20261213.json)
dan [checks](EVAL-02B-human-rating-audit-checks-20261213.json) mencatat binding dan
batas pemeriksaan. Delapan test baru memakai fixture sintetis dan menguji
inheritance, review pending, sign-off, konflik anchor, integritas sumber serta
revisi inventaris. Test fixture bukan penilaian Jepang atau ICC aktual.

Audit ini menghasilkan nol sesi judge, nol rating manusia baru dan nol inference
berbayar. ICC/CI baru tetap null; EVAL-02B/EVAL-02 dan acceptance final tetap
terbuka. Peneliti dapat mulai mengerjakan daftar pemeriksaan sekarang dengan
rubric v2, tanpa menganggap seluruh usulan audit telah disetujui.
