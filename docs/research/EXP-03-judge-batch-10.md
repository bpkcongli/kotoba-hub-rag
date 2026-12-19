# EXP-03: judge batch 10 melalui Orbit

Batch 10 selesai: **99 respons valid, 1 gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh 100 sesi baru terminal;
UNKNOWN 0, sesi aktif 0. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 10 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/authorization.json) mengikat tepat 100 ID frozen batch 10,
hash batch, export frozen dan receipt batch 09. Dependensinya adalah primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2,
serta ledger batch 01-09 dengan empat lapisan recovery berizin.
Seluruh task batch 10 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher memakai `--ignore-user-config` dengan konfigurasi efektif eksplisit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Persetujuan dan pelaksanaan

Automatic approval review semula menolak peluncuran sebelum proses berjalan,
karena persetujuan payload penelitian dan potensi biaya Orbit dianggap belum
cukup spesifik. Tidak ada sesi atau checkpoint baru pada percobaan itu.
[Penolakan awal](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/approval-hold.json) dan
[verifikasi sebelum dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/verification.json) tetap disimpan.

Peneliti kemudian menyatakan: "Saya menyetujui eksekusi batch 10", sebagai
jawaban langsung atas permintaan persetujuan pengiriman prompt/rubric/packet
100 task ke Orbit serta penggunaan saldo/kuota existing dengan biaya aktual
belum terverifikasi. [Persetujuan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/dispatch-consent.json) mengikat
otorisasi dan hash penolakan awal. Peluncuran berikutnya diizinkan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch10-orbit-20261220`
menyalin 900 outcome terpilih dan metadata recovery dari batch 09.
Seluruh 4.500 artefak baseline dan sumbernya tetap identik. Export frozen
memakai symlink; identity key disalin dengan hash identik.

Sesi berlangsung pada **20-12-2026 00:43:10 sampai
20-12-2026 01:13:32 WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 99 / 1 / 0 |
| Task batch 10 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 1000 / 996 / 4 |
| Attempt aktual kumulatif / gagal | 1011 / 15 |
| Task judge belum dicoba seluruh antrean | 1.333 |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Kegagalan yang dipertahankan

Segmen pertama berhenti setelah delapan sesi terminal: tujuh valid dan satu
respons gagal schema strict karena `taskId` kehilangan dua karakter heksadesimal
(71 karakter dibanding 73 yang diwajibkan). Hash request cocok; sesi selesai
normal dengan exit code 0, satu turn selesai dan nol error/tool eksternal.
[Diagnosis](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/failure-diagnostic.json) dan respons asli tetap disimpan.

Guard rekonsiliasi yang tersedia menerima kegagalan terminal tersebut.
[Rekonsiliasi kelanjutan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/continuation-failure-reconciliation.json)
mengikat hash result serta tepat 92 task yang belum dicoba.
Kelanjutan memakai otorisasi batch yang sama; delapan task terminal tidak
dikirim ulang. Tidak ada perbaikan respons atau retry task gagal. Kegagalan
tersebut tetap tanpa skor semantik dan masuk denominator reliability.

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight identik
pada 2.400 baris impor sebelumnya. Audit akhir mengubah tepat 100 baris
task yang diotorisasi, memverifikasi freeze manusia, export dan lineage recovery.
Rekonsiliasi memeriksa 1011 session ID aktual unik. Seluruh baseline,
ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama. Subagent reviewer pada persiapan tidak
memiliki tool filesystem/terminal, sehingga review repository independen
tidak terlaksana.

Sebanyak 808 outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup 819 attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 10](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/workspace-manifest.json)
- [Snapshot launcher](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/launcher/manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/final-verification.json)
- [Antrean setelah batch 10](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-10-orbit-20261220/queue-state-after-batch-10.json)

Antrean menunjuk batch 11 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
