# Penilaian manusia EXP-03

Mulai dari `index.md`. Paket memuat 360 parent dan 480 child; onboarding tetap
satu parent dengan dua child. Isi `working/ratings/NNN-<id>.json` yang ditautkan
pada setiap halaman. `rating-sheet.json` adalah template acuan dan tidak diisi.
Nilai hanya child `READY_FOR_RATING`. Pertahankan `OUTPUT_UNAVAILABLE` beserta
seluruh rating kosongnya; jangan mengganti output atau memberi skor nol.

Gunakan `rubric.json` dan aturan substantif dalam `scoring-guide-frozen.md`.
Panduan frozen masih memuat status persiapan pilot dan petunjuk workspace lama.
Status itu adalah riwayat: instrumen v2 telah diterima pada EVAL-02/EXP-02;
lokasi kerja main adalah `working/ratings/` pada paket ini. Reference setiap
kasus berasal dari DS-02 yang disetujui, termasuk alternatif difficulty yang
sah. Jangan menerapkan overlay reference pilot terhadap reference DS-02.

## Cara mengisi

1. Baca input, output, supplied evidence, lalu evaluator reference. Reference
   membantu correctness, tetapi tidak dihitung sebagai evidence generator.
2. Inventaris semua klaim atomik dalam `claims` sesuai rubric v2. Gunakan
   `claim-001` dan seterusnya, JSON Pointer ke output, verdict, ID evidence
   lokal (`input`, `instructions`, `context-N`) serta alasan. Jangan hanya
   memilih contoh dari keluaran yang panjang. Pertahankan teks Jepang.
3. Isi ketujuh `ratings` dan `rationale`. Faithfulness adalah SUPPORTED dibagi
   SUPPORTED + UNSUPPORTED, dengan numerator/denominator aktual. Tanpa klaim
   assessable: NE, nilai null, numerator/denominator 0, alasan
   `NO_VERIFIABLE_CLAIMS`. Enam komponen lain memakai anchor 0, 0.5, atau 1.
4. Difficulty normalize wajib N/A. N/A dan NE memakai nilai null serta alasan
   konkret. `RATING_NOT_COLLECTED` adalah penanda belum dikerjakan, bukan hasil akhir.
   Jangan menghitung komposit Q atau mencampur skor judge secara manual.
5. Simpan JSON per parent. Jangan mengubah reviewId, operasi, packetStatus,
   packet, jumlah/urutan child atau nama berkas. `notes` boleh diisi.
6. Catat waktu aktif aktual per child dalam `working/timing.csv`, di luar jeda.
   Durasi yang tidak dicatat tetap kosong, tidak dianggap nol.

Setiap rating memakai `status`, `value`, `numerator`, `denominator`, `reason`.
Contoh bentuk berikut hanya ilustrasi format, bukan rating salah satu output:

```json
{ "status": "OK", "value": 0.5, "numerator": null, "denominator": null, "reason": null }
```

## Paparan dan penguncian

Jangan membuka mapping privat, laporan run, identitas mode, atau hasil judge
main selama penilaian. Konteks dan gaya output kadang mengungkap perlakuan;
teks tidak disunting untuk menyamarkannya. Jika sudah melihat artefak tersebut,
catat apa yang dilihat. Paparan pilot sebelumnya juga dicatat terpisah; jangan
mengklaim blinding yang tidak terjadi.

Setelah selesai, isi `working/rater.json` dengan identitas penilai sebenarnya,
`completedAt` ISO 8601 aktual, status pernah melihat hasil judge main, status
pernah melihat identitas mode/artefak run, serta pernyataan paparan yang jujur.
Metadata tetap null/kosong sebelum diisi manusia. Timestamp ini belum menjadi
bukti freeze. Minta validasi dan pengarsipan final sebelum hasil judge dibuka;
arsip frozen harus menyimpan hash, waktu aktual dan attestasi penilai.

Peneliti tetap validator akhir. Pemeriksaan tooling hanya membuktikan struktur
dan konsistensi aritmetika. Agent tidak mengisi rating manusia atau attestasi.
Paket ini adalah sampel audit 20%. Kebijakan komponen yang memerlukan manual
seluruh output atau NE serta audit komposit main tetap berlaku setelah rating.
