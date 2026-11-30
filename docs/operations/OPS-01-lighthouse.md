# OPS-01 — Operasi RAG pada Lighthouse bersama KotobaHub

Implementasi awal: 29 November 2026. Penutupan: 30 November 2026, **DONE atas acceptance pengguna**. Dependensi: API-01, INF-02, STORE-01, OBS-01. Target pengguna: TencentCloud Lighthouse Starter Type, 2 vCPU, RAM 4 GB, Cloud SSD 60 GB, satu host dengan KotobaHub. Operator telah melaporkan loader corpus/rubric berhasil dan `check` production menghasilkan live 200, Qdrant 200, 394 point serta readiness 503 pada semantik lama. [Laporan insiden dan penutupan](OPS-01-production-incidents-20261130.md) mencatat penyebab, penyelesaian, perubahan baseline, dan batas acceptance. Pengukuran load, TLS/provider serta recovery target yang belum teruji tetap dinyatakan terbuka.

## Topologi dan kapasitas

Caddy existing pada host meneruskan hostname HTTPS RAG ke `127.0.0.1:3001`. Container RAG mendengarkan port 3000, berbeda dari port host 3000 aplikasi. Qdrant hanya berada pada network bridge project `kotoba-hub-rag`, tanpa port REST/gRPC host. Aplikasi mengakses hostname HTTPS melalui konfigurasi INT-01, karena validator aplikasi menolak HTTP selain loopback. Tidak ada perubahan source/database aplikasi atau penggantian transport otomatis.

| Komponen | Batas awal produksi | Catatan |
| --- | --- | --- |
| RAG | RAM 512 MiB, CPU 0,5, V8 heap 320 MiB | Satu proses Node, HTTP concurrency 2, provider/retrieval concurrency 1 |
| Qdrant | RAM 512 MiB, CPU 0,5 | Search thread 1, DENSE 1024, CPU; bukan inference lokal |
| Container lain | Maksimal total 2.560 MiB | Harus ditinjau operator untuk app/MySQL/pekerjaan ops |
| Host | Sisa nominal sekitar 512 MiB pada mesin 4 GiB | OS, Docker, Caddy, cache, helper backup; cek kapasitas aktual RAM yang dijual sebagai 4 GB |
| Disk | Reserve minimum 8 GiB per filesystem | SSD 60 GB juga dipakai OS, image/build cache, MySQL dan backup |

Keputusan pengguna 30 November 2026 menaikkan batas konfigurasi preflight dari 3.072 menjadi 3.584 MiB (3,5 GiB). Template `deploy.json` memakai `maxContainerMemoryMiB: 3584`; konfigurasi lama dengan budget lebih rendah tetap berlaku sampai diubah operator. `ops.py` menolak deploy jika total limit container lain ditambah 1.024 MiB RAG/Qdrant melampaui budget yang dikonfigurasi, atau container lain tanpa limit.

Compose aplikasi referensi terbaru memberi app limit 1.536 MiB dan MySQL 1.024 MiB: bersama RAG/Qdrant totalnya 3.584 MiB. Kombinasi ini memenuhi batas baru bila tidak ada container lain yang berjalan di luar project RAG. Job migration/seed harus dijadwalkan terpisah. Ini perhitungan limit, bukan bukti kapasitas workload; sisa nominal host turun menjadi sekitar 512 MiB. Bukti lokal 29 November tetap historis dengan budget 3.072 MiB; perubahan ini tidak mengklaim uji beban atau acceptance Lighthouse.

Build/install/checks berlangsung di runner GitHub, bukan di Lighthouse. Tidak ada weights, CUDA, Python inference handler atau GPU. Python >=3.11 pada host hanya menjalankan tooling operasi standard library. Gunakan Linux amd64, Docker Engine dan Compose >=2.30 yang mendukung `env_file.format: raw`. App/Qdrant dipin digest; tag rilis unik menyertakan commit/run/attempt, deploy selalu memakai digest.

## Paket source dan CI privat

Runtime UC-02 memanggil loader corpus yang memverifikasi source approved lengkap. Karena snapshot berada di `artifacts/` yang diabaikan Git, fresh checkout CI perlu snapshot internal. Buat paket dari checkout yang telah memiliki snapshot terverifikasi, memakai Node/npm pin proyek:

```sh
node tools/ops-01/release.mjs source artifacts/ops-01/corpus-export
tar -czf artifacts/ops-01/rag-source-v3.tar.gz -C artifacts/ops-01/corpus-export/source research artifacts
sha256sum artifacts/ops-01/rag-source-v3.tar.gz
```

Paket `source` memuat corpus current v3, metadata/atribusi/lisensi dan empat snapshot files yang dipin manifest. Tidak memuat answer key, label dataset, profil learner, provider secret atau vector weights. Raw source hanya berizin penelitian internal. Simpan arsip pada **release repository GitHub private**, contoh tag `ops-corpus-v3`, asset `rag-source-v3.tar.gz`, lalu isi variables berikut. Jangan unggah ke repository/release publik. Jika repository service publik, isi `CORPUS_REPOSITORY` dengan repository data privat dan secret `CORPUS_READ_TOKEN` read-only dengan akses contents ke repository tersebut; pada repository service privat keduanya boleh kosong agar memakai repository/token workflow yang sama. Workflow memeriksa visibility private sebelum download. Agent tidak mengunggah asset atau membuat release eksternal. Pisahkan direktori `corpus-export` privat dari paket publish agar source mentah tidak ikut diunggah sebagai artifact.

| Variable repository | Isi |
| --- | --- |
| `CORPUS_REPOSITORY` | Opsional owner/repo privat untuk source, default repository service |
| `CORPUS_RELEASE_TAG` | Tag release privat berisi asset source |
| `CORPUS_ARCHIVE_SHA256` | SHA-256 arsip persis yang diunggah, 64 hex |
| `DOCKERHUB_USERNAME` | Namespace Docker Hub, lowercase |
| `DOCKERHUB_REPOSITORY` | Nama repository RAG, terpisah dari aplikasi |

`Quality and publish` berjalan pada PR dan push main. Tahap quality memasang lock/npm pin, mengambil snapshot, memeriksa checksum seluruh arsip dan setiap file terhadap manifest Git sebelum menulis snapshot ignored, menjalankan `npm run check`, integrasi dependency outage TEST-02, test OPS, build image dan smoke/restore Docker. Provider tests memakai fixture, tanpa secret inference. Publish hanya setelah push main lulus; runner publish menghasilkan image linux/amd64 berlabel commit dan artifact `rag-release` (digest, checksum binding, Compose, ops.py, rubric serta pointer/manifest source). Raw snapshot tidak dimasukkan ke artifact publish. Cegah pemakaian ulang direktori paket yang telah diisi source saat mengunggah artifact manual.

Secret CI publish: `DOCKERHUB_TOKEN` dengan izin push hanya ke repository yang diperlukan. Pakai repository image privat bila memuat asset internal. `contents: read` cukup untuk download source dari repository privat yang sama; repository source terpisah memerlukan token contents read-only yang dijelaskan di atas. Versi actions dipin commit mengikuti referensi deployment KotobaHub lokal. Kegagalan quality menahan publish, tanpa bypass suite.

## Bootstrap VPS

Langkah berikut adalah prosedur operator setelah meninjau hostname, budget host dan paket rilis. Deployment target telah dilaporkan operator pada 30 November; agent tidak mengaktifkan service dari workspace lokal.

1. Periksa `free -m`, `df -h`, `docker stats --no-stream`, CPU/memory pressure, `docker compose version`, arsitektur, kapasitas MySQL, ruang image/cache dan backup. Tetapkan budget container aplikasi sebelum menambah RAG. Gunakan filesystem SSD POSIX persistent; jangan gunakan tmpfs/NFS untuk state produksi. Paket snapshot lokal tidak membawa vector index; pindahkan Qdrant existing secara terpisah seperti bagian berikut.
2. Buat `/opt/kotoba-hub-rag` dimiliki operator, mode 0700 dan `/var/backups/kotoba-hub-rag` mode 0700. User deploy memerlukan akses Docker, Python >=3.11 dan izin direktori tersebut. Akses Docker setara akses administratif host; batasi akun/SSH key dan simpan fingerprint host melalui kanal operator tepercaya.
3. Ambil artifact `rag-release` dari run push-main yang lulus, tinjau isinya lalu pasang `compose.production.yaml`, `infra/`, `scripts/`, `runtime/`, `source/` dan `release.json` pada direktori deployment. Lengkapi `source/` dari paket privat di atas. Pertahankan direktori source/runtime 0755 dan files 0644 untuk container UID 1000; direktori deployment tetap 0700. Metadata source harus cocok dengan rilis; loader memeriksa isi snapshot, bukan sekadar keberadaan berkas.
4. Salin template `deploy/production/deploy.json.example` menjadi `deploy.json`, isi `imageRepository` sesuai Docker Hub. Salin `app.env.example` menjadi `app.env`, `qdrant.env.example` menjadi `qdrant.env`, lalu isi secret. Buat `release.env` berisi hanya `RAG_IMAGE=docker.io/NAMESPACE/REPOSITORY@sha256:DIGEST` dari `release.json`. Semua `deploy.json`, `app.env`, `qdrant.env`, `release.env` harus milik user deploy, mode 0600. File env dibaca Compose raw, tidak pernah di-`source` sebagai shell.
5. `API_SERVICE_TOKEN`: random printable 16–512 karakter tanpa whitespace. Isi token yang sama sebagai `RAG_SERVICE_TOKEN` di aplikasi. `HF_TOKEN` berizin inference dan `OPENAI_API_KEY` hanya di `app.env`. `QDRANT_API_KEY` harus sama dengan `QDRANT__SERVICE__API_KEY` pada `qdrant.env`. Pakai token berbeda untuk service, HF, OpenAI dan Qdrant. Hindari placeholder template. Pertahankan `API_SERVICE_ID=kotobahub` saat rotasi token agar namespace replay tidak berubah.
6. Buat direktori state dan berikan ownership UID/GID 1000. Jangan memakai chmod 777:

```sh
sudo install -d -o 1000 -g 1000 -m 0700 /opt/kotoba-hub-rag/state/observability
sudo install -d -o 1000 -g 1000 -m 0700 /opt/kotoba-hub-rag/state/qdrant/storage
sudo install -d -o 1000 -g 1000 -m 0700 /opt/kotoba-hub-rag/state/qdrant/snapshots
```

7. Login Docker Hub di VPS menggunakan token pull-only melalui `docker login --password-stdin`; jangan kirim credential registry melalui workflow deploy. Pull digest RAG dan Qdrant yang dipin. Mulai Qdrant, pindahkan/index-verify corpus, lalu mulai RAG. Dari `/opt/kotoba-hub-rag`:

```sh
docker compose --env-file release.env -f compose.production.yaml config --quiet
docker compose --env-file release.env -f compose.production.yaml pull
docker compose --env-file release.env -f compose.production.yaml up -d qdrant
# Pindahkan index existing dan verifikasi seperti bagian migrasi sebelum app diaktifkan.
docker compose --env-file release.env -f compose.production.yaml up -d --no-build --wait --wait-timeout 90 rag
python3 scripts/deployment/ops.py check
```

`check` memeriksa budget/disk, liveness, Qdrant readyz, collection fisik, jumlah point dan dimensi dense, serta kecocokan corpus API. Ini bukan audit digest seluruh vector/payload atau konfirmasi served model. Qdrant nonroot dapat mencatat kegagalan menulis marker `.qdrant-initialized` di workdir image; readiness, storage write dan restore harus tetap lulus. Jangan menyelesaikan permission storage dengan menjalankan seluruh RAG sebagai root.

## Memindahkan index tanpa embedding ulang

Manifest default menunjuk `kotoba_uc02_full_20261129_v3`, 394 point, corpus `uc-02-rubric-v3`. Model/served revisions yang null tetap null; tidak ada alias promotion atau freeze. Pilih manifest corpus lain secara eksplisit melalui versi paket baru, jangan mengubah `API_CORPUS_VERSION` saja.

Pindahkan **snapshot collection Qdrant 1.20.2** atau cold copy seluruh storage dari instance current yang telah dihentikan ke instance tujuan terpisah. Jangan menyalin direktori aktif saat writer berjalan. Untuk snapshot, ikuti API create/download/recover Qdrant dan sertakan `api-key` melalui environment lokal/secret file, bukan log atau argumen yang dipublikasikan. Recovery hanya ke collection fisik tujuan yang telah dikonfirmasi kosong; larang overwrite collection aktif. Jika menggunakan cold copy named volume lokal STORE-01, hentikan instance sumber, salin seluruh isi storage dengan ownership UID 1000 ke `state/qdrant/storage` kosong, lalu mulai ulang sumber dan verifikasi target. Catat image, checksum arsip, manifest, count, payload filter dan pencarian fixture sebelum/ sesudah. Perpindahan tidak memanggil embedding atau memodifikasi database aplikasi.

Verifikasi compatibility/content digest memakai CLI STORE-01 dari checkout tooling terpisah sesuai [runbook storage](../storage/STORE-01-qdrant.md); batasi akses admin Qdrant ke tunnel/exec sementara. Runtime tidak meng-create collection atau menyembunyikan ketiadaan index. Fresh bootstrap yang belum memiliki collection akan gagal `ops.py check`; jangan menjadikannya alasan paid reindex otomatis.

## HTTPS dan integrasi aplikasi

Tambahkan hostname, misalnya `rag.example.com` yang diganti hostname milik operator. Template `deploy/production/Caddyfile.example` menambah satu block Caddy host tanpa menimpa block aplikasi. Bila mengikuti deployment KotobaHub: buat DNS Cloudflare proxied, sertifikat Origin CA yang mencakup hostname, mode Full (strict), validasi Caddy sebagai user service lalu reload. Sertifikat wildcard existing hanya boleh digunakan bila benar mencakup hostname. Buat cache rule **Bypass cache untuk seluruh hostname RAG**; response menyimpan data learner dan envelope replay. Jangan mencatat Authorization atau body pada log proxy. Pastikan tidak ada timeout proxy/CDN lebih pendek dari deadline request; contoh response-header 125 detik bukan jaminan limit CDN/plan. Mulai timeout aplikasi 30 detik sesuai INT-01 sampai diukur.

Firewall Tencent/UFW existing tetap: SSH dari operator/runner yang disetujui, HTTPS sesuai arsitektur Cloudflare aplikasi. Jangan membuka 3001, 6333 atau 6334 ke publik. RAG hanya memerlukan egress DNS dan TLS 443 ke `api.openai.com`, `router.huggingface.co`, registry Docker Hub serta endpoint pendukung registry; verifikasi certificate validation dari host/container. Jangan memakai insecure TLS, mengganti provider atau mengunduh model sebagai fallback saat egress gagal. HTTP RAG→Qdrant terbatas network bridge pada host yang sama; TLS API inference berada pada provider remote.

Ubah env deployment aplikasi sesuai kontrak INT-01 yang tersedia, lalu recreate **app aplikasi saja** melalui prosedur deployment KotobaHub:

```dotenv
AI_TRANSPORT=RAG_HTTP
RAG_BASE_URL=https://rag.example.com
RAG_SERVICE_TOKEN=SECRET_YANG_SAMA_DENGAN_API_SERVICE_TOKEN
RAG_MODE=SINGLE_STAGE
RAG_CORPUS_VERSION=uc-02-rubric-v3
RAG_TIMEOUT_MS=30000
```

`RAG_MODE` eksplisit; ketiga mode tetap tersedia pada RAG. Contoh SINGLE_STAGE adalah pilihan aktivasi aplikasi, bukan penggantian mode penelitian. Konfigurasi aplikasi lama masih memilih OPENAI langsung sampai operator mengaktifkannya. Request learner nyata dan smoke inference memerlukan scope/budget yang disetujui; jangan memakai health untuk warmup berbayar.

Liveness, `/health/ready` dan `/health/inference` memerlukan Bearer service token. Readiness operasional memeriksa mode yang terkonfigurasi tersedia, corpus sesuai, service tidak shutdown, serta Qdrant melalui pemeriksaan baca terbatas bila mode RAG diizinkan. Tidak ada inference berbayar pada probe. Pemeriksaan Qdrant dibatasi total maksimal 5 detik, berbagi probe yang sedang berjalan, dan memeriksa metadata/config index serta exact count; bukan audit penuh vector. Endpoint inference mengembalikan `modes` dengan `mode`, `status` (`UNOBSERVED`, `SUCCEEDED`, `FAILED`), `observedAt` dan `lastFailureCode` aman. Observasi berlaku pada proses saat ini; awal `UNOBSERVED` tidak menahan readiness. Riwayat inference mereset setelah restart dan replay tidak menghitungnya sebagai call baru. Pada baseline baru `check` mensyaratkan readiness 200. Respons 503 production yang dilaporkan sebelum perubahan memakai semantik lama yang menunggu sukses setiap mode; jangan mengubah bukti historis itu. Sukses readiness tidak mengonfirmasi ketersediaan provider nyata, kuota, atau kualitas pedagogis.

## Deploy rutin dan rollback

Variables pada GitHub environment `production`: `VPS_HOST`, `VPS_PORT`, `VPS_USER`, serta namespace/repository Docker Hub bila ditaruh pada level environment. Secrets environment: `VPS_SSH_PRIVATE_KEY`, `VPS_SSH_KNOWN_HOSTS`. Format known_hosts harus sesuai hostname/port SSH. Pin host key melalui sumber operator, bukan `ssh-keyscan` tanpa verifikasi. Terapkan proteksi environment/branch sesuai kebijakan owner.

Jalankan manual workflow `Deploy RAG production` pada branch main, isi ID run `Quality and publish` push-main yang lulus. Workflow memverifikasi repository asal, path workflow, event/branch, conclusion, commit serta checksum artifact; remote memeriksa repository allowlist, digest, image revision dan **hash Compose/script/runtime/source manifest yang telah dipasang**. Perubahan binding harus diprovision terarah setelah ditinjau; workflow tidak menimpa config/secret lewat SSH.

Deploy memegang lock lokal `.ops.lock`, recheck disk setelah pull, cold backup, recreate **rag saja**, health lalu commit `release.env` secara atomik. Qdrant tidak diupgrade otomatis. `.operations/pending.json` ditulis sebelum backup/mutasi. Disconnect, timeout, kegagalan health atau crash yang belum diselesaikan menahan deploy berikutnya; tidak ada retry inference, fallback mode atau rollback otomatis. SSH job mungkin berakhir sementara proses remote masih berjalan; lock dan pending adalah acuan lokal, bukan status hijau/merah runner saja.

```sh
python3 /opt/kotoba-hub-rag/scripts/deployment/ops.py status
```

Jalankan `python3 scripts/deployment/ops.py doctor` untuk preflight, validasi startup image aktif dan probe container tanpa inference. Error menampilkan tahap/kode aman; stderr dan secret mentah tetap disembunyikan. Deploy juga memvalidasi startup/source/rubric/index image candidate sebelum backup/recreate. `doctor` melaporkan `imageMatchesRelease` dan gagal dengan `RELEASE_STATE_MISMATCH` bila image container berbeda dari `release.env`, tanpa memutasi pending. Diagnosis image aktif melalui `docker inspect`, health, disk, logs tersanitasi serta rekonsiliasi ledger. Jika state sudah dinilai aman, operator dapat `ops.py acknowledge`; perintah mengarsipkan pending, tidak menjalankan deploy atau memperbaiki hasil UNKNOWN. Tidak ada replay otomatis side effect sesudah acknowledge.

Untuk rollback image: hentikan trafik/admission baru, backup state terbaru, pastikan image lama kompatibel dengan ledger/schema/config saat ini, lalu pilih digest lama melalui release yang binding-nya telah ditinjau dan workflow yang sama. Jika crash sebelum commit `release.env`, bandingkan container aktual dengan `.operations/pending.json` dan `release.previous.env`; file itu bukan bukti image masih aktif. Jangan merestore backup lama hanya untuk rollback image, karena eksekusi yang sudah diterima setelah backup dapat hilang dan terulang berbayar. Jangan memakai `docker compose down -v`, prune global atau deployment aplikasi untuk membersihkan RAG.

## Backup, restore dan retensi

```sh
python3 /opt/kotoba-hub-rag/scripts/deployment/ops.py backup
python3 /opt/kotoba-hub-rag/scripts/deployment/ops.py restore /var/backups/kotoba-hub-rag/rag-TIMESTAMP.tar.gz /opt/kotoba-hub-rag-restore
```

Buat direktori restore **kosong** terlebih dahulu, di luar deployment aktif. Backup menghentikan rag dan Qdrant sementara, memeriksa stop state, menyalin semua `state/`, `source/`, `runtime/`, `release.env`, Compose dan config Qdrant lewat helper image yang sama, memvalidasi arsip/checksum, lalu memulai hanya service yang sebelumnya berjalan. Kegagalan copy juga memulihkan service yang sebelumnya aktif. Backup pertama ini tidak mencakup riwayat di instance lain; migrasikan history dan index secara sadar. Stop app dibatasi 30 detik dan Compose 40 detik; Qdrant image yang dipin berhenti dengan exit 143 pada SIGTERM (diterima khusus Qdrant), app wajib exit 0; forced kill/OOM ditolak, diagnosis admission UNKNOWN sebelum recovery. Caller yang terputus tidak mendapat execution baru secara otomatis.

Backup mencakup seluruh admission/terminal/events/attempts/rejections/`responses/`, agar fingerprint, execution ID, hasil replay, null cost dan UNKNOWN tetap utuh. Docker console log bukan pengganti ledger. Secret provider, env app/Qdrant, `deploy.json`, script operator dan Caddy cert tidak masuk arsip; escrow secara terpisah. Restore memeriksa checksum, traversal/link/device/duplicate paths dan kelengkapan sebelum mengekstrak ke target kosong. Restore tidak menyalakan service atau menimpa state aktif. Arsip mentah memuat data learner/source internal; checksum bukan enkripsi. Enkripsi salinan di luar VPS, batasi akses dan uji pengambilan kembali.

Uji recovery di **host atau project Compose terpisah**, tanpa trafik aplikasi: pasang script operator versi yang sesuai dan secret dari escrow, verifikasi checksum binding, ganti project/port target uji agar tidak berbenturan, mulai Qdrant/RAG, cocokkan count/payload, jalankan rekonsiliasi dan replay request tersimpan yang sama tanpa inference. Jangan menjalankan dua writer terhadap direktori observability yang sama. Recovery produksi memerlukan maintenance dan inventaris semua execution sejak titik backup: admission/UNKNOWN yang hilang dari backup tidak boleh dieksekusi ulang dengan ID baru. Pertahankan surviving ledger sebagai bukti, lalu minta keputusan peneliti bila accounting tidak dapat dipulihkan.

Cadangan awal harian dan sebelum release, dengan sasaran RPO maksimal 24 jam; ini target kebijakan, belum SLA terukur. Setelah satu backup manual dan uji restore berhasil, contoh cron operator pada host UTC:

```cron
15 2 * * * python3 /opt/kotoba-hub-rag/scripts/deployment/ops.py backup >> /var/backups/kotoba-hub-rag/backup.log 2>&1
```

Jadwal tersebut 09:15 WIB; periksa timezone daemon. Monitor exit code/lock conflict, umur backup, checksum, salinan di luar host dan kapasitas. Retensi usulan: 7 harian/4 mingguan di luar host, minimal satu restore teruji per perubahan format. Script tidak menghapus apa pun otomatis. Jangan merotasi sebagian registry/trace/responses: simpan satu run lengkap sesuai retensi penelitian. Arsipkan run tertutup setelah rekonsiliasi dan persetujuan peneliti; live ledger tetap ada untuk replay. Rotasi Docker stdout 3×10 MB per service sudah dibatasi Compose. Bersihkan hanya image/backup yang telah diinventaris, bukan volume aktif atau bukti run.

## Outage, batas provider dan acceptance host

HF/OpenAI auth/429/quota/timeout/TLS outage mengikuti failure policy ADP-03. Default retry tetap nol; mode/provider/model tidak diganti. Periksa terminal/UNKNOWN melalui `obs:reconcile` dari checkout tooling yang sesuai; CLI rekonsiliasi tidak termasuk dependencies dev image runtime. Jangan mengubah UUID untuk menghindari konflik. Jika disk penuh atau trace write gagal, tutup admission/traffic, simpan keadaan filesystem, pulihkan ruang tanpa menghapus trace dan rekonsiliasi sebelum menerima request baru.

Provider tetap HF `hf-inference` BGE-M3 dense + reranker v2 M3 dan OpenAI Terra/Luna sesuai pin source. Served model/tokenizer/processing revision, region/retensi dan batas layanan yang belum dikonfirmasi tetap unknown/unverified; tag Hub tidak dijadikan served revision. Missing billing tetap null, biaya indexing/judge terpisah. Tidak ada paid probe atau klaim konfirmasi limit/kuota/region dari OPS lokal.

OPS-01 ditutup atas acceptance pengguna 30 November 2026 dengan scope dan bukti pada [laporan penutupan](OPS-01-production-incidents-20261130.md). Sebagai tindak lanjut operasi, operator masih perlu mencatat host OS/CPU/RAM/disk aktual dan digest, kapasitas bersama saat startup/load, koneksi HTTPS aplikasi→RAG dan egress TLS provider, secret rotation, quota/outage sesuai scope berizin, serta backup/restore/reboot persistent pada SSD Lighthouse. Uji lokal memakai Qdrant disposable dan fixture provider; bukan uji kapasitas target. Laporan operator membuktikan pemeriksaan dasar production, tanpa menyiratkan seluruh tindak lanjut sudah diuji. [Bukti OPS-01](OPS-01-verification.json) mencatat checks aktual. Perbaikan checksum CI DS/EVAL dicatat terpisah pada [binding repair](OPS-01-binding-repair.json); kasus/label/metrik dan bukti historis tidak berubah.

## Acuan

Diperiksa 29 November 2026: [Compose services](https://docs.docker.com/reference/compose-file/services/) untuk resource/stop/env-file, [networking Compose](https://docs.docker.com/compose/how-tos/networking/) untuk isolasi service/host port, [snapshot Qdrant](https://qdrant.tech/documentation/database-tutorials/create-snapshot/) untuk migrasi collection. Referensi read-only aplikasi: `.github/workflows/{ci,deploy}.yml`, `compose.production.yaml`, `scripts/deployment/deploy-production.sh`, `docs/cicd/deployment-vps-bootstrap.md` dan konfigurasi `RAG_BASE_URL` aktual pada checkout `/home/user/Testing/kotoba-hub`. Penyesuaian OPS-01 tidak menyalin Bun/MySQL/migration/seed ke service RAG.
