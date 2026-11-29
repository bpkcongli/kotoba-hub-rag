# Deployment production manual melalui SSH

Panduan OPS-01 untuk TencentCloud Lighthouse 2 vCPU, RAM 4 GB, dan SSD 60 GB yang dipakai bersama KotobaHub. GitHub Actions membangun dan mem-publish image; operator menjalankan deployment melalui SSH tanpa menjalankan workflow deploy.

Command berikut memakai direktori `/opt/kotoba-hub-rag`. Ganti `USER`, `IP_SERVER`, dan `USERNAME_DOCKERHUB` dengan nilai server sendiri. Jalankan command pada server sebagai user deploy yang memiliki akses Docker dan direktori deployment, kecuali langkah pengunggahan berkas yang dilakukan dari komputer lokal.

## 1. Masuk server dan periksa kapasitas

```bash
ssh USER@IP_SERVER

docker compose version
python3 --version
free -m
df -h
docker stats --no-stream
```

Prasyarat:

- Linux amd64, Docker Engine, Docker Compose minimal 2.30, dan Python minimal 3.11.
- Image sudah dipublikasikan oleh run CI push-main yang sukses. Ambil artifact `rag-release` dari run tersebut.
- Budget RAM aplikasi dan MySQL sudah ditinjau. Konfigurasi referensinya berjumlah 3 GB; RAG dan Qdrant menambah limit total 1 GiB. Skrip operasi membatasi total limit container menjadi 3.072 MiB dan memerlukan reserve disk minimal 8 GiB.

## 2. Persiapkan direktori sekali saja

```bash
sudo install -d -o "$(id -un)" -g "$(id -gn)" -m 0700 \
  /opt/kotoba-hub-rag \
  /var/backups/kotoba-hub-rag

sudo install -d -o 1000 -g 1000 -m 0700 \
  /opt/kotoba-hub-rag/state/observability \
  /opt/kotoba-hub-rag/state/qdrant/storage \
  /opt/kotoba-hub-rag/state/qdrant/snapshots
```

## 3. Pasang paket rilis dan konfigurasi

Unggah isi artifact `rag-release` yang sudah ditinjau ke `/opt/kotoba-hub-rag`. Lengkapi source corpus dari paket privat sesuai [runbook OPS-01](../operations/OPS-01-lighthouse.md#paket-source-dan-ci-privat). Berkas dan direktori yang diperlukan:

| Path pada server                                                            | Sumber atau isi                                                                                                  |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `compose.production.yaml`, `infra/`, `scripts/`, `runtime/`, `release.json` | Artifact `rag-release`                                                                                           |
| `source/`                                                                   | Pointer/manifest dari artifact, dilengkapi metadata dan snapshot corpus privat yang cocok dengan rilis           |
| `app.env`                                                                   | Salinan [template app](../../deploy/production/app.env.example), diisi secret provider/service                   |
| `qdrant.env`                                                                | Salinan [template Qdrant](../../deploy/production/qdrant.env.example), diisi API key                             |
| `deploy.json`                                                               | Salinan [template deploy](../../deploy/production/deploy.json.example), diisi repository image dan lokasi backup |

Pertahankan permission direktori `runtime/` dan `source/` sebesar 0755 serta berkasnya 0644 agar container UID 1000 dapat membacanya. Direktori deployment tetap 0700. Source corpus dan vector index Qdrant tidak otomatis tersedia dari image. Konfigurasi env dibaca sebagai data; jangan menjalankan `source app.env` atau `source release.env`.

Isi `API_SERVICE_TOKEN`, `HF_TOKEN`, `OPENAI_API_KEY`, dan `QDRANT_API_KEY` pada `app.env`. Nilai `QDRANT_API_KEY` harus sama dengan `QDRANT__SERVICE__API_KEY` pada `qdrant.env`. Isi `imageRepository` pada `deploy.json` sesuai repository Docker Hub rilis. Semua placeholder template harus diganti.

Setelah berkas terpasang dan konfigurasi terisi, jalankan pada server:

```bash
cd /opt/kotoba-hub-rag

chmod 600 app.env qdrant.env deploy.json

# Login interaktif menggunakan token Docker Hub dengan akses pull.
docker login --username USERNAME_DOCKERHUB
```

## 4. Startup pertama

Command pembuatan `release.env` berikut hanya untuk bootstrap pertama. Untuk pembaruan rilis, gunakan langkah 5 agar digest aktif tidak ditimpa sebelum backup dan verifikasi.

```bash
cd /opt/kotoba-hub-rag
umask 077

python3 -c \
  'import json; print("RAG_IMAGE=" + json.load(open("release.json"))["image"])' \
  > release.env

docker compose --env-file release.env -f compose.production.yaml config --quiet
docker compose --env-file release.env -f compose.production.yaml pull
docker compose --env-file release.env -f compose.production.yaml up -d qdrant
```

Pindahkan dan verifikasi index Qdrant existing sebelum melanjutkan. Ikuti [prosedur migrasi index](../operations/OPS-01-lighthouse.md#memindahkan-index-tanpa-embedding-ulang); jangan menyalin storage aktif saat writer berjalan. Manifest default menunjuk collection `kotoba_uc02_full_20261129_v3` dengan 394 point. Tidak ada embedding ulang otomatis pada startup.

Setelah collection yang sesuai manifest tersedia:

```bash
docker compose --env-file release.env -f compose.production.yaml \
  up -d --no-build --wait --wait-timeout 90 rag

python3 scripts/deployment/ops.py check
```

Pemeriksaan mencakup budget host/disk, liveness, Qdrant, jumlah point dan dimensi dense, serta kecocokan corpus API. Readiness awal 503 dapat muncul sampai setiap mode yang diizinkan pernah menjalankan request sukses pada proses tersebut. Health check tidak memanggil inference berbayar.

## 5. Deploy rilis berikutnya

Ambil `release.json` baru dari artifact run CI yang sukses, lalu unggah dari komputer lokal:

```bash
scp ./release.json USER@IP_SERVER:/tmp/rag-release.json
```

Jika checksum binding Compose, skrip, runtime atau manifest source berubah, tinjau dan pasang berkas yang sesuai rilis terlebih dahulu. Skrip akan menolak binding yang berbeda. Pertahankan `release.env` aktif sampai deployment berhasil.

Pada server:

```bash
cd /opt/kotoba-hub-rag

python3 scripts/deployment/ops.py deploy < /tmp/rag-release.json
python3 scripts/deployment/ops.py check
```

Skrip memverifikasi digest/config dan label commit image, menarik image, melakukan cold backup, mengganti container RAG, lalu memeriksa health sebelum memperbarui `release.env`. Backup menghentikan RAG dan Qdrant sementara. Qdrant tidak diupgrade otomatis oleh deploy rutin.

## 6. Status, log, dan backup

```bash
cd /opt/kotoba-hub-rag

# Status container.
docker compose --env-file release.env -f compose.production.yaml ps

# Ikuti log; tekan Ctrl+C untuk keluar dari tampilan log.
docker compose --env-file release.env -f compose.production.yaml \
  logs --tail 100 -f rag qdrant

# Backup manual; menghentikan RAG/Qdrant sementara.
python3 scripts/deployment/ops.py backup

# Periksa operasi yang tertahan atau gagal.
python3 scripts/deployment/ops.py status
```

Jika ada operasi pending, diagnosis kondisi container, health dan ledger sebelum mengulang deploy. Prosedur acknowledge, rollback, restore dan retensi ada pada [runbook operasi](../operations/OPS-01-lighthouse.md#deploy-rutin-dan-rollback).

## 7. Akses dari aplikasi KotobaHub

RAG hanya dipublikasikan ke loopback host `127.0.0.1:3001`. Siapkan hostname HTTPS melalui Caddy/Cloudflare sebelum mengaktifkan transport RAG pada aplikasi. Gunakan [template Caddy](../../deploy/production/Caddyfile.example) dan [panduan HTTPS/integrasi](../operations/OPS-01-lighthouse.md#https-dan-integrasi-aplikasi).

Command dalam dokumen ini adalah prosedur operator. Penyimpanannya tidak berarti deployment, konfigurasi DNS/TLS, atau acceptance server Lighthouse sudah dijalankan.
