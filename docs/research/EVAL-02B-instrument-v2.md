# EVAL-02B — Penyelarasan instrumen v2 sebelum kalibrasi ulang

Lanjutan 13 Desember: [audit dampak rating v1](EVAL-02B-human-rating-audit.md)
menggantikan rencana menulis ulang seluruh rating manusia. Semua 609 posisi
diaudit: 497 dapat dipertahankan sebagai usulan, 42 perlu dikonfirmasi dan 70
perlu direvisi. Workspace audit adalah daftar kerja aktif; uraian paket kosong
dan rencana penilaian ulang seluruhnya di bawah merupakan tahap persiapan sebelum
amendemen ini. Rubric dan prompt v2 tidak berubah; review manusia/sign-off belum
dilakukan.

Tanggal: 13 Desember 2026. Status: **instrumen dan paket offline disiapkan;
review semantik peneliti serta kalibrasi aktual belum dilakukan**. Task induk
EVAL-02/EVAL-02B tetap terbuka. Tidak ada sesi Codex, rating manusia atau output
generator baru pada perubahan ini.

Pengguna meminta perbedaan penerapan kriteria manusia–Codex diperbaiki sebelum
kalibrasi ulang. Scope persiapan ini memakai hasil validation router v3 DS-01 v4
yang sama, dengan instrumen evaluasi versi baru. Istilah v2 di sini adalah versi
instrumen, bukan router v2, dataset baru atau repetition generator tambahan.
Dependensi: instrumen EVAL-02A, output EXP01-F4 validation v3, implementasi EVAL-01,
dan [audit aktual EVAL-02B](EVAL-02B-calibration.md).

## Perubahan yang tersedia

| Masalah audit                                       | Implementasi v2                                                                                                                                                                                                   |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reference recommend menuntut alasan di luar DTO     | Overlay evaluator mengganti tuntutan tersebut pada seluruh paket recommend yang scoreable. Tuple, target, katalog dan prioritas tetap dinilai; penilai menulis alasan di assessment.rationale.                    |
| Jumlah dan batas klaim berbeda                      | Rubric mendefinisikan proposisi atomik, urutan inventaris, pengulangan, relasi kunci, tuple, pemetaan skill, confidence serta perbedaan premis faktual dengan distractor/struktur.                                |
| Dukungan evidence ditafsirkan berbeda               | Parafrasa, lookup dan inferensi deterministik dibatasi oleh evidence aktual. Instruksi tugas bukan bukti kebenaran hasil; reference evaluator dan pengetahuan luar tidak diperlakukan sebagai evidence generator. |
| Kode skill dipakai sebagai pengganti kesesuaian isi | Adherence mempertimbangkan isi, batas semantik reference, seluruh item dan cakupan target wajib.                                                                                                                  |
| Register dan kunci ambigu                           | Register sah tanpa batas eksplisit tidak dihukum karena preferensi gaya. Beberapa opsi sah pada soal pilihan tunggal dinilai sebagai masalah correctness/keterjawaban.                                            |
| Pemetaan positif normalize dan severity berbeda     | Pemetaan lengkap, parsial dan seluruh target terlewat dibedakan. Negasi, pengenalan konstruksi dan sekadar paparan dibedakan; omissions bukan klaim unsupported baru.                                             |
| Difficulty recommend berbeda anchor                 | Patokan ordinal REMEDIAL–STANDARD–STRETCH: jarak band 0/1/2 memakai 1/0,5/0. Acuannya reference evaluator; bukan syarat runtime.                                                                                  |
| Komponen sekunder kurang rinci                      | Relevansi, keselarasan profil dan kepatuhan silabus memperoleh anchor serta batas applicability sendiri.                                                                                                          |

Aturan klaim dan anchor berlaku untuk manusia dan Codex melalui rubric yang sama.
Tidak ada skor kasus aktual atau rating ADR yang dimasukkan sebagai target judge.
Contoh pada rubric bersifat sintetis. Perubahan mencakup semua komponen yang
relevan, termasuk kelompok yang sebelumnya lulus atau tidak mempunyai ICC.

Anchor batch all/some/none dan jarak band recommend adalah operasionalisasi v2
yang eksplisit. Peneliti perlu meninjau makna serta konsekuensinya sebelum
instrumen dipakai sebagai evaluator final. Persetujuan v1 tetap historis; agent
tidak menandatangani review semantik manusia atau menjamin ICC meningkat.

## Berkas dan paket

| Berkas                                                                             | Isi                                                                                             |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Rubric v2](../../research/evaluation/eval-02-v2/rubric.json)                      | Definisi tujuh komponen, inventaris klaim, evidence, anchor dan contoh sintetis.                |
| [Prompt v2](../../research/evaluation/eval-02-v2/judge-prompt.txt)                 | Instruksi judge yang mengacu pada rubric bersama.                                               |
| [Panduan bersama](../../research/evaluation/eval-02-v2/scoring-guide.md)           | Prosedur manusia/judge dan batas penilaian setelah paparan hasil.                               |
| [Reference overlay](../../research/evaluation/eval-02-v2/reference-overrides.json) | Dua penggantian teks evaluator recommend; source dataset tidak diubah.                          |
| [Protokol v2](../../research/evaluation/eval-02-v2/protocol.json)                  | Aturan penilaian ulang, status review dan invariant yang diwarisi.                              |
| [Rencana persiapan](../../research/evaluation/eval-02-v2/preparation-plan.json)    | Cohort sumber, checksum, cakupan dan hash berkas historis yang dilindungi.                      |
| [Manifest instrumen](../../research/evaluation/eval-02-v2/manifest.json)           | Binding artefak dan tooling persiapan.                                                          |
| [Builder](../../tools/eval-02/realignment.ts)                                      | Memvalidasi sumber, menerapkan overlay hanya pada evaluator, membuat ID baru dan lembar kosong. |
| [Verifikasi](EVAL-02B-instrument-v2-verification-20261213.json)                    | Pemeriksaan struktur, kesamaan paket, retensi dan integritas.                                   |

[Hasil persiapan](../../research/evaluation/eval-02-v2/preparation.json) mengikat
paket aktual dan jumlah slot. [Hasil checks](EVAL-02B-instrument-v2-checks-20261213.json)
mencatat command, environment, log dan blocker existing.

Paket tersedia pada
`artifacts/eval-02/eval02b-instrument-v2-preparation-20261213/`:

- `human/index.md`: 72 halaman anonim, dengan 96 slot operasi.
- `human/working/rating-sheet.json`: lembar kosong untuk 87 output scoreable;
  sembilan slot unavailable tetap dipertahankan tanpa skor semantik.
- `human/working/timing.csv`: kolom waktu aktif masih kosong, bukan estimasi.
- `judge/tasks/`: 87 request dan prompt terikat v2, belum dieksekusi.
- `private/identity-key.json`: mapping mode/kasus/outcome untuk analisis, terpisah
  dari bahan yang diberikan kepada penilai.

Seluruh input, output dan supplied evidence generator dipertahankan. Hanya
reference evaluator recommend pada 21 paket scoreable yang berubah. Sembilan
expected rejection tetap mempunyai slot dan outcome asal. Paket v2 tidak
memasukkan rating v1 atau hasil sesi invalid/gagal lama sebagai rating baru.

Persiapan dapat direproduksi ke direktori baru:

```bash
node --import tsx tools/eval-02/realignment-cli.ts prepare \
  artifacts/exp-01-f4/v3-validation-20261212-01/export/eval02-input.json \
  /tmp/eval02b-instrument-v2-new-bundle

node --import tsx tools/eval-02/realignment-verify.ts \
  /tmp/eval02b-instrument-v2-new-bundle \
  /tmp/eval02b-instrument-v2-new-verification.json
```

Builder dan verifier menolak menimpa tujuan yang sudah ada. Builder v2 memakai
parser transcript, validator output serta schema assessment existing; source
tooling v1 dan manifest approval v1 tidak diubah. CLI judge/import v1 tetap
terikat v1 dan akan menolak binding paket v2. Aktivasi runner/impor v2 menjadi
bagian pelaksanaan kalibrasi berikutnya, dengan binding dan scope baru; tidak
ada penggantian default atau dispatch tersembunyi pada persiapan ini. Bila
output cohort lain dipilih, rencana binding v2 harus diamendemen terlebih dahulu.

## Penilaian ulang dan batas blinding

Karena inventaris klaim, interpretasi dan anchor berubah lintas operasi, rencana
v2 menyediakan penilaian ulang manusia dan Codex pada **seluruh 87 output**.
Jangan hanya memilih sepuluh kelompok di bawah threshold atau pasangan yang
berbeda. Rating dan inventaris lama tetap menjadi bukti historis, bukan angka
yang ditimpa atau dipindahkan otomatis ke versi baru.

ADR sudah melihat hasil judge v1. Jika ADR menilai ulang, laporkan sebagai
penilaian kalibrasi setelah paparan hasil, dengan keterbatasan tersebut. ID
anonim baru tidak memulihkan blinding lama. Untuk penilaian manusia yang belum
terpapar hasil judge, diperlukan penilai yang benar-benar belum melihatnya.
Pemilihan penilai tetap keputusan peneliti; bantuan AI bukan pengganti manusia
independen. Jangan mencampur rating dari beberapa manusia lalu mengklaim satu
pasangan penilai tetap tanpa amendemen desain ICC.

Dalam kedua jalur, rating manusia v2 dikunci sebelum hasil Codex v2 dibuka.
Identitas, waktu aktif dan attestasi dicatat dari kejadian sebenarnya. Perubahan
ini tidak mengisi field tersebut atas nama peneliti.

## Verifikasi dan pekerjaan berikutnya

Enam skenario unit memeriksa overlay hanya pada reference, penolakan source
stale, retensi seluruh slot, rating baru kosong, binding request lintas versi,
kesamaan bahan kedua penilai dan perlindungan dari penimpaan. Verifier paket
membandingkan setiap output/evidence dengan paket cohort asli melalui mapping
privat, memeriksa hash berkas historis dan mengaudit 21 reference recommend.
Hasil command aktual dicatat pada bukti verifikasi, terpisah dari pengukuran ICC.

Seluruh **1.040 unit test lulus**, termasuk enam skenario baru, pada Node 24.22.1
dan npm 11.19.1 dengan izin subprocess/socket fixture lokal. Typecheck, lint,
build, architecture check dan verifikasi instrumen v1 lulus. Format instrumen v2
lulus. Patch Node aktual berbeda dari pin proyek 24.22.3 dan dicatat pada checks.

`npm run check` tertahan pada binding EVAL-01 untuk manifest DS-01 v4: hash
aktual `3b854a4c…` berbeda dari expected `ef45f0b2…`. Kedua berkas identik dengan
HEAD, sehingga mismatch sudah ada sebelum perubahan ini. Probe EVAL-01 pada
Node 24 mengonfirmasi masalah yang sama. Format global tertahan pada
`.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`, di luar
scope. Kedua masalah tersebut dicatat tanpa memperbarui binding historis atau
memformat tooling lain. Run unit pertama di sandbox gagal pada batas proses/
fixture; pengulangan lengkap dengan akses fixture lulus tanpa perubahan runtime.

Tidak ada perubahan jumlah dataset, mode, repetition, Q/bobot/applicability,
ICC(A,1), threshold 0,75, bootstrap/seed/CI, failure policy, kontrak API,
generator, router, corpus atau index. Usage/biaya/ICC baru tetap null. Penelitian
belum freeze. Langkah berikutnya adalah review semantik instrumen dan pemilihan
penilai, lalu penilaian ulang pada scope kalibrasi baru yang disetujui; keputusan
penerimaan judge tetap berdasarkan hasil berikut beserta coverage, CI, MAE dan
bias, bukan target kenaikan ICC.
