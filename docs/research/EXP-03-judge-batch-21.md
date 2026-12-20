# EXP-03: judge batch 21 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 21 terminal: 99 respons valid dan satu failure schema dari 100 sesi
baru. Tidak ada UNKNOWN atau task batch yang belum dicoba.** EXP-03 masih
terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 21 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
Otorisasi terikat tepat 100 ID frozen serta hash batch, export dan receipt
batch 20. Tidak ada izin batch 22 atau retry tambahan.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01-20 dengan enam lapisan
recovery berizin. Seluruh task batch 21 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch21-orbit-20261220`
menyalin 2.000 outcome terpilih serta metadata recovery v6. Seluruh 10.000
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, 08:10:44 sampai 08:39:49 WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 99 / 1 / 0 |
| Task batch belum dicoba / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 2100 / 2093 / 7 |
| Attempt aktual kumulatif / gagal | 2113 / 20 |
| Task judge belum dicoba seluruh antrean | 233 |
| Sampel manusia terminal | 480 / 480 |

Segmen awal berhenti setelah 20 sesi: 19 valid dan satu failure schema karena
field wajib `assessment.ratings.syllabus_compliance.reason` tidak tersedia.
[Diagnosis](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/failure-diagnostic.json)
dan respons asli tetap disimpan. Setelah
[rekonsiliasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/failure-reconciliation-v2.json),
kelanjutan hanya mengirim 80 task yang belum dicoba. Seluruh 100 artefak
segmen pertama tetap identik; failure tidak mendapat skor semantik atau retry.

Kumulatif mencakup 13 failure asli recovery yang dipertahankan. Salinan
baseline tidak dihitung sebagai call baru. Batch 18 tetap memiliki 100 valid
terpilih dari 102 attempt aktual. Usage billable, biaya, served revision dan retry
internal provider yang tidak teramati tetap null.

Seluruh 100 sesi memiliki observasi token dari client:
1.926.210 input token (termasuk
832.000 cached input) dan
200.425 output token (termasuk
17.400 reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang. [Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/observed-cli-usage.json)
mempertahankan setiap nilai mentah dan hash result. Angka client belum
memverifikasi usage billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi 2113 session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.
Agent utama memeriksa source, test dan binding artefak. Review subagent
terbatas pada cuplikan prosedur dari parent, tanpa akses filesystem atau
verifikasi hasil terminal independen.

Sebanyak 1908 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 1921 attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik.
ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak memberi izin pooling atau membuktikan reliabilitas.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/authorization.json)
- [Persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/dispatch-consent.json)
- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/workspace-manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/final-verification.json)

Antrean berada pada batch 22 dengan `automaticDispatch=false`. Batch 22 belum
diotorisasi atau dijalankan.
