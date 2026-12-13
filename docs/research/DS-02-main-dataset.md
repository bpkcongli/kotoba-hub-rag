# DS-02 — Kandidat dataset utama v1

Pembaruan 14 Desember 2026: ADR menandai seluruh 120 kasus v1 NEEDS_REVISION. [Kandidat revisi v2](DS-02-v2-revision.md) dan [120 kartu baru](../../research/datasets/ds-02-v2/REVIEW.md) menanggapi review tersebut. V1 dan review pengguna dipertahankan sebagai riwayat. Status dan hasil di bawah adalah snapshot penyiapan v1, bukan status review terbaru; DS-02 tetap IN_PROGRESS.

Tanggal: 13 Desember 2026. Status: **IN_PROGRESS, kandidat lengkap untuk review peneliti**. DS-01 v4 telah disetujui untuk isi kasus pilot. DS-02 menghasilkan 120 kasus utama dan audit offline; persetujuan seluruh ground truth, relevansi evidence dan independensi semantik lintas split masih diperlukan sebelum task ditutup. Penelitian belum freeze.

## Scope dan artefak

Pengerjaan mengikuti PRD §6–7, arsitektur, [RES-01 §3–5](RES-01-protocol.md), amendemen DENSE dan draf TA §3.4.1/3.8/3.10. Dependensi dataset adalah DS-01; corpus aktual memakai DATA-01 v3 dan seluruh operasi terikat `uc-02-rubric-v3`, sesuai pilot v4. Instrumen penilaian mengikuti EVAL-02 v2 yang telah diterima. Perubahan terbatas pada dataset utama, tooling offline dan dokumentasi terkait.

| Artefak | Fungsi |
| --- | --- |
| [main.json](../../research/datasets/ds-02-v1/main.json) | 120 kasus `main-001` sampai `main-120`, input, provenance, profil dan ground truth kandidat |
| [dataset.schema.json](../../research/datasets/ds-02-v1/dataset.schema.json) | Schema strict dataset utama, memakai kontrak domain/HTTP yang tersedia |
| [profiles.json](../../research/datasets/ds-02-v1/profiles.json) | 120 profil sintetis, tanpa data pribadi; konteks sama dengan input kasus |
| [quota-decision.json](../../research/datasets/ds-02-v1/quota-decision.json) | Keputusan N5/N4 pengguna dan usulan locale/desain ekstrem |
| [manifest.json](../../research/datasets/ds-02-v1/manifest.json) | 156 binding SHA-256 atas dataset, kartu review, seed, sumber, kontrak dan tooling |
| [evidence-map.json](../../research/datasets/ds-02-v1/evidence-map.json) | Mapping source ke 392 chunk silabus dan dua chunk guidance resmi pada corpus pilot |
| [REVIEW.md](../../research/datasets/ds-02-v1/REVIEW.md) | Indeks seluruh 120 kartu input, reference, route dan teks kandidat qrels |
| [review.json](../../research/datasets/ds-02-v1/review.json) | Workspace keputusan peneliti per kasus, terikat hash konten kasus |
| [human-review-plan.json](../../research/datasets/ds-02-v1/human-review-plan.json) | Kandidat sampling 20% keluaran main dengan ID DS-02 aktual |
| [verification.json](../../research/datasets/ds-02-v1/verification.json) | Hasil quota/contract/split, kandidat overlap dan kelompok family |
| [Bukti pemeriksaan](DS-02-verification.json) | Command, hasil test dan lingkungan verifikasi |

Seed authoring tersimpan pada `tools/ds-02/{practice,evaluation,onboarding}-seeds.json`; builder, pemeriksa dan test berada pada direktori yang sama. Ini materi berbantuan AI yang memerlukan validasi peneliti. Tidak ada klaim validasi ahli atau manusia independen dari authoring/review AI.

## Komposisi dan unit

| Use case | SIMPLE | COMPLEX | AMBIGUOUS | EXTREME | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| PRACTICE_GENERATION | 10 | 10 | 10 | 10 | 40 |
| ANSWER_EVALUATION | 10 | 10 | 10 | 10 | 40 |
| ONBOARDING | 10 | 10 | 10 | 10 | 40 |
| Total | 30 | 30 | 30 | 30 | 120 |

Pengguna memilih **60 N5 / 60 N4** pada sesi ini. Tiap sel memuat lima N5 dan lima N4. EN/ID diusulkan masing-masing 60 kasus, dengan lima tiap locale per sel dan 30 kasus tiap pasangan level–locale. Persetujuan kuota level tidak ditafsirkan sebagai persetujuan isi kasus atau freeze.

Ada 160 input operasi: 40 generate, 40 evaluate, 40 normalize dan 40 recommend. Onboarding tetap satu parent dengan dua child yang berurutan dan input tetap. Rekomendasi hanya memakai snapshot konteks awal; note maupun keluaran normalize tidak diteruskan sebagai mastery. Profil memakai `BEGINNER` untuk target N5 dan `JLPT_N5` untuk target N4.

Lima pengulangan pada tiga mode tetap menghasilkan **1.800 parent / 2.400 operasi terjadwal**, sebelum retry/deep path. Angka tersebut merupakan rencana, bukan inference yang telah dijalankan. Kandidat primary Q mencakup 80 generate/evaluate; 40 onboarding memiliki Q parent N/A karena difficulty fit normalize N/A, tanpa pembagian ulang bobot. Estimand, applicability dan perlakuan missing final tetap dipraregistrasi pada EXP-02.

## Isi ground truth dan batas desain

Generate memiliki constraint jumlah, tipe, skill, difficulty dan kebutuhan latihan pada `recentMistakes`, beserta kebijakan penilaian kunci yang dihasilkan. Tidak ada satu contoh keluaran yang diwajibkan untuk semua jawaban sah. Evaluate memakai FREE_RESPONSE dengan source EN/ID, contoh jawaban Jepang pada field domain `question.referenceAnswer`, submitted kanji/kana, assessment 60/30/10 dan alasan penilaian. Contoh reference tidak membatasi semua terjemahan yang sah. `normalizedKana` adalah bacaan submitted, termasuk bila submitted salah secara semantik.

Skor evaluate mengikuti policy UC-02 v3: jumlah meaning/grammar/naturalness dibatasi meaning cap dan grammar/naturalness cap, lalu dibandingkan dengan threshold 80. `expected_is_correct=true` berarti lolos ambang penerimaan; jawaban masih dapat memiliki kesalahan bahasa. Contohnya `便利の辞書` mendapat usulan 60/20/5 = 85 meskipun bentuk yang benar `便利な辞書`. Peneliti tetap perlu mengonfirmasi tingkat assessment, bukan hanya aritmetikanya.

Normalize memiliki himpunan klaim positif yang diharapkan; ketidakpastian, hafalan dan klaim historis yang ditarik tidak otomatis menjadi penguasaan. Confidence tidak diwajibkan cocok dengan satu angka exact. Recommend memiliki tuple lesson/skill yang diperbolehkan, prioritas weak skills dan alternatif reinforcement dari katalog. Difficulty pada reference recommend adalah acuan evaluator; DTO recommend tidak diwajibkan memuat alasan tertulis, sesuai instrumen EVAL-02 v2.

Label complexity dan expected route dipisahkan. Ambiguous dapat FAST bila satu interpretasi sah cukup langsung; rekomendasi tidak mewarisi DEEP hanya karena note normalize panjang. Usulan route mencakup 73 FAST dan 87 DEEP pada 160 operasi, dinilai dari kebutuhan kasus. Label ini tidak dipakai memilih parameter router, dan tidak ditentukan melalui inference pada main set.

Desain EXTREME diusulkan sebagai kasus sulit yang **valid secara kontrak**: generate 16–20 soal, catatan onboarding panjang dengan negasi/riwayat dan penilaian multiklausa. Dataset mengharapkan nol rejection, sehingga expected-rejection error floor rencana adalah 0. Ini bukan bukti error rate aktual 0 atau lulus batas reliabilitas. Peneliti perlu menerima cakupan ekstrem ini sebelum freeze; kegagalan aktual tetap masuk denominator dan tidak boleh diganti kasus baru. Kasus invalid/out-of-scope tetap tercakup pada pilot dan test teknis, dengan keterbatasan generalisasi main dicatat.

## Audit split, family dan evidence

Audit dilakukan terhadap **seluruh empat versi DS-01**, agar materi yang pernah dipakai tuning tetap dicadangkan walaupun input pilot kemudian direvisi. Sebanyak 17 lesson katalog pilot tidak dipakai pada katalog main. Tidak ditemukan ID/family lintas split, input semantik terproyeksi yang identik, atau reference Jepang ternormalisasi yang sama. Heuristik trigram karakter dengan Jaccard ≥0,6 pada field/operasi yang sama juga menghasilkan nol kandidat overlap. Heuristik tersebut tidak mendeteksi semua parafrasa, padanan lintas bahasa atau pola yang hanya berganti nama. Struktur tata bahasa dasar yang muncul insidental pada sebuah kalimat tetap perlu ditinjau manusia.

Main memiliki **45 family berdasarkan tuple lesson**, **11 kelompok lesson yang terhubung**, dan nol kelompok child dengan proyeksi semantik identik. Tuple family yang berbeda dapat berbagi lesson. Ukuran kelompok terhubung adalah 22, 27, 5, 21, 24, 3, 5, 3, 3, 3 dan 4 kasus. Daftar ID dan shared skill/lesson tersimpan pada `familyAudit` dalam verification. Kelompok ini merupakan kandidat dependensi, bukan bukti semua kasus di dalamnya adalah duplikasi. Peneliti meninjau apakah item perlu direvisi atau diperlakukan sebagai family/cluster pada analisis; keputusan dan effective sample size harus dijelaskan sebelum freeze. Jumlah 120 ID tidak membuktikan 120 family pedagogis independen.

Konten sumber dibaca dari snapshot immutable DATA-01 v3. Status eligibility berasal dari source inventory audit berikutnya, setelah hash snapshot, inventory dan content checksum dicocokkan. Qrels awal mengusulkan definisi skill sebagai gain 2 dan struktur grammar sebagai gain 1, hanya pada source eligible, terpetakan dan sesuai hard filter level/locale/skill. Ini seleksi awal berbasis metadata, belum adjudikasi relevansi semantik atau jaminan kelengkapan seluruh evidence relevan. Peneliti dapat menemukan evidence lain dan menetapkan gain 0/1/2; perubahan qrels membutuhkan kandidat/binding baru.

Unlisted evidence tetap `UNJUDGED` dengan gain null. Guidance resmi grading terpisah dari denominator retrieval silabus. Status qrels dan mapping yang disalin dari DS-01 bersifat provisional; **metrik retrieval final belum boleh dihitung sebagai hasil tervalidasi**.

## Dua kegiatan review manusia

1. **Review dataset sebelum main:** seluruh 120 ground truth, input, reference Jepang/variasi sah, assessment, complexity/route, qrels dan split/family diperiksa peneliti. Saat ini 0 disetujui dan 120 pending. Persetujuan dicatat pada `review.json` dengan nama reviewer, waktu dan hash kasus. Ini acceptance DS-02.
2. **Review keluaran main sebesar 20%:** kandidat sampling memakai seed existing EVAL-02 dan 120 ID aktual. Terpilih 360 parent/480 slot child dari 1.800/2.400, mencakup 36 strata use case × complexity × mode, masing-masing 10 parent. Satu repetition per kasus dipasangkan sama antar-mode; tiap sel-mode memuat dua kasus untuk setiap repetition 1–5. Failure terpilih tidak diganti. Ini rencana untuk keluaran yang belum ada, tanpa rating atau bukti kapasitas manusia.

`review.json` adalah overlay anotasi yang sengaja dapat berubah tanpa menulis ulang dataset. Kasus dalam `main.json`, kartu dan manifest tetap merekam status awal PENDING. Checker membaca overlay, memeriksa hash setiap kasus, identitas/waktu reviewer dan kelengkapan persetujuan. Approval global memerlukan 120 persetujuan ground truth/qrels/split, persetujuan locale/desain ekstrem, serta keputusan family dengan rationale. Checker mengeluarkan `readyForTaskClosure=false` selama syarat belum lengkap; output pemeriksaan teknis PASS tidak menutup task otomatis.

Jika konten atau label perlu diperbaiki, simpan riwayat kandidat dan terbitkan versi baru dengan binding, kartu, sampling dan review yang sesuai. Jangan mempertahankan persetujuan untuk konten yang berubah. Sign-off final dan status handoff diperbarui setelah review selesai; freeze tetap tugas EXP-02.

## Verifikasi dan handoff

Pemeriksaan offline lulus: schema strict, kuota 12 sel, 120 profil, 160 operasi, skor cap, mapping qrels, audit split dan 2.400 validasi input internal/HTTP untuk seluruh mode/pengulangan. Sebelas test DS-02 memeriksa quota drift/duplikasi, kebocoran label, hard filter evidence, penyamaran reuse pilot, input onboarding tetap, skor, sampling, gate review dan perubahan SHA. Dua belas test regresi DS-01 beserta verifier pilot juga lulus. Hasil pilot verifier yang menyebut main absent adalah cakupan loader DS-01 historis; audit main aktual berada pada verifier DS-02.

Command yang dapat diulang dari root dengan runtime Node proyek:

```bash
npm run ds02:test
npm run ds02:check
```

`ds02:check` bersifat read-only. `ds02:prepare` membuat kandidat pada direktori baru dan menolak overwrite. `node --import tsx tools/ds-02/verify.mjs --write` hanya membuat snapshot verification yang belum ada. Bukti sesi ini menggunakan Node 24.22.1; versi pin 24.22.3 belum tersedia pada mesin ini.

Handoff ke peneliti dimulai dari [indeks review](../../research/datasets/ds-02-v1/REVIEW.md). Setelah seluruh keputusan isi, qrels, split/family dan desain diterima, jalankan checker kembali dan sinkronkan acceptance DS-02. REVIEW-01 kemudian memeriksa kesiapan akhir; EXP-02 mengunci analisis dan manifest. Dataset utama tidak digunakan untuk tuning. Tidak ada panggilan provider, eksperimen main, indexing, mutasi database atau perubahan default runtime/runner pada pengerjaan ini.
