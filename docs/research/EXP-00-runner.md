# EXP-00 — Runner eksperimen dan ekspor pesan generator

Tanggal: 9 Desember 2026. Dependensi: OBS-02, DS-01, EVAL-01 dan API-01. Task ini menyediakan tooling sebelum REVIEW-01A dan pilot EXP-01. Pengujian memakai input DS-01 dengan provider fixture; hasilnya bukan hasil pilot atau kalibrasi judge.

## Perilaku yang tersedia

`tools/exp-00` menyediakan `plan`, `run`, `resume` dan `export`. Planner pilot memverifikasi dataset serta persetujuan instrumen EVAL-02A, lalu menyusun 24 kasus × tiga mode × satu repetition: 72 parent dan 96 slot operasi. Normalize/recommend tetap dua child dalam satu parent onboarding. Request UUID stabil per run/slot; execution dan trace UUID tetap dibuat oleh registry saat admission, terpisah dari repetition dan request ID.

Seed pilot tetap `eval-02-v1-pilot-proposed-20261130`. SHA-256 seed/case mengurutkan kasus; enam permutasi mode digunakan bergiliran. Masing-masing permutasi muncul empat kali dan setiap mode menempati tiap posisi delapan kali. Seed sampling EVAL-02 tidak diubah; urutan eksekusi terpisah dari mapping anonim penilai. Label kompleksitas dipakai untuk pemeriksaan kuota scheduler, bukan sebagai input service/router/generator.

Scheduler murni juga memverifikasi 120 kasus × lima repetition × tiga mode pada fixture: 1.800 parent/2.400 operasi, tanpa duplikat. CLI plan/export saat ini mengikat pilot DS-01 dan format impor EVAL-02A yang mempunyai satu repetition. Dataset utama DS-02 dan freeze EXP-02 belum tersedia; fixture utama tidak memberikan izin atau manifest siap jalan untuk eksperimen utama.

`plan.json` dan `manifest.json` dipublikasikan immutable memakai temporary file, fsync dan exclusive link. Plan mengikat dataset, review, schema, evaluator, source runtime/tooling, index manifests dan dependency lock lewat SHA-256. Load membangun ulang plan dari sumber terikat untuk mendeteksi perubahan, extra field, identitas atau jadwal yang dimanipulasi. Sumber/policy berbeda memerlukan plan baru; gunakan checkout dan artefak versi run ketika melakukan ekspor historis. Manifest runner bukan pengganti protokol freeze: served revision dan metadata remote yang belum terbukti tetap unknown.

Kontrol run adalah concurrency satu, tanpa warmup, tanpa response/query cache dan tanpa retry HTTP. Provider cache tetap dikelola provider dan diamati melalui usage; ini tidak mengklaim cache provider nonaktif. Retry provider/schema tetap milik ADP-03 dan seluruh attempt masuk ledger OBS-02. Normalize tidak mengubah input recommend yang sudah ditetapkan DS-01.

## Checkpoint, crash dan resume

Sebelum dispatch pertama, runner menyimpan request internal lengkap pada `started/<requestId>.json`, termasuk deadline yang baru dibuat, payload dan binding plan. Respons HTTP/status serta durasi monotonic lokal disimpan pada `completed/<requestId>.json`. Durasi mencakup pengiriman HTTP, antrean/network dan pembacaan respons yang teramati. Parent memakai jumlah durasi HTTP child; jeda antar-child tidak ditambahkan. Durasi yang hilang akibat crash tetap null pada proyeksi operasional.

Resume hanya mengirim slot yang belum mempunyai checkpoint started. Slot started tanpa respons, disconnect atau respons malformed dipertahankan sebagai UNKNOWN; runner berhenti setelah transport unknown dan tidak mengganti ID/deadline untuk mencoba ulang. Slot lain yang belum dimulai dapat diteruskan dalam budget run yang sama. Checkpoint rusak atau berubah ditolak. Export dapat menemukan terminal/response yang sudah tersimpan di registry sesudah respons HTTP hilang, tanpa POST ulang.

`runner.lock` mencegah dua runner menulis direktori yang sama. Bila proses mati saat lock masih ada, operator harus membaca host/PID, membuktikan proses telah berhenti pada host yang sama, mengarsipkan lock dan memulihkan lock sebelum resume. Jangan menghapus lock writer hidup atau mengganti identitas run. Lock registry dan recovery OBS-01 tetap berlaku; ekspor CLI memerlukan service berhenti dan akses eksklusif ke ledger. Export tidak menjalankan `reconcile()` atau menulis terminal UNKNOWN baru.

## Pesan generator dan ekspor

Composition produksi menyimpan pesan mentah hanya untuk request dengan korelasi experiment. Hook adapter OpenAI menulis instructions, input JSON, model, schema dan SHA-256 per execution/attempt sebelum fetch. Setiap retry memperoleh attempt ID sendiri, sama dengan event accounting. Kegagalan penyimpanan mencegah dispatch; deadline diperiksa lagi sebelum fetch. Kapasitas adapter tetap direservasi selama penulisan. Raw input tidak dimasukkan ke trace yang telah melalui redaction.

Sidecar `generator-inputs/<executionId>/<attemptId>.json` bersifat privat. Transcript yang baru disiapkan tidak membuktikan remote inference telah terjadi. Export mengaitkannya dengan attempt generator terakhir yang berhasil pada terminal sukses. Pesan/evidence tidak direkonstruksi dari qrels, reference, output atau template prompt. Ledger lama tanpa transcript tidak memperoleh pesan buatan; ekspor menandai kekurangan transcript dan menahan semantic packet. Keberhasilan runtime yang sudah terbukti schema/domain tetap sukses pada arsip dan reliabilitas; slot impor EVAL-02 yang tidak mempunyai transcript diberi UNKNOWN dengan reason pada reconciliation. `counts` memuat outcome runtime dan `packetCounts` memuat ketersediaan paket penilaian, sehingga kekurangan bukti tidak diubah menjadi kegagalan provider.

Ekspor mempertahankan setiap slot, input/output, response HTTP, terminal/trace integrity, pesan semua attempt, raw event, retrieval projection serta accounting. Input `eval02-input.json` langsung sesuai schema `eval-02-output-import-v1`; non-success tidak membawa domain output/transcript ke paket penilai. Detail kegagalan tetap ada di arsip runtime. Expected rejection hanya diklasifikasikan jika kode aktual sesuai expectation DS-01 dan durable rejection sebelum admission tersedia; hash bukti tanpa model call disertakan pada accounting parent.

Accounting menggunakan raw attempts sekali, mempertahankan unknown/null, known subtotal serta biaya indexing/judge/warmup yang terpisah. Export memerlukan ledger khusus run agar resource hosting tidak dialokasikan ulang diam-diam. Beberapa ledger dapat digabungkan; execution, attempt dan resource duplikat ditolak. Resource inventory tetap belum dinyatakan lengkap oleh exporter. Hash file ekspor tersimpan pada manifest; ekspor baru tidak menimpa direktori lama atau rating manusia.

## Corpus pilot dan konfigurasi target

Pengguna memilih corpus evaluasi tunggal pada 9 Desember 2026. [DS-01 v3 dan amendemen binding](EXP-00-single-corpus.md) memakai `uc-02-rubric-v3` untuk generate/evaluate/normalize/recommend pada satu target service. Collection evaluasi existing memuat 392 chunk silabus dan dua guidance resmi. Filter operasi biasa mengecualikan RUBRIC; evaluate memakai guidance resmi melalui scope khusus. Label/reference/qrels tidak masuk corpus atau runtime input.

DS-01 v2 sebelumnya memakai dua corpus sehingga satu instance API menolak sebagian operasi dengan SNAPSHOT_MISMATCH. Dataset tersebut dan snapshot binding EVAL sebelumnya tetap menjadi riwayat. Isi kasus, review dan rubric yang identik diteruskan; pemilihan corpus tidak mengesahkan qrels final atau kalibrasi judge.

Contoh plan sekarang memakai satu baseUrl tanpa corpusTargets. Config hash aktual tetap diperlukan untuk OBSERVED_OUTPUTS. Mapping corpusTargets dan gabungan ledger tetap didukung untuk konfigurasi eksplisit lain; keduanya tidak diperlukan oleh cohort DS-01 v3. Hash config adalah attestasi operator, bukan pemeriksaan jarak jauh atas image, provider atau served revision. REVIEW-01A tetap memeriksa konfigurasi pembanding sebelum paid pilot.

## Pemakaian

Plan offline awal DS-01 v2 tetap di `artifacts/exp-00/offline-20261209/`. Plan DS-01 v3 dibuat terpisah di `artifacts/exp-00/offline-single-corpus-20261209/`, tanpa approval atau dispatch. Keduanya diabaikan Git; jangan resume run v2 dengan konfigurasi/binding v3.

Contoh opsi ada pada [plan-options.example.json](../../research/experiments/exp-00-v1/plan-options.example.json). Nilai config hash null sengaja membuat contoh belum siap untuk run berbayar. Ganti run ID, waktu dan target sesuai scope. Jalankan dari root dengan Node LTS/npm yang ditetapkan proyek.

```bash
npm run exp:plan -- artifacts/exp-00/pilot-run options.json
npm run exp:verify
npm run exp:test
```

Periksa manifest dan seluruh target dahulu. Approval berisi plan SHA-256 yang persis cocok, penanggung jawab/waktu, scope 24 kasus × tiga mode × satu repetition dan batas total dispatch 1–96. Approval bukan hasil otomatis dari persetujuan instrumen EVAL-02A. [Contoh approval](../../research/experiments/exp-00-v1/approval.example.json) bukan persetujuan aktual.

```bash
npm run exp:run -- artifacts/exp-00/pilot-run approved-scope.json --execute
npm run exp:resume -- artifacts/exp-00/pilot-run approved-scope.json --execute
npm run exp:export -- artifacts/exp-00/pilot-run /path/to/stopped-ledger artifacts/exp-00/new-export
npm run eval02:packets -- artifacts/exp-00/new-export/eval02-input.json artifacts/eval-02/new-review-bundle
```

Untuk dua ledger, argumen ekspor kedua dapat berupa berkas JSON berisi array path ledger yang berbeda. Token hanya dibaca dari `API_SERVICE_TOKEN` proses dan tidak ditulis ke checkpoint/manifest. Kedua target HTTP memakai credential proses yang sama. Run/resume menyimpan approval immutable; mengubah budget/approval di tengah run ditolak. Buat keputusan versi baru di luar runner bila scope perlu berubah.

Budget yang ditegakkan runner adalah jumlah dispatch terjadwal, bukan ceiling uang atau batas seluruh provider attempt. Semua retry mengikuti call cap server yang diikat pada hash konfigurasi. Approval wajib menyatakan penerimaan biaya unknown dan `financialCeilingUsd: null`; runner tidak mengklaim dapat menghentikan billing remote pada jumlah dolar tertentu. Tidak ada approval, token atau request paid yang dibuat oleh EXP-00.

## Verifikasi dan batas

[Bukti verifikasi awal](EXP-00-verification.json) mencatat snapshot sebelum perubahan corpus. [Verifikasi corpus tunggal](EXP-00-single-corpus-verification.json) mencatat binding DS-01 v3 dan checks terbaru; bukti lama tidak ditulis ulang. Fixture HTTP melintasi mapper/controller API-01, checkpoint, registry, generator baseline dan importer paket EVAL-02A. Provider/routing failure pada fixture sengaja dibuat; ini bukan bukti kualitas semantik atau readiness provider/Qdrant produksi. Scheduler utama memakai kasus sintetis. Audit [binding EVAL-02](EXP-00-binding-audit.json) memisahkan pembaruan config tooling dari satu hash test kalibrasi yang sudah stale pada HEAD sebelum EXP-00. Pada snapshot awal tersebut source test tidak diubah. Amendemen corpus berikutnya memperbarui path dataset, fixture binding serta pemeriksaan artefak CLI dan menambahkan test bahwa konfigurasi instrumen tetap sama.

Test mencakup pesan sebelum dispatch, failure penyimpanan, retry identity, integritas hash, composition produksi, rejection, failure/timeout/UNKNOWN, budget, resume, duplikasi dan konfigurasi target.

EXP-01, EVAL-02B, REVIEW-01A dan freeze tetap terpisah. Perubahan dataset hanya pada versi/corpus binding dan proyeksi mapping; label/reference tetap. Tidak ada inference berbayar, mutasi index, deployment atau penulisan TA. Berkas TA dan catatan thesis pengguna dipertahankan.

Verifikasi menggunakan Node 24.22.1/npm 11.19.1; pin Node 24.22.3 belum diuji pada sesi ini. Snapshot verifikasi awal mencatat 971 unit test lulus, termasuk 11 test EXP-00; jumlah dan hasil setelah amendemen tercatat pada bukti corpus tunggal. Typecheck, lint, format source, boundary, kontrak dan build lulus. `npm run check` keseluruhan tetap berhenti pada format `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`, berkas ignored yang sudah bermasalah pada EVAL-02A dan tidak diubah oleh task ini. Suite unit dijalankan terpisah dengan izin server HTTP loopback fixture. Log percobaan adapter pada sandbox yang menolak listen lokal dipertahankan terpisah; hasil final suite memakai loopback yang diizinkan.
