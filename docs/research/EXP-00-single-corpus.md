# EXP-00 — Corpus evaluasi tunggal untuk pilot

Tanggal: 9 Desember 2026. Pengguna memilih pilihan kedua, yaitu memakai `uc-02-rubric-v3` untuk seluruh operasi pada satu instance service. [Keputusan dan batas persetujuan](../../research/datasets/ds-01-v3/corpus-decision.json) mencatat instruksi asli, binding sebelum/sesudah dan bagian yang dipertahankan. Pilihan konfigurasi ini tidak memberi izin paid pilot atau deployment.

## Perubahan dan persetujuan

Dataset aktif menjadi [DS-01 v3](../../research/datasets/ds-01-v3/manifest.json). Dari 32 operasi kasus, 24 binding generate/normalize/recommend dipindahkan dari corpus silabus ke corpus evaluasi; delapan evaluate sudah memakai corpus tersebut. Semua 24 case ID/family, payload domain/profil, label kompleksitas/route/outcome, reference, qrels serta rubric identik dengan v2. Pilot tetap 72 parent dan 96 slot dengan satu repetition pada tiga mode. Dataset utama tetap 120 kasus × lima repetition × tiga mode dan belum tersedia.

Review ADR atas isi kasus disalin byte-identik ke v3. Record tersebut tetap merekam waktu/penilai review sebelumnya; penerusan berlaku untuk konten yang tidak berubah. Keputusan pengguna saat ini menyetujui perubahan corpus binding. Tidak ada klaim review manusia independen baru, qrels final, kualitas judge atau ICC aktual.

DS-01 v2 tidak diubah. Snapshot [protocol sebelum amendemen](../../research/experiments/exp-00-v1/prior-ds01-v2/eval02-protocol.json), pilot plan dan manifest EVAL sebelumnya disimpan terpisah. Protocol aktif mencatat corpusBindingAmendment dan SHA-256 keputusan, serta mengikat dataset/review/pilot-plan terbaru. Original statement dan hash proposal persetujuan instrumen dipertahankan sebagai bukti historis. Rubric/prompt/schema judge, model Codex, seed, ICC/CI, sampling, applicability, metrik dan aturan failure tidak berubah.

## Corpus dan retrieval

Collection `kotoba_uc02_full_20261129_v3` sudah memuat 394 point. Mapping v3 memproyeksikan 392 chunk silabus pada corpus itu dan dua guidance resmi secara terpisah. Seluruh pasangan content checksum/source IDs silabus sama dengan projection silabus sebelumnya; source universe tetap 2.986 dokumen dan provisional qrels tidak diubah. Dua guidance bukan answer key evaluasi penelitian dan tetap dikeluarkan dari denominator retrieval silabus.

Filter runtime yang sudah ada mengecualikan RUBRIC pada generate/normalize/recommend. Evaluate memakai scope khusus untuk silabus dan guidance locale/policy. Task ini tidak mengubah filter, prompt, model, threshold atau kebijakan retry dan tidak menulis index. Kesetaraan teks tidak membuktikan hasil ANN/ranking, route atau kualitas provider identik; pemeriksaan keluaran aktual tetap bagian pilot berizin.

## Binding dan pengoperasian

Tooling DS/EVAL/EXP membaca DS-01 v3. Exporter, paket judge dan CLI ICC memakai datasetRoot aktif untuk menghindari hash dataset lama. Manifest EVAL-01/EVAL-02 diperbarui berdasarkan urutan dependensi, tanpa mengubah formula atau rubric. Contoh ICC dan packet sintetis diikat ke hash v3, sedangkan versi sebelumnya diarsipkan. Test CLI memeriksa berkas report JSON yang dihasilkan, termasuk provenance dan status kalibrasi; stdout bukan pengganti artefak hasil. Paket/rating yang terikat hash v2 harus tetap diproses dengan checkout/binding lama; buat bundle baru untuk v3 dan jangan mencampur cohort atau resume checkpoint lama dengan konfigurasi baru.

Contoh [opsi plan](../../research/experiments/exp-00-v1/plan-options.example.json) sekarang mempunyai satu baseUrl dan tidak memerlukan corpusTargets. Operator masih perlu mencatat hash konfigurasi efektif server, memasangkan API_CORPUS_VERSION/index/bundle evaluasi yang benar, dan menyelesaikan REVIEW-01A serta scope/budget sebelum paid run. Nilai config hash contoh tetap null sehingga contoh tidak langsung dapat menjalankan OBSERVED_OUTPUTS.

Plan offline v3 berada di `artifacts/exp-00/offline-single-corpus-20261209/`. Ia tidak memiliki approval atau dispatch. Plan/bukti awal EXP-00 tidak ditimpa; plan lama terikat DS-01 v2 dan source saat itu. Tidak ada deployment, perubahan environment produksi, pembelian kredit atau panggilan inference berbayar.

## Verifikasi

[Bukti amendemen](EXP-00-single-corpus-verification.json) memuat checksum serta hasil command terbaru. Test membandingkan seluruh isi v3 dengan v2 setelah menormalkan hanya versi dan corpus binding, memeriksa mapping/isi/review yang dipertahankan, menolak drift corpus dan label leakage, serta menjalankan 96 slot melalui satu konfigurasi API fixture tanpa SNAPSHOT_MISMATCH. Harness menguji checkpoint/resume dan impor EVAL-02; perbandingan ini memakai provider fixture dan tidak mengklaim kualitas semantik.

Suite akhir lulus 972/972 test dengan concurrency empat. Dua subprocess pada pemanggilan awal mengalami timeout saat checks lain berjalan bersamaan; log awal dipertahankan dan seluruh suite diulang. DS-01 lulus 12 test tooling; checks EVAL/EXP, typecheck, lint, format source, boundary, kontrak dan build juga lulus. `npm run check` berhenti pada format berkas ignored Modernize yang sudah ada. Plan baru diverifikasi ulang terhadap binding terkini, dengan nol dispatch.

Gate qrels final, EVAL-02B/ICC, identitas/revision provider dan main freeze tetap berlaku. Masalah format global Modernize yang telah dicatat sebelumnya berada di luar scope amendemen ini.
