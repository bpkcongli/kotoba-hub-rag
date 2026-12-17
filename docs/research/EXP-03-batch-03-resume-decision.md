# EXP-03: keputusan yang diperlukan untuk kelanjutan batch 3

> Pembaruan terbaru 18 Desember 2026: [kelanjutan posisi 230-300 selesai](EXP-03-batch-03-continuation.md)
> dengan timeout OpenAI 60 detik: 67 sukses domain, empat gagal, tanpa timeout
> atau retry baru. Batch 3 gabungan: 91 sukses, delapan gagal dan satu timeout.
> Checkpoint gabungan 300; CLI frozen tetap pada checkpoint historis 229.
> Subtotal OpenAI main diketahui USD1,63161777; total tetap `null` karena dua
> biaya timeout lama unknown, dengan reservasi USD0,163234 tetap ditahan.
> Instruksi melanjutkan posisi 230 menerima retensi kedua reservasi untuk
> admission; hasil lama tidak diubah. Uraian HOLD di bawah adalah riwayat.
> Batch 4 belum dijalankan.

> Amendemen terbaru 18 Desember 2026: peneliti meminta
> [timeout OpenAI 60 detik pada konfigurasi v2](EXP-03-timeout-60s-amendment.md).
> Deadline operasi tetap 120 detik. Jatah retry posisi 229 tetap sudah terpakai;
> dua biaya unknown dan reservasi USD0,163234 tetap ditahan. Tidak ada
> inferensi tambahan pada persiapan v2; kelanjutan masih HOLD finansial.
> Catatan timeout 60 detik belum diterapkan di bawah adalah riwayat sebelum v2.

> Hasil pelaksanaan: [retry posisi 229 kembali TIMEOUT dalam 30,007 detik](EXP-03-batch-03-amendment.md).
> Runner berhenti sebelum posisi 230. Biaya original dan retry tetap `null`,
> dengan reservasi gabungan USD0,163234 ditahan. Tidak ada retry kedua atau
> perubahan timeout menjadi 60 detik.

> Pembaruan 18 Desember 2026: peneliti menyetujui usulan finansial di bawah
> dengan tambahan satu retry. Klarifikasi cakupan dijawab "Keduanya": satu
> retry posisi 229 dan maksimal satu retry per timeout baru posisi 230-300.
> Consumer berversi `tools/exp-03-resume-v1/` memakai journal dan ledger
> terpisah. Retry adalah pengulangan operasi HTTP penuh dengan request ID baru
> yang ditautkan ke slot asal; metadata ID ikut diperbarui. Hasil pertama tetap
> primer; hasil retry terpisah. Seluruh biaya retry mengurangi cap yang sama.
> Timeout tetap 30 detik; retry internal provider/schema tetap nol. Setelah
> retry untuk timeout baru, biaya unknown baru tetap menahan kelanjutan,
> meskipun retry berhasil. Retry yang gagal atau timeout juga menghentikan
> eksekusi. Tidak ada retry kedua atau kenaikan cap.
>
> Persetujuan: "Saya menyetujui usulan amandemen finansial tersebut, namun saya
> ingin retry satu kali". Pertanyaan klarifikasi: "Satu retry yang Anda maksud
> berlaku untuk posisi 229 yang sudah TIMEOUT, atau untuk timeout baru saat
> melanjutkan posisi 230–300?" Jawaban: "Keduanya".
> Bagian berikut dipertahankan sebagai usulan sebelum persetujuan; ketentuan
> retry nol di dalamnya digantikan oleh keputusan terbaru ini.

Tanggal: 18 Desember 2026. Task: EXP-03. Status: **usulan amendemen finansial,
belum disetujui atau diterapkan**. Instruksi peneliti untuk melanjutkan batch 3
sudah diterima; pemeriksaan kelanjutan belum mengirim inferensi tambahan.

## Pemeriksaan aktual

Preflight pukul 04:27:31 WIB menghasilkan
`TECHNICALLY_VERIFIED_FINANCIAL_HOLD`, `paidDispatchReady=false`, exit 2.
Readiness HTTP 200, indeks DENSE 394 point, konfigurasi efektif dan 583 binding
frozen lulus. Approval USD5 per batch dan USD20 kumulatif ditemukan.

Checkpoint sebelum dan sesudah pemeriksaan tetap 229 operasi selesai:
220 sukses domain, delapan gagal, satu timeout. Posisi berikutnya 230;
sisa batch 3 adalah 71 operasi. Tidak ada provider call. Seluruh 1646 berkas
main yang sudah ada tetap identik; hanya receipt preflight baru ditambahkan.

Guard OpenAI mewajibkan biaya setiap terminal diketahui dan berada dalam bound.
Biaya posisi 229 masih `null`. Keberhasilan diagnostik terpisah tidak memberi
usage atau biaya untuk attempt main yang timeout. Inilah penyebab hold;
hasil preflight memakai kode finansial umum
`FINANCIAL_EVIDENCE_INVALID_OR_UNAFFORDABLE`, bukan bukti bahwa anggaran habis.

## Usulan yang perlu diputuskan peneliti

Izinkan pengecualian admission finansial **hanya untuk attempt main posisi 229**:

- Pertahankan outcome `TIMEOUT`, usage dan biaya aktual `null` pada semua laporan.
- Tahan seluruh reservasi frozen **81617 micro-USD (USD0,081617)** sebagai
  pengurang anggaran yang tersedia. Reservasi tidak dilaporkan sebagai biaya aktual.
- Untuk setiap dispatch berikutnya, periksa subtotal guard yang diketahui,
  seluruh reservasi unknown yang masih ditahan dan bound request berikutnya
  terhadap cap USD5 per batch serta USD20 kumulatif. Jangan melepas reservasi
  posisi 229 berdasarkan hasil diagnostik.
- Lanjutkan hanya posisi **230-300**, sesuai urutan frozen. Timeout provider
  tetap 30 detik, retry nol; model, prompt, schema, retrieval dan seluruh
  parameter ilmiah tetap sama.
- Jika ada biaya unknown baru, kembali HOLD. Pengecualian ini tidak mencakup
  attempt lain, kenaikan cap, batch 4, replay atau penggantian hasil main.

Pada checkpoint ini, subtotal guard ditambah reservasi yang ditahan adalah
**USD0,176133 untuk batch 3** dan **USD1,032482 kumulatif main**.
Keduanya adalah jumlah untuk admission anggaran, bukan total biaya aktual.
Total aktual batch 3 dan kumulatif tetap `null`. Biaya diagnostik USD0,035311
tetap dilaporkan terpisah di bawah approval diagnostik USD0,10.

Reservasi berasal dari bound konservatif payload yang sudah tersedia sebelum
dispatch. Bound ini bukan konfirmasi settlement provider. Usulan menerima
ketidakpastian tersebut secara eksplisit untuk admission finansial.

## Batas implementasi dan verifikasi

Consumer frozen saat ini tidak mendukung pengecualian ini. Mengedit approval
USD5/USD20 saja tidak cukup: preflight menolak biaya null, runtime membentuk
kembali hold dari journal, dan HEADER journal mengikat hash policy lama.
Jangan mengedit source frozen, HEADER, terminal, receipt atau ledger lama.

Jika usulan disetujui, kelanjutan memerlukan consumer/amendemen berversi yang
terpisah, dengan binding ke checkpoint journal lama, plan, policy lama,
reservasi dan keputusan peneliti. Mekanisme penyimpanan kelanjutan harus
mempertahankan riwayat lama dan mencatat versi consumer yang menjalankan
posisi berikutnya. Ini perubahan aturan admission setelah freeze yang harus
dilaporkan sebagai amendemen; belum ada implementasi atau klaim kompatibilitas.

Sebelum dispatch, verifikasi offline harus membuktikan scope hanya posisi 229,
reservasi tetap dihitung pada kedua cap, penolakan unknown baru dan drift
binding, serta resume tepat di posisi 230 tanpa duplikasi. Live preflight
harus lulus dengan aturan berversi yang disetujui. Setelah eksekusi, laporkan
hasil gabungan beserta batas segmen dan buktikan riwayat sebelumnya identik.

## Bukti

- [Preflight aktual](../../research/experiments/exp-03-main-v1/batch-03-resume-check-20261218/preflight.json).
- [Checkpoint sesudah pemeriksaan](../../research/experiments/exp-03-main-v1/batch-03-resume-check-20261218/status-after.json).
- [Integritas berkas main](../../research/experiments/exp-03-main-v1/batch-03-resume-check-20261218/verification.json).
- [Hasil command](../../research/experiments/exp-03-main-v1/batch-03-resume-check-20261218/command-results.json).
- [Hasil parsial batch 3](EXP-03-batch-03.md).
- [Diagnostik terpisah](EXP-03-position-229-diagnostic.md).

Dasar meminta keputusan spesifik adalah AGENTS.md, bagian Cara mengerjakan
task poin 3: "Jika ambiguity mengubah desain penelitian atau kontrak domain,
dokumentasikan mismatch dan minta keputusan yang spesifik." Instruksi
melanjutkan batch sudah memberi izin eksekusi; usulan ini meminta keputusan
atas perubahan aturan finansial yang dibekukan, bukan approval anggaran ulang.
