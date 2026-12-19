# EXP-03: judge batch 05 melalui Orbit dalam HOLD

Tanggal: 19 Desember 2026. **Batch 05 parsial: 41 respons valid, tiga gagal
transport dan 56 task belum dicoba.** Tidak ada sesi aktif, UNKNOWN atau retry.
Batch 05 dan EXP-03 belum selesai.

## Scope dan konfigurasi

Peneliti mengonfirmasi: "Jalankan batch 05 judge melalui Orbit", setelah
pemeriksaan menemukan batch 5 eksekusi main sudah selesai pada 18 Desember.
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/authorization.json) mengikat tepat 100 ID batch 05,
hash batch, export frozen dan provider. Sebanyak 67 task termasuk sampel audit
manusia; 33 task lainnya di luar sampel. Dependensinya adalah primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2, receipt
batch 04 dan lineage pemulihan batch 03.

Provider tetap `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan auth melalui `ORBIT_API_KEY`.
Concurrency maksimum tiga; retry operator, request dan stream client nol.
Pembelian kredit dan fallback model/provider dinonaktifkan. Prompt, rubric,
packet, dataset, output main, rating manusia serta kebijakan skor tetap.

Hash konfigurasi global berubah sejak batch 04. Otorisasi baru menyimpan hash
historis dan aktual secara terpisah. Launcher memakai `--ignore-user-config`
dan menetapkan provider, endpoint, model, reasoning serta retry secara eksplisit.
Konfigurasi global tidak diedit; hash aktual diverifikasi sebelum dan sesudah
run. Perubahan provenance ini tidak dianggap konfirmasi served revision.

## Pelaksanaan dan diagnosis

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch05-orbit-20261219` menyalin 400
outcome terpilih dan metadata recovery dari batch 04. Export frozen yang sama
dirujuk melalui symlink; identity key disalin dengan hash identik. Seluruh
2.000 artefak sesi sebelumnya beserta salinannya tetap dipertahankan.

Sesi baru berlangsung pada **12:25:45–12:40:30 WIB**. Launcher berhenti setelah
44 attempt: 41 valid dan tiga gagal dengan exit code 1. Dua log mencatat
`stream disconnected before completion: Transport error: timeout`; satu log
mencatat `request timed out`. Masing-masing memiliki satu session ID, nol turn
selesai dan dua error event. Tidak ada tool eksternal. Timer operator per sesi
tidak terpicu (`timedOut=false`); status dipertahankan sebagai FAILED, bukan
UNKNOWN. Akar penyebab timeout jaringan/provider belum terkonfirmasi.

[Diagnostik](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/failure-diagnostic.json) mengikat result/log/response
dengan hash dan memeriksa ulang event. Pemeriksaan lokal terhadap
[`assertReconciledFailure`](../../tools/exp-03-scoring/attempts.ts) menolak
ketiga kegagalan: kelanjutan exit code 1 hanya menerima klasifikasi
`CODEX_USAGE_LIMIT` yang dibuktikan event. Ketiga kasus ini bukan bukti batas
kuota. Pemeriksaan diagnostik tidak membuat otorisasi rekonsiliasi baru atau
memanggil provider. Guard dan failure policy tidak diubah.

| Ukuran                                     | Jumlah        |
| ------------------------------------------ | ------------- |
| Task batch 05 / attempt baru               | 100 / 44      |
| Respons valid / gagal transport            | 41 / 3        |
| Task batch 05 belum dicoba                 | 56            |
| Retry / UNKNOWN / sesi aktif               | 0 / 0 / 0     |
| Outcome terpilih kumulatif / valid / gagal | 444 / 438 / 6 |
| Attempt aktual kumulatif / valid / gagal   | 447 / 438 / 9 |
| Task judge belum dicoba seluruh antrean    | 1.889         |
| Slot sampel terminal / seluruh sampel      | 457 / 480     |
| Task judge sampel tersisa                  | 23            |

## Audit dan verifikasi

Empat berkas test scoring/reconciliation/provider/recovery lulus, begitu juga
typecheck tooling, lint dan format, memakai Node 24.22.3. Source TypeScript
launcher sesuai snapshot sebelum dispatch dan tidak diubah pada batch ini.
Audit preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 44 baris sesuai otorisasi batch 05 dan memverifikasi 2.220 hash artefak
terpilih, freeze manusia, export serta lineage recovery. Seluruh 1.160 artefak
ledger sebelum recovery dan evidence batch 04 tetap identik.

Inventaris aktual memiliki 447 session ID unik. Salinan baseline tidak dihitung
sebagai panggilan baru; tiga kegagalan batch 03 yang pernah diulang tetap dalam
riwayat aktual. Sebanyak 252 outcome terpilih berasal dari Orbit dan 192 dari
login ChatGPT historis; riwayat aktual Orbit mencakup 255 attempt. Sampel belum
lengkap, ICC Q4/Q3 tetap null, dan pooling ditahan oleh
`MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Failure dan output unavailable
tetap tanpa skor semantik.

Usage, biaya, served revision dan retry internal provider yang belum
terverifikasi tetap null. Tidak ada klaim biaya nol, validasi manusia tambahan,
penutupan EXP-03 atau analisis akhir EXP-04. Agent utama memeriksa test dan
artefak; subagent reviewer tidak memiliki akses filesystem/terminal, sehingga
tidak ada klaim review repository independen.

- [Receipt batch 05](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/verification.json)
- [Antrean setelah batch 05](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219/queue-state-after-batch-05.json)

## Keputusan yang diperlukan untuk kelanjutan

Antrean tetap pada batch 05 dengan `automaticDispatch=false`. Scope yang perlu
diputuskan adalah kelanjutan **56 task belum dicoba**, tanpa retry tiga failure,
penggantian skor, penghapusan checkpoint atau perluasan ke batch 06. ID yang
tersisa tersedia pada `notExecutedTaskIds` di receipt. Kelanjutan memerlukan
otorisasi dan penanganan terarah untuk tiga timeout yang terikat hash; guard
saat ini menolaknya. Tiga retry manual historis batch 03 tidak memberi izin
retry atau pengecualian batch 05.
