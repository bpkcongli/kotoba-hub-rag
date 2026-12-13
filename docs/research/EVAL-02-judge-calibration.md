# EVAL-02 — Instrumen judge, penilaian manusia dan ICC

Pembaruan 13 Desember 2026: **EVAL-02 DONE** untuk instrumen, kalibrasi pilot
yang diterima peneliti dan handoff analisis. [Laporan penutupan](EVAL-02-closure.md)
memuat status terkini, versi v2, batas komponen dan gate REVIEW-01/EXP-02.
Uraian bertanggal sebelumnya di bawah dipertahankan sebagai riwayat.

Tanggal: 30 November 2026. Status: **instrumen offline tersedia; kalibrasi aktual dan acceptance EVAL-02 belum selesai**. Dependensi DS-01 v2 dan EVAL-01 tersedia sebagai kandidat dataset serta implementasi metrik. Kedua index refresh telah [dipromosikan dengan asumsi revision HF](../data/index-promotion-20261130.md). Pengguna memilih “Biarkan model pending dahulu” dan menyatakan output pilot/rating manusia “Belum tersedia”. Tidak ada panggilan provider atau perubahan index dalam EVAL-02 ini.

Pembaruan 5 Desember 2026: pengguna mengoreksi pilihan menjadi **Codex dengan GPT-6.1 Sol, penilaian di sesi terpisah lalu impor JSON**. [Adapter dan pembentuk paket output](EVAL-02-judge-adapter.md) kini tersedia; pemilihan model menggantikan keputusan pending di bawah. Default konfigurasi masih perlu pilot, tidak ada inference berbayar atau rating/ICC aktual. Bagian bertanggal 30 November berikut menjelaskan instrumen awal; batas belum adanya adapter/paket aktual telah dilanjutkan pada laporan baru. Acceptance tetap terbuka.

Perbaikan CI pada tanggal yang sama: delapan checksum tooling/config pada manifest belum mengikuti whitespace dan urutan konfigurasi yang sudah di-commit. [Audit binding](EVAL-02-binding-repair-20261130.json) merekam hash lama/baru serta bukti bahwa mengembalikan whitespace/urutan sebelumnya menghasilkan checksum lama secara persis. Hanya delapan checksum diselaraskan; 51 binding lain cocok. Source, dataset, rubric, prompt, protokol dan index tetap sama. Verifier tetap strict dan CI tidak melakukan rehash otomatis. Bukti verifikasi awal di bawah dipertahankan sebagai snapshot historis; [hasil pemeriksaan perbaikan](EVAL-02-binding-repair-20261130-checks.json) memakai manifest yang diperbarui.

Pembaruan 9 Desember 2026: peneliti telah menyetujui konfigurasi instrumen pilot setelah review 24 kasus DS-01. [Catatan EVAL-02A](EVAL-02A-pilot-readiness.md) memuat scope persetujuan, binding dan pemeriksaan terbaru. EVAL-02B tetap menunggu output/rating/ICC aktual; uraian usulan dan pending di bagian bertanggal 30 November merupakan riwayat sebelum persetujuan.

## Deliverable dan binding

| Artefak | Isi dan batas |
| --- | --- |
| [Manifest](../../research/evaluation/eval-02-v1/manifest.json) | Hash DS-01 v2 beserta dependensinya, EVAL-01, corpus/index dan acceptance, kode/schema serta artefak instrumen. Bukan freeze penelitian. |
| [Rubric](../../research/evaluation/eval-02-v1/rubric.json) | Tujuh komponen dengan anchor dan kriteria per operasi; label/reference DS-01 tidak diubah. Status kandidat menunggu peneliti/pilot. |
| [Prompt judge](../../research/evaluation/eval-02-v1/judge-prompt.txt) dan [schema](../../tools/eval-02/judge-response.schema.json) | Claim inventory, rating terstruktur, rationale dan pemisahan supplied evidence/reference. Belum dipanggil ke model. |
| [Konfigurasi judge](../../research/evaluation/eval-02-v1/judge-config.json) | Codex/model telah dipilih pada 5 Desember; penilaian manual di sesi terpisah, endpoint null, parameter tidak teramati/revision/biaya tetap unknown/null. Tidak ada live inference dalam tooling. Retry/fallback nonaktif; fase accounting `JUDGE`. |
| [Protokol](../../research/evaluation/eval-02-v1/protocol.json) | Usulan ICC, bootstrap/seed, sampling, manual fallback dan handoff analisis. Keputusan peneliti masih pending. |
| [Rencana pilot](../../research/evaluation/eval-02-v1/pilot-plan.json) | 24 kasus × 3 mode × usulan satu repetition = 72 parent/96 slot operasi. Ini rencana, bukan eksekusi. |
| [Contoh ICC](../../research/evaluation/eval-02-v1/icc-example-input.json) | Fixture aritmetika sintetis; bukan rating manusia, output pilot atau bukti ICC proyek. |

Implementasi berada di `tools/eval-02/`, terpisah dari runtime RAG. `npm run check` sekarang memeriksa binding EVAL-02 dan menjalankan test instrumen melalui unit suite. DS-01, EVAL-01, corpus, embedding, generator, router dan prompt runtime tidak berubah. Perubahan dokumentasi deployment yang sudah ada di working tree tidak termasuk ownership task ini.

Sebelum commit perubahan tooling, selesaikan formatting/lint terlebih dahulu, lalu audit dan perbarui hanya checksum yang memang berubah serta belum frozen. Jalankan `npm run eval02:verify` dan checks sesudahnya. Binding sengaja peka terhadap byte berkas: perubahan whitespace juga perlu dicatat. Jangan menghapus guard atau menghitung ulang seluruh hash secara otomatis di CI; perubahan artefak penelitian tetap memerlukan review dan aturan versi/freeze.

## Rubric dan applicability

Komposit Q mempertahankan empat komponen berbobot setara: faithfulness, answer correctness, target-skill adherence dan difficulty fit. Response relevancy, profile alignment dan syllabus compliance tetap metrik tambahan. Seluruh non-faithfulness menggunakan anchor 0/0,5/1; faithfulness dihitung dari supported assessable claims / seluruh assessable claims.

Inventaris mencakup klaim faktual tekstual maupun terstruktur, termasuk kunci, koreksi, tuple materi dan klaim skill. Setiap klaim memiliki lokasi output, status dan alasan. Unsupported mencakup klaim tanpa dukungan maupun yang bertentangan; unassessable dilaporkan terpisah dan perlu ditinjau manusia agar klaim sulit tidak sengaja dikeluarkan. Inventaris kosong menghasilkan NOT_EVALUABLE. Schema dan rasio yang konsisten tidak membuktikan kelengkapan atau kebenaran semantik inventaris.

LLM_ONLY hanya memakai domain input yang benar-benar diberikan untuk faithfulness; kedua mode RAG dapat memakai selected context yang benar-benar diberikan. Reference evaluator dipakai untuk correctness dan tidak menjadi supplied evidence baseline. `deriveJudgeRatings()` menolak ID dukungan di luar supplied evidence, selected context pada LLM_ONLY, klaim duplikat, skor yang tidak cocok dengan claim inventory dan anchor non-faithfulness yang salah. Asal evidence harus disusun harness dari transcript aktual; validator tidak dapat membuktikan isi transcript secara mandiri.

Keputusan EVAL-01 tetap berlaku: normalize difficulty N/A; Q onboarding null tanpa membagi ulang bobot. Parent component mean memerlukan seluruh required children applicable dan scoreable. Expected rejection tanpa domain output menjadi N/A; failure, timeout, unknown, not-executed dan rating hilang menjadi NE. Penolakan/failure tetap berada dalam jadwal dan tidak diberi semantic zero. Learner numericScore bukan answer correctness evaluator. Parafrasa Jepang serta variasi kana/kanji yang sah diterima sesuai reference/policy; peneliti menilai kebenaran akhirnya.

## Lembar penilaian dan alur kerja

Command berikut menghasilkan template baru; target harus belum ada agar rating lama tidak tertimpa:

```bash
mkdir -p artifacts/eval-02
npm run eval02:prepare -- artifacts/eval-02/pilot-preparation-new
```

Pada sesi ini command aktual memakai `artifacts/eval-02/pilot-20261130-v1`. Berkas yang dihasilkan:

- `human/rating-sheet.json`: 72 review ID, 96 slot child × 7 komponen, seluruh rating masih `RATING_NOT_COLLECTED`; status packet pending.
- `private/identity-key.json`: secret acak dan pemetaan case/mode/repetition. Jangan berikan kepada penilai atau judge.
- `summary.json`: binding dataset/rubric/judge/protokol, ukuran rencana dan nol observed outputs/ratings/provider calls.

Direktori dibuat mode 0700 dan file 0600; pemetaan memakai HMAC-SHA256 dengan secret acak. Template manusia tidak memuat case ID, mode/path/complexity, expected route atau score judge. **Ini belum paket output yang siap dinilai**: integrasi transcript dan penyajian blind tetap handoff EXP-00/EXP-01.

Urutan kerja sesudah data tersedia:

1. Peneliti meninjau input/reference Jepang, rubric dan sign-off DS-01. Qrels tetap perlu adjudikasi untuk retrieval metrics final; promosi index tidak menyelesaikan qrels. Jangan mengubah reference hanya karena skor judge tidak diinginkan.
2. Pilih judge khusus, endpoint/model/parameter/revision yang dapat dicatat, scope/budget dan versi prompt/rubric. Sediakan pencatatan seluruh attempts/usage/cost pada fase JUDGE, terpisah dari biaya online. Adapter ekspor task Codex dan impor JSON kini tersedia pada [lanjutan EVAL-02](EVAL-02-judge-adapter.md); tidak ada inference dalam assignment implementasi.
3. Jalankan pilot melalui harness yang diotorisasi. Usulan satu repetition perlu persetujuan pilot; tidak menggantikan lima repetition main. Simpan failure/unknown dan seluruh child onboarding. Sembilan slot child pilot mengharapkan rejection pada tiga mode; tanpa domain output, jangan kirim slot tersebut ke judge untuk mencari semantic score.
4. Susun packet penilaian dari domain input/output, actual supplied evidence dan reference evaluator yang dipisahkan. Hapus request/execution/experiment IDs, mode/path, biaya/latency dan error internal dari penyajian; simpan status output tidak tersedia secara seragam. Periksa kebocoran mode pada format/sitasi tanpa mengubah makna output. Blinding sempurna tidak dijamin hanya dengan menghapus metadata.
5. Penilai manusia mengisi rating, alasan dan claim inventory. Bekukan berkas beserta hash/timestamp dan identitas penilai sebelum membuka skor judge. Flag `humanFrozenBeforeJudgeDisclosure` pada input adalah attestasi, bukan bukti otomatis urutan penilaian.
6. Validasi assessment judge, lalu gunakan EVAL-01 untuk score child/parent. Susun satu input ICC per operasi×komponen dan parent Q secara terpisah. Jangan menjadikan tujuh komponen sebagai tujuh target independen. Isi mode/repetition berasal dari mapping privat setelah penilaian, bukan dari tebakan judge.
7. Audit ICC/CI, coverage, bias per operasi/locale/level dan kasus selisih. Perbaikan judge hanya memakai pilot, membuat versi dan rating/call history baru yang tetap tercatat. Peneliti memutuskan konfigurasi final atau manual fallback sebelum main.

AI/subagent membantu penyusunan instrumen; tidak ada validasi ahli/manusia independen dalam pekerjaan ini.

## ICC dan ketidakpastian

Usulan: **two-way mixed, absolute agreement, single measurement**, ditulis ICC(A,1), dengan satu penilai manusia tetap dan satu konfigurasi judge tetap. Hasil hanya berlaku untuk pasangan penilai tersebut. Ini tidak disebut ICC(3,1) consistency. Pemilihan model/type/definition mengikuti pertimbangan pada [Koo & Li, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4913118/); perbedaan absolute agreement dan consistency juga dibahas dalam [Liljequist dkk., 2019](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0219854). Pilihan akhir masih menunggu peneliti.

Untuk n target lengkap dan k=2 penilai:

```text
ICC(A,1) = (MSR − MSE) / [MSR + (k−1)MSE + (k/n)(MSC−MSE)]
```

Kode mencatat mean squares, jumlah unit terjadwal/pasangan lengkap/excluded, missing per pihak serta jumlah unit dengan N/A/NE, selisih rerata judge−human dan mean absolute difference. Satu unit dengan N/A pada satu pihak dan NE pada pihak lain masuk kedua count status; keduanya bukan kategori yang saling eksklusif. Missing tidak diimputasi nol. ICC negatif dipertahankan; pasangan <2, kedua kolom konstan atau denominator tidak layak menghasilkan NE. Menggabungkan kasus/mode yang berbeda dapat menyembunyikan bias, sehingga ICC pooled tidak menjadi satu-satunya dasar kelayakan.

Usulan CI 95% memakai 10.000 bootstrap cluster kasus, distratifikasi use case×complexity, percentile dengan kuantil type 7. Seluruh rating yang benar-benar dikumpulkan untuk case tersebut ikut bersama; lima repetition yang belum dinilai tidak ditambahkan. CI ini bersyarat pada repetition terpilih dan tidak mencakup semua variasi akibat pemilihan repetition. Ketergantungan semantic family lintas kasus belum diselesaikan oleh bootstrap case; audit DS-02 tetap gate freeze.

Aturan konservatif kandidat menahan CI bila ada draw undefined, tetap melaporkan jumlah draw valid/undefined. Aturan ini sensitif terhadap jumlah draw dan **belum keputusan peneliti**; jangan diam-diam mengulang bootstrap sampai semua draw valid. Ambang draf tetap point ICC ≥0,75; tidak ditambah syarat lower CI ≥0,75. `pointMeetsThreshold` hanya deskripsi angka; setiap report tetap `finalCalibrationApproved=false` sampai proses penelitian diselesaikan.

Contoh command berikut hanya menguji aritmetika sintetis. Output harus belum ada:

```bash
npm run eval02:icc -- research/evaluation/eval-02-v1/icc-example-input.json artifacts/eval-02/icc-example-new.json
```

Fixture dengan offset penilai konstan menghasilkan 10/13; nilainya bukan ICC pilot. CLI memeriksa binding DS-01/rubric/judge, schema, case/stratum/operasi/repetition dan attestasi blinding; duplikasi observasi ditolak. CLI hanya menerima PILOT_CALIBRATION. MAIN_AUDIT memerlukan dataset serta manifest frozen pada harness berikutnya. Report komputasi tidak memberi sign-off, membuktikan identitas manusia, atau menilai kelengkapan subgroup dengan sendirinya.

## Sampling main dan manual fallback

Rancangan mempertahankan 1.800 scheduled parent outcomes. Review 20% memilih **360 parent = 36 strata mode×use case×complexity × 10 distinct cases**, mencakup 480 slot operasi karena 120 parent onboarding masing-masing memiliki dua child. Semua 120 case IDs terwakili; pengacakan memilih repetition, bukan mengeluarkan kasus.

Sebelum melihat outcomes, seed mengurutkan sepuluh case per use case×complexity dengan SHA-256. Repetition 1–5 dialokasikan masing-masing dua case; repetition yang sama dipilih pada ketiga mode untuk menjaga pasangan. Failure terpilih tidak diganti. DS-02 belum tersedia: algoritme diverifikasi memakai fixture 120 kasus sintetis, bukan hasil pemilihan main dataset aktual. Seed dan algoritme tetap usulan sebelum peneliti menyetujui/freeze.

Jika ICC tidak mencapai 0,75 atau tidak dapat dinilai pada main, judge tidak di-retune dari main. Jalur manual harus mampu mencakup seluruh output yang membutuhkan quality score: kapasitas maksimum **1.800 parent / 2.400 slot operasi**, bukan hanya 360 sampel review. Rating manusia yang sudah frozen dapat dipakai kembali dengan provenance. Ukur waktu per child pada pilot, lalu estimasikan `2400 × detik_per_child / 3600` jam, melaporkan juga jumlah scoreable aktual. Waktu dan kapasitas peneliti masih null/belum dikonfirmasi.

## Handoff analisis dan acceptance

Populasi pasangan tetap aturan EVAL-01: seluruh lima repetition pada kedua mode harus scoreable sebelum satu mean kasus dihitung. Daftar included/excluded per pasangan tetap terpisah; family tiga hipotesis tidak diperkecil. Q onboarding tetap null, sehingga primary eligibility/estimand tidak otomatis selesai hanya karena judge tersedia.

Diagnostik paired differences, ties/zeros/symmetry, degenerate data dan sensitivitas dipraregistrasi sebelum main pada EXP-02. Rank-biserial 0,30 tidak otomatis setara paired d_z 0,30. Protokol mencatat usulan mempertahankan d_z sebagai ukuran magnitude bersama dan rank-biserial sebagai diagnostik ketika Wilcoxon digunakan; peneliti belum menyetujuinya. Bila belum diputuskan, gate analisis dan klaim efektivitas keseluruhan tetap NE. Tidak ada implementasi uji hipotesis/effect equivalence dalam task instrumen ini.

| Acceptance EVAL-02 | Status |
| --- | --- |
| Rubric, prompt/schema, template manusia dan alat ICC | Tersedia dan diuji; rubric/metode masih kandidat |
| Sampling 36×10 dan kegagalan tidak diganti | Algoritme tersedia; DS-02 belum tersedia |
| Judge model/parameter/prompt/rubric final dikunci | Codex GPT-6.1 Sol dipilih 5 Desember; adapter ekspor/impor tersedia, kalibrasi/finalisasi masih pending |
| Pilot outputs, rating manusia, ICC aktual | Belum tersedia; ICC aktual null |
| Keputusan ICC/CI, eligibility, analysis/effect equivalence | Pending peneliti/EXP-02 |
| ICC ≥0,75 atau manual fallback dengan kapasitas memadai | Belum dapat dinilai |
| Checklist task selesai / main freeze | Belum terpenuhi; EVAL-02 tetap `[ ]` |

Verifikasi aktual: 12 test EVAL-02 dan `npm run check` lulus dengan 937 test unit, checks dan build pada Node 24.22.1. Pin proyek 24.22.3 belum diuji pada sesi ini. Bukti teknis dan command aktual dicatat pada [verification](EVAL-02-verification.json) serta [checks](EVAL-02-checks.json). Verifikasi instrumen tidak menyatakan kalibrasi akhir, validasi manusia, kesiapan pilot berbayar atau hasil eksperimen.
