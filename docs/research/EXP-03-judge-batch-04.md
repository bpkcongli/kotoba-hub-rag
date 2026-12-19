# EXP-03: judge batch 04 melalui Orbit

Tanggal: 19 Desember 2026. **Batch 04 selesai: 99 penilaian valid dan satu
kegagalan validasi yang dipertahankan.** Tepat 100 task unik dicoba, tanpa
retry, sesi aktif atau UNKNOWN. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 4 untuk penilaian judge EXP-03
menggunakan provider Orbit". [Otorisasi batch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/authorization.json)
mengikat tepat 100 ID batch 04, hash batch, export dan konfigurasi provider.
Seluruh task termasuk sampel audit manusia. Dependensinya tetap primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2, serta lineage
pemulihan batch 03. Batch berikutnya belum diotorisasi.

Provider tetap `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan env auth `ORBIT_API_KEY`.
Concurrency maksimum tiga. Retry operator, request dan stream client nol;
fallback model/provider dan pembelian kredit dinonaktifkan. Prompt, rubric,
packet, dataset, rating manusia dan output main tetap.

## Workspace dan guard

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch04-orbit-20261219` menyalin 300
outcome terpilih dan metadata recovery. Export frozen yang sama dirujuk melalui
symlink; identity key disalin dengan hash identik. Workspace lama dan seluruh
kegagalan asli tetap tersimpan.

Launcher sebelumnya mensyaratkan otorisasi recovery batch 03 untuk semua
dispatch pada workspace recovery. Penyesuaian terbatas pada
`tools/exp-03-scoring/{sessions,recovery,analysis}.ts` membedakan otorisasi
batch baru dari retry historis. Otorisasi biasa menolak seluruh ID recovery
dan seluruh ID pada ledger asli. Pemilihan task tetap hanya mengambil ID tanpa
artefak attempt, memeriksa batch/keanggotaan otorisasi, dan menahan checkpoint
belum selesai. Metadata retry tetap khusus scope historis yang disetujui.
Accounting kini mencakup attempt batch berikutnya, mengecualikan salinan
baseline, dan mempertahankan seluruh attempt gagal asli.

## Pelaksanaan dan kegagalan

Sesi model berlangsung pada **11:24:30.226 sampai 12:00:17.172 WIB**.
Segmen pertama berhenti setelah 18 outcome: 17 valid dan satu gagal validasi.
Segmen kedua menyelesaikan 82 task belum dicoba, seluruhnya valid. Exit code
launcher masing-masing 1 dan 0; ringkasan dispatch mempertahankan keduanya.

Task gagal `a35defd7906d87e725b824621689a245f44537c2c9b9b141fd25b23053200f0a-generate`
mencatat 60 klaim, terdiri dari 36 `SUPPORTED` dan 24 `UNSUPPORTED`, tetapi
melaporkan faithfulness `NOT_EVALUABLE` dengan nilai null. Validator menolak
ketidaksesuaian skor dengan inventaris tersebut. Client menyelesaikan satu
turn dengan exit code 0, tanpa timeout, error event atau tool eksternal.
Ini kegagalan respons judge, bukan bukti gangguan transport atau batas kuota.

[Diagnostik kegagalan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/failure-diagnostic.json)
dan [rekonsiliasi kelanjutan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/failure-reconciliation-02.json)
mengikat result/log/response dengan hash. Guard `assertReconciledFailure` yang
sudah tersedia menerima kegagalan validasi exit code 0 berdasarkan hash result
dan audit event. Kelanjutan hanya menyelesaikan task belum dicoba dalam
otorisasi 100 task yang sama. Respons gagal tidak diperbaiki atau diulang;
kebijakan kegagalan tidak diubah.

| Ukuran                                     | Jumlah        |
| ------------------------------------------ | ------------- |
| Task batch 04 / attempt baru               | 100 / 100     |
| Respons lulus impor strict / gagal         | 99 / 1        |
| Retry / UNKNOWN / sesi aktif               | 0 / 0 / 0     |
| Tool eksternal / error event               | 0 / 0         |
| Outcome terpilih kumulatif / valid / gagal | 400 / 397 / 3 |
| Attempt aktual kumulatif / valid / gagal   | 403 / 397 / 6 |
| Task judge belum dicoba                    | 1.933         |
| Slot sampel terminal / seluruh sampel      | 413 / 480     |
| Task judge sampel tersisa                  | 67            |

## Audit dan verifikasi

Preflight lulus empat berkas test scoring/reconciliation/provider/recovery,
typecheck tooling, lint dan format dengan Node 24.22.3. Test tambahan menolak
otorisasi biasa untuk task lama/recovery, menjaga hash authority retry, dan
menghitung attempt batch baru tanpa menggandakan baseline. Audit preflight
identik pada seluruh 2.400 baris impor sebelumnya.

Audit akhir mengubah tepat 100 baris sesuai scope batch 04. Seluruh 1.500
artefak sebelumnya dan salinannya tetap identik, beserta 1.160 artefak ledger
sebelum recovery. Audit memverifikasi 2.000 hash artefak terpilih. Riwayat aktual
memiliki 403 session ID unik dan 2.015 artefak logis, tanpa menghitung salinan
sebagai model call baru. Source TypeScript sesuai snapshot sebelum dispatch;
config global, rating frozen dan bukti recovery tetap utuh.

Cohort terpilih mencakup 208 hasil Orbit dan 192 hasil login ChatGPT historis.
Dengan tiga kegagalan yang diulang pada batch 03, riwayat aktual Orbit mencakup
211 attempt. ICC Q4/Q3 tetap null karena sampel belum lengkap dan pooling
provider ditahan oleh `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Usage,
biaya, served revision dan retry internal provider tetap null jika tidak
terverifikasi. Tidak ada klaim biaya nol atau penutupan EXP-03/EXP-04.

Review subagent terbatas pada ringkasan logika dari agent utama; filesystem dan
terminal tidak tersedia. Tidak ada defect terkonfirmasi dari cakupan tersebut.
Pemeriksaan file, test dan evidence dilakukan agent utama, tanpa klaim review
filesystem independen atau validasi manusia tambahan.

- [Receipt batch 04](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/launcher/manifest.json)
- [Antrean setelah batch 04](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/queue-state-after-batch-04.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/verification.json)

Antrean menunjuk batch 05 dengan `automaticDispatch=false`. Batch 05 belum
dijalankan dan memerlukan permintaan peneliti berikutnya.
