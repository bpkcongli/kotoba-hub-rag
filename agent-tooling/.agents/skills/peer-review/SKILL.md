---
name: peer-review
description: Review read-only atas bab TA atau laporan penelitian yang ditugaskan, dengan temuan berbasis lokasi dan bukti. Periksa metode, statistik, klaim, tabel, sitasi, reproduksibilitas, dan konsistensi antarbab tanpa mengedit hasil.
license: MIT
metadata:
  upstream: K-Dense-AI/scientific-agent-skills
  upstream-commit: cf1d86a151032053f89089b79f24642240b754cb
---

# Review naskah penelitian

Adaptasi lokal dari peer-review; lihat [provenance](PROVENANCE.md).
Assignment atas naskah milik pengguna menjadi dasar cakupan review. Bila
mereview submission pihak lain, ikuti otorisasi serta kebijakan venue yang
berlaku. Jangan mengirim naskah, review, atau data belum terbit ke layanan
eksternal atau mengatasnamakan editor/penilai manusia.

## Pemeriksaan

1. Catat bagian yang ditugaskan, versi naskah, pertanyaan review, sumber yang
   tersedia, serta batas akses/kompetensi. Baca outline DOC-01, rumusan masalah,
   protokol aktif, manifest, dan laporan analisis yang relevan.
2. Periksa alur pertanyaan -> metode -> hasil -> pembahasan -> kesimpulan.
   Utamakan klaim utama, kausalitas, signifikansi, generalisasi, dan kesesuaian
   hasil dengan kriteria awal. Kelengkapan pelaporan berbeda dari validitas.
3. Cocokkan angka, populasi, denominator, versi, tabel/gambar, sitasi, dan unit
   analisis. Bedakan mean marginal dari delta pada pasangan lengkap, Q4 dari
   Q3, hasil primer dari sensitivitas, serta biaya tercatat dari amendemen.
4. Periksa reproduksibilitas dari command/artefak yang tersedia. Jangan
   mengklaim reproduksi atau pemeriksaan visual tanpa benar-benar melakukannya.
   Jangan menjalankan ulang analisis atau paid call hanya untuk review naskah.
5. Periksa apakah saran menjawab keterbatasan dan kesimpulan menjawab rumusan
   masalah tanpa menambah temuan baru. AI-assisted review tidak menggantikan
   validasi peneliti, pakar Jepang, penguji kampus, atau audit manusia.

Kembalikan temuan menurut dampak: lokasi, observasi, bukti, konsekuensi, dan
perbaikan yang diminta. Pisahkan defect pasti, pertanyaan, dan saran editorial.
Jangan menganggap hasil negatif sebagai cacat. Jika tidak ada defect konkret,
nyatakan cakupan dan batas pemeriksaan. Tidak perlu verdict accept/reject.
Reviewer tetap read-only dan tidak mengubah bab, rubric, dataset, statistik,
atau manifest. Penulis menyelesaikan revisi melalui ownership agent utama.
