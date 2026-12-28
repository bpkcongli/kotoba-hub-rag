---
name: experimental-design
description: Jelaskan dan audit desain, kontrol, variabel, unit, pengulangan, randomisasi, dan confounding pada metode penelitian. Untuk DOC-01 dokumentasikan desain aktual; perancangan eksperimen berikutnya hanya dalam scope yang ditugaskan.
license: MIT
metadata:
  upstream: K-Dense-AI/scientific-agent-skills
  upstream-commit: cf1d86a151032053f89089b79f24642240b754cb
---

# Desain dan pelaporan metode eksperimen

Adaptasi terbatas dari panduan perancangan sebelum pengumpulan data;
lihat [provenance](PROVENANCE.md). Untuk laporan penelitian yang sudah
selesai, gunakan prinsipnya untuk menjelaskan desain aktual dan batasnya.

1. Kaitkan pertanyaan penelitian dengan variabel perlakuan, pembanding,
   outcome, kontrol bersama, sistem/populasi sasaran, serta batas generalisasi.
   Bedakan implementasi sistem dari pengujian efektivitas metode.
2. Identifikasi unit kasus, parent, child operation, actual attempt, dan
   repetition. Untuk KotobaHub: 24 kasus pilot terpisah, 120 kasus main,
   tiga mode, dan lima repetisi main = 1800 scheduled parent/2400 child.
   Actual executions/retry dilaporkan terpisah, bukan tambahan sampel kasus.
3. Jelaskan pemisahan pilot-main, dataset/qrels, kontrol generator/prompt/schema,
   corpus/index, initial retrieval, validator, context cap, dan parameter
   sesuai manifest. Perbedaan stage/router/reranker adalah perlakuan eksplisit.
4. Telusuri urutan eksekusi, seed, balancing, cache/warmup, concurrency,
   freeze, dan amendemen dari bukti. Jangan menyebut prosedur randomized
   atau blinded hanya karena pernah direncanakan atau dinyatakan self-report.
5. Periksa pseudoreplikasi, dependensi lesson/family, provider/order effects,
   perubahan konfigurasi, seleksi failure, dan evaluator. Jelaskan pengaruhnya
   pada identifikasi efek dan validitas; analisis tidak memperbaiki desain
   yang confounded hanya dengan menambah uji atau bootstrap.

Bab III mengikuti outline DOC-01 yang disetujui: jenis penelitian dan
tahapan penelitian. Rincian dapat dijelaskan dalam subbab tersebut dan
dirujuk ke lampiran tanpa menambah heading yang belum diminta. Bedakan
prosedur yang dibekukan sebelum main, pelaksanaan aktual, dan penyimpangan.

Jangan merancang ulang dataset, sample size, hipotesis, threshold, kontrol,
atau analisis secara retrospektif. Saran desain yang lebih kuat adalah
rencana penelitian berikutnya, bukan tindakan yang telah dilakukan.
Tidak perlu menjalankan skrip DOE/randomisasi upstream atau memasang
environment untuk pelaporan. Assignment skill tidak mengotorisasi paid run.
