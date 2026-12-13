# Instrumen EVAL-02 v2 — aturan bersama penilai

Status: disiapkan untuk review semantik peneliti, belum dikalibrasi secara empiris.
Gunakan `rubric.json` v2 untuk manusia dan Codex. Instrumen ini memperjelas aturan
setelah audit pilot; ia tidak menetapkan skor yang harus dihasilkan atau menjanjikan
ICC meningkat. Persetujuan v1 tidak dipindahkan menjadi persetujuan v2.

## Urutan penilaian

1. Baca input, output dan evidence aktual pada paket. Baca reference sebagai acuan
   evaluator, terpisah dari evidence yang benar-benar diberikan kepada generator.
2. Periksa applicability. Difficulty normalize tetap N/A; profile alignment N/A
   bila tidak ada sinyal profil relevan. Jangan mengganti N/A atau NE dengan nol.
3. Inventaris seluruh klaim dengan aturan `faithfulness.inventoryRules`. Urutkan
   key object secara leksikografis, elemen array dan proposisi teks sesuai urutan.
   Gunakan `claim-001` dan seterusnya; setiap klaim menunjuk JSON Pointer output.
4. Tentukan dukungan dari evidence aktual, lalu hitung rasio faithfulness dari
   inventaris final. `SUPPORTED / (SUPPORTED + UNSUPPORTED)`; tanpa klaim
   assessable berarti NE. Jelaskan UNASSESSABLE, jangan membuang klaim sulit.
5. Nilai enam komponen lain dengan anchor 0, 0,5 atau 1. Gunakan seluruh batch:
   semua memenuhi, sebagian memenuhi, atau fungsi inti tidak terpenuhi. Jangan
   menghitung mean skor item yang menghasilkan angka di luar skala.
6. Isi rationale setiap komponen dengan pointer, aturan dan alasan konkret.
   Simpan identitas, waktu serta kondisi paparan hasil judge secara aktual.

## Batas klaim dan evidence

Pertanyaan, perintah, ID, enum tipe soal dan distractor tidak otomatis menegaskan
fakta. Premis faktual pada stem, relasi jawaban pada kunci, koreksi, hubungan
tuple katalog, pemetaan skill, dan pernyataan pedagogis tetap klaim. Pernyataan
identik yang diulang pada unit yang sama tidak dihitung dua kali; soal berbeda
tetap unit berbeda. Informasi yang seharusnya ada tetapi tidak dikeluarkan dinilai
sebagai kelengkapan, bukan klaim palsu baru.

Evidence mendukung parafrasa, lookup katalog atau inferensi dengan aturan yang
memang tersedia pada input/instructions/context. Instruksi untuk menghasilkan
jawaban benar tidak membuktikan bahwa suatu kunci benar. Pengetahuan Jepang
penilai membantu correctness, tetapi tidak otomatis menjadi evidence generator.
Reference evaluator tidak boleh dimasukkan sebagai supplied evidence.

Contoh sintetis: input menyebut minat memasak; output menyatakan minat memasak
dan penguasaan kosakata dapur. Minat dapat didukung input, sedangkan mastery
memerlukan bukti tambahan. Contoh ini bukan rating kasus pilot.

## Patokan yang diperjelas

| Bagian                       | Aturan v2                                                                                                                                                                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recommend                    | Tuple dan prioritas diperiksa terhadap katalog serta profil awal. Ketiadaan alasan tertulis pada DTO tidak mengurangi skor. Rationale tetap wajib dari penilai.                                                                                                                                   |
| Generate target              | Isi soal harus memenuhi batas semantik reference, selain kode skill yang sah. Campuran item sesuai dan di luar target bernilai parsial.                                                                                                                                                           |
| Generate register            | Perbedaan register yang sah tanpa batas eksplisit tidak dihukum. Jika dua pilihan sama-sama sah tetapi hanya satu dikunci, periksa ambiguitas correctness.                                                                                                                                        |
| Normalize                    | Semua klaim positif eksplisit yang dapat dipetakan harus dipertimbangkan. Pemetaan sebagian berbeda dari hilangnya seluruh target. Kosong benar bernilai correctness/adherence 1 bila memang tidak ada klaim positif yang dapat dipetakan; faithfulness tetap NE bila tidak ada klaim assessable. |
| Difficulty recommend         | Band output dibandingkan dengan band reference evaluator. Dengan urutan REMEDIAL, STANDARD, STRETCH, jarak absolut 0/1/2 memakai skor 1/0,5/0. Ini keputusan instrumen v2 untuk direview, bukan aturan domain historis.                                                                           |
| Difficulty generate/evaluate | Nilai tuntutan soal atau kedalaman feedback yang nyata. Label difficulty dan skor learner saja tidak membuktikan kecocokan.                                                                                                                                                                       |
| Komponen sekunder            | Relevansi terhadap tugas, keselarasan profil, dan cakupan silabus dinilai terpisah dengan anchor all/some/none yang dirinci pada rubric.                                                                                                                                                          |

## Penilaian ulang dan paparan hasil

Perubahan definisi klaim dan anchor berlaku lintas operasi. Audit dampak mencakup
seluruh output scoreable dan seluruh komponen, termasuk yang sebelumnya mendapat
skor sama. Rating berlabel RETAINABLE dapat disalin persis sebagai usulan dengan
provenance v1 dan persetujuan global peneliti; untuk faithfulness, skor, rationale
dan inventaris klaim dibawa bersama. CONFIRM memerlukan pemeriksaan manusia dan
REVISE memerlukan perbaikan inventaris, rationale atau penerapan skor. Jangan
menyalin seluruh rating v1 atau memilih hanya selisih yang memperbaiki ICC.
Pertahankan semua unavailable/failure dan hasil historis.

ADR sudah melihat hasil Codex v1. Bila ADR menilai ulang, catat sebagai
`POST_DISCLOSURE_RECALIBRATION`; jangan mengklaim blinding awal dipulihkan oleh ID
baru. Untuk penilaian manusia baru yang belum terpapar skor judge, gunakan penilai
yang benar-benar belum melihat hasil tersebut dan catat attestasinya. Pemilihan
penilai masih keputusan peneliti. Dalam kedua jalur, kunci rating manusia sebelum
melihat hasil Codex v2. Rating dari penilai berbeda tidak dipool sebagai satu
penilai tetap tanpa amendemen desain ICC.

Jangan membuka direktori `private` atau hasil judge ketika menilai. Jika operator
juga penilai manusia, jalankan sesi judge setelah penguncian rating. Catat waktu
aktif per child untuk memperkirakan kapasitas manual. Jangan mengisi tanggal,
durasi, identitas atau attestasi yang tidak benar-benar diamati.

Q, bobot, ICC(A,1), threshold 0,75, bootstrap, sampling dan failure policy tetap
mengikuti protokol. Skor konstan dapat menghasilkan ICC NE; tidak otomatis satu.
ICC rendah dibaca bersama bias, MAE, variasi dan coverage. Review semantik manusia
serta kalibrasi aktual tetap diperlukan setelah persiapan offline ini.

Untuk cohort validation v3 DS-01 v4 yang sudah mempunyai rating ADR, gunakan
workspace `artifacts/eval-02/eval02b-v2-human-audit-20261213/human/`. Baca
`START_HERE.md`, lalu kerjakan komponen pending pada `queue.md`. Lembar kerja
memuat usulan carry-forward; metadata penilai/waktu dan sign-off tetap kosong
sampai Anda menyelesaikan review. Resolusi menghasilkan reviewed sheet yang
belum frozen, bukan acceptance judge atau bukti blinding baru.
