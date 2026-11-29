# Refresh silabus N5/N4 — DATA-01/02/03 dan DS-01

Tanggal: 29 November 2026. Snapshot, preparation, dua index candidate dan kandidat DS-01 v2 selesai diperbarui. Tepat 786 POST HF berizin berhasil, kedua index lulus validasi dan replay tanpa call tambahan; index lama 98 point dipertahankan. Penelitian belum freeze.

Tindak lanjut 30 November 2026: [kedua index telah dipromosikan](index-promotion-20261130.md) dengan acceptance pengguna atas asumsi revision HF. Status sebelum promosi dan hasil ingestion 29 November di bawah merupakan bukti historis; manifest/vector tetap sama, state/pointer kini mencatat alias aktif.

## Sumber dan keputusan

Ekspor pertama dari DB lokal sesudah permintaan pengguna masih identik dengan snapshot lama. Pengguna kemudian mengimpor seed terbaru dan meminta kelanjutan. Ekspor read-only kedua yang dipakai berada pada `artifacts/data-01/snapshot-20261129-v3/`, dengan waktu dan hash pada [audit v3](../../research/corpus/data-01-v3/audit.json). Kredensial hanya dibaca dari `.env` checkout `../kotoba-hub`; nilainya tidak disimpan dalam laporan atau log. Transaksi consistent snapshot InnoDB berakhir dengan ROLLBACK; tabel learner/progres serta teks/kunci bank soal tidak dibaca. Bank soal hanya dihitung secara agregat.

Database memuat 82 lesson; 76 published/current lolos eligibility. Enam lesson Kana unpublished tetap dikecualikan, begitu pula vocabulary standalone di luar katalog lesson. Proyeksi pedagogis seluruh 2.986 dokumen cocok dengan seed aktual tanpa mismatch; 736 dokumen sebelumnya tetap identik checksum isinya. Peneliti menyatakan: “Ya, setujui isi dan penggunaan internal 76 lesson tersebut.” [Keputusan v3](../../research/corpus/data-01-v3/researcher-decision.json) mengikat persetujuan pada hash snapshot dan daftar lesson; ini bukan sign-off label/reference dataset atau validasi ahli independen.

| Artefak | Sebelum | Refresh |
| --- | ---: | ---: |
| Lesson N5 / N4 | 16 / 4 | 36 / 40 |
| Dokumen silabus EN / ID | 368 / 368 | 1.493 / 1.493 |
| Dokumen silabus total | 736 | 2.986 |
| Parent teks menurut lesson × locale | 40 | 152 |
| Unit pedagogis | 474 | 1.734 |
| Chunk silabus | 98 | 392 |
| Chunk silabus + guidance resmi EN/ID | 100 | 394 |

[Manifest corpus v3](../../research/corpus/data-01-v3/manifest.json) dan [pointer corpus](../../research/corpus/current.json) menjadi sumber aktif offline. Provenance mempertahankan reference asli, hash seed/manifest runtime N5/N4, review lokal yang tersedia, serta deklarasi lisensi. KANJIDIC2 menambah satu deklarasi CC-BY-SA 4.0 dari snapshot lokal yang telah ada. Lisensi Bunpro/Tae Kim tetap belum terkonfirmasi; penerimaan penggunaan internal, atribusi dan larangan redistribusi publik mengikuti keputusan peneliti. Tidak ada fetch sumber eksternal baru.

## Parser dan preparation

Parser kini menerima skill `KANJI` sebagai sumber lesson dan merender literal, onyomi, kunyomi serta meanings sesuai locale. Stroke count, frequency/JLPT signals dan metadata lain tetap tersedia pada snapshot, tanpa diperlakukan sebagai penjelasan pedagogis. Literal/bacaan Jepang dan field offsets tetap dapat ditelusuri. Materi GRAMMAR, VOCABULARY, READING serta content blocks lama menghasilkan teks yang sama.

Konfigurasi 512 total tokens, overlap ≤96 content tokens/dua unit, NFC dan tokenizer BGE-M3 terpin tetap digunakan. Seluruh chunk berada pada rentang 76–512 token; tidak ada pemotongan unit berlebih atau fallback tokenizer. Parameter masih provisional untuk pilot.

- [Preparation silabus](../../research/chunking/data-02-v2/preparation-manifest.json): 392 chunk, 157.467 stored tokens termasuk overlap/special, 143 kemunculan unit overlap.
- [Preparation evaluasi](../../research/chunking/data-02-v2/rubric-preparation-manifest.json): 394 chunk dari 2.988 sumber, termasuk dua guidance global yang isi/policy/hashnya sama dengan UC-02 v2.
- [Bundle UC-02 v3](../../research/rubrics/uc-02-v3/bundle.json) hanya memperbarui source corpus binding dan corpus version. Policy 60/30/10, threshold/cap dan teks guidance tetap identik.

Preparation silabus memakai [current.json](../../research/chunking/current.json); evaluasi memakai [rubric-current.json](../../research/chunking/rubric-current.json). Flag CLI `--preparation-pointer rubric-current.json` memilih preparation evaluasi secara eksplisit pada plan/run/validate/promote. Pointer dibatasi pada `research/chunking`, diperiksa hash/bundle-nya, lalu seluruh preparation dibangun ulang untuk memeriksa integritas. Ini memungkinkan dua job dipin tanpa mengganti pointer global saat resume.

## Index yang telah diisi dan divalidasi

| Corpus | Collection candidate | Point / POST aktual |
| --- | --- | ---: |
| `kotobahub-n5n4-data01-20261129-v3` | `kotoba_data03_full_20261129_v2` | 392 |
| `uc-02-rubric-v3` | `kotoba_uc02_full_20261129_v3` | 394 |

[Plan silabus](../../research/indexing/data-03-v2/plan-summary.json) dan [plan evaluasi](../../research/rubrics/uc-02-v3/plan-summary.json) memakai HF `hf-inference`, `BAAI/bge-m3`, DENSE dan batch size 1 yang sama dengan ingestion sebelumnya. Pengguna menyetujui batas total **786 POST embedding**, yang terpakai tepat 786 dengan seluruh respons HTTP 200 dan tanpa retry. [Keputusan budget](../../research/indexing/data-03-v2/refresh-budget-decision.json) serta [bukti ingestion](runs/2026-11-29-syllabus-refresh/manifest.json) tersedia. Biaya nominal belum diketahui dan tetap null. Journal/cache terpisah per job; indexing tidak masuk total biaya online request atau judge. Tidak ada reranker/generator/judge yang diperlukan untuk ingestion ini.

Kedua collection berstatus **VALIDATED_CANDIDATE_NOT_PROMOTED**. [Pointer silabus](../../research/indexing/current.json) kini menunjuk index 392 point dan [pointer evaluasi](../../research/indexing/rubric-current.json) menunjuk index 394 point. Kedua validasi memeriksa count/digest/metadata/vector/filter/search pada Qdrant nyata; replay cached vectors menghasilkan count/digest yang sama dan nol POST tambahan. Search smoke memakai stored dense vectors, tanpa query embedding baru. Index lama 98 point tetap ada dan tidak diubah; server Qdrant tidak direstart pada refresh ini.

Served model/tokenizer/processing revisions tetap null/unverified; guard promotion/freeze tetap berlaku. Tidak ada alias promotion, perubahan `.env`, deployment, generator/reranker/judge calls atau mutasi DB/repository aplikasi. Konfigurasi HF/Qdrant diaktifkan hanya pada invocation ingestion; percobaan awal dengan konfigurasi opt-in nonaktif berhenti sebelum membuat journal/provider attempt. Placeholder `QDRANT_API_KEY` kosong dihilangkan hanya dari environment proses untuk server lokal tanpa auth.

Command berikut mereproduksi replay dengan budget nol. Saat ingestion awal, batasnya masing-masing 392 dan 394 sesuai keputusan pengguna.

```bash
HF_INFERENCE_ENABLED=true QDRANT_ENABLED=true node --import tsx --env-file-if-exists=.env --input-type=module - run --job artifacts/data-03/full-20261129-v2 --max-new-calls 0 <<'JS'
if (process.env.QDRANT_API_KEY === '') delete process.env.QDRANT_API_KEY;
await import('./src/bootstrap/index-cli.ts');
JS

HF_INFERENCE_ENABLED=true QDRANT_ENABLED=true node --import tsx --env-file-if-exists=.env --input-type=module - run --job artifacts/data-03/rubric-20261129-v3 --max-new-calls 0 --preparation-pointer rubric-current.json --rubric-bundle research/rubrics/uc-02-v3/bundle.json --rubric-bundle-sha256 e437414b83779a496a2f937174db96f199c1e1b84cfe77dace94e4e618d02adf <<'JS'
if (process.env.QDRANT_API_KEY === '') delete process.env.QDRANT_API_KEY;
await import('./src/bootstrap/index-cli.ts');
JS
```

Konfigurasi runtime harus memasangkan corpus/index baru dan bundle v3 beserta digest di atas; bundle v2 terikat corpus lama sehingga tidak boleh dicampur dengan snapshot v3. `.env.example` memberi pasangan corpus `uc-02-rubric-v3` dan manifest evaluasi untuk keempat operasi. Profil/progres dan grading objective tetap milik aplikasi. Aktivasi service/deployment tidak dijalankan oleh refresh ini.

## DS-01 v2 dan EVAL-01

[Dataset v2](../../research/datasets/ds-01-v2/manifest.json) mempertahankan 24 case ID, 32 operasi, profil sintetis, 18 family, reference, expected outcomes, routes dan qrels provisional. Hanya dataset version dan corpus binding pada input berubah. Test membandingkan seluruh payload domain/evaluation dengan v1 sesudah menormalkan kedua field versi tersebut. Tidak ada label/answer key yang ditambahkan ke corpus atau payload runtime.

[Evidence map v2](../../research/datasets/ds-01-v2/evidence-map.json) memuat universe 2.986 source, 784 mapping chunk silabus (392 per corpus) dan dua chunk guidance resmi terpisah. Semua qrel lama masih mempunyai source identik dan mapping chunk pada corpus baru. Source tambahan tetap UNJUDGED dengan gain null; qrels tidak menjadi lengkap atau final hanya karena corpus bertambah. Adjudikasi perlu mempertimbangkan evidence relevan tambahan sebelum menghitung retrieval metrics final.

Kuota kandidat 18 N5/6 N4 dan 12 EN/12 ID dipertahankan; alasan oversampling berdasarkan corpus lama tidak lagi dipakai. Kuota ini belum representatif terhadap rasio lesson baru 36/40, dan pengaruh level masih bercampur dengan kompleksitas. Perubahan komposisi/authoring kasus memerlukan keputusan penelitian tersendiri. Persetujuan corpus bukan persetujuan kuota atau ground truth. Primary eligibility, DS-02, review peneliti, judge/ICC, pilot dan freeze tetap terbuka.

[EVAL binding refresh](../../research/evaluation/eval-01-v1/corpus-refresh-binding.json) mencatat penggantian binding DS-01 v1→v2 dan verifier universe; formula, metric policy/applicability, fixture serta keputusan nDCG konfirmatori tidak berubah. Laporan verifikasi lama dipertahankan sebagai bukti historis. Regenerasi DS-01 dapat diulang dengan `node --import tsx tools/ds-01/refresh.mjs`; script menolak output dataset frozen dan perubahan isi source lama yang memerlukan adjudikasi.

## Verifikasi

Bukti command, hasil, hash manifest dan batas pemeriksaan dicatat pada [evidence refresh](syllabus-refresh-20261129-verification.json). Node aktual 24.22.1; pin proyek tetap 24.22.3. Pemeriksaan teknis tidak membuktikan kualitas pedagogis/semantik provider, hasil pilot, ICC, biaya exact atau kesiapan freeze.
