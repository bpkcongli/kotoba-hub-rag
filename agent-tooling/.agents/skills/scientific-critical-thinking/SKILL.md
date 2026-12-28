---
name: scientific-critical-thinking
description: Periksa kesesuaian klaim ilmiah dengan desain, kualitas bukti, bias, asumsi, dan batas generalisasi. Gunakan untuk pembahasan dan keterbatasan TA atau review argumen ilmiah; pertahankan protokol dan hasil frozen.
license: MIT
metadata:
  upstream: K-Dense-AI/scientific-agent-skills
  upstream-commit: cf1d86a151032053f89089b79f24642240b754cb
---

# Pemeriksaan kritis klaim ilmiah

Adaptasi lokal; lihat [provenance](PROVENANCE.md). Gunakan protokol dan
artefak aktual KotobaHub sebagai acuan untuk penelitian ini.

1. Tetapkan klaim yang diperiksa, sistem/populasi, pembanding, outcome, unit
   observasi dan unit analisis. Bedakan klaim implementasi, deskriptif,
   inferensial, dan kausal sebelum menilai kekuatan buktinya.
2. Temukan bukti aktual: hasil numerik, denominator, coverage/missing,
   ketidakpastian, versi instrumen, protokol frozen, dan amendemen. Bedakan
   "tidak dilaporkan", "tidak tersedia untuk diperiksa", dan "tidak dilakukan".
3. Periksa confounding, pemilihan subset, missing informatif, dependensi kasus,
   urutan/provider, kesetaraan kontrol, validitas konstruk, dan multiplicity.
   Repetisi, skor judge, atau kelulusan test tidak membuktikan independensi.
4. Periksa apakah interpretasi mempertahankan arah dan besar efek serta cakupan
   data. P-value tidak menyatakan probabilitas hipotesis; NE dan hasil tidak
   signifikan tidak membuktikan kesetaraan atau ketiadaan efek.
5. Hubungkan setiap keterbatasan dengan akibatnya bagi klaim. Pisahkan temuan,
   penjelasan alternatif, dugaan mekanisme, dan saran penelitian berikutnya.
   Jangan mengklaim manfaat belajar nyata dari profil sintetis/offline.

Untuk review, berikan lokasi klaim, bukti yang tersedia, masalah konkret,
dampak, tingkat kepastian, dan koreksi narasi yang proporsional. Pertahankan
hasil negatif serta batas generalisasi meskipun berlawanan dengan hipotesis.
Jangan menjadikan checklist atau skor model sebagai validasi ilmiah.
Kerangka klinis GRADE/RoB tidak wajib diterapkan pada eksperimen perangkat
lunak; gunakan hanya bila memang sesuai pertanyaan dan jenis bukti.

Skill ini tidak mengotorisasi perubahan dataset, threshold, scoring, failure
policy, freeze, atau analisis. Usulan pemeriksaan empiris baru dikembalikan
ke agent utama/research-evaluator sesuai assignment. AI bukan validator
manusia independen; keputusan akhir tetap pada peneliti.
