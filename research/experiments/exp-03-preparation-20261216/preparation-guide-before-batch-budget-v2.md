# EXP-03: persiapan eksekusi utama per batch

Tanggal: 16 Desember 2026. Scope pekerjaan ini adalah verifikasi paket frozen,
rekonsiliasi provenance commit, komposisi runtime main, batch/checkpoint, guard
biaya dan ekspor arsip. Dependensi: EXP-02 DONE/FROZEN, DS-02 v2, instrumen
EVAL-02 v2 dan indeks rubric DATA-03 v2. Implementasi baru berada di
`tools/exp-03/`; source runtime dan artefak frozen EXP-02 tetap identik.

Status persiapan: **teknis terverifikasi, dispatch tertahan bukti finansial**.
`paidDispatchReady=false`; main, judge dan review manusia belum dijalankan.
EXP-03 secara keseluruhan tetap IN_PROGRESS. Dokumen ini merupakan overlay
status untuk [task EXP-03](../../TASK_BREAKDOWN.md), [PRD](../../PRD.md) dan
[arsitektur](../../ARCHITECTURE.md). Ketiga dokumen tersebut terikat freeze,
sehingga status baru dicatat di sini tanpa mengubah binding historis.

Klarifikasi peneliti berikutnya: USD20 belum diyakini memadai; batch dimaksudkan
untuk meninjau biaya OpenAI terpakai dan memutuskan kelanjutan. Laporan per batch
sudah tersedia. [Usulan kontrol pengeluaran](EXP-03-batch-spending-proposal.md)
mencatat perubahan kebijakan yang diperlukan; guard frozen USD20 masih aktif
sampai ada keputusan dan versi izin eksekusi baru.

## Hasil pemeriksaan

| Pemeriksaan    | Hasil                                                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Paket frozen   | PASS; 583 binding isi cocok; lima digest artefak final cocok dengan receipt penutupan                                                                       |
| Provenance Git | Commit asal `4d7b808662c487344680ad29b8c65c790056acf9` merupakan ancestor checkout `cd491eab9488bd39534a72b05d4fa89fc44795e7`                               |
| Jadwal         | Satu cohort `exp-03-main-v1`; 120 kasus x lima repetition x tiga mode; 1800 parent/2400 operasi                                                             |
| Konfigurasi    | Snapshot dari reader dan composition runtime aktual sama dengan konfigurasi frozen; hash `f41679a12b2b6cc77d1a084b533c12e8c97a10bb98b85f29e892c520137c2ceb` |
| Indeks lokal   | `kotoba_uc02_full_20261129_v3`, DENSE, 394 point; fingerprint/content digest cocok dan search memakai vector tersimpan lulus                                |
| Readiness      | HTTP 200, `status=ready`, melalui aplikasi yang akan dipakai CLI main                                                                                       |
| Finansial      | HOLD: batas konservatif OpenAI/HF/judge/other belum diattestasi dan diikat ke seluruh operasi                                                               |
| Inferensi      | Nol operasi main, nol execution service main, nol generator/judge/provider call pada persiapan                                                              |

[Bukti preflight](../../research/experiments/exp-03-preparation-20261216/preflight.json)
memuat fingerprint dan content digest lengkap. Revisi served model yang belum
terverifikasi tetap unknown sesuai acceptance EXP-02; pemeriksaan ini tidak
menyatakan revisi tersebut telah dikonfirmasi.

## Rekonsiliasi mismatch commit

Verifier EXP-02 membangun ulang `manifest.serviceCommit` dari HEAD checkout.
Akibatnya, commit penutupan sesudah commit asal menghasilkan mismatch walaupun
seluruh binding isi masih cocok. Verifier baru memeriksa digest lima file frozen
yang telah didaftarkan dari receipt EXP-02, membangun ulang seluruh paket, dan
membandingkan seluruh hasil setelah menyamakan hanya field provenance
`serviceCommit` dengan nilai asal. Hubungan ancestor diverifikasi melalui Git.

Manifest frozen tidak ditulis ulang. Drift config, source, dataset, jadwal atau
field lain tetap menggagalkan pemeriksaan. Gunakan verifier EXP-03 untuk checkout
ini; jangan membuat freeze/cohort baru untuk menghilangkan mismatch commit.

## Satuan dan aturan batch

Angka 2400 adalah **operasi HTTP**, bukan 2400 kasus unik atau 2400 model call.
Batch berisi tepat 100 posisi jadwal yang sudah frozen: batch 1 posisi 1-100,
batch 2 posisi 101-200, sampai batch 24 posisi 2301-2400. Urutan tidak diacak
ulang per batch. Jumlah model call di dalam satu operasi mengikuti policy frozen.

Normalize dan recommend onboarding tetap dua child dalam satu parent.
Keduanya dapat berada di batch berbeda, dengan payload tetap dari jadwal frozen;
output normalize tidak disisipkan sebagai input baru recommend. Denominator
penelitian tetap 1800 parent. Distribusi mode dalam setiap batch mengikuti
potongan urutan global, tanpa memaksa kuota baru per batch.

Seluruh batch berbagi satu plan, policy, pagu USD20 dan journal durable.
Pemanggilan ulang batch selesai mengirim nol operasi. Batch berikutnya ditolak
jika posisi batch sebelumnya belum selesai. Failure terminal dipertahankan dan
tidak diganti dengan request baru. HTTP/provider/schema retry tetap nol,
concurrency satu, deadline 120 detik, rewrite OFF, dan cache policy tetap frozen.

Journal menyimpan BEGIN dan receipt durable sebelum dispatch serta TERMINAL
sesudahnya. Crash setelah BEGIN, outcome UNKNOWN, journal/receipt rusak atau
biaya melampaui reservasi menahan proses. Jangan menghapus lock/receipt atau
mengirim ulang request yang status remote-nya belum diketahui. Lock sisa crash
memerlukan pemeriksaan proses dan rekonsiliasi artefak sebelum tindakan operator.

## Bukti biaya HF dan Codex Pro

[Catatan bukti biaya](../../research/experiments/exp-03-preparation-20261216/cost-evidence.json)
merekam laporan pengguna: BGE-M3 1.23k requests dengan biaya `< USD0.01`, dan
reranker 113 requests dengan biaya `< USD0.01`. Angka agregat historis ini belum
menetapkan batas biaya workload mendatang atau hard cap akun. Nilai aktual tetap
null; angka tersebut tidak diubah menjadi tarif pasti per request. Koreksi
terbaru pengguna menyatakan akun HF **belum memiliki spending limit**; USD5
adalah **saldo kredit saat ini**. Pernyataan limit sebelumnya ditarik. Saldo ini
tidak membuktikan batas biaya atau hard stop. Perilaku setelah saldo habis,
PAYG dan auto-recharge belum diketahui; dashboard tidak diperiksa oleh agent.

Koreksi terbaru pengguna menetapkan **Codex Pro**, menggantikan keterangan Plus
sebelumnya. Judge dibatasi pada **kuota included Pro**, tanpa memakai purchased
credits yang sudah ada maupun membeli credits baru. Model GPT-6.1 Sol medium
dan instrumen frozen tidak berubah. Official OpenAI documentation pada
[pricing](https://learn.chatgpt.com/docs/pricing) mencantumkan GPT-6.1 Sol
Standard sebesar 50 credits per sejuta input token, 2.5 cached input dan 250
output. Harga pembelian credits bergantung paket/perjanjian. Kuota included Pro
tidak memberi harga USD tetap per sesi, sehingga tarif tersebut tidak dikonversi
ke USD dan tarif API tidak diterapkan ke sesi judge Pro. Snapshot sumber dan
hash tersimpan bersama catatan biaya.

Dokumentasi juga menyebut eligible requests dapat memakai purchased credits
yang sudah ada setelah kuota included habis. Karena pengguna melarang hal ini,
operator harus memastikan penggunaan credits tidak aktif sebelum sesi judge,
berhenti saat kuota included habis, dan menunggu reset. Jangan beralih ke API
key, credits tambahan, atau model lain. Ini aturan pelaksanaan judge; agent tidak
mengubah pengaturan akun Codex dan belum menjalankan sesi judge. Biaya/usage
internal dan alokasi langganan yang belum teramati tetap null. Larangan charge
tambahan tidak menjadikan biaya penelitian yang belum terukur sebagai USD0.

[Kebijakan akun terbaru](../../research/experiments/exp-03-preparation-20261216/financial-account-policy-20261216.json)
mengikat koreksi saldo kredit HF dan kebijakan Pro. Cadangan HF USD5 serta
pernyataan sisa USD15 ditarik; belum ada batas HF yang dapat diadmit.
Consumer mendukung `cohortReservations`: cadangan dibaca
dari bukti finansial yang sama dan dihitung sekali, termasuk saat resume.
Class yang memiliki cadangan cohort positif wajib bernilai nol pada reservasi
per operasi, sehingga tidak dihitung ganda. Jika charge HF aktual tersedia,
subtotal known seluruh operasi diperiksa terhadap cap bersama; nilai unknown
tetap null. Cap OpenAI telah diturunkan offline dan dicatat pada
[`openai-reservation-basis.json`](../../research/experiments/exp-03-preparation-20261216/openai-reservation-basis.json):
serializer aktual untuk LLM_ONLY, context cap untuk RAG, margin framing BASE-01,
tarif input tertinggi termasuk cache-write, dan seluruh output reserve. Metode
byte-counter ini merupakan asumsi reservasi konservatif yang sudah dipakai
proyek, bukan tokenizer provider yang terverifikasi atau hasil billing.
Bukti batas biaya HF dan charge lain masih perlu dilengkapi sebelum
policy finansial observed dapat diadmit.

[Proyeksi reservasi](../../research/experiments/exp-03-preparation-20261216/budget-projection.json)
menjumlahkan USD206.3208 untuk cap OpenAI seluruh jadwal. Total all-inclusive
dan jumlah prefix operasi yang dapat dicadangkan tetap unknown karena cap
HF/other belum lengkap. Skenario lama dengan cadangan HF USD5 dan prefix 181
operasi ditarik dan disimpan sebagai riwayat superseded. Reservasi OpenAI saja
sudah melampaui pagu USD20. Ini bukan prediksi biaya aktual: pemakaian aktual
bisa lebih rendah, tetapi consumer tetap menahan seluruh reservasi sesuai
keputusan EXP-02. Jangan menyebut cohort 2400 operasi dijamin selesai pada pagu
ini. Budget dan konfigurasi frozen tetap; slot yang tidak dijalankan
dipertahankan, tanpa top-up otomatis.

Pagu USD20 mencakup semua charge cohort, termasuk judge/HF, sesuai
[keputusan final EXP-02](EXP-02-final-decisions.md). Guard memerlukan batas
konservatif per operasi beserta dasar dan bukti berkas untuk OpenAI, HF, judge
dan other. Bukti boleh memuat batas konservatif yang ditetapkan operator dan
alasan yang dapat diperiksa; template kosong bukan attestasi. Semua nilai
reservasi memakai integer micro-USD: 10000 berarti USD0.01.

Biaya aktual yang tidak teramati tetap null. Consumer boleh melanjutkan dengan
unknown charge hanya jika bukti batas konservatif observed telah diverifikasi;
seluruh reservasi tetap ditahan, termasuk bagian untuk judge mendatang. Reservasi
tidak dilepas walaupun actual online lebih rendah. Pagu habis menghentikan
dispatch dan slot tersisa tetap NOT_EXECUTED. Guard tidak menjamin seluruh 2400
operasi dapat selesai dengan USD20. Bukti per-request diperlukan karena charge
remote yang tidak teramati tidak dapat dihentikan hanya dengan membandingkan
subtotal biaya aktual sesudah request.

[Skenario biaya offline](../../research/experiments/exp-03-preparation-20261216/cost-scenario.json)
juga menunjukkan batas pagu ini: jika satu generator call per operasi memakai
seluruh 4096 output token yang diizinkan, 600 operasi normalize dan 1800 operasi
lain menghasilkan subtotal output saja USD91.42272 menurut harga frozen.
Skenario tersebut bukan prediksi biaya aktual dan belum memasukkan input,
HF/judge/other. Anggaran USD20 tidak menjamin seluruh posisi selesai untuk
setiap panjang output yang diizinkan. Jangan membagi USD20 dengan 2400 lalu
menyebut hasilnya batas biaya terbukti, atau menurunkan token cap frozen untuk
memaksakan kecukupan budget.

## Berkas persiapan

Direktori aktif adalah `artifacts/exp-03/exp-03-main-v1`, yang diabaikan Git.
Simpan direktori ini untuk resume; kehilangan journal bukan alasan memulai
cohort kembali. Salinan persiapan yang dapat ditinjau ada di
[`research/experiments/exp-03-preparation-20261216`](../../research/experiments/exp-03-preparation-20261216).

- `plan.json`: seluruh slot/payload terjadwal, hash plan `dccfa19343a096873991447b1d43af3e2be495aebd42dd206a46dd801e18515a`.
- `batches.json`: 24 batch dengan request ID sesuai posisi frozen.
- `server-config.json`, `provenance.json`, `tooling-bindings.json`: konfigurasi tersanitasi, rekonsiliasi dan hash source tooling.
- `financial-input-template.json`: 12 kelompok mode x operasi, seluruh cap masih null; tidak meluluskan dispatch.
- `preflight-<uuid>.json`, `batch-<n>-<uuid>.json`, `consumer/`, `ledger/`: receipt pemeriksaan dan hasil yang bertambah selama eksekusi.

Preparation menolak overwrite. Pemeriksaan probe awal dan preparation sementara
sesi ini disimpan terpisah, dengan nol execution, sebelum paket final dibuat.
Setiap pemanggilan `loadPrepared` membandingkan ulang source tooling, jadwal,
snapshot config dan paket frozen. Jangan mengedit tooling/config/plan di tengah
cohort agar resume memakai binding yang sama.

## Prosedur eksekusi

Gunakan Node 24.22.3, dependency terpin yang sudah terpasang, `.env` lokal berisi
credentials, Qdrant lokal beserta indeks frozen dan mount runtime yang sesuai.
CLI membuat aplikasi dengan konfigurasi frozen secara langsung; `npm run dev`
terpisah tidak diperlukan. Port konfigurasi main harus tersedia saat execute.
Tidak ada health probe berbayar; preflight hanya mengizinkan fetch ke loopback
dan menolak redirect untuk mencegah egress melalui endpoint lokal.

Verifikasi aman tanpa inferensi:

```sh
node --import tsx tools/exp-03/cli.ts verify
node --import tsx tools/exp-03/cli.ts preflight
node --import tsx tools/exp-03/cli.ts status
node --import tsx tools/exp-03/cli.ts cost-report
```

`prepare` telah dijalankan pada workspace ini. Pada checkout lain tanpa direktori
aktif, jalankan `node --import tsx tools/exp-03/cli.ts prepare` satu kali terlebih
dahulu. Preflight saat ini keluar dengan code 2 karena HOLD finansial; source,
config dan indeks sudah lulus. Jangan menafsirkan code ini sebagai izin dispatch.

Setelah tersedia bukti konservatif, operator mengisi salinan template, mencatat
`approvedBy`/`approvedAt`, menetapkan status
`OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS`, serta mengisi charges dan
`evidence.path`/`sha256`/`basis` untuk semua kelompok dan class. Path bukti dibaca
dari root repository. Bukti sumber dan hash diperiksa ulang pada admission dan
setiap resume; perubahan bukti menahan eksekusi.

Untuk cadangan akun, input menerima field opsional `cohort` yang berisi
`charges` dan `evidence` dengan bentuk yang sama seperti kelompok per operasi.
Cadangan bersama hanya dapat diisi sesudah ada bukti batas yang berlaku untuk
seluruh cohort. Class dengan cadangan bersama positif wajib memiliki reservasi
per operasi nol untuk mencegah penghitungan ganda; accounting aktual tetap
dicatat terpisah. Saldo kredit HF USD5 tidak memenuhi bukti tersebut. Cap HF
bersama maupun per operasi pada draft tetap null. Setiap class tetap memerlukan
bukti, termasuk class bernilai nol. Draft setelah koreksi akun tersedia di
[`financial-account-input-draft.json`](../../research/experiments/exp-03-preparation-20261216/financial-account-input-draft.json)
dan tetap menolak admission karena cap/bukti lain belum lengkap.
Draft mengisi reservasi tambahan credits judge sebesar nol berdasarkan larangan
pengguna memakai purchased credits/API. Usage internal, biaya aktual judge dan
alokasi langganan tetap null; nilai nol tersebut hanya membatasi pengeluaran
credits tambahan, bukan hasil pengukuran biaya penelitian.

```sh
node --import tsx tools/exp-03/cli.ts admit-finance <input-finansial.json>
node --import tsx tools/exp-03/cli.ts preflight
```

Command berbayar berikut **belum dijalankan**. Gunakan hanya ketika preflight
memberi `paidDispatchReady=true` dan instruksi menjalankan main telah diberikan.
Sesi persiapan ini dibatasi pengguna untuk tidak melakukan inferensi.

```sh
node --import tsx tools/exp-03/cli.ts execute 1 --dispatch-paid
node --import tsx tools/exp-03/cli.ts status
```

Periksa receipt batch: `batchComplete=true`, `holdReason=null`, completed sesuai
batas batch, serta ledger dan saldo reservasi. CLI juga menyimpan
`cost-batch-<n>-<uuid>.json` dan menampilkan tabel biaya OpenAI per batch serta
kumulatif. Proses berhenti setelah satu batch; tinjau laporan sebelum memberi
perintah nomor batch berikutnya. Jika terjadi HOLD, simpan artefak dan periksa penyebabnya; jangan
menambah budget, mengganti failure, mengganti provider atau melakukan tuning.

Laporan dapat dibaca ulang tanpa inferensi:

```sh
node --import tsx tools/exp-03/cli.ts cost-report
node --import tsx tools/exp-03/cli.ts cost-report --json
```

Biaya menggunakan usage actual attempts dan harga frozen atau biaya provider
yang tercatat, dengan desimal ledger asli. Failed attempts/retry ikut masuk;
replay identik dihitung sekali. Laporan membedakan biaya tersebut dari reservasi
maksimum dan settlement invoice/dashboard. Token input/output/cached dan
coverage ikut ditampilkan dalam JSON. Jika usage atau inventory belum lengkap,
total tetap null/UNKNOWN dan subtotal diketahui dilaporkan terpisah. Operasi
belum dijalankan tidak diklaim memiliki measured cost nol. HF/judge/hosting di
luar laporan OpenAI ini; laporan tidak menonaktifkan guard all-inclusive.

Ekspor tanpa inferensi ke direktori baru, termasuk ketika cohort berhenti:

```sh
node --import tsx tools/exp-03/cli.ts export <direktori-arsip-baru>
```

Ekspor memuat 2400 posisi operasi, 1800 parent, status failed/timeout/unknown/
NOT_EXECUTED, accounting, event dan generator transcript yang tersedia serta
rencana review manusia yang sudah frozen. Inventory resource belum lengkap
ditandai eksplisit; unknown biaya tidak diganti nol. Uji ekspor sebelum main
menghasilkan seluruh slot NOT_EXECUTED dan nol execution.

Penilaian dilakukan sesudah output tersedia: judge tetap GPT-6.1 Sol medium
pada sesi terpisah per packet, tanpa repository/tools/skor manusia, dengan
binding instrumen v2. CLI EVAL-02 lama memiliki validasi identitas pilot;
arsip main ini tidak diklaim sebagai input langsung CLI pilot. Pengemasan
packet main dan impor penilaian merupakan pekerjaan lanjutan EXP-03, memakai
instrumen frozen yang sama. Audit 360 parent/480 child, larangan mengganti
selected failure, dan fallback manual seluruh kelompok atau NE tetap berlaku.

## Verifikasi dan sisa pekerjaan

[Bukti verifikasi](EXP-03-verification.json) mencatat 23 test deterministik lulus,
typecheck/lint/format/boundary check, preflight lokal serta ekspor sebelum main.
Simulasi memakai fixture inference; keberhasilannya tidak membuktikan provider
akan tersedia selama main. Tidak ada angka kualitas, latency atau biaya main.

Saldo kredit HF USD5, ketiadaan spending limit dan kebijakan judge Pro
included-only sudah dicatat dari keputusan pengguna. Sebelum dispatch masih
perlu bukti batas konservatif biaya HF serta charge lain dan policy finansial
observed yang lengkap. Cap OpenAI offline, mekanisme reservasi cohort dan uji
resume sudah tersedia; reservasi konservatif OpenAI penuh melampaui pagu USD20.
`paidDispatchReady` tetap false sampai
policy finansial lengkap lulus consumer; koreksi akun tidak melewati guard.
Penutupan EXP-03 tetap memerlukan pelaksanaan
main, penilaian/review dan rekonsiliasi aktual; checklist induk belum ditandai
selesai.
