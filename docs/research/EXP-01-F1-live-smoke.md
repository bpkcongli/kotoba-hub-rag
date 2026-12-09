# EXP01-F1 - Smoke evaluate ke OpenAI

Tanggal: 9 Desember 2026. Run: `evaluate-smoke-20261209-01`.
Status: **PASS, dua request diterima provider dan menghasilkan output domain valid**.
Runtime keseluruhan tetap NOT_READY_FOR_MAIN.

## Scope dan pelaksanaan

Pengguna meminta pengujian hit OpenAI untuk memastikan perbaikan kompatibilitas
`evaluate`. Smoke dibatasi dua input sintetis dari fixture kontrak, satu sumber
EN dan satu ID, mode LLM_ONLY, concurrency satu, tanpa retry atau warmup.
Tidak ada HF, Qdrant, reindex atau mutasi database aplikasi.

Plan disimpan sebelum eksekusi dengan SHA-256
`e0caa9a13497fe86c641e41a4a223e32a4b008d170b74e3ab69b10a7a1b11a49`.
Reservasi tarif maksimum USD 0,15; estimasi konservatif plan USD 0,079011.
Setiap request dibatasi 1.024 output token dan deadline 30 detik.
Estimasi memakai snapshot tarif OBS-02 bertanggal 25 November 2026,
reservasi input berdasarkan byte beserta margin, dan tarif cache write terbesar;
angka tersebut bukan bukti settlement provider.

Request dikirim oleh adapter runtime ke
`https://api.openai.com/v1/responses`, model `gpt-5.6-terra`, schema
`FreeResponseAssessmentV2`, strict output dan `store:false`.
Bundle approved `uc-02-rubric-v3`, prompt `uc-02-assessment-v2`, parser assessment,
mapping skor server, baseline runner dan validator respons runtime digunakan
bersama. Ini pengujian langsung jalur generator/baseline, tanpa menjalankan
endpoint REST lokal atau retrieval RAG.

## Hasil nyata

| Locale sumber/feedback | HTTP OpenAI | Assessment | Skor server | isCorrect | Validasi output |
| --- | --- | --- | --- | --- | --- |
| EN | 200 | GRADED | 100 | true | PASS |
| ID | 200 | GRADED | 100 | true | PASS |

Kedua feedback memakai locale yang diminta. Durasi runner teramati sekitar
3,044 dan 3,457 detik; dua sampel ini bukan estimasi performa penelitian.
Kedua response melaporkan served model `gpt-5.6-terra`; alias tersebut belum
membuktikan served revision. Hash schema dan prompt setiap attempt cocok
dengan plan. Kedua execution terminal SUCCESS dengan trace/response integrity
VALID, dua transcript, dua actual attempt INITIAL, nol retry dan nol attempt
tanpa accounting.

Usage total: 2.850 input token dan 123 output token, total 2.973 token.
Cache read 1.162 dan cache write 1.682 adalah subset input. Subtotal estimasi
tarif direct calls **USD 0,0059254**, dihitung dari raw accounting dan diperiksa
ulang memakai Decimal. Reported provider cost/settlement tetap null;
biaya hosting tidak dialokasikan sebagai bagian smoke ini.

## Artefak dan batas kesimpulan

[Bukti terstruktur](EXP-01-F1-live-smoke-verification.json) mengikat plan, script,
source runtime, ledger, transcript serta hasil dengan checksum. Artefak privat
berada di `artifacts/exp-01-f1/evaluate-smoke-20261209-01/`; simpan direktori
tersebut untuk audit. Credential `.env` dipakai hanya untuk autentikasi dan
tidak disalin ke laporan atau artefak smoke. Script dan output smoke terpisah
dari plan/hasil EXP-01.

Schema V2 terbukti diterima OpenAI dan dipetakan menjadi respons domain valid
pada dua sampel GRADED EN/ID. Smoke ini tidak menguji UNGRADABLE provider nyata,
jalur SINGLE_STAGE/ADAPTIVE dengan HF, variasi Jepang yang luas, ketahanan model,
atau reliabilitas statistik. Schema lama tidak dikirim ulang; penyebab seluruh
HTTP 400 historis tidak dapat dipastikan hanya dari keberhasilan ini.

Plan, manifest, hasil dan failure cohort EXP-01 tetap historis. Bukti verifikasi
offline EXP01-F1 juga dipertahankan sebagai snapshot sebelum smoke; hash
dokumentasi di dalamnya merekam isi pada waktu tersebut. Penerimaan schema
provider kini terbukti pada scope smoke ini. Pilot lengkap versi baru tetap
memerlukan plan serta scope/budget tersendiri untuk menilai HF, validasi domain
generate dan kalibrasi FAST/DEEP sebelum eksperimen utama.
