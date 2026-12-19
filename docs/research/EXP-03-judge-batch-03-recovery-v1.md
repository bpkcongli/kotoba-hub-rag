# EXP-03: pemulihan judge batch 03 melalui Orbit

Tanggal: 19 Desember 2026. **Batch 03 selesai dengan 100 hasil task valid.**
Pemulihan menyelesaikan 71 sesi baru: tiga retry manual yang diotorisasi dan
68 task yang sebelumnya belum dicoba. Seluruh respons baru lulus impor strict.
Batch 03 mencakup 103 percobaan aktual; tiga kegagalan awal tetap disimpan.
EXP-03 masih terbuka dan batch 04 belum dijalankan.

## Scope dan otorisasi

Task ini melanjutkan [pelaksanaan parsial batch 03](EXP-03-judge-batch-03.md).
Dependensinya tetap primer `exp-03-amended-primary-v1`, EVAL-02 v2, antrean
frozen, serta penilaian manusia yang telah dikunci. Peneliti menyatakan:

> Sesi gagal tersebut disebabkan karena saya menutup laptop saya, jadi kemungkinan terputus dari Internet. Tolong jalankan kembali tiga sesi gagal dan lanjutkan task yang belum dijalankan di batch 3

Penjelasan koneksi dicatat sebagai self-report. Log asli hanya membuktikan
timeout transport, tanpa membuktikan akar masalah jaringan atau status backend.
[Otorisasi recovery](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/authorization.json)
mengikat tepat 71 ID, hash ketiga result gagal, workspace baru dan scope retry.
Ini amendemen pascafreeze yang disetujui peneliti. Tidak ada tuning prompt,
rubric, dataset, rating manusia atau skor berdasarkan hasil main.

Provider tetap `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dengan kredensial `ORBIT_API_KEY`
existing. Concurrency maksimum tiga. Retry manual tepat satu untuk setiap
task gagal yang diotorisasi; retry otomatis dan request/stream client nol.

## Lineage dan pemilihan attempt

Workspace asli `artifacts/exp-03/exp-03-main-v1-scoring-20261219` dipertahankan.
Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch03-recovery-v1-20261219` memakai
export frozen yang sama, salinan identity key dan 229 outcome baseline,
kemudian menambahkan 71 attempt baru. Ketiga attempt gagal tidak ditimpa di
workspace lama. Salinan baseline tidak dihitung sebagai model call tambahan.

`recovery.ts` memverifikasi rantai otorisasi, receipt/audit historis, seluruh
artefak asli dan salinan baseline. Ketiga retry memakai `attemptNumber=2`,
`priorResultSha256` dan hash otorisasi; task baru memakai attempt pertama.
Recovery cohort `exp-03-judge-orbit-batch03-recovery-v1` mencatat penyimpangan
eksekusi. Provider cohort tetap `exp-03-judge-orbit-v1` karena provider/config
judge tidak berubah.

Analyzer menggunakan kebijakan `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`.
Pemilihan mengikuti lineage otorisasi, tanpa membandingkan nilai skor. Sebelum
retry tersedia, outcome gagal asli tetap dipakai. Riwayat seluruh attempt dan
usage/biaya kegagalan tetap dipertahankan, termasuk nilai null yang belum diketahui.

## Hasil eksekusi dan audit

Pelaksanaan recovery berlangsung pada **10:42:52.026 sampai 11:04:44.697 WIB**,
exit code 0. Seluruh sesi memiliki satu thread dan satu completed turn,
tanpa error event atau tool eksternal. Tidak ada sesi aktif atau UNKNOWN tersisa.

| Ukuran                                            | Jumlah        |
| ------------------------------------------------- | ------------- |
| Sesi recovery baru / valid / gagal                | 71 / 71 / 0   |
| Retry manual / task yang baru pertama dicoba      | 3 / 68        |
| Hasil task batch 03 / valid                       | 100 / 100     |
| Attempt aktual batch 03 / kegagalan awal disimpan | 103 / 3       |
| Hasil task kumulatif / valid / gagal terpilih     | 300 / 298 / 2 |
| Attempt aktual kumulatif / valid / gagal          | 303 / 298 / 5 |
| Task judge belum dicoba                           | 2.033         |
| Slot sampel terminal / seluruh sampel             | 313 / 480     |
| Task judge sampel tersisa                         | 167           |

Dua kegagalan terpilih berasal dari batch 01 dan 02. Riwayat lima kegagalan
aktual juga mencakup tiga timeout transport batch 03 yang telah diulang.
Cohort terpilih memiliki 108 hasil Orbit dan 192 hasil login ChatGPT historis;
attempt aktual Orbit berjumlah 111. Sebanyak 67 output main unavailable tetap
tanpa task judge dan tidak diberi skor semantik.

ICC Q4/Q3 tetap null karena sampel belum lengkap dan pooling provider ditahan
oleh `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Biaya, usage, served model
revision dan retry internal provider yang belum terverifikasi tetap null.
Laporan ini tidak menutup EXP-03 atau menjalankan analisis EXP-04.

## Verifikasi dan bukti

Preflight lulus empat berkas test scoring/reconciliation/provider/recovery,
typecheck tooling dan lint. Test recovery memeriksa scope retry, nomor attempt,
lineage dan penolakan perubahan otorisasi/artefak. Audit preflight identik
dengan seluruh 2.400 baris import sebelumnya. Audit akhir mengubah tepat
71 baris sesuai scope yang diotorisasi.

Seluruh 1.160 hash artefak attempt asli dan 1.145 hash salinan baseline tetap
identik. Audit akhir memverifikasi 1.500 hash artefak outcome terpilih; riwayat
aktual memiliki 1.515 artefak tanpa menghitung ulang salinan baseline. Source
launcher sesuai snapshot yang direkam sebelum dispatch. Rating manusia,
config global dan bukti pelaksanaan parsial asli tetap utuh.

Review terpisah tidak tersedia karena subagent tidak memiliki akses filesystem
atau tool eksekusi. Pemeriksaan source, test dan bukti dilakukan agent utama;
laporan ini tidak mengklaim review independen atau validasi manusia tambahan.

- [Receipt recovery](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/receipt.json)
- [Audit akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/audit/analysis.json)
- [Manifest lineage workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/launcher/manifest.json)
- [Antrean setelah recovery](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/queue-state-after-recovery.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/verification.json)

Antrean kini menunjuk batch 04 dengan `automaticDispatch=false`. Otorisasi
pemulihan ini telah habis dipakai oleh 71 sesi tersebut. Kelanjutan batch 04
memerlukan permintaan peneliti berikutnya.
