# EXP01-F3 — Smoke pilot-007 SINGLE_STAGE

Tanggal: 9 Desember 2026. Run: `pilot-007-single-stage-20261209-02`. Hasil: **PASS, 20 soal STRETCH diterima schema/domain service dan validator KotobaHub aktual**. EXP01-F3 ditutup DONE berdasarkan acceptance terbaru pengguna: menjalankan pengujian hanya pilot-007 dan menutup task bila berhasil. Runtime keseluruhan tetap NOT_READY_FOR_MAIN.

## Scope, izin dan plan

Pengguna menyetujui secara eksplisit pengiriman query pilot sintetis ke HF `hf-inference`/BAAI BGE-M3 serta konteks learner sintetis dan evidence silabus privat N5/N4 ke OpenAI `gpt-5.6-terra`. Batasnya satu eksekusi SINGLE_STAGE, maksimal satu embedding HF dan satu generate OpenAI, concurrency satu, nol warmup, provider retry dan schema retry. Reservasi estimasi tarif OpenAI maksimum USD 0,20; biaya HF tidak tersedia dan tetap null, dibatasi satu call. Tidak ada provisioning, reindex, perubahan database aplikasi atau alias/index.

Review persetujuan otomatis awal menolak eksekusi karena meminta izin lebih eksplisit atas data, tujuan eksternal dan biaya. Nol call terkirim pada penolakan tersebut. Setelah pengguna menjawab “Setujui pengujian terbatas tersebut”, consent disimpan bersama checksum plan. Tidak ada upaya menghindari penolakan sebelum persetujuan diterima.

Launcher pertama (`pilot-007-single-stage-20261209-01`) mengirim request lokal tanpa header Content-Type sehingga service mengembalikan HTTP 415 sebelum admission/provider. Attempt lokal itu mempunyai nol call HF/OpenAI dan tetap diarsipkan. Launcher diperbaiki untuk mengirim `application/json`; plan baru mempertahankan payload, provider, konfigurasi dan batas biaya yang sama, dengan consent turunan serta bukti nol konsumsi inference sebelumnya. Ini bukan retry model berbayar atau penggantian hasil pilot historis.

Plan final diterbitkan sebelum dispatch, mengikat source, schema, konfigurasi dan request. Checkpoint `wx` mencegah eksekusi ulang launcher pada direktori yang sama. Deadline request 120 detik; timeout adapter OpenAI tetap 30 detik, maksimum 4.096 output token, dan timeout HF tetap 15 detik. Guard transport menolak call HF/OpenAI tambahan, reranker, serta akses Qdrant selain operasi baca yang diperlukan. Reservasi tarif konservatif aktual sebelum OpenAI adalah USD 0,0973645, di bawah batas USD 0,20; reservasi bukan tagihan.

Pengujian memakai composition runtime, controller REST dan runner SINGLE_STAGE melalui Fastify inject pada endpoint `/v1/practice/generate`, dengan HF/OpenAI serta Qdrant lokal nyata. Jalur ini tidak menggunakan listener TCP eksternal dan tidak menguji TLS/auth antarhost. Readiness dan pemeriksaan corpus/index berhasil tanpa inference sebelum dispatch. Observability memakai ledger baru, terpisah dari EXP-01.

## Hasil nyata

| Pemeriksaan | Hasil |
| --- | --- |
| Case / mode | pilot-007 / SINGLE_STAGE |
| Query embedding HF | HTTP 200, tepat satu actual call |
| Generate OpenAI | HTTP 200, tepat satu actual call |
| HTTP service | 200 |
| Jumlah dan difficulty soal | Tepat 20; seluruhnya STRETCH |
| Event generation_validated | VALID, ordinal 1, reason/index null |
| Terminal | SUCCESS, traceComplete true |
| Integritas ledger | Trace VALID, response VALID; 14 event |
| Provider/schema retry | Nol |
| Rekonsiliasi | Dua attempt unik, dua accounting entries, nol unaccountedAttemptIds |
| Validator KotobaHub aktual | Menerima output yang sama tanpa mutasi; 32 checksum source cocok, working tree aplikasi tidak berubah |

Execution ID baru adalah `2dce1e45-c0de-4d9d-8a62-00f275401403`. Durasi terminal teramati sekitar 20,326 detik untuk satu eksekusi; ini bukan estimasi distribusi latency penelitian. Model, instructions, input generator termasuk evidence terpilih, schemaName dan jsonSchema dibandingkan dengan transcript generate historis pilot-007 dan semuanya identik. Payload awal sama kecuali metadata korelasi/deadline/run baru. Kesamaan input tidak membuat output model deterministik.

Output mentah provider dan response service baru disimpan dalam artefak privat, termasuk bila kelak diperlukan audit. Token autentikasi tidak dimasukkan ke artefak. Pemeriksaan validator aplikasi memakai output aktual ini dengan provider/log mock, sehingga tidak menambah inference atau biaya.

## Usage dan biaya

Usage generate: 3.205 input token, 2.554 output token, total 5.759 token. Provider melaporkan nol cache-read, 3.202 cache-write input dan 272 reasoning output tokens; detail tersebut merupakan subset, bukan token tambahan yang dijumlah ulang.

Estimasi tarif OpenAI dari accounting OBS-02 adalah **USD 0,038659**, dengan snapshot harga 25 November 2026. Komponen biaya dihitung ulang memakai Decimal dan cocok. Settlement/reported provider cost tetap null. Biaya HF serta total online execution tetap null; known subtotal OpenAI tidak dilaporkan sebagai total biaya seluruh run. Hosting tidak dialokasikan pada smoke ini.

## Penutupan task dan batas bukti

Acceptance terbaru pengguna menerima satu pengujian pilot-007 yang berhasil sebagai dasar DONE. Hasil ini memenuhi acceptance tersebut; [investigasi offline](EXP-01-F3-post-validation.md) dan [snapshot verifikasi offline](EXP-01-F3-verification.json) dipertahankan sebagai riwayat sebelum smoke. [Verifikasi smoke](EXP-01-F3-live-smoke-verification.json) mengikat plan, consent, script, output, ledger, pemeriksaan aplikasi dan source final dengan checksum.

Tidak ada perubahan prompt, schema, model, mapper atau pelonggaran validator untuk mendapatkan hasil ini. Perbaikan EXP01-F3 tetap berupa diagnosis constraint dan regresi, sedangkan sampel live membuktikan keberhasilan input yang diuji. Penyebab kegagalan historis belum teridentifikasi karena output lama tidak tersimpan. Satu sampel sukses tidak membuktikan kegagalan tersebut mustahil berulang, peningkatan reliabilitas statistik, atau kualitas Jepang/pedagogis secara semantik.

Plan, hasil dan failure EXP-01 tidak ditulis ulang. Artefak privat ada di `artifacts/exp-01-f3/pilot-007-single-stage-20261209-01/` dan `...-02/`; keduanya perlu disimpan untuk audit. Source/model revision remote tetap belum terverifikasi. EXP01-F4, evaluasi semantik, parameter pilot dan freeze tetap memerlukan bukti serta scope tersendiri.
