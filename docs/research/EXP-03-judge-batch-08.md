# EXP-03: judge batch 08 melalui Orbit

Batch 08 selesai: **100 respons valid, 0 gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh 100 sesi baru terminal,
tanpa UNKNOWN atau sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 8 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/authorization.json) mengikat tepat 100 ID batch 08,
hash batch, export frozen dan receipt pemulihan batch 07. Dependensinya adalah
primer `exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2,
serta ledger batch 01-07 dengan empat lapisan recovery berizin.
Seluruh task batch 08 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher memakai `--ignore-user-config` dengan konfigurasi efektif eksplisit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch08-orbit-20261219`
menyalin 700 outcome terpilih dan metadata recovery dari pemulihan batch 07.
Seluruh 3.500 artefak baseline dan sumbernya tetap identik. Export frozen
memakai symlink; identity key disalin dengan hash identik.

Peluncuran pertama tertahan sandbox dengan `spawnSync EPERM` saat pemeriksaan
versi client, sebelum ada checkpoint atau panggilan judge. Peluncuran kedua
memakai launcher yang sama dengan izin eksekusi yang diperlukan. Kegagalan
pra-dispatch tetap tercatat dan tidak dihitung sebagai model call atau retry task.
[Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/environment.json) merekam kejadian tersebut.

Sesi berlangsung pada **19-12-2026 23:07:24 sampai
19-12-2026 23:34:26 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch 08 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 800 / 797 / 3 |
| Attempt aktual kumulatif / gagal | 811 / 14 |
| Task judge belum dicoba seluruh antrean | 1.533 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight identik
pada 2.400 baris impor sebelumnya. Audit akhir mengubah tepat 100 baris
task yang diotorisasi, memverifikasi freeze manusia, export dan lineage recovery.
Rekonsiliasi memeriksa 811 session ID aktual unik. Seluruh baseline,
ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama; tidak ada review repository independen.

Sebanyak 608 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 619 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 08](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/verification.json)
- [Antrean setelah batch 08](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-08-orbit-20261219/queue-state-after-batch-08.json)

Antrean menunjuk batch 09 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
