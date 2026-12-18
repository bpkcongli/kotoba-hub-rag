# EXP-03: amendemen hasil primer setelah retry teknis

Tanggal: 18 Desember 2026. Task: EXP-03. Versi analisis:
`exp-03-amended-primary-v1`.

Pengguna meminta enam TIMEOUT dijalankan ulang dan hasil baru dicatat sebagai
primer. Setelah ditemukan tiga FAILED teknis lain, pengguna mengizinkan satu
retry baru untuk masing-masing operasi tersebut. Scope berjumlah sembilan
operasi; setiap hasil terminal baru dipilih tanpa syarat sukses. Tidak ada
izin retry lanjutan bila hasil baru kembali gagal atau timeout.

| Posisi global | Batch asal | Case | Mode | Operasi | Repetisi | Hasil asli |
| --- | --- | --- | --- | --- | --- | --- |
| 201 | 3 | main-084 | ADAPTIVE | recommend | 1 | FAILED / INFERENCE_FAILED |
| 229 | 3 | main-031 | LLM_ONLY | generate | 1 | TIMEOUT |
| 247 | 3 | main-040 | LLM_ONLY | generate | 1 | FAILED / PROVIDER_FAILED |
| 1887 | 19 | main-100 | SINGLE_STAGE | recommend | 4 | FAILED / PROVIDER_FAILED |
| 2171 | 22 | main-062 | SINGLE_STAGE | evaluate | 5 | TIMEOUT |
| 2177 | 22 | main-099 | SINGLE_STAGE | normalize | 5 | TIMEOUT |
| 2247 | 23 | main-108 | SINGLE_STAGE | normalize | 5 | TIMEOUT |
| 2248 | 23 | main-108 | SINGLE_STAGE | recommend | 5 | TIMEOUT |
| 2250 | 23 | main-108 | ADAPTIVE | recommend | 5 | TIMEOUT |

Keputusan ini mengubah aturan pemilihan primer setelah hasil main diketahui.
Analisis revisi harus disebut sebagai amendemen pasca-main, dengan analisis
first-attempt asli tetap tersedia untuk perbandingan. Jumlah sampel tetap
120 case, lima repetisi, tiga mode: 1.800 parent dan 2.400 suboperasi.
Retry tidak menambah sampel. Eksekusi dilakukan pada waktu berbeda sehingga
perubahan hasil tidak membuktikan efek kausal konfigurasi atau metode.

Arsip batch 24 dan batch sebelumnya tetap utuh. Ekspor baru menyimpan
`originalPrimary`, `primary`, `primarySelections`, dan
`historicalSecondaryRetries`. `scheduledRequestId` mengacu request asli,
sedangkan `requestId` mengacu attempt yang dipilih. Parent ID tetap.
Retry historis posisi 229 dan 1887 tetap disimpan beserta biaya masing-masing.

Kategori FAILED pada laporan revisi dibatasi pada `POST_VALIDATION_FAILED`.
Jika hasil baru mengandung FAILED teknis lain, laporan memakai
`TECHNICAL_ERROR`, tetap non-success dan mempertahankan `serviceOutcome=FAILED`,
kode error serta respons asli. TIMEOUT dan UNKNOWN tetap kategori tersendiri.
Penghitungan reliabilitas harus mencakup semua kategori non-success tersebut.

Pipeline, prompt, validator, model, corpus, DENSE index, threshold dan budget
frozen tidak diubah. Timeout efektif mengikuti batch 4-24: OpenAI 60 detik,
HF query 15 detik, deadline operasi 120 detik. Posisi 229 awalnya memakai
OpenAI 30 detik; perbedaan ini tetap bagian provenance. Provider/schema retry
internal nol, concurrency satu, request ID baru dan jurnal BEGIN ditulis
sebelum pengiriman. BEGIN tanpa terminal atau biaya OpenAI baru unknown
menghasilkan HOLD tanpa pengiriman ulang.

Seluruh panggilan asli dan retry masuk inventori biaya sekali. Batas OpenAI
tetap USD5 per batch asal dan USD20 cohort, ditambah pengaman USD5 untuk
segmen retry ini. Commitment historis USD14.401786 mencakup known guard
14.110040 dan reservasi unknown 0.291746. Tiga biaya OpenAI historis unknown
serta biaya HF unknown tetap null. Pergantian hasil primer tidak menghapus
biaya attempt yang digantikan.

Sembilan retry selesai pada 18 Desember 2026, pukul 15:29:08 WIB.
Kesembilannya menghasilkan `DOMAIN_VALID_SUCCESS`; hasil baru dipilih sebagai
primer revisi sesuai keputusan. Posisi 229 dan 1887 kini memiliki dua retry
operasional sepanjang riwayat, dengan satu retry baru pada segmen ini.

| Cakupan | Sukses domain asli | FAILED asli | TIMEOUT asli | Sukses domain revisi | FAILED revisi | TIMEOUT revisi |
| --- | --- | --- | --- | --- | --- | --- |
| 2.400 operasi | 2.324 | 70 | 6 | 2.333 | 67 | 0 |
| 1.800 parent | 1.725 | 70 | 5 | 1.733 | 67 | 0 |

Seluruh 67 FAILED revisi berkode `POST_VALIDATION_FAILED`. Tidak ada
`TECHNICAL_ERROR`, UNKNOWN atau operasi belum dijalankan pada view revisi.
Delapan parent diperbaiki oleh sembilan suboperasi; normalize dan recommend
main-108 SINGLE_STAGE repetisi 5 berasal dari parent yang sama.

Segmen ini mencatat sembilan call OpenAI dengan biaya berdasarkan tarif
USD0,11064055 dan tujuh call HF. Tidak ada provider/schema retry internal,
judge, atau retry tambahan di luar sembilan yang diotorisasi. Known subtotal
OpenAI seluruh riwayat menjadi USD14,21979872 untuk 2.405 call. Total aktual
tetap null karena tiga charge historis unknown. HF tetap unknown. Guard
keuangan membulatkan biaya ke atas per operasi: known cohort USD14,220684
ditambah reservasi historis USD0,291746 menghasilkan commitment USD14,512430,
di bawah pagu USD20. Batas USD5 masing-masing batch asal juga terpenuhi.

Verifikasi lulus: 33 tes perilaku offline, typecheck, lint, format, review
read-only oleh agent terpisah, sembilan trace valid, serta rekonsiliasi
inventori call tanpa duplikasi. Pemeriksaan request aktual membuktikan hash
jurnal cocok dan input ilmiah identik setelah kedua request ID dinormalisasi.
Preflight sebelum/sesudah eksekusi sama-sama memverifikasi 583 binding frozen,
index DENSE 394 point dan readiness 200 tanpa inferensi provider. Persiapan
awal yang gagal pemeriksaan format disimpan di subdirektori
`preparation-01-superseded`; belum ada paid dispatch pada persiapan tersebut.

Bukti utama:

- [Ringkasan primer revisi](../../research/experiments/exp-03-main-v1/primary-retry-v1-20261218/summary.json).
- [Ekspor lengkap, primer asli dan seluruh accounting](../../research/experiments/exp-03-main-v1/primary-retry-v1-20261218/report.json).
- [Riwayat pemilihan sembilan hasil](../../research/experiments/exp-03-main-v1/primary-retry-v1-20261218/selection-history.json).
- [Keputusan pengguna](../../research/experiments/exp-03-main-v1/primary-retry-v1-20261218/decision.json).
- [Rekonsiliasi dan verifikasi](../../research/experiments/exp-03-main-v1/primary-retry-v1-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/primary-retry-v1-20261218/evidence-manifest.json).

Judge, review manusia, ICC dan analisis statistik akhir tetap pekerjaan
terpisah; amendemen ini tidak menutup seluruh EXP-03. Review agent dan
validator layanan tidak menggantikan validasi manusia atas kualitas jawaban.
