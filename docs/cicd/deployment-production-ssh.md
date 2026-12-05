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

### 3.1. Lengkapi source dari arsip privat

Artifact `rag-release` hanya membawa pointer dan manifest. Arsip **`rag-source-v3.tar.gz` dari release privat yang dipakai CI** menyediakan metadata lengkap, termasuk `source-inventory.jsonl`, dan snapshot. Index Qdrant tidak menggantikan arsip ini.

Unduh arsip ke komputer lokal, bandingkan SHA-256 dengan `CORPUS_ARCHIVE_SHA256` run publish, kemudian unggah:

```bash
sha256sum rag-source-v3.tar.gz
scp rag-source-v3.tar.gz USER@IP_SERVER:~/rag-source-v3.tar.gz
```

Pada server, pastikan tidak ada deployment/backup berjalan. Untuk mengganti source pada deployment existing, hentikan penerimaan trafik dan service RAG terlebih dahulu; jangan mengganti file source di bawah proses aktif. Isi hash yang telah ditinjau pada `RAG_SOURCE_SHA256`. Ekstraksi berikut hanya untuk arsip privat tepercaya dengan checksum cocok:

```bash
(
  set -euo pipefail
  cd /opt/kotoba-hub-rag
  RAG_SOURCE_SHA256=GANTI_DENGAN_SHA256_ARSIP_YANG_DIPAKAI_CI
  printf '%s  %s\n' "$RAG_SOURCE_SHA256" "$HOME/rag-source-v3.tar.gz" | sha256sum -c -

  RAG_SOURCE_STAGE="$(mktemp -d "$HOME/rag-source.XXXXXX")"
  tar --extract --gzip --no-same-owner --no-same-permissions \
    --file "$HOME/rag-source-v3.tar.gz" --directory "$RAG_SOURCE_STAGE"

  cmp "$RAG_SOURCE_STAGE/research/corpus/current.json" source/research/corpus/current.json
  cmp "$RAG_SOURCE_STAGE/research/corpus/data-01-v3/manifest.json" \
    source/research/corpus/data-01-v3/manifest.json
  test -f "$RAG_SOURCE_STAGE/research/corpus/data-01-v3/source-inventory.jsonl"
  test -d "$RAG_SOURCE_STAGE/artifacts"

  mkdir -p source/artifacts
  cp -R "$RAG_SOURCE_STAGE/research/corpus/." source/research/corpus/
  cp -R "$RAG_SOURCE_STAGE/artifacts/." source/artifacts/
  find source -type d -exec chmod 755 {} +
  find source -type f -exec chmod 644 {} +
)
```

Jika `cmp` atau checksum gagal, ambil arsip yang cocok; jangan mengubah manifest agar pemeriksaan lolos. Jalankan sebagai user deployment. Jika direktori `source/` terlanjur dimiliki root sehingga operator tidak dapat menulisnya, perbaiki **source saja**:

```bash
sudo chown -R "$(id -un):$(id -gn)" /opt/kotoba-hub-rag/source
```

Ownership root sendiri belum membuktikan penyebab kegagalan baca: UID 1000 memerlukan permission baca file dan telusur direktori. Jangan mengubah ownership `state/` menjadi user deployment karena state ditulis oleh UID 1000. Pertahankan staging sampai loader source/rubric berhasil; pemasangan file saja belum membuktikan seluruh checksum valid.

## 4. Startup pertama

### 4.1. Siapkan image production

Command pembuatan `release.env` berikut hanya untuk bootstrap pertama. Untuk pembaruan rilis, gunakan langkah 5 agar digest aktif tidak ditimpa sebelum backup dan verifikasi.

```bash
cd /opt/kotoba-hub-rag
umask 077

python3 - <<'PYENV'
import json
from pathlib import Path

release = json.loads(Path("release.json").read_text())
with Path("release.env").open("x") as target:
    target.write("RAG_IMAGE=" + release["image"] + "\n")
PYENV

docker compose --env-file release.env -f compose.production.yaml config --quiet
docker compose --env-file release.env -f compose.production.yaml pull
```

`release.env` dibuat di server dan menyimpan digest aktif. `release.candidate.env` dibuat otomatis saat deploy sebelum penggantian container, lalu dipromosikan menjadi `release.env` setelah sukses. Keduanya bukan isi artifact; jangan menimpa file aktif untuk memperbaiki deploy yang tertahan. Pada pending `replace`, gunakan candidate untuk diagnosis jika tersedia dan cocokkan dengan image container aktual.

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
    -f compose.production.yaml up -d --no-deps --force-recreate qdrant
)

cd /opt/kotoba-hub-rag
docker compose --env-file release.env -f compose.production.yaml \
  logs --tail 50 qdrant
```

Ownership UID/GID 1000 diperlukan oleh container Qdrant production. Secret Qdrant tetap mengikuti `qdrant.env` tujuan; arsip storage tidak menggantikan konfigurasi secret. Port 6333/6334 tetap tidak dipublikasikan ke host.

#### Jika storage sudah diinisialisasi tetapi belum memiliki collection

Daftar collection kosong tidak berarti direktori disk kosong. Qdrant dapat membuat struktur internal saat pertama berjalan. Guard tetap dipertahankan untuk menghindari penimpaan data. Periksa mount aktual dan isi storage terlebih dahulu:

```bash
cd /opt/kotoba-hub-rag
QDRANT_CONTAINER_ID="$(docker compose --env-file release.env \
  -f compose.production.yaml ps -aq qdrant)"
docker inspect --format \
  '{{range .Mounts}}{{if eq .Destination "/qdrant/storage"}}{{.Source}}{{end}}{{end}}' \
  "$QDRANT_CONTAINER_ID"
sudo find state/qdrant/storage -maxdepth 2 -printf '%y %P\n'
```

Mount harus menunjuk `/opt/kotoba-hub-rag/state/qdrant/storage`. Setelah memastikan instance tujuan belum menyimpan collection yang perlu dipertahankan dan tidak ada operasi berjalan, simpan storage awal dengan mengganti nama. Jangan hapus direktori untuk melewati guard:

```bash
(
  set -euo pipefail
  cd /opt/kotoba-hub-rag
  docker compose --env-file release.env -f compose.production.yaml stop rag qdrant
  QDRANT_STORAGE_BACKUP="state/qdrant/storage.before-import-$(date -u +%Y%m%dT%H%M%SZ)"
  sudo test ! -e "$QDRANT_STORAGE_BACKUP"
  sudo mv state/qdrant/storage "$QDRANT_STORAGE_BACKUP"
  sudo install -d -o 1000 -g 1000 -m 0700 state/qdrant/storage
  echo "Storage sebelumnya disimpan di: $QDRANT_STORAGE_BACKUP"
)
```

Ulangi blok restore pada langkah 4.4. Opsi `--force-recreate qdrant` memastikan bind mount menunjuk direktori baru setelah pergantian nama. Jika ekstraksi gagal atau menghasilkan storage parsial, hentikan dan pertahankan kedua direktori untuk diagnosis; jangan mulai Qdrant atau mengekstrak ulang ke target berisi data. Simpan `storage.before-import-*` sampai verifikasi selesai.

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

Pemeriksaan mencakup budget host/disk, liveness, Qdrant, jumlah point dan dimensi dense, serta kecocokan corpus API. Readiness operasional dipisahkan dari riwayat keberhasilan inference tiap mode; lihat bagian health di [runbook OPS-01](../operations/OPS-01-lighthouse.md#https-dan-integrasi-aplikasi). Probe tidak memanggil inference berbayar. Container sementara `rag-run-*` untuk validasi atau daftar collection tidak menyalakan service utama: langkah startup `rag` di atas tetap wajib.

Alternatif snapshot collection dan batas migrasi dijelaskan pada [runbook OPS-01](../operations/OPS-01-lighthouse.md#memindahkan-index-tanpa-embedding-ulang). [Dokumentasi snapshot Qdrant](https://qdrant.tech/documentation/snapshots/) menjelaskan bahwa snapshot per collection tidak menyertakan alias. Langkah di atas adalah prosedur operator. Keberhasilan migrasi production dan hasil `check` yang dilaporkan operator pada 30 November dicatat pada [laporan insiden dan penutupan](../operations/OPS-01-production-incidents-20261130.md); pengujian ulang membutuhkan bukti tersendiri.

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

### 5.1. Workflow berhenti pada `Provision ulang binding yang ditinjau: scripts/deployment/ops.py`

Pesan ini berarti SSH berhasil menjalankan script server, tetapi binding script yang terpasang tidak cocok: checksum berbeda dari `release.json` artifact yang dipilih, atau path script berupa symlink. Validasi berhenti sebelum Docker pull, backup, pembuatan pending deployment atau penggantian container. Workflow mengirim `release.json` ke stdin script; workflow tidak menyalin `ops.py` baru ke server. Lulusnya quality/publish tidak memperbarui berkas provisioning production.

Ambil `ops.py` dari artifact **run publish yang sama dengan input `publish_run_id`**, bukan dari checkout terbaru atau artifact run lain. Contoh untuk run `46848127228`, jalankan dari checkout repository pada komputer lokal yang sudah login `gh`:

```bash
gh run download 46848127228 --name rag-release --dir ./rag-release-46848127228
scp -r ./rag-release-46848127228 USER@IP_SERVER:~/
```

Tinjau script dari artifact tersebut sebelum memasangnya. Pada server, blok berikut memeriksa seluruh binding dengan memakai script kandidat hanya untuk path `scripts/deployment/ops.py`. Jika Compose, runtime atau manifest source juga berbeda, blok berhenti sebelum mengganti script; tinjau dan provision perbedaan itu sesuai rilis terlebih dahulu. Tidak diperlukan perubahan secret, `release.env`, state atau index untuk mismatch script saja.

```bash
(
  set -euo pipefail
  cd /opt/kotoba-hub-rag
  export RAG_RELEASE_STAGE="$HOME/rag-release-46848127228"

  # Lock yang sama dengan deploy/backup; hentikan jika operasi lain masih aktif.
  exec 9>.ops.lock
  flock -n 9
  if test -e .operations/pending.json; then
    echo 'Operasi pending: diagnosis dan rekonsiliasi sebelum memperbarui tooling.' >&2
    exit 1
  fi

  python3 - <<'PYBINDING'
import json
import os
from pathlib import Path
import sys

sys.path.insert(0, str(Path.cwd() / "scripts/deployment"))
import ops

root = Path.cwd()
stage = Path(os.environ["RAG_RELEASE_STAGE"])
release = json.loads((stage / "release.json").read_text(encoding="utf-8"))
repository = json.loads((root / "deploy.json").read_text(encoding="utf-8"))["imageRepository"]
ops.validate_release(release, repository)

for name, expected in release["bindings"].items():
    source = (stage if name == "scripts/deployment/ops.py" else root) / name
    if source.is_symlink() or not source.is_file() or ops.digest(source) != expected:
        raise SystemExit(f"Binding belum cocok: {name}; tinjau berkas dari artifact yang sama.")

print("Seluruh binding cocok bila script kandidat dipasang.")
PYBINDING

  mkdir -p .operations
  cp -p scripts/deployment/ops.py ".operations/ops.py.before-$(date -u +%Y%m%dT%H%M%SZ)"
  install -m 0644 "$RAG_RELEASE_STAGE/scripts/deployment/ops.py" scripts/deployment/ops.py.next
  mv scripts/deployment/ops.py.next scripts/deployment/ops.py
)
```

Sesuaikan ID run pada nama direktori jika memakai rilis lain. Setelah blok berhasil, jalankan ulang workflow `Deploy RAG production` dengan `publish_run_id` yang sama. Validasi server tetap memeriksa semua binding dan state pending. Jangan mengganti checksum pada `release.json` agar cocok dengan script lama atau menonaktifkan pemeriksaan binding. Jika memakai deployment manual, jalankan langkah 5 dengan `release.json` dari direktori staging yang sama.

### 5.2. Pending `replace` versi lama, container sudah memakai candidate

Pada insiden versi `4cf41ce`, container RAG memakai digest candidate `70582d…`, sementara `release.env` masih menunjuk digest `e8446e…`. Operator melaporkan container healthy, tidak restarting/OOM, liveness dan Qdrant 200, serta 394 point. Ini menunjukkan penggantian container terjadi tetapi finalisasi metadata belum selesai. Status pending tidak membuktikan proses deploy masih berjalan. Script versi ini belum memiliki perintah `doctor`.

Readiness 503 pada versi tersebut bergantung pada riwayat request sukses seluruh mode dalam proses yang sama. Itu bukan bukti keberhasilan operasional versi baru maupun bukti kegagalan provider. Tidak perlu menjalankan inference berbayar untuk mengubahnya. Setelah metadata lama direkonsiliasi, pasang script dan image baru sesuai langkah 5.1; rilis baru tetap harus memenuhi readiness operasional 200.

Blok berikut khusus untuk kondisi lama tersebut. Blok memperoleh lock, memverifikasi binding rilis lama, candidate, commit/image container dan health melalui probe lama. Setelah seluruh pemeriksaan lolos, blok menyimpan pointer sebelumnya, menyelaraskan `release.env`, dan mengarsipkan pending asli. Tidak ada recreate container, restore backup, penulisan ledger, inference atau pencatatan `last-success.json`. Arsip pending tetap berisi tahap `replace`; rekonsiliasi metadata ini tidak mengubahnya menjadi bukti deployment sukses penuh. Bila kondisi server berbeda, blok berhenti sebelum mengubah pointer.

Jalankan sebagai user deploy di server:

```bash
cd /opt/kotoba-hub-rag
python3 - <<'PYLEGACY'
from datetime import datetime, timezone
import fcntl
import json
from pathlib import Path
import shutil
import sys

sys.path.insert(0, str(Path.cwd() / "scripts/deployment"))
import ops

root = Path.cwd()
with (root / ".ops.lock").open("a") as lock:
    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    operations = ops.Operations(root)
    pending = operations.pending
    record = json.loads(pending.read_text(encoding="utf-8"))
    ops.require(record.get("phase") == "replace", "Pending bukan tahap replace")
    release = ops.validate_release(record["release"], operations.repository, root)
    ops.require(release["commit"] == "4cf41cec8b03f4c50be4dd2e37c431df278e7ac1",
                "Prosedur ini hanya untuk pending versi 4cf41ce")
    ops.require(ops.digest(root / "scripts/deployment/ops.py") ==
                "7fa0829d7a53b2014666d5a6d96295251170f025fc9bc5a0896c4323fbd1cb06",
                "Script berbeda dari versi lama yang ditinjau")

    candidate = root / "release.candidate.env"
    ops.secret_file(candidate)
    ops.require(candidate.read_text(encoding="ascii").strip() == f"RAG_IMAGE={release['image']}",
                "Candidate berbeda dari pending")
    previous_image = operations.active_image()
    cid = operations.compose("ps", "-aq", "rag")
    ops.require(bool(cid), "Container RAG tidak ditemukan")
    container = json.loads(operations.run(["docker", "inspect", cid]))[0]
    state = container["State"]
    ops.require(container["Config"]["Image"] == release["image"]
                and container["Config"].get("Labels", {}).get("org.opencontainers.image.revision") == release["commit"],
                "Image/commit container berbeda dari pending")
    ops.require(state["Running"] and not state.get("Restarting", False)
                and not state["OOMKilled"] and state.get("Health", {}).get("Status") == "healthy",
                "Container belum healthy; hentikan rekonsiliasi")

    operations.preflight()
    operations.probe()

    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    saved = operations.records / f"release.before-legacy-recovery-{stamp}.env"
    archived = operations.records / f"acknowledged-legacy-{stamp}.json"
    audit = {"status": "PREPARED", "previousImage": previous_image,
             "observedImage": release["image"], "originalPhase": "replace",
             "legacyReadiness503Allowed": True, "ledgerModified": False,
             "savedRelease": saved.name, "archivedPending": archived.name}
    audit_path = operations.records / f"legacy-recovery-{stamp}.json"
    ops.atomic_json(audit_path, audit)

    shutil.copy2(root / "release.env", saved)
    candidate.replace(root / "release.env")
    pending.replace(archived)
    audit["status"] = "METADATA_ALIGNED_PENDING_ARCHIVED"
    ops.atomic_json(audit_path, audit)
    print("Metadata selaras dengan container; pending asli diarsipkan, ledger tidak diubah.")
PYLEGACY
```

Setelah berhasil, `ops.py status` harus menampilkan `Tidak ada operasi pending`, dan `release.env` menunjuk image yang sedang berjalan. Lanjutkan langkah 5.1 untuk memasang script dari run publish yang dipilih, kemudian ulangi workflow production. Jika blok terputus atau gagal, simpan pesan dan berkas audit; jangan menghapus pending atau merestore backup lama untuk memaksa kelanjutan. Backup lama tidak mencakup eksekusi yang mungkin sudah diterima selama container candidate berjalan.

### 5.3. Workflow berhenti pada `Operasi lain memegang lock`

Pesan ini berarti script di VPS gagal memperoleh lock eksklusif `/opt/kotoba-hub-rag/.ops.lock`. Pemanggilan tersebut berhenti sebelum membaca release dari stdin, memanggil deploy atau menjalankan Docker. Pesan ini tidak mengungkap identitas pemegang lock. Deploy sebelumnya, backup terjadwal, pemeriksaan `check`/`doctor`/`status`, atau terminal provisioning masih dapat memegangnya; workflow yang sudah berakhir tidak memastikan proses remote telah berhenti.

Jalankan pemeriksaan berikut di VPS. `lslocks` menampilkan lock kernel; `fuser` membantu menemukan proses yang membuka berkas, tetapi proses yang membuka berkas belum tentu memegang lock. Batasi pemeriksaan proses pada PID, parent, umur dan nama executable; jangan menyalin environment atau argv yang mungkin memuat secret.

```bash
sudo lslocks -o PID,COMMAND,MODE,PATH
sudo fuser -v /opt/kotoba-hub-rag/.ops.lock
```

Untuk PID yang mengacu pada berkas tersebut, ganti `12345` pada contoh:

```bash
ps -p 12345 -o pid,ppid,etime,stat,comm
```

Jika pemegangnya `python3`, Docker atau proses backup, periksa operasi itu dan tunggu hingga selesai. Jangan menghentikannya hanya karena workflow sebelumnya gagal; operasi remote mungkin masih berjalan. Bila perlu menghentikan operasi yang macet, diagnosis tahap, container dan pending dahulu agar operator dapat menentukan pemulihannya.

Jika pemegangnya terminal `bash` yang dipakai saat provisioning, periksa pada terminal yang sama:

```bash
echo "PID shell ini: $$"
readlink /proc/$$/fd/9
```

Menjalankan `exec 9>.ops.lock` lalu `flock -n 9` langsung pada shell interaktif membuat shell tetap memegang lock setelah command berikutnya selesai. Bila PID cocok dengan terminal provisioning yang sudah idle, descriptor 9 menunjuk `.ops.lock`, dan tidak ada operasi atau child dari prosedur itu yang masih berjalan, tutup descriptor pada terminal tersebut:

```bash
exec 9>&-
```

Command tersebut hanya menutup descriptor 9 pada shell tempat command dijalankan. Menjalankannya pada sesi SSH baru tidak menutup descriptor sesi lama. Child yang mewarisi descriptor juga dapat mempertahankan lock. Blok provisioning langkah 5.1 memakai subshell `( ... )` agar descriptor ditutup saat blok berakhir; salin blok lengkap termasuk tanda kurungnya.

Setelah pemegang selesai, periksa lock tanpa menghapus atau mengganti berkas:

```bash
cd /opt/kotoba-hub-rag
flock -n .ops.lock -c 'echo "Lock tersedia pada saat pemeriksaan"'
python3 scripts/deployment/ops.py status
```

Keberadaan `.ops.lock` setelah proses selesai adalah normal; lock kernel dilepas ketika seluruh descriptor pemegang tertutup. Jangan menghapus berkas untuk melewati guard: proses lama dapat tetap memegang inode lama sementara operasi baru mengunci inode baru. Jangan memakai `flock -u` pada sesi provisioning yang masih menjalankan child karena itu dapat melepas perlindungan operasi aktif.

Lock yang sudah tersedia tidak menyelesaikan `.operations/pending.json`. Jika `status` menampilkan pending, diagnosis dan rekonsiliasi dahulu sesuai langkah 5.2 atau [runbook operasi](../operations/OPS-01-lighthouse.md#deploy-rutin-dan-rollback). Jika tidak ada pending dan tidak ada operasi aktif, jalankan ulang workflow dengan `publish_run_id` yang sama. Setiap operasi tetap memperoleh lock sendiri; hasil probe bukan reservasi lock untuk workflow berikutnya.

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

# Diagnosis startup/source/rubric/index dan probe aktif tanpa inference.
python3 scripts/deployment/ops.py doctor
```

Pada baseline baru, `check` memerlukan readiness operasional 200; pasang image dan `ops.py` dari artifact rilis yang sama. `/health/inference` dapat tetap `UNOBSERVED` sampai ada request baru, tanpa menahan readiness. Jangan menjalankan request berbayar hanya untuk health.

Jika ada operasi pending, diagnosis kondisi container, health dan ledger sebelum mengulang deploy. `check` yang berhasil tidak mempromosikan `release.candidate.env` atau menyelesaikan pending `replace`. Bandingkan image aktif dengan release aktif/candidate; `doctor` melaporkan `imageMatchesRelease` dan gagal dengan `RELEASE_STATE_MISMATCH` jika image container berbeda dari `release.env`; perintah ini tidak memutasi pending/ledger atau menuntaskan deploy otomatis. Prosedur acknowledge, rollback, restore dan retensi ada pada [runbook operasi](../operations/OPS-01-lighthouse.md#deploy-rutin-dan-rollback).

## 7. Akses dari aplikasi KotobaHub

RAG hanya dipublikasikan ke loopback host `127.0.0.1:3001`. Siapkan hostname HTTPS melalui Caddy/Cloudflare sebelum mengaktifkan transport RAG pada aplikasi. Gunakan [template Caddy](../../deploy/production/Caddyfile.example) dan [panduan HTTPS/integrasi](../operations/OPS-01-lighthouse.md#https-dan-integrasi-aplikasi).

OPS-01 ditutup pada 30 November 2026 atas permintaan pengguna setelah operator melaporkan `check` production berhasil. [Laporan penutupan](../operations/OPS-01-production-incidents-20261130.md) membedakan hasil operator, verifikasi lokal, dan tindak lanjut yang belum diukur. Command dalam dokumen ini tidak membuktikan bahwa DNS/TLS, inference berbayar, reboot, atau recovery ledger target sudah diuji.
