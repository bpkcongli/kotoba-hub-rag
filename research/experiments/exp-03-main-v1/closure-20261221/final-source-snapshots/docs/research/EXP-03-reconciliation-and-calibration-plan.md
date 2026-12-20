# EXP-03: rekonsiliasi akhir dan pilihan penilaian kualitas

Catatan ini merekam rekonsiliasi dan pilihan sebelum keputusan asumsi
kesetaraan provider. Status finalnya sudah digantikan oleh
[penutupan EXP-03](EXP-03-closure.md) pada 21 Desember 2026. Snapshot versi
sebelum pembaruan ini tersedia pada paket penutupan.

Tanggal: 21 Desember 2026. Status: **rekonsiliasi selesai; keputusan sumber
skor masih terbuka**. Dokumen ini mencatat hasil pemeriksaan offline dan
menjawab kebutuhan penilaian manual. EXP-03 belum ditandai DONE.

Task EXP-03 mencakup pelaksanaan main, review berstrata dan rekonsiliasi
artefak. Dependensinya adalah EXP-02 frozen, primer amendemen yang telah
disetujui, sampel manusia terkunci, dan seluruh batch judge terminal.
Pekerjaan ini menambah pemeriksa offline, bukti rekonsiliasi dan laporan;
keputusan sumber skor tetap mengikuti kebijakan frozen sampai peneliti
memilih tindak lanjut. Statistik hasil akhir berada pada EXP-04.

## Hasil rekonsiliasi

Sumber hasil tetap `exp-03-amended-primary-v1`. Identitas jadwal dibentuk
ulang dari operasi yang diwajibkan 120 kasus DS-02 v2, lima pengulangan dan
tiga mode. Seluruh identitas cocok dengan primer asli, primer amendemen,
mapping judge dan sampel manusia. Onboarding memiliki dua operasi, sehingga
2.400 child tetap mewakili 1.800 parent.

| Inventaris | Primer asli | Primer amendemen |
| --- | ---: | ---: |
| Operasi sukses | 2.324 | 2.333 |
| Operasi FAILED | 70 | 67 |
| Operasi TIMEOUT | 6 | 0 |
| Parent sukses | 1.725 | 1.733 |
| Parent FAILED | 70 | 67 |
| Parent TIMEOUT | 5 | 0 |

Sebanyak sembilan retry dipilih sesuai amendemen pasca-main pada posisi
201, 229, 247, 1887, 2171, 2177, 2247, 2248 dan 2250. Pemilihan memakai
terminal baru yang diotorisasi tanpa membandingkan skor. Dua retry sekunder
historis pada posisi 229 dan 1887 tetap tersimpan. Inventaris aktual memiliki
**2.411 execution ID unik**, sama persis dengan inventaris accounting;
tidak ada eksekusi terbuka atau trace yang belum lengkap pada inventaris itu.
Sebanyak 67 kegagalan terpilih berkode `POST_VALIDATION_FAILED`.

Primer asli dan amendemen tetap dua tampilan yang berbeda. Penggunaan primer
amendemen merupakan penyimpangan pasca-main yang harus dilaporkan dalam
EXP-04; hasil asli tidak diganti atau dihapus dari arsip.

| Inventaris judge/manusia | Jumlah |
| --- | ---: |
| Task judge terpilih | 2.333 |
| Respons judge valid terpilih | 2.325 |
| Kegagalan judge terpilih yang dipertahankan | 8 |
| Attempt judge aktual dengan session ID unik | 2.346 |
| Kegagalan aktual, termasuk yang kemudian dipulihkan | 21 |
| Kegagalan historis yang dipulihkan dan tetap disimpan | 13 |
| Slot sampel manusia terminal | 480 |
| Output dengan rating manusia lengkap | 467 |
| Output sampel unavailable, tanpa skor semantik | 13 |
| Pasangan sampel dengan respons judge valid | 464 |
| Output sampel dengan rating manusia tetapi judge gagal | 3 |

Delapan kegagalan judge terpilih berada di batch 01, 02, 04, 10, 15, 17, 21
dan 24. Identitas task, posisi operasi, provider, session ID dan error impor
dicatat dalam `retainedJudgeFailures` pada bukti rekonsiliasi. Tidak ada
task tersisa, retry baru, perbaikan respons atau inference pada pekerjaan ini.

## Biaya dan kelengkapan accounting

Inventaris model call memiliki 4.438 attempt ID unik: 2.405 call OpenAI
online dan 2.033 call HF. Seluruh call merujuk ke execution ID yang tersedia.
Jumlah call berbeda dari jumlah eksekusi operasi karena suatu eksekusi
dapat berhenti sebelum inference atau memanggil beberapa model/stage.

| Ukuran | Hasil |
| --- | --- |
| Call OpenAI dengan biaya tercatat | 2.402 dari 2.405 |
| Subtotal OpenAI yang tersedia | USD14,21979872 |
| Total OpenAI tercatat | `null`, tiga call belum diketahui |
| Estimasi OpenAI setelah imputasi yang sudah disetujui | USD14,302339702814 |
| Tambahan hasil imputasi | USD0,082540982814 pada tiga call |
| Call HF dengan biaya tidak diketahui | 2.033 dari 2.033 |
| Total biaya judge, hosting dan seluruh penelitian | `null` |

Estimasi tetap berstatus `ESTIMATED_WITH_IMPUTATION`; nilai asli tidak
ditimpa dan usage tidak diimputasi. Endpoint biaya penelitian hanya
`OPENAI_LLM_ONLINE_INFERENCE_ONLY`, termasuk seluruh retry. HF, judge dan
hosting dipisahkan; biaya yang belum tersedia tidak dianggap nol. Data ini
belum membuktikan total tagihan maupun kepatuhan biaya all-inclusive terhadap
pagu historis USD20.

## Kalibrasi dan penilaian manual adalah dua jalur

Kalibrasi memeriksa kesesuaian judge terhadap rating manusia. Penilaian
manual seluruh output adalah fallback ketika sumber judge tidak memenuhi
syarat. Memilih kalibrasi tidak otomatis meminta peneliti menilai seluruh
output lagi.

Saat ini audit menahan ICC dengan alasan
`MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Hasil terpilih berasal dari
192 task ChatGPT login dan 2.141 task Orbit. Model alias yang sama tidak
membuktikan kedua provider setara.

Sampel yang sudah tersedia memberikan 190 pasangan dengan respons judge
valid dari ChatGPT dan 274 dari Orbit. Sebarannya adalah:

| Operasi | ChatGPT | Orbit | Total |
| --- | ---: | ---: | ---: |
| Generate | 37 | 76 | 113 |
| Evaluate | 55 | 56 | 111 |
| Normalize | 49 | 71 | 120 |
| Recommend | 49 | 71 | 120 |
| Total | 190 | 274 | 464 |

Angka tersebut menghitung output berpasangan dengan respons judge valid,
bukan jaminan seluruh komponen memiliki pasangan nilai numerik yang layak
untuk ICC. Jumlah kasus berbeda, mode, serta kehilangan pasangan dicatat
dalam bukti rekonsiliasi. Provider mengikuti urutan dispatch, sehingga
komposisinya tidak merupakan percobaan provider yang dirandomisasi atau
perbandingan kedua provider pada output identik.

Rencana audit per provider yang dapat dipertimbangkan peneliti:

1. Tetapkan amendemen analisis sebelum menghitung ICC tambahan: audit
   per provider, komposit Q4 dan Q3 secara terpisah, serta aturan hasil
   lolos, di bawah ambang atau tidak terdefinisi. Kebijakan manual-all-or-NE
   untuk kelompok pilot yang sudah ditetapkan tetap berlaku.
2. Gunakan rating manusia terkunci dan respons judge terpilih yang sudah
   tersedia. Pada tahap awal ini diperlukan **nol output manual tambahan
   dan nol sesi judge baru**. Rubric, nilai rating dan respons tidak diubah.
3. Periksa cakupan strata/mode/kasus, pasangan numerik yang benar-benar
   tersedia, variasi skor, dan pasangan child onboarding dalam provider
   yang sama. Hitung ICC(A,1) serta bootstrap kasus berstrata sesuai bentuk,
   ambang 0,75, seed dan 10.000 replikasi yang sudah ditetapkan. Jangan
   memakai child atau pengulangan sebagai kasus independen.
4. Nilai kelayakan penggunaan skor per provider dan per scope yang sudah
   disepakati. ICC tinggi pada dua subset tidak dengan sendirinya
   membuktikan interchangeability atau membolehkan pooling. Jangan memilih
   provider/hasil berdasarkan skor yang menguntungkan metode tertentu.
5. Bila bukti belum mencukupi, dokumentasikan scope yang masih tertahan.
   Keputusan berikutnya adalah penilaian tambahan dengan desain yang
   ditetapkan dahulu, manual seluruh endpoint/kelompok, atau NE.

Rencana ini belum dijalankan sebagai audit kelayakan baru dan belum
disetujui sebagai pengganti gate frozen. Jumlah manual tambahan untuk jalur
kalibrasi lanjutan belum dapat ditetapkan hanya dari hitungan 464 pasangan.
Tidak ada klaim kedua provider sudah terkalibrasi.

## Beban jika memilih manual seluruh output

| Operasi | Output tersedia | Sudah dinilai manusia | Tambahan manual |
| --- | ---: | ---: | ---: |
| Generate | 572 | 114 | 458 |
| Evaluate | 561 | 113 | 448 |
| Normalize | 600 | 120 | 480 |
| Recommend | 600 | 120 | 480 |
| Total | 2.333 | 467 | 1.866 |

Tambahan tersebut adalah output operasi dari **120 kasus yang sama**,
dengan tiga mode dan lima pengulangan; bukan 1.866 kasus baru. Q4 saja
memerlukan tambahan 906 output generate/evaluate, sedangkan Q3 onboarding
memerlukan tambahan 960 output normalize/recommend. Rating yang sudah
dikunci tetap dipertahankan; 67 operasi main yang gagal tidak diberi skor
semantik buatan.

Sebanyak 18 kelompok komponen sudah mengikuti `MANUAL_ALL_OR_NE` dari
keputusan pilot. Audit per provider tidak mengubahnya menjadi kelompok judge.
Sembilan kelompok judge masih `PENDING_MAIN_AUDIT`, dan difficulty normalize
tetap N/A. Kelayakan komposit Q4/Q3 memiliki gate tersendiri. Jika komposit
tidak layak, fallback memerlukan manual seluruh endpoint atau NE; komposit
tidak dibentuk dengan memilih campuran komponen manual/judge.

## Bukti dan status handoff

[Paket rekonsiliasi](../../research/experiments/exp-03-main-v1/reconciliation-20261221/reconciliation.json)
memuat hasil, inventaris input dan hash. [Tooling](../../tools/exp-03-closure/README.md)
menjelaskan reproduksi offline. Audit ulang identik dengan audit batch 24
untuk seluruh payload selain timestamp analisis. Manifest asli tidak ditulis
ulang.

Pemeriksaan mencakup 580 binding frozen pada berkas aktual dan tiga dokumen
status frozen dari commit `cd491eab9488bd39534a72b05d4fa89fc44795e7` yang
hash-nya cocok. PRD, arsitektur dan task breakdown aktual telah memuat progres
sesudah freeze; salinan historisnya disertakan terpisah. Sebanyak 3.798
binding sumber primer, manifest bukti retry/imputasi/batch 24 dan 11.665
binding artefak sesi terpilih juga cocok. Hash failure historis diperiksa
kembali. Test regresi menguji penolakan kehilangan/duplikasi identitas,
penggantian primer tanpa izin, accounting ganda, imputasi ke call lain,
scoring output unavailable, sesi berulang dan perubahan binding.

Verifikasi dilakukan agent utama. Subagent review melaporkan tidak memiliki
alat filesystem/terminal, sehingga review independen tidak terlaksana.
Validasi struktur tidak menggantikan penilaian semantik manusia. Pernyataan
penilai, paparan historis dan batas blinding tetap mengikuti
[laporan penilaian manusia](EXP-03-human-review-results.md).

Data operasional, retrieval dan inventaris kegagalan/biaya telah
direkonsiliasi untuk handoff. Kelayakan masing-masing estimand, pasangan
lengkap, CI/effect size dan uji akhir tetap diperiksa pada EXP-04. Penutupan
EXP-03 masih memerlukan keputusan peneliti: menindaklanjuti kalibrasi,
menyediakan manual seluruh scope yang diperlukan, atau menetapkan scope
yang tertahan sebagai NE. Belum ada kesimpulan peningkatan kualitas ADAPTIVE.
