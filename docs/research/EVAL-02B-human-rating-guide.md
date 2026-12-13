# EVAL-02B — Panduan penilaian manusia

Untuk melanjutkan review manusia v2 pada cohort yang sama, gunakan
[workspace audit dampak](EVAL-02B-human-rating-audit.md): 497 posisi dapat dibawa
sebagai usulan dan 112 komponen memerlukan konfirmasi/revisi. Mulai dari
`artifacts/eval-02/eval02b-v2-human-audit-20261213/human/START_HERE.md`, bukan lembar
v1 atau template v2 kosong. Tidak ada skor pengganti yang ditentukan agent.

Untuk penilaian ulang setelah audit 13 Desember 2026, gunakan
[panduan bersama v2](../../research/evaluation/eval-02-v2/scoring-guide.md) dan
[paket baru](EVAL-02B-instrument-v2.md). Panduan di bawah adalah prosedur paket v1;
jangan mengubah lembar kerja atau arsip frozen v1 untuk menerapkan aturan v2.
Rating ulang ADR harus mencatat bahwa hasil Codex v1 sudah terlihat.

Nilai 87 output yang tersedia pada 72 paket anonim. Jadwal memuat 96 slot;
sembilan slot tanpa output tetap dipertahankan. Rating manusia belum diisi.
Gunakan `index.md` untuk membuka satu paket pada satu waktu dan `rubric.json`
sebagai acuan penilaian. Identitas mode tidak diperlukan untuk memberi rating.

## Berkas kerja

- `reading/`: 72 halaman bacaan, satu per parent. Parent dapat mempunyai dua
  child, yaitu normalize dan recommend; nilai masing-masing child.
- `rating-sheet.json`: template awal yang dipertahankan sebagai acuan.
- `working/rating-sheet.json`: salinan yang Anda isi. Cari `reviewId` lengkap
  dari halaman bacaan, lalu isi child dengan operasi yang sesuai.
- `working/timing.csv`: catatan waktu aktif per child untuk mengukur kapasitas
  manual fallback. Isi `activeSeconds` dari waktu kerja aktual, di luar jeda.
- `assessment.schema.json`: bentuk objek claims, ratings dan rationale.

Paket manusia tidak memuat mapping privat atau hasil judge. Selama penilaian,
jangan membuka direktori `private`, paket judge, hasil Codex, atau ekspor run
yang memuat identitas mode. Isi domain/evidence kadang dapat mengungkap perlakuan
secara tidak langsung; jangan mengubah teks untuk menyembunyikannya.

## Langkah penilaian

1. Baca `domainInput`, `domainOutput`, `suppliedEvidence`, lalu
   `evaluatorReference` pada child yang berstatus `READY_FOR_RATING`.
   Teks output dan evidence dipertahankan dari pesan generator aktual.
2. Inventaris seluruh klaim faktual atomik pada output ke `claims`, termasuk
   kunci soal, koreksi, tuple materi, alasan rekomendasi dan klaim skill.
   Jangan hanya mengambil beberapa contoh dari daftar soal yang panjang.
3. Nilai tujuh komponen di bawah dan isi alasan konkret pada `rationale`
   untuk setiap komponen, termasuk alasan N/A atau NE.
4. Simpan bertahap pada salinan kerja. Jangan mengubah `reviewId`, operasi,
   `packetStatus`, isi `packet`, jumlah parent/child atau urutannya.
5. Untuk `OUTPUT_UNAVAILABLE`, pertahankan child dan nilai kosong template;
   jangan memberi skor semantik atau mengganti dengan output lain. N/A versus
   NE dari outcome akan dipulihkan melalui mapping privat setelah penguncian.

| Komponen | Dasar penilaian |
| --- | --- |
| `faithfulness` | Klaim SUPPORTED dibagi seluruh klaim yang dapat dinilai dari supplied evidence aktual. |
| `answer_correctness` | Kebenaran terhadap reference dan policy; pada evaluate, skor learner bukan skor kualitas evaluator. |
| `target_skill_adherence` | Kesesuaian dengan target skill/katalog dan batas reference kasus. |
| `difficulty_fit` | Kesesuaian difficulty/level; pada normalize wajib N/A. |
| `response_relevancy` | Keluaran menjawab permintaan tanpa materi pengalih. |
| `profile_alignment` | Selaras dengan sinyal profil yang tersedia; N/A dengan alasan bila tidak ada sinyal relevan. |
| `syllabus_compliance` | Skill dan materi berada dalam katalog N5/N4 yang diizinkan. |

Untuk enam komponen selain faithfulness, gunakan anchor `0`, `0.5`, atau `1`
sesuai `rubric.json`. Terima parafrasa Jepang dan variasi kana/kanji yang sah;
nilai makna, grammar dan naturalness sesuai reference, bukan preferensi gaya.
Jangan menghitung atau mengisi komposit Q secara manual. Difficulty normalize
N/A dan Q onboarding null dipertahankan tanpa pembagian ulang bobot.

## Bentuk isian

Setiap klaim memuat `id` unik, `outputPointer` berupa JSON Pointer ke bagian
output, `verdict`, `suppliedEvidenceIds`, dan `reason`. Pilih verdict
`SUPPORTED`, `UNSUPPORTED`, atau `UNASSESSABLE`. Gunakan ID evidence lokal
yang benar-benar ada pada packet: `input`, `instructions`, atau `context-N`.
Klaim SUPPORTED wajib mempunyai dukungan; reference evaluator tidak boleh
dimasukkan sebagai supplied evidence. Fakta yang benar tetapi tanpa dukungan
dapat menjadi UNSUPPORTED pada faithfulness dan tetap benar pada correctness.
Jelaskan klaim UNASSESSABLE agar klaim sulit tidak dikeluarkan tanpa alasan.

Contoh format berikut sintetis, bukan penilaian salah satu output pilot:

```json
{
  "status": "OK",
  "value": 0.5,
  "numerator": null,
  "denominator": null,
  "reason": null
}
```

Untuk faithfulness, `numerator` adalah jumlah SUPPORTED, `denominator` adalah
jumlah SUPPORTED + UNSUPPORTED, dan `value` adalah rasionya. UNASSESSABLE
dilaporkan tetapi tidak masuk denominator. Bila denominator nol, gunakan
`NOT_EVALUABLE`, `value: null`, numerator/denominator nol, serta alasan
`NO_VERIFIABLE_CLAIMS`. Jangan mengisi skor satu otomatis.

Untuk N/A, gunakan `status: "NOT_APPLICABLE"`, `value: null`,
`numerator: null`, `denominator: null`, serta alasan yang spesifik.
Untuk rating yang belum dapat dinilai, gunakan `NOT_EVALUABLE` dengan null
dan alasan; jangan mengganti missing dengan skor nol. Isi `rationale` sebagai
penjelasan penilaian, sedangkan field `reason` pada rating OK tetap null.

## Penguncian sebelum judge

Setelah seluruh output yang dapat dinilai telah ditinjau, isi `humanRaterId`
dengan identitas penilai yang sebenarnya dan `frozenAt` dengan waktu ISO 8601
aktual. Jangan mengisi tanggal mundur. Simpan catatan waktu aktif secara aktual.
Mintalah pemeriksaan kelengkapan dan konsistensi struktur sebelum hasil judge
dibuka; kelulusan pemeriksaan struktur tidak membuktikan kebenaran semantik.

Sesudah pemeriksaan, arsipkan salinan final di lokasi baru dan catat SHA-256,
waktu, identitas penilai, serta attestasi bahwa penilai belum melihat hasil judge.
Contoh command pencatatan hash dari direktori manusia:

```bash
sha256sum working/rating-sheet.json working/timing.csv
```

Jangan menimpa arsip frozen. Koreksi berikutnya menyimpan versi sebelum/sesudah
dan alasan, termasuk apakah hasil judge sudah terlihat. Adapter saat ini belum
menyediakan seal/import rating manusia otomatis; field timestamp sendiri tidak
membuktikan urutan paparan. Beri lokasi berkas final dan catatan blinding untuk
melanjutkan validasi, penguncian serta ekspor tugas judge.

Sesudah rating manusia dikunci, operator menjalankan judge sesuai
[panduan ekspor/impor](EVAL-02-judge-adapter.md). Sesi percakapan implementasi
ini tidak digunakan sebagai judge. Peneliti tetap memberi acceptance akhir atas
ICC/CI, audit selisih dan pilihan judge atau manual fallback.
