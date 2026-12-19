# EXP-03: judge batch 16 melalui Orbit

Batch 16 selesai: **100 respons valid, 0 gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh sesi baru terminal;
UNKNOWN 0, sesi aktif 0. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 16 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/authorization.json) dan
[persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/dispatch-consent.json) mengikat tepat
100 ID frozen batch 16, hash batch, export frozen dan receipt batch 15.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 serta ledger batch 01-15 dengan empat lapisan recovery berizin.
Seluruh task batch 16 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator serta batas retry
request/stream client nol. Pembelian kredit dan fallback dinonaktifkan.
Launcher memakai `--ignore-user-config`. Prompt, rubric, packet, dataset,
output main serta rating manusia tetap.

## Pelaksanaan

Client sementara existing digunakan kembali dan versinya diverifikasi sebelum
dispatch. [Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/environment.json) menyimpan
identitas versi. Config global, permission dan mount tidak diubah.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch16-orbit-20261220`
menyalin 1.500 outcome terpilih beserta metadata recovery dari batch 15.
Seluruh 7.500 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt dari antrean batch 15.

Launcher pertama berhenti sebelum dispatch saat sandbox menolak pemeriksaan
versi client dengan `EPERM`. Belum ada checkpoint task atau panggilan model.
[Diagnosis pra-dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/predispatch-diagnostic.json) dan log pertama
dipertahankan. Launcher kemudian dijalankan dengan izin eksekusi yang diperlukan
untuk scope task yang sama; hal ini tidak mengulang sesi model.

Sesi berlangsung pada **20-12-2026 04:50:21 sampai
20-12-2026 05:16:43 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch 16 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 1600 / 1595 / 5 |
| Attempt aktual kumulatif / gagal | 1611 / 16 |
| Task judge belum dicoba seluruh antrean | 733 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 100 baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa 1611 session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Agent utama melakukan pemeriksaan; reviewer terpisah tidak dapat mengakses
filesystem tools pada sesinya, sehingga review repository independen tidak dilakukan.

Sebanyak 1408 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 1419 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 16](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/final-verification.json)
- [Antrean setelah batch 16](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-16-orbit-20261220/queue-state-after-batch-16.json)

Antrean menunjuk batch 17 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
