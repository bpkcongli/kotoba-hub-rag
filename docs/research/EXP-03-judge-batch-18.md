# EXP-03: judge batch 18 melalui Orbit

Batch 18 **parsial / HOLD: 93 respons valid, 1 gagal dan enam task belum dicoba**
dari 100 task yang diotorisasi. Sebanyak 94 sesi telah terminal; UNKNOWN 0, sesi aktif 0.
EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 18 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/authorization.json) dan
[persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/dispatch-consent.json) mengikat tepat
100 ID frozen batch 18, hash batch, export frozen dan receipt batch 17.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 serta ledger batch 01-17 dengan empat lapisan recovery berizin.
Seluruh task batch 18 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator serta batas retry
request/stream client nol. Pembelian kredit dan fallback dinonaktifkan.
Launcher memakai `--ignore-user-config`.

## Pelaksanaan

Client sementara existing digunakan kembali dan versinya diverifikasi sebelum
dispatch. [Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/environment.json) mencatat versi
serta izin eksekusi yang diperlukan untuk dispatch. Config global, permission
filesystem dan mount tidak diubah.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch18-orbit-20261220`
menyalin 1.700 outcome terpilih beserta metadata recovery dari batch 17.
Seluruh 8.500 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt dari antrean batch 17.

Pelaksanaan memakai 1 segmen dispatch. Seluruh respons asli dan log dipertahankan. Satu sesi gagal dengan exit code 1 setelah stream Orbit terputus saat decoding response body. Tidak ada turn selesai atau tool event. Dua sesi lain yang sudah aktif dibiarkan terminal; hasil akhirnya 93 valid dan satu gagal. Enam task tanpa checkpoint belum dikirim. Diagnosis offline mengonfirmasi bahwa guard menolak kelanjutan biasa untuk error transport ini, termasuk dengan hash result yang cocok; pengecualian exit code 1 hanya menerima batas penggunaan. Tidak ada retry, perbaikan respons, atau perubahan guard.

Sesi berlangsung pada **20-12-2026 06:10:55 sampai
20-12-2026 06:37:21 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 94 |
| Respons valid / gagal / UNKNOWN | 93 / 1 / 0 |
| Task batch 18 belum dicoba | 6 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 1794 / 1787 / 7 |
| Attempt aktual kumulatif / gagal | 1805 / 18 |
| Task judge belum dicoba seluruh antrean | 539 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 94 baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa 1805 session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Agent utama melakukan pemeriksaan perilaku dan integritas artefak;
review repository independen tidak dilakukan pada batch ini.

Sebanyak 1602 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 1613 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 18](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/audit/analysis.json)
- [Diagnosis failure dan uji guard offline](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/failure-diagnostic.json)
- [Usulan scope pemulihan, belum diotorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/recovery-scope-proposal.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/final-verification.json)
- [Antrean setelah batch 18](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-orbit-20261220/queue-state-after-batch-18.json)

Antrean tetap pada batch 18 dengan `automaticDispatch=false`.
Pemulihan memerlukan keputusan eksplisit untuk enam task yang belum dicoba
dan, bila dikehendaki peneliti, satu retry terhadap task gagal. Keduanya perlu
scope recovery berikat hash; tidak ada izin retry baru pada receipt ini.
Batch 19 belum diotorisasi.
