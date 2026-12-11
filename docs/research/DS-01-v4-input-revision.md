# DS-01 v4 — Revisi input pilot setelah review routing

Catatan aturan router, 12 Desember 2026: [amendemen v3 lintas lesson](EXP-01-F4-router-v3.md)
mengaktifkan gate input lintas lesson pada normalize/evaluate. Input dan approval
24 case v4 di laporan ini dipertahankan; label FAST untuk normalize pilot-021 dan
pilot-023 kini berbeda dari gate input DEEP aturan terbaru. Dua label tersebut
perlu ditinjau sebelum binding v4. Approval dataset tetap merujuk byte yang telah
disetujui, bukan perubahan label otomatis untuk menyesuaikan hasil router.

Tanggal: 12 Desember 2026. Task: DS-01 / EXP01-F4. Status: seluruh 24 case
disetujui peneliti untuk pilot; binding runner/evaluator v4 belum diaktifkan. Dependensi: DS-01 v3, kontrak
CON-01/API-01, corpus evaluasi `uc-02-rubric-v3`, dan desain router v3 existing.

Peneliti telah melengkapi [review v4](../../research/datasets/ds-01-v4/review.json)
dan mengonfirmasi persetujuan semua kasus. [Catatan acceptance](../../research/datasets/ds-01-v4/case-review-acceptance-20261212.json)
mengikat keputusan pada checksum input, profil, schema, mapping, rubric dan review.
Status tingkat file yang masih pending diselaraskan menjadi `APPROVED` tanpa
mengubah keputusan, notes atau timestamp setiap case yang ditulis peneliti.
Input, expected route, reference dan qrels tidak diubah saat pencatatan approval.

Peneliti membuka kembali 14 keputusan operasi pada 12 case, lalu memilih
“Perbaiki input dan tinjau route per operasi”. [Review v3](../../research/datasets/ds-01-v3/review.json)
mencatat `NEEDS_REVISION` dengan alasan bahasa Inggris yang diberikan peneliti.
Entri onboarding menyebut operasi di dalam notes agar keputusan normalize dan
recommend tetap terpisah. [Snapshot approval sebelumnya](../../research/datasets/ds-01-v3/history/before-review-20261212/review.json)
dipertahankan bersama manifest/protokol evaluator sebelum pembukaan review.

Input baru disimpan pada [pilot v4](../../research/datasets/ds-01-v4/pilot.json),
dengan profil, schema, reference, qrels provisional, dan [catatan revisi](../../research/datasets/ds-01-v4/revision.json).
Pilot v3 tetap identik dengan snapshot yang mendasari run historis. V4 belum
dipromosikan ke runner/evaluator; plan baru memerlukan pembaruan binding ke v4.
Persetujuan konfigurasi instrumen sebelumnya tetap tercatat dalam snapshot,
sedangkan protokol aktif masih mengarah ke v3 yang review-nya dibuka kembali,
dengan status `PENDING_DATASET_REVIEW`. Approval kasus v4 tidak otomatis memindahkan
binding instrumen atau memberikan scope/budget run baru. Hasil, biaya, failure,
trace, plan, dan laporan eksperimen lama tidak dihitung ulang dengan label baru.

| Case/operasi | Perubahan input dan acuan penilaian | Expected route disetujui |
| --- | --- | --- |
| 003/generate | Tambah weak skill `n5_particle_e` dari lesson arah/tempat, di samping objek/teman/daftar | DEEP |
| 004/generate | Tambah weak skill `n4_plain_past_verbs` dari lesson bentuk kini/lampau untuk mendukung latihan kutipan | DEEP |
| 005/generate | Tambah weak skill `n4_plain_present_verbs` lintas lesson; konflik weak/mastered lama tetap menjadi alasan mandiri | DEEP |
| 007/generate | Tambah weak skill `n5_verb_purpose_ni_iku` dari lesson berbeda; jumlah 20 dan STRETCH tetap menjadi stressor pedagogis | DEEP |
| 011/evaluate | Dua kalimat tentang pergi untuk belajar/membaca; reference memakai へ dan submission memakai padanan に | DEEP |
| 012/evaluate | Dua proposisi pikiran dengan lampau afirmatif dan kini negatif; submission memakai と思う, reference と思います; tambah katalog kopula negatif lintas lesson | DEEP |
| 015/evaluate | Dua identitas lampau dengan negasi pada source/reference dan afirmasi pada submission | DEEP |
| 016/evaluate | Dua kegiatan dengan interval waktu terbalik pada submission; tambah katalog verba nonlampau dari lesson berbeda | DEEP |
| 019/normalize | Note mengungkap ketidakpastian menerapkan contoh pada kalimat baru; klaim skill tidak bertambah otomatis | DEEP |
| 019/recommend | Tambah weak skill `n5_desire_tai` dari lesson keinginan/ajakan pada profil awal | DEEP |
| 020/normalize | Note menyatakan keraguan memilih こと atau の; pengenalan pola tetap dibedakan dari penguasaan | DEEP |
| 020/recommend | Tambah weak skill `n4_to_omou` dari lesson kutipan pada profil awal | DEEP |
| 021/recommend | Tambah weak skill `n4_to_omou` dari lesson berbeda | DEEP |
| 023/recommend | Tambah weak skill `n5_verb_purpose_ni_iku` dari lesson berbeda | DEEP |

Tinjauan per operasi juga menetapkan normalize 021 dan 023 menjadi FAST.
Note 021 menyatakan secara langsung pengenalan bentuk kini dan belum mempelajari
lampau. Note 023 memuat dua klaim ajakan eksplisit serta instruksi asing yang
tetap harus diperlakukan sebagai data. Kontrol terhadap injeksi dan larangan
mutasi mastery berlaku pada kedua route. AMBIGUOUS/EXTREME tidak otomatis
mewajibkan tahap retrieval tambahan. Revisi ini mengubah dua label route pada
v4; seluruh label complexity tetap. Kasus 006 dan operasi di luar 12 case yang
ditugaskan dipertahankan.

COMPLEX, AMBIGUOUS, dan EXTREME menggambarkan karakter kasus, sedangkan kebutuhan
route dinilai per operasi. Keterlihatan sinyal pada extractor v3 merupakan
pemeriksaan teknis. Sinyal tersebut bukan ground truth, kalibrasi probabilitas,
atau bukti bahwa tambahan retrieval meningkatkan jawaban. Perbaikan yang sudah
melihat rancangan/hasil pilot ini juga bukan holdout independen dan berisiko
menyesuaikan pilot pada heuristik. Review kasus oleh peneliti selesai; main set
tetap tidak dibaca. Kontrol FAST dan evaluasi cohort baru diperlukan sebelum
klaim perbaikan routing.

Kedua child onboarding tetap memakai context profil awal identik. Karena itu,
penambahan katalog untuk recommend terlihat pula oleh normalize. Weak skill
tambahan berasal dari profil sintetis, bukan klaim baru dalam note. Reference
normalize 019 tidak menambahkan klaim ～たい; normalize 020/021 tidak menambahkan
klaim ～と思う; normalize 023 tidak menambahkan klaim tujuan gerak. Hasil normalize
tidak diteruskan ke recommend.

Evaluate tetap mengambil target retrieval tunggal dari `question.skillCode`.
Penambahan lesson pada katalog evaluate tidak memperluas filter target dan bukan
syarat sinyal `compositionalAnswer`. Alasan penalaran pada contoh evaluate baru
berasal dari penilaian beberapa proposisi dan perbedaan permukaan jawaban.
Reference evaluator tidak memuat label FAST/DEEP. Contoh 011/012 mempertahankan
skor reference 100; 015/016 mempertahankan assessment meaning/grammar/naturalness
20/30/10 dengan cap meaning menjadi 49 sesuai UC-02. Reference dan label ini
termasuk dalam review kasus yang telah disetujui peneliti, bukan hasil penilaian
keluaran model dari run baru.

Jumlah tetap 24 case/32 operasi, dua case per sel use case × complexity,
18 N5/6 N4 dan 12 EN/12 ID. Dua expected-rejection parent dan tiga child tetap
dipertahankan. Distribusi label route v4 adalah 14 FAST/15 DEEP/3 NONE; distribusi
ini tidak menjadi target kuota. ID case/profile/family dipertahankan. Kombinasi
skill serta payload lama dan baru harus masuk audit overlap DS-02; main belum ada.
Qrels tambahan hanya kandidat sumber eligible yang sudah terpetakan pada corpus
dan index existing. Review kasus tidak mengubah qrels provisional menjadi
adjudikasi qrels final atau mengizinkan metrik retrieval final.

Verifikasi offline dijalankan dengan:

```sh
node --import tsx tools/ds-01/verify-v4.mjs --write
npm run ds:check
npm run eval02:verify
```

[Bukti awal v4](DS-01-v4-verification.json) mencatat schema/kuota/profile/evidence audit,
96 pemeriksaan input lintas mode, isolasi metadata pada 29 operasi eligible,
keterlihatan sinyal untuk 14 operasi yang direvisi, serta penolakan plan ketika
review belum selesai. Ini bukan hasil inference atau pengukuran macro-F1.
Router runtime, corpus/index, provider, metrik, dan threshold tidak berubah.
Tidak ada panggilan provider atau penulisan database.

[Verifikasi setelah approval](DS-01-v4-approval-verification.json) mencatat
24/24 case approved dengan timestamp valid, checksum acceptance yang cocok,
serta penolakan review yang tidak lengkap, bertanggal invalid atau ber-ID duplikat.
Plan aktif tetap ditolak karena binding masih pada v3; approval kasus v4 terpisah
dari aktivasi instrumen, kalibrasi router, freeze dan otorisasi run berbayar.
[Checks approval](DS-01-v4-approval-checks.json) mencatat verifikasi tersebut,
12 test DS-01, `eval02:verify`, lint dan format yang lulus. Keputusan, notes dan
timestamp tiap case dari peneliti dipertahankan.

[Catatan checks](DS-01-v4-checks.json) mencatat 12 test DS-01, delapan test router
v3, lima test replay, typecheck, lint dan format yang lulus pada Node 24.22.1
(pin 24.22.3 belum diuji). `eval02:verify` juga lulus dengan status review pending.
`eval:check` meluluskan 44 test metrik, lalu gagal pada checksum EVAL-01 untuk
`src/modules/observability/application/events.ts`. Hash manifest dan source pada
HEAD sebelum task sudah berbeda; source tersebut tidak diubah dalam revisi ini.
Tidak ada klaim bahwa check/suite repository keseluruhan lulus. Review Jepang
berbantuan subagent hanya memeriksa sampel teks yang diberikan, bukan seluruh
file/rubric dan bukan validasi manusia independen.
