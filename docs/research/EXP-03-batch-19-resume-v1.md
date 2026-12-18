# EXP-03: batch 19 selesai sampai posisi 1900

Tanggal: 18 Desember 2026. Task: EXP-03. Peneliti meminta
"Oke, tolong lanjutkan batch 19 mulai dari posisi 1887 hingga selesai".
Kelanjutan ini menjalankan satu retry sekunder posisi 1887, kemudian 13 operasi
primer posisi 1888-1900. Seluruh 14 eksekusi menghasilkan
`DOMAIN_VALID_SUCCESS`, dengan satu attempt OpenAI HTTP 200 per eksekusi.
Tidak ada HTTP 503 baru pada segmen ini.

## Hasil dan checkpoint

Runner mulai pada 13:11:15 WIB dan selesai pada 13:12:24 WIB. Receipt mencatat
`batchComplete=true`, `next=COMPLETE` dan checkpoint primer 1900. Batch 19
mencakup 100 posisi primer, 1801-1900, dengan 101 pengiriman HTTP setelah
memasukkan retry sekunder 1887.

| Cakupan primer | Selesai | Sukses domain | FAILED | TIMEOUT | Belum dijalankan |
| --- | --- | --- | --- | --- | --- |
| Batch 19 | 100 | 98 | 2 | 0 | 0 |
| Kumulatif | 1900 | 1842 | 57 | 1 | 500 |

Inventori penelitian tetap 2400 operasi dan 1800 parent. Status parent
kumulatif adalah 1365 sukses domain, 57 FAILED, satu TIMEOUT, serta 377 belum
dijalankan. Dua child operation onboarding tetap dihitung sebagai satu parent.
Angka keberhasilan di sini menunjukkan hasil validasi layanan, belum merupakan
penilaian kualitas semantik atau validasi manusia.

Hasil primer posisi 1887 tetap FAILED dengan biaya OpenAI `null`, sesuai
attempt awal yang menerima HTTP 503. Seluruh hasil primer sampai posisi 1887
identik dengan arsip sebelum kelanjutan. Posisi 1832 tetap FAILED karena
`POST_VALIDATION_FAILED`. Retry sukses 1887 memiliki request UUID baru
`780abb88-e44d-56e1-a2b1-2add181b2269`, dibanding request awal
`8872fed0-bba1-43dc-89e5-2a357a9cc88d`, dan diberi peran
`SECONDARY_POST_RETRY_NOT_PRIMARY_REPLACEMENT`. Retry historis posisi 229 juga
tetap utuh. Ada dua retry sekunder dalam inventori kumulatif.

## Biaya dan batas anggaran

| Cakupan OpenAI | Subtotal tarif yang diketahui (USD) | Total |
| --- | --- | --- |
| Segmen lanjutan, 14 attempt | 0.0911155 | 0.0911155 |
| Batch 19, 101 attempt | 0.50019225 | null |
| Kumulatif main, 1901 attempt | 11.12522136 | null |

Biaya retry 1887 yang diketahui adalah USD0.0019784. Total batch tetap `null`
karena biaya attempt awal 1887 belum diketahui. Total kumulatif memiliki tiga
komponen unknown: original dan retry historis 229, serta original 1887.
Keberhasilan retry baru tidak menetapkan biaya attempt sebelumnya. Seluruh
diagnostik berada di arsip terpisah dan dikecualikan dari accounting main.

Guard meneruskan pengeluaran batch 19 sebelumnya, tanpa membuka cap baru.
Setelah kelanjutan, known cost guard batch adalah 500222 micro-USD dan
reservasinya 128512 micro-USD. Komitmen admission batch menjadi USD0.628734,
di bawah cap USD5. Known cost guard kumulatif adalah 11125923 micro-USD,
dengan reservasi historis tetap 291746 micro-USD. Komitmen kumulatif menjadi
USD11.417669, di bawah cap USD20. Guard membulatkan biaya per operasi ke atas;
nilainya berbeda dari penjumlahan tarif desimal dalam tabel.

Angka OpenAI merupakan estimasi tarif dari usage, bukan konfirmasi settlement
invoice. Biaya HF, hosting dan komponen lain yang belum tersedia tetap `null`.
Segmen ini mencatat 14 attempt OpenAI dan 16 attempt HF; reporter dan verifier
tidak mengirim inference.

## Pelaksanaan dan preservasi

Kelanjutan menafsirkan instruksi peneliti sebagai izin satu retry 1887 dan
melanjutkan 13 posisi tersisa dengan reservasi unknown lama tetap ditahan.
Decision dan manifest merekam cakupan tersebut. Consumer baru berada di
`tools/exp-03-batch-19-resume-v1/`; ledger aktif berada di
`artifacts/exp-03/exp-03-main-v1-batch-19-resume-v1/`.

Consumer memverifikasi receipt HOLD, journal, laporan, dan approval anggaran
batch 19 sebelum pengiriman. BEGIN durable mendahului setiap HTTP; lock
eksekusi menolak pengiriman ulang. Provider/schema retry nol, concurrency satu,
timeout OpenAI 60000 ms, dan deadline operasi 120000 ms tetap berlaku. Unknown
baru, outcome remote yang tidak pasti, atau retry yang gagal memicu HOLD.

Model, input generator, instructions, schema, parameter, corpus/index,
retrieval/router, dan validator tetap mengikuti konfigurasi terdahulu. Input
generator retry sama dengan attempt awal; executionId dan attemptId observasi
baru dicatat terpisah. Dibanding batch 19 awal, snapshot konfigurasi efektif
hanya mengganti direktori observasi. Amendemen timeout 60 detik sebelumnya
tetap bagian provenance; kelanjutan ini tidak membuktikan efek kausal timeout.

Arsip HOLD awal dan diagnostik 1887 dipertahankan. Dua persiapan offline yang
belum melakukan inference disimpan sebagai
`batch-19-resume-v1-precheck-20261218/` dan
`batch-19-resume-v1-precheck-02-20261218/`. Log tersebut merekam kegagalan
typecheck/inference tipe laporan dan fixture tes sebelum diperbaiki.
Perbaikan reporter menggabungkan inventory execution beserta calls lintas
segmen agar ringkasan batch dapat diterbitkan. Source final dan seluruh hasil
pemeriksaan akhir disimpan pada arsip kelanjutan.

## Verifikasi dan bukti

Seluruh 18 tes lulus: lima state, empat konfigurasi live, satu regresi
accounting lintas segmen, enam journal, satu integrasi korelasi request retry,
dan satu HTTP transport. Typecheck strict, lint, dan format lulus pada
Node 24.22.3. Reviewer agent melakukan review read-only dan tidak menyisakan
temuan setelah perbaikan reporter serta fixture UUID. Ini bukan validasi
manusia independen.

Preflight dan postflight menghasilkan readiness HTTP 200, index DENSE 394
point yang identik, serta 583 binding frozen yang cocok. Finalizer memeriksa
3592 binding terlindungi, 14 trace valid, preservasi hasil historis dan retry,
akuntansi desimal, saldo guard, serta tidak adanya eksekusi yang belum
direkonsiliasi. Execute, report, postflight dan finalizer exit 0.

Arsip utama: `research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/`.

- [Receipt selesai](../../research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/batch-receipt.json).
- [Ringkasan](../../research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/summary.json).
- [Retry 1887](../../research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/retry-results.json).
- [Laporan dan accounting](../../research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/report.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/verification.json).
- [Manifest bukti](../../research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218/evidence-manifest.json).

Batch 19 selesai; EXP-03 masih berjalan dengan 500 operasi primer tersisa.
Batch 20, judge, review manusia dan analisis akhir belum dijalankan dalam
cakupan ini. CLI frozen lama tetap menunjukkan checkpoint historis 229;
checkpoint gabungan terbaru berasal dari laporan kelanjutan ini.
