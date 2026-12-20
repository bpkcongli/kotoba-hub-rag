# EXP-03: judge dan rekonsiliasi penilaian main

Tooling ini melanjutkan penilaian manusia EXP-03. Dependensinya adalah primer
`exp-03-amended-primary-v1`, paket manusia yang telah dikunci, instrumen
`eval-02-v2`, DS-02 v2, dan kebijakan sumber skor EXP-02 frozen.

Gunakan Node 24.22.3 dari root repository. `verify-freeze` memeriksa snapshot
rating beserta metadata penilai, seluruh binding arsip, packet, serta sumber
asli. `export` membuat direktori baru secara eksklusif. Ekspor berisi 2.333
task untuk output valid; 67 operasi gagal dipertahankan dalam mapping privat.
Sampel manusia tetap 360 parent/480 child, dengan 467 task judge tersedia.

```sh
node --import tsx tools/exp-03-scoring/cli.ts verify-freeze artifacts/exp-03/exp-03-main-v1-human-frozen-20261219
node --import tsx tools/exp-03-scoring/cli.ts export artifacts/exp-03/exp-03-main-v1-human-frozen-20261219 /tmp/new-exp03-scoring
node --import tsx tools/exp-03-scoring/sessions.ts plan /tmp/new-exp03-scoring/export /tmp/new-exp03-scoring/sessions
```

Setiap task menerima prompt/rubric/schema frozen dan packet aktual. Tidak ada
rating manusia, mapping mode, label evaluasi router, atau riwayat implementasi
dalam prompt. Packet audit dicocokkan persis dengan snapshot manusia.
Reference memakai DS-02 aktual; overlay reference pilot tidak diterapkan ulang.

## Eksekusi judge

Launcher diadaptasi dari `tools/eval-02/v2-sessions.ts`; source pilot tidak
diubah. Client tetap Codex 0.177.3, model `gpt-6.1-sol`, reasoning `medium`.
Client sementara dipasang di `/tmp/exp03-codex-client-0.177.3`, tanpa
instalasi global. Sesi historis memakai login ChatGPT. Koreksi peneliti pada
19 Desember 2026 memilih provider `orbit` dari `/home/user/.codex/config.toml`
untuk delapan task sisa batch 02. Launcher kini mewajibkan amendemen provider
eksplisit dan `ORBIT_API_KEY`; reasoning tetap `medium` meskipun konfigurasi
global memakai `high`. Config global tidak diubah dan nilai key tidak dicatat.
Pembelian kredit, model fallback, retry aplikasi serta retry request/stream
client dinonaktifkan. Pengeluaran dan usage yang tidak tersedia tetap null;
Orbit tidak diklaim memakai kuota ChatGPT Pro atau memiliki biaya nol.

[Amendemen Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/amendment.json)
mengikat endpoint, hash config sumber, export frozen, dan delapan ID task.
Kebijakan autentikasi ChatGPT/Pro-only pada manifest historis digantikan
khusus scope tersebut, tanpa menulis ulang manifest. Cohort Orbit
`exp-03-judge-orbit-v1` terpisah dari `exp-03-judge-chatgpt-login-v1`.

Permintaan peneliti berikutnya mengotorisasi tepat 100 task batch 03 melalui
Orbit. [Otorisasi batch 03](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-orbit-20261219/authorization.json)
mengikat daftar task dan hash batch tanpa memperluas izin delapan task
historis. Launcher menerima 1 sampai 100 ID unik per otorisasi, memeriksa
jumlahnya terhadap batas sesi, serta mencocokkan nomor batch sebelum dispatch.
Batch berikutnya tetap memerlukan permintaan peneliti.

[Pelaksanaan awal batch 03](../../docs/research/EXP-03-judge-batch-03.md) tertahan
setelah 29 respons valid dan tiga kegagalan stream transport. Guard frozen
menolak kelanjutan kegagalan exit code 1 selain `CODEX_USAGE_LIMIT`, sehingga
68 task belum dicoba. Peneliti kemudian mengotorisasi tepat tiga retry manual
dan kelanjutan 68 task tersebut. [Pemulihan batch 03](../../docs/research/EXP-03-judge-batch-03-recovery-v1.md)
menyelesaikan 71 sesi baru, seluruhnya valid. Otorisasi pemulihan memakai
`operatorRetries=3` khusus tiga ID yang terikat hash attempt asli; retry
request/stream client tetap nol. Tidak ada izin retry tambahan.

Workspace baru `artifacts/exp-03/exp-03-main-v1-scoring-batch03-recovery-v1-20261219`
menyimpan salinan baseline dan attempt baru. `recovery.json` mengikat otorisasi,
receipt/audit asli, inventaris artefak asli dan salinan. `recovery.ts` memeriksa
semua binding sebelum dispatch dan audit. Ledger asli tidak ditimpa atau dihapus.
Attempt ulang memakai `attemptNumber=2` dengan `priorResultSha256`, sedangkan
68 task baru tetap attempt pertama. Analyzer memilih attempt terbaru yang
diotorisasi dan mempertahankan kegagalan lama sebagai riwayat aktual; sebelum
retry selesai, audit tetap memakai hasil gagal asli. Hasil terpilih kumulatif
300 task dibedakan dari 303 attempt aktual.

Permintaan batch 04 mengotorisasi 100 task baru melalui Orbit dengan konfigurasi
judge yang sama. [Otorisasi batch 04](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-04-orbit-20261219/authorization.json)
mengikat seluruh ID dan hash batch. Workspace
`artifacts/exp-03/exp-03-main-v1-scoring-batch04-orbit-20261219` menyalin 300 hasil
terpilih dan metadata recovery, sehingga workspace sebelumnya tetap immutable.
Guard dispatch membedakan otorisasi batch baru dari otorisasi retry recovery:
otorisasi biasa menolak seluruh task recovery dan seluruh task yang sudah ada
pada ledger asli. Pemeriksaan artefak tetap menolak pengiriman ulang serta
checkpoint yang belum selesai. Accounting menambahkan attempt batch berikutnya
tanpa menghitung ulang salinan baseline atau menghilangkan tiga kegagalan asli.

[Batch 05](../../docs/research/EXP-03-judge-batch-05.md) memakai workspace baru
yang menyalin 400 outcome sebelumnya dan metadata recovery. Hash config global
aktual berbeda dari batch 04; launcher tetap menetapkan Orbit, endpoint, model,
reasoning dan retry secara eksplisit dengan `--ignore-user-config`. Eksekusi
HOLD setelah 41 valid/tiga gagal timeout transport dengan exit code 1. Guard
yang tersedia hanya menerima batas kuota untuk kelanjutan exit code 1;
56 task belum dicoba pada segmen awal.

[Dua putaran pemulihan batch 05](../../docs/research/EXP-03-judge-batch-05-recovery-v2.md)
kemudian diotorisasi peneliti. Putaran pertama menutup tiga retry dan 33 attempt
pertama, lalu berhenti karena tiga failure baru. Putaran kedua menjalankan satu
retry per failure baru ditambah 23 task tersisa. Recovery v3 memverifikasi tiga
lapisan otorisasi/audit dan menolak siklus atau attempt ketiga. Seluruh sembilan
failure asli pemulihan tetap masuk accounting; hasil terpilih memakai attempt
terbaru yang diotorisasi. [Batch 06](../../docs/research/EXP-03-judge-batch-06.md) diotorisasi untuk 100 task baru melalui Orbit. Workspace baru menyalin 500 outcome terpilih dan metadata recovery tiga lapisan; tidak ada izin retry baru. Pelaksanaan selesai dengan 100 valid/0 gagal dari 100 sesi baru. [Batch 07](../../docs/research/EXP-03-judge-batch-07.md) memakai 100 task baru dengan konfigurasi sama dan parsial / HOLD: 49 valid/2 gagal dari 51 attempt baru. Baseline 600 outcome dan metadata recovery dipertahankan; direktori sementara memakai filesystem proyek setelah /tmp menolak penulisan sebelum dispatch.

[Pemulihan batch 07](../../docs/research/EXP-03-judge-batch-07-recovery-v1.md) menambahkan schema workspace v4 untuk dua retry berikat hash dan 49 task baru. Verifier menerima lapisan keempat sesudah batch05 recovery v2, menolak lapisan kelima/siklus/attempt ketiga, dan mempertahankan guard kelanjutan biasa. Pemulihan selesai: 51 valid/0 gagal dari 51 sesi baru. Seluruh sebelas failure asli pemulihan tetap masuk accounting; hasil terpilih memakai attempt terbaru yang diotorisasi.

[Batch 08](../../docs/research/EXP-03-judge-batch-08.md) memakai 100 task baru melalui Orbit. Workspace menyalin 700 outcome dan metadata recovery empat lapisan. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 800 outcome terpilih dari 811 attempt aktual.

[Batch 09](../../docs/research/EXP-03-judge-batch-09.md) memakai 100 task baru melalui Orbit. Workspace menyalin 800 outcome dan metadata recovery empat lapisan. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 900 outcome terpilih dari 911 attempt aktual.

[Batch 10](../../docs/research/EXP-03-judge-batch-10.md) memakai 100 task baru melalui Orbit setelah persetujuan eksplisit payload/biaya. Penolakan awal sebelum dispatch tetap disimpan. Workspace menyalin 900 outcome dan metadata recovery empat lapisan. Batch selesai dengan 99 valid/1 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1000 outcome terpilih dari 1011 attempt aktual.

[Batch 11](../../docs/research/EXP-03-judge-batch-11.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1000 outcome dan metadata recovery empat lapisan. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1100 outcome terpilih dari 1111 attempt aktual.

[Batch 12](../../docs/research/EXP-03-judge-batch-12.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1100 outcome dan metadata recovery empat lapisan. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1200 outcome terpilih dari 1211 attempt aktual.

[Batch 13](../../docs/research/EXP-03-judge-batch-13.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1200 outcome dan metadata recovery empat lapisan. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1300 outcome terpilih dari 1311 attempt aktual.

[Batch 14](../../docs/research/EXP-03-judge-batch-14.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1300 outcome dan metadata recovery empat lapisan. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1400 outcome terpilih dari 1411 attempt aktual.

[Batch 15](../../docs/research/EXP-03-judge-batch-15.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1400 outcome dan metadata recovery empat lapisan. Batch selesai dengan 99 valid/1 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1500 outcome terpilih dari 1511 attempt aktual.

[Batch 16](../../docs/research/EXP-03-judge-batch-16.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1500 outcome dan metadata recovery empat lapisan. Percobaan launcher pertama berhenti sebelum dispatch karena `EPERM`; eksekusi berikutnya memakai izin yang diperlukan tanpa mengulang sesi model. Batch selesai dengan 100 valid/0 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1600 outcome terpilih dari 1611 attempt aktual.

[Batch 17](../../docs/research/EXP-03-judge-batch-17.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1600 outcome dan metadata recovery empat lapisan. Percobaan launcher pertama berhenti sebelum dispatch karena `EPERM`; eksekusi berikutnya memakai izin yang diperlukan tanpa mengulang sesi model. Batch selesai dengan 99 valid/1 gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan 1700 outcome terpilih dari 1711 attempt aktual.

[Batch 18](../../docs/research/EXP-03-judge-batch-18.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1700 outcome dan metadata recovery empat lapisan. Batch parsial / HOLD dengan 93 valid/1 gagal dari 94 sesi baru; enam task belum dicoba. Guard menolak kelanjutan biasa setelah failure stream transport exit code 1; diperlukan keputusan recovery eksplisit. Accounting kumulatif memisahkan 1794 outcome terpilih dari 1805 attempt aktual.

[Pemulihan batch 18](../../docs/research/EXP-03-judge-batch-18-recovery-v1.md) menambahkan workspace v5/lapisan kelima khusus satu retry failure stream transport dan enam task baru yang diotorisasi peneliti. Tujuh sesi selesai: 6 valid/1 gagal. Batch 18 memiliki 99 valid/1 gagal terpilih dari 101 attempt aktual; accounting kumulatif memisahkan 1800 outcome terpilih dari 1812 attempt aktual dengan dua belas failure asli pemulihan dipertahankan. Guard kelanjutan biasa tetap; siklus, lapisan keenam dan attempt ketiga ditolak. Failure transport baru mempertahankan HOLD meskipun seluruh tujuh sesi telah terminal.

```sh
node --import tsx tools/exp-03-scoring/cli.ts batches /tmp/new-exp03-scoring /tmp/new-exp03-batches
```

Planner membagi seluruh task ke 24 batch: 23 batch berisi 100 sesi dan satu
batch terakhir 33 sesi. Sebanyak 467 task sampel audit ditempatkan lebih dahulu.
Manifest batch mengikat ekspor dan request; membuat antrean tidak menjalankan
judge atau memberi izin untuk dispatch otomatis.

Antrean aktual berada di
`research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/`.
Batch setelah 100 sesi pertama hanya dijalankan saat peneliti meminta lanjut.
Untuk menjalankan satu batch yang sudah diotorisasi, gunakan file batch tersebut:

```sh
node --import tsx tools/exp-03-scoring/sessions.ts run-batch artifacts/exp-03/exp-03-main-v1-scoring-batch03-recovery-v1-20261219/export artifacts/exp-03/exp-03-main-v1-scoring-batch03-recovery-v1-20261219/sessions research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batches/batch-03.json research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/baseline-failure-reconciliation.json research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-03-recovery-v1-20261219/authorization.json
```

`run-batch` hanya memilih task pada file batch yang belum memiliki artefak attempt.
Task terminal dilewati, sehingga melanjutkan batch yang sama tidak mengirim ulang.
Sesi baru memakai direktori kosong, konteks repository dan tool dinonaktifkan,
dengan maksimum tiga sesi bersamaan. Event JSONL diaudit untuk session ID,
turn selesai, error dan pemakaian tool. Output langsung divalidasi terhadap
request dan assessment frozen. Bukti pemilihan model/provider berasal dari argumen
client; served revision dan retry internal provider tidak terverifikasi.

Checkpoint ditulis dan kedua log dibuka secara eksklusif sebelum dispatch.
Proses berhenti ketika ada sesi gagal atau tidak pasti; checkpoint tanpa hasil,
artefak tanpa checkpoint, dan task asing menahan kelanjutan. Jangan menghapus
checkpoint untuk mengulangi task. Riwayat kegagalan terminal harus direkonsiliasi
dengan hash result sebelum melanjutkan task lain. Receipt tersebut tidak
mengizinkan retry. `UNKNOWN` tetap menahan eksekusi.

Kegagalan proses exit code 1 dapat direkonsiliasi hanya untuk
`failureClassifications[taskId] = "CODEX_USAGE_LIMIT"` yang terikat hash result.
Launcher memeriksa ulang hash log/response dan event: satu thread, nol turn
selesai, tanpa tool eksternal, dan seluruh error menyatakan batas penggunaan.
Timeout, UNKNOWN, error proses lain, atau hash yang berbeda tetap menahan
eksekusi. Task gagal tetap terminal; hanya task tanpa artefak attempt dipilih.

Pemeriksaan kelanjutan batch 02 pada 19 Desember 2026 masih menemukan kuota
100% dan `ordinaryUsageAllowed=false`, sehingga tidak ada sesi baru.
Receipt rekonsiliasi yang sudah diverifikasi berada pada
`research/experiments/exp-03-main-v1/human-review-return-20261219/batch-02-continuation-01/failure-reconciliation.json`.
Pemeriksaan kuota melalui `account/rateLimits/read` tersebut berlaku untuk
login ChatGPT historis. Kelanjutan Orbit memakai amendemen provider tersendiri;
status kuota ChatGPT tidak membuktikan ketersediaan atau billing Orbit.

Sesi awal memakai launcher sebelum pembatasan batch; salinan source historisnya
disimpan pada `launcher-before-batches/` dalam evidence pengembalian. Batas
gelombang awal diubah saat penjadwalan, tanpa menghentikan sesi model aktif.
Satu response menyalin task ID kurang satu karakter dan dipertahankan sebagai
`FAILED`, tanpa perbaikan response atau retry. Receipt rekonsiliasi mencatat
alasan tersebut. Import main dilakukan lewat `audit`.

## Audit dan sumber skor

```sh
node --import tsx tools/exp-03-scoring/cli.ts audit artifacts/exp-03/exp-03-main-v1-human-frozen-20261219 artifacts/exp-03/exp-03-main-v1-scoring-batch03-recovery-v1-20261219 /tmp/new-exp03-audit
```

Command ini membuat snapshot import, pasangan manusia/judge, serta laporan.
Snapshot parsial mencatat task belum dieksekusi dan checkpoint belum selesai;
ICC serta keputusan judge ditahan sampai seluruh sampel mencapai status
terminal. Audit juga menahan pooling ICC ketika terdapat lebih dari satu
cohort provider, dengan alasan `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Gagal dan unknown tidak menjadi nol. Tidak ada inference pada command audit.

Audit lengkap memakai ICC(A,1), ambang point estimate 0,75, bootstrap cluster
kasus berstrata 10.000 kali dan seed instrumen frozen. Q4 generate/evaluate
dan Q3 onboarding diaudit terpisah. Hasil constant/undefined tetap NE.
Delapan belas kelompok manual-all-or-NE tidak dapat memakai skor judge
berdasarkan ICC sampel yang tinggi. Cakupan manual dihitung menurut identitas
output valid seluruh mode/repetition; sampel saja tidak memenuhi seluruh
kelompok. Komposit tidak dibentuk dari campuran komponen manusia/judge.

Audit belum menjadi analisis statistik akhir EXP-04 atau penutupan EXP-03.
Penutupan memerlukan rekonsiliasi cakupan judge, keputusan sumber skor/NE,
seluruh outcome dan biaya, serta bukti handoff yang dapat diverifikasi.

## Verifikasi

```sh
node --import tsx tools/exp-03-scoring/scoring.test.ts
node --import tsx tools/exp-03-scoring/reconciliation.test.ts
node --import tsx tools/exp-03-scoring/provider.test.ts
node --import tsx tools/exp-03-scoring/recovery.test.ts
node node_modules/typescript/bin/tsc -p tools/exp-03-scoring/tsconfig.json --noEmit
node node_modules/eslint/bin/eslint.js --config tools/exp-03-scoring/eslint.config.mjs tools/exp-03-scoring/*.ts
node node_modules/prettier/bin/prettier.cjs --check tools/exp-03-scoring
```

## Pemulihan kedua batch 18 dan batch 19

[Pemulihan kedua batch 18](../../docs/research/EXP-03-judge-batch-18-recovery-v2.md)
diotorisasi untuk tepat satu failure baru pada attempt pertama dari pemulihan
sebelumnya. Workspace v6 menambah lapisan keenam, mengikat otorisasi/hash failure
serta lineage v5. Satu retry berhasil; batch 18 memiliki 100 valid terpilih dari
102 attempt aktual. Scope tujuh sesi pada recovery v1 tetap dipertahankan.
Guard kelanjutan biasa tidak berubah; siklus, lapisan ketujuh dan attempt ketiga
ditolak. Seluruh 13 failure asli recovery masuk accounting.

[Batch 19](../../docs/research/EXP-03-judge-batch-19.md) kemudian selesai dengan
100 valid/0 gagal dari 100 sesi baru Orbit, tanpa retry operator. Kumulatif
1900 outcome terpilih dibedakan dari 1913 attempt aktual. Sebanyak 433 task
belum dicoba pada penutupan batch 19; otorisasi batch 20 dicatat di bawah. Sampel manusia tetap 480/480 terminal,
dan pooling ICC lintas provider masih tertahan.

## Batch 20

[Batch 20](../../docs/research/EXP-03-judge-batch-20.md) selesai dengan
100 valid/0 gagal dari 100 sesi baru Orbit, tanpa retry operator. Workspace
menyalin 1900 outcome terpilih dan 9500 artefak baseline dengan lineage v6.
Audit memisahkan 2000 outcome terpilih dari 2013 attempt aktual, termasuk
13 failure asli recovery. Sebanyak 333 task belum dicoba pada penutupan batch 20;
otorisasi batch 21 dicatat di bawah. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.

## Batch 21

[Batch 21](../../docs/research/EXP-03-judge-batch-21.md) selesai dengan
99 valid/1 gagal dari 100 sesi baru Orbit, tanpa retry operator. Workspace
menyalin 2000 outcome terpilih dan 10000 artefak baseline dengan lineage v6.
Audit memisahkan 2100 outcome terpilih dari 2113 attempt aktual, termasuk
13 failure asli recovery. Sebanyak 233 task belum dicoba pada penutupan batch 21;
otorisasi batch 22 dicatat di bawah. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.

## Batch 22

[Batch 22](../../docs/research/EXP-03-judge-batch-22.md) terminal dengan
100 valid/0 gagal dari 100 sesi baru Orbit, tanpa retry operator. Workspace
menyalin 2100 outcome terpilih dan 10500 artefak baseline dengan lineage v6.
Audit memisahkan 2200 outcome terpilih dari 2213 attempt aktual, termasuk
13 failure asli recovery. Sebanyak 133 task belum dicoba pada penutupan batch 22;
otorisasi batch 23 dicatat di bawah. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.

## Batch 23

[Batch 23](../../docs/research/EXP-03-judge-batch-23.md) terminal dengan
100 valid/0 gagal dari 100 sesi baru Orbit, tanpa retry operator. Workspace
menyalin 2200 outcome terpilih dan 11000 artefak baseline dengan lineage v6.
Audit memisahkan 2300 outcome terpilih dari 2313 attempt aktual, termasuk
13 failure asli recovery. Sebanyak 33 task belum dicoba pada penutupan batch 23; status persiapan
batch 24 dicatat di bawah. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.

## Batch 24

[Batch 24](../../docs/research/EXP-03-judge-batch-24.md) terminal dengan
32 valid/1 gagal dari 33 sesi baru Orbit setelah persetujuan
payload/biaya eksplisit peneliti. Workspace menyalin 2300 outcome dan 11500
artefak baseline dengan lineage v6. Satu failure schema requestSha256 berisi
65 karakter dipertahankan; kelanjutan hanya 30 task belum dicoba, tanpa retry.
Audit memisahkan 2333 outcome terpilih dari
2346 attempt aktual, termasuk 13 failure asli recovery.
Seluruh 24 batch terminal; 0 task belum dicoba, `nextBatch=null` dan
`automaticDispatch=false`. Sampel manusia 480/480 terminal; pooling ICC
lintas provider tertahan. EXP-03 tetap terbuka untuk keputusan sumber skor/NE
dan rekonsiliasi akhir. Biaya Orbit yang belum terverifikasi tetap null.
