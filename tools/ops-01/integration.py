"""Docker nyata disposable: auth/health, outage, cold backup, restore dan persistensi."""

from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
import uuid

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "scripts/deployment"))

import ops  # noqa: E402


def main() -> None:
    os.umask(0o077)

    image = sys.argv[1]
    repository = Path(__file__).resolve().parents[2]

    (repository / "artifacts/ops-01").mkdir(parents=True, exist_ok=True)

    temporary = Path(tempfile.mkdtemp(prefix="ops01-integration-", dir=repository / "artifacts/ops-01"))
    root = temporary / "deployment"
    project = "ops01-" + uuid.uuid4().hex[:12]

    restored = temporary / "restored"
    restored.mkdir()

    def docker(*args: str) -> str:
        return subprocess.check_output(["docker", *args], text=True, stderr=subprocess.PIPE, timeout=180).strip()

    def setup(path: Path) -> None:
        subprocess.run(["node", str(repository / "tools/ops-01/release.mjs"), "package", str(path)], check=True)
        subprocess.run(["node", str(repository / "tools/ops-01/release.mjs"), "source", str(path)], check=True)

        text = (path / "compose.production.yaml").read_text()
        # No host ports in the disposable test, avoiding the running app and production port.
        text = text.replace("    ports:\n      - '127.0.0.1:3001:3000'\n", "")
        (path / "compose.production.yaml").write_text(text)

        manifest = json.loads((path / "runtime/index-manifest.json").read_text())
        manifest["expectedPointCount"] = 1
        manifest["physicalCollection"] = "kotoba_ops01_fixture"
        manifest["indexRevision"] = "ops01_fixture"
        (path / "runtime/index-manifest.json").write_text(json.dumps(manifest))

        backup = temporary / "backups"
        backup.mkdir(mode=0o700, exist_ok=True)

        (path / "deploy.json").write_text(json.dumps({"imageRepository": "docker.io/example/rag", "backupDirectory": str(backup),
                                                    "minFreeDiskMiB": 8192, "maxContainerMemoryMiB": 3584}))
        (path / "release.env").write_text(f"RAG_IMAGE={image}\n")
        (path / "app.env").write_text("API_SERVICE_TOKEN=ops01-fixture-token-long\nAPI_CORPUS_VERSION=uc-02-rubric-v3\nAPI_ALLOWED_MODES=LLM_ONLY\nQDRANT_API_KEY=ops01-fixture-key\nUC02_RUBRIC_BUNDLE_SHA256=e437414b83779a496a2f937174db96f199c1e1b84cfe77dace94e4e618d02adf\nAPI_MAX_CONCURRENT=2\nHF_INFERENCE_ENABLED=false\nOPENAI_ENABLED=true\nOPENAI_API_KEY=ops01-fixture-not-a-real-key\nQDRANT_ENABLED=false\nRETRIEVAL_ENABLED=false\n")
        (path / "qdrant.env").write_text("QDRANT__SERVICE__API_KEY=ops01-fixture-key\n")

        for name in ("deploy.json", "release.env", "app.env", "qdrant.env"):
            (path / name).chmod(0o600)

        (path / "state").mkdir(exist_ok=True)

        docker("run", "--rm", "--network", "none", "--user", "0:0", "--mount", f"type=bind,src={path / 'state'},dst=/state",
               "--entrypoint", "sh", image, "-c", "mkdir -p /state/observability /state/qdrant/storage /state/qdrant/snapshots; chown -R 1000:1000 /state; chmod 700 /state/observability")

    def instance(path: Path) -> ops.Operations:
        result = ops.Operations(path)
        result.project = project

        # The test exercises the locally built image, never accepts a tag through production validate_release.
        result.active_image = lambda: image

        return result

    def node(current: ops.Operations, program: str) -> str:
        return current.compose("exec", "-T", "rag", "node", "--input-type=module", "-e", program)

    active = None

    try:
        setup(root)

        active = instance(root)

        try:
            active.compose("up", "-d", "--wait", "--wait-timeout", "90")
        except ops.OpsError:
            print(active.compose("logs", "--tail", "60"), flush=True)
            raise

        for _ in range(60):
            try:
                node(active, "const r=await fetch('http://qdrant:6333/readyz',{headers:{'api-key':process.env.QDRANT_API_KEY}}); if(!r.ok)process.exit(1)")
                break
            except ops.OpsError:
                time.sleep(0.2)
        else:
            raise AssertionError("Qdrant tidak ready")

        node(active, """
const base='http://qdrant:6333/collections/kotoba_ops01_fixture';
const headers={'api-key':process.env.QDRANT_API_KEY,'content-type':'application/json'};
let r=await fetch(base,{method:'PUT',headers,body:JSON.stringify({vectors:{dense:{size:1024,distance:'Cosine'}}})}); if(!r.ok)process.exit(1);
r=await fetch(base+'/points?wait=true',{method:'PUT',headers,body:JSON.stringify({points:[{id:1,vector:{dense:Array.from({length:1024},(_,i)=>i===0?1:0)},payload:{source:'日本語'}}]})}); if(!r.ok)process.exit(1);
const fs=await import('node:fs/promises');
await fs.mkdir('/state/observability/responses',{recursive:true});
await fs.writeFile('/state/observability/responses/fixture.json','{"state":"UNKNOWN","cost":null,"answer":"日本語"}');
const r2=await fetch('http://127.0.0.1:3000/health/live'); if(r2.status!==401)process.exit(1);
""")

        active.probe()

        active.validate_startup(image)

        # A complete source package is required before any cold backup or replacement.
        inventory = root / "source/research/corpus/data-01-v3/source-inventory.jsonl"
        held_inventory = inventory.with_suffix(".held")
        inventory.rename(held_inventory)

        try:
            try:
                active.validate_startup(image)
                raise AssertionError("Source tidak lengkap harus ditolak")
            except ops.OpsError as error:
                assert "SOURCE_CORPUS_MISSING" in str(error)
        finally:
            held_inventory.rename(inventory)

        active.compose("stop", "qdrant")

        try:
            active.probe()
            raise AssertionError("Outage Qdrant harus gagal")
        except ops.OpsError:
            pass

        active.compose("start", "qdrant")
        time.sleep(1)

        backup = active.backup()

        active.probe()

        active.restore(backup, restored)

        # Check byte fidelity of registry/replay including Japanese and null/UNKNOWN.
        restored_bytes = docker("run", "--rm", "--network", "none", "--user", "1000:1000", "--mount",
                                f"type=bind,src={restored / 'state/observability'},dst=/observations,readonly",
                                "--entrypoint", "cat", image, "/observations/responses/fixture.json")

        assert restored_bytes == '{"state":"UNKNOWN","cost":null,"answer":"日本語"}'

        # Stop the original before starting the restored stack. Same isolated project, no second writer.
        active.compose("down")

        for name in ("app.env", "qdrant.env", "deploy.json"):
            shutil.copyfile(root / name, restored / name)
            (restored / name).chmod(0o600)
        shutil.copytree(root / "scripts", restored / "scripts")

        active = instance(restored)

        active.compose("up", "-d", "--wait", "--wait-timeout", "90")

        active.probe()
        actual = node(active, "const r=await fetch('http://qdrant:6333/collections/kotoba_ops01_fixture/points/1',{headers:{'api-key':process.env.QDRANT_API_KEY}}); if(!r.ok)process.exit(1);console.log((await r.json()).result.payload.source)")

        assert actual == "日本語"

        active.compose("restart")

        for _ in range(60):
            try:
                active.probe()
                break
            except ops.OpsError:
                time.sleep(0.2)
        else:
            raise AssertionError("Restart gagal")

        print(json.dumps({"task": "OPS-01", "paidCalls": 0, "auth": True, "outage": True,
                          "backupSha256": hashlib.sha256(backup.read_bytes()).hexdigest(),
                          "restore": True, "restartPersistence": True, "registryBytesPreserved": True}))
    finally:
        if active:
            active.compose("down")

        # Cleanup only the unique disposable directory, including files owned by container UID 1000.
        docker("run", "--rm", "--network", "none", "--user", "0:0", "--mount", f"type=bind,src={temporary},dst=/cleanup",
               "--entrypoint", "sh", image, "-c", "rm -rf /cleanup/*")
        temporary.rmdir()


if __name__ == "__main__":
    main()
