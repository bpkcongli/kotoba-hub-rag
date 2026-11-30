#!/usr/bin/env python3
"""Operasi satu writer OPS-01. Memerlukan Python >=3.11 dan Docker Compose >=2.30."""

from __future__ import annotations

import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import time
from datetime import datetime, timezone
from typing import IO

PROJECT = "kotoba-hub-rag"
BINDINGS = (
    "compose.production.yaml", "infra/qdrant/config.yaml", "scripts/deployment/ops.py",
    "runtime/bundle.json", "runtime/policy.json", "runtime/guidance-en.json",
    "runtime/guidance-id.json", "runtime/index-manifest.json",
    "source/research/corpus/current.json", "source/research/corpus/data-01-v3/manifest.json",
)
ARCHIVE_PATHS = ("state", "runtime", "source", "release.env", "compose.production.yaml", "infra/qdrant/config.yaml")


class OpsError(Exception):
    """Kegagalan operasional dengan pesan aman."""


def command_code(args: list[str]) -> str:
    """Nama operasi tetap; jangan masukkan argv, URL atau environment ke error."""
    if args[:2] == ["docker", "compose"]:
        verbs = {"config", "ps", "exec", "run", "stop", "start", "up", "down"}
        verb = next((value for value in args[2:] if value in verbs), "command")

        return f"DOCKER_COMPOSE_{verb.upper()}"

    if args and args[0] == "docker":
        verbs = {"info", "ps", "inspect", "pull", "run", "image"}
        verb = args[1] if len(args) > 1 and args[1] in verbs else "command"

        return f"DOCKER_{verb.upper()}"

    return "COMMAND"


def diagnostic_code(body: bytes | None) -> str | None:
    """Hanya terima kode/tahap terstruktur dari CLI milik image yang disetujui."""
    if not body or len(body) > 8192:
        return None

    # Compose may prefix stderr with container creation messages; never forward those lines.
    for line in reversed(body.splitlines()[-16:]):
        if len(line) > 2048:
            continue

        try:
            value = json.loads(line)
        except (ValueError, UnicodeError):
            continue

        if not isinstance(value, dict) or value.get("status") != "not_ready":
            continue

        stage = value.get("stage")
        code = value.get("code")

        if (isinstance(stage, str) and re.fullmatch(r"[a-z][a-z0-9_-]{0,47}", stage)
                and isinstance(code, str) and re.fullmatch(r"[A-Z][A-Z0-9_]{0,63}", code)):
            return f"{stage}: {code}"

    return None


def require(condition: bool, message: str) -> None:
    if not condition:
        raise OpsError(message)


def digest(path: Path) -> str:
    result = hashlib.sha256()

    with path.open("rb") as source:
        for block in iter(lambda: source.read(1024 * 1024), b""):
            result.update(block)

    return result.hexdigest()


def atomic_json(path: Path, value: object) -> None:
    temporary = path.with_suffix(".tmp")

    with temporary.open("w", encoding="utf-8") as target:
        json.dump(value, target, indent=2)
        target.write("\n")
        target.flush()
        os.fsync(target.fileno())

    temporary.replace(path)

    descriptor = os.open(path.parent, os.O_RDONLY | os.O_DIRECTORY)

    try:
        os.fsync(descriptor)
    finally:
        os.close(descriptor)


def secret_file(path: Path) -> None:
    require(path.is_file() and not path.is_symlink(), f"Berkas wajib: {path.name}")

    metadata = path.stat()
    require(metadata.st_uid == os.getuid() and metadata.st_mode & 0o777 == 0o600,
            f"{path.name} harus dimiliki operator, mode 0600")


def validate_release(value: object, repository: str, root: Path | None = None) -> dict:
    require(isinstance(value, dict) and set(value) == {"schemaVersion", "commit", "image", "bindings"},
            "Schema release invalid")
    require(value["schemaVersion"] == "ops-01-v1", "Versi release invalid")
    require(isinstance(value["commit"], str) and re.fullmatch(r"[a-f0-9]{40}", value["commit"]) is not None,
            "Commit invalid")
    require(isinstance(value["image"], str) and re.fullmatch(re.escape(repository) + r"@sha256:[a-f0-9]{64}", value["image"]) is not None,
            "Digest/repository image invalid")

    bindings = value["bindings"]
    require(isinstance(bindings, dict) and set(bindings) == set(BINDINGS), "Binding release invalid")

    for name, checksum in bindings.items():
        require(isinstance(checksum, str) and re.fullmatch(r"[a-f0-9]{64}", checksum) is not None,
                "Checksum binding invalid")

        if root is not None:
            require(not (root / name).is_symlink() and digest(root / name) == checksum,
                    f"Provision ulang binding yang ditinjau: {name}")

    return value


def validate_archive(path: Path) -> int:
    with tarfile.open(path, "r:gz") as archive:
        names = set()
        total_bytes = 0

        for member in archive:
            parts = Path(member.name).parts
            require(bool(parts) and not member.name.startswith("/") and ".." not in parts,
                    "Path archive tidak aman")
            require(member.isfile() or member.isdir(), "Archive link/device ditolak")
            require(any(member.name == name or member.name.startswith(name + "/") for name in ARCHIVE_PATHS),
                    "Archive memuat path di luar backup")
            require(member.name not in names, "Path archive duplikat")

            names.add(member.name)
            total_bytes += member.size

        require(set(ARCHIVE_PATHS).issubset(names), "Backup tidak lengkap")

    return total_bytes


class Operations:
    def __init__(self, root: Path) -> None:
        self.root = root.resolve()
        self.project = PROJECT

        secret_file(self.root / "deploy.json")
        config = json.loads((self.root / "deploy.json").read_text(encoding="utf-8"))
        require(set(config) == {"imageRepository", "backupDirectory", "minFreeDiskMiB", "maxContainerMemoryMiB"},
                "Konfigurasi deploy invalid")

        self.repository = config["imageRepository"]
        require(isinstance(self.repository, str) and re.fullmatch(r"docker\.io/[a-z0-9][a-z0-9._-]*/[a-z0-9][a-z0-9._-]*", self.repository) is not None,
                "Repository allowlist invalid")

        self.backups = Path(config["backupDirectory"])
        require(self.backups.is_absolute() and self.backups.is_dir() and self.backups.stat().st_mode & 0o777 == 0o700,
                "Provision direktori backup 0700")

        self.min_disk = config["minFreeDiskMiB"]
        self.max_memory = config["maxContainerMemoryMiB"]
        require(type(self.min_disk) is int and self.min_disk >= 8192, "Disk reserve minimal 8192 MiB")
        require(type(self.max_memory) is int and 1024 <= self.max_memory <= 3584,
                "Budget container maksimal 3584 MiB; sisakan RAM host")

        self.environment = {key: value for key, value in os.environ.items()
                            if not key.startswith("COMPOSE_") and key not in {"RAG_IMAGE", "DOCKER_HOST", "DOCKER_CONTEXT"}}

        self.records = self.root / ".operations"
        self.records.mkdir(mode=0o700, exist_ok=True)
        self.pending = self.records / "pending.json"

    def run(self, args: list[str], *, output: IO | int | None = subprocess.PIPE,
            source: IO | None = None, timeout: int = 180, diagnostic: bool = False,
            image: str | None = None) -> str:
        environment = {**self.environment, **({"RAG_IMAGE": image} if image is not None else {})}
        label = command_code(args)

        try:
            result = subprocess.run(args, cwd=self.root, env=environment, stdin=source,
                                    stdout=output, stderr=subprocess.PIPE, timeout=timeout, check=False)
        except subprocess.TimeoutExpired as error:
            raise OpsError(f"{label}_TIMEOUT; periksa tahap operasi, output disembunyikan") from error
        except OSError as error:
            raise OpsError(f"{label}_UNAVAILABLE; periksa instalasi dan akses user deploy") from error

        if result.returncode != 0:
            detail = (diagnostic_code(result.stdout) or diagnostic_code(result.stderr)) if diagnostic else None
            suffix = f"; {detail}" if detail else "; periksa kondisi lokal (output disembunyikan)"
            raise OpsError(f"{label}_FAILED exit={result.returncode}{suffix}")

        return result.stdout.decode().strip() if output == subprocess.PIPE else ""

    def compose(self, *args: str, release: str = "release.env", diagnostic: bool = False,
                image: str | None = None) -> str:
        return self.run(["docker", "compose", "--project-directory", str(self.root), "--project-name", self.project,
                         "--env-file", str(self.root / release), "-f", str(self.root / "compose.production.yaml"), *args],
                        diagnostic=diagnostic, image=image)

    def active_image(self) -> str:
        path = self.root / "release.env"
        secret_file(path)

        value = path.read_text(encoding="utf-8").strip()
        require(re.fullmatch(r"RAG_IMAGE=" + re.escape(self.repository) + r"@sha256:[a-f0-9]{64}", value) is not None,
                "release.env harus berisi satu digest RAG_IMAGE")

        return value.removeprefix("RAG_IMAGE=")

    def preflight(self) -> None:
        for name in ("app.env", "qdrant.env"):
            secret_file(self.root / name)

        for name in BINDINGS:
            require((self.root / name).is_file(), f"Binding belum dipasang: {name}")

        for path in (self.root, self.backups, Path(self.run(["docker", "info", "--format", "{{.DockerRootDir}}"]))) :
            require(shutil.disk_usage(path).free >= self.min_disk * 1024**2, "Disk reserve tidak cukup")

        ids = self.run(["docker", "ps", "-q"]).split()
        containers = json.loads(self.run(["docker", "inspect", *ids])) if ids else []
        other_memory = 0

        for container in containers:
            if container["Config"].get("Labels", {}).get("com.docker.compose.project") == self.project:
                continue

            memory = container["HostConfig"]["Memory"]
            require(memory > 0, "Container lain tanpa batas RAM; tentukan budget host dahulu")
            other_memory += memory

        require(other_memory + 1024 * 1024**2 <= self.max_memory * 1024**2,
                "Total limit KotobaHub + RAG melampaui budget RAM host; tinjau limit aplikasi dahulu")

        self.compose("config", "--quiet")

    def validate_startup(self, image: str) -> None:
        output = self.compose("run", "--rm", "--no-deps", "-T", "--pull", "never", "rag", "node",
                              "dist/bootstrap/deployment-check.js", diagnostic=True, image=image)

        try:
            result = json.loads(output)
        except ValueError as error:
            raise OpsError("STARTUP_CHECK_INVALID; periksa image rilis") from error

        require(result == {"status": "ready"}, "STARTUP_CHECK_INVALID; periksa image rilis")

    def doctor(self) -> None:
        image = self.active_image()
        pending = json.loads(self.pending.read_text()) if self.pending.exists() else {}
        phase = pending.get("phase")

        print(json.dumps({"configuredImage": image,
                          "pendingPhase": phase if phase in {"backup", "replace", "success"} else None}))

        image_matches = False
        cid = self.compose("ps", "-aq", "rag")
        if cid:
            container = json.loads(self.run(["docker", "inspect", cid]))[0]
            image_matches = container["Config"]["Image"] == image
            print(json.dumps({"running": bool(container["State"]["Running"]),
                              "oomKilled": bool(container["State"]["OOMKilled"]),
                              "imageMatchesRelease": image_matches}))

        self.preflight()
        print("Preflight host: OK")

        self.validate_startup(image)
        print("Source/rubric/config/index: OK")

        self.probe()

        require(image_matches, "RELEASE_STATE_MISMATCH; cocokkan pending, candidate dan image aktif sebelum finalisasi")

    def probe(self) -> None:
        # Secrets tetap di environment container; tidak masuk argv host atau output.
        program = """
let stage = 'liveness';
function fail(code) {
  console.log(JSON.stringify({status:'not_ready',stage,code}));
  process.exit(1);
}
async function request(name, url, headers, options={}) {
  stage = name;
  const response = await fetch(url, {...options,headers,signal:AbortSignal.timeout(5000)});
  if (response.status === 401 || response.status === 403) fail('AUTH_FAILED');
  if (response.status === 404 && name === 'collection') fail('QDRANT_COLLECTION_NOT_FOUND');
  if (!response.ok) fail(name === 'readiness' ? 'OPERATIONAL_NOT_READY' : 'DEPENDENCY_HTTP_FAILED');
  return response;
}
try {
  const auth = {authorization:'Bearer ' + process.env.API_SERVICE_TOKEN};
  await request('liveness','http://127.0.0.1:3000/health/live',auth);
  const qauth = {'api-key':process.env.QDRANT_API_KEY,'content-type':'application/json'};
  await request('qdrant','http://qdrant:6333/readyz',qauth);
  stage = 'manifest';
  const fs = await import('node:fs/promises');
  const manifest = JSON.parse(await fs.readFile(process.env.RETRIEVAL_INDEX_MANIFEST || '/runtime/index-manifest.json','utf8'));
  if (manifest.corpusVersion !== process.env.API_CORPUS_VERSION) fail('CORPUS_VERSION_MISMATCH');
  const base = 'http://qdrant:6333/collections/' + encodeURIComponent(manifest.physicalCollection);
  const index = await request('collection',base,qauth);
  const data = (await index.json()).result;
  if (data?.config?.params?.vectors?.dense?.size !== 1024) fail('INDEX_DIMENSION_MISMATCH');
  const countResponse = await request('count',base + '/points/count',qauth,{method:'POST',body:JSON.stringify({exact:true})});
  const count = (await countResponse.json()).result?.count;
  if (count !== manifest.expectedPointCount) fail('INDEX_COUNT_MISMATCH');
  const ready = await request('readiness','http://127.0.0.1:3000/health/ready',auth);
  if ((await ready.json()).status !== 'ready') fail('OPERATIONAL_NOT_READY');
  console.log(JSON.stringify({live:200,qdrant:200,indexPoints:count,readiness:200}));
} catch (error) {
  const code = error?.code === 'ENOENT' ? 'FILE_NOT_FOUND'
    : error?.code === 'EACCES' ? 'FILE_NOT_READABLE'
    : error?.name === 'TimeoutError' || error?.name === 'AbortError' ? 'DEPENDENCY_TIMEOUT'
    : error instanceof SyntaxError ? 'INVALID_JSON' : 'DEPENDENCY_UNAVAILABLE';
  fail(code);
}
"""
        cid = self.compose("ps", "-aq", "rag")
        require(bool(cid), "RAG_NOT_RUNNING; jalankan service rag setelah migrasi")

        state = json.loads(self.run(["docker", "inspect", cid]))[0]["State"]
        require(state["Running"] and not state.get("Restarting", False),
                "RAG_NOT_RUNNING; periksa status dan log startup rag")

        until = time.monotonic() + 30
        while True:
            try:
                print(self.compose("exec", "-T", "rag", "node", "--input-type=module", "-e", program,
                                   diagnostic=True))
                return
            except OpsError as error:
                permanent = ("AUTH_FAILED", "QDRANT_COLLECTION_NOT_FOUND", "CORPUS_VERSION_MISMATCH",
                             "INDEX_DIMENSION_MISMATCH", "INDEX_COUNT_MISMATCH", "FILE_NOT_FOUND",
                             "FILE_NOT_READABLE", "INVALID_JSON")
                if time.monotonic() >= until or any(code in str(error) for code in permanent):
                    raise

                time.sleep(0.5)

    def backup(self) -> Path:
        image = self.active_image()
        running = self.compose("ps", "--services", "--status", "running").split()
        require(set(running).issubset({"rag", "qdrant"}), "Service backup tidak dikenal")

        stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
        destination = self.backups / f"rag-{stamp}.tar.gz"
        temporary = destination.with_suffix(".partial")
        stopped = False

        try:
            # Cold copy includes every collection/WAL and the entire registry/responses, never per-file rotation.
            self.compose("stop", "rag", "qdrant")
            stopped = True

            for service in ("rag", "qdrant"):
                cid = self.compose("ps", "-aq", service)
                if cid:
                    state = json.loads(self.run(["docker", "inspect", cid]))[0]["State"]
                    require(not state["Running"] and not state["OOMKilled"]
                            and state["ExitCode"] in ((0, 143) if service == "qdrant" else (0,)),
                            f"Backup menolak stop {service} exit={state['ExitCode']}; rekonsiliasi UNKNOWN sebelum recovery")

            estimate = self.run(["docker", "run", "--rm", "--network", "none", "--read-only", "--user", "0:0",
                                 "--cap-drop", "ALL", "--cap-add", "DAC_OVERRIDE", "--memory", "128m",
                                 "--cpus", "0.5", "--pids-limit", "32", "--mount", f"type=bind,src={self.root},dst=/source,readonly",
                                 "--entrypoint", "du", image, "-sk", "/source/state", "/source/runtime", "/source/source"])

            estimate_bytes = sum(int(row.split()[0]) * 1024 for row in estimate.splitlines())
            require(shutil.disk_usage(self.backups).free >= estimate_bytes + self.min_disk * 1024**2,
                    "Ruang backup tidak cukup untuk source/state dan disk reserve")

            with temporary.open("xb") as target:
                self.run(["docker", "run", "--rm", "--network", "none", "--read-only", "--user", "0:0",
                          "--cap-drop", "ALL", "--cap-add", "DAC_OVERRIDE", "--security-opt", "no-new-privileges:true",
                          "--memory", "128m", "--cpus", "0.5", "--pids-limit", "32",
                          "--mount", f"type=bind,src={self.root},dst=/source,readonly",
                          "--entrypoint", "tar", image, "-czf", "-", "-C", "/source", *ARCHIVE_PATHS],
                         output=target, timeout=600)
                target.flush()
                os.fsync(target.fileno())

            validate_archive(temporary)

            temporary.replace(destination)
            destination.with_suffix(destination.suffix + ".sha256").write_text(digest(destination) + "\n", encoding="ascii")
        finally:
            temporary.unlink(missing_ok=True)

            if stopped and running:
                self.compose("start", *running)

        print(f"Backup: {destination}")
        return destination

    def deploy(self, request: object) -> None:
        release = validate_release(request, self.repository, self.root)
        require(not self.pending.exists(), "Operasi pending/UNKNOWN; diagnosis dan acknowledge sebelum retry")

        self.active_image()
        self.preflight()

        image = release["image"]
        self.run(["docker", "pull", image], timeout=600)
        label = self.run(["docker", "image", "inspect", "--format", '{{index .Config.Labels "org.opencontainers.image.revision"}}', image])
        require(label == release["commit"], "Revision image berbeda dari release")

        # Disk recheck after pull; do not stop production if headroom was consumed.
        self.preflight()

        # Run as the image UID with the real mounts before stopping either live service.
        self.validate_startup(image)

        record = {"release": release, "phase": "backup", "startedAt": datetime.now(timezone.utc).isoformat()}
        atomic_json(self.pending, record)

        backup = self.backup()

        record.update(phase="replace", backup=str(backup))
        atomic_json(self.pending, record)

        candidate = self.root / "release.candidate.env"
        candidate.write_text(f"RAG_IMAGE={image}\n", encoding="ascii")

        self.compose("up", "-d", "--no-build", "--no-deps", "--force-recreate", "--wait", "--wait-timeout", "90", "rag",
                     release=candidate.name)

        self.probe()
        self.run(["docker", "image", "inspect", image])

        shutil.copyfile(self.root / "release.env", self.root / "release.previous.env")
        candidate.replace(self.root / "release.env")

        record.update(phase="success", completedAt=datetime.now(timezone.utc).isoformat())
        atomic_json(self.records / "last-success.json", record)
        self.pending.unlink()

        print("Deploy sukses; readiness operasional lulus, status inference terpisah tanpa warmup otomatis")

    def restore(self, archive: Path, target: Path) -> None:
        require(archive.is_file(), "Backup tidak ditemukan")

        checksum = archive.with_suffix(archive.suffix + ".sha256").read_text(encoding="ascii").strip()
        require(re.fullmatch(r"[a-f0-9]{64}", checksum) is not None and digest(archive) == checksum,
                "Checksum backup berbeda")

        archive_bytes = validate_archive(archive)
        require(target.is_absolute() and target.is_dir() and not target.is_symlink() and not any(target.iterdir()),
                "Restore hanya ke direktori absolut yang kosong; jangan gunakan state aktif")
        require(not target.resolve().is_relative_to(self.root), "Target restore harus di luar deployment aktif")
        require(shutil.disk_usage(target).free >= archive_bytes + self.min_disk * 1024**2,
                "Ruang restore tidak cukup untuk archive dan disk reserve")

        with archive.open("rb") as source:
            self.run(["docker", "run", "--rm", "-i", "--network", "none", "--read-only", "--user", "0:0",
                      "--cap-drop", "ALL", "--cap-add", "CHOWN", "--cap-add", "FOWNER", "--cap-add", "DAC_OVERRIDE",
                      "--security-opt", "no-new-privileges:true", "--memory", "128m", "--cpus", "0.5",
                      "--pids-limit", "32", "--mount", f"type=bind,src={target.resolve()},dst=/restore",
                      "--entrypoint", "tar", self.active_image(), "-xzf", "-", "-C", "/restore"],
                     source=source, timeout=600)

        print("Restore offline selesai; secret, network, rekonsiliasi dan uji isolated belum dijalankan")


def main() -> None:
    os.umask(0o077)
    require(sys.version_info >= (3, 11), "Python >=3.11 diperlukan")
    require(len(sys.argv) >= 2, "ops.py check|doctor|deploy|backup|restore <archive> <empty-directory>|status|acknowledge")

    root = Path(os.environ.get("RAG_DEPLOY_DIR", "/opt/kotoba-hub-rag"))
    ops = Operations(root)

    with (root / ".ops.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError as error:
            raise OpsError("Operasi lain memegang lock; jangan jalankan writer kedua") from error

        action = sys.argv[1]

        if action == "status" and len(sys.argv) == 2:
            print(ops.pending.read_text(encoding="utf-8") if ops.pending.exists() else "Tidak ada operasi pending")
        elif action == "acknowledge" and len(sys.argv) == 2:
            require(ops.pending.exists(), "Tidak ada pending")

            ops.pending.replace(ops.records / f"acknowledged-{datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')}.json")

            print("Pending diarsipkan; tidak menjalankan ulang inference/deploy")
        elif action == "check" and len(sys.argv) == 2:
            ops.active_image()
            ops.preflight()

            ops.probe()
        elif action == "doctor" and len(sys.argv) == 2:
            ops.doctor()
        elif action == "deploy" and len(sys.argv) == 2:
            body = sys.stdin.buffer.read(16385)
            require(len(body) <= 16384, "Release terlalu besar")

            ops.deploy(json.loads(body))
        elif action == "backup" and len(sys.argv) == 2:
            require(not ops.pending.exists(), "Diagnosis pending dahulu")
            ops.preflight()

            ops.backup()
        elif action == "restore" and len(sys.argv) == 4:
            require(not ops.pending.exists(), "Diagnosis pending dahulu")

            ops.restore(Path(sys.argv[2]).resolve(), Path(sys.argv[3]))
        else:
            raise OpsError("Argumen operasi invalid")


if __name__ == "__main__":
    try:
        main()
    except OpsError as error:
        print(f"OPS-01: {error}", file=sys.stderr)
        sys.exit(1)
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError, tarfile.TarError):
        # Do not print subprocess output, env values or malformed input which might include secrets.
        print("OPS-01 gagal; periksa konfigurasi, kapasitas, status pending dan kondisi container secara lokal", file=sys.stderr)
        sys.exit(1)
