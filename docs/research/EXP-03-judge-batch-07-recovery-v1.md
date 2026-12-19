# EXP-03: pemulihan judge batch 07 melalui Orbit

Tanggal: 19 Desember 2026. **Pemulihan selesai: 51 respons valid,
0 gagal dari 51 sesi baru.** Dua sesi merupakan retry manual dan
49 merupakan attempt pertama.
Batch 07 memiliki 100 outcome terpilih
(100 valid/0 gagal),
dari 102 attempt aktual. EXP-03 tetap terbuka.

## Otorisasi dan riwayat

Peneliti meminta: "Tolong retry sesi yang gagal dan lanjutkan sesi yang belum dijalankan di batch 7".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/authorization.json) mengikat dua hash failure asli
dan 49 ID task yang belum dicoba, maksimum 51 sesi melalui Orbit. Setiap
failure hanya mendapat satu retry; tidak ada izin attempt ketiga atau batch 08.

[Segmen awal batch 07](EXP-03-judge-batch-07.md) menutup 51 sesi: 49 valid dan
dua gagal. Failure recommend menyalin request hash menjadi 66 karakter.
Failure evaluate menghasilkan respons, tetapi mencatat satu error koneksi.
Keduanya dipertahankan tanpa impor skor semantik. Guard kelanjutan biasa
menahan 49 task tersisa sampai peneliti mengotorisasi pemulihan ini.

## Workspace dan pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch07-recovery-v1-20261219`
menyalin 3.245 artefak baseline. Seluruh 3.255 artefak ledger sebelumnya tetap
identik, termasuk sepuluh artefak dua failure yang diulang. Export frozen
memakai symlink dan identity key disalin dengan hash identik.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; batas retry request/stream
client dikonfigurasi nol. Pembelian kredit serta fallback dinonaktifkan.
Config global, prompt, rubric, packet, dataset, output main dan rating manusia
dipertahankan. Direktori sementara memakai filesystem proyek mengikuti
penanganan quota `/tmp` pada segmen awal.

Metadata recovery v4 menambahkan lapisan keempat khusus batch 07 di atas
pemulihan batch 03 dan dua pemulihan batch 05. Verifier mengikat cohort,
otorisasi, receipt/audit serta hash semua artefak asli; siklus dan lapisan
kelima ditolak. Dua jenis failure asli diterima hanya pada otorisasi baru
yang terikat hash. Guard kelanjutan biasa pada `attempts.ts` tidak diubah.
Retry memakai `attemptNumber=2` dan `priorResultSha256`; task baru memakai
attempt pertama. Pemilihan memakai `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`,
tanpa membandingkan skor. Retry gagal tetap dipilih sebagai hasil gagal.

Sesi pemulihan berlangsung pada **19:14:28-19:28:05 WIB**. Kedua retry terminal dengan
2 respons valid. Tidak ada sesi aktif atau UNKNOWN.

| Ukuran | Jumlah |
| --- | --- |
| Sesi pemulihan / valid / gagal | 51 / 51 / 0 |
| Retry manual / attempt pertama | 2 / 49 |
| Scope pemulihan belum dicoba | 0 |
| Batch 07 terpilih / valid / gagal | 100 / 100 / 0 |
| Batch 07 attempt aktual / failure asli dipertahankan | 102 / 2 |
| Kumulatif outcome terpilih / valid / gagal | 700 / 697 / 3 |
| Kumulatif attempt aktual / valid / gagal | 711 / 697 / 14 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |
| Task judge belum dicoba seluruh antrean | 1.633 |

## Verifikasi dan batas hasil

Empat suite scoring/provider/reconciliation/recovery lulus: 25 test perilaku,
termasuk sembilan test recovery. Typecheck tooling, lint dan format lulus
dengan Node 24.22.3. Preflight identik pada 2.400 baris impor sebelumnya.
Audit akhir mengubah tepat 51 baris yang diotorisasi dan memverifikasi
711 session ID aktual unik. Semua baseline, ledger lama, freeze manusia,
dan bukti pemulihan sebelumnya tetap identik. Source TypeScript sesuai
snapshot dispatch. Pemeriksaan repository dilakukan agent utama; subagent
hanya meninjau ringkasan logika tanpa akses filesystem atau terminal.

Accounting mempertahankan sebelas failure asli pemulihan: tiga dari batch 03,
enam dari batch 05 dan dua dari batch 07. Salinan baseline tidak dihitung
sebagai call baru. Usage, biaya, served revision dan retry internal provider
yang belum terverifikasi tetap null. Event reconnect pada attempt asli tetap
disimpan sebagai observasi client, tanpa klaim jumlah retry internal provider.

Sebanyak 508 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 519 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak mengizinkan pooling atau membuktikan reliabilitas judge.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Receipt pemulihan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/verification.json)
- [Antrean setelah pemulihan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219/queue-state-after-recovery.json)

Antrean menunjuk batch 08 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
