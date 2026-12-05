"""Behavior tests OPS-01 tanpa Docker, secret provider atau jaringan."""

from __future__ import annotations

import copy
import fcntl
import io
import json
from pathlib import Path
import subprocess
import sys
import tarfile
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "scripts/deployment"))

import ops  # noqa: E402


class OperationsTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temporary = tempfile.TemporaryDirectory(prefix="ops01-unit-")
        self.addCleanup(self.temporary.cleanup)

        self.root = Path(self.temporary.name) / "deploy"
        self.root.mkdir()

        self.backups = Path(self.temporary.name) / "backups"
        self.backups.mkdir(mode=0o700)

        self.repository = "docker.io/example/kotoba-hub-rag"
        self.image = self.repository + "@sha256:" + "a" * 64

        config = {"imageRepository": self.repository, "backupDirectory": str(self.backups),
                  "minFreeDiskMiB": 8192, "maxContainerMemoryMiB": 3584}

        self.write("deploy.json", json.dumps(config))
        self.write("app.env", "SECRET=do-not-print\n")
        self.write("qdrant.env", "SECRET=do-not-print\n")
        self.write("release.env", f"RAG_IMAGE={self.image}\n")

        for name in ops.BINDINGS:
            self.write(name, "{}")

        self.release = {"schemaVersion": "ops-01-v1", "commit": "c" * 40, "image": self.image,
                        "bindings": {name: ops.digest(self.root / name) for name in ops.BINDINGS}}

        self.operations = ops.Operations(self.root)

    def write(self, name: str, body: str) -> None:
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)

        path.write_text(body, encoding="utf-8")
        path.chmod(0o600)

    def archive(self, extra: tarfile.TarInfo | None = None) -> Path:
        path = self.backups / "test.tar.gz"

        with tarfile.open(path, "w:gz") as archive:
            for name in ops.ARCHIVE_PATHS:
                item = tarfile.TarInfo(name)
                item.type = tarfile.DIRTYPE if name in {"state", "runtime"} else tarfile.REGTYPE
                archive.addfile(item, io.BytesIO(b""))

            if extra:
                archive.addfile(extra, io.BytesIO(b""))

        path.with_suffix(".gz.sha256").write_text(ops.digest(path) + "\n", encoding="ascii")
        return path

    def test_release_rejects_wrong_repository_tag_and_unknown_binding(self) -> None:
        for image in ("docker.io/attacker/rag@sha256:" + "a" * 64, self.repository + ":latest", self.image + "\n"):
            with self.subTest(image=image), self.assertRaises(ops.OpsError):
                ops.validate_release({**self.release, "image": image}, self.repository)

        changed = copy.deepcopy(self.release)
        changed["bindings"]["app.env"] = "a" * 64

        with self.assertRaises(ops.OpsError):
            ops.validate_release(changed, self.repository)

    def test_release_requires_installed_matching_config(self) -> None:
        ops.validate_release(self.release, self.repository, self.root)

        self.write("runtime/bundle.json", '{"changed":true}')

        with self.assertRaises(ops.OpsError):
            ops.validate_release(self.release, self.repository, self.root)

    def test_stale_script_blocks_deploy_before_docker_backup_or_pending(self) -> None:
        original = (self.root / "release.env").read_bytes()
        self.write("scripts/deployment/ops.py", "# previous provisioned script\n")

        with patch.object(self.operations, "preflight") as preflight, \
                patch.object(self.operations, "run") as run, \
                patch.object(self.operations, "backup") as backup, \
                patch.object(self.operations, "compose") as compose, \
                self.assertRaisesRegex(ops.OpsError, r"Provision ulang binding yang ditinjau: scripts/deployment/ops\.py"):
            self.operations.deploy(self.release)

        preflight.assert_not_called()
        run.assert_not_called()
        backup.assert_not_called()
        compose.assert_not_called()
        self.assertFalse(self.operations.pending.exists())
        self.assertEqual((self.root / "release.env").read_bytes(), original)

    def test_matching_script_reprovision_preserves_other_binding_checks(self) -> None:
        self.write("scripts/deployment/ops.py", "# previous provisioned script\n")

        self.write("scripts/deployment/ops.py", "{}")

        self.assertEqual(
            ops.validate_release(self.release, self.repository, self.root), self.release
        )

        self.write("runtime/bundle.json", '{"changed":true}')

        with self.assertRaisesRegex(ops.OpsError, r"Provision ulang binding yang ditinjau: runtime/bundle\.json"):
            ops.validate_release(self.release, self.repository, self.root)

    def test_secret_permissions_reject_world_readable_and_symlink(self) -> None:
        (self.root / "app.env").chmod(0o644)

        with self.assertRaises(ops.OpsError):
            ops.secret_file(self.root / "app.env")

        (self.root / "linked").symlink_to(self.root / "qdrant.env")

        with self.assertRaises(ops.OpsError):
            ops.secret_file(self.root / "linked")

    def test_release_env_is_never_shell_evaluated(self) -> None:
        self.write("release.env", 'RAG_IMAGE=$(touch /tmp/should-not-exist)\n')

        with self.assertRaises(ops.OpsError):
            self.operations.active_image()

    def test_pending_blocks_deployment_without_calling_docker(self) -> None:
        ops.atomic_json(self.operations.pending, {"phase": "replace"})

        with patch.object(self.operations, "run") as run, self.assertRaises(ops.OpsError):
            self.operations.deploy(self.release)

        run.assert_not_called()

    def test_main_rejects_held_lock_before_deploy_or_reading_release(self) -> None:
        previous = ops.os.umask(0o077)
        self.addCleanup(ops.os.umask, previous)
        original = (self.root / "release.env").read_bytes()

        with (self.root / ".ops.lock").open("a") as holder:
            fcntl.flock(holder, fcntl.LOCK_EX | fcntl.LOCK_NB)

            with patch.dict(ops.os.environ, {"RAG_DEPLOY_DIR": str(self.root)}), \
                    patch.object(ops.sys, "argv", ["ops.py", "deploy"]), \
                    patch.object(ops.sys, "stdin", object()), \
                    patch.object(self.operations, "deploy") as deploy, \
                    patch.object(ops, "Operations", return_value=self.operations), \
                    self.assertRaisesRegex(ops.OpsError, "Operasi lain memegang lock"):
                ops.main()

            deploy.assert_not_called()

        self.assertFalse(self.operations.pending.exists())
        self.assertEqual((self.root / "release.env").read_bytes(), original)

    def test_main_reuses_existing_lock_file_and_preserves_pending_after_status(self) -> None:
        previous = ops.os.umask(0o077)
        self.addCleanup(ops.os.umask, previous)
        lock_path = self.root / ".ops.lock"

        with lock_path.open("a") as holder:
            fcntl.flock(holder, fcntl.LOCK_EX | fcntl.LOCK_NB)

        inode = lock_path.stat().st_ino
        record = {"phase": "replace"}
        ops.atomic_json(self.operations.pending, record)
        output = io.StringIO()

        with patch.dict(ops.os.environ, {"RAG_DEPLOY_DIR": str(self.root)}), \
                patch.object(ops.sys, "argv", ["ops.py", "status"]), \
                patch.object(ops.sys, "stdout", output):
            ops.main()

        self.assertEqual(json.loads(output.getvalue()), record)
        self.assertEqual(json.loads(self.operations.pending.read_text()), record)
        self.assertEqual(lock_path.stat().st_ino, inode)

        with lock_path.open("a") as probe:
            fcntl.flock(probe, fcntl.LOCK_EX | fcntl.LOCK_NB)

    def test_failed_replace_retains_pending_and_active_digest(self) -> None:
        candidate = {**self.release, "image": self.repository + "@sha256:" + "b" * 64}
        original = (self.root / "release.env").read_bytes()

        with patch.object(self.operations, "preflight"), patch.object(self.operations, "backup", return_value=self.backups / "backup.tar.gz"), \
                patch.object(self.operations, "validate_startup"), \
                patch.object(self.operations, "run", return_value="c" * 40), \
                patch.object(self.operations, "compose", side_effect=ops.OpsError("replace failed")), \
                self.assertRaises(ops.OpsError):
            self.operations.deploy(candidate)

        self.assertEqual((self.root / "release.env").read_bytes(), original)
        self.assertEqual(json.loads(self.operations.pending.read_text())["phase"], "replace")

    def test_command_error_redacts_stderr_and_arguments_but_keeps_safe_diagnostic(self) -> None:
        result = subprocess.CompletedProcess([], 1, b"", b"secret=do-not-print")

        with patch.object(ops.subprocess, "run", return_value=result), \
                self.assertRaises(ops.OpsError) as failure:
            self.operations.run(["docker", "pull", "secret=do-not-print"])

        self.assertIn("DOCKER_PULL_FAILED exit=1", str(failure.exception))
        self.assertNotIn("do-not-print", str(failure.exception))

        result.stderr = b"Container created; secret=do-not-print\n" + json.dumps(
            {"status": "not_ready", "stage": "source-corpus", "code": "FILE_NOT_FOUND", "secret": "do-not-print"}
        ).encode() + b"\n"

        with patch.object(ops.subprocess, "run", return_value=result), \
                self.assertRaises(ops.OpsError) as failure:
            self.operations.run(["docker", "compose", "run", "rag"], diagnostic=True)

        self.assertIn("source-corpus: FILE_NOT_FOUND", str(failure.exception))
        self.assertNotIn("do-not-print", str(failure.exception))

    def test_timeout_names_operation_without_exposing_captured_output(self) -> None:
        error = subprocess.TimeoutExpired(["docker", "pull", "secret"], 10, stderr=b"secret")

        with patch.object(ops.subprocess, "run", side_effect=error), \
                self.assertRaises(ops.OpsError) as failure:
            self.operations.run(["docker", "pull", "secret"])

        self.assertIn("DOCKER_PULL_TIMEOUT", str(failure.exception))
        self.assertNotIn("secret", str(failure.exception))

    def test_diagnostic_rejects_raw_or_malformed_values(self) -> None:
        for value in (b"Authorization: Bearer secret", b"[]", b"x" * 2049,
                      b'{"status":"not_ready","stage":"source","code":"secret value"}'):
            with self.subTest(value=value):
                self.assertIsNone(ops.diagnostic_code(value))

    def test_invalid_startup_blocks_backup_and_pending_creation(self) -> None:
        original = (self.root / "release.env").read_bytes()

        with patch.object(self.operations, "preflight"), \
                patch.object(self.operations, "run", return_value="c" * 40), \
                patch.object(self.operations, "validate_startup", side_effect=ops.OpsError("source-corpus: FILE_NOT_FOUND")), \
                patch.object(self.operations, "backup") as backup, \
                self.assertRaises(ops.OpsError):
            self.operations.deploy(self.release)

        backup.assert_not_called()
        self.assertFalse(self.operations.pending.exists())
        self.assertEqual((self.root / "release.env").read_bytes(), original)

    def test_startup_uses_candidate_image_without_starting_dependencies(self) -> None:
        candidate_image = self.repository + "@sha256:" + "b" * 64

        with patch.object(self.operations, "compose", return_value='{"status":"ready"}') as compose:
            self.operations.validate_startup(candidate_image)

        compose.assert_called_once_with("run", "--rm", "--no-deps", "-T", "--pull", "never", "rag", "node",
                                        "dist/bootstrap/deployment-check.js", diagnostic=True, image=candidate_image)

    def test_probe_reports_stopped_rag_before_running_exec(self) -> None:
        with patch.object(self.operations, "compose", return_value="rag-id") as compose, \
                patch.object(self.operations, "run", return_value=json.dumps([{"State": {"Running": False}}])), \
                self.assertRaisesRegex(ops.OpsError, "RAG_NOT_RUNNING"):
            self.operations.probe()

        compose.assert_called_once_with("ps", "-aq", "rag")

    def test_doctor_preserves_pending_and_rejects_image_release_mismatch(self) -> None:
        ops.atomic_json(self.operations.pending, {"phase": "replace"})
        original = self.operations.pending.read_bytes()
        container = {"State": {"Running": True, "OOMKilled": False},
                     "Config": {"Image": self.repository + "@sha256:" + "b" * 64}}

        with patch.object(self.operations, "compose", return_value="rag-id"), \
                patch.object(self.operations, "run", return_value=json.dumps([container])), \
                patch.object(self.operations, "preflight"), patch.object(self.operations, "validate_startup"), \
                patch.object(self.operations, "probe"), patch("sys.stdout", new_callable=io.StringIO), \
                self.assertRaisesRegex(ops.OpsError, "RELEASE_STATE_MISMATCH"):
            self.operations.doctor()

        self.assertEqual(self.operations.pending.read_bytes(), original)
        self.assertEqual(self.operations.active_image(), self.image)

    def test_probe_distinguishes_dependency_errors_and_uses_exact_count(self) -> None:
        manifest = self.root / "probe-manifest.json"
        manifest.write_text(json.dumps({"corpusVersion": "fixture", "physicalCollection": "fixture", "expectedPointCount": 394}))
        scenarios = (
            ({}, None),
            ({"collectionStatus": 404}, "QDRANT_COLLECTION_NOT_FOUND"),
            ({"qdrantStatus": 401}, "AUTH_FAILED"),
            ({"count": 393}, "INDEX_COUNT_MISMATCH"),
            ({"dimension": 768}, "INDEX_DIMENSION_MISMATCH"),
            ({"readyStatus": 503}, "OPERATIONAL_NOT_READY"),
        )

        for scenario, expected_code in scenarios:
            with self.subTest(scenario=scenario):
                def compose(*args: str, **kwargs: object) -> str:
                    if args[0] == "ps":
                        return "rag-id"

                    program = args[-1]
                    preamble = "const scenario=" + json.dumps(scenario) + ";" + """
globalThis.fetch = async (url, options={}) => {
  let status=200, result={};
  if (url.endsWith('/health/live')) result={status:'live'};
  else if (url.endsWith('/readyz')) status=scenario.qdrantStatus ?? 200;
  else if (url.endsWith('/health/ready')) {status=scenario.readyStatus ?? 200;result={status:status===200?'ready':'not_ready'};}
  else if (url.endsWith('/points/count')) {
    if (options.method!=='POST' || JSON.parse(options.body).exact!==true) throw new Error('Exact count required');
    result={result:{count:scenario.count ?? 394}};
  } else if (url==='http://qdrant:6333/collections/fixture') {
    status=scenario.collectionStatus ?? 200;
    result={result:{points_count:999,config:{params:{vectors:{dense:{size:scenario.dimension ?? 1024}}}}}};
  } else throw new Error('Unexpected network call');
  return {status,ok:status===200,json:async()=>result};
};
"""
                    result = subprocess.run(["node", "--input-type=module", "-e", preamble + program],
                                            env={"PATH": ops.os.environ.get("PATH", ""), "API_SERVICE_TOKEN": "fixture",
                                                 "QDRANT_API_KEY": "fixture", "API_CORPUS_VERSION": "fixture",
                                                 "RETRIEVAL_INDEX_MANIFEST": str(manifest)},
                                            capture_output=True, timeout=10, check=False)

                    if result.returncode != 0:
                        detail = ops.diagnostic_code(result.stdout)
                        raise ops.OpsError(detail or "Unexpected probe failure")

                    return result.stdout.decode()

                with patch.object(self.operations, "compose", side_effect=compose), \
                        patch.object(self.operations, "run", return_value=json.dumps([{"State": {"Running": True}}])), \
                        patch.object(ops.time, "monotonic", side_effect=(0, 31)), \
                        patch("sys.stdout", new_callable=io.StringIO) as output:
                    if expected_code:
                        with self.assertRaisesRegex(ops.OpsError, expected_code):
                            self.operations.probe()
                    else:
                        self.operations.probe()

                        self.assertEqual(json.loads(output.getvalue()), {"live": 200, "qdrant": 200,
                                                                        "indexPoints": 394, "readiness": 200})

    def test_memory_gate_includes_existing_app_and_mysql(self) -> None:
        containers = [{"Config": {"Labels": {}}, "HostConfig": {"Memory": 1536 * 1024**2}}] * 2
        outputs = [str(self.root), "app mysql", json.dumps(containers)]

        with patch.object(self.operations, "run", side_effect=outputs), \
                patch.object(ops.shutil, "disk_usage", return_value=type("Disk", (), {"free": 20 * 1024**3})()), \
                patch.object(self.operations, "compose") as compose, self.assertRaises(ops.OpsError):
            self.operations.preflight()

        compose.assert_not_called()

    def test_memory_config_accepts_new_ceiling_and_rejects_invalid_budgets(self) -> None:
        config = json.loads((self.root / "deploy.json").read_text())

        for budget in (3072, 3584):
            with self.subTest(budget=budget):
                self.write("deploy.json", json.dumps({**config, "maxContainerMemoryMiB": budget}))

                operations = ops.Operations(self.root)

                self.assertEqual(operations.max_memory, budget)

        for budget in (1023, 3585, True, 3584.0, "3584"):
            with self.subTest(budget=budget):
                self.write("deploy.json", json.dumps({**config, "maxContainerMemoryMiB": budget}))

                with self.assertRaises(ops.OpsError):
                    ops.Operations(self.root)

    def test_memory_gate_obeys_configured_budget_without_double_counting_rag(self) -> None:
        config = json.loads((self.root / "deploy.json").read_text())
        scenarios = (
            (3584, (1536, 1024), True),
            (3584, (1536, 1025), False),
            (3072, (1536, 1024), False),
            (3072, (1024, 1024), True),
        )

        for budget, limits, accepted in scenarios:
            with self.subTest(budget=budget, limits=limits):
                self.write("deploy.json", json.dumps({**config, "maxContainerMemoryMiB": budget}))
                operations = ops.Operations(self.root)
                containers = [
                    {"Config": {"Labels": {"com.docker.compose.project": "kotoba-hub"}},
                     "HostConfig": {"Memory": limit * 1024**2}}
                    for limit in limits
                ]
                containers += [
                    {"Config": {"Labels": {"com.docker.compose.project": ops.PROJECT}},
                     "HostConfig": {"Memory": 512 * 1024**2}}
                    for _ in range(2)
                ]
                outputs = [str(self.root), "app mysql rag qdrant", json.dumps(containers)]

                with patch.object(operations, "run", side_effect=outputs), \
                        patch.object(ops.shutil, "disk_usage", return_value=type("Disk", (), {"free": 20 * 1024**3})()), \
                        patch.object(operations, "compose") as compose:
                    if accepted:
                        operations.preflight()

                        compose.assert_called_once_with("config", "--quiet")
                    else:
                        with self.assertRaisesRegex(ops.OpsError, "Total limit"):
                            operations.preflight()

                        compose.assert_not_called()

    def test_memory_gate_still_rejects_other_container_without_limit(self) -> None:
        containers = [{"Config": {"Labels": {}}, "HostConfig": {"Memory": 0}}]
        outputs = [str(self.root), "unlimited", json.dumps(containers)]

        with patch.object(self.operations, "run", side_effect=outputs), \
                patch.object(ops.shutil, "disk_usage", return_value=type("Disk", (), {"free": 20 * 1024**3})()), \
                patch.object(self.operations, "compose") as compose:
            with self.assertRaisesRegex(ops.OpsError, "Container lain tanpa batas RAM"):
                self.operations.preflight()

            compose.assert_not_called()

    def test_archive_rejects_traversal_links_and_secret_paths(self) -> None:
        members = [tarfile.TarInfo("../escape"), tarfile.TarInfo("/absolute"), tarfile.TarInfo("app.env")]
        link = tarfile.TarInfo("state/link")
        link.type = tarfile.SYMTYPE
        link.linkname = "/etc/passwd"
        members.append(link)

        for member in members:
            with self.subTest(name=member.name):
                archive = self.archive(member)

                with self.assertRaises(ops.OpsError):
                    ops.validate_archive(archive)

    def test_restore_rejects_checksum_drift_before_docker(self) -> None:
        archive = self.archive()
        archive.write_bytes(archive.read_bytes() + b"changed")
        target = Path(self.temporary.name) / "restored"
        target.mkdir()

        with patch.object(self.operations, "run") as run, self.assertRaises(ops.OpsError):
            self.operations.restore(archive, target)

        run.assert_not_called()

    def test_restore_refuses_nonempty_and_active_directory(self) -> None:
        archive = self.archive()

        for target in (self.root, self.root / "empty"):
            target.mkdir(exist_ok=True)

            with patch.object(self.operations, "run") as run, self.assertRaises(ops.OpsError):
                self.operations.restore(archive, target)

            run.assert_not_called()

    def test_backup_restarts_previously_running_services_on_copy_failure(self) -> None:
        def compose(*args: str, **kwargs: str) -> str:
            if args[0] == "ps":
                return "rag\nqdrant" if args[1] == "--services" else ""

            return ""

        with patch.object(self.operations, "compose", side_effect=compose) as calls, \
                patch.object(self.operations, "run", side_effect=ops.OpsError("copy failed")), \
                self.assertRaises(ops.OpsError):
            self.operations.backup()

        self.assertEqual(calls.call_args.args, ("start", "rag", "qdrant"))
        self.assertEqual(list(self.backups.iterdir()), [])

    def test_atomic_record_is_private(self) -> None:
        previous = ops.os.umask(0o077)
        self.addCleanup(ops.os.umask, previous)

        ops.atomic_json(self.operations.pending, {"phase": "backup"})

        self.assertEqual(json.loads(self.operations.pending.read_text()), {"phase": "backup"})
        self.assertEqual(self.operations.pending.stat().st_mode & 0o777, 0o600)


if __name__ == "__main__":
    unittest.main()
