# EXP-03: judge batch 17 melalui Orbit

Batch 17 selesai: **99 respons valid, 1 gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh sesi baru terminal;
UNKNOWN 0, sesi aktif 0. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 17 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/authorization.json) dan
[persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/dispatch-consent.json) mengikat tepat
100 ID frozen batch 17, hash batch, export frozen dan receipt batch 16.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 serta ledger batch 01-16 dengan empat lapisan recovery berizin.
Seluruh task batch 17 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator serta batas retry
request/stream client nol. Pembelian kredit dan fallback dinonaktifkan.
Launcher memakai `--ignore-user-config`. Prompt, rubric, packet, dataset,
output main serta rating manusia tetap.

## Pelaksanaan

Client sementara existing digunakan kembali dan versinya diverifikasi sebelum
dispatch. [Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/environment.json) menyimpan
identitas versi. Config global, permission dan mount tidak diubah.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch17-orbit-20261220`
menyalin 1.600 outcome terpilih beserta metadata recovery dari batch 16.
Seluruh 8.000 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt dari antrean batch 16.

Launcher pertama berhenti sebelum dispatch saat sandbox menolak pemeriksaan
versi client dengan `EPERM`. Belum ada checkpoint task atau panggilan model.
[Diagnosis pra-dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/predispatch-diagnostic.json) dan log pertama
dipertahankan. Launcher kemudian dijalankan dengan izin eksekusi yang diperlukan
untuk scope task yang sama; hal ini tidak mengulang sesi model.

Segmen pertama menutup 25 sesi: 24 valid dan satu gagal schema strict pada
`requestSha256` yang memiliki 79 karakter, sedangkan schema mewajibkan 64.
[Diagnosis failure](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/failure-diagnostic.json) dan
[rekonsiliasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/failure-reconciliation-v2.json) mengikat hash result,
response dan log asli. Failure dipertahankan tanpa skor semantik atau retry;
kelanjutan hanya memilih 75 task yang belum dicoba. Seluruh 125 artefak
segmen pertama diverifikasi tetap identik.

Sesi berlangsung pada **20-12-2026 05:33:37 sampai
20-12-2026 06:05:32 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 99 / 1 / 0 |
| Task batch 17 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 1700 / 1694 / 6 |
| Attempt aktual kumulatif / gagal | 1711 / 17 |
| Task judge belum dicoba seluruh antrean | 633 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 100 baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa 1711 session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Agent utama melakukan pemeriksaan; reviewer terpisah tidak dapat mengakses
filesystem tools pada sesinya, sehingga review repository independen tidak dilakukan.

Sebanyak 1508 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 1519 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 17](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/final-verification.json)
- [Antrean setelah batch 17](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-17-orbit-20261220/queue-state-after-batch-17.json)

Antrean menunjuk batch 18 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
