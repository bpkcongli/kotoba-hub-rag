# RES-03: amendemen EXP-02 sebelum freeze

**Overlay final, 16 Desember 2026:** [keputusan final dan freeze](EXP-02-final-decisions.md)
menggantikan field pending pada amendemen scoped di bawah. Seluruh keputusan
pengguna telah diterima, termasuk USD20 all-inclusive, Q3, metode/effect,
manual-all-or-NE dan alias OpenAI dengan revision null. Bukti historis tetap.
Status EXP-02 terbaru **DONE / FROZEN**; dispatch live tetap memakai guard EXP-03.

Tanggal: 16 Desember 2026. Status: **keputusan peneliti disetujui dalam scope
terbatas; belum freeze**. [Catatan keputusan](../../research/experiments/exp-02-v1/decision-20261216.json)
menyimpan tiga instruksi eksplisit pengguna. Overlay ini berlaku atas
[RES-01](RES-01-protocol.md) dan [RES-02](RES-02-dense-amendment.md) untuk
persiapan main EXP-02. Angka pilot, rating manusia, konfigurasi instrumen lama,
JSON protokol historis dan DOCX TA tetap sebagai bukti versi sebelumnya.

## Kualitas

Q4 tetap metrik primer untuk 80 kasus generate/evaluate:
`(faithfulness + answer_correctness + target_skill_adherence + difficulty_fit) / 4`.
Q3 onboarding menjadi metrik kualitas tersendiri untuk 40 kasus onboarding:
`(faithfulness + answer_correctness + target_skill_adherence) / 3`.
Q3 dan Q4 tidak digabung menjadi satu mean kualitas 120 kasus. Q4 onboarding
pada evaluator lama tetap null; definisi Q3 baru tidak menulis ulang skor lama.

Spesifikasi agregasi Q3 mengikuti bobot setara required children: hitung Q3
normalize dan recommend, lalu rata-ratakan keduanya hanya jika seluruh enam
skor komponen applicable dan scoreable. Rata-ratakan lima parent repetition
per kasus/mode hanya bila semuanya scoreable. Missing/NE tidak diisi nol dan
anak gagal tidak dibuang. Difficulty normalize tetap N/A; difficulty recommend
dapat dilaporkan sebagai diagnostik tersendiri. Spesifikasi ini belum menjadi
consumer main yang terverifikasi.

Untuk tahap ini Q3 dilaporkan deskriptif dengan paired delta, coverage dan CI
kelompok lesson yang ditafsirkan sesuai asumsi. Tidak ada uji konfirmatori,
p-value atau threshold keberhasilan Q3 baru; batas delta 0,05 dan d 0,30 Q4
tidak otomatis diterapkan padanya. Penerimaan ICC Q4 pilot tidak mengesahkan
reliabilitas Q3. Hitung ulang agreement Q3 dari pasangan rating pilot yang
tersedia, tanpa generator run baru, lalu audit main sesuai sampling tetap.
Kelayakan/hasil ICC Q3 belum tersedia pada amendemen ini.

## Provider dan biaya

Identitas served revision HF tidak lagi menjadi syarat freeze EXP-02 menurut
keputusan terbaru. Model/tokenizer/processing revision yang belum diketahui
tetap null/unverified, bukan diberi revision Hub atau dinyatakan terkonfirmasi.
Klaim reproduksi backend HF identik dibatasi. Endpoint/provider/model yang
diminta, konfigurasi embedding, fingerprint index, dimensi/processing lokal,
initial parity kedua mode RAG dan kompatibilitas index/query tetap diperiksa.
Pengecualian ini khusus HF; tidak mengesahkan identitas generator atau judge,
perubahan model/provider, auto-routing maupun fallback.

Endpoint biaya penelitian berubah menjadi **biaya inferensi LLM OpenAI online
per scheduled parent**, bukan total biaya online RAG. Jumlahkan setiap actual
attempt OpenAI generate/evaluate/normalize/recommend/rewrite/repair beserta
retry/failed attempt sekali. Gunakan usage serta snapshot harga bertanggal;
estimasi tarif dibedakan dari settlement billing. Cache dan reasoning yang
merupakan subset token tidak dihitung dua kali. Mean per mode memakai seluruh
600 scheduled parent dengan coverage biaya yang dilaporkan. Rasio mean
ADAPTIVE/SINGLE_STAGE tetap dibatasi **1,40** untuk endpoint yang telah diubah
ini. Denominator nol atau biaya OpenAI tidak lengkap menghasilkan NE.

HF query embedding/rerank, hosting, indexing dan judge berada di luar endpoint
tersebut. Unknown biaya HF tidak menahan endpoint biaya OpenAI. Pengeluaran
yang dikecualikan bukan dianggap gratis atau diisi nol; raw call/latency/error
HF dan accounting yang tersedia tetap dipertahankan. Field total online cost
legacy tetap null bila tidak lengkap. Batasan laporan: hasil biaya hanya
mendukung klaim biaya inferensi OpenAI, bukan efisiensi biaya total RAG atau
total cost of ownership. Latency end-to-end tetap mencakup HF dan seluruh
tahap; pengecualian biaya tidak menghapus tahap retrieval/rerank.

## Analisis kelompok lesson

Peneliti menyetujui arah analisis primer yang memperhitungkan kelompok lesson,
dengan pemeriksaan pemetaan/asumsi terlebih dahulu; uji per kasus menjadi
pendamping. Spesifikasi metode primer adalah sign-flip berpasangan pada
komponen lesson dengan mean delta berbobot kasus, family Holm tiga pasangan
Q4, dan CI bootstrap komponen. Ini menggantikan prioritas paired t/Wilcoxon
tingkat kasus pada protokol awal. Verifikasi numerik dan sign-off asumsi/metode
final masih terbuka; persetujuan arah bukan bukti asumsi statistik terpenuhi.

Pemetaan memakai seluruh 120 kasus dari irisan katalog `lessonSlug` transitif,
kemudian label tetap dibawa ke subset Q4/Q3 dan complete pairs. Jangan
menghitung ulang graph setelah filtering. Audit union-find independen cocok
dengan mapping preparation: 11 komponen, seluruh 45 family berada dalam satu
komponen masing-masing. Ukuran komponen disimpan pada populations kandidat
baru dan dirinci dalam [rencana analisis](EXP-02-analysis-plan.md).

Sign-flip memerlukan invariansi distribusi vektor selisih terhadap pembalikan
tanda komponen dan pembalikan antarkomponen yang dapat dipertanggungjawabkan;
mean nol saja tidak cukup. Bootstrap juga memerlukan asumsi sampling kelompok.
Shared lesson graph tidak membuktikan independensi: corpus/rubric/model bersama
dan kemiripan antarlesson dapat menimbulkan dependensi lain. Hanya 11 kelompok,
dengan empat terbesar mencakup 94 kasus, membatasi stabilitas CI dan
generalisasi. Jika asumsi tidak layak, inferensi konfirmatori NE; uji per kasus
tidak dipromosikan menjadi primer setelah melihat hasil.

## Gate yang tetap berlaku

Keputusan ini tidak mengesahkan kebijakan enam ICC komponen rendah/12 kelompok
ICC NE, kapasitas manual, reliabilitas Q3, effect criterion final, implementasi
numerik, consumer/config main, environment, sign-off manifest atau scope/budget
run berbayar. Satu kelompok N/A berbeda dari ICC NE dan tidak memerlukan
penilaian manual. Review manusia tetap 360 parent/480 child tanpa mengganti
selected failures. Status EXP-02 tetap **IN_PROGRESS / PREPARED_NOT_FROZEN**;
EXP-03 belum diotorisasi. Rujuk [gate terbaru](EXP-02-freeze-readiness.md).
