# EXP-03: pemulihan judge batch 05, putaran kedua

Tanggal: 19 Desember 2026. **Pemulihan kedua selesai: 26 respons valid dan
0 kegagalan dari 26 sesi baru.** Tiga sesi merupakan retry manual dan 23
merupakan attempt pertama. Batch 05 sudah memiliki 100 outcome terpilih
(100 valid/0 gagal) dari 106 attempt aktual. EXP-03 tetap terbuka.

## Otorisasi dan riwayat

Peneliti meminta: "Tolong ulangi sesi yang gagal dan lanjutkan pengerjaan sesi
yang belum dijalankan di batch 5". [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/authorization.json)
mengikat tiga hash hasil gagal terbaru dan 23 ID belum dicoba. Tiga retry
putaran pertama yang sudah valid tidak dikirim ulang. Maksimal satu retry per
failure terbaru; tidak ada izin attempt ketiga atau batch 06.

[Segmen awal batch 05](EXP-03-judge-batch-05.md) menutup 44 sesi: 41 valid dan
tiga gagal transport. Pemulihan pertama, yang diminta peneliti, menjalankan
36 sesi baru: tiga retry valid, 30 attempt pertama valid, serta tiga failure
baru pada attempt pertama. Satu respons gagal schema; dua sesi gagal mengirim
request. Launcher berhenti dengan 23 task belum dicoba.
[Receipt putaran pertama](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v1-20261219/receipt.json)
mencatat 477 outcome terpilih dan 483 attempt aktual. Rencana melanjutkan
23 task tanpa retry sempat disiapkan, tetapi tidak pernah dikirim; permintaan
terbaru menggantinya dengan tiga retry dan 23 attempt pertama.

## Workspace dan konfigurasi

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch05-recovery-v2-20261219`
menyalin 2.370 artefak baseline. Seluruh 2.385 artefak ledger sebelumnya tetap
utuh, termasuk 15 artefak tiga failure yang akan diulang. Export frozen
memakai symlink dan identity key disalin dengan hash identik.

Provider tetap `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan auth `ORBIT_API_KEY`. Concurrency
maksimum tiga; retry request/stream client dan retry otomatis nol. Pembelian
kredit serta fallback provider/model dinonaktifkan. Prompt, rubric, packet,
dataset, output main, rating manusia dan kebijakan sumber skor tetap.

Metadata recovery v3 mempertahankan tiga lapisan: pemulihan batch 03,
pemulihan pertama batch 05, lalu putaran kedua batch 05. Verifier mencocokkan
cohort, urutan lapisan, hash otorisasi/receipt/audit dan seluruh artefak asli;
siklus atau lapisan keempat ditolak. Hasil yang sudah pernah diulang ditolak
sebagai calon retry agar tidak menghasilkan attempt ketiga.

Kegagalan schema exit code 0 dan dua kegagalan koneksi exit code 1 hanya
diterima untuk tiga result yang terikat otorisasi putaran kedua. Log asli,
respons dan klasifikasi failure tidak diubah. Retry memakai `attemptNumber=2`
dan `priorResultSha256`, sedangkan 23 sesi lainnya memakai attempt pertama.
Analyzer memilih attempt terbaru yang diotorisasi tanpa membandingkan skor;
retry gagal tetap menjadi hasil terpilih gagal.

## Hasil dan verifikasi

Sesi putaran kedua berlangsung pada **17:31:01–17:39:29 WIB**.
Ketiga retry menghasilkan 3 respons valid. Seluruh
23 task belum dicoba mencapai status terminal; tidak ada sesi aktif atau UNKNOWN.

| Ukuran                                               | Jumlah         |
| ---------------------------------------------------- | -------------- |
| Sesi putaran kedua / valid / gagal                   | 26 / 26 / 0    |
| Retry manual / attempt pertama                       | 3 / 23         |
| Batch 05 terpilih / valid / gagal                    | 100 / 100 / 0  |
| Batch 05 attempt aktual / failure asli dipertahankan | 106 / 6        |
| Kumulatif task terpilih / valid / gagal              | 500 / 497 / 3  |
| Kumulatif attempt aktual / valid / gagal             | 509 / 497 / 12 |
| Slot sampel terminal / seluruh sampel                | 480 / 480      |
| Task judge belum dicoba                              | 1.833          |

Empat berkas test scoring/provider/reconciliation/recovery lulus, termasuk
tujuh test perilaku recovery. Typecheck, lint dan format lulus dengan Node
24.22.3. Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir
mengubah tepat 26 baris yang diotorisasi, memverifikasi seluruh hash artefak
terpilih dan memastikan 509 session ID aktual unik. Source TypeScript
sesuai snapshot saat dispatch. Seluruh ledger lama, salinan baseline, freeze
manusia serta bukti pemulihan sebelumnya tetap identik.

Accounting mempertahankan sembilan failure asli pemulihan: tiga dari batch 03
dan enam dari batch 05. Salinan workspace tidak dihitung sebagai call baru.
Usage, biaya, served revision dan retry internal provider yang belum
terverifikasi tetap null, bukan nol. Log koneksi putaran pertama memuat satu
event menunggu/reconnecting; itu dipertahankan sebagai observasi client,
bukan bukti jumlah retry internal provider atau biaya nol.

Sampel manusia terminal pada 480/480 slot, termasuk failure dan output
unavailable. Sebanyak 308 outcome terpilih berasal dari Orbit dan 192 dari
login ChatGPT; riwayat aktual Orbit mencakup 317 attempt. ICC Q4/Q3 tetap null
karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Kelengkapan sampel tidak
mengizinkan pooling provider atau membuktikan reliabilitas judge.

Review subagent hanya mencakup logika yang disampaikan agent utama, tanpa
akses filesystem/terminal. Verifikasi repository dan test dilakukan agent
utama; tidak ada klaim validasi manusia tambahan. Penutupan EXP-03, keputusan
sumber skor serta analisis akhir EXP-04 tetap terpisah.

- [Receipt putaran kedua](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/launcher/manifest.json)
- [Verifikasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/verification.json)
- [Antrean setelah pemulihan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219/queue-state-after-recovery.json)

Antrean menunjuk batch 06 dengan `automaticDispatch=false`. Batch berikutnya
belum diotorisasi.
