# OPS-01 — Insiden deployment dan penutupan production

Tanggal: 30 November 2026. Status: **DONE atas acceptance pengguna**. Scope penutupan: deployment RAG/Qdrant di Lighthouse bersama KotobaHub, pemulihan source dan index, diagnosis operasional, serta pemisahan readiness operasional dari status inference per mode. Pengguna meminta penutupan setelah melaporkan pemeriksaan production berhasil. Perubahan baseline sesudah diagnosis tetap harus dipublikasikan dan dipasang sebagai rilis baru.

## Bukti yang tersedia

Operator melaporkan bahwa loader pada production menghasilkan:

```text
Source corpus: OK
Rubric bundle: OK
```

Setelah index dipindahkan dan service utama RAG dinyalakan, operator melaporkan:

```json
{"live":200,"qdrant":200,"indexPoints":394,"readiness":503}
```

Hasil tersebut membuktikan sebatas pemeriksaan yang dijalankan operator: proses hidup, akses Qdrant, jumlah point dan pemeriksaan lain yang diwajibkan `check` versi saat itu. Readiness 503 memakai semantik lama yang menunggu keberhasilan request setiap mode; tidak membuktikan kegagalan koneksi model. Agent tidak mengakses server atau menjalankan deployment production.

[Bukti lokal 29 November](OPS-01-verification.json) dan [bukti image](OPS-01-image.json) tetap historis. Hasil unit/integrasi lokal tidak diubah menjadi bukti reboot, beban atau provider production. Penutupan ini mengikuti acceptance pengguna, dengan keterbatasan di bawah tetap tercatat.

## Insiden, penyebab, dan penyelesaian

| Gejala | Penyebab yang diketahui | Penyelesaian dan batas bukti |
| --- | --- | --- |
| Preflight menolak total RAM container | App 1.536 MiB + MySQL 1.024 MiB + RAG/Qdrant 1.024 MiB berjumlah 3.584 MiB, melewati budget awal 3.072 MiB. | Pengguna menerima batas 3.584 MiB (3,5 GiB). Script dan `deploy.json` production harus sama-sama diperbarui. Sisa nominal sekitar 512 MiB pada host 4 GiB belum membuktikan kapasitas beban. |
| RAG restart dengan `Konfigurasi tidak valid: UC02_RUBRIC_BUNDLE` | Diagnostik loader menghasilkan `ENOENT` pada `/app/research/corpus/data-01-v3/source-inventory.jsonl`; source belum lengkap. Error pembungkus menutupi lokasi kegagalan. | Pasang seluruh metadata dan snapshot dari arsip source privat yang cocok dengan rilis. Loader corpus dan rubric kemudian dilaporkan berhasil. |
| `source/artifacts` dimiliki root | Ownership root ditemukan saat diagnosis, tetapi tidak terbukti sebagai penyebab error `ENOENT`. | Gunakan ownership user deployment untuk pengelolaan source; direktori 0755 dan file 0644 agar UID 1000 dapat membaca. Pertahankan state writable milik UID 1000. |
| Probe collection menghasilkan HTTP 404 | Qdrant production berjalan tanpa collection fisik `kotoba_uc02_full_20261129_v3`. Migrasi corpus source tidak membawa vector index. | Cold copy storage lokal dengan Qdrant dihentikan; tidak ada embedding ulang. Setelah impor, operator melihat collection dan `check` melaporkan 394 point. |
| Restore menolak `Storage tujuan tidak kosong` meskipun daftar collection kosong | Qdrant telah membuat struktur internal pada storage. Guard memeriksa isi disk, bukan jumlah collection. | Hentikan service, simpan direktori awal sebagai `storage.before-import-20261130T004054Z`, restore ke direktori kosong, dan recreate Qdrant agar bind mount memakai direktori baru. Tidak menghapus storage awal. |
| `check` masih gagal setelah collection tersedia | Service utama `rag` masih berhenti setelah restore. Container sementara `rag-run-*` untuk melihat entries tidak menyalakan service utama. | Operator menyalakan `rag`; `check` kemudian berhasil dengan hasil di atas. |
| `OPS-01: Perintah docker gagal; periksa kondisi lokal (output disembunyikan)` | Pesan generik menggabungkan kegagalan Docker, service berhenti, dan probe aplikasi/index. | Baseline kini melaporkan tahap dan kode aman; stderr/env mentah tetap tidak dipublikasikan. Gunakan `doctor`, status, dan log tersanitasi untuk diagnosis. |
| Readiness tetap 503 setelah pemeriksaan dasar berhasil | Implementasi lama menunggu request baru sukses pada seluruh mode yang diizinkan dalam proses yang sama. Restart mereset riwayat dan replay tidak mengisinya. | Readiness operasional dipisahkan dari status inference. Tidak perlu menjalankan request berbayar hanya untuk membuat readiness hijau. |

## Perbaikan baseline

- `ops.py deploy` memvalidasi startup/source/rubric/index melalui image candidate sebelum cold backup dan penggantian RAG. Pemeriksaan memakai konfigurasi dan permission container, tanpa inference.
- `ops.py doctor` menjalankan preflight dan validasi startup image aktif, lalu probe container aktif. Diagnosis menunjukkan tahap gagal dengan kode aman, tanpa mencetak secret.
- `ops.py check` memerlukan readiness operasional 200 pada baseline baru, bersama pemeriksaan liveness, Qdrant, corpus, point dan dimensi. Daftar collection saja tidak cukup untuk menyatakan runtime siap.
- `/health/ready` terautentikasi melaporkan kesiapan operasional: mode terkonfigurasi tersedia, corpus sesuai, service tidak shutdown, serta pemeriksaan Qdrant terbatas untuk mode RAG (metadata/config/indexes dan exact count; maksimal 5 detik, response dibatasi 64 KiB, tanpa redirect/retry). Probe hanya membaca; tidak membuat collection, melakukan embedding, atau memanggil LLM.
- `/health/inference` terautentikasi melaporkan observasi tiap mode pada proses saat ini, terpisah dari readiness. Status awal `UNOBSERVED` tidak menggagalkan kesiapan operasional. Setiap entry memuat `mode`, `status` (`UNOBSERVED`, `SUCCEEDED`, `FAILED`), `observedAt` dan `lastFailureCode` aman. Hanya penyelesaian execution baru yang memperbarui observasi; replay tidak memperbaruinya dan restart meresetnya. Endpoint status tidak memicu inference.
- [Panduan SSH](../cicd/deployment-production-ssh.md) dilengkapi pemasangan source privat lengkap, penjelasan asal release env, pemulihan storage yang terlanjur diinisialisasi, recreate bind mount, dan startup RAG utama setelah migrasi.

[Bukti hardening 30 November](OPS-01-hardening-verification-20261130.json) mencatat verifikasi lokal perubahan baseline, terpisah dari hasil operator dan bukti historis.

Perubahan ini tidak mengubah model, mode, threshold, corpus, retry, atau accounting penelitian. [Pembaruan binding sumber](OPS-01-hardening-bindings-20261130.json) mencatat sepuluh perubahan hash pada manifest kandidat DS/EVAL akibat perubahan controller/validator health; kasus, label, rubric, protokol dan bukti historis tetap. Pasang `ops.py` dan image baru dari artifact rilis yang sama karena checksum binding diverifikasi. Output readiness 503 di atas tetap merupakan bukti versi lama; belum ada laporan operator bahwa baseline baru sudah dipasang di target.

## Operasi pending dan tindak lanjut

Operasi sebelumnya berada pada tahap `replace`. `check` yang berhasil tidak otomatis menyelesaikan pending atau mempromosikan candidate menjadi rilis aktif. Cocokkan `.operations/pending.json`, `release.env`, `release.candidate.env`, image container, health dan ledger. Gunakan `status` dan `doctor`. Doctor membandingkan image container dengan `release.env`, melaporkan `imageMatchesRelease`, dan gagal dengan `RELEASE_STATE_MISMATCH` jika berbeda tanpa memutasi pending. Jangan menghapus pending atau memakai `acknowledge` sebagai pengganti pemeriksaan. `acknowledge` hanya mengarsipkan pending setelah operator menyatakan keadaan aman, tanpa mengeksekusi deploy, memperbaiki ledger, atau mempromosikan image. Finalisasi recovery tersebut belum dilaporkan operator.

Hal berikut tetap belum dibuktikan oleh laporan ini dan dicatat sebagai tindak lanjut operasi, bukan klaim hasil: pengukuran load/RAM bersama, DNS/HTTPS aplikasi ke RAG dan egress TLS dari Lighthouse, inference nyata dan kuota provider sesuai budget, secret rotation, persistent SSD setelah reboot, serta restore dan replay ledger menyeluruh pada target. Region/retensi, served revision dan billing yang belum terverifikasi tetap unknown/null. Tidak ada paid call, provisioning, perubahan database aplikasi, atau pengujian production oleh agent dalam pengerjaan dokumentasi dan perbaikan baseline ini.
