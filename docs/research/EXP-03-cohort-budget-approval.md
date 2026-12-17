# EXP-03: persetujuan finansial seluruh batch

> Pembaruan terbaru 18 Desember 2026: [kelanjutan posisi 230-300 selesai](EXP-03-batch-03-continuation.md)
> dengan timeout OpenAI 60 detik: 67 sukses domain, empat gagal, tanpa timeout
> atau retry baru. Batch 3 gabungan: 91 sukses, delapan gagal dan satu timeout.
> Checkpoint gabungan 300; CLI frozen tetap pada checkpoint historis 229.
> Subtotal OpenAI main diketahui USD1,63161777; total tetap `null` karena dua
> biaya timeout lama unknown, dengan reservasi USD0,163234 tetap ditahan.
> Instruksi melanjutkan posisi 230 menerima retensi kedua reservasi untuk
> admission; hasil lama tidak diubah. Uraian HOLD di bawah adalah riwayat.
> Batch 4 belum dijalankan.

> Pembaruan 18 Desember 2026: [timeout v2 menjadi 60 detik](EXP-03-timeout-60s-amendment.md)
> atas instruksi peneliti. Perubahan konfigurasi tidak mengubah cap USD5/USD20,
> melepaskan reservasi USD0,163234, mereset retry atau merekonsiliasi dua biaya
> unknown. Belum ada dispatch v2; hold finansial tetap berlaku.

> Pembaruan 18 Desember 2026, setelah amendemen finansial disetujui:
> [satu retry posisi 229 kembali TIMEOUT](EXP-03-batch-03-amendment.md).
> Original dan retry memiliki biaya unknown; reservasi USD0,163234 ditahan.
> Subtotal OpenAI diketahui tetap USD0,95077999; total aktual tetap `null`.
> Guard kumulatif diketahui ditambah reservasi adalah USD1,114099, bukan
> biaya aktual. Cap USD5 per batch/USD20 kumulatif tetap; runner berhenti
> dengan `NEW_UNKNOWN_OPENAI_CHARGE` sebelum posisi 230.

> Pembaruan 18 Desember 2026, setelah batch 2: [batch 3 dijalankan sebagian](EXP-03-batch-03.md),
> lalu ditahan setelah 29 operasi karena `UNKNOWN_OPENAI_CHARGE` pada timeout.
> Subtotal OpenAI kumulatif yang diketahui USD0,95077999; total tetap `null`.
> Approval USD5 per batch dan USD20 kumulatif tidak menghapus hold accounting.

> Pembaruan 18 Desember 2026: [batch 2 sudah dijalankan](EXP-03-batch-02.md)
> atas instruksi terpisah peneliti. Biaya OpenAI kumulatif batch 1-2
> USD0,85627419; batas USD5 per batch dan USD20 kumulatif tetap berlaku.
> Uraian bertanggal 17 Desember berikut adalah riwayat admission sebelum batch 2.

Tanggal: 17 Desember 2026. Run: `exp-03-main-v1`.
Status: **seluruh batch disetujui secara finansial; batch 2 belum dijalankan**.

Peneliti meninjau biaya OpenAI batch 1 sebesar USD0,45105353 dan menyetujui
anggaran berikut:

- Batas OpenAI USD5 untuk masing-masing batch 1-24.
- Cap kumulatif OpenAI USD20, termasuk biaya batch 1 dan seluruh attempt berikutnya.
- Eksekusi tetap satu batch per instruksi, maksimal 100 operasi HTTP dalam urutan frozen.
- Tidak ada izin menjalankan batch dari keputusan finansial ini, loop otomatis,
  pembelian credits, atau kenaikan batas otomatis.

Konfirmasi peneliti: "Ya, cap total OpenAI USD20 dan USD5 per batch."
[Keputusan lengkap](../../research/experiments/exp-03-main-v1/budget-approval-20261217/decision.json)
memuat instruksi awal, konfirmasi dan hash plan yang sama dengan batch 1.

## Dasar perhitungan dan cakupan

Perkalian USD0,45105353 x 24 menghasilkan USD10,82528472. Ini proyeksi kasar
berdasarkan satu batch, bukan batas biaya atau jaminan seluruh cohort selesai
dengan jumlah tersebut. Komposisi operasi, panjang keluaran, usage cache dan
jalur retrieval dapat berbeda antar batch.

Sisa cap menurut biaya OpenAI desimal batch 1 adalah USD19,54894647. Consumer
memakai pembulatan ke atas per request; biaya batch 1 untuk guard adalah
USD0,451091 sehingga sisa menurut guard adalah USD19,548909. Sebelum setiap
request, biaya batch ditambah bound konservatif request berikutnya harus <= USD5,
dan biaya kumulatif cohort ditambah bound yang sama harus <= USD20. Guard dapat
berhenti sebelum 100 operasi atau sebelum seluruh 24 batch selesai.

Angka OpenAI menggunakan usage tercatat dan harga frozen, bukan settlement
invoice provider. HF, indexing, judge dan hosting tetap terpisah; USD20 ini
tidak mengembalikan pagu all-inclusive lama. Unknown tetap `null`, dan outcome
atau biaya OpenAI unknown menahan kelanjutan sampai direkonsiliasi. Kebijakan
judge Pro included-only tanpa purchased credits tetap berlaku.

## Admission dan resume

Approval baru untuk batch 2-24 sudah di-admit melalui `admitBatchBudget`, dengan
batas per batch USD5 dan cap cohort USD20. Seluruh 24 approval lulus verifikasi
plan, sumber keputusan, unit micro-USD dan batasnya. Approval batch 1 tidak
ditimpa: file historisnya tetap memiliki cap cohort `null`, sesuai keputusan
sebelum eksekusi pertama. Approval baru mulai berlaku pada batch 2 dan
menghitung pengeluaran batch 1 dari journal yang sama.

Policy, financial evidence awal, source tooling, plan, konfigurasi, journal,
receipt dan ledger batch 1 tetap identik. Penambahan approval tidak mengubah
policy hash yang terikat di HEADER journal. Tidak ada pembuatan ulang cohort,
replay, replacement, tuning atau perubahan model/parameter.

Parser budget v1 yang sudah diikat menerima tag status
`APPROVED_PRE_MAIN_NO_INFERENCE`. Keputusan baru mempertahankan tag mesin itu
untuk kompatibilitas, dengan `decisionPhase=AFTER_BATCH_1_BEFORE_BATCH_2`,
penjelasan status dan jumlah main selesai 100 yang eksplisit. Tag tersebut
bukan klaim bahwa keputusan ini dibuat sebelum batch 1.

## Verifikasi tanpa inferensi

- Checkpoint tetap 100 dimulai, 100 selesai, seluruhnya sukses domain; batch berikutnya 2.
- Live preflight batch 2: `READY_TO_DISPATCH`, batas batch 5000000 dan cohort 20000000 micro-USD.
- Paket frozen 583 binding, checksum tooling, konfigurasi dan indeks tetap cocok.
- Laporan biaya baru mencantumkan seluruh 24 approval dan cap kumulatif OpenAI USD20.
- Biaya OpenAI dan inventori call tetap sama dengan batch 1; tidak ada inferensi tambahan.

Laporan biaya otomatis pada command execute masih memiliki kendala writer lock
yang tercatat pada [hasil batch 1](EXP-03-batch-01.md). Setelah aplikasi eksekusi
ditutup, jalankan laporan biaya sebagai perintah terpisah; jangan mengulang
request eksperimen untuk memperbaiki laporan. Source yang sudah digunakan pada
cohort tidak diubah dalam pekerjaan admission ini.

## Bukti dan kelanjutan

- [Receipt admission batch 2-24](../../research/experiments/exp-03-main-v1/budget-approval-20261217/admission-receipts.json).
- [Preflight batch 2](../../research/experiments/exp-03-main-v1/budget-approval-20261217/preflight-batch-02.json).
- [Laporan biaya setelah approval](../../research/experiments/exp-03-main-v1/budget-approval-20261217/cost-report-after-approval.json).
- [Verifikasi approval dan integritas](../../research/experiments/exp-03-main-v1/budget-approval-20261217/verification.json).
- [Manifest checksum bukti](../../research/experiments/exp-03-main-v1/budget-approval-20261217/evidence-manifest.json).

Batch 2-24 tidak lagi memerlukan persetujuan finansial individual selama tetap
dalam batas yang disetujui. Masing-masing batch tetap menunggu instruksi
eksekusi dan preflight saat dijalankan. Pada akhir pekerjaan ini, 2300 operasi
berikutnya tetap `NOT_EXECUTED`; judge dan review manusia belum dijalankan.
