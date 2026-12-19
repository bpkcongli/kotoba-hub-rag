# EXP-03: pemulihan judge batch 18 melalui Orbit

Tanggal: 20 Desember 2026. **Ketujuh sesi pemulihan terminal: 6 respons valid,
1 gagal baru. Status keseluruhan batch tetap HOLD.** Satu sesi merupakan retry manual dan
enam sesi merupakan attempt pertama. Batch 18 memiliki 100 outcome terpilih
(99 valid/1 gagal) dari 101 attempt aktual. EXP-03 tetap terbuka.

## Otorisasi dan riwayat

Peneliti menyatakan: "Iya, saya menyetujui pemulihan satu retry untuk task gagal dan enam task yang belum dicoba".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/authorization.json) dan
[persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/dispatch-consent.json) mengikat satu hash failure asli
beserta enam ID task yang belum dicoba, maksimum tujuh sesi melalui Orbit.
Seluruh scope tujuh sesi dijalankan. Tidak ada izin retry untuk failure baru, attempt ketiga atau batch 19.

[Segmen awal batch 18](EXP-03-judge-batch-18.md) menutup 94 sesi:
93 valid dan satu gagal transport. Stream terputus saat decoding response body,
exit code 1, tanpa turn selesai atau tool event. Guard kelanjutan biasa menahan
enam task tersisa. Failure asli, receipt, diagnosis dan proposal awal tetap
tersimpan; proposal historis berstatus belum diotorisasi digantikan untuk scope
ini oleh otorisasi baru, tanpa menulis ulang bukti tersebut.

## Workspace dan pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch18-recovery-v1-20261220`
menyalin 8.965 artefak baseline. Seluruh 8.970 artefak ledger sebelumnya tetap
identik, termasuk lima artefak failure yang diulang. Export frozen memakai
symlink dan identity key disalin dengan hash identik.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; batas retry request/stream
client nol. Pembelian kredit dan fallback dinonaktifkan. Config global,
prompt, rubric, packet, dataset, output main dan rating manusia dipertahankan.
[Catatan lingkungan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/environment.json) mencatat versi client dan direktori sementara.

Metadata recovery v5 menambahkan lapisan kelima khusus batch 18 di atas
pemulihan batch 03, dua pemulihan batch 05, dan pemulihan batch 07.
Verifier mengikat cohort, otorisasi, receipt/audit dan hash semua artefak asli;
siklus, lapisan keenam dan attempt ketiga ditolak. Failure transport asli
hanya diterima dengan klasifikasi pesan yang sesuai dan otorisasi berikat hash.
Guard kelanjutan biasa pada `attempts.ts` tidak diubah.

Retry memakai `attemptNumber=2` dan `priorResultSha256`; enam task baru memakai
attempt pertama. Pemilihan memakai `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`,
tanpa membandingkan skor. Retry gagal tetap dipilih sebagai hasil gagal.
Sesi berlangsung pada **20-12-2026 06:46:51 sampai 20-12-2026 06:50:22 WIB**.
Checkpoint ditulis sebelum dispatch; respons diperiksa terhadap request dan assessment frozen.

Retry terhadap failure awal berhasil. Satu failure baru terjadi pada
`abd417440405fab8f31ae191485541bd16587f17245816bcb76b1838b64234a6-evaluate`,
yang merupakan attempt pertama. Stream kembali terputus saat decoding response body,
exit code 1, tanpa turn selesai atau tool event. Respons kosong dan kedua error
event dipertahankan. Seluruh enam task yang sebelumnya belum dicoba telah
dijalankan; tidak ada task scope pemulihan yang belum dicoba. Diagnosis offline
membuktikan guard kelanjutan biasa tetap menolak failure transport ini.
Retry tambahan memerlukan keputusan baru dan tidak dijalankan pada task ini.

| Ukuran | Jumlah |
| --- | --- |
| Sesi pemulihan / valid / gagal | 7 / 6 / 1 |
| Retry manual / attempt pertama | 1 / 6 |
| Scope pemulihan belum dicoba / UNKNOWN / sesi aktif | 0 / 0 / 0 |
| Batch 18 terpilih / valid / gagal | 100 / 99 / 1 |
| Batch 18 attempt aktual / failure asli dipertahankan | 101 / 1 |
| Kumulatif outcome terpilih / valid / gagal | 1800 / 1793 / 7 |
| Kumulatif attempt aktual / gagal | 1812 / 19 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |
| Task judge belum dicoba seluruh antrean | 533 |

## Verifikasi dan batas hasil

Empat suite scoring/provider/reconciliation/recovery lulus: 28 test perilaku,
termasuk sebelas test recovery. Typecheck, lint dan format tooling lulus
dengan Node 24.22.3. Preflight identik pada 2.400 baris impor sebelumnya.
Audit akhir mengubah tepat tujuh baris task yang diotorisasi dan memverifikasi
1812 session ID aktual unik. Semua baseline, ledger lama, freeze manusia
dan bukti pemulihan sebelumnya tetap identik. Source TypeScript sesuai snapshot dispatch.

Agent utama memeriksa source, test dan artefak. Sesi SDET terpisah tidak
menyediakan akses filesystem/terminal; test dan verifikasi repository karena
itu dikerjakan agent utama. Tidak ada klaim review repository independen.

Accounting mempertahankan dua belas failure asli pemulihan: tiga dari batch 03,
enam dari batch 05, dua dari batch 07 dan satu dari batch 18. Salinan baseline
tidak dihitung sebagai call baru. Usage, biaya, served revision dan retry
internal provider yang belum terverifikasi tetap null.

Sebanyak 1608 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 1620 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak mengizinkan pooling atau membuktikan reliabilitas judge.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Receipt pemulihan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/audit/analysis.json)
- [Diagnosis failure baru](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/failure-diagnostic.json)
- [Usulan satu retry tambahan, belum diotorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/recovery-scope-proposal.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/final-verification.json)
- [Antrean setelah pemulihan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220/queue-state-after-recovery.json)

Antrean tetap pada batch 18 / HOLD dengan `automaticDispatch=false`.
Seluruh 100 task batch sudah terminal, tetapi satu failure transport baru
menahan kelanjutan. Pemulihan failure tersebut memerlukan otorisasi terpisah.
Batch 19 belum diotorisasi atau dijalankan.
