# EXP-03: pemulihan kedua judge batch 18 melalui Orbit

Tanggal: 20 Desember 2026. **Satu retry selesai dengan respons valid dan tanpa
failure baru. Batch 18 selesai: 100 valid terpilih dari 102 attempt aktual.**
Kedua failure asli batch 18 tetap disimpan. EXP-03 masih terbuka.

Peneliti awalnya mengotorisasi batch 19, lalu memilih: "Pulihkan dahulu:
setujui satu retry failure batch 18". Otorisasi ini hanya mencakup attempt
kedua task `abd417440405fab8f31ae191485541bd16587f17245816bcb76b1838b64234a6-evaluate`.
Hash result asli adalah
`ecd90fa7594314692329f80fbe33ff4fe7c7d787b7971a5e382f8190f7e6baa3`.
Task tersebut gagal pada attempt pertama dalam pemulihan sebelumnya; ini
bukan attempt ketiga untuk failure awal batch 18.

Workspace baru menyalin 8.995 artefak baseline dan mempertahankan seluruh
9.000 artefak ledger sebelumnya. Metadata recovery v6 mengikat otorisasi,
receipt/audit, hash failure serta lima lapisan recovery sebelumnya. Lapisan
keenam hanya menerima satu retry tersebut. Siklus, lapisan ketujuh, task baru
dalam otorisasi ini dan attempt ketiga ditolak. Guard kelanjutan biasa pada
`attempts.ts` tetap dipertahankan. Pemilihan hasil mengikuti
`LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`, tanpa membandingkan skor.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY` dipertahankan. Retry request/stream client nol; tidak ada
fallback atau pembelian kredit. Sesi berlangsung pada **20 Desember 2026,
07:06:28 sampai 07:07:09 WIB**. Checkpoint ditulis sebelum dispatch.

| Ukuran | Jumlah |
| --- | --- |
| Sesi retry / valid / gagal / UNKNOWN | 1 / 1 / 0 / 0 |
| Task baru dalam pemulihan / sesi aktif | 0 / 0 |
| Batch 18 terpilih / valid / gagal | 100 / 100 / 0 |
| Batch 18 attempt aktual / failure asli disimpan | 102 / 2 |
| Kumulatif outcome terpilih / valid / gagal | 1800 / 1794 / 6 |
| Kumulatif attempt aktual / gagal | 1813 / 19 |
| Task judge belum dicoba | 533 |
| Sampel manusia terminal | 480 / 480 |

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test
recovery. Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor. Audit akhir mengubah tepat satu
baris task berizin dan memverifikasi 1.813 session ID unik serta 13 failure
asli recovery. Ledger sebelumnya, rating manusia dan export frozen tetap
identik. Agent utama memeriksa source, test serta artefak; subagent tidak
menyediakan akses filesystem/terminal, sehingga tidak ada klaim review
repository independen.

Client melaporkan 19.996 input token (termasuk 8.320 cached input) dan 1.569
output token (termasuk 85 reasoning output) untuk satu sesi retry. Subset cache
dan reasoning tidak dijumlahkan ulang. [Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v2-20261220/observed-cli-usage.json)
terpisah dari usage billable dan billing provider yang belum terverifikasi.
Biaya, served revision dan retry internal provider yang tidak teramati tetap
null. Sampel terminal tidak memberi izin pooling ICC lintas
provider; `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED` tetap berlaku.
Pemulihan menghapus HOLD transport batch 18. Permintaan awal peneliti tetap
menjadi otorisasi terpisah untuk batch 19; tidak ada izin batch 20.

- [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v2-20261220/authorization.json)
- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v2-20261220/receipt.json)
- [Audit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v2-20261220/audit/analysis.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v2-20261220/final-verification.json)
