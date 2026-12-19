# EXP-03: judge batch 02 dan koreksi provider Orbit

Tanggal: 19 Desember 2026. Batch 02 telah mencapai 100 sesi terminal:
99 penilaian valid dan satu kegagalan historis karena batas penggunaan Codex.
Delapan task yang semula belum dicoba diselesaikan melalui provider Orbit
atas koreksi peneliti, tetap GPT-6.1 Sol medium. Tidak ada sesi aktif atau unknown.
Bagian pelaksanaan awal di bawah mempertahankan hasil sebelum koreksi provider;
hasil kelanjutan tercatat pada bagian terakhir dan receipt baru.

Batch ini adalah batch penilaian judge, terpisah dari batch inferensi main
pada `EXP-03-batch-02.md`. Dependensinya tetap output primer
`exp-03-amended-primary-v1`, rating manusia frozen, instrumen EVAL-02 v2,
dan antrean judge existing. Prompt, rubric, packet, model, kebijakan sumber
skor, dan output main tidak berubah.

## Pelaksanaan dan penghentian

Peneliti meminta, "Tolong jalankan batch 2 untuk penilaian judge EXP-03".
Automatic approval review awalnya menolak peluncuran karena meminta izin
eksplisit untuk payload dan tujuan eksternal. Belum ada sesi yang dimulai
pada percobaan peluncuran tersebut. Peneliti kemudian menjawab,
"Setuju, kirim dan jalankan batch 2", atas pertanyaan pengiriman 100 paket
anonim berisi input/output eksperimen, evidence, reference, dan rubric ke
Codex/OpenAI menggunakan kuota Pro, tanpa retry atau pembelian kredit.
[Persetujuan pengiriman](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-02-external-consent.json)
disimpan terpisah dari permintaan awal.

Launcher memakai Node 24.22.3, client Codex 0.177.3, `gpt-6.1-sol`, reasoning
`medium`, dan maksimum tiga sesi paralel. Setiap task memakai sesi baru dengan
tool eksternal dinonaktifkan. Source launcher dan helper disalin sebelum
dispatch ke `launcher-batch-02/`; checkpoint mengikat hash source aktual.

Pelaksanaan berlangsung pada 19 Desember 2026 pukul 07:33:14.222 sampai
07:54:43.114 WIB. Task
`6540c5ab4a34f5c550ed546aa0d496b459043d359224d72165334968ad9a1ae2-evaluate`
berakhir dengan exit code 1, satu thread, nol turn selesai, dan dua event
error. Pesan provider menyatakan batas penggunaan telah tercapai dan
menampilkan waktu mencoba kembali `11:22 AM`; zona waktunya tidak
terverifikasi. Pesan ini bukan bukti kuota sudah tersedia pada waktu tertentu.

Launcher berhenti menjadwalkan task baru setelah kegagalan itu. Dua sesi yang
sudah aktif dibiarkan selesai dan keduanya menghasilkan penilaian valid.
Launcher kemudian berakhir dengan exit code 1 sesuai guard penghentian.
Task gagal dipertahankan tanpa skor semantik dan tidak dikirim ulang.

| Status batch 02                                        | Jumlah        |
| ------------------------------------------------------ | ------------- |
| Task terjadwal                                         | 100           |
| Sesi terminal                                          | 92            |
| Penilaian valid setelah impor strict                   | 91            |
| Gagal karena batas penggunaan                          | 1             |
| Belum dieksekusi                                       | 8             |
| Unknown / sesi aktif / retry aplikasi / tool eksternal | 0 / 0 / 0 / 0 |
| Session ID unik                                        | 92            |
| Maksimum sesi bersamaan dari interval checkpoint/hasil | 3             |

## Rekonsiliasi dan verifikasi

[Audit batch 02](../../research/experiments/exp-03-main-v1/human-review-return-20261219/audit-batch-02/analysis.json)
memvalidasi kembali checkpoint, request, response, event, hash artefak, dan
session ID seluruh attempt. Total kumulatif menjadi 192 sesi: 190 valid dan
dua gagal, termasuk kegagalan batch 01 yang tetap dipertahankan. Sebanyak
2.141 task judge belum dieksekusi; 67 output main unavailable tetap terpisah
dari kegagalan judge.

Pada sampel audit manusia, 205 dari 480 slot telah terminal: 190 penilaian
valid, dua kegagalan judge, dan 13 output unavailable. Sebanyak 275 task sampel
belum dieksekusi. Audit main masih `MAIN_AUDIT_INCOMPLETE`; ICC Q4/Q3 dan
keputusan sumber judge tetap pending. Gagal atau missing tidak diganti nol.

Delapan test scoring lulus. Verifikasi freeze memeriksa 360 parent, 480 child,
467 assessment tersedia, dan 1.676 binding berkas. Planner memvalidasi seluruh
2.333 task tanpa panggilan provider. Pemeriksaan akhir memastikan 500 artefak
batch 01 tetap identik, tidak ada attempt di luar batch 01/02, dan 192 session
ID kumulatif unik. Audit tidak memanggil provider. Usage, biaya, served revision,
dan retry internal provider yang tidak teramati tetap null.

- [Receipt batch 02](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-02-receipt.json)
- [Bukti pemeriksaan awal](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-02-preflight.json)
- [Status antrean](../../research/experiments/exp-03-main-v1/human-review-return-20261219/queue-state.json)

## Kelanjutan

Setelah pelaksanaan awal, antrean menunjuk batch 02 dengan status `PARTIAL_HELD_USAGE_LIMIT`.
Daftar delapan task yang belum dicoba disimpan pada receipt. Tidak ada dispatch
otomatis, pembelian kredit, pergantian model, atau retry task gagal.

Pada penghentian awal, guard hanya menerima rekonsiliasi kegagalan terminal
dengan exit code 0. Pemeriksaan kelanjutan di bawah menambahkan dukungan
khusus kegagalan kuota dengan exit code 1, tanpa menghapus checkpoint atau
mengganti hasil gagal. Batch 03 tetap memerlukan permintaan peneliti terpisah.
EXP-03 belum ditutup.

### Pemeriksaan kelanjutan 19 Desember 2026

Peneliti meminta, "Tolong lanjutkan 8 task yang belum dieksekusi".
Pemeriksaan melalui `account/rateLimits/read` pada 08:12:22 WIB menemukan
kuota utama 100%, `ordinaryUsageAllowed=false`, dan reset pada
19 Desember 2026 pukul 11:22:10 WIB. Waktu ini berasal dari epoch respons
layanan; ketersediaan aktual tetap perlu diperiksa kembali setelah reset.
Tidak ada thread/turn model atau packet eksperimen pada pemeriksaan ini.
Metode read-only mengikuti [dokumentasi resmi App Server OpenAI](https://developers.openai.com/codex/app-server).

Respons layanan saat pemeriksaan melaporkan `planType=plus`, berbeda dari
label Pro pada catatan persetujuan sebelumnya. Perbedaan metadata ini dicatat;
paket historis tidak ditulis ulang dan tidak ada pembelian kredit atau
pergantian akun/model. Respons tersebut tidak membuktikan jenis paket saat
sesi historis dijalankan.

Guard baru memverifikasi hash result/log/response, identitas sesi, dan error
kuota sebelum menerima rekonsiliasi exit code 1. UNKNOWN, timeout, tool
eksternal, error selain kuota, atau hash berbeda tetap ditolak. Verifikasi
offline atas 192 sesi terminal menerima dua kegagalan yang dipertahankan dan
memilih tepat delapan task tanpa artefak attempt. Sebelas test, typecheck,
dan lint lulus. Sesi judge baru tetap nol karena kuota masih tertutup.

[Paket kelanjutan](../../research/experiments/exp-03-main-v1/human-review-return-20261219/batch-02-continuation-01/preflight.json)
menyimpan delapan ID task dan snapshot source yang disiapkan. Receipt batch
02 serta audit sebelumnya tetap snapshot historis; total 91 valid, satu
gagal, dan delapan belum dieksekusi pada batch ini tidak berubah.

### Koreksi provider dan penyelesaian delapan task

Peneliti mengoreksi provider agar memakai `orbit` dari
`/home/user/.codex/config.toml`, dengan model GPT-6.1 Sol medium yang sama.
Pemeriksaan identitas login lokal menemukan `andrian8367@gmail.com` dengan
metadata paket Plus. Launcher historis memakai `--ignore-user-config` tanpa
provider eksplisit, sehingga konfigurasi Orbit terlewati dan sesi memakai
autentikasi ChatGPT. Identitas akun lokal saat pemeriksaan tidak membuktikan
identitas setiap sesi historis secara terpisah.

[Amendemen provider](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/amendment.json)
mengikat delapan ID task yang belum pernah dicoba, hash config sumber dan
export frozen. Scope ini menggantikan batas autentikasi ChatGPT/Pro-only
khusus delapan task tersebut, tanpa menulis ulang manifest frozen atau izin
batch 03. Provider memakai `https://orbit.digitalcommunitylabs.com/api/v1`,
Responses API dan `ORBIT_API_KEY` existing. Nilai key tidak disimpan.
Reasoning `medium` diatur eksplisit meskipun config global memakai `high`.
Config global tidak diubah. Pengaturan retry request/stream client sama-sama
nol; fallback dan pembelian kredit tidak diaktifkan. Konfigurasi provider
eksplisit mengikuti [dokumentasi Codex](https://developers.openai.com/codex/config-advanced).

Delapan sesi berjalan pada 19 Desember 2026 pukul 08:26:57.335 sampai
08:28:52.172 WIB. Seluruhnya selesai dengan exit code 0 dan lolos impor
strict; maksimum tiga sesi bersamaan, nol error/tool event, nol retry aplikasi,
dan nol sesi unknown atau aktif. Kegagalan lama tidak dikirim ulang.
Batch 02 menjadi 99 valid/satu gagal dari 100 sesi. Total batch 01/02 menjadi
200 sesi: 198 valid dan dua gagal. Tersisa 2.133 task judge, termasuk 267
task sampel audit. Antrean menunjuk batch 03 dan dispatch otomatis tetap mati.

[Audit setelah Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/audit/analysis.json)
membedakan `exp-03-judge-orbit-v1` (8 sesi) dari
`exp-03-judge-chatgpt-login-v1` (192 sesi). Sampel manusia baru memiliki
213 dari 480 slot terminal. ICC Q4/Q3 serta keputusan sumber skor tetap
pending: sampel belum lengkap dan pooling lintas provider ditahan dengan
alasan `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Model alias yang sama
tidak membuktikan backend identik atau memindahkan validitas kalibrasi pilot
secara otomatis ke Orbit. Penyelesaian task ini belum menutup EXP-03.

Verifikasi memeriksa ulang seluruh 960 hash artefak sesi historis dan total
1.000 hash artefak setelah kelanjutan, serta 200 session ID unik. Selain
metadata cohort yang ditambahkan saat audit, hanya delapan baris import yang
diotorisasi berubah; rating/response historis dan packet frozen tetap identik.
Tiga berkas test, typecheck khusus tooling, lint, format, dan verifikasi freeze
lulus. Review subagent terpisah tidak tersedia karena sesi reviewer tidak
memiliki akses tool; pemeriksaan source dan bukti dilakukan oleh agent utama.
Usage, biaya, revision backend, identitas akun Orbit dan retry internal
provider yang tidak teramati tetap null; tidak ada klaim kuota Pro atau biaya nol.

- [Receipt delapan task Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/receipt.json)
- [Snapshot launcher Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/launcher/manifest.json)
- [Status antrean setelah Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/queue-state-after-orbit.json)
- [Verifikasi kelanjutan Orbit](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-orbit-v1-20261219/verification.json)
