# EXP01-F1 - Kompatibilitas schema evaluate

Pembaruan 9 Desember 2026: [smoke nyata terpisah](EXP-01-F1-live-smoke.md)
menghasilkan HTTP 200 dan output domain valid untuk dua request GRADED EN/ID.
Uraian berikut merekam perbaikan dan verifikasi offline sebelum smoke tersebut.

Tanggal: 9 Desember 2026. Dependensi: EXP-01, UC-02, BASE-01 dan CON-01.
Status: perbaikan payload dan verifikasi offline selesai; penerimaan provider
nyata masih memerlukan pilot versi baru. Runtime tetap NOT_READY_FOR_MAIN.

## Temuan dan perubahan

EXP-01 mencatat 23 attempt evaluate dengan HTTP 400 / PROVIDER_REJECTED.
Adapter tidak menyimpan body error provider, sehingga penyebab setiap penolakan
historis tidak dapat dipastikan dari status tersebut saja. Audit menemukan
empat discriminator `kind`/`outcome` pada schema assessment UC-02 memakai
`const` tanpa `type`. Ajv lokal menerima schema itu; penerimaan Ajv tidak
membuktikan kompatibilitas subset Structured Outputs.

[Panduan resmi OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs#supported-schemas),
diakses pada 9 Desember 2026, mencantumkan tipe eksplisit, `enum`, root object,
`anyOf` bersarang serta seluruh field object required dengan
`additionalProperties: false`. Perbaikan memakai `type: "string"` dan enum satu
nilai untuk keempat discriminator. Root object, dua cabang GRADED/UNGRADABLE,
anchor skor serta batas feedback tetap sama.

Ownership perubahan:

- `src/modules/rag/application/generation/grading.ts`: schema assessment dan konstanta nama schema provider `FreeResponseAssessmentV2`.
- `src/modules/rag/application/generation/generator.ts` dan `src/modules/rag/interface/primary/smoke.ts`: memakai nama schema yang sama.
- `tests/__fixtures__/structured-assessment.ts`: pemeriksaan terarah atas body request adapter sesudah serialisasi.
- `tests/unit/generation/rubric.test.ts` dan `tests/unit/pipelines/locale-guidance.test.ts`: regresi HTTP, mapping assessment dan pipeline dengan schema provider yang diperiksa.

Prompt tetap `uc-02-assessment-v2`, algoritme tetap SUM_THEN_CAP_V1 dan policy
rubric tetap. Respons publik tetap `{ isCorrect, numericScore, feedbackText }`.
Skor dihitung server dari anchor approved; UNGRADABLE tetap kegagalan domain
HTTP 422 tanpa grade atau semantic retry. Tidak ada perubahan pada model,
provider, retrieval/router, retry policy atau source/database KotobaHub.

## Bukti verifikasi

Test kini memeriksa `text.format` pada request yang dibentuk adapter OpenAI,
sebelum fixture mengembalikan respons. Pemeriksaan mengharuskan nama schema V2,
strict JSON Schema, root object, tipe eksplisit pada node selain komposisi
`anyOf`, object tertutup dan required yang lengkap, lalu compile Ajv strict.
Helper ini bukan emulator seluruh aturan atau perilaku provider.

Negative control menunjukkan schema dengan `const` tanpa tipe lolos Ajv tetapi
gagal pada pemeriksaan tipe eksplisit. Kedua berkas test terdampak gagal sebelum
perbaikan produksi dan lulus sesudahnya. Cakupan mencakup GRADED, tiga alasan
UNGRADABLE, invalid discriminator/anchor/feedback, schema retry terbatas,
unknown usage/cost serta replay tanpa inference tambahan. Dua belas skenario
pipeline memeriksa SINGLE_STAGE/FAST/DEEP pada empat kombinasi locale/level;
HTTP LLM_ONLY memeriksa mapping publik, trace dan replay setelah restart.

Probe `KOTOBA_SOURCE_MANIFEST=tools/test-01/source-manifest.json npm run test:uc02`
memanggil validator aplikasi aktual dengan provider/log fixture. Sebanyak 93
skenario lulus, termasuk 48 kombinasi skor server; seluruh 32 hash source cocok
dan working tree aplikasi tidak berubah. Probe tidak menulis database dan
tidak memanggil provider. Manifest TEST-01 digunakan karena snapshot CON-01
tetap merekam kontrak historis sebelum integrasi INT-01.

Hasil checks dan batas lingkungan dicatat pada
[bukti verifikasi](EXP-01-F1-verification.json). Suite penuh offline lulus
976 test; pemeriksaan terarah lulus 103 test rubric dan 12 skenario pipeline.
Typecheck, lint, build, contracts dan architecture check lulus. Format seluruh
berkas perubahan lulus, sedangkan format global masih gagal pada
`.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`, seperti
catatan EXP-01 sebelumnya. Berkas existing tersebut tidak diubah.
Node aktual 24.22.1;
pin 24.22.3 belum diuji. Review subagent hanya menerima kutipan source/diff
dan ringkasan hasil karena tool filesystem tidak tersedia pada sesinya.
Tidak ada defect konkret dari kutipan tersebut; itu bukan audit artefak
independen.

## Batas hasil dan tindak lanjut

Perbaikan ini menutup defect payload yang ditemukan secara offline.
HTTP 200 dari provider nyata dan kualitas penilaian Jepang belum dibuktikan;
discriminator tanpa tipe belum dapat dinyatakan sebagai satu-satunya penyebab
HTTP 400 historis. Tidak ada inference berbayar, reindex atau deployment pada
tindak lanjut ini.

Arsip, manifest, plan, hasil dan checksum cohort `exp-01-v1` dipertahankan.
Nama/hash schema baru perlu diikat dalam plan serta manifest pilot berikutnya;
run tersebut memerlukan versi/cohort dan scope/budget tersendiri. Persetujuan
96 dispatch EXP-01 tidak dipakai kembali. Pilot baru perlu memeriksa evaluate
pada ketiga mode dengan GRADED/domain-valid output, outcome UNGRADABLE bila
relevan, serta seluruh failure/attempt/cost yang tetap direkonsiliasi.

Kegagalan transport HF (EXP01-F2), post-validation generate (EXP01-F3), dan
rancangan kalibrasi FAST/DEEP (EXP01-F4) masih menjadi tindak lanjut terpisah.
Gate dataset, rating/ICC, served revision, review akhir dan freeze tetap terbuka.
