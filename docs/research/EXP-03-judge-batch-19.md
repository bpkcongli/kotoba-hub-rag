# EXP-03: judge batch 19 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 19 selesai: 100 respons valid dari 100 sesi
baru, tanpa failure, UNKNOWN atau task batch yang belum dicoba.** EXP-03 masih
terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 19 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan." Ketika guard
menemukan failure transport baru pada pemulihan batch 18, peneliti memilih:
"Pulihkan dahulu: setujui satu retry failure batch 18".
[Pemulihan kedua batch 18](EXP-03-judge-batch-18-recovery-v2.md) diselesaikan
terlebih dahulu dengan satu respons valid. Otorisasi batch 19 tetap terpisah,
terikat tepat 100 ID frozen serta hash batch, export dan receipt pemulihan.
Tidak ada izin batch 20 atau retry tambahan.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01–18 dengan enam lapisan
recovery berizin. Seluruh task batch 19 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch19-orbit-20261220`
menyalin 1.800 outcome terpilih serta metadata recovery v6. Seluruh 9.000
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, 07:08:52 sampai 07:36:41 WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch belum dicoba / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 1900 / 1894 / 6 |
| Attempt aktual kumulatif / gagal | 1913 / 19 |
| Task judge belum dicoba seluruh antrean | 433 |
| Sampel manusia terminal | 480 / 480 |

Kumulatif mencakup 13 failure asli recovery yang dipertahankan. Salinan
baseline tidak dihitung sebagai call baru. Batch 18 tetap memiliki 100 valid
terpilih dari 102 attempt aktual. Usage billable, biaya, served revision dan retry
internal provider yang tidak teramati tetap null.

Seluruh 100 sesi memiliki observasi token dari client: 1.917.477 input token
(termasuk 823.680 cached input) dan 202.533 output token (termasuk 16.934
reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang. [Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/observed-cli-usage.json)
mempertahankan setiap nilai mentah dan hash result. Angka client belum
memverifikasi usage billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi 1913 session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.
Agent utama memeriksa source, test dan artefak. Subagent tidak menyediakan
akses filesystem/terminal, sehingga tidak ada klaim review repository independen.

Sebanyak 1708 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 1721 attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik.
ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak memberi izin pooling atau membuktikan reliabilitas.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/authorization.json)
- [Persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/dispatch-consent.json)
- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/workspace-manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/final-verification.json)

Antrean berada pada batch 20 dengan `automaticDispatch=false`. Batch 20 belum
diotorisasi atau dijalankan.
