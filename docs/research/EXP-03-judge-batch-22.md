# EXP-03: judge batch 22 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 22 terminal: 100 respons valid dan 0
respons gagal dari 100 sesi baru. Tidak ada UNKNOWN atau task batch yang belum
dicoba.** EXP-03 tetap terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 22 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/authorization.json) dan
[persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/dispatch-consent.json) mengikat tepat 100 ID
frozen serta hash batch, export dan receipt batch 21. Tidak ada izin retry
atau batch 23.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01-21 dengan enam lapisan
recovery berizin. Seluruh task batch 22 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch22-orbit-20261220`
menyalin 2.100 outcome terpilih serta metadata recovery v6. Seluruh 10.500
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, 08:43:47 sampai 09:12:08 WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch belum dicoba / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 2200 / 2193 / 7 |
| Attempt aktual kumulatif / gagal | 2213 / 20 |
| Task judge belum dicoba seluruh antrean | 133 |
| Sampel manusia terminal | 480 / 480 |

Kumulatif mempertahankan 13 failure asli recovery sebagai attempt aktual.
Salinan baseline tidak dihitung sebagai call baru. Batch 18 tetap memiliki
100 valid terpilih dari 102 attempt aktual. Usage billable, biaya, served
revision dan retry internal provider yang tidak teramati tetap null.

Observasi token client tersedia untuk 100/100 sesi:
1.924.117 input token (termasuk 832.000 cached input) dan
206.585 output token (termasuk 17.608 reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang.
[Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/observed-cli-usage.json) mempertahankan
nilai mentah serta hash result. Observasi ini belum memverifikasi usage
billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi 2213 session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.

Agent utama memeriksa source, test dan binding artefak. Subagent reviewer
melaporkan tidak memiliki akses filesystem atau shell, sehingga review
independen tidak terlaksana. Catatan ini tidak dihitung sebagai hasil
"tanpa temuan" atau verifikasi hasil terminal independen.

Sebanyak 2008 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 2021 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena
`MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Kelengkapan sampel tidak
memberi izin pooling atau membuktikan reliabilitas. Penutupan EXP-03 dan
analisis akhir EXP-04 tetap terpisah.

- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220/final-verification.json)

Antrean berada pada batch 23 dengan `automaticDispatch=false`. Batch 23 belum
diotorisasi atau dijalankan.
