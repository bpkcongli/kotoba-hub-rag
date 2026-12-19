# EXP-03: judge batch 11 melalui Orbit

Batch 11 selesai: **100 respons valid, 0 gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh 100 sesi baru terminal;
UNKNOWN 0, sesi aktif 0. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 11 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/authorization.json) dan
[persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/dispatch-consent.json) mengikat tepat 100 ID
frozen batch 11, hash batch, export frozen dan receipt batch 10.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 dan ledger batch 01-10 dengan empat lapisan recovery berizin.
Seluruh task batch 11 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher menetapkan konfigurasi efektif dengan `--ignore-user-config`.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Client sementara dipulihkan dari lockfile historis karena direktori sesi
sebelumnya tidak tersedia. Versi 0.177.3 diverifikasi sebelum dispatch;
config global dan permission/mount tidak diubah.
[Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/environment.json) menyimpan identitas versi.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch11-orbit-20261220`
menyalin 1.000 outcome terpilih beserta metadata recovery dari batch 10.
Seluruh 5.000 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt terbaru dari antrean batch 10.

Sesi berlangsung pada **20-12-2026 02:01:39 sampai
20-12-2026 02:29:43 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch 11 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 1100 / 1096 / 4 |
| Attempt aktual kumulatif / gagal | 1111 / 15 |
| Task judge belum dicoba seluruh antrean | 1.233 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 100 baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa 1111 session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama; subagent reviewer tidak memiliki tool
filesystem/terminal sehingga review repository independen tidak terlaksana.

Sebanyak 908 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 919 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 11](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/final-verification.json)
- [Antrean setelah batch 11](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220/queue-state-after-batch-11.json)

Antrean menunjuk batch 12 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
