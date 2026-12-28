---
name: scientific-schematics
description: Rancang diagram metode, arsitektur, dan alur RAG yang dapat ditelusuri ke source untuk laporan ilmiah. Gunakan untuk flowchart dan skema; grafik hasil memakai alat plotting deterministik dan data analisis aktual.
license: MIT
metadata:
  upstream: K-Dense-AI/scientific-agent-skills
  upstream-commit: cf1d86a151032053f89089b79f24642240b754cb
---

# Diagram ilmiah yang dapat diperiksa

Adaptasi prinsip diagram dari upstream; lihat [provenance](PROVENANCE.md).
Implementasi lokal memakai sumber diagram yang dapat diedit seperti
Mermaid, Graphviz, atau SVG. Generator gambar OpenRouter/Nano Banana dan
review model berbayar upstream tidak disertakan atau diperlukan.

1. Tentukan pesan diagram, lokasi pada outline, versi implementasi, komponen,
   relasi, arah alur, serta sumber bukti sebelum menggambar. Gunakan istilah
   yang konsisten dengan teks dan identifier mode pada konfigurasi aktual.
2. Untuk RAG, bedakan ingestion offline dari query online, LLM_ONLY dari dua
   mode retrieval, serta FAST dari DEEP. Tunjukkan shared initial retrieval,
   keputusan router, stage/rerank yang benar-benar dipakai, dan failure bila
   relevan. Fitur opsional/nonaktif tidak digambar sebagai selalu berjalan.
3. Gunakan tata letak sederhana, ruang cukup, panah yang jelas, label terbaca
   pada ukuran cetak, kontras baik, serta encoding selain warna. Hindari
   dekorasi yang mengubah makna atau menyembunyikan percabangan.
4. Simpan source diagram dan ekspor yang diperlukan dokumen. SVG/PDF vektor
   cocok untuk garis/teks; periksa format/font Jepang jika digunakan.
   Membungkus PNG dalam PDF tidak mengubahnya menjadi diagram vektor.
5. Cocokkan setiap label, angka, panah, dan status dengan source/manifest.
   Tulis caption yang menjelaskan singkatan dan batas scope; periksa nomor
   gambar, rujukan teks, serta tampilan pada dokumen jika renderer tersedia.
   Jika render tidak diperiksa, laporkan batas tersebut.

Untuk grafik hasil, gunakan matplotlib atau alat plotting standar lain
berdasarkan tabel/JSON analisis, dengan unit, denominator, error bar/CI dan
missing yang tepat. Jangan menggambar nilai atau CI hipotetis sebagai hasil
primer. Source/command reproduksi dan versi data ikut dicatat.

Jangan mengirim naskah/data ke layanan gambar atau menyebut skor AI sebagai
validasi ilmiah. Skill ini tidak meminta figur pada setiap bagian, tidak
mengotorisasi analisis baru, dan tidak membuat diagram dalam task yang
hanya meminta pemasangan tooling.
