from __future__ import annotations

import hashlib
import io
import json
from pathlib import Path
import tarfile
import tempfile
import unittest

from source_archive import import_source


class SourceArchiveTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temporary = tempfile.TemporaryDirectory(prefix="ops01-source-")
        self.addCleanup(self.temporary.cleanup)

        self.root = Path(self.temporary.name)
        self.snapshot = "artifacts/data-01/snapshot-test/candidates.jsonl"

        body = '日本語\n'.encode()
        manifest = {"artifacts": {}, "snapshot_directory": "artifacts/data-01/snapshot-test",
                    "immutable_snapshot_files": {"candidates.jsonl": {"sha256": hashlib.sha256(body).hexdigest()}}}

        encoded = json.dumps(manifest).encode()
        pointer = json.dumps({"manifest": "data-01-v3/manifest.json", "manifest_sha256": hashlib.sha256(encoded).hexdigest()}).encode()

        self.documents = {"research/corpus/current.json": pointer, "research/corpus/data-01-v3/manifest.json": encoded,
                          self.snapshot: body}

        for name, content in self.documents.items():
            if name.startswith("research/"):
                path = self.root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(content)

    def archive(self, documents: dict[str, bytes]) -> tuple[Path, str]:
        path = self.root / "source.tar.gz"

        with tarfile.open(path, "w:gz") as archive:
            for name, body in documents.items():
                member = tarfile.TarInfo(name)
                member.size = len(body)
                archive.addfile(member, io.BytesIO(body))

        return path, hashlib.sha256(path.read_bytes()).hexdigest()

    def test_import_verifies_then_writes_only_ignored_snapshot(self) -> None:
        path, checksum = self.archive(self.documents)
        before = (self.root / "research/corpus/current.json").read_bytes()

        import_source(path, checksum, self.root)

        self.assertEqual((self.root / self.snapshot).read_bytes(), '日本語\n'.encode())
        self.assertEqual((self.root / "research/corpus/current.json").read_bytes(), before)

    def test_corrupt_source_rejected_before_any_write(self) -> None:
        path, checksum = self.archive({**self.documents, self.snapshot: b"different"})

        with self.assertRaises(ValueError):
            import_source(path, checksum, self.root)

        self.assertFalse((self.root / "artifacts").exists())

    def test_unexpected_path_and_checksum_are_rejected(self) -> None:
        path, checksum = self.archive({**self.documents, "../outside": b"escape"})

        with self.assertRaises(ValueError):
            import_source(path, checksum, self.root)

        with self.assertRaises(ValueError):
            import_source(path, "0" * 64, self.root)

        self.assertFalse((self.root / "artifacts").exists())


if __name__ == "__main__":
    unittest.main()
