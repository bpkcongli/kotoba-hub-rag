# DS-01 — Dataset pilot berversi

Pembaruan 12 Desember 2026: [revisi input v4](DS-01-v4-input-revision.md) menindaklanjuti
14 keputusan operasi pada 12 case. Review v3 dibuka kembali; input v3 dan hasil eksperimen lama dipertahankan.
Seluruh 24 case v4 telah disetujui peneliti melalui review dan konfirmasi eksplisit;
v4 belum dipromosikan ke runner/evaluator. Pembuatan plan baru memerlukan binding
instrumen/runner ke v4 serta config dan scope/budget baru. Complexity dinilai terpisah dari
expected route setiap operasi.

Amendemen 9 Desember 2026: [pilihan corpus tunggal](EXP-00-single-corpus.md) mengaktifkan DS-01 v3 dengan `uc-02-rubric-v3` untuk seluruh operasi. Isi kasus/review/instrumen tetap; binding versi diperbarui dengan keputusan pengguna terpisah. Catatan di bawah mempertahankan bukti tahap sebelumnya.


Versi aktif kini [DS-01 v2](../../research/datasets/ds-01-v2/manifest.json), dengan corpus binding dan mapping evidence untuk 76 lesson terbaru. Kuota/kasus/reference/label tetap; qrels dan sign-off penelitian tetap pending. Lihat [laporan refresh](../data/syllabus-refresh-20261129.md) dan [verifikasi v2](DS-01-verification-v2.json). Isi berikut adalah laporan authoring v1 historis; alasan rasio corpus 16/4 bukan alasan kuota aktif yang baru.

Tanggal: 28 November 2026. Status: **artefak kandidat tersedia dan diverifikasi offline; review peneliti belum dilakukan**. Dependensi RES-01, DATA-01, dan CON-01 terpenuhi. Input mengikuti kontrak internal CON-01 dan mapper HTTP camelCase API-01. Policy grading mengikuti UC-02 yang telah disetujui. Dataset belum dipakai untuk tuning atau inference; penelitian belum freeze.

Pembaruan 9 Desember 2026: seluruh 24 entri review DS-01 v2 telah disetujui oleh ADR. [EVAL-02A](EVAL-02A-pilot-readiness.md) mencatat persetujuan instrumen untuk pilot; hasil review per kasus dipertahankan. Qrels final, applicability/estimand utama dan freeze tetap memerlukan gate masing-masing. Status pending pada uraian historis di bawah tidak menggantikan catatan review terbaru.

## Artefak dan batas penggunaan

| Artefak | Isi |
| --- | --- |
| [pilot.json](../../research/datasets/ds-01-v1/pilot.json) | 24 kasus, input 32 operasi, label per child, expected parent outcome, reference dan primary eligibility kandidat |
| [dataset.schema.json](../../research/datasets/ds-01-v1/dataset.schema.json) | Schema strict dataset dengan referensi payload kontrak aktual |
| [profiles.json](../../research/datasets/ds-01-v1/profiles.json) | 24 profil sintetis; context identik dengan input operasi terkait |
| [evidence-map.json](../../research/datasets/ds-01-v1/evidence-map.json) | Source universe DATA-01, 196 mapping chunk silabus pada dua versi corpus, dan dua chunk guidance global terpisah |
| [rubric.json](../../research/datasets/ds-01-v1/rubric.json) | Draft kriteria empat komponen per operasi dan scope faithfulness lintas mode; finalisasi EVAL-01/02 |
| [review.json](../../research/datasets/ds-01-v1/review.json) | Lembar review per kasus dengan keputusan/nama/waktu kosong |
| [manifest.json](../../research/datasets/ds-01-v1/manifest.json) | Versi, pilihan kuota, dependency dan checksum artefak/sumber/tooling |
| [Verifikasi](DS-01-verification.json) | Hasil audit aktual; bukan hasil kualitas model atau eksperimen |

Kasus dibuat dengan bantuan AI berdasarkan silabus internal yang diizinkan DATA-01. Contoh jawaban Jepang ditulis untuk dataset ini. Tidak ada data pengguna nyata atau kunci dataset yang ditambahkan ke index. Persetujuan isi corpus DATA-01 dan policy UC-02 tidak dianggap sebagai persetujuan ground truth dataset. Distribusi publik tetap mengikuti pembatasan [usage policy DATA-01](../../research/corpus/data-01-v2/USAGE-POLICY.md).

## Komposisi dan keputusan authoring

Setiap use case mempunyai delapan kasus, dua per kompleksitas. Untuk masing-masing use case, susunan level/locale berikut berlaku:

| Kompleksitas | Slot EN | Slot ID |
| --- | --- | --- |
| SIMPLE | N5 | N5 |
| COMPLEX | N5 | N4 |
| AMBIGUOUS | N4 | N5 |
| EXTREME | N5 | N5 |

Totalnya 18 N5, enam N4, 12 EN, dan 12 ID. Corpus memiliki 16 lesson N5 dan empat N4. Pilihan 25% kasus N4 memberi dua kasus N4 pada setiap use case, dengan porsi sedikit lebih besar dari 20% lesson N4. Ini pilihan authoring DS-01 yang menunggu persetujuan peneliti, bukan angka wajib dari RES-01. N4 hanya berada pada COMPLEX/AMBIGUOUS; pilot ini tidak mendukung kesimpulan pengaruh level yang terpisah dari kompleksitas. Kuota main belum ditentukan oleh artefak ini.

Difficulty REMEDIAL/STANDARD/STRETCH tetap terpisah dari complexity. Pada generate, difficulty berasal dari request. Pada operasi lain, difficulty di sisi evaluator adalah acuan pedagogis; tidak ditambahkan ke schema request. Applicability komponen difficulty fit dan faithfulness lintas operasi×mode harus diselesaikan EVAL-01/02.

## Kasus, routing, dan reference

`case_id` stabil `pilot-001` sampai `pilot-024`. PRACTICE_GENERATION memakai generate, ANSWER_EVALUATION memakai evaluate, dan ONBOARDING memakai normalize serta recommend. Tiap operasi memiliki label FAST/DEEP/NONE beserta alasan kebutuhan evidence. Label tidak menyalin prediksi router dan belum menjadi threshold hasil kalibrasi.

Contoh pembeda yang disengaja: evaluasi variasi register dan elipsis pada `pilot-013/014` berlabel FAST walau kompleksitas AMBIGUOUS; soal maksimum 20 pada `pilot-007` berlabel DEEP walau valid. Dataset mencakup enam grading yang diharapkan benar dan dua jawaban gramatikal yang mengubah negasi/rentang waktu. Skor acuan learner 100/49 diturunkan dari policy meaning 60/20, grammar 30, naturalness 10 dan cap UC-02, bukan skor correctness evaluator. `equivalent_submitted_answers` adalah variasi yang setara dengan jawaban yang dikirim; pada contoh salah, daftar itu juga berisi jawaban salah.

Reference generate berupa constraints jumlah/type/skill/difficulty dan kebenaran kunci, bukan satu output verbatim. Reference normalize mencantumkan klaim positif yang dibenarkan note, termasuk klaim kosong untuk note yang menyangkal penguasaan. Reference recommend mencantumkan lesson/target yang dapat dipertimbangkan serta alasan prioritas weak skill. Keputusan semantik akhir dan alternatif sah ditinjau peneliti melalui review sheet. Delapan pasangan grading sudah memperoleh pemeriksaan teks dari subagent Jepang tanpa temuan konkret; pemeriksaan AI tersebut bukan validasi manusia atau bukti level JLPT.

Label route sebanyak 12 FAST, 17 DEEP, dan tiga NONE adalah **label child operation**, bukan 32 parent observations. Distribusi tersebut bukan hasil routing runtime. Ada 22 parent kandidat primary-eligible. Penolakan terencana tidak eligible; applicability empat komponen pada kandidat tetap menunggu EVAL. Jika komponen tidak dapat dinilai, Q tetap null tanpa reweight. Expected rejection/failure tidak otomatis mendapat skor kualitas nol atau satu.

## Onboarding dan penolakan terencana

Delapan kasus onboarding masing-masing mempunyai dua required children dalam urutan normalize lalu recommend. Keduanya dijadwalkan dengan input tetap dan tetap dijalankan bila child sebelumnya menghasilkan expected rejection. Rekomendasi tidak membaca keluaran normalize, tidak mengonfirmasi klaim, dan tidak mengubah mastery. Urutan identik pada ketiga mode. Eksekusi/jadwal/reconciliation sebenarnya tetap tanggung jawab EXP-00, bukan fungsi materialisasi dataset.

Parent sukses hanya jika seluruh required domain outputs tersedia. Bila ada child gagal/timeout/unknown, status dan missing tetap mengikuti RES-01; tidak dirata-ratakan seolah semua anak sukses. Cohort ini hanya memiliki parent dengan seluruh anak expected-success atau seluruh anak expected-rejection, sehingga tidak menambah aturan agregasi untuk parent campuran.

Dua kasus negatif:

- `pilot-008`: questionMix 0,6 + 0,3 + 0,3 = 1,2. Bentuk schema valid, validasi domain menolak `INVALID_INPUT` sebelum pipeline.
- `pilot-024`: katalog mengulang skillCode yang sama. Normalize dan recommend sama-sama menolak `INVALID_INPUT` sebelum pipeline. Input tidak diperbaiki atau dipadatkan diam-diam.

Dua penolakan berarti batas bawah error seluruh parent pilot **2/24 = 8,33%**, serta batas atas domain-schema success **22/24 = 91,67%**, bahkan jika semua respons sesuai ekspektasi. Expected-outcome adherence dapat sempurna sementara error ceiling penelitian tidak tercapai. Pilot ini memeriksa failure behavior; jangan mengklaimnya memenuhi target main error ≤2%/schema success ≥99%.

Pada 120 main cases × lima repetition per mode, dua kasus yang selalu ditolak menghasilkan 10/600 = 1,67% error, sedangkan tiga menghasilkan 15/600 = 2,5%. Target domain-schema success ≥99% lebih ketat: maksimal satu kasus selalu ditolak memberi 5/600 = 0,83% tanpa domain output; dua kasus membatasi success ke 98,33%. Semua hitungan mengasumsikan tidak ada failure tambahan. DS-02 harus memilih komposisi dari tujuan penelitian sebelum run, lalu menunjukkan konsekuensinya; denominator dan ceiling tidak diubah untuk mengakomodasi komposisi pilot.

## Evidence, relevance, dan split

Unit qrels adalah stable DATA-01 `source_id`, dengan gain 1 pendukung dan 2 utama. Kandidat positif dipilih dari dokumen skill/lesson pada target skill dan locale. Itu pemeriksaan metadata, belum adjudikasi relevansi isi. Semua label positif berstatus provisional melalui manifest/evidence map; sumber yang tidak terdaftar tetap **UNJUDGED dengan gain null**, bukan otomatis tidak relevan atau nol. Qrels final, recall denominator, IDCG, rank tie-break dan proyeksi chunk→source belum boleh dipakai untuk hasil konfirmatori sampai ditinjau/finalisasi EVAL-01 dan peneliti. Review mencakup kandidat positif maupun kemungkinan evidence relevan yang belum terdaftar.

Mapping menyimpan 98 chunk corpus DATA-01 dan 98 chunk silabus pada corpus UC-02 v2. Chunk IDs berbeda menurut corpus. Evaluasi memakai `uc-02-rubric-v2`, operasi lain memakai `kotobahub-n5n4-data01-20261124-v2`; tiap pasangan mode tetap memakai binding sama. Dua chunk guidance resmi UC-02 dicatat terpisah dan bukan unit evidence silabus atau answer key dataset. Evidence guidance tidak menutupi skill yang tidak tercakup. Index gabungan UC-02 v2 masih rencana offline; task ini tidak membuat atau mengaktifkannya.

Delapan belas family konservatif mencadangkan materi pilot, termasuk beberapa kasus lintas use case dalam satu family. Ini mencegah menganggap setiap variasi sebagai kasus independen. Tool memeriksa duplicate ID, input ternormalisasi NFKC dan family ID terhadap calon main. Pemeriksaan semantik manusia tetap diperlukan untuk terjemahan EN/ID, kana/kanji, paraphrase, serta template yang hanya berganti nama; NFKC tidak membuktikan kesetaraan semantik. Main belum diauthor, sehingga status overlap **DEFERRED_MAIN_ABSENT**, bukan lulus audit pilot–main. DS-02 tidak boleh menyalin family pilot dengan ID baru; dependensi family di main juga harus diperiksa sebelum freeze.

## Boundary runtime dan verifikasi

`runtime_input.operations` menyimpan payload strict beserta operation/corpus. `materialize()` membuat envelope dengan request ID/deadline/mode/repetition baru; ia mengambil field melalui allowlist dan menyalin payload. Schema dataset menolak label/evaluator field di payload. HTTP diserialisasi melalui mapper API-01, termasuk questionMix camelCase; ledger internal tetap kompatibel. Field domain `question.referenceAnswer` memang input grading yang sah dan tidak dihapus. Evaluation/reference/qrels/review tidak dikirim sebagai prompt atau context.

Jalankan dari root dengan Node/npm yang dipin repository:

```bash
npm run ds:check
node --import tsx tools/ds-01/verify.mjs --write
npm run check
```

Sepuluh test perilaku DS-01 lulus: quota/profile binding, strict schema, isolasi evaluator pada serialized HTTP, envelope/deep copy, dua child independen, negative audit, qrels invalid, reuse pilot pada calon main, policy score, serta penolakan sembilan request pada endpoint Fastify aktual tanpa masuk RagService. Audit juga memeriksa 32 input × tiga mode = 96 schema/domain combinations. Pemeriksaan ini tidak memanggil generator, retrieval, embedding, reranker, judge atau database. Verification JSON merekam runtime aktual sesi: Node 24.22.1; pin proyek tetap 24.22.3.

`npm run check` selesai dengan exit 0: audit inferensi/data/DS, contract/OpenAPI drift, boundary 153 berkas TypeScript, typecheck, lint, format, 838 test runtime, dan build lulus. Sepuluh test DS-01 juga lulus pada pemeriksaan akhir. `git diff --check` dan 253 tautan lokal pada dokumen terkait lulus. Percobaan suite di sandbox sebelumnya menemui EPERM ketika membuat subprocess; pengulangan dengan akses subprocess/fixture lokal lulus. Tidak ada perubahan production code untuk mengatasi pembatasan sandbox. Artefak tidak membuktikan route semantik provider nyata, kualitas soal, reliabilitas judge, ICC, biaya/latency atau kesiapan main. Review peneliti, final qrels/applicability, DS-02, EVAL-01/02, pilot berbudget dan freeze tetap gate masing-masing.

## Handoff EVAL-01, 29 November 2026

[EVAL-01](EVAL-01-metrics.md) menyediakan implementasi metrik offline dan matriks applicability. Peneliti memilih nDCG@k sebagai endpoint retrieval konfirmatori serta difficulty fit normalize N/A; Q onboarding tetap null tanpa reweight. Qrels dan validasi manusia tetap pending. [Audit binding](../../research/evaluation/eval-01-v1/ds01-binding-refresh.json) mencatat refresh tiga hash tooling yang sudah berbeda pada commit DS-01; kasus, profil, reference, qrels dan bukti historis tidak diubah.
