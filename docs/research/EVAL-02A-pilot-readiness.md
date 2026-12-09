# EVAL-02A — Persetujuan instrumen untuk pilot

Amendemen 9 Desember 2026: [pilihan corpus tunggal](EXP-00-single-corpus.md) mengaktifkan DS-01 v3 dengan `uc-02-rubric-v3` untuk seluruh operasi. Isi kasus/review/instrumen tetap; binding versi diperbarui dengan keputusan pengguna terpisah. Catatan di bawah mempertahankan bukti tahap sebelumnya.


Tanggal: 9 Desember 2026. Status: **EVAL-02A selesai**; instrumen disetujui peneliti dan pemeriksaan terkait lulus. Task ini memakai DS-01 dan EVAL-01. Output pilot, rating kualitas dan ICC aktual tetap menjadi pekerjaan EVAL-02B setelah EXP-00/EXP-01.

Pengguna menyatakan: “Saya menyetujui konfigurasi instrumen untuk pilot yang sudah didefinisikan di protocol.json”. [Protokol](../../research/evaluation/eval-02-v1/protocol.json) mencatat keputusan tersebut, identitas ADR sesuai catatan review, tanggal, hash proposal sebelum persetujuan serta binding versi instrumen yang diterima. Persetujuan 24 kasus pada [review DS-01](../../research/datasets/ds-01-v2/review.json) dipertahankan tanpa mengubah keputusan, identitas, waktu atau notes per kasus. `pilot.json` tidak diubah. Field `evaluation.human_review` yang tertanam tetap menjadi snapshot authoring; catatan review peneliti terkini berada di `review.json`.

## Konfigurasi yang disetujui

| Instrumen | Ketetapan untuk pilot |
| --- | --- |
| Rubric, prompt dan schema | Tujuh komponen; anchor non-faithfulness 0/0,5/1; faithfulness dari inventaris seluruh klaim yang dapat dinilai terhadap evidence aktual. Reference correctness dipisahkan dari supplied evidence. |
| Judge | Codex GPT-6.1 Sol, reasoning medium, sesi baru per paket tanpa tools, konteks repository atau skor manusia; ekspor dan impor JSON manual. |
| Jadwal pilot | 24 kasus × tiga mode × satu repetition: 72 parent dan 96 slot operasi. Seed serta urutan rencana yang ada dipertahankan. |
| ICC | Two-way mixed, absolute agreement, single measurement, ICC(A,1). Ambang point estimate 0,75; nilai negatif dipertahankan dan kasus degenerat menjadi NE. |
| CI | 95%, 10.000 bootstrap cluster kasus terstratifikasi use case × complexity, percentile type 7. Bila ada bootstrap tidak terdefinisi, CI ditahan dan count dilaporkan. |
| Review main | Rencana 20%: 360 parent / 480 slot operasi, 36 strata × 10; repetition berpasangan antar mode, selected failure tidak diganti. Dataset utama dan audit family tetap DS-02. |
| Applicability/accounting | Normalize difficulty N/A; Q onboarding null tanpa reweight. Missing/failure bukan semantic zero. Usage, biaya dan revision yang tidak teramati tetap null. |

## Prosedur manusia dan Codex

Jika ADR juga mengoperasikan Codex, rating manusia diselesaikan sebelum membuka sesi judge. Isi claim inventory, tujuh rating beserta rationale dan notes pada paket anonim. Setelah pemeriksaan kelengkapan, isi `humanRaterId` dan `frozenAt`, simpan salinan final terpisah, lalu catat SHA-256, waktu dan lokasi arsip. Pertahankan versi sebelum/sesudah jika ditemukan koreksi; jangan menimpa rating yang sudah dikunci setelah melihat judge.

Penguncian rating masih berupa prosedur operator, bukan fitur seal/import otomatis. Operator lain dapat menjalankan judge lebih dahulu jika hasilnya tidak diperlihatkan kepada penilai manusia. Attestasi blinding tetap diperlukan. Penilai tidak membuka mapping privat selama scoring; identitas mode tidak ditampilkan dalam lembar manusia, meskipun gaya/evidence dapat mengungkap perlakuan secara tidak langsung.

Gunakan [panduan ekspor/impor](EVAL-02-judge-adapter.md) setelah output/transcript aktual tersedia. Paket sintetis hanya membuktikan perilaku tooling. `eval02:prepare` membuat template kosong; `eval02:packets` membentuk paket dengan output. Persetujuan instrumen diteruskan ke summary tooling, sementara rating/ICC aktual tetap kosong dan `finalCalibrationApproved=false`.

## Batas persetujuan dan verifikasi

Persetujuan ini menyelesaikan keputusan instrumen EVAL-02A. Persetujuan ini tidak menjalankan inference, menetapkan budget, mengonfirmasi served revision, atau membekukan eksperimen utama. Kapasitas manual fallback diukur dari pilot. Keputusan analisis pada `analysisHandoff` tetap pending untuk EXP-02. Qrels tetap provisional; approval kasus tidak dikonversi otomatis menjadi adjudikasi relevansi final atau mengubah unjudged menjadi gain nol.

[Audit binding](EVAL-02A-binding-20261209.json) mencatat checksum lama, baseline committed dan checksum baru pada manifest DS-01, EVAL-01 dan EVAL-02. Drift tooling dari commit Codex manual diaudit dan diuji ulang. Bukti historis 30 November/5 Desember tidak ditulis ulang. Bundle dan template lama terikat konfigurasi lama; buat direktori baru setelah persetujuan ini.

[Bukti verifikasi instrumen](EVAL-02A-verification-20261209.json) dan [hasil pemeriksaan](EVAL-02A-checks-20261209.json) membedakan persetujuan pilot dari kalibrasi judge. EVAL-02B dan task induk EVAL-02 tetap terbuka. EXP-00 serta REVIEW-01A harus siap sebelum pilot EXP-01 dijalankan dalam scope/budget tersendiri.

Pemeriksaan dataset, EVAL-01/EVAL-02, kontrak, boundary, typecheck dan lint lulus. Seluruh 960 unit test, format berkas source yang diubah dan build lulus. `npm run check` keseluruhan berhenti pada format berkas runtime Modernize yang diabaikan Git (`.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`); berkas di luar scope tersebut tidak diubah. Hasil ini tidak diklaim sebagai full project check yang seluruhnya hijau. Runtime verifikasi Node 24.22.1/npm 11.19.1; pin Node 24.22.3 belum diuji.
