# UC-03 — Kandidat klaim onboarding, rekomendasi dan parent trace

Tanggal: 28 November 2026. Status: **DONE untuk implementasi dan verifikasi teknis**. Dependensi: API-01, kontrak CON-01 serta accounting OBS-02 yang sudah tersedia. Endpoint dan validator kedua operasi telah tersedia; UC-03 menambahkan proyeksi parent read-only, fixture, test perilaku dan probe kompatibilitas aplikasi aktual.

## Operasi dan ownership

`POST /v1/onboarding/normalize` menjalankan `SUMMARIZE_PLACEMENT` dengan Luna; `POST /v1/onboarding/recommend` menjalankan `GENERATE_STUDY_RECOMMENDATION` dengan Terra. Ketiga mode menggunakan prompt, schema dan post-validator yang sama. Body HTTP tetap camelCase dengan metadata di luar `data`; schema, model, prompt dan retry policy tidak berubah.

Normalisasi men-trim note dan menolak input kosong/whitespace. Flow aplikasi boleh melewati normalisasi ketika note kosong; endpoint tidak mengubahnya menjadi inference sukses tanpa input. Hasil hanya `suggestedKnownSkillClaims`: skill harus berasal dari katalog, tidak berulang, dan confidence berupa angka 0–1. Daftar kosong dan confidence 0 atau 1 sah. Confidence tinggi tetap kandidat, bukan konfirmasi mastery. Field tambahan seperti `confirmed` atau `masteredSkillCodes` ditolak schema.

Rekomendasi harus menunjuk satu tuple lesson–unit–track yang benar-benar terdapat pada katalog. Setiap target skill harus dimiliki tuple tersebut dan tidak berulang. ID yang masing-masing dikenal tetapi berasal dari jalur berbeda tetap ditolak. Allowed question types wajib unik, tidak kosong, dan merupakan subset allowlist request; allowlist request kosong berarti hanya `SHORT_FREE_RESPONSE`. Difficulty mengikuti enum existing, bukan aturan grading/mastery baru.

KotobaHub tetap memiliki konfirmasi learner, profil, mastery, persistensi dan policy rekomendasi deterministik. Audit source aktual memeriksa `AiServiceImpl`, schema/template/config, provider port, adapter normalisasi, `AssessmentServiceImpl` dan `ConfirmAssessmentServiceImpl`. Rekomendasi AI adalah saran penelitian; UC-03 tidak menghubungkannya ke consumer aplikasi. HTTP adapter aplikasi tetap INT-01.

## Parent trace dan accounting

Kedua child memakai experiment/case/mode/repetition sama, dengan request/execution/trace ID berbeda. `projectOnboardingParent` pada facade application observability menerima rencana `requiredOperations` eksplisit dan inspection rows dari registry. Pemanggil memilih rows parent yang dimaksud. Helper menolak korelasi lintas run/case/mode/repetition, operasi tak dijadwalkan, identitas child yang dipakai ulang, terminal salah, dan execution pengganti untuk operasi yang sama.

Parent ID adalah SHA-256 tuple experiment/case/mode/repetition, tidak bergantung pada hasil atau urutan rows. Helper mempertahankan daftar child beserta ID korelasinya dan menghasilkan satu `ParentSpec` untuk `aggregateAccounting`. Replay row identik dideduplikasi. Biaya dan token dihitung dari raw attempts pada ledger OBS-02 sekali; proyeksi tidak membuat model call atau menyalin subtotal parent ke raw calls.

| Kondisi child wajib | Outcome teknis parent |
| --- | --- |
| In-flight, UNKNOWN, trace hilang/rusak atau terminal belum tersedia | `UNKNOWN`, mengalahkan timeout/failure lain |
| Ada timeout, tanpa UNKNOWN | `TIMEOUT` |
| Tidak ada admitted execution dalam rows | `NOT_EXECUTED` |
| Ada failure atau sebagian child tidak tersedia | `FAILED` |
| Seluruh child terminal sukses dan trace lengkap | `SUCCESS` |

Child yang tidak tersedia tetap muncul sebagai `NOT_EXECUTED`; parent tidak menganggapnya sukses. `missingOperationCount` mempertahankan biaya total null walaupun subtotal child lain diketahui. Tidak adanya rows bukan bukti biaya nol: helper tidak membuat `noCallEvidenceHash`. Trace invalid/UNKNOWN tetap memerlukan rekonsiliasi registry; helper tidak memperbaiki atau menulis ulang ledger.

Ini proyeksi teknis atas execution yang sudah admitted, bukan scheduler, endpoint parent atau ledger kedua. Schedule, penyimpanan ekspor parent, pre-admission rejection/no-call evidence, expected rejection, latency parent dan metrik semantik tetap EXP-00/EVAL/INT. `SUCCESS` di sini tidak menggantikan outcome evaluasi `DOMAIN_VALID_SUCCESS`/`EXPECTED_REJECTION`. Pemanggil menetapkan required operations sebelum run dan mempertahankannya antar mode; helper tidak memilih operasi dari hasil model.

Input rekomendasi memakai synthetic context yang telah ditetapkan. Test membandingkan context sebelum/sesudah normalisasi dan isi kedua prompt; candidate claims tidak dimasukkan otomatis ke mastered skills atau payload rekomendasi. Chaining melalui konfirmasi sintetis membutuhkan keputusan dan versi protokol sebelum freeze sesuai RES-01 §4.

## Reproduksi dan batas bukti

```bash
node --import tsx --test tests/unit/generation/onboarding.test.ts tests/unit/observability/onboarding-parent.test.ts tests/unit/app/onboarding.test.ts
npm run test:uc03
npm run check
```

Probe opt-in memanggil `AiServiceImpl.summarizePlacement` dan `generateStudyRecommendation` aktual dengan provider/log mock. Ia memerlukan checkout `../kotoba-hub` atau `KOTOBA_APP`, memeriksa 24 checksum source CON-01, pin dependency Zod/esbuild dan working tree sebelum/sesudah. Commit checkout dapat lebih baru daripada commit audit selama seluruh source yang dipin tetap cocok. Probe tidak membaca `.env`, memanggil provider atau menulis database/repository aplikasi.

Probe lulus 112 skenario, terdiri dari 28 hasil valid dan 84 hasil invalid, mencakup EN/ID dan N5/N4. Suite HTTP memakai runner nyata dengan transport provider/Qdrant mock: dua operasi sukses pada 12 kombinasi mode×locale×level, 18 keluaran invalid beserta replay, serta parent gagal pada tiga mode. Unit projection memeriksa missing/UNKNOWN, prioritas timeout, korelasi, replay dan penjumlahan biaya sintetis. Hasil lengkap beserta command, checksum dan batas lingkungan ada pada [verifikasi UC-03](UC-03-verification.json).

Tidak ada perubahan retrieval/filter/index, sehingga task ini tidak menjalankan ulang integrasi Qdrant nyata. Kualitas inferensi skill dari note, kesesuaian rekomendasi dan bahasa secara semantik belum diuji dengan provider nyata atau dinilai peneliti. Tidak ada klaim validasi manusia/independen. Dataset, threshold, metrik, policy konfirmasi, persistent index dan freeze tetap seperti sebelumnya; task ini memakai nol paid call.
