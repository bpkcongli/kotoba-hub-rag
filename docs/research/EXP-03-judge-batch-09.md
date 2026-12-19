# EXP-03: judge batch 09 melalui Orbit

Batch 09 selesai: **100 respons valid, 0 gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh 100 sesi baru terminal,
tanpa UNKNOWN atau sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 9 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/authorization.json) mengikat tepat 100 ID batch 09,
hash batch, export frozen dan receipt batch 08. Dependensinya adalah
primer `exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2,
serta ledger batch 01-08 dengan empat lapisan recovery berizin.
Seluruh task batch 09 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher memakai `--ignore-user-config` dengan konfigurasi efektif eksplisit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch09-orbit-20261219`
menyalin 800 outcome terpilih dan metadata recovery dari batch 08.
Seluruh 4.000 artefak baseline dan sumbernya tetap identik. Export frozen
memakai symlink; identity key disalin dengan hash identik.

Peluncuran memakai izin eksekusi yang diperlukan untuk spawn client dan akses Orbit. Konfigurasi global diperiksa tanpa perubahan.

Sesi berlangsung pada **19-12-2026 23:50:05 sampai
20-12-2026 00:20:02 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch 09 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 900 / 897 / 3 |
| Attempt aktual kumulatif / gagal | 911 / 14 |
| Task judge belum dicoba seluruh antrean | 1.433 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight identik
pada 2.400 baris impor sebelumnya. Audit akhir mengubah tepat 100 baris
task yang diotorisasi, memverifikasi freeze manusia, export dan lineage recovery.
Rekonsiliasi memeriksa 911 session ID aktual unik. Seluruh baseline,
ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama. Subagent reviewer tidak memiliki akses
filesystem/terminal pada sesi ini, sehingga review repository independen
tidak terlaksana.

Sebanyak 708 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 719 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 09](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/verification.json)
- [Antrean setelah batch 09](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-09-orbit-20261219/queue-state-after-batch-09.json)

Antrean menunjuk batch 10 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
