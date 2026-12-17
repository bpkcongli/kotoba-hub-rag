# EXP-03: amendemen kontrol pengeluaran per batch

> Pembaruan 17 Desember 2026: setelah batch 1, peneliti menyetujui seluruh
> batch dengan batas OpenAI USD5 per batch dan USD20 kumulatif, termasuk biaya
> batch 1. Persetujuan finansial terpisah dari instruksi eksekusi tiap batch.
> [Keputusan terbaru](EXP-03-cohort-budget-approval.md) melengkapi riwayat
> amendemen 16 Desember berikut; paket frozen dan approval batch 1 tetap utuh.

Tanggal: 16 Desember 2026. Status: **DISETUJUI SEBELUM MAIN, DIIMPLEMENTASIKAN
PADA POLICY V2**. Nama berkas mempertahankan path usulan awal.

Peneliti menyetujui batas **OpenAI USD5 untuk batch 1**, mencabut sementara hard
cap total cohort USD20, dan akan mempertimbangkan hard cap baru setelah meninjau
batch pertama. Batch 2-24 belum memiliki anggaran. [Keputusan verbatim dan hash
plan](../../research/experiments/exp-03-preparation-20261216/budget-amendment-20261216.json)
diikat pada financial input v2 dan approval batch 1. Keputusan ini tidak memberi
izin inferensi pada sesi persiapan.

Peneliti menjelaskan bahwa pagu USD20 belum diyakini memadai. Tujuan pembagian
batch adalah memantau biaya inferensi OpenAI yang sudah terpakai dan memutuskan
kelanjutan secara bertahap. Klarifikasi ini dicatat sebelum ada operasi main.

## Perilaku yang tersedia

CLI menjalankan satu batch berisi 100 operasi HTTP, lalu berhenti. Tidak ada loop
otomatis ke batch berikutnya. Laporan biaya tersimpan sesudah perintah batch
menghasilkan receipt, termasuk batch yang berhenti sebagian. Laporan dapat
dibaca ulang melalui `cost-report` tanpa inferensi.

Laporan memuat biaya per batch dan kumulatif dari actual recorded attempts,
token input/output/cached, coverage usage/harga, subtotal diketahui, serta
failure/timeout dan operasi yang belum pasti. Replay identik dihitung sekali;
attempt tambahan tetap masuk. Biaya dihitung dengan harga frozen atau biaya
provider yang tercatat. Nilai ini dibedakan dari settlement invoice/dashboard,
yang belum tersedia. HF/judge/hosting dicatat terpisah dari endpoint OpenAI.

Guard v1 mengikuti EXP-02: USD20 all-inclusive dan seluruh reservasi terus
ditahan. Perilaku historis itu digantikan pada v2 sesuai keputusan peneliti.
USD206.3208 pada proyeksi persiapan adalah jumlah seluruh bound konservatif
OpenAI, bukan prediksi tagihan atau syarat admission batch 1 pada v2.

## Kebijakan Pengganti

1. Sebelum suatu batch, operator menetapkan batas pengeluaran OpenAI dalam USD
   untuk batch tersebut. Batch pertama ditetapkan USD5; jangan menebak nilai lain
   dari saldo kredit HF atau membagi USD20 dengan jumlah operasi.
2. Consumer memeriksa biaya yang sudah direkonsiliasi ditambah batas konservatif
   request berikutnya terhadap pagu batch. Hanya request berikutnya yang perlu
   dicadangkan; sesudah terminal dan accounting lengkap, reservasi digantikan
   oleh biaya tercatat. Bila sisa pagu tidak cukup, berhenti walaupun belum 100
   operasi. Pagu ini membatasi biaya menurut sumber accounting yang diterima;
   jangan mengklaim hard cap settlement provider yang belum terbukti.
3. Sesudah batch, berhenti dan tampilkan biaya OpenAI per batch serta kumulatif,
   usage/coverage dan status operasi. Keputusan melanjutkan, menghentikan, atau
   menentukan pagu batch berikutnya dilakukan operator. Tidak ada pembelian
   credits, kenaikan batas otomatis, atau pengiriman batch berikutnya otomatis.
4. Bila accounting/outcome unknown, tahan kelanjutan sampai ada rekonsiliasi yang
   dapat diaudit. Jangan menganggap unknown sebagai nol atau mengirim ulang
   operasi yang sudah dimulai. Dashboard dipakai sebagai bukti tambahan dengan
   periode dan keterlambatan pembaruan yang dicatat.
5. Batas OpenAI per batch tidak otomatis membatasi HF/judge/hosting. Tentukan
   kebijakan pengeluaran tambahan tersebut secara eksplisit; saldo HF USD5
   tetap bukan spending limit dan judge tetap Pro included-only tanpa purchased
   credits. Hindari menyebut laporan OpenAI sebagai total seluruh biaya RAG.

Amendemen ini mengubah ketetapan USD20 all-inclusive dan reservasi yang tidak
dilepas. Keputusan peneliti mencabut USD20 sementara dan menetapkan USD5 untuk
OpenAI batch 1; biaya lain tetap terpisah dan batasnya belum diketahui. Policy
`exp-03-main-policy-v2`, hash source tooling dan bukti keputusan diikat pada
preparation sebelum main. Paket frozen lama dipertahankan sebagai riwayat; jangan mengubah
hasil, source atau hash historis untuk menyembunyikan amendemen.

Jadwal, 24 batch x 100 operasi, denominator 1800 parent, model/prompt/parameter,
urutan, mode, threshold, retry nol dan larangan replacement tetap menjadi dasar
penelitian. Penghentian karena biaya mempertahankan seluruh slot tersisa sebagai
NOT_EXECUTED. Tidak ada inferensi dalam penyusunan usulan ini.

## Kelanjutan Setelah Batch 1

- Tinjau biaya OpenAI tercatat, cumulative spend, coverage dan status batch 1.
- Sebelum batch 2, tetapkan batas baru dan keputusan hard cap total bila
  diperlukan. Jika hard cap baru mencakup biaya selain OpenAI, definisikan
  cakupan serta bukti accounting yang diperlukan; jangan mengasumsikan USD20
  atau otomatis mengulang USD5.

Consumer v2 sudah diimplementasikan dan diuji dengan fixture, termasuk penolakan
batch 2 tanpa approval, penghentian sebelum 100 operasi, unknown-cost hold,
crash/resume dan cap OpenAI kumulatif pada approval lanjutan sintetis. Panduan
perilaku aktif ada pada [persiapan EXP-03](EXP-03-preparation.md).
