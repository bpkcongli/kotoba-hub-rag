# EXP01-F3 — Investigasi post-validation generate

Tanggal: 9 Desember 2026. Status: **DONE menurut acceptance terbaru pengguna setelah [smoke pilot-007 SINGLE_STAGE](EXP-01-F3-live-smoke.md) berhasil**. Bagian investigasi dan tabel kriteria awal di bawah mempertahankan batas bukti offline; penyebab historis tetap belum diketahui. Dependensi: EXP-01, UC-01, CON-01 dan TEST-01. Runtime tetap NOT_READY_FOR_MAIN.

## Temuan yang dapat dibuktikan

Failure berasal dari `pilot-007:SINGLE_STAGE:1/generate`, request `a9dfb45b-72fa-4a81-8ac4-dbaf82f10cd7`, execution `28eb924d-8bda-4dc0-a023-3e325cec2f90`, trace `72da4482-ebfd-4df3-bc66-971ad794f203`. Input meminta 20 soal dengan difficulty STRETCH, translationLocale `en`, satu skill katalog `n5_polite_verb_endings`, dan mengizinkan keempat tipe soal. Parameter input dan evidence aktual tersedia pada arsip privat EXP-01.

| Tahap | Bukti aktual |
| --- | --- |
| Validasi request | Span validation SUCCESS |
| Query embedding | Attempt `65c7c03b-9f08-46fa-b447-5349b6f30662`, HTTP 200 |
| Retrieval dan context | Kedua span SUCCESS |
| Generate | Attempt `30e3f5cd-87f7-4feb-b81b-0a0a42d9d0d3`, model `gpt-5.6-terra`, HTTP 200, error provider null, dimulai 09:12:32.709 UTC, durasi 19.633,679323 ms |
| Validasi hasil | Span generation FAILED/POST_VALIDATION_FAILED |
| Terminal | FAILED/POST_VALIDATION_FAILED pada 09:12:52.348 UTC, traceComplete true; HTTP service 422 tanpa data sukses |
| Accounting | Dua model attempt INITIAL, tanpa retry; usage generate 3.205 input/2.567 output tokens, termasuk 3.202 cached input; estimasi tarif generate USD 0,0314504; biaya HF dan total execution tetap unknown |

Pada alur generator, POST_VALIDATION_FAILED untuk generate terjadi setelah JSON berhasil diparse dan strict schema GeneratedPracticeSession diterima. Ini membuktikan perbedaan keberhasilan HTTP provider, penerimaan schema, dan validitas domain. Keberhasilan ketiga lapisan tersebut pun belum membuktikan kualitas pedagogis atau ketepatan Jepang secara semantik.

## Bukti yang tidak tersedia

Sidecar `generator-inputs` dan ekspor `generator-transcripts.json` memakai `exp-00-transcript-v1`: hanya menyimpan model, instructions, input dan schema sebelum dispatch. Sidecar response, checkpoint completed, operation-outcomes serta execution log menyimpan error envelope/metadata terminal, bukan JSON output model yang ditolak. Provider request dikirim dengan `store: false`. Tidak ada pemanggilan provider untuk mencoba mengambil atau membuat ulang output.

Pengguna mengonfirmasi pada 9 Desember 2026 bahwa JSON output tersebut tidak dimiliki. Karena itu, penyebab spesifik belum bisa ditentukan: jumlah soal, skill, tipe, difficulty, blank, kana, opsi, token atau pasangan bahasa masih merupakan kemungkinan yang berbeda. Output sukses dari mode lain dan contoh sintetis tidak menggantikan output yang hilang. Task ini tidak mengklaim reproduksi payload historis atau perbaikan prompt/mapper berdasarkan salah satu dugaan tersebut.

## Perubahan yang tersedia

`generation/schema.ts` kini menyediakan `inspectGeneratedPractice`. Pemeriksaan tetap memakai strict schema yang sama, diikuti jumlah soal, katalog skill, allowed type, difficulty dan invariant tiap tipe dalam urutan semula. `generation/question.ts` mengembalikan kode alasan pertama; helper boolean `validQuestion` tetap tersedia. Validator tidak melakukan coercion, menghapus field, mengisi jawaban, atau menerima soal yang sebelumnya invalid.

Contoh diagnosis:

| Constraint | Kode alasan |
| --- | --- |
| Jumlah hasil berbeda dari request | QUESTION_COUNT_MISMATCH |
| Skill, tipe atau difficulty tidak sesuai request | SKILL_NOT_IN_CATALOG, QUESTION_TYPE_NOT_ALLOWED, DIFFICULTY_MISMATCH |
| Blank atau jawaban kana invalid | BLANK_COUNT_INVALID, KANA_ANSWER_REQUIRED |
| ID/label opsi atau correctOptionId invalid | OPTION_IDS_INVALID, OPTION_LABELS_NOT_UNIQUE, CORRECT_OPTION_UNKNOWN |
| Bahasa, arah terjemahan atau skrip tidak sesuai | TRANSLATION_DIRECTION_MISMATCH, PROMPT_LANGUAGE_MISMATCH, ANSWER_LANGUAGE_MISMATCH, SOURCE_LANGUAGE_INVALID |
| Token tidak unik atau accepted order bukan permutasi | TOKEN_IDS_NOT_UNIQUE, TOKEN_ORDER_INVALID |

Generator bersama mencatat event `generation_validated`, versi `exp01-f3-v1`, pada LLM_ONLY, SINGLE_STAGE serta ADAPTIVE FAST/DEEP. Event memisahkan VALID, SCHEMA_INVALID dan DOMAIN_INVALID, dengan kode alasan tetap dan indeks soal berbasis nol bila relevan. VALID hanya berarti penerimaan schema/domain struktural. Schema invalid dan JSON invalid tetap memakai error publik SCHEMA_PARSE_FAILED; domain invalid tetap POST_VALIDATION_FAILED.

`validationOrdinal` menghitung pemeriksaan output per invocation, bukan jumlah HTTP attempt. Maksimum tiga sesuai batas dua schema retry ADP-03. HTTP retries dapat terjadi sebelum satu pemeriksaan. Accounting model tetap berasal dari event model_attempt, sehingga event diagnosis tidak menambah call atau biaya.

Trace tidak menyimpan output mentah, soal, jawaban, skill code, pesan Ajv, prompt atau learner data. Schema strict menolak alasan arbitrer, field tambahan dan kombinasi outcome/alasan/index yang tidak sesuai. Kegagalan pencatatan tetap menjadi trace failure/UNKNOWN, tanpa sukses atau retry inference tambahan. Semua 1.034 event pilot historis, termasuk 143 model attempt, tetap dapat diparse; diagnosis tidak ditambahkan ke arsip lama.

Prompt `base-01-v1`, schema provider, DTO publik, model, mapper, policy retry dan aturan domain tetap sama. Tidak ada perbaikan prompt/schema yang diklaim pada pekerjaan ini. Perubahan source/manifest mengharuskan plan baru untuk eksekusi berikutnya; arsip EXP-01 dipertahankan.

## Verifikasi offline

Matriks UC-01 diperluas dengan dua kasus sintetis: request 20 soal STRETCH dengan 20 hasil valid secara struktural, serta 19 hasil yang ditolak. Keduanya bukan output pilot. Seluruh 110 skenario diuji terhadap AiServiceImpl KotobaHub aktual dengan provider/log mock: 42 diterima dan 68 ditolak, seluruhnya sesuai keputusan validator RAG. Probe memverifikasi 32 checksum source TEST-01 dan working tree aplikasi tidak berubah; tidak ada provider call atau akses database.

Regresi diagnosis memeriksa kode constraint, ketidakberubahan input/output, JSON invalid, strict-schema invalid, domain invalid, serta penolakan trace palsu. Empat jalur runtime memverifikasi satu schema retry opt-in dengan request generator identik, dua actual generate attempts dan ordinal diagnosis 1/2. Default tetap tanpa retry. Trace sink failure mempertahankan UNKNOWN serta accounting attempt yang sudah terjadi.

Suite penuh lulus 989 test tanpa failure; empat test diagnosis terarah juga lulus. Typecheck, lint, boundary architecture (160 berkas TypeScript tanpa siklus implementasi), kontrak/OpenAPI, build serta checks DS-01/EVAL-01/EVAL-02/EXP-00 lulus. Format berkas task lulus. Format global tetap gagal pada `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` existing yang tidak disentuh. Node aktual 24.22.1; pin proyek 24.22.3 belum diuji. Seluruh test memakai provider fixture/loopback dan tidak menjalankan inference berbayar atau mengubah index persistent.

Hasil pemeriksaan final, checksum, audit arsip dan batas review tercatat pada [verifikasi terstruktur](EXP-01-F3-verification.json). Reviewer subagent hanya menerima excerpt karena tidak mempunyai tool filesystem; review tersebut tidak menjadi bukti audit repository independen. Sumber active binding DS-01 v3/EVAL-01/EVAL-02 disinkronkan untuk validator dan event baru. Dataset, label, rubric, metrik dan hasil pilot tidak diubah; manifest/snapshot historis tetap utuh.

## Kriteria awal dan batas bukti offline

| Acceptance EXP01-F3 | Status |
| --- | --- |
| Telusuri input, provider attempt dan trace failure | Terpenuhi |
| Periksa output gagal dan pastikan constraint historis | Belum terpenuhi; output tidak diarsipkan dan pengguna tidak memilikinya |
| Tentukan serta buktikan perbaikan generator/prompt, mapper atau validator penyebab | Belum terpenuhi; tidak ada bukti memilih salah satu |
| Diagnosis per constraint dan regresi invalid tanpa pelonggaran kontrak | Terpenuhi secara offline; bukan reproduksi output historis |
| Kompatibilitas validator aplikasi aktual | Terpenuhi pada fixture; bukan validasi semantik provider nyata |
| Pertahankan failure, accounting dan arsip EXP-01 | Terpenuhi |

Pada penutupan fase offline, EXP01-F3 belum dicentang DONE karena dua kriteria historis di atas tidak dapat dibuktikan. Pengguna kemudian mengubah acceptance task menjadi pengujian terbatas pilot-007 yang berhasil. [Smoke nyata versi baru](EXP-01-F3-live-smoke.md) memenuhi acceptance tersebut: satu SINGLE_STAGE menghasilkan 20 soal STRETCH valid pada service dan validator KotobaHub, tanpa retry atau perubahan prompt/schema/domain. Task kini DONE atas acceptance itu. Status PARTIAL pada verifikasi offline merupakan snapshot sebelum smoke, bukan status task terbaru. Penyebab historis tetap unknown, failure lama tidak diganti, dan satu sukses bukan bukti perbaikan kausal, reliabilitas statistik atau kualitas semantik. EXP01-F4 serta freeze tetap memerlukan gate tersendiri.
