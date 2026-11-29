"""Import source internal untuk CI, dipin hash dan diperiksa per-file terhadap manifest Git."""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
import re
import sys
import tarfile


def import_source(archive_path: Path, checksum: str, root: Path) -> None:
    if not re.fullmatch(r"[a-f0-9]{64}", checksum) or archive_path.stat().st_size > 64 * 1024**2:
        raise ValueError("Archive/checksum source invalid")
    if hashlib.sha256(archive_path.read_bytes()).hexdigest() != checksum:
        raise ValueError("Checksum source archive berbeda")

    current_path = root / "research/corpus/current.json"
    current = json.loads(current_path.read_text())
    manifest_path = "research/corpus/" + current["manifest"]
    manifest = json.loads((root / manifest_path).read_text())

    expected = {"research/corpus/current.json": hashlib.sha256(current_path.read_bytes()).hexdigest(),
                manifest_path: current["manifest_sha256"]}

    for name, entry in manifest["artifacts"].items():
        expected[str(Path(manifest_path).parent / name)] = entry["sha256"]

    for name, entry in manifest["immutable_snapshot_files"].items():
        expected[str(Path(manifest["snapshot_directory"]) / name)] = entry["sha256"]

    documents: dict[str, bytes] = {}
    total = 0

    with tarfile.open(archive_path, "r:gz") as archive:
        for member in archive:
            name = member.name.removeprefix("./")

            if member.isdir():
                if name.startswith("/") or ".." in Path(name).parts:
                    raise ValueError("Direktori archive invalid")
                continue

            if not member.isfile() or name not in expected or name in documents:
                raise ValueError("Member archive invalid")

            total += member.size
            if total > 64 * 1024**2:
                raise ValueError("Source terlalu besar")

            source = archive.extractfile(member)
            if source is None:
                raise ValueError("Member source hilang")

            body = source.read()
            if hashlib.sha256(body).hexdigest() != expected[name]:
                raise ValueError("Source berbeda dari manifest Git")

            documents[name] = body

    if set(documents) != set(expected):
        raise ValueError("Source archive tidak lengkap")

    # Tracked metadata stays read-only. Only recreate ignored snapshots after every entry validates.
    for name, body in documents.items():
        if name.startswith("artifacts/"):
            path = root / name
            if any(parent.is_symlink() for parent in [path, *path.parents]):
                raise ValueError("Symlink pada target source")

            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(body)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("source_archive.py <archive> <sha256>")

    import_source(Path(sys.argv[1]), sys.argv[2], Path(__file__).resolve().parents[2])

    print("Source CI cocok dengan manifest Git; tanpa paid call")
