# EXP-03: hasil batch 2 main experiment

Tanggal: 18 Desember 2026. Run: `exp-03-main-v1`. Batch 2 selesai pada
03:38:19-03:45:38 WIB, mencakup posisi frozen 101-200. Instruksi peneliti:
"Tolong jalankan batch 2 main experiment". Batas OpenAI USD5 per batch dan USD20
kumulatif termasuk batch 1 mengikuti [approval cohort](EXP-03-cohort-budget-approval.md).

## Hasil eksekusi

- 100/100 operasi ditutup: 96 `DOMAIN_VALID_SUCCESS` dan empat `FAILED`.
- Timeout, unknown, expected rejection, retry dan replacement masing-masing nol.
- Mode: 33 LLM_ONLY, 34 SINGLE_STAGE dan 33 ADAPTIVE.
- Operasi: 18 generate, 24 evaluate, 29 normalize dan 29 recommend.
- Kumulatif: 200/2400 operasi ditutup, 196 sukses domain dan empat failure;
  2200 posisi berikutnya tetap `NOT_EXECUTED`.
- Parent kumulatif: 142 sukses domain, empat gagal dan 1654 `NOT_EXECUTED`;
  satu dari kelompok terakhir sudah memiliki sebagian child yang dijalankan.

Batch adalah batas operasional, bukan jumlah kasus unik. Normalize/recommend
dapat melintasi batas batch dan tetap satu parent. Sukses domain belum membuktikan
kualitas semantik atau efektivitas metode.

Empat failure berasal dari evaluate, seluruhnya HTTP 422 dengan kode
`POST_VALIDATION_FAILED` dan `retryable=false`:

| Posisi frozen | Kasus | Mode | Repetition |
| --- | --- | --- | --- |
| 137 | main-063 | ADAPTIVE | 1 |
| 181 | main-069 | LLM_ONLY | 1 |
| 182 | main-069 | ADAPTIVE | 1 |
| 183 | main-069 | SINGLE_STAGE | 1 |

Hasil, transcript dan biaya failure dipertahankan tanpa pengiriman ulang,
perubahan input, tuning atau penggantian hasil. Kode terminal ini belum
menetapkan penyebab semantik spesifik; penilaian keluaran tetap pekerjaan terpisah.
[Inventori failure](../../research/experiments/exp-03-main-v1/batch-02-20261218/failures.json)
memuat request dan parent ID untuk penelusuran.

## Biaya dan usage

Biaya OpenAI batch 2 menurut usage tercatat dan harga frozen adalah
**USD0,40522066**, sekitar 8,10% dari batas batch USD5. Kumulatif batch 1-2
**USD0,85627419**, dengan sisa nominal cap OpenAI USD19,14372581.

Guard membulatkan ke atas per request: USD0,405258 untuk batch 2 dan
USD0,856349 kumulatif. Sisa cap menurut guard adalah USD19,143651. Receipt
mencatat `holdReason=null` serta tidak ada reservasi request yang masih ditahan.

Batch 2 memuat 100 actual attempt OpenAI, nol retry, 219029 token input dan
21862 token output, termasuk 117570 cached input token. Seluruh attempt OpenAI
memiliki usage/harga lengkap; tidak ada attempt yang tidak teraccounting.
HF mencatat 78 call: 70 query embedding dan delapan rerank. Biaya HF tetap
`null`; hosting dan total all-inclusive juga belum diketahui. Biaya OpenAI ini
bukan settlement invoice provider atau total seluruh biaya RAG. Judge dan
review manusia belum dijalankan.

## Verifikasi dan kendala operasional

Preflight live lulus dengan 583 binding frozen, konfigurasi efektif yang sama,
indeks DENSE 394 point dan readiness HTTP 200. Pemeriksaan awal dalam sandbox
gagal pada probe Qdrant; preflight dengan akses jaringan yang disetujui kemudian
lulus tanpa inference. Tidak ada perubahan konfigurasi atau source untuk
mengatasi pembatasan akses tersebut.

Setelah eksekusi, checksum 23 berkas tooling dan 738 berkas aktif terdahulu
selain journal tetap identik. Journal lama menjadi prefix byte-identik dari
journal baru. CLI status memverifikasi hash chain beserta 401 receipt; 200 trace
dan response kumulatif valid. Hasil 100 operasi batch 1 pada ekspor tetap
identik, urutan batch 2 cocok dengan plan, dan kedua writer lock sudah dilepas.

Command execute keluar dengan kode 1 setelah menyimpan receipt
`batchComplete=true`, akibat kendala laporan otomatis yang juga muncul pada
batch 1: `ObservationError: TRACE_WRITE_FAILED`. Reporter membuat aplikasi kedua
ketika aplikasi eksekusi masih memegang writer lock ledger. Sesudah aplikasi
ditutup, `cost-report --json` dan `export` terpisah berhasil dengan exit 0.
Tidak ada request eksperimen yang dikirim ulang untuk pemulihan laporan.

## Bukti dan kelanjutan

- [Otorisasi eksekusi](../../research/experiments/exp-03-main-v1/batch-02-20261218/authorization.json).
- [Preflight batch 2](../../research/experiments/exp-03-main-v1/batch-02-20261218/preflight-live.json).
- [Receipt batch](../../research/experiments/exp-03-main-v1/batch-02-20261218/batch-receipt.json).
- [Laporan biaya](../../research/experiments/exp-03-main-v1/batch-02-20261218/cost-report.json).
- [Verifikasi dan hasil command](../../research/experiments/exp-03-main-v1/batch-02-20261218/verification.json).
- [Ekspor hasil, accounting dan transcript](../../research/experiments/exp-03-main-v1/batch-02-20261218/export).
- [Manifest checksum bukti](../../research/experiments/exp-03-main-v1/batch-02-20261218/evidence-manifest.json).

Checkpoint berikutnya adalah batch 3. Preflight sesudah batch 2 berstatus
`READY_TO_DISPATCH` dengan nol provider call; approval finansial sudah tersedia,
sedangkan eksekusinya tetap menunggu instruksi pengguna. EXP-03 tetap
IN_PROGRESS karena 2200 operasi, penilaian dan rekonsiliasi akhir belum selesai.
