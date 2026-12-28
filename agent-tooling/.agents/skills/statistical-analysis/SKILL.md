---
name: statistical-analysis
description: Periksa dan jelaskan metode, asumsi, efek, ketidakpastian, missingness, dan hasil statistik penelitian. Untuk DOC-01 gunakan analisis frozen yang tersedia; pemilihan metode atau perhitungan baru memerlukan assignment analisis tersendiri.
license: MIT
metadata:
  upstream: K-Dense-AI/scientific-agent-skills
  upstream-commit: cf1d86a151032053f89089b79f24642240b754cb
---

# Interpretasi statistik untuk laporan

Adaptasi lokal; lihat [provenance](PROVENANCE.md). Baca
kotoba-rag-experiments, analysis plan frozen EXP-02, laporan EXP-04, dan
amendemen yang relevan sebelum menafsirkan angka. Tidak ada dependency
statistik tambahan yang perlu dipasang untuk menulis laporan.

## Untuk DOC-01

1. Identifikasi estimand, outcome, arah perbandingan, unit analisis, populasi
   eligible, jumlah pasangan lengkap, missing, dan versi primer. Ringkasan
   lima repetisi per kasus berbeda dari lima observasi independen.
2. Pertahankan dependensi lesson/family, aturan agregasi dan missing, family
   tiga perbandingan Q4 serta koreksi Holm yang ditetapkan. Q3 onboarding
   dilaporkan terpisah; jangan menggabungkan endpoint atau mengubah bobot.
3. Jelaskan nama/metode uji, alasan asumsi, effect size beserta definisinya,
   CI dan p-value hanya jika tersedia dan layak. Diagnostik normalitas tidak
   mengesahkan independensi. Jangan otomatis beralih ke t/Wilcoxon/Friedman
   setelah melihat p diagnostik atau mencari uji yang menghasilkan signifikansi.
4. Pisahkan estimasi deskriptif, inferensi konfirmatori yang ditahan/NE,
   skenario CI/p bersyarat, dan sensitivitas eksploratif pasca-main. Jangan
   menampilkan skenario hipotetis sebagai CI/p primer aktual.
5. Cocokkan angka dengan artefak penuh sebelum pembulatan. Mean marginal
   mode dapat memakai populasi berbeda dari pasangan; jangan menurunkan
   delta berpasangan dengan mengurangkan mean marginal tersebut.
6. Laporkan null/unknown/NE beserta alasan dan denominator. Jangan mengisi
   missing dengan nol, memilih repetisi terbaik, menyebut NE sebagai p>0,05,
   atau menyimpulkan ekuivalensi/noninferiority dari bukti yang tidak cukup.

Statistik implementasi, kualitas, retrieval, reliability, latensi dan biaya
memiliki denominator serta applicability berbeda. Bedakan seluruh actual
attempt, estimasi imputasi biaya, dan endpoint amendemen posisi 1887;
rasio OpenAI tidak mewakili seluruh biaya RAG. ICC menilai agreement
instrumen, bukan efektivitas metode atau validasi manusia independen.

Untuk assignment analisis baru, tetapkan pertanyaan, estimand, desain,
dependensi, asumsi, multiplicity, missing policy, metode dan lingkungan
sebelum menghitung. Ikuti keputusan protokol; perubahan pasca-freeze harus
terpisah dan transparan. Jangan memasang stack upstream, menjalankan ulang
eksperimen, atau menulis hasil baru dalam assignment penulisan DOC-01.
