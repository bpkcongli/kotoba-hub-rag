# EXP01-F4 — Binding v4 dan tes nyata tiga kasus

Kelanjutan 12 Desember 2026: [kalibrasi penuh v3](EXP-01-F4-v3-calibration.md) telah menyelesaikan discovery dan validation pada 24 kasus DS-01 v4. Grid memilih support 1/sinyal 1/cosine nonaktif; macro-F1 1,00 dan escalation success evidence-driven 3/3 pada kedua cohort. EXP01-F4 DONE setelah [acceptance akhir peneliti](../../research/experiments/exp-01-f4-v2/calibration-final-acceptance-20261212.json) pada 12 Desember 2026; metadata policy PROVISIONAL/default v1. Catatan smoke dan rancangan di bawah mempertahankan kondisi historis sebelum kalibrasi.

Tanggal: 12 Desember 2026. DS-01 v4 telah diikat ke loader dataset, evaluator
EVAL-01/EVAL-02 dan input plan baru. Router tetap `exp01-f4-router-v3`, dengan
policy kandidat support 1, cosine disabled, dan minimum satu input signal.
Default service tetap v1. Ini diagnostik sebelum kalibrasi, tanpa grid replay
atau pemilihan threshold.

Instruksi peneliti mengotorisasi binding dan tes tiga kasus. Konfirmasi biaya
berikutnya menyetujui pengiriman query ke HF BGE-M3/reranker dan konteks learner
sintetis beserta evidence silabus privat ke model OpenAI yang dikonfigurasi.
Plan membatasi empat request ADAPTIVE pada tiga parent, nol warmup/retry/rewrite,
maksimal empat call OpenAI dengan reservasi tarif USD 0,50, serta 28 call HF
dengan biaya yang belum diketahui. Tidak ada reindex, mutasi mastery, atau
penulisan database aplikasi. Qdrant hanya dibaca; ledger memakai direktori baru.

Kasus dipilih dari lineage yang pada validation router v2 menghasilkan FAST.
Payload terbaru memang berbeda dari payload historis: konteks 003/021 dan
question/userAnswer 015. Karena input dan router berubah bersama, hasil ini
tidak mengisolasi efek router dengan A/B input identik.

| Kasus/operasi | Route v2 historis | Expected v4 | Hasil nyata v3 |
| --- | --- | --- | --- |
| pilot-003/generate | FAST | DEEP | DEEP, dua tahap, tiga batch reranker, SUCCESS |
| pilot-015/evaluate | FAST | DEEP | Run awal gagal sebelum router; recovery DEEP, dua tahap, dua batch reranker, SUCCESS |
| pilot-021/normalize | FAST | DEEP | DEEP, dua tahap, tiga batch reranker, SUCCESS |
| pilot-021/recommend | FAST | DEEP | DEEP, dua tahap, tiga batch reranker, SUCCESS |

Generate 003 memilih DEEP hanya karena `INPUT_MULTI_SKILL_SYNTHESIS`; evaluate
015 pada recovery hanya karena `INPUT_COMPOSITIONAL_ANSWER`. Ini membuktikan
input signal dapat memilih jalur DEEP meskipun gate evidence awal terpenuhi.
Normalize/recommend 021 memiliki alasan campuran: coverage/support evidence dan
sinyal lintas lesson. Keduanya tidak membuktikan kontribusi eksklusif sinyal baru.
Keempat sukses memiliki trace/response VALID, final path DEEP, tahap kedua dan
attempt reranker HTTP 200 nyata, serta pemetaan pool-score bijektif.

Run awal menyelesaikan empat request: tiga sukses dan satu `RETRIEVAL_FAILED`
pada evaluate. Guard harness semula hanya mengizinkan `points/query`, sedangkan
evaluate menggunakan endpoint baca `points/query/batch`. Guard menolaknya
setelah satu embedding sukses, sebelum keputusan router atau call OpenAI.
Ini defect harness, bukan bukti router memilih FAST. Source sebelum perbaikan
disimpan pada `evidence/exp-01-f4-v3-three-case-20261212/before-guard-fix/`.

Perbaikan hanya menambahkan endpoint baca batch; endpoint tulis tetap ditolak.
Regresi offline memeriksa kedua query dan penolakan write/delete. Peneliti
kemudian menyetujui satu request recovery khusus evaluate, dengan batas dua
embedding, lima batch reranker, satu OpenAI dan reservasi tambahan maksimal
USD 0,30. Batas kumulatif embedding dinaikkan eksplisit dari delapan menjadi
sembilan; batas total HF 28, OpenAI empat dan reservasi USD 0,50 tetap.
Failure awal tidak ditimpa dan tidak ada retry otomatis.

Kumulatif kedua run: **lima request, empat SUCCESS dan satu FAILED**, 24 actual
model calls yang terdiri dari sembilan embedding, sebelas batch reranker dan
empat OpenAI. Seluruh attempt INITIAL, nol retry dan nol attempt tidak terhitung.
Reservasi tarif OpenAI kumulatif USD 0,28575795. Estimasi tarif dari accounting
aktual adalah **USD 0,0350581**, memakai snapshot harga proyek 25 November.
Reservasi bukan tagihan; settlement, biaya HF/hosting dan total biaya tetap null.

Plan persiapan pertama (`v3-three-case-20261212-01`) tidak dieksekusi karena
binding evaluator dan guard kemudian diselesaikan. Run aktual tersimpan pada
`artifacts/exp-01-f4/v3-three-case-20261212-02/` dan recovery pada
`artifacts/exp-01-f4/v3-evaluate-recovery-20261212-01/`. Keduanya menyimpan plan,
consent berikat hash, request/response, provider capture dan ledger privat.
[Catatan diagnostik](../../research/experiments/exp-01-f4-v2/diagnostic-20261212.json)
mengikat checksum bukti; [laporan awal](EXP-01-F4-v3-three-case-initial-verification.json)
dan [laporan recovery](EXP-01-F4-v3-evaluate-recovery-verification.json) memisahkan
failure dari recovery sukses.

Kasus yang dipilih semuanya DEEP; kontrol FAST belum dijalankan. Macro-F1,
kalibrasi threshold, kualitas semantik jawaban dan keunggulan biaya/latency tidak
disimpulkan dari sampel ini. Approval hash desain kalibrasi masih perlu diperbarui
sebelum replay/cohort penuh. Hasil router v2, review lama, dataset v3 dan run
historis tetap dipertahankan. Tidak ada klaim eksperimen utama atau freeze.

Verifikasi offline akhir meluluskan DS-01 (12 test), EVAL-01 (44 test), enam
berkas suite eksperimen, verifikasi plan/binding, typecheck, lint, format dan
dependency boundaries. [Catatan checks](EXP-01-F4-v3-three-case-checks.json)
menyimpan command dan checksum log. Satu eksekusi suite eksperimen saat binding
masih dikerjakan gagal pada modul harness; log antara dipertahankan, lalu harness
terarah dan suite akhir lulus. Penyebab kegagalan check antara tidak dipastikan.
Checks memakai Node 24.22.1; pin proyek 24.22.3 belum diuji. Suite repository
keseluruhan tidak dijalankan.
