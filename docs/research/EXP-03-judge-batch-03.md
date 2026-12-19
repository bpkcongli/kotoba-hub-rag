# EXP-03: judge batch 03 melalui Orbit

Tanggal: 19 Desember 2026. Batch 03 berstatus **PARTIAL_HELD_TRANSPORT_TIMEOUT**:
32 dari 100 sesi telah dicoba, dengan 29 penilaian valid dan tiga kegagalan
transport. Sebanyak 68 task belum dicoba. EXP-03 tetap terbuka.

Peneliti meminta: "Tolong jalankan batch 3 untuk penilaian judge EXP-03
menggunakan provider Orbit". [Otorisasi batch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/authorization.json)
mengikat tepat 100 ID pada batch 03, hash export dan konfigurasi provider.
Dependensinya tetap primer `exp-03-amended-primary-v1`, penilaian manusia
terkunci, instrumen EVAL-02 v2, serta antrean frozen. Otorisasi ini memakai
kredensial Orbit existing, tanpa pembelian kredit atau izin batch berikutnya.

## Konfigurasi dan pelaksanaan

Provider dipin ke `orbit`, endpoint
`https://orbit.digitalcommunitylabs.com/api/v1`, model `gpt-6.1-sol`, reasoning
`medium`, dan env auth `ORBIT_API_KEY`. Concurrency maksimum tiga sesi;
retry aplikasi, request dan stream client nol. Provider/model fallback mati.
Prompt, rubric, packet, rating manusia dan output main tetap.

Launcher sebelumnya membatasi otorisasi Orbit pada delapan task sisa batch 02.
Perubahan pada `tools/exp-03-scoring/provider.ts` menerima 1 sampai 100 ID
unik, dengan jumlah persis sesuai otorisasi, concurrency tiga dan retry nol.
`sessions.ts` juga mencocokkan nomor batch. Otorisasi delapan task historis
tetap berbatas delapan; source launcher aktual disimpan sebelum dispatch.

Preflight memverifikasi 100 task tanpa artefak attempt, seluruh 1.000 hash
artefak sesi historis, konfigurasi provider dan snapshot manusia. Tiga berkas
test, typecheck khusus tooling dan lint lulus sebelum dispatch.

Pelaksanaan berlangsung pada **08:41:42.903 sampai 08:56:15.679 WIB**.
Launcher berhenti menjadwalkan task baru setelah kegagalan dan menunggu seluruh
sesi aktif selesai; exit code 1 sesuai kebijakan penghentian.

| Hasil batch 03                     | Jumlah |
| ---------------------------------- | ------ |
| Task yang diotorisasi              | 100    |
| Sesi terminal dengan ID unik       | 32     |
| Respons lulus impor strict         | 29     |
| Gagal karena timeout transport     | 3      |
| Belum dicoba                       | 68     |
| Sesi aktif / status ledger UNKNOWN | 0 / 0  |
| Retry aplikasi / klien             | 0 / 0  |
| Pemakaian tool eksternal           | 0      |

## Kegagalan dan batas kelanjutan

Ketiga sesi gagal mencatat `stream disconnected before completion: Transport
error: timeout`, masing-masing satu thread, nol turn selesai, serta dua error
events. Client keluar dengan code 1; timer lokal launcher tidak kedaluwarsa.
Respons terakhir kosong dan status ledger tetap `FAILED`, tanpa skor semantik.
Penyelesaian di backend, usage, biaya serta akar masalah jaringan/provider
tidak terverifikasi.

[Diagnostik kegagalan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/failure-diagnostic.json)
mengikat result/log/response dengan hash. Pemeriksaan offline membuktikan
`assertReconciledFailure` menolak kelanjutan ketiga sesi meskipun hash result
diberikan: exception exit code 1 hanya menerima `CODEX_USAGE_LIMIT`, sedangkan
event aktual menunjukkan timeout transport. Kegagalan ini tidak dilabel ulang
sebagai batas penggunaan. Tidak ada retry, pemanggilan diagnosis berbayar,
perubahan hasil, atau pelonggaran guard.

Melanjutkan 68 task belum dicoba memerlukan keputusan peneliti atas amendemen
aturan kelanjutan. [Usulan berbatas scope](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/continuation-proposal.json)
mempertahankan tiga kegagalan tanpa retry dan belum diotorisasi. Batch 04
tidak dijalankan.

## Audit dan bukti

Audit kumulatif mencatat **232 sesi: 227 valid dan lima gagal**, dengan 2.101
task belum dieksekusi. Sampel manusia memiliki 245/480 slot terminal dan 235
task judge tersisa. Sebanyak 67 output main unavailable tetap tanpa task judge.
Cohort Orbit memiliki 40 sesi; cohort login ChatGPT historis tetap 192 sesi.
ICC Q4/Q3 tetap null karena sampel belum lengkap dan pooling provider ditahan
dengan alasan `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.

Seluruh 1.000 hash artefak historis tetap cocok; audit memverifikasi 1.160 hash
artefak sesi secara keseluruhan dan 232 session ID unik. Hanya 32 baris import
pada task yang dicoba berubah dibanding audit sebelumnya. Rating manusia,
packet frozen dan config global tidak berubah. Retry internal provider,
served revision dan biaya yang tidak terverifikasi tetap null.

Review subagent terbatas pada cuplikan source dan uraian yang diberikan agent
utama, tanpa akses filesystem atau eksekusi test independen. Tidak ada temuan
dari cakupan tersebut; keterbatasannya dicatat pada receipt review. Pemeriksaan
berkas aktual, test dan bukti dilakukan agent utama.

- [Receipt batch 03](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/audit/analysis.json)
- [Antrean setelah batch 03 parsial](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/queue-state-after-batch-03.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/verification.json)
