# EXP-03: imputasi biaya OpenAI historis

Tanggal: 18 Desember 2026. Task: EXP-03. Versi biaya: `exp-03-cost-imputation-v1`.

Atas instruksi pengguna, total biaya analisis OpenAI kini diestimasi sebesar
USD14.302339702814. Known subtotal USD14.21979872 ditambah imputasi USD0.082540982814.
Seluruh 2.405 panggilan tetap dihitung, termasuk attempt asli dan retry.

Untuk posisi 229 batch 3, biaya attempt terakhir yang sukses adalah
USD0.0383105, berdasarkan tarif dan usage pada retry primer revisi.
Angka ini dipakai untuk masing-masing dari dua attempt historis yang biayanya
unknown. Biaya retry sukses itu sendiri sudah ada dalam known subtotal dan
tetap dihitung satu kali. Penggantian kedua nilai unknown merupakan estimasi
biaya attempt lama, bukan pengukuran ulang usage.

Posisi 1887 berada di batch 19, urutan ke-87. Satu biaya unknown pada attempt
aslinya memakai mean USD0.005919982814 per panggilan: USD14.21979872 / 2402
panggilan OpenAI ONLINE yang biayanya diketahui. Populasi mencakup semua
operasi dan retry dengan biaya tersedia; nilai unknown dan hasil imputasi
tidak masuk perhitungan mean. Mean dibulatkan ke 12 desimal USD dengan
ROUND_HALF_EVEN. Ini mean per panggilan, bukan per komponen tarif atau parent.

`summary.json.openaiCost.totalUsd` adalah total estimasi setelah imputasi,
dengan status `ESTIMATED_WITH_IMPUTATION`. `recordedOpenaiCost` mempertahankan
total null dan tiga biaya unknown pada data sumber. Usage/token tidak diisi
dengan data sintetis. Biaya HF tetap unknown dan tidak termasuk estimasi ini.
Reservasi serta guard budget historis tetap sesuai receipt saat eksekusi.

Ini perubahan analisis biaya setelah main berdasarkan keputusan pengguna.
Nilai imputasi tidak menyatakan tagihan provider telah direkonsiliasi.
Hasil primer revisi tetap 2.333 sukses/67 POST_VALIDATION_FAILED operasi dan
1.733 sukses/67 FAILED parent. Manifest frozen serta arsip sebelumnya tetap
menjadi bukti historis; dokumen ini menjadi tambahan metode analisis biaya.

Verifikasi offline mencocokkan seluruh hash sumber, memastikan tepat tiga
attempt unknown diberi estimasi, memakai biaya terbaru pada posisi 229,
menghitung ulang total dari seluruh call tanpa duplikasi, serta memastikan
mean mengecualikan nilai imputasi. Tidak ada panggilan provider baru.

- [Ringkasan biaya setelah imputasi](../../research/experiments/exp-03-main-v1/cost-imputation-v1-20261218/summary.json).
- [Keputusan dan metode](../../research/experiments/exp-03-main-v1/cost-imputation-v1-20261218/decision.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/cost-imputation-v1-20261218/verification.json).
- [Primer revisi dan biaya sumber](EXP-03-primary-retry-v1.md).
