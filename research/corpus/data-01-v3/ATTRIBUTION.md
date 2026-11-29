# Atribusi sumber corpus DATA-01 v2

Corpus: materi KotobaHub published/current pada snapshot N5/N4 yang disebut `manifest.json`. Identitas source, UUID, locale, revisi, source refs dan checksum per dokumen ada pada `source-inventory.jsonl` dan `provenance.json`. Materi bilingual merupakan hasil kurasi/authoring KotobaHub dengan bantuan AI dan persetujuan isi peneliti, bukan validasi ahli manusia independen.

| Sumber | Peran dan atribusi | Deklarasi yang tersedia |
| --- | --- | --- |
| KotobaHub | Narasi/terjemahan EN–ID, contoh dan reading yang tercatat pada seed BIL-02/BIL-04 | Penggunaan penelitian internal diterima pemilik proyek; asal referensi eksternal tetap dipertahankan |
| JMdict, Electronic Dictionary Research and Development Group | Identitas lexical, ejaan, bacaan, POS dan gloss yang dikurasi; [halaman sumber](https://www.edrdg.org/jmdict/j_jmdict.html) | Snapshot deklarasi CC-BY-SA 4.0 disalin pada `licenses/JMDICT-licence.html` |
| Yomitan JLPT Vocab, stephenmk; daftar JLPT Jonathan Waller menurut README snapshot | Sinyal JLPT, bukan penetapan resmi level internal; [repository sumber](https://github.com/stephenmk/yomitan-jlpt-vocab) | Snapshot CC-BY-SA 4.0 disalin pada `licenses/YOMITAN-LICENSE.txt` |
| Bunpro | Referensi inventaris deck serta grammar Structure/About/Caution; URL per grammar/deck tetap ada pada ledger | Izin penggunaan ulang belum terkonfirmasi; tidak ada pemberian lisensi yang diasumsikan |
| Tae Kim, Japanese Grammar Guide | Penjelasan sekunder dari PDF lokal dan situs pendamping yang tercatat pada source refs | Lisensi PDF belum tercatat; tidak diklaim terkonfirmasi |

Berkas lisensi adalah salinan snapshot lokal yang sudah ada, bukan hasil verifikasi kebijakan terbaru situs. Perubahan dari sumber meliputi seleksi, kurasi level/relasi lesson, representasi canonical/localized, dan terjemahan EN–ID. Proyeksi RAG membuang comprehension checks; normalisasi Unicode dan pemotongan chunk belum dilakukan. Semua atribusi asli yang tersedia tetap dapat dilacak melalui ledger.

Penggunaan internal mengikuti `USAGE-POLICY.md` dan keputusan peneliti yang terikat checksum. Corpus ini tidak disahkan untuk redistribusi publik; penetapan ini tidak menyatakan bahwa seluruh hak atau kewajiban materi gabungan telah dikonfirmasi secara hukum.

Refresh 29 November 2026 mencakup 76 lesson published/current. KANJIDIC2/EDRDG menjadi sumber metadata kanji; deklarasi CC-BY-SA 4.0 disalin ke `licenses/KANJIDIC2-licence.html`. Source refs per dokumen tetap otoritatif untuk atribusi.
