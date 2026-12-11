# EXP01-F4 — Kandidat router v3 berbasis input dan evidence

Kelanjutan 12 Desember 2026: [kalibrasi penuh v3](EXP-01-F4-v3-calibration.md) telah menyelesaikan discovery dan validation pada 24 kasus DS-01 v4. Grid memilih support 1/sinyal 1/cosine nonaktif; macro-F1 1,00 dan escalation success evidence-driven 3/3 pada kedua cohort. EXP01-F4 DONE setelah [acceptance akhir peneliti](../../research/experiments/exp-01-f4-v2/calibration-final-acceptance-20261212.json) pada 12 Desember 2026; metadata policy PROVISIONAL/default v1. Catatan smoke dan rancangan di bawah mempertahankan kondisi historis sebelum kalibrasi.

Pembaruan binding dan tes nyata, 12 Desember 2026: loader dataset, evaluator dan
input plan kini memakai DS-01 v4 yang disetujui peneliti. [Tes tiga kasus](EXP-01-F4-v3-three-case-smoke.md)
mengamati DEEP aktual pada pilot-003/generate, pilot-015/evaluate dan kedua operasi
pilot-021. Satu kegagalan evaluate akibat guard harness dipertahankan; recovery
memakai izin tambahan yang eksplisit. Ini diagnostik sebelum kalibrasi, tanpa
grid replay atau pemilihan threshold. Review hash desain kalibrasi tetap pending.

Amendemen aturan 12 Desember 2026: sesuai requirement pengguna, `multiSkillSynthesis`
juga berlaku pada normalize/evaluate dengan sedikitnya dua skill unik dari
`payload.context.catalog` yang tersebar pada sedikitnya dua lesson. Weak skills
tidak menjadi syarat untuk dua operasi ini. Policy tetap `exp01-f4-router-v3`
dan fitur tetap `exp01-f4-features-v3`; tidak ada versi router baru.

Dengan default parameter v3 `minInputSignalCount=1`, normalize menjadi DEEP jika
ada ketidakpastian **atau** kebutuhan lintas lesson; evaluate menjadi DEEP jika
ada perbedaan permukaan beserta ≥2 segmen kalimat **atau** kebutuhan lintas lesson.
Gate evidence dan konflik learner yang sudah ada tetap dapat memicu DEEP.
Threshold 2 dan DISABLED tetap merupakan kontrol ablasi eksplisit pada grid lama,
bukan konfigurasi untuk aturan OR yang diminta. Default service tetap router v1.

Evaluate tetap melakukan retrieval hanya untuk `question.skillCode`. Katalog
request dipakai untuk sinyal penalaran, bukan untuk memperluas filter retrieval.
Parser runtime dan parser trace independen menerima flag lintas lesson pada
evaluate dengan `targetSkillCount=1`; jumlah itu tetap menghitung target retrieval.
Trace v3 lama tetap terbaca dengan nilai fitur yang dahulu dicatat.

[Audit input v4](EXP-01-F4-v3-multilesson-input-audit.json) menemukan perubahan
flag pada tujuh operasi, tanpa membuat fitur retrieval atau skor pilot sintetis.
Saat audit tersebut, normalize pilot-021 dan pilot-023 memenuhi gate input DEEP
tetapi label v4 masih FAST. Instruksi peneliti berikutnya mengoreksi kedua label
menjadi DEEP melalui [acceptance amendemen dataset](../../research/datasets/ds-01-v4/normalize-route-acceptance-20261212.json).
[Verifikasi koreksi](DS-01-v4-normalize-route-verification.json) memastikan hanya
dua label/alasan normalize berubah; input dan review tetap. Audit awal dipertahankan
sebagai bukti historis. Tidak ada macro-F1 baru; binding v4 kemudian diaktifkan
melalui instruksi terpisah sebagaimana pembaruan di atas.

Source/protocol berubah secara semantik. Review desain 10 Desember tetap menjadi
bukti historis dan ditolak oleh guard hash saat dipakai terhadap source saat ini.
[Catatan amendemen](../../research/experiments/exp-01-f4-v2/rule-amendment-20261212.json)
dan [verifikasi terbaru](EXP-01-F4-v3-multilesson-verification.json) memisahkan
requirement implementasi pengguna dari review binding replay yang perlu diperbarui.
Pernyataan persetujuan dan hasil 10 Desember di bawah berlaku pada snapshot lama.

Verifikasi amendemen meluluskan 105 test pipeline/replay terkait, 11 test router
terarah yang dijalankan ulang setelah perapian tipe fixture, dan enam integrasi
ADP-02 dengan Qdrant sementara. Typecheck, lint, dependency boundaries, kontrak,
build dan format berkas TypeScript terdampak lulus pada Node 24.22.1; pin 24.22.3
belum diuji. Integrasi memakai provider fixture dan cleanup berhasil. Tidak ada
paid call, metrik kualitas/pilot baru, atau klaim full suite repository lulus.

Pembaruan 12 Desember 2026: [DS-01 v4](DS-01-v4-input-revision.md) merevisi input
berdasarkan 14 keputusan operasi yang dibuka kembali oleh peneliti. Seluruh 24
case v4 telah disetujui peneliti. Saat revisi awal, binding belum dipromosikan;
aktivasi berikutnya dicatat pada pembaruan di atas. Implementasi/grid
router serta hasil historis tetap. Complexity bukan jaminan DEEP; sinyal v3 hanya
diagnostik teknis dan bukan ground truth. Angka historis di bawah berlaku pada
snapshot input/label sebelumnya, bukan revisi v4.

Tanggal: 10 Desember 2026. Status: implementasi kandidat tersedia; **belum terkalibrasi**.
Peneliti menyetujui rancangan dan grid v3 melalui jawaban eksplisit
“Setujui rancangan dan grid v3” pada 10 Desember 2026. [Catatan acceptance](../../research/experiments/exp-01-f4-v2/design-acceptance-20261210.json)
dan [review terikat hash](../../research/experiments/exp-01-f4-v2/researcher-review.json)
memenuhi review desain sebelum kalibrasi, sesuai acceptance EXP01-F4.
Hasil validation sebelumnya tetap macro-F1 0,355556 dan recall DEEP 1/17, sebagaimana
[laporan live historis](EXP-01-F4-live-pilot.md). Belum ada skor pilot v3.

## Perubahan dan alasan

Router v2 melihat dukungan selected evidence dan cosine per skill, tetapi tidak
menerima sinyal kebutuhan penalaran dari input. Dua request dengan evidence sama
akan memperoleh keputusan sama. Kandidat `exp01-f4-router-v3` mempertahankan gate
evidence v2 dan menambahkan extractor input murni sebelum keputusan routing.

| Sinyal | Kondisi yang diamati | Pengaman FAST |
| --- | --- | --- |
| `multiSkillSynthesis` (generate/recommend) | Generate dengan questionCount ≥2 atau recommend, sedikitnya dua weak target skill yang tersebar pada sedikitnya dua lesson | Ukuran katalog, jumlah soal, atau beberapa skill dalam satu lesson saja tidak memicu sinyal |
| `multiSkillSynthesis` (normalize/evaluate) | Sedikitnya dua skill unik pada katalog request yang tersebar pada sedikitnya dua lesson, tanpa syarat weak/mastered | Beberapa skill dalam satu lesson atau tambahan `lessonUnderstanding` saja tidak cukup; retrieval evaluate tetap hanya skill soal |
| `conflictingLearnerSignals` | Mastered target skill juga muncul sebagai weak skill atau recent mistake | Hanya target planner; konflik di luar scope tidak memicu sinyal; profil tidak dimutasi |
| `ambiguousNote` | Normalize dengan penanda ketidakpastian eksplisit EN/ID/JA | Panjang note dan kata kontras saja tidak memicu; negasi umum seperti “tidak pernah bingung” dan “not at all confused” ditangani |
| `compositionalAnswer` | Evaluate dengan perbedaan permukaan jawaban terhadap reference domain serta ≥2 segmen kalimat pada source/reference/jawaban | Perbedaan jawaban saja tidak memicu; jawaban sama setelah normalisasi spasi/tanda baca tetap tanpa sinyal; singkatan umum seperti Mr./Dr. tidak dihitung sebagai kalimat tambahan |

Extractor memakai input domain yang telah lolos admission. Ia mengembalikan empat
boolean dan operation melalui allowlist. Trace tidak menyalin note, jawaban, profil,
ID learner/request/case atau experiment metadata. Expected route, complexity, qrels,
answer key penelitian dan judge tidak masuk extractor. Reference pada request
`evaluate` adalah kontrak domain yang juga dipakai planner, berbeda dari answer key
penelitian. Generate tidak mempunyai instruksi bebas pada kontrak saat ini;
implementasi tidak mengasumsikan adanya field tersebut.

Semua sinyal adalah heuristik kebutuhan penalaran, bukan penilaian semantik,
probabilitas atau bukti evidence yang tidak memadai. Teks kutipan, negasi yang belum
tercakup, kalimat majemuk tanpa pemisah, serta variasi kana/kanji/parafrasa masih
dapat menghasilkan false positive atau false negative. Weak/mastered yang
bertumpang tindih juga dapat mencerminkan perubahan kemampuan yang sah.

## Policy dan kompatibilitas

Aktivasi eksplisit:

```text
ADAPTIVE_ROUTER_POLICY_VERSION=exp01-f4-router-v3
ADAPTIVE_MIN_TARGET_SELECTED_SUPPORT=1
ADAPTIVE_MIN_WEAKEST_TARGET_COSINE=DISABLED
ADAPTIVE_MIN_INPUT_SIGNAL_COUNT=1
```

Ini kandidat awal PROVISIONAL, belum parameter pilihan pilot. Minimum sinyal
menerima `1`, `2`, atau `DISABLED`. Normalize/evaluate kini dapat mengaktifkan
tiga sinyal sekaligus: lintas lesson, konflik learner dan sinyal teks operasi.
Pilihan threshold pada grid tetap 1/2/DISABLED; nilai 3/4 tetap di luar konfigurasi
yang disetujui sebelumnya, bukan karena tiga sinyal mustahil. Jika jumlah
sinyal mencapai minimum secara inklusif, seluruh alasan input aktif dicatat dalam
urutan tetap. Gate evidence tetap independen: input yang sederhana tetap DEEP
jika evidence tidak mencukupi, termasuk saat sinyal input dinonaktifkan.

Default service tetap `adp-01-router-v1`. Hash dan keputusan v1/v2 dipertahankan;
policy v3 memerlukan fitur `exp01-f4-features-v3`. Parser trace independen mendukung
ketiga versi dan mengikat operation fitur v3 pada operation envelope. Alasan,
hash, pasangan policy/fitur dan field tambahan divalidasi ketat.

Initial retrieval dan context builder tetap sama dengan SINGLE_STAGE; extractor
berjalan setelah initial context selesai. Model, provider, prompt/schema generator,
validator, hard filters, top-k, chunking, cap context, retry dan batas dua stages/
satu actual rewrite tetap. Tidak ada tambahan model call untuk klasifikasi input.
Dengan rewrite nonaktif, DEEP memakai query/filter yang sama pada stage 2; manfaat
tambahan masih bergantung pada reranking dan pemilihan konteks.

## Kalibrasi berikutnya

[Protokol v2](../../research/experiments/exp-01-f4-v2/protocol.json) dan
[grid](../../research/experiments/exp-01-f4-v2/grid.json) menyiapkan delapan kandidat:
baseline v1, kandidat v2 support2/cosine disabled, serta enam kombinasi v3 support
{1,2} × minimum sinyal {disabled,1,2}, dengan cosine disabled. Ini membandingkan
penambahan sinyal dan kebutuhan dukungan evidence tanpa memaksa kuota DEEP.

Seleksi memakai macro-F1 tertinggi; jika seri, pilih false escalation FAST paling
rendah, lalu predikat tambahan paling sedikit, lalu ID. Recall DEEP dan false
escalation FAST dilaporkan dengan numerator/denominator. Missing tetap FN kelas
yang diharapkan; NONE dilaporkan terpisah. Metrik primer tetap macro-F1 ≥0,80 dan
escalation success ≥0,80 sesuai RES-01.

Escalation success RES-01 tetap untuk eskalasi karena evidence awal tidak memadai.
Saat analisis live v3 kelak, alasan evidence, input-only, dan campuran harus
dipisahkan; input-only tidak otomatis masuk denominator evidence-driven.
Keberhasilan input-only DEEP dilaporkan sebagai diagnostik tersendiri.
Analyzer live F4 v1 belum mendukung pemisahan tersebut dan bukan analyzer v3.

Tool [replay v3](../../tools/exp-00/f4-v3-calibration.ts) memeriksa review peneliti
terikat hash protocol/grid/source aktual sebelum mengevaluasi rows. Review asli
sudah dicatat dari persetujuan pengguna; test tetap memakai reviewer sintetis
hanya di memori fixture. Parameter
replay menghasilkan usulan, bukan status calibrated; counterfactual mutu, latency,
usage, biaya dan escalation success tetap null.

Pengumpulan fitur pilot v3 memerlukan plan/config/review/scope baru. Trace v2 lama
tidak diubah menjadi fitur v3 buatan. Protokol mengusulkan discovery dan validation
pada 24 kasus pilot yang sama × tiga mode × satu repetition; belum ada plan/run.
Ini bukan holdout independen. Main set tidak dibaca; 1.800 main outcomes tidak
dijalankan. Izin dua cohort F4 lama telah dipakai dan tidak diperluas oleh dokumen
ini. Review desain sudah terpenuhi; persiapan plan dan izin eksekusi tetap
langkah terpisah. Snapshot `protocol.json` mempertahankan status proposal dan
hash yang disetujui; catatan acceptance terpisah merekam keputusan terbaru.

## Verifikasi

Test sintetis menguji input sederhana/komposit dengan evidence identik, batas
minimum sinyal, scoped profile, negasi EN/ID/JA, singkatan, jawaban salah sederhana,
metadata isolation, parsing trace dan manipulasi operation/hash/label. Fixture
runner menguji FAST tanpa deep calls serta input-driven DEEP dengan parity stage1,
scope stage2, cap context dan actual-attempt accounting.

Bukti pemeriksaan akhir dicatat pada
[verifikasi v3](EXP-01-F4-v3-verification.json): 1.012 unit test, delapan test router
v3, lima test replay, dan enam integrasi Qdrant sementara lulus. Dua integrasi
terakhir memakai v3, provider fixture dan cleanup otomatis. Typecheck, lint,
dependency boundaries, build, kontrak/OpenAPI, format TypeScript terdampak dan
`exp:verify` lulus pada Node 24.22.1; pin 24.22.3 belum diuji. `npm run check`
keseluruhan tidak dijalankan. Hasil fixture tidak membuktikan
recall pilot meningkat. Task EXP01-F4 tetap IN_PROGRESS dan runtime tetap
NOT_READY_FOR_MAIN sampai target serta gate penelitian yang relevan terpenuhi.

Artefak penelitian F4 v1 dan laporannya tidak diubah. Hash source dalam plan lama
tetap merekam source saat run lama, sehingga tidak dicocokkan ulang dengan source
v3. Manifest baru mencatat binding desain, persetujuan dan bukti versi ini;
belum ada plan, scope berbayar atau hasil kalibrasi baru.

Pembaruan checksum 10 Desember mempertahankan suntingan pengguna pada router,
tooling kalibrasi dan kedua test v3. Dua berkas yang masuk binding source terbukti
hanya berubah pada baris kosong: rekonstruksi byte sebelumnya cocok dengan hash
yang disetujui. Persetujuan desain tetap berlaku; binding source diperbarui dengan
review/tanggal persetujuan asli dan [audit rebinding](../../research/experiments/exp-01-f4-v2/checksum-refresh-20261210.json).
Review, manifest, verifikasi dan binding sebelumnya disimpan sebagai snapshot.
Delapan test router, lima test replay, typecheck, lint dan format berkas terdampak
lulus pada source terbaru. Angka 1.012 unit dan enam integrasi di atas tetap bukti
snapshot sebelum refresh, bukan pemeriksaan yang dijalankan ulang pada refresh.
