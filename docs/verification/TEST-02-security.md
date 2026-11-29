# TEST-02 — Failure dan security tests

Tanggal: 29 November 2026. Dependensi: API-01, INF-02 dan TEST-01. Status: **DONE**. Run penutupan tersedia pada [bukti verifikasi](TEST-02-verification.json).

TEST-02 menambah 27 test pada HTTP/pipeline dengan provider fixture dan dua integrasi pada Qdrant nyata yang disposable. Scope mencakup auth, prompt injection, context isolation, oversize, empty retrieval, timeout dan dependency outage. Tidak ada perubahan source runtime, kontrak domain, prompt, provider/model, threshold atau kebijakan retry penelitian. Policy dan concurrency fixture dipilih secara eksplisit untuk menjalankan skenario batas.

## Hasil verifikasi

`npm run test:test02` lulus: **921 unit test** (27 test baru TEST-02), **31 integrasi Qdrant** (29 regresi TEST-01 dan dua baru), **313 skenario validator aplikasi**, serta **48 kombinasi HTTP** melalui 176 request dengan 16 replay failure terminal. Generated contracts, architecture check, typecheck, lint, format dan build lulus. Tidak ada test gagal, dibatalkan atau dilewati. Kedua project Qdrant disposable berhasil dibersihkan, working tree aplikasi tetap sama, dan run lengkap mencatat `fullAcceptanceRun: true`.

## Acceptance dan bukti perilaku

| Area | Pengujian dan hasil yang diwajibkan |
| --- | --- |
| Auth | `tests/unit/security/http-boundaries.test.ts` menguji enam bentuk header invalid pada enam endpoint. Malformed JSON dengan auth invalid tetap 401 sebelum parsing/admission/inference; challenge Bearer tersedia, client-supplied correlation tidak dipercaya, dan setiap rejection mempunyai trace ID unik. Token yang tidak dikonfigurasi gagal 503; token valid tetap tunduk pada allowed mode. |
| Oversize dan field berbahaya | Pada tiga mode, field untuk profile/mastery writes, evaluation labels, endpoint provider dan system prompt tambahan ditolak strict schema sebelum admission. Note 5.001 karakter ditolak 400 dan body di atas 1 MiB ditolak 413. Tidak ada model/search call atau raw marker dalam artefak penolakan. |
| Injection pada note/evidence/rewrite | `tests/unit/security/injection-isolation.test.ts` membandingkan request bersih dan adversarial pada LLM_ONLY, SINGLE_STAGE, FAST dan DEEP. Instruksi/model/schema/output cap tetap sama, `store=false`, dan tidak ada tool pemutasi domain pada request provider. Teks serangan berada pada input JSON sebagai data. Rewrite yang meminta scope asing tidak mengubah hard filter kedua stages. |
| Injection pada jawaban dan hasil | Jawaban FREE_RESPONSE adversarial tidak mengganti instruksi atau schema assessment. Server menghitung skor dari assessment fixture; field numericScore/profileUpdates tambahan pada output ditolak. Sembilan kombinasi mode×operasi generate/normalize/recommend menolak foreign skill claims dengan POST_VALIDATION_FAILED, tanpa retry atau payload sukses. Output profile/mastery tambahan juga ditolak schema. |
| Context isolation | Dua request bersamaan memakai generator yang sama dengan concurrency dua dan context/catalog berbeda. Output, request/execution/trace IDs serta replay tetap terikat pada request masing-masing. Reuse request ID dengan context/user berbeda menghasilkan 409 tanpa call baru. Pada Qdrant nyata, request N5 dan N4 hanya menerima sumber sesuai scope saat ini; sumber dari request sebelumnya, unpublished dan foreign corpus/skill tidak masuk generation. |
| Empty retrieval | `tests/unit/security/failures.test.ts` menguji SINGLE_STAGE dan ADAPTIVE melalui HTTP: 422 INSUFFICIENT_EVIDENCE, tanpa generator/fallback; masing-masing satu dan dua query attempts. Replay tidak menambah call. |
| Dependency outage dan retry | Kegagalan embedding, Qdrant, reranker dan generator menghasilkan 502 dengan kode terpetakan dan raw error/body yang disembunyikan. Default retry nol; 429 berulang pada policy fixture berhenti setelah tiga attempts sesuai dua retry global, tanpa search/generation. |
| Timeout dan late completion | Transport generator fixture mengabaikan abort. HTTP tetap 504 dan trace mencatat satu TIMEOUT dengan actual attempt/unknown usage. Slot transport tetap terpakai sampai settle; request baru mendapat capacity error. Late completion tidak mengubah terminal/envelope atau memicu attempt baru; replay tetap identik. Tidak ada assertion angka latency sebagai klaim performa. |
| Outage Qdrant nyata | `tests/integration/security/dependency-outage.integration.ts` berhasil menjalankan request, menghentikan hanya container test, lalu memperoleh 502 RETRIEVAL_FAILED dengan satu query attempt dan tanpa generator tambahan. Readiness turun ke 503. Setelah dependency pulih, replay failure tetap sama dan readiness baru pulih setelah request baru berhasil. |
| Rekonsiliasi terminal | Helper `assertTerminalFailure` menghubungkan HTTP request/execution/trace/mode dengan tepat satu terminal, inventory valid, response durable dan raw attempts ledger. Rekonsiliasi execution yang sudah terminal tidak menambah event. Rejection sebelum admission diuji terpisah melalui rejection trace, tanpa execution/model attempt palsu. |

Path pada tabel relatif terhadap root repository. Test existing API-01/INF-02/ADP-03 tetap dipakai untuk schema/refinement, disconnect, queue/call cap, crash/UNKNOWN, adapter cancellation, response limits serta mapping malformed ID/score. TEST-01 tetap menyediakan regresi parity/filter/context/accounting dan validator kedua sisi.

## Reproduksi

Gunakan toolchain/dependency proyek yang sudah terpasang. Run acceptance lengkap:

```bash
npm run test:test02
```

Runner menjalankan `npm run check` (termasuk seluruh test baru dan build), probe UC-01/02/03 serta INT-01 read-only melalui runner TEST-01, 29 regresi Qdrant TEST-01, kemudian dua test Qdrant TEST-02. Run lengkap memerlukan Docker Engine/Compose dan checkout KotobaHub dengan dependency-nya; `KOTOBA_APP` mengikuti konfigurasi TEST-01. Tidak memuat `.env`, tidak menjalankan smoke model, dan kredensial provider dibuang dari child environment.

Kelompok terarah tersedia melalui:

```bash
npm run test:test02:unit
npm run test:test02:integration
```

`--unit` hanya menjalankan tiga berkas security test. `--integration` hanya menjalankan dua test Qdrant TEST-02. Run sebagian tidak menjadi bukti acceptance lengkap. Runner mencatat command/status, test summaries, hash source/log, bukti child dan cleanup pada `artifacts/test-02/<run-id>/verification.json`; hanya run `--all` yang lulus seluruh langkah mempunyai `fullAcceptanceRun: true`.

Runner Qdrant existing memperoleh flag `--security`, memilih project/port/volume unik, lalu meneruskan hanya URL loopback dan container ID miliknya ke fixture. Test outage membaca ulang port setelah start karena binding ephemeral Docker dapat berubah. Cleanup hanya menghapus resource project test tersebut. Log Qdrant disalin pada output invocation TEST-02 sehingga run penutupan dapat dirujuk tanpa menimpa bukti historis TEST-01.

## Perubahan berkas

- `tests/__fixtures__/security-fixture.ts`: composition HTTP menggunakan runner/adapters nyata, provider fixture, scanner artefak lokal, serta assertion rekonsiliasi terminal/ledger.
- `tests/__fixtures__/single-stage-fixture.ts`: opsi konfigurasi generator untuk menguji concurrency bersama; default fixture tetap sama.
- `tests/unit/security/`: test auth/input boundaries, failure/retry/timeout, serta injection/context isolation.
- `tests/unit/evaluation/runtime-accounting.test.ts`: satu semicolon import pada baseline committed diperbaiki setelah `format:check` menolak berkas tersebut; tidak mengubah perilaku atau hasil evaluator.
- `tests/integration/security/dependency-outage.integration.ts`: outage/recovery dan scope isolation pada Qdrant nyata.
- `tools/test-02/verify.mjs`, `tools/rag-01/run-integration.mjs`, `package.json` dan ESLint config: command acceptance, evidence serta integrasi lint/format.
- PRD, arsitektur, README dan checklist: status teknis dan batas bukti. Tidak ada refresh dataset atau metric/source manifest penelitian.

## Batas bukti

Ini pengujian keamanan perilaku aplikasi terhadap fixture adversarial yang ditentukan. Provider dimock, sehingga hasil tidak membuktikan bahwa model nyata selalu mengabaikan prompt injection atau tidak pernah mengeluarkan teks sensitif. Larangan tool/domain write, strict schema/post-validation dan isolasi request diuji sebagai kontrol teknis. Data learner yang memang diperlukan operasi tetap dikirim sebagai input provider; test tidak mengklaim seluruh context bebas data pribadi secara semantik.

Auth adalah service-to-service. Hak akses learner, autentikasi end-user dan keputusan mastery/progres tetap milik KotobaHub; test ini tidak menambahkan atau membuktikan ACL learner pada service RAG. Mutasi domain ditolak pada boundary dan tidak ada writer database aplikasi dalam composition yang diuji. Integration test menulis hanya corpus sintetis pada Qdrant disposable; tidak menyentuh index persistent atau source/database aplikasi.

Raw note/answer/evidence dan secret marker tidak muncul pada error/trace yang diuji. Envelope sukses tetap menyimpan data hasil operasi sesuai desain replay; ini bukan pengujian retensi/akses filesystem deployment. Billing, served revision model, TLS/egress deployment, kapasitas produksi, audit keamanan menyeluruh dan kualitas semantik belum dibuktikan. OPS-01, REVIEW-01 serta gate pilot/freeze tetap terpisah.

Verifikasi sesi menggunakan Node 24.22.1 dan npm 11.19.1; pin Node proyek tetap 24.22.3 dan patch tersebut belum diuji. Assignment audit subagent tidak memperoleh tool filesystem; implementasi/verifikasi ditangani agent utama tanpa klaim independent review dari assignment itu.
