# EXP-03: judge batch 07 melalui Orbit

Tanggal: 19 Desember 2026. **Batch 07 parsial / HOLD: 49 respons valid,
2 gagal dan 49 task belum dicoba.** Sebanyak 51 sesi baru terminal,
dengan 0 UNKNOWN dan nol sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 7 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/authorization.json) mengikat tepat 100 ID batch 07,
hash batch, export frozen dan receipt batch 06. Seluruh task berada di luar
sampel audit manusia. Dependensinya tetap primer `exp-03-amended-primary-v1`,
rating manusia terkunci, EVAL-02 v2 serta ledger batch 01-06 dan tiga lapisan
recovery berizin.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan. Retry operator nol; batas retry
request/stream client dikonfigurasi nol. Pembelian kredit serta fallback
dinonaktifkan. Launcher
memakai `--ignore-user-config` dan konfigurasi efektif eksplisit. Hash config
global diperiksa sebelum dan sesudah run. Prompt, rubric, packet, dataset,
output main dan rating manusia dipertahankan.

## Pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch07-orbit-20261219`
menyalin 600 outcome terpilih dan metadata recovery dari batch 06. Seluruh
3.000 artefak baseline serta sumbernya cocok. Export frozen dirujuk melalui
symlink dan identity key disalin dengan hash identik.

Sandbox gagal memulai pemeriksaan lokal karena quota mount `/tmp/.git`.
Pemeriksaan di luar sandbox berhasil, tetapi penulisan script di `/tmp` juga
ditolak dengan EDQUOT. Keduanya terjadi sebelum ada dispatch judge. Script
operator dan direktori sementara sesi kemudian memakai filesystem proyek,
tanpa menghapus berkas atau mengubah permission. Ruang dan inode filesystem
masih tersedia; penyebab quota `/tmp` belum terkonfirmasi.
[Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/environment.json) menyimpan perubahan lokasi.

Sesi berlangsung pada **18:42:34-18:59:22 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Session ID aktual
unik; salinan baseline tidak dihitung sebagai panggilan baru. Tidak ada
pengulangan task terminal atau perbaikan respons.

Segmen pertama berhenti setelah 43 attempt: 42 valid dan satu gagal schema
strict. Respons recommend menyalin `requestSha256` menjadi 66 karakter,
sedangkan hash request asli memiliki 64 karakter. Proses client selesai
dengan exit code 0, satu thread/turn selesai, tanpa timeout atau tool event.
[Diagnostik](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/failure-diagnostic-01.json) mengikat hasil serta
respons asli; skor semantiknya tidak diimpor. Setelah semua sesi terminal,
[rekonsiliasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/failure-reconciliation-02.json) mengizinkan
hanya 57 task batch 07 yang belum dicoba sesuai guard existing. Segmen kedua
mempertahankan seluruh artefak segmen pertama. Failure asli tetap tanpa retry.

Segmen kedua menjalankan delapan task baru: tujuh valid dan satu gagal dengan
event `Reconnecting... waiting for network (Connection failed: error sending request)`.
Task evaluate tersebut menghasilkan respons dan satu turn selesai dengan exit
code 0, tetapi memiliki satu error event. Guard kelanjutan biasa mensyaratkan
nol error event pada exit code 0. Respons tetap berstatus FAILED tanpa impor
skor semantik; launcher, guard dan respons tidak diubah. Seluruh sesi telah
terminal; 49 task belum dicoba dan tidak ada retry operator.
[Diagnostik kedua](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/failure-diagnostic-02.json) mengikat bukti
network serta daftar task tersisa. Retry internal provider tetap tidak teramati.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 51 |
| Respons valid / gagal / UNKNOWN | 49 / 2 / 0 |
| Task batch 07 belum dicoba | 49 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 651 / 646 / 5 |
| Attempt aktual kumulatif / gagal | 660 / 14 |
| Task judge belum dicoba seluruh antrean | 1.682 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus, mencakup 22 test
perilaku. Typecheck tooling, lint dan format lulus dengan Node 24.22.3.
Preflight cocok pada seluruh 2.400 baris impor. Audit akhir memeriksa freeze
manusia, export, hash artefak terpilih serta lineage recovery; tepat 51
baris task yang diotorisasi berubah. Rekonsiliasi memverifikasi 660
session ID aktual unik dan mempertahankan sembilan failure asli recovery.
Source TypeScript sesuai snapshot dispatch. Pemeriksaan dilakukan agent utama;
tidak ada review repository independen pada batch ini.

Sebanyak 459 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 468 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin pooling.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. EXP-03 serta analisis akhir EXP-04 belum ditutup.

- [Receipt batch 07](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/verification.json)
- [Antrean setelah batch 07](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-orbit-20261219/queue-state-after-batch-07.json)

Antrean tetap pada batch 07 dengan `automaticDispatch=false`; 49 task belum dicoba. Failure network dengan error event menahan guard kelanjutan biasa; pemulihan atau retry memerlukan keputusan eksplisit peneliti.
