# DATA-03 — Promosi index dengan asumsi revision HF

Tanggal: 30 November 2026. Status: **kedua index lokal dipromosikan**. Keputusan pengguna: “Terima asumsi bahwa HF melayani versi tersebut, lalu promosikan index saat ini”. Scope meliputi acceptance dan promosi alias untuk dua candidate refresh 29 November, dengan dependensi DATA-03 dan STORE-01. EVAL-02 tetap dihentikan; task ini tidak menjalankan pilot atau freeze.

## Keputusan revision

[Acceptance](../../research/indexing/data-03-v2/promotion-acceptance-20261130.json) menerima asumsi HF `hf-inference` melayani `BAAI/bge-m3` pada commit Hub `5617a9f61b028005a4858fdac845db406aefb181`, termasuk tokenizer pada revision yang sama. Commit sumber diperiksa pada sesi sebelumnya melalui [API metadata BGE-M3](https://huggingface.co/api/models/BAAI/bge-m3); [ModelInfo](https://huggingface.co/docs/huggingface_hub/package_reference/hf_api#huggingface_hub.hf_api.ModelInfo) mendefinisikan SHA sebagai revision repository. Ini sumber identitas artefak, bukan konfirmasi deployment provider.

Processing diterima sebagai asumsi default endpoint HF dengan request `normalize=true`, `truncate=false`. Revision implementasi processing belum diketahui; commit library FlagEmbedding tidak dinyatakan sebagai versi serving HF. Model generator dan reranker tidak berubah.

Ketiga field `embeddingModelRevision`, `tokenizerRevision`, `processingRevision` tetap null pada manifest dan metadata index. `servedRevisionsVerified=false` tetap berlaku. Penerimaan ini menggantikan syarat revision non-null **untuk promosi target yang dicatat saja**; bukan persetujuan freeze atau konfirmasi provider. Gate penelitian lainnya, termasuk qrels, sign-off DS-01, judge/ICC dan identitas inference sebelum main, tetap terbuka.

## Hasil aktual

| Alias aktif | Physical collection | Point |
| --- | --- | ---: |
| `kotoba_active_syllabus` | `kotoba_data03_full_20261129_v2` | 392 |
| `kotoba_active_evaluation` | `kotoba_uc02_full_20261129_v3` | 394 |

[Bukti promosi](runs/2026-11-30-index-promotion/promotion.json) merekam acceptance/checksum, command CLI, validasi sebelum/sesudah, serta alias dan collection sebelum/sesudah. Server lokal Qdrant 1.20.2 awalnya tidak memiliki alias. Validasi memeriksa seluruh point, schema/metadata, count, digest, vector, hard filters dan stored-vector search smoke. Kedua alias terpasang dan diverifikasi kembali. Masing-masing pertukaran alias atomik; keduanya bukan transaksi lintas alias.

Collection lama `kotoba_data03_full_v1` (98 point), kedua manifest index, fingerprint dan isi collection tetap sama. Promosi hanya mengubah alias, lalu dua state beserta salinan state evaluasi pada bundle rubric dan empat pointer lokal diperbarui dengan binding acceptance/evidence. Journal/cache/report ingestion historis tidak ditulis ulang. Total panggilan inference baru: **0**. Tidak ada embedding ulang, query embedding, reranker, generator, judge, perubahan `.env` atau deployment publik. Runtime tetap memakai pin manifest fisik yang sudah dikonfigurasi; alias promosi tidak otomatis mengaktifkan service.

## Guard dan reproduksi

`parsePromotionAcceptance()` melakukan validasi strict atas keputusan, provider/model/endpoint, asumsi, fingerprint manifest dan alias. Field tambahan/coercion, target berbeda, empty index dan HYBRID ditolak. Tanpa acceptance, guard lama tetap menolak revision null. Acceptance tidak melewati validasi isi atau membuat manifest baru. CLI hanya menerima `--revision-acceptance` pada operasi `promote`, dan plan wajib `ALL`; sample tidak dapat dipromosikan.

Command yang dijalankan tercatat pada evidence. Untuk memeriksa atau mengulang promosi secara eksplisit pada lingkungan lokal yang sama:

```bash
QDRANT_ENABLED=true node --import tsx --env-file-if-exists=.env --input-type=module - promote --job artifacts/data-03/full-20261129-v2 --alias kotoba_active_syllabus --revision-acceptance research/indexing/data-03-v2/promotion-acceptance-20261130.json <<'JS'
if (process.env.QDRANT_API_KEY === '') delete process.env.QDRANT_API_KEY;
await import('./src/bootstrap/index-cli.ts');
JS

QDRANT_ENABLED=true node --import tsx --env-file-if-exists=.env --input-type=module - promote --job artifacts/data-03/rubric-20261129-v3 --alias kotoba_active_evaluation --revision-acceptance research/indexing/data-03-v2/promotion-acceptance-20261130.json --preparation-pointer rubric-current.json --rubric-bundle research/rubrics/uc-02-v3/bundle.json --rubric-bundle-sha256 e437414b83779a496a2f937174db96f199c1e1b84cfe77dace94e4e618d02adf <<'JS'
if (process.env.QDRANT_API_KEY === '') delete process.env.QDRANT_API_KEY;
await import('./src/bootstrap/index-cli.ts');
JS
```

Tidak perlu menjalankan replay ingestion setelah promosi: collection beralias menolak `assertWritable()` dan upsert. Perubahan konten/config berikutnya memakai candidate fisik baru dan acceptance baru bila diperlukan.

## Verifikasi

Tiga test unit acceptance dan sembilan regresi unit storage lulus (termasuk 16 variasi acceptance invalid). `npm run test:store` lulus 11 test pada Qdrant sementara: acceptance scoped, null tetap, corrupt content ditolak, alias tetap saat gagal, guard write/delete dan lifecycle existing. Container/volume test dibersihkan. Test pertama di sandbox dibatasi subprocess/network; pengulangan dengan akses test yang sesuai lulus. `npm run check` lulus pada Node 24.22.1: checks, 925 unit test dan build; 11 integrasi storage juga diulang dan lulus pada runtime tersebut. Shell default Node 20.20.0 sempat menghentikan suite penuh karena pola glob test tidak didukung; pemeriksaan diulang dengan PATH Node 24 tanpa mengubah instalasi. Pin proyek 24.22.3 belum tersedia pada sesi ini. Pemeriksaan akhir repository dicatat pada [verification](index-promotion-20261130-verification.json). Bukti teknis ini tidak mengukur agreement judge, kualitas pedagogis atau kompatibilitas semantik provider pada revision asumsi.
