# Penutupan DS-02: dataset utama

Tanggal: 14 Desember 2026. Status: **DONE**, berdasarkan review seluruh 120 kasus dan persetujuan eksplisit peneliti atas family serta kuota/desain ekstrem.

Dataset yang diterima adalah `ds-02-main-v2`, subrevisi konten `v2-qrels-r1`. [Keputusan acceptance](../../research/datasets/ds-02-v2/acceptance-20261214/decision.json) mengikat hash dataset, review final, kuota dan jadwal review keluaran. [Review final](../../research/datasets/ds-02-v2/review.json) memuat 120 keputusan APPROVED beserta persetujuan ground truth, qrels dan split. Dataset tidak diubah pada penutupan ini.

## Pemenuhan acceptance

| Requirement DS-02 | Bukti |
| --- | --- |
| 120 kasus, sepuluh per sel tiga use case × empat complexity | Audit kuota dan schema pada verification.json; 160 operasi dengan dua child onboarding tetap memakai input tetap tanpa chaining. |
| Variasi N5/N4 dan locale | 60 N5/60 N4 serta 60 EN/60 ID; lima tiap level dan locale per sel. Kuota level disetujui sebelumnya, locale disahkan pada penutupan ini. |
| Review seluruh ground truth/qrels/split | 120 APPROVED; seluruh hash kasus cocok. Sebanyak 6.347 judgment, termasuk 75 koreksi pada 17 kasus, diterima melalui review peneliti. |
| Dedup dan overlap pilot | Audit terhadap DS-01 v1–v4 serta review split seluruh kasus diterima. Pemeriksaan otomatis tidak menggantikan review semantik manusia. |
| Keputusan family | Desain dengan 45 tuple family/11 kelompok lesson terhubung diterima peneliti; keterbatasan dependensi dipertahankan. |
| Desain ekstrem | Kasus ekstrem memakai input valid, nol expected rejection yang direncanakan. Failure aktual tetap dicatat dalam denominator yang sama. |
| Rencana review keluaran | Jadwal aktual terikat dataset: 360 parent/480 child pada 36 strata; seed/ID/repetition tetap. Belum ada keluaran main atau rating manusia dari jadwal ini. |
| Tidak memakai main untuk tuning | Tidak ada main run, paid inference, tuning atau perubahan parameter/corpus/index pada penutupan ini. |

## Keputusan family dan batas analisis

Peneliti menyetujui `family_dependence_decision` dengan alasan: "Belum ada urgensi untuk eksperimen dengan unit pedagogis independen." Dataset 120 kasus dipertahankan dengan family yang telah diaudit. Penerimaan ini tidak membuktikan bahwa 120 kasus merupakan 120 unit pedagogis independen, dan tidak menetapkan metode uji statistik baru. Rincian estimand, asumsi uji, serta penanganan dependensi dan batas generalisasi tetap harus dipraregistrasi pada EXP-02 sebelum hasil main diamati.

Komposisi lima repetition pada tiga mode tetap merencanakan 1.800 parent outcomes/2.400 operasi sebelum retry atau tambahan panggilan model. Delapan evidence tambahan di luar filter evaluate tetap menjadi catatan pedagogis di luar denominator retrieval; approval dataset tidak memperluas filter.

## Integritas dan verifikasi

Review 120 kasus sebelum persetujuan global, manifest, kuota dan bukti verifikasi sebelumnya diarsipkan pada `research/datasets/ds-02-v2/acceptance-20261214/`. Review final hanya mengubah keputusan tingkat dataset; catatan dan approval per kasus tetap identik. Hash `main.json` tetap `2c424e92063ffa27f8c4d9df9b38e0540b4f33a789711417a81b00532e3a67cd`.

Selisih binding `tools/ds-02-v2/qrels-revision.mjs` berasal tepat dari satu baris kosong yang hilang antar-import. Baris itu dikembalikan sehingga hash kembali sama persis dengan manifest historis, tanpa perubahan perilaku. Manifest acceptance kemudian mengikat checker terbaru, metadata kuota dan arsip acceptance secara eksplisit.

Checker memverifikasi rekonstruksi dataset/kartu, seluruh binding, kuota, 2.400 input internal/HTTP, sampling dan gate persetujuan. Test acceptance menolak persetujuan family/kuota/kasus yang belum lengkap, binding stale, serta klaim freeze/izin main dari penutupan DS-02. Hasil aktual tersedia pada [bukti penutupan](DS-02-closure-verification.json) dan [verification.json](../../research/datasets/ds-02-v2/verification.json). Checker v1 tetap mempunyai binding historis stale sesuai laporan sebelumnya; penutupan ini tidak memperbaiki atau menulis ulang bukti v1.

Artefak authoring seperti kartu, qrels-universes, evidence-map dan revisions mempertahankan status PROPOSAL/PENDING historis agar konten serta hash yang ditinjau tidak ditulis ulang. Otoritas penerimaan terbaru adalah review.json dan keputusan acceptance yang diikat manifest. Manifest mencatat qrels telah disetujui manusia; integrasi evaluator/runner main serta pembekuan konfigurasi tetap dikerjakan pada task berikutnya. Metrik retrieval final belum diaktifkan dan tidak ada skor hasil main.

## Handoff

REVIEW-01 memeriksa kesiapan akhir kontrak, mode, dataset, evaluator dan reproducibility. EXP-02 mengunci protokol, estimand/analisis, dataset/provider/config serta gate model revision sebelum main. Penutupan DS-02 tidak menyelesaikan kedua task itu, tidak mengubah default loader/runtime, dan tidak memberikan izin paid execution. Eksperimen utama tetap EXP-03 setelah seluruh prasyarat dan scope/budget disetujui.
