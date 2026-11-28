# INT-01 — Integrasi HTTP pada aplikasi KotobaHub

Tanggal: 28 November 2026. Status: selesai implementasi dan verifikasi teknis. Dependensi: UC-01, UC-02 dan UC-03 selesai. Implementasi aplikasi berada di `/home/user/Testing/kotoba-hub`; panduan konfigurasi aplikasi ada pada `docs/int-01-rag-integration.md` di checkout tersebut. Task ini tidak mengaktifkan deployment atau menjalankan eksperimen penelitian.

## Perubahan aplikasi

`getAiService()` memilih transport `OPENAI` yang sudah tersedia atau `RAG_HTTP` lewat `AI_TRANSPORT`. Jalur HTTP mengimplementasikan kontrak `AiService` dengan `RagAiServiceImpl`, melalui application `RagExecutionPort` dan secondary `RagHttpAdapter`. `AI_PROVIDER=OPENAI` tetap konfigurasi provider jalur langsung; mode `LLM_ONLY`, `SINGLE_STAGE`, dan `ADAPTIVE` adalah selector terpisah. Tidak ada fallback ketika service RAG gagal.

| Operasi aplikasi | Endpoint RAG |
| --- | --- |
| `generatePracticeSession` | `/v1/practice/generate` |
| `gradePracticeAnswer` | `/v1/practice/evaluate` |
| `summarizePlacement` | `/v1/onboarding/normalize` |
| `generateStudyRecommendation` | `/v1/onboarding/recommend` |

Kontrak HTTP adalah API-01 camelCase, dengan snapshot schema domain/HTTP dan SHA-256 provenance di `src/backend/shared/interface/secondary/ai/rag-contract`. Runtime tidak mengimpor source repo lain. Ajv memeriksa request, envelope sukses dan error tanpa coercion/default/removal. Client membatasi request dan response streaming pada 1 MiB UTF-8, mengirim Bearer auth serta request ID, menolak redirect, dan memeriksa schema/request/mode/corpus/path respons. Cookie/session atau API key provider tidak diteruskan.

Schema dan validator output domain tetap digunakan aplikasi. Fungsi validasi context/language/question/placement/recommendation diekstrak dari service existing ke application helper bersama. Adapter mengisi bahasa EN untuk legacy yang absent; prompt grading absent mengikuti locale EN/ID dengan jawaban JA. Question mix aplikasi uppercase dipetakan ke key camelCase pada wire. Target N3/N2 ditolak sebelum HTTP. Batas sesi practice tetap 1–10, sedangkan kontrak AI tetap 1–20.

Controller meneruskan `Request.signal` melalui opsi execution internal pada use case practice dan assessment, di luar DTO publik dan body RAG. `PracticeAiAdapter` dan `PlacementNormalizationAdapter` tetap memakai kontrak service existing. Grading objective/post-study quiz, policy rekomendasi deterministik, konfirmasi klaim onboarding dan penulisan mastery/progress tetap milik aplikasi. Endpoint rekomendasi AI tersedia melalui service untuk harness, tanpa mengganti consumer policy domain.

## Konfigurasi dan lifecycle

Aktivasi memerlukan `AI_TRANSPORT=RAG_HTTP`, `RAG_BASE_URL`, `RAG_SERVICE_TOKEN`, `RAG_MODE`, dan `RAG_CORPUS_VERSION` secara eksplisit. Token harus cocok dengan `API_SERVICE_TOKEN` pada RAG. `RAG_TIMEOUT_MS` memakai default 30000, dengan batas 100–120000 ms. `.env.example` dan Compose aplikasi memuat konfigurasi ini. Origin HTTPS wajib kecuali HTTP loopback untuk pengujian lokal; tidak ada credential/query/path tambahan pada base URL. Jalur RAG tidak memerlukan OpenAI key di aplikasi. Konfigurasi tetap lazy, tanpa inference startup/readiness.

Budget dimulai pada penerimaan operasi oleh service adapter aplikasi, termasuk admission dan validasi; timeout/deadline UTC dikirim ke RAG dan elapsed client dihitung monotonic. Timer, caller signal, fetch dan body reader mendukung cancellation. Late response dari transport yang mengabaikan abort dibersihkan. Retry provider/schema dimiliki RAG; aplikasi mengirim satu HTTP request dan tidak membungkusnya dalam loop retry provider existing. Error remote menjadi exception aman, dengan service code dan execution/trace ID bila tersedia; pesan remote dibuang.

Replay eksplisit membutuhkan UUID, payload, experiment, timeout dan deadline asli yang identik. Opsi internal `execution.replay=true` memberi budget tunggu client baru tanpa mengubah body; RAG memutuskan apakah request adalah terminal replay atau harus ditolak. Expired request baru, konflik fingerprint, in-flight dan UNKNOWN tidak menjadi eksekusi baru. Tanpa original timeout/deadline, replay ditolak aplikasi. Tidak ada cache payload atau recovery otomatis untuk response yang hilang. Pemulihan produk lintas restart bukan deliverable INT-01.

Write repository aplikasi mengikuti lifecycle existing dan tidak dapat dibatalkan atomik. Row STARTED yang tertinggal dan outcome remote yang belum diketahui memerlukan rekonsiliasi. Cancellation/timeout tidak membuktikan inferensi remote berhenti atau bebas tagihan.

## Observability dan ownership biaya

Satu pemanggilan HTTP memiliki unique transport log key `rag:<requestId>:<logId>`. Request UUID remote tetap ada dalam metadata sehingga unique key aplikasi tidak menghalangi replay. Completion menyimpan execution ID, trace ID, corpus/mode dan summary service terpisah dari data domain. Model remote ditandai `REMOTE_MANAGED`; template version remote unknown/null.

Summary memakai `accountingOwner=RAG_TRACE` dan `excludeFromCostAggregation=true`. Kolom usage/biaya agregasi existing tetap null; tidak ada row `ai_request_attempts` untuk HTTP atau replay. Actual provider attempts, retry dan biaya dimiliki ledger RAG. Agregasi lintas request harus memakai execution ID service sekali; known subtotal tetap dibedakan dari total unknown/null. Penolakan context/level/schema setelah log admission juga memiliki completion gagal tanpa inference. Log failure menutup operasi dengan `OBSERVABILITY`, tanpa mencoba inference ulang. Tidak ada migration database baru atau raw note/jawaban/prompt/feedback dalam log default.

## Bukti verifikasi

[Bukti JSON](INT-01-verification.json) memuat hash 29 file aplikasi yang diterapkan dan hasil berikut:

- 312 test AI/practice/personalization pada 14 suite lulus, termasuk 53 test INT-01. Jalur OpenAI existing, guard/validator consumer, enum mix/language mapping, unknown cost, safe error, replay, body limit, total deadline dan cancellation tercakup.
- Lint aplikasi, typecheck (`next typegen` dan `tsc --noEmit`), format dan empat release checks lulus. Dua snapshot schema dikecualikan dari formatter agar checksum byte sumber dipertahankan.
- Suite penuh pada checkout aplikasi setelah penerapan akhir: 906 test lulus, satu gagal dari 907 test/76 suite. Kegagalan `tests/unit/flashcards/vocabulary-draft-batch.test.ts:220` mengharapkan 639 item/632 mapped, sementara data menghasilkan 680/673; pending tetap tujuh. Kegagalan identik direproduksi pada checkout asli sebelum penerapan perubahan, lalu dipertahankan di luar scope.
- Pengujian lintas repo memakai adapter yang sudah terpasang, server Fastify loopback dan runner RAG nyata, dengan provider/retrieval serta repository log fixture. 48 kombinasi empat operasi × tiga mode × EN/ID × N5/N4 lulus, mencakup 16 LLM_ONLY, 16 SINGLE_STAGE, delapan FAST dan delapan DEEP. Setiap kombinasi memeriksa replay identik tanpa call tambahan dan konflik fingerprint tanpa eksekusi ulang. Enam belas kasus tambahan memeriksa replay failure terminal dengan execution/trace sama. Total 176 HTTP request, nol paid call.

Reproduksi dari root RAG, dengan dependency kedua repo tersedia:

```bash
npm run test:int01
# Checkout alternatif:
KOTOBA_APP=/path/to/kotoba-hub npm run test:int01
```

Runner membandingkan hash snapshot schema sebelum membundle adapter aplikasi ke direktori sementara. Server, ledger fixture dan bundle dibersihkan setelah selesai; source, database dan index persistent tidak dimutasi. Node aplikasi yang teruji 20.20.0 dengan Bun 1.3.9; runner RAG memakai Node 24.22.1. Pin Node RAG 24.22.3 dan Node22/image deployment aplikasi belum diuji ulang.

Source manifest CON-01 dan bukti UC lama tetap snapshot historis. Integrasi mengubah validator/service aplikasi yang dahulu diaudit; hash terbaru dicatat terpisah pada bukti INT-01. Probe lama yang mensyaratkan hash CON-01 tidak otomatis cocok lagi dengan checkout aplikasi terbaru dan tidak boleh dipakai untuk mengklaim source belum berubah.

Review utama memeriksa source/diff dan bukti perilaku. Subagent hanya dapat meninjau cuplikan karena filesystem tool tidak tersedia pada sesinya; tidak ada klaim independent full-source review. Hasil berbasis fixture tidak membuktikan kualitas semantik, provider/latency/billing nyata, TLS deployment, atau persistence MySQL jalur baru. Tidak ada paid call, mutasi database/index persistent, aktivasi environment deployment, perubahan model/prompt atau eksperimen. OPS, pilot/freeze dan E2E produk IMP-17 tetap terpisah.
