# EXP-03: diagnostik terpisah untuk input posisi 229

Tanggal: 18 Desember 2026. Task: EXP-03, diagnostik setelah batch 3 berhenti
pada `UNKNOWN_OPENAI_CHARGE`. Run terpisah:
`exp-03-position-229-diagnostic-20261218`.

**Satu request diagnostik selesai tanpa timeout**, menerima HTTP 200 dalam
24767,887375 ms (sekitar 24,77 detik) dengan batas provider tetap 30 detik.
Biaya OpenAI menurut usage dan harga frozen adalah USD0,035311 dari pagu
diagnostik USD0,10. Hasil main posisi 229 tetap TIMEOUT dan biaya attempt
pertama masih unknown; batch 3 tidak dilanjutkan.

## Otorisasi dan pelaksanaan

Peneliti menyetujui usulan satu uji diagnostik terpisah dengan input, model,
prompt, schema dan timeout yang sama, pagu OpenAI USD0,10 serta hasil main
posisi 229 tetap TIMEOUT. Konfirmasi: "Iya, saya menyetujui satu uji diagnostik
yang kamu sarankan". Scope tidak mencakup panggilan kedua, timeout 60 detik,
replacement hasil main, judge atau kelanjutan batch.

Uji dilakukan pukul 04:21:52-04:22:17 WIB melalui adapter provider yang sama,
`createOpenAiGenerator`, memakai transcript request attempt lama sebagai sumber.
Instruksi, input, model `gpt-5.6-terra`, schema dan parameter provider identik.
Endpoint tetap `https://api.openai.com/v1/responses`, service tier `default`,
`store=false`, output cap 4096 token, concurrency satu dan retry nol.
Execution/attempt ID diagnostik berbeda dari identitas main.

Uji langsung pada adapter provider mengisolasi pertanyaan apakah request
selesai sebelum batas 30 detik. JSON keluaran diperiksa terhadap schema
generator; pipeline REST dan seluruh post-validation domain service tidak
dijalankan kembali. Hasil ini tidak diberi label `DOMAIN_VALID_SUCCESS` main.

## Hasil dan accounting

| Observasi | Hasil |
| --- | --- |
| Panggilan OpenAI aktual | 1 |
| Panggilan HF / warmup / retry | 0 / 0 / 0 |
| HTTP provider | 200 |
| Durasi attempt provider | 24,767887375 detik |
| Timeout provider | 30 detik, tidak diubah |
| Error / timeout | Tidak ada |
| Validasi JSON schema generator | Lulus |
| Token input | 1448 |
| Cached input token | 1445, bagian dari input |
| Token output | 2918, termasuk 493 reasoning token |
| Total token | 4366 |
| Estimasi biaya OpenAI | USD0,035311 |
| Bound konservatif admission | USD0,081617 |
| Pagu diagnostik | USD0,10 |

Usage dan tarif lengkap; harga memakai snapshot frozen yang sama dengan main.
Biaya tersebut merupakan estimasi tarif, bukan settlement invoice provider.
Biaya diagnostik disimpan terpisah dan tidak ditambahkan sebagai call pada
ledger main. Biaya attempt pertama posisi 229 tetap `null`.

## Integritas dan verifikasi

Harness baru berada di `tools/exp-03-diagnostic/`, di luar source tooling
cohort frozen. Sebelum dispatch, harness memeriksa binding frozen, konfigurasi
efektif dan transcript sumber. Bound dari financial evidence main untuk payload
LLM_ONLY generate yang sama, 81617 micro-USD, berada di bawah approval
diagnostik 100000 micro-USD. Ini batas admission konservatif, bukan jaminan
settlement provider.

Guard hanya menerima satu POST ke endpoint dan payload yang telah diikat.
Receipt dispatch diterbitkan durable sebelum jaringan dipanggil. Receipt
`started.json` bersifat immutable untuk mencegah invocation kedua mengirim
ulang, termasuk setelah crash. Tidak ada otomatisasi percobaan berikutnya.
Dua tes offline membuktikan penolakan panggilan kedua, drift endpoint/payload
dan kegagalan admission durable tanpa dispatch. Typecheck dan lint harness lulus.

Setelah uji, inventori dan checksum seluruh **1646 berkas main** tetap identik,
termasuk journal, ledger, receipt, approval, plan dan konfigurasi. Transcript
diagnostik cocok pada instruksi/input/model/schema dengan transcript sumber,
sedangkan execution/attempt ID berbeda. Verifikasi paket frozen tetap lulus
pada 583 binding. Checkpoint main tetap 229 operasi terminal dengan batch 3
belum selesai.

## Makna hasil dan kelanjutan

Payload yang sama dapat selesai dalam 30 detik pada percobaan diagnostik ini.
Satu keberhasilan belum menetapkan penyebab timeout awal atau tingkat timeout,
dan belum cukup untuk memutuskan perubahan batas menjadi 60 detik. Durasi
provider, shared load dan cache dapat berbeda antar panggilan. Cached usage
diagnostik tidak membuktikan bahwa attempt pertama selesai atau berapa biayanya.

Keberhasilan diagnostik tidak merekonsiliasi usage atau charge attempt lama.
Hold `UNKNOWN_OPENAI_CHARGE` pada main tetap berlaku, posisi berikutnya 230
tetap `NOT_EXECUTED`, dan tidak ada penggantian hasil TIMEOUT. Keputusan
timeout atau failure policy untuk main tetap memerlukan versi/amendemen
eksperimen yang dicatat terpisah.

## Bukti

- [Plan dan otorisasi](../../research/experiments/exp-03-position-229-diagnostic-20261218/plan.json).
- [Receipt dispatch](../../research/experiments/exp-03-position-229-diagnostic-20261218/provider-dispatch.json).
- [Attempt dan usage provider](../../research/experiments/exp-03-position-229-diagnostic-20261218/attempt.json).
- [Accounting](../../research/experiments/exp-03-position-229-diagnostic-20261218/accounting.json).
- [Hasil diagnostik](../../research/experiments/exp-03-position-229-diagnostic-20261218/result.json).
- [Output provider](../../research/experiments/exp-03-position-229-diagnostic-20261218/provider-result.json).
- [Verifikasi integritas](../../research/experiments/exp-03-position-229-diagnostic-20261218/verification.json).
- [Manifest checksum](../../research/experiments/exp-03-position-229-diagnostic-20261218/evidence-manifest.json).
- [Hasil parsial batch 3](EXP-03-batch-03.md).
