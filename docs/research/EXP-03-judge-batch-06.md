# EXP-03: judge batch 06 melalui Orbit

Tanggal: 19 Desember 2026. **Batch 06 selesai: 100 respons valid,
0 gagal dan 0 task belum dicoba.** Sebanyak 100 sesi baru mencapai
status terminal, dengan 0 UNKNOWN dan nol sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 6 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/authorization.json) mengikat tepat 100 ID baru batch 06,
hash batch, export frozen, provider serta receipt pemulihan kedua batch 05.
Seluruh task berada di luar sampel audit manusia. Dependensinya adalah primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2, serta ledger
batch 01-05 dengan tiga lapisan recovery berizin.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan auth melalui `ORBIT_API_KEY`.
Concurrency maksimum tiga; retry operator, request dan stream client nol.
Pembelian kredit serta fallback provider/model dinonaktifkan. Launcher memakai
`--ignore-user-config` dan menetapkan konfigurasi efektif secara eksplisit.
Hash config global diperiksa sebelum dan sesudah run; config tidak diedit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch06-orbit-20261219`
menyalin 500 outcome terpilih dan metadata recovery dari batch05-recovery-v2.
Seluruh 2.500 artefak baseline dan sumbernya tetap identik. Export frozen
dirujuk melalui symlink; identity key disalin dengan hash identik.

Peluncuran pertama ditolak sandbox saat pemeriksaan versi client dengan
`spawnSync EPERM`, sebelum ada checkpoint atau panggilan judge. Sesudah
pemeriksaan nol checkpoint baru, peluncuran kedua memakai izin eksekusi yang
diperlukan. Keduanya tersimpan dalam bukti dispatch; kegagalan peluncuran
pertama tidak dihitung sebagai model call atau retry task.

Sesi judge berlangsung pada **17:51:24-18:19:08 WIB**. Launcher menulis checkpoint sebelum
dispatch dan memvalidasi respons terhadap request serta assessment frozen.
Inventaris aktual memakai session ID unik; salinan baseline tidak dihitung
sebagai panggilan baru. Tidak ada pengulangan task terminal atau perbaikan respons.

Satu polling progres melalui sandbox gagal menyiapkan mount `/tmp/.git` dengan
`Quota exceeded`. Pemeriksaan lokal dengan izin eksekusi yang diperlukan
berhasil dan menemukan ruang serta inode masih tersedia. Proses judge tetap
berjalan tanpa restart; penyebab error mount belum terkonfirmasi.
[Diagnostik lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/progress-environment-diagnostic.json)
disimpan terpisah dan tidak dihitung sebagai model call.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch 06 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 600 / 597 / 3 |
| Attempt aktual kumulatif / valid / gagal | 609 / 597 / 12 |
| Task judge belum dicoba seluruh antrean | 1733 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat berkas test scoring/reconciliation/provider/recovery lulus: 22 test
perilaku. Typecheck tooling, lint dan format juga lulus dengan Node 24.22.3.
Source TypeScript launcher sesuai snapshot dispatch. Preflight cocok pada
seluruh 2.400 baris impor. Audit akhir mengubah tepat 100 baris yang diotorisasi,
memeriksa freeze manusia, export, hash artefak terpilih serta lineage recovery.
Rekonsiliasi memverifikasi 609 session ID aktual unik dan mempertahankan
sembilan failure asli dari recovery batch 03/05.

Sebanyak 408 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 417 attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik. ICC
Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin pooling.

Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Tidak ada klaim biaya nol, validasi manusia tambahan, penutupan
EXP-03 atau analisis akhir EXP-04. Verifikasi source, test dan artefak dilakukan
agent utama. Subagent reviewer tidak memiliki akses filesystem/terminal,
sehingga tidak ada klaim review repository independen.

- [Receipt batch 06](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/verification.json)
- [Antrean setelah batch 06](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219/queue-state-after-batch-06.json)

Antrean menunjuk batch 07 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
