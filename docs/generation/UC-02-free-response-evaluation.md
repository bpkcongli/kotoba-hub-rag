# UC-02 — Evaluasi jawaban FREE_RESPONSE

Tanggal: 28 November 2026. Status: **DONE untuk implementasi dan verifikasi teknis**. Dependensi API-01 dan DATA-01 tersedia. Rubrik yang disetujui pengguna kini menjadi policy server; RAG mengambil guidance per locale EN/ID yang terikat ke policy tersebut; materi silabus tetap difilter menurut skill soal dan level N5/N4. Kualitas grading semantik model tetap memerlukan pilot dengan jawaban yang ditinjau peneliti.

## Persetujuan dan cakupan konten

Pengguna memberikan rancangan rubrik dan menyetujui isi serta penggunaan internal runtime: **“Setujui isi dan penggunaan internal runtime”**. [Keputusan](../../research/rubrics/uc-02-v1/researcher-decision.json) mencatat persetujuan bobot 60/30/10, threshold 80, cap 49/79 dan UNGRADABLE menjadi HTTP 422. [Bundle v1 historis](../../research/rubrics/uc-02-v1/bundle.json) berisi salinan policy/guidance dengan approval, reviewer, provenance, batas penggunaan dan checksum. Folder rancangan awal dihapus atas permintaan pengguna pada 28 November 2026 setelah fixture test dialihkan ke policy/guidance approved. Path dan checksum rancangan dalam keputusan persetujuan serta verifikasi awal merupakan catatan historis, bukan referensi berkas yang masih tersedia. [Bukti pembersihan](evidence/uc-02-draft-cleanup.json) mencatat berkas yang dihapus dan verifikasi setelah perubahan. [Draf awal UC-02](UC-02-grading-rubric-draft.md) tetap menjadi catatan historis, bukan konfigurasi aktif.

Pada permintaan lanjutan, pengguna memilih dua guidance umum EN dan ID untuk seluruh skill N5/N4. [Bundle v2](../../research/rubrics/uc-02-v2/bundle.json) dan [keputusan derivasi](../../research/rubrics/uc-02-v2/researcher-decision.json) menggantikan keharusan authoring skill × locale pada runtime baru. Teks panduan diambil verbatim dari anchor bilingual policy yang sudah disetujui, tanpa aturan skor atau contoh Jepang baru. Approval v2 mencatat otorisasi perubahan dan derivasi tersebut; bukan klaim peneliti meninjau ulang setiap berkas hasil serialisasi atau validasi pakar independen.

Guidance memiliki `scope: { questionType: "FREE_RESPONSE", jlptLevels: ["N5", "N4"] }` dan `locale: "en" | "id"`, tanpa skill/track/unit/lesson. Policy tetap global dan identik byte dengan versi approved sebelumnya. Aturan satu guidance per skill bukan requirement awal TASK_BREAKDOWN; itu pilihan desain v1 yang kini diganti. `translationLocale` memilih guidance, sedangkan `feedbackLocale` hanya memilih bahasa penjelasan. Bundle v1 dan bukti sebelumnya tetap menjadi artefak historis; loader aktif memerlukan manifest `uc-02-rubric-bundle-v2` dan guidance schema `2.0.0`.

Rubrik runtime terpisah dari rubric DS/EVAL, answer key dataset dan label routing. Snapshot DATA-01/03, protokol, dataset serta metrik penelitian lama dipertahankan. Persetujuan konten tidak memberi izin call berbayar, penulisan index persistent atau redistribusi publik.

## Kontrak dan perhitungan nilai

`POST /v1/practice/evaluate` tetap memakai body camelCase. Hanya `FREE_RESPONSE`, jawaban JA, target N5/N4 dan skill dalam katalog request yang diterima. `promptLanguage` harus sesuai `language.translationLocale`; `feedbackLocale` boleh berbeda. `rawInputRomaji`, `normalizedKana` dan `normalizedKanji` diteruskan utuh. Service tidak melakukan exact-string grading atau mengubah normalisasi jawaban.

Model kini menghasilkan assessment internal strict dengan wrapper `{ assessment: ... }`, outcome `GRADED` atau `UNGRADABLE`. Policy berada pada instruksi server; guidance dan input learner merupakan data yang tidak boleh mengganti policy. Model menilai tiga anchor berikut, lalu server menghitung hasil akhir:

| Komponen | Anchor yang diterima |
| --- | --- |
| Meaning | 0, 20, 40, 60 |
| Grammar | 0, 10, 20, 30 |
| Naturalness | 0, 5, 10 |

Skor awal adalah jumlah ketiganya. Meaning 0/20/40/60 membatasi skor menjadi 0/49/79/100. Grammar 0 atau 10, maupun naturalness 0, memberi cap tambahan 79. Server menentukan `isCorrect = numericScore >= 80`. Model tidak dapat mengirim skor akhir atau boolean sebagai pengganti assessment. Seluruh 48 kombinasi anchor diuji, termasuk jawaban yang sah mendapat false/0.

Respons publik tetap tepat `{ isCorrect, numericScore, feedbackText }`; schema integrasi KotobaHub tidak berubah. Feedback nonblank maksimal 500 karakter. Pemeriksaan struktur tidak membuktikan bahwa bahasa feedback atau keputusan semantik model sudah benar. Prompt meminta penerimaan Jepang natural yang ekuivalen, variasi kana/kanji dan source EN/ID yang setara; reference answer tidak diperlakukan sebagai satu-satunya jawaban yang benar.

`SOURCE_AMBIGUOUS`, `SOURCE_REFERENCE_CONFLICT` dan `NORMALIZATION_CONFLICT` menghasilkan outcome UNGRADABLE, terminal FAILED dengan `POST_VALIDATION_FAILED`/HTTP 422, tanpa data sukses dan tanpa semantic retry. Assessment malformed menghasilkan `SCHEMA_PARSE_FAILED`/502 dan mengikuti batas schema retry ADP-03. Ketiadaan dependency/evidence tidak diubah menjadi jawaban salah atau nilai nol. Error/sukses durable dapat direplay tanpa inference baru.

## Boundary, retrieval dan jejak eksekusi

Modul knowledge memvalidasi schema draft-2020, approval APPROVED, reviewer tepercaya, license penggunaan internal, cakupan global N5/N4 dan dua locale yang unik, hash berkas dan hash content canonical. Loader membatasi ukuran/path, menolak traversal/symlink keluar direktori, serta memverifikasi byte manifest yang benar-benar diparse. Bundle dibekukan dan diberi penanda internal setelah validasi; request tidak dapat memasok policy sendiri.

Corpus proyeksi **`uc-02-rubric-v2`** menggabungkan 736 source DATA-01 dengan tepat dua guidance locale approved. Masing-masing diproyeksikan sebagai satu source dan satu chunk atomik RUBRIC. Global guidance memakai parent identity milik rubric, ID/slug kurikulum serta `jlpt_level` null, dan `skill_codes: []`; tidak disamarkan sebagai lesson atau evidence skill. Sumber silabus biasa tetap harus memiliki level dan skill yang sah. Policy global tidak diindeks.

Planner kedua mode RAG menggunakan `EVALUATION_CONTEXT`. Satu retrieval stage memakai satu query embedding dan satu batch Qdrant terikat corpus/published/embedding: cabang guidance menurut locale/policy dengan limit 1, serta cabang silabus menurut skill/level/locale dengan limit `candidateLimit - 1`. DENSE memakai dua search; HYBRID eksplisit memakai empat search dense/sparse. Ini bukan tambahan stage, embedding atau provider retry. Candidate limit dan final limit minimal 2 untuk evaluation context. Kuota guidance mencegah panduan umum kalah oleh top-k silabus; identitas, policy dan checksum hasil tetap diperiksa. Operasi selain evaluate tidak mengambil global rubric.

Context builder mendahulukan guidance yang cocok, tanpa menganggapnya coverage skill. Evidence gate tetap membutuhkan coverage skill dari silabus yang benar-benar terpilih. Karena itu, guidance saja belum cukup untuk menyukseskan mode RAG. Jika guide atau silabus hilang/terbuang karena budget, hasil tetap failure eksplisit tanpa fallback LLM_ONLY. Deep merge mempertahankan slot guidance di dalam pool cap; filter stage 2 sama dengan stage 1. Metadata sitasi hanya menyebut selected evidence.

`LLM_ONLY` memakai policy yang sama dengan evidence kosong. `SINGLE_STAGE` dan `ADAPTIVE` memakai policy, schema assessment, generator/model dan context cap yang sama. Budget memasukkan instruksi policy dan schema baru sebelum memilih evidence. Versi prompt evaluate adalah `uc-02-assessment-v2`; operasi lain mempertahankan perilakunya. Metadata learner/experiment dan label evaluator tetap di luar prompt.

OBS-02 menyimpan event `grading_binding` sebelum kerja/retrieval dan binding guidance yang benar-benar dipilih sebelum generation. `grading_assessed` mencatat anchor atau reason UNGRADABLE, tanpa jawaban learner/feedback mentah. Policy/guidance reference, corpus dan prompt/scoring version dapat diaudit. Budget, semua attempt, unknown usage/cost, deadline dan retry tetap mengikuti ADP-03. Jalur CLI `base:smoke --execute` juga mensyaratkan bundle; plan offline lama diberi penanda historis.

## Konfigurasi dan preparation

Dua env harus disetel bersama oleh operator:

```dotenv
UC02_RUBRIC_BUNDLE=research/rubrics/uc-02-v2/bundle.json
UC02_RUBRIC_BUNDLE_SHA256=e1d9dc9479ba22a87c28f5b062e8dd6dd870d164d0bf5d7bbec8aea7ecec9f9c
```

Tidak ada perubahan `.env`. Tanpa bundle, evaluate production menghasilkan `DEPENDENCY_NOT_READY`/503 sebelum inference. Konfigurasi parsial atau bundle invalid menggagalkan startup dengan error tersanitasi. Untuk migrasi, ubah pasangan env bundle ke v2 dan set `API_CORPUS_VERSION=uc-02-rubric-v2`; request juga harus memakai versi tersebut. Mode RAG memerlukan `RETRIEVAL_INDEX_MANIFEST` dan collection yang dibangun dari corpus v2. Bundle v1 ditolak loader baru; index lama tidak otomatis menjadi index rubric.

Dockerfile menyertakan schema rubrik pada build/runtime. Image belum dibangun ulang. Untuk container, operator perlu memasang bundle beserta file policy/guidance, `research/corpus/current.json` dan berkas audit DATA-01 yang dirujuk, serta direktori snapshot dari manifest DATA-01 pada path di bawah `/app`. Loader memeriksa snapshot saat startup. Corpus/index dan konfigurasi Qdrant harus sesuai untuk mode RAG; memasang bundle saja belum menyediakan index baru.

Preparation offline berikut sudah dijalankan tanpa embedding atau Qdrant write:

```bash
npm run data:prepare -- --out artifacts/uc-02/preparation-locale-v2 \
  --rubric-bundle research/rubrics/uc-02-v2/bundle.json \
  --rubric-bundle-sha256 e1d9dc9479ba22a87c28f5b062e8dd6dd870d164d0bf5d7bbec8aea7ecec9f9c
```

Hasil v2: 738 source, 476 unit pedagogis, 100 chunk (52 EN/48 ID; 78 N5/20 N4 serta 2 global rubric tanpa level), maksimal 512 token. [Salinan manifest preparation](../../research/rubrics/uc-02-v2/preparation-manifest.json) menyimpan checksum output lokal, tanpa menyalin ulang teks sumber.

`data:index` menerima pasangan flag bundle/hash yang sama. Sebelum membuat plan index rubric, operator perlu memilih preparation baru melalui pointer `research/chunking/current.json`: manifest/config/output harus cocok dan pointer memuat `rubricBundleSha256` yang sama. Pointer lama sengaja dipertahankan, sehingga memakainya bersama flag rubric akan ditolak. Ingestion remote dan promosi memerlukan scope/budget terpisah serta guard revision DATA-03; pekerjaan ini tidak menjalankannya.

Plan index juga sudah dihitung offline: [ringkasan plan](../../research/rubrics/uc-02-v2/index-plan-summary.json) memuat 100 point, termasuk dua rubric global, untuk collection baru `kotoba_uc02_locale_v2`. Full plan dan manifest berada di `artifacts/uc-02/index-plan-locale-v2/`; belum ada embedding/upsert/collection baru. Plan ini memvalidasi payload corpus nyata, bukan menandai index sudah tersedia.

## Verifikasi locale v2

`npm run check` lulus **684 test**, beserta audit inference/data, kontrak/OpenAPI, boundary, typecheck, lint, format dan build. Tambahan test mencakup reuse dua guidance lintas skill/N5/N4, tidak adanya coverage skill dari guide global, kuota guide DENSE/HYBRID walaupun skornya lebih rendah, batas kandidat serta konflik identitas lintas cabang. Dua belas skenario pipeline menguji SINGLE_STAGE, ADAPTIVE FAST dan DEEP untuk EN/ID × N5/N4, termasuk binding, trace valid dan jumlah model call.

Empat test Qdrant 1.20.2 sementara lulus untuk global rubric dan silabus yang difilter locale/policy/corpus/skill/level. Probe `AiServiceImpl` tetap lulus 93 skenario dengan 24 checksum source cocok dan working tree sibling tidak berubah. Smoke hasil build lulus tanpa provider call. [Bukti v2](UC-02-locale-guidance-verification.json) menyimpan log, versi dan checksum aktual; hasil tersebut tidak mengukur kualitas grading semantik provider nyata.

## Bukti verifikasi sebelum perubahan locale v2

| Pemeriksaan | Hasil dan batas bukti |
| --- | --- |
| `npm run check` | 663 test runtime lulus; audit inference/data, kontrak/OpenAPI, boundary, typecheck, lint, format dan build lulus |
| Test rubric runtime | 97 test lulus: 48 kombinasi skor, schema, scope/hash, tiga mode, HTTP, retry, UNGRADABLE, trace dan replay setelah restart |
| Loader/proyeksi | 20 test loader dan 8 test ingestion tercakup pada 663 test; draf/approval/hash invalid ditolak, chunk rubric atomik |
| `npm run test:uc02` | 93 skenario cocok dengan `AiServiceImpl.gradePracticeAnswer` aktual: 77 diterima, 16 ditolak, termasuk seluruh 48 hasil mapper; 24 checksum source audit cocok |
| `npm run test:uc02:integration` | 4 test lulus pada Qdrant 1.20.2 sementara; projection → chunk → index plan → retrieval/filter nyata → context → generation mock, termasuk penolakan scope/source/policy yang salah |
| Smoke hasil build | Live 200, readiness 503 sesuai dependency default, operasi tanpa auth 401; schema dan durable store dapat dimuat, tanpa call provider |

Probe aplikasi memakai checkout `../kotoba-hub` atau `KOTOBA_APP`, provider/log mock, tanpa import runtime lintas repository, database atau penulisan sibling. Source audit commit `7cd3869d327fa89a45548c0736d3c42998bc6c03`; checkout saat probe `6c4f4df2a9d82c08e627f7fb409e4f2b68bf9880`, dengan 24 file terpin tetap cocok. Working tree sibling diperiksa sebelum/sesudah dan tidak berubah.

[Bukti mesin v1](UC-02-verification.json) dan log tersebut merupakan snapshot sebelum perubahan locale. [Verifikasi locale v2](UC-02-locale-guidance-verification.json) mencatat pemeriksaan runtime yang baru, termasuk reuse guidance lintas skill/level dan filter Qdrant nyata. [Verifikasi sebelum integrasi rubric](evidence/uc-02-before-rubric-verification.json) beserta log lama 538/116/45 dipertahankan sebagai riwayat. Node aktual 24.22.1; pin 24.22.3 dan image aplikasi belum diuji ulang.

Tidak ada paid provider call, mutasi index persistent, perubahan source/database KotobaHub, deployment publik atau eksperimen penelitian. Qdrant nyata hanya collection sementara yang dibersihkan; mock assessment tidak membuktikan konsistensi makna EN/ID, naturalitas Jepang, ketahanan semantik terhadap prompt injection atau kompatibilitas schema baru pada provider nyata. Persetujuan peneliti adalah izin konten internal, bukan validasi pakar independen atau kalibrasi pilot. Guidance EN/ID umum kini tersedia lintas N5/N4; kecukupan materi silabus serta kualitas semantik model tetap memerlukan pilot dan scope/budget yang sesuai. Objective grading, otorisasi, penyimpanan jawaban dan mastery/progress tetap milik KotobaHub; integrasi aplikasi tetap INT-01.
