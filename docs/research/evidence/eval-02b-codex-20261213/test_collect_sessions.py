"""Synthetic accounting tests; no model calls and no human rating files."""
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch


SPEC = importlib.util.spec_from_file_location("eval02b_collector", Path(__file__).with_name("collect_sessions.py"))
assert SPEC is not None and SPEC.loader is not None
COLLECTOR = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(COLLECTOR)


def write(path, value):
    path.write_text(json.dumps(value), encoding="utf-8")


def events(path, reference, tool=False, completed=True):
    rows = [{"type": "thread.started", "thread_id": reference}]
    if tool:
        rows.append({"type": "item.completed", "item": {"type": "command_execution"}})
    if completed:
        rows.append({"type": "turn.completed", "usage": {"input_tokens": 10, "cached_input_tokens": 4, "output_tokens": 3}})
    path.write_text("\n".join(json.dumps(row) for row in rows), encoding="utf-8")


class CollectorAccounting(unittest.TestCase):
    def setup_fixture(self, directory):
        output = Path(directory)
        tasks = [{"taskId": f"synthetic-{index}", "requestSha256": "a" * 64} for index in range(87)]
        write(output / "second-launch-result.json", {"exitCode": 1})
        events(output / "synthetic-0.attempt2.events.jsonl", "failed-thread", completed=False)
        write(output / "second-task-result.json", {"exitCode": 0})
        events(output / "synthetic-1.events.jsonl", "scored-thread")
        response = {"taskId": "synthetic-1", "requestSha256": "a" * 64, "assessment": {"synthetic": "Not a valid assessment; strict importer must still validate this object"}}
        write(output / "synthetic-1.response.json", response)
        return output, tasks, response

    def test_failed_session_retained_raw_response_preserved_and_usage_not_imputed(self):
        with tempfile.TemporaryDirectory() as directory:
            output, tasks, response = self.setup_fixture(directory)

            with patch.object(COLLECTOR, "OUTPUT", output), patch.object(COLLECTOR.LAUNCHER, "tasks", return_value=tasks):
                submissions, ledger = COLLECTOR.collect()

        rows = submissions["submissions"]
        self.assertEqual(len(rows), 87)
        self.assertEqual(rows[0]["status"], "FAILED")
        self.assertIsNone(rows[0]["session"])
        self.assertEqual(rows[1]["response"], response)
        self.assertEqual(rows[1]["session"]["sessionReference"], "scored-thread")
        self.assertEqual(ledger["actualStartedSessions"], 2)
        self.assertEqual(ledger["failedSessions"], 1)
        self.assertEqual(ledger["notExecutedTasks"], 85)
        self.assertEqual(ledger["observedCliUsage"]["input_tokens"]["knownSubtotal"], 10)
        self.assertIsNone(ledger["observedCliUsage"]["input_tokens"]["completeTotal"])
        self.assertIsNone(ledger["costUsd"])

    def test_tool_use_excludes_response_without_claiming_valid_isolation(self):
        with tempfile.TemporaryDirectory() as directory:
            output, tasks, _ = self.setup_fixture(directory)
            events(output / "synthetic-1.events.jsonl", "scored-thread", tool=True)

            with patch.object(COLLECTOR, "OUTPUT", output), patch.object(COLLECTOR.LAUNCHER, "tasks", return_value=tasks):
                submissions, ledger = COLLECTOR.collect()

        self.assertEqual(submissions["submissions"][1]["status"], "FAILED")
        self.assertIsNone(submissions["submissions"][1]["response"])
        self.assertIsNone(submissions["submissions"][1]["session"])
        self.assertEqual(ledger["sessions"][1]["externalToolEvents"], 1)

    def test_inflight_session_counts_as_started_but_cannot_be_finalized(self):
        with tempfile.TemporaryDirectory() as directory:
            output, tasks, _ = self.setup_fixture(directory)
            write(output / "synthetic-2.plan.json", {"status": "PREPARED"})
            events(output / "synthetic-2.events.jsonl", "inflight-thread", completed=False)

            with patch.object(COLLECTOR, "OUTPUT", output), patch.object(COLLECTOR.LAUNCHER, "tasks", return_value=tasks):
                _, ledger = COLLECTOR.collect()

        self.assertEqual(ledger["actualStartedSessions"], 3)
        self.assertEqual(ledger["inFlightTasks"], 1)
        self.assertEqual(ledger["notExecutedTasks"], 84)

    def test_reused_client_session_id_is_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            output, tasks, _ = self.setup_fixture(directory)
            events(output / "synthetic-1.events.jsonl", "failed-thread")

            with patch.object(COLLECTOR, "OUTPUT", output), patch.object(COLLECTOR.LAUNCHER, "tasks", return_value=tasks):
                with self.assertRaisesRegex(ValueError, "Duplicate session"):
                    COLLECTOR.collect()


if __name__ == "__main__":
    unittest.main()
