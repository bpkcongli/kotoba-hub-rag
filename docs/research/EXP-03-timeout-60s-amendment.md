# EXP-03: amendemen timeout OpenAI menjadi 60 detik

> Pembaruan terbaru 18 Desember 2026: [kelanjutan posisi 230-300 selesai](EXP-03-batch-03-continuation.md)
> dengan timeout OpenAI 60 detik: 67 sukses domain, empat gagal, tanpa timeout
> atau retry baru. Batch 3 gabungan: 91 sukses, delapan gagal dan satu timeout.
> Checkpoint gabungan 300; CLI frozen tetap pada checkpoint historis 229.
> Subtotal OpenAI main diketahui USD1,63161777; total tetap `null` karena dua
> biaya timeout lama unknown, dengan reservasi USD0,163234 tetap ditahan.
> Instruksi melanjutkan posisi 230 menerima retensi kedua reservasi untuk
> admission; hasil lama tidak diubah. Uraian HOLD di bawah adalah riwayat.
> Batch 4 belum dijalankan.

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **konfigurasi v2 disiapkan;
kelanjutan tetap HOLD finansial**. Amendemen:
`exp-03-main-v1-timeout-60s-v2`.

Peneliti memberi instruksi: "Tolong amandemen kembali, tingkatkan timeout ke
60 detik" setelah original posisi 229 dan satu retry operasional sama-sama
timeout pada batas 30 detik. Instruksi ini menyetujui perubahan timeout.

## Konfigurasi yang berlaku

Konfigurasi OpenAI pada factory baru menetapkan `OPENAI_TIMEOUT_MS=60000`,
menggantikan 30000 ms pada konfigurasi frozen dan segmen retry v1. Nilai
ditetapkan eksplisit oleh komposisi v2, sehingga nilai 30 detik pada lingkungan
lama tidak mengalahkan amendemen. Cakupan saat ini adalah sisa batch 3,
posisi 230-300, untuk semua mode serta operasi OpenAI, termasuk normalisasi.

Deadline total operasi tetap 120000 ms, concurrency satu dan retry internal
provider/schema nol. Timeout HF, model, endpoint, prompt/schema, token cap,
corpus/index, retrieval/router serta validator tetap sesuai baseline frozen.
Adapter tetap membatasi call dengan sisa deadline operasi: timeout 60 detik
tidak memperpanjang deadline total jika tahap sebelumnya sudah memakai waktu.

Factory berada di `tools/exp-03-timeout-v2/live.ts`. Observation directory v2
adalah `artifacts/exp-03/exp-03-main-v1-timeout-60s-v2/ledger`, terpisah dari
hasil awal dan segmen retry 30 detik. Verifikasi konfigurasi hanya mengizinkan
perbedaan `openAi.timeoutMs` dan `app.observationDirectory`. Perbedaan lain
ditolak sebelum aplikasi dapat dibuat. `.env`, default service dan source
yang sudah terikat freeze tidak ditulis ulang.

## Retry, accounting dan checkpoint

Perubahan timeout **tidak mereset jatah retry**. Posisi 229 sudah menggunakan
satu retry operasional; sisanya nol. Hasil primer tetap TIMEOUT dan hasil
retry v1 tetap TIMEOUT. Amendemen ini tidak mengirim attempt tambahan pada
posisi tersebut atau menganggapnya sukses.

Original dan retry memiliki biaya OpenAI unknown; keduanya tetap `null`.
Reservasi 81617 micro-USD untuk masing-masing attempt tetap ditahan,
total **163234 micro-USD (USD0,163234)**. Cap OpenAI tetap USD5 per batch
dan USD20 kumulatif main. Subtotal guard ditambah reservasi yang ditahan
tetap USD0,257750 untuk batch 3 dan USD1,114099 kumulatif, bukan total aktual.
Subtotal usage/harga yang diketahui tetap USD0,0945058 dan USD0,95077999.

Pengecualian finansial sebelumnya hanya mencakup charge original229.
Charge unknown retry belum direkonsiliasi dan tetap menghasilkan
`NEW_UNKNOWN_OPENAI_CHARGE`. Perubahan timeout tidak melepaskan reservasi
atau memperluas pengecualian tersebut. Karena itu `paidDispatchReady=false`;
persiapan ini tidak mengirim inferensi dan tidak mengklaim batch selesai.

Checkpoint primer tetap 229/2400 operasi: 220 sukses domain, delapan gagal,
satu timeout. Sisa batch 3 tetap 71 operasi pada posisi 230-300.
Aturan satu retry per timeout baru yang telah disetujui tetap menjadi batas;
consumer kelanjutan harus membawa histori retry dan seluruh reservasi,
serta memverifikasi kelayakan finansial sebelum dispatch.

## Provenance dan batas analisis

Manifest v2 mengikat keputusan peneliti, konfigurasi aktual, source baru,
plan, checkpoint, persetujuan anggaran, serta inventori main dan segmen v1.
Artefak hasil, journal, ledger dan manifest terdahulu dipertahankan.
Tidak ada normalisasi timeout ketika memverifikasi hasil historis.

Ini perubahan parameter setelah freeze berdasarkan timeout yang diamati pada
main. Pengukuran sesudah aktivasi 60 detik harus diberi label versi v2;
latency/reliabilitasnya tidak boleh diklaim memakai timeout yang sama dengan
batch 1-2 dan awal batch 3. Hasil gagal lama tetap di denominator. Efektivitas
timeout 60 detik belum diukur karena belum ada panggilan provider pada versi ini.

Dokumen ini menjadi overlay PRD bagian protokol, arsitektur komposisi dan
status task EXP-03. Ketiga dokumen root tersebut terikat hash freeze, sehingga
tidak ditulis ulang untuk mengubah bukti historis. EXP-03 tetap IN_PROGRESS;
judge, review manusia dan analisis akhir belum dijalankan.

## Verifikasi dan penggunaan

Empat tes offline memeriksa konfigurasi aktual 60000 ms, baseline aktual
tetap 30000 ms, isolasi ledger dan penolakan perubahan parameter lain.
Typecheck strict, lint dan format check tooling v2 lulus. Persiapan dan
verifikasi manifest memblokir jaringan provider dan tidak membuka aplikasi
untuk inference. Pemeriksaan ini bukan live preflight indeks/readiness.

Perintah verifikasi konfigurasi dan binding:

```sh
node --import tsx tools/exp-03-timeout-v2/cli.ts verify
```

CLI v2 hanya menyediakan `prepare` dan `verify`, sesuai cakupan amendemen
konfigurasi. CLI frozen dan consumer retry v1 tetap memakai timeout historis
30 detik; menjalankannya tidak akan mengaktifkan 60 detik. Runner kelanjutan
harus memakai factory v2 serta menyelesaikan hold finansial yang masih ada.

## Bukti

- [Keputusan](../../research/experiments/exp-03-main-v1/timeout-60s-amendment-20261218/decision.json).
- [Konfigurasi aktual](../../research/experiments/exp-03-main-v1/timeout-60s-amendment-20261218/server-config.json).
- [Manifest dan binding](../../research/experiments/exp-03-main-v1/timeout-60s-amendment-20261218/manifest.json).
- [Verifikasi](../../research/experiments/exp-03-main-v1/timeout-60s-amendment-20261218/verification.json).
- [Hasil command](../../research/experiments/exp-03-main-v1/timeout-60s-amendment-20261218/command-results.json).
- [Riwayat retry 30 detik](EXP-03-batch-03-amendment.md).
