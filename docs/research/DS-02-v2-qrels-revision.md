# DS-02: revisi qrels pada 17 kartu v2

Pembaruan acceptance 14 Desember 2026: **DS-02 DONE**, seluruh 120 kasus APPROVED dan persetujuan family serta kuota/desain ekstrem telah dicatat. [Laporan penutupan](DS-02-closure.md) menjadi acuan status terbaru. Status PENDING dan uraian di bawah merupakan riwayat sebelum acceptance; dataset belum freeze dan main belum dijalankan.

Tanggal: 14 Desember 2026. Status: **IN_PROGRESS; 103 kasus APPROVED dan 17 PENDING review ulang qrels**.

Revisi ini menindaklanjuti 17 keputusan NEEDS_REVISION pada review ADR v2. Scope mencakup gain, alasan relevansi, kartu review dan binding dataset. Dependensinya adalah DS-01, snapshot DATA-01 v3 dan universe chunk `uc-02-rubric-v3` yang sudah tersedia. [Indeks review](../../research/datasets/ds-02-v2/REVIEW.md) menyediakan tautan ke 17 kartu yang berubah.

## Perubahan gain

Sebanyak **47 koreksi eksplisit ADR** diterapkan: 43 judgment naik dari gain 0 menjadi 1 dan empat turun dari 1 menjadi 0. Audit terhadap teks sumber setara menambahkan **28 usulan koreksi gain 0 menjadi 1**. Total 75 judgment berubah pada 17 kasus. Rincian per sumber, operasi, alasan, asal koreksi dan checksum konten tersedia pada [qrels-revision.json](../../research/datasets/ds-02-v2/qrels-revision.json).

| Kelompok kasus | Perbaikan |
| --- | --- |
| main-001 | Aturan modifier yang juga membandingkan predikat dan melarang sisipan な/の menjadi evidence pendukung. |
| main-005 | Definisi, aturan dan contoh てください mendukung pembedaan permintaan tindakan dari permintaan izin. |
| main-021/071/072/093 | Definisi まだ dengan predikat negatif mendukung makna belum. Aturan, definisi dan contoh もう pada main-072 juga membantu mendiagnosis jawaban yang membalik belum menjadi sudah. |
| main-027 | Paragraf, definisi, struktur dan contoh jumlah + も menjadi pembanding terhadap tafsir kelimpahan yang keliru pada しか〜ない. |
| main-029 | Definisi, struktur dan contoh づらい mendukung makna kesulitan yang overlap dengan にくい, tanpa mengganti target latihan. |
| main-038/080/110 | Kosakata, paragraf dan contoh 後で mendukung makna nanti/sesudahnya. Aturan lengkap sambungan verba tetap dibutuhkan. |
| main-043/044/063 | Kosakata 静か, 便利 dan 貰う mendukung makna kata yang benar-benar ada pada jawaban; contoh 便利 juga menjadi pendukung leksikal. |
| main-046/047 | Evidence ことができる dan bentuk potensial mendukung penerimaan konstruksi ekuivalen yang dipakai dalam jawaban aktual. |
| main-117 | Empat contoh gerak fisik menjadi gain 0 hanya pada normalize, karena note membatasi kebutuhan pada perubahan temporal. Gain recommend tetap 1 berdasarkan snapshot independennya. |

Sebanyak 26 dari 28 koreksi tambahan mendapat review AI terpisah atas kutipan yang disediakan; dua lainnya, contoh 便利 dan contoh もう, diperiksa oleh agent utama terhadap teks snapshot. Review AI ini membantu pemeriksaan konten dan tidak menggantikan approval peneliti. Seluruh koreksi tambahan ditandai `AI_ASSISTED_EQUIVALENT_SOURCE_AUDIT`.

Universe sumber, filter, corpus dan jumlah judgment tetap. Distribusi terbaru:

| Gain | Sebelum | Sesudah |
| --- | ---: | ---: |
| 2 | 418 | 418 |
| 1 | 2.333 | 2.400 |
| 0 | 3.596 | 3.529 |
| Total | 6.347 | 6.347 |

## Histori dan review ulang

Review yang diberikan pengguna disimpan **byte-identik** pada [qrels-review-before-revision.json](../../research/datasets/ds-02-v2/qrels-review-before-revision.json), SHA-256 `bd81cc88e633f89466fe7b990c00ba6e21b6c6f68c2a545db026bce762951d85`. Manifest dan bukti verifikasi sebelumnya disimpan pada `qrels-manifest-before-revision.json` dan `qrels-verification-before-revision.json` di direktori dataset.

Revisi tetap berada pada kandidat `ds-02-v2`, dengan subrevisi `v2-qrels-r1` serta binding kasus/dataset yang baru. Seluruh 103 kasus yang telah APPROVED beserta anotasi review-nya tetap identik. Pada 17 kasus yang berubah, status dikembalikan menjadi PENDING dan qrels_approved tetap false. Approval ground truth dan split diteruskan karena input, reference, assessment, label route/complexity dan konten split tetap identik. Reviewer/tanggal review ulang belum diisi; catatan ADR lama tetap tersedia dan diberi penanda bahwa ia merujuk kandidat sebelum revisi.

Komposisi 120 kasus/160 operasi, kuota, seed/ID/repetition sampling 360 parent/480 child dan parameter pilot tetap. Hanya hash dataset pada rencana sampling yang diperbarui. Keputusan family serta kuota/desain ekstrem masih pending. Metrik retrieval final tetap ditahan; DS-02 belum ditutup dan penelitian belum freeze.

## Verifikasi

`npm run ds02:v2:test` menguji koreksi, pelestarian approval/input/reference, pemisahan normalize/recommend, penolakan binding stale, sumber di luar locale, gain konflik/duplikat dan perubahan terhadap kasus yang telah disetujui. `npm run ds02:v2:check` merekonstruksi authoring awal lalu menerapkan koreksi dari arsip review, mencocokkan seluruh dataset/kartu/binding dan menjalankan 2.400 validasi input internal/HTTP.

Hasil aktual dicatat pada [bukti verifikasi revisi](DS-02-v2-qrels-verification.json) dan [verification.json](../../research/datasets/ds-02-v2/verification.json). Batas historis checker v1 pada laporan authoring awal tetap berlaku; verifikasi ini tidak mengubah artefak v1.

Audit binding sebelum pembaruan menemukan lima hash tooling v2 yang sudah stale: `revision.mjs`, `audit.mjs`, `build.mjs`, `verify.mjs` dan `dataset.test.mjs`. Pada awal task kelima berkas bersih dan identik dengan Git HEAD; perbedaan hash berasal dari manifest sebelumnya. Hash lama dan hash aktual sebelum task dicatat pada [qrels-pre-revision-binding-drift.json](../../research/datasets/ds-02-v2/qrels-pre-revision-binding-drift.json). Manifest lama dipertahankan utuh, sedangkan subrevisi baru mengikat input/tooling aktual dan membuktikan rekonstruksi dataset dari review. Ini tidak menulis ulang klaim verifikasi historis.

Sumber silabus yang diperlukan tersedia pada snapshot immutable yang terikat checksum. Kredensial dan database live tidak diakses. Revisi ini tidak menjalankan inference berbayar, main experiment, indexing, tuning atau perubahan runtime.
