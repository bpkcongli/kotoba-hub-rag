# EXP-03: amendemen finansial dan retry batch 3

Tanggal: 18 Desember 2026. Task: EXP-03. Segmen berversi:
`exp-03-main-v1-financial-retry-v1`. Status:
**HOLD setelah satu retry posisi 229 kembali TIMEOUT**. Posisi 230-300 belum
dikirim; batch 3 tetap belum selesai.

Peneliti menyetujui [usulan finansial](EXP-03-batch-03-resume-decision.md)
dan menambahkan satu retry, dengan cakupan yang diklarifikasi "Keduanya":
posisi 229 yang sudah timeout dan timeout baru pada posisi 230-300.

## Aturan yang disetujui

Reservasi OpenAI awal posisi 229 sebesar 81617 micro-USD tetap ditahan.
Usage dan biaya aktual attempt tersebut tetap `null`; hasil pertamanya tetap
`TIMEOUT`. Hasil diagnostik terpisah tidak menjadi rekonsiliasi biaya atau
pengganti hasil primer.

Retry adalah pengulangan operasi REST lengkap dengan request ID baru dan
hubungan eksplisit ke posisi, request dan parent asal. Input ilmiah, model,
prompt/schema, corpus/retrieval dan timeout provider 30 detik tetap sama.
Deadline masing-masing operasi tetap 120 detik. Concurrency satu; retry
internal provider dan schema tetap nol. Pengulangan operasi dapat mengulang
retrieval serta menambah HF calls; seluruh attempt dicatat.

Maksimal satu retry diberikan untuk posisi 229 dan setiap timeout baru pada
posisi 230-300. Failure non-timeout tidak mendapat retry. Retry gagal/timeout
menghentikan eksekusi. Untuk timeout baru yang biayanya unknown, satu retry
diizinkan, lalu kelanjutan tetap HOLD jika biaya unknown baru masih ada,
termasuk ketika retry berhasil. Tidak ada pengecualian unknown baru secara
otomatis atau eksekusi batch 4.

Admission setiap request memakai subtotal guard diketahui ditambah seluruh
reservasi unknown yang ditahan dan bound request berikutnya. Batas tetap
USD5 per batch dan USD20 kumulatif main. Biaya retry ikut pada cap ini;
biaya diagnostik lama USD0,035311 tetap terpisah. Reservasi merupakan batas
admission konservatif, bukan biaya aktual atau konfirmasi settlement.

## Penyimpanan dan analisis

Source frozen `tools/exp-03/`, journal, ledger dan hasil awal tetap dipertahankan.
Consumer baru berada di `tools/exp-03-resume-v1/`. Journal dan ledger segmen
berada di `artifacts/exp-03/exp-03-main-v1-financial-retry-v1/`. Manifest segmen
mengikat 11 berkas tooling baru, inventori 1647 berkas main awal, plan,
policy lama, checkpoint journal dan approval anggaran.

Konfigurasi aktual segmen hanya berbeda pada lokasi observation directory.
Hash konfigurasi baru adalah
`65ff29d82e02b8d0756c5ffbd249ec5553fcd18291d303f09ac313ba4e4ccd03`;
normalisasi terbatas pada lokasi tersebut membuktikan seluruh parameter
ilmiah sama dengan frozen. Source dan dokumen root yang terikat freeze tidak
diubah; catatan ini menjadi overlay perubahan protokol, arsitektur consumer
dan status task EXP-03.

Hasil pertama setiap slot tetap primer. Hasil setelah retry disajikan sebagai
hasil sekunder, dengan identitas execution serta biaya tersendiri dan hubungan
ke parent asal. Tidak ada penambahan jumlah kasus/repetition atau perubahan
denominator 1800 parent/2400 operasi terjadwal. Perbandingan hasil setelah
retry harus menyebut perbedaan kebijakan antara segmen ini dan batch terdahulu.

CLI frozen tetap membaca checkpoint lama 229. Status kelanjutan harus memakai
journal/export consumer berversi ini; jangan menjalankan CLI lama untuk
melanjutkan batch 3 atau batch 4. Perintah pelaporan baru adalah
`node --import tsx tools/exp-03-resume-v1/cli.ts report`.

## Verifikasi sebelum dispatch

Empat berkas test dengan 24 kasus assertion lulus: urutan hingga posisi 300,
batas satu retry, unknown dan kedua cap, journal immutable/pending admission,
isolasi konfigurasi, serta controller HTTP dengan provider fixture.
Metadata request ID lama ditolak HTTP400; retry dengan kedua ID selaras
menghasilkan HTTP200 dan validasi domain lulus. Replay tidak menambah call.
Typecheck strict, lint dan format check tooling baru lulus.

Review independen read-only menemukan dua masalah yang sudah diperbaiki
sebelum source diikat: korelasi metadata retry dan pelaporan UNKNOWN tanpa
ledger admission. Review akhir tidak menemukan blocker dispatch pada scope
tersebut; provider nyata belum menjadi bagian test offline.

Live preflight segmen menghasilkan `READY_TO_DISPATCH_AMENDED_SEGMENT`:
583 binding frozen cocok, indeks DENSE 394 point, readiness HTTP200,
provider calls nol. Anggaran awal guard yang diketahui adalah USD0,094516
untuk batch 3 dan USD0,950865 kumulatif; reservasi USD0,081617 ditahan pada
kedua cap. Dispatch pertama yang diizinkan adalah retry posisi 229.

## Bukti

- [Keputusan dan scope](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/decision.json).
- [Manifest segmen](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/manifest.json).
- [Preflight sebelum execute](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/preflight-command.stdout.log).
- [Pemeriksaan offline](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/offline-checks.json).
- [Log eksekusi](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/execute.stdout.log).
- [Receipt penghentian](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/batch-receipt.json).
- [Attempt retry dan accounting](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/retry-attempt.json).
- [Laporan gabungan, trace dan retry lineage](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/report.json).
- [Verifikasi sesudah eksekusi](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/verification.json).
- [Manifest checksum arsip](../../research/experiments/exp-03-main-v1/batch-03-amendment-20261218/evidence-manifest.json).
- [Hasil parsial awal batch 3](EXP-03-batch-03.md).

## Hasil aktual dan accounting

Runner dimulai pukul 04:40:34 WIB. Satu attempt OpenAI untuk retry berjalan
pukul 04:40:47-04:41:17 WIB selama **30006,681307 ms**, lalu menghasilkan
terminal `TIMEOUT`, respons service HTTP504. Tidak ada respons HTTP provider,
provider request ID atau usage yang tersedia. Trace dan response integrity
keduanya `VALID`; remote outcome dan biaya OpenAI retry tetap unknown.

- Retry request ID: `f8ab2474-13ac-5a0b-aed4-d040b200edc3`.
- Execution ID: `960fcb3a-ba39-462a-afe2-8b9dbe4ead30`.
- Attempt ID: `fd81d8c8-03e5-486c-83dd-9e46ba4ea7f8`.
- Trace ID: `d315c822-b90a-421f-be95-a7c59021f44e`.

Segmen menambah tepat satu operasi HTTP dan satu attempt OpenAI, tanpa HF,
warmup atau retry internal. Tidak ada retry kedua. Runner berhenti dengan
`NEW_UNKNOWN_OPENAI_CHARGE`; kebijakan juga mengharuskan penghentian karena
retry timeout. Command execute dan report keluar 0 karena receipt/ekspor
berhasil, bukan karena batch selesai atau inference berhasil.

Hasil primer tetap 229/2400 operasi: 220 sukses domain, delapan gagal,
satu timeout. Batch 3 tetap 29/100 operasi primer: 24 sukses domain,
empat gagal, satu timeout. Retry timeout disimpan terpisah dan tidak
menambah denominator kasus/repetition. Seluruh 71 posisi 230-300 tetap
`NOT_EXECUTED`. Penghentian tidak membatalkan approval finansial sebelumnya,
tetapi pengecualian original229 tidak mencakup charge unknown retry ini.

Sekarang terdapat **dua attempt OpenAI unknown** yang terkait posisi 229:
original dan retry. Total biaya OpenAI batch 3/kumulatif tetap `null`.
Subtotal yang diketahui tidak berubah: USD0,0945058 untuk batch 3 dan
USD0,95077999 kumulatif main. Subtotal diketahui segmen retry adalah nol
karena tidak ada biaya call yang diketahui; biaya retry sendiri **bukan nol**.
Panggilan diagnostik sebelumnya tetap terpisah.

Reservasi yang ditahan menjadi **163234 micro-USD (USD0,163234)**:
81617 original dan 81617 retry. Ditambah subtotal guard diketahui, komitmen
admission adalah USD0,257750 untuk batch 3 dan USD1,114099 kumulatif main,
di bawah cap USD5/USD20. Angka tersebut bukan total biaya aktual.

Seluruh **1647 berkas main awal beserta inventorinya identik**, 11 source
bindings segmen cocok, dan journal baru memiliki tepat satu BEGIN/TERMINAL.
Transcript retry identik dengan original pada operasi, model, instructions,
input, nama schema dan JSON schema; identitas execution/attempt berbeda.
Arsip memuat salinan journal dan ledger segmen serta ekspor baseline.

Hasil ini membuktikan timeout 30 detik berulang pada retry operasional ini.
Diagnostik terpisah sebelumnya berhasil dalam sekitar 24,77 detik, sehingga
durasi bervariasi; bukti ini belum menetapkan penyebab internal provider.
Batas 60 detik belum diterapkan. Mengubah timeout atau menambah retry lagi
memerlukan kebijakan/versi berikutnya yang dicatat dan disetujui.

EXP-03 tetap IN_PROGRESS. Judge, human review dan analisis statistik akhir
belum dijalankan.
