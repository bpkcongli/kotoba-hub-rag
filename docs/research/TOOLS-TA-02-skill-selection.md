# TOOLS-TA-02: skill dan outline untuk DOC-01

Tanggal: 29 Desember 2026 (Asia/Jakarta).
Status: **DONE** untuk adaptasi/pemasangan berkas dan pencatatan outline;
discovery skill baru serta pemuatan ulang instruksi role belum diverifikasi.
Scope: pemilihan/adaptasi skill, instruksi subagent, dan pencatatan
[outline Bab III-V](DOC-01-outline.md). Tidak menulis laporan TA atau mengubah
DOCX, data, analisis, runtime, dan artefak frozen. DOC-01 tetap terbuka.
Dependensi: TOOLS-TA-01, anti-slop-copy, sumber upstream beserta lisensi,
dan outline peneliti. EXP-04 merupakan acuan hasil untuk penulisan berikutnya.

## Skill yang dipilih

| Skill | Kegunaan pada outline | Subagent dan batas |
| --- | --- | --- |
| `humanizer-id` | Bahasa Indonesia ilmiah pada Bab III-V | `thesis-writer`; reviewer prosa bila ditugaskan. Melengkapi `anti-slop-copy`, mempertahankan suara, fakta dan ketidakpastian. |
| `citation-management` | Metode, studi pembanding, pembahasan, sitasi/daftar pustaka | `thesis-writer`, `research-evaluator`, `code-reviewer` sesuai scope. Metadata dan dukungan klaim diverifikasi terpisah. |
| `scientific-critical-thinking` | 4.3.1-4.3.8 dan Bab V | Ketiga role tersebut; membatasi klaim sesuai mutu bukti, bias, konstruk dan generalisasi. |
| `peer-review` | Konsistensi metode-hasil-kesimpulan serta pemeriksaan antarbab | Utama `code-reviewer`; `thesis-writer` saat self-check. Review AI bukan penguji/validator manusia independen. |
| `statistical-analysis` | 4.2, 4.3.5 dan 4.3.6 | `research-evaluator` dan `thesis-writer`; reviewer memakai sebagai kriteria. DOC-01 menafsirkan EXP-04, tidak memilih ulang uji atau menghitung hasil baru. |
| `experimental-design` | 3.1/3.2, 4.2, 4.3.8 dan 5.2 | `research-evaluator`, `thesis-writer`. Mendokumentasikan desain aktual dan saran studi berikutnya; upstream berorientasi sebelum pengumpulan data. |
| `scientific-schematics` | Diagram tahap penelitian dan pipeline pada 3.2/4.1 | `thesis-writer`/`research-evaluator` bila ditugaskan. Adaptasi memakai diagram yang dapat diedit; grafik numerik memakai plotting standar. |

Skill dimuat sesuai pekerjaan, bukan semuanya pada setiap assignment.
Panduan domain `kotoba-rag-experiments` dan `anti-slop-copy` tetap digunakan.
Tidak ada perubahan model/effort, batas concurrency, permission, atau schema
konfigurasi subagent; pemilihan skill dinyatakan dalam instruksi role.

## Pemilihan sumber dan yang ditunda

Untuk bahasa Indonesia dipilih
[onesoira/humanizer-bahasa-indonesia](https://github.com/onesoira/humanizer-bahasa-indonesia),
commit `43887b856073f753868e281832926b8cc3fc7fe3`, path
`.agents/skills/humanizer-id/SKILL.md`. Panduannya berfokus pada kejelasan,
makna, suara penulis dan tidak menjanjikan lolos detektor. Adaptasi membuang
contoh kasual yang menambahkan reaksi pribadi serta aturan tanda baca mutlak.

[adhiprib/humanizer-indonesia](https://github.com/adhiprib/humanizer-indonesia),
commit `eb188712193ffa6103ed5249ef68d712be991d80`, juga diperiksa melalui
SKILL.md. Panduan ini mencakup register akademik dan penjagaan substansi,
tetapi memiliki workflow metrik, preset suara serta pembahasan detektor yang
lebih luas. Tidak dipasang agar tidak menduplikasi dua penyunting bahasa dan
`anti-slop-copy`. Keputusan ini tidak menilai skor detektor sebagai mutu TA.

Enam skill ilmiah bersumber dari
[K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills),
commit `cf1d86a151032053f89089b79f24642240b754cb`, masing-masing path
`skills/<nama-skill>/SKILL.md`. Seluruhnya berlisensi MIT. Provenance per skill
mencatat URL terpin, hash SKILL.md, hash lisensi, serta bagian yang diadaptasi.

[Scientific brainstorming](https://github.com/K-Dense-AI/scientific-agent-skills/tree/cf1d86a151032053f89089b79f24642240b754cb/skills/scientific-brainstorming)
dan [hypothesis generation](https://github.com/K-Dense-AI/scientific-agent-skills/tree/cf1d86a151032053f89089b79f24642240b754cb/skills/hypothesis-generation)
ditunda. Keduanya berguna untuk ide atau hipotesis penelitian berikutnya;
DOC-01 sekarang memerlukan pelaporan pertanyaan, metode dan hasil yang sudah
tersedia. Memasang keduanya tidak diperlukan untuk menulis saran berbasis
keterbatasan, dan hipotesis baru tidak boleh disajikan seolah dipraregistrasi.

## Batas adaptasi

Hanya panduan prosedural yang relevan disusun ulang dalam bahasa Indonesia.
Skrip, assets, dependency, CLI dan plugin upstream tidak dimasukkan paket
proyek atau dijalankan. Lisensi dan copyright upstream disertakan utuh.
Tidak ada pemasangan global ke home pengguna.

`scientific-schematics` upstream memakai OpenRouter/Nano Banana/Gemini untuk
generasi PNG dan review berbayar. Adaptasi lokal hanya mengambil prinsip
penyajian dan pemeriksaan diagram, memakai Mermaid/Graphviz/SVG yang dapat
diedit. Ini perubahan workflow yang disengaja, bukan klaim backend upstream
terpasang. Grafik hasil memakai data aktual dan alat plotting deterministik.

Pemilihan metode baru dan desain eksperimen hanya berlaku untuk task baru
dengan assignment tersendiri. Untuk DOC-01, protokol frozen dan amendemen
berlaku; repetitions tidak menjadi sampel independen, NE bukan nol atau
bukti kesetaraan, serta skenario p/CI tidak menggantikan inferensi aktual.
Asumsi provider, missing, kegagalan, komponen NE dan biaya unknown tetap
ikut dalam pembahasan. Skill tidak memberi izin paid call atau unggah naskah.

Upstream K-Dense meminta atribusi artikel tooling bila kontribusinya material.
Rekaman bibliografisnya perlu diverifikasi saat penulisan; lihat PROVENANCE
per skill. Task pemasangan ini tidak menambahkan referensi ke naskah TA.

## Verifikasi dan aktivasi

[Bukti TOOLS-TA-02](../../agent-tooling/TOOLS-TA-02-verification.json)
mencatat validasi frontmatter/TOML, kesamaan source/aktif, installer,
hash berkas yang dipertahankan dan batas review. Panduan konfigurasi diperiksa
pada [dokumentasi resmi subagent](https://learn.chatgpt.com/docs/agent-configuration/subagents)
tanggal 29 Desember 2026. Tidak ada field assignment skill baru yang dibuat.

Skill baru tersedia untuk discovery pada giliran berikutnya; mulai sesi
Codex baru untuk memuat ulang instruksi role dan memeriksa katalog aktual.
Pemasangan berkas bukan bukti discovery atau efektivitas skill pada naskah.
Laporan TA baru ditulis setelah penugasan DOC-01 berikutnya dari peneliti.
