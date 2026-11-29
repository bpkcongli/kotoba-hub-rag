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
- Budget RAM aplikasi dan MySQL sudah ditinjau. Batas total container adalah 3.584 MiB (3,5 GiB), termasuk 1.024 MiB untuk RAG/Qdrant. App 1.536 MiB dan MySQL 1.024 MiB memenuhi batas itu bila tidak ada container tambahan. Sisa nominal pada host 4 GiB sekitar 512 MiB; ukur pemakaian aktual dan jadwalkan job migration/seed terpisah. Reserve disk minimal 8 GiB tetap diperlukan.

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

Untuk memakai batas preflight 3,5 GiB, isi `"maxContainerMemoryMiB": 3584` pada `deploy.json`. Jika server masih memakai konfigurasi lama bernilai `3072`, ubah field tersebut secara eksplisit; mengganti script saja tidak menaikkan budget yang dikonfigurasi. Pasang `scripts/deployment/ops.py` dari artifact rilis baru yang sesuai: script lama menolak nilai di atas 3.072 MiB, dan workflow memeriksa checksum script yang terpasang. Limit yang dihitung berasal dari container yang sedang berjalan, sehingga perubahan Compose aplikasi harus sudah diterapkan pada server.

Untuk membuat `API_SERVICE_TOKEN` dan `QDRANT_API_KEY`, jalankan dua command berikut pada server. Masing-masing menghasilkan token acak 32 byte dalam format hexadecimal sepanjang 64 karakter:

```bash
# Token pertama: API_SERVICE_TOKEN pada app.env.
openssl rand -hex 32

# Token kedua: QDRANT_API_KEY pada app.env.
openssl rand -hex 32
```

Gunakan hasil pertama juga sebagai `RAG_SERVICE_TOKEN` pada konfigurasi aplikasi KotobaHub. Gunakan hasil kedua juga sebagai `QDRANT__SERVICE__API_KEY` pada `qdrant.env`. Kedua token harus berbeda; salin nilainya tanpa tanda kutip atau awalan `Bearer`. Simpan token di server atau password manager, jangan commit ke Git. `HF_TOKEN` dan `OPENAI_API_KEY` diperoleh dari provider masing-masing.

Setelah berkas terpasang dan konfigurasi terisi, jalankan pada server:

```bash
cd /opt/kotoba-hub-rag

chmod 600 app.env qdrant.env deploy.json

# Login interaktif menggunakan token Docker Hub dengan akses pull.
docker login --username USERNAME_DOCKERHUB
```

## 4. Startup pertama

### 4.1. Siapkan image production

Command pembuatan `release.env` berikut hanya untuk bootstrap pertama. Untuk pembaruan rilis, gunakan langkah 5 agar digest aktif tidak ditimpa sebelum backup dan verifikasi.

```bash
cd /opt/kotoba-hub-rag
umask 077

python3 -c \
  'import json; print("RAG_IMAGE=" + json.load(open("release.json"))["image"])' \
  > release.env

docker compose --env-file release.env -f compose.production.yaml config --quiet
docker compose --env-file release.env -f compose.production.yaml pull
```

Jangan mulai Qdrant tujuan sebelum storage dipulihkan. Langkah berikut memakai cold copy seluruh storage dari container lokal `kotoba-data03-corpus-qdrant-1` ke storage production yang masih kosong. Jika index production sudah tersedia, periksa kesesuaian manifest dan lanjut ke langkah 4.5; jangan menimpa storage aktif.

### 4.2. Ekspor index dari Qdrant lokal

Jalankan pada komputer lokal dari root repository menggunakan Bash. Hentikan dahulu proses ingestion dan eksperimen yang memakai Qdrant. Container sumber akan berhenti sementara selama copy, lalu dinyalakan kembali.

Periksa image sumber:

```bash
docker inspect --format '{{.Config.Image}}' kotoba-data03-corpus-qdrant-1
```

Gunakan Qdrant 1.20.2 dengan digest yang sama seperti `compose.production.yaml`. Prosedur ini untuk instance single-node dengan storage pada `/qdrant/storage`, sesuai Compose lokal. Jangan memakai cold copy ini untuk perpindahan versi atau cluster terdistribusi.

Sesuai [bukti promosi 30 November](../data/index-promotion-20261130.md), index terbaru adalah:

| Collection | Alias | Point |
| --- | --- | ---: |
| `kotoba_data03_full_20261129_v2` | `kotoba_active_syllabus` | 392 |
| `kotoba_uc02_full_20261129_v3` | `kotoba_active_evaluation` | 394 |

Seluruh storage ikut disalin, termasuk mapping alias dan collection lama yang masih tersimpan. Tidak ada embedding ulang atau perubahan revision/config index.

```bash
mkdir -p artifacts/ops-01/qdrant-migration
chmod 700 artifacts/ops-01/qdrant-migration

(
  set -euo pipefail
  umask 077

  QDRANT_SOURCE=kotoba-data03-corpus-qdrant-1
  test "$(docker inspect --format '{{.State.Running}}' "$QDRANT_SOURCE")" = true

  # Mulai kembali sumber ketika blok selesai, termasuk jika copy gagal.
  trap 'docker start "$QDRANT_SOURCE" >/dev/null' EXIT
  docker stop --time 40 "$QDRANT_SOURCE"

  STOP_STATE="$(docker inspect \
    --format '{{.State.ExitCode}} {{.State.OOMKilled}}' \
    "$QDRANT_SOURCE")"

  case "$STOP_STATE" in
    "0 false"|"143 false") ;;
    *) echo "Stop tidak bersih: $STOP_STATE"; exit 1 ;;
  esac

  docker cp "$QDRANT_SOURCE:/qdrant/storage/." - \
    | gzip > artifacts/ops-01/qdrant-migration/qdrant-storage.tar.gz.partial

  cd artifacts/ops-01/qdrant-migration
  gzip -t qdrant-storage.tar.gz.partial
  mv qdrant-storage.tar.gz.partial qdrant-storage.tar.gz
  sha256sum qdrant-storage.tar.gz > qdrant-storage.tar.gz.sha256
)

docker ps --filter name=kotoba-data03-corpus-qdrant-1
```

Lanjut hanya jika ekspor berhasil dan container sumber kembali berjalan. Arsip menyimpan corpus internal dan vector; jangan unggah ke release publik. `qdrant-storage.tar.gz` berbeda dari `rag-source-v3.tar.gz`: arsip storage menyimpan index, sedangkan arsip source menyimpan corpus yang diperiksa loader. Keduanya diperlukan. Riwayat eksekusi pada `state/observability` dipindahkan melalui prosedur backup/restore terpisah jika sudah ada; cold copy ini hanya memindahkan Qdrant.

### 4.3. Unggah arsip ke server

Jalankan dari komputer lokal. Ganti `USER` dan `IP_SERVER`. Untuk port SSH khusus, tambahkan `-p PORT` pada `ssh` dan `-P PORT` pada `scp`.

```bash
ssh USER@IP_SERVER 'install -d -m 0700 "$HOME/qdrant-migration"'

scp \
  artifacts/ops-01/qdrant-migration/qdrant-storage.tar.gz \
  artifacts/ops-01/qdrant-migration/qdrant-storage.tar.gz.sha256 \
  USER@IP_SERVER:~/qdrant-migration/
```

### 4.4. Pulihkan storage production

Masuk melalui `ssh USER@IP_SERVER`, lalu jalankan blok berikut pada server. Pastikan tidak ada workflow deploy atau operasi backup yang sedang berjalan. Verifikasi checksum sebelum ekstraksi dan hentikan jika direktori tujuan tidak kosong. Jangan menghapus isi storage untuk melewati guard tersebut; periksa dan backup dahulu.

```bash
(
  set -euo pipefail

  cd "$HOME/qdrant-migration"
  sha256sum -c qdrant-storage.tar.gz.sha256

  cd /opt/kotoba-hub-rag
  docker compose --env-file release.env \
    -f compose.production.yaml stop rag qdrant

  sudo install -d -o 1000 -g 1000 -m 0700 \
    state/qdrant/storage \
    state/qdrant/snapshots

  STORAGE_CONTENTS="$(sudo find state/qdrant/storage -mindepth 1 -print -quit)"

  if [ -n "$STORAGE_CONTENTS" ]; then
    echo "Storage tujuan tidak kosong. Hentikan dan periksa isinya dahulu."
    exit 1
  fi

  sudo tar --extract --gzip --no-same-owner \
    --file "$HOME/qdrant-migration/qdrant-storage.tar.gz" \
    --directory state/qdrant/storage

  sudo chown -R 1000:1000 state/qdrant/storage
  sudo chmod 700 state/qdrant/storage

  docker compose --env-file release.env \
    -f compose.production.yaml up -d qdrant
)

cd /opt/kotoba-hub-rag
docker compose --env-file release.env -f compose.production.yaml \
  logs --tail 50 qdrant
```

Ownership UID/GID 1000 diperlukan oleh container Qdrant production. Secret Qdrant tetap mengikuti `qdrant.env` tujuan; arsip storage tidak menggantikan konfigurasi secret. Port 6333/6334 tetap tidak dipublikasikan ke host.

### 4.5. Validasi index dan mulai RAG

Setelah Qdrant selesai startup, jalankan pada server:

```bash
cd /opt/kotoba-hub-rag

docker compose --env-file release.env -f compose.production.yaml \
  run --rm --no-deps -T rag \
  node dist/modules/knowledge/interface/primary/store-cli.js \
  validate /runtime/index-manifest.json
```

CLI memvalidasi collection yang dipin manifest runtime, bukan seluruh collection yang ikut disalin. Manifest default menunjuk `kotoba_uc02_full_20261129_v3` dengan 394 point. Validasi memeriksa metadata/config, seluruh payload/vector, count, content digest dan pencarian memakai vector tersimpan, tanpa inference berbayar. Untuk audit collection silabus yang ikut disalin, gunakan manifest silabus dan prosedur [STORE-01](../storage/STORE-01-qdrant.md).

Periksa mapping alias dari network Docker tanpa menampilkan API key:

```bash
docker compose --env-file release.env -f compose.production.yaml \
  run --rm --no-deps -T rag node --input-type=module -e '
const response = await fetch("http://qdrant:6333/aliases", {
  headers: { "api-key": process.env.QDRANT_API_KEY },
  signal: AbortSignal.timeout(5000),
});
if (!response.ok) process.exit(1);
console.log(JSON.stringify((await response.json()).result, null, 2));
'
```

Pastikan kedua mapping alias sesuai tabel pada langkah 4.2. Runtime tetap memakai collection fisik dari manifest; keberadaan alias tidak mengubah pin tersebut. Catat checksum arsip, image sumber/tujuan, hasil validasi dan mapping alias sebagai bukti migrasi.

Setelah validasi index dan pemeriksaan alias berhasil, mulai RAG:

```bash
docker compose --env-file release.env -f compose.production.yaml \
  up -d --no-build --wait --wait-timeout 90 rag

python3 scripts/deployment/ops.py check
```

Pemeriksaan mencakup budget host/disk, liveness, Qdrant, jumlah point dan dimensi dense, serta kecocokan corpus API. Readiness awal 503 dapat muncul sampai setiap mode yang diizinkan pernah menjalankan request sukses pada proses tersebut. Health check tidak memanggil inference berbayar.

Alternatif snapshot collection dan batas migrasi dijelaskan pada [runbook OPS-01](../operations/OPS-01-lighthouse.md#memindahkan-index-tanpa-embedding-ulang). [Dokumentasi snapshot Qdrant](https://qdrant.tech/documentation/snapshots/) menjelaskan bahwa snapshot per collection tidak menyertakan alias. Langkah di atas adalah prosedur operator; belum menjadi bukti migrasi atau acceptance Lighthouse.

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
