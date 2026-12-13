"""Offline guard tests: no model or network calls."""
import contextlib
import importlib.util
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch


SPEC = importlib.util.spec_from_file_location("eval02b_launcher", Path(__file__).with_name("run_remaining.py"))
assert SPEC is not None and SPEC.loader is not None
LAUNCHER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(LAUNCHER)


class LauncherGuards(unittest.TestCase):
    def test_default_only_plans_without_launching(self):
        with patch.object(LAUNCHER, "tasks", return_value=[{}] * 87), patch.object(LAUNCHER, "run_task", side_effect=AssertionError("Unexpected launch")), patch("sys.argv", ["launcher"]), contextlib.redirect_stdout(io.StringIO()) as output:
            LAUNCHER.main()

        report = json.loads(output.getvalue())
        self.assertEqual(report["tasks"], 85)
        self.assertEqual(report["retries"], 0)

    def test_stops_new_dispatch_after_failure_and_excludes_first_two(self):
        jobs = [{"taskId": str(index)} for index in range(87)]
        seen = []

        def failed(task):
            seen.append(task["taskId"])
            return {"status": "FAILED"}

        with patch.object(LAUNCHER, "tasks", return_value=jobs), patch.object(LAUNCHER, "run_task", side_effect=failed), patch.object(LAUNCHER, "read_object", return_value={"auth_mode": "chatgpt"}), patch.dict("os.environ", {}, clear=True), patch("sys.argv", ["launcher", "--execute", "--jobs", "1"]):
            with self.assertRaisesRegex(RuntimeError, "stopped"):
                LAUNCHER.main()

        self.assertEqual(seen, ["2"])

    def test_unfinished_checkpoint_never_launches_again(self):
        with tempfile.TemporaryDirectory() as directory:
            out = Path(directory)
            (out / "task.plan.json").write_text("{}", encoding="utf-8")

            with patch.object(LAUNCHER, "OUTPUT", out), patch.object(LAUNCHER.subprocess, "Popen", side_effect=AssertionError("Unexpected retry")):
                with self.assertRaisesRegex(ValueError, "do not retry"):
                    LAUNCHER.run_task({"taskId": "task", "requestSha256": "x"})

    def test_event_audit_detects_tools_and_preserves_observed_usage(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "events.jsonl"
            events = [
                {"type": "thread.started", "thread_id": "synthetic-thread"},
                {"type": "item.completed", "item": {"type": "command_execution"}},
                {"type": "turn.completed", "usage": {"input_tokens": 10, "output_tokens": 3}},
            ]
            path.write_text("\n".join(json.dumps(event) for event in events), encoding="utf-8")

            report = LAUNCHER.inspect_events(path)

        self.assertEqual(report["externalToolEvents"], 1)
        self.assertEqual(report["completedTurns"], 1)
        self.assertEqual(report["observedCliUsage"], {"input_tokens": 10, "output_tokens": 3})


if __name__ == "__main__":
    unittest.main()
