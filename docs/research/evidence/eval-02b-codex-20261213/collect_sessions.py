"""Collect raw Codex results without changing assessments or inventing metadata."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
from hashlib import sha256
import importlib.util
import json
from pathlib import Path
from typing import cast


SPEC = importlib.util.spec_from_file_location("eval02b_launcher", Path(__file__).with_name("run_remaining.py"))
assert SPEC is not None and SPEC.loader is not None
LAUNCHER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(LAUNCHER)
ROOT = Path(__file__).resolve().parents[4]
OUTPUT = ROOT / "artifacts/eval-02/eval02b-codex-sessions-20261212"


def source_object(path: Path) -> dict[str, object]:
    raw: object = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(raw, dict):
        raise ValueError(f"Object required: {path}")
    return cast(dict[str, object], raw)


def collect() -> tuple[dict[str, object], dict[str, object]]:
    tasks = LAUNCHER.tasks()
    rows: list[dict[str, object]] = []
    ledger: list[dict[str, object]] = []
    in_flight = 0

    for index, task in enumerate(tasks):
        task_id = task["taskId"]
        base: dict[str, object] = {
            **task, "status": "NOT_EXECUTED", "response": None, "session": None,
        }
        if index == 0:
            result = source_object(OUTPUT / "second-launch-result.json")
            event = OUTPUT / f"{task_id}.attempt2.events.jsonl"
            audit = LAUNCHER.inspect_events(event)
            rows.append({**base, "status": "FAILED"})
            ledger.append({
                **task, **audit, "clientVersion": "0.128.0", "status": "FAILED",
                "reason": "HTTP_400_MODEL_NOT_IN_ACCESSIBLE_CATALOG",
                "eventLogSha256": sha256(event.read_bytes()).hexdigest(),
                "exitCode": result.get("exitCode"),
                "sessionMetadataWithheld": "Isolation/model execution not established on rejected request",
            })
            continue

        record_path = OUTPUT / ("second-task-result.json" if index == 1 else f"{task_id}.result.json")
        if not record_path.exists():
            pending: dict[str, object] = {**task, "status": "NOT_EXECUTED"}
            if (OUTPUT / f"{task_id}.plan.json").exists():
                in_flight += 1
                event_path = OUTPUT / f"{task_id}.events.jsonl"
                if event_path.exists():
                    pending.update(LAUNCHER.inspect_events(event_path))
                pending["status"] = "IN_FLIGHT"
            rows.append(base)
            ledger.append(pending)
            continue

        result = source_object(record_path)
        event = OUTPUT / f"{task_id}.events.jsonl"
        audit = LAUNCHER.inspect_events(event)
        response_path = OUTPUT / f"{task_id}.response.json"
        response: object = None
        if response_path.exists():
            try:
                response = json.loads(response_path.read_text(encoding="utf-8"))
            except json.JSONDecodeError:
                response = None

        safe = (
            result.get("exitCode") == 0
            and audit["threadCount"] == 1
            and audit["externalToolEvents"] == 0
            and audit["completedTurns"] == 1
            and not audit["errors"]
            and isinstance(response, dict)
        )
        if safe:
            rows.append({
                **base, "status": "SCORED", "response": response,
                "session": {
                    "model": "gpt-6.1-sol", "reasoningEffort": "medium",
                    "sessionReference": audit["sessionReference"],
                    "referenceKind": "CLIENT_SESSION_ID",
                    "modelSelectionEvidence": "CLI 0.177.3 explicit --model gpt-6.1-sol and reasoning medium; account catalog verified. New empty cwd, no research repository/history/human scores/private mapping; tool-use events zero. Standard client instructions and tool interfaces remain. Operator attestation, not serving-revision verification.",
                    "clientVersion": "0.177.3", "contextIsolated": True,
                    "externalToolsUsed": False, "usage": None, "costUsd": None,
                },
            })
        else:
            rows.append({**base, "status": "UNKNOWN" if result.get("timedOut") else "FAILED"})

        ledger.append({
            **task, **audit, "clientVersion": "0.177.3", "status": rows[-1]["status"],
            "exitCode": result.get("exitCode"), "startedAt": result.get("startedAt"),
            "finishedAt": result.get("finishedAt"),
            "eventLogSha256": sha256(event.read_bytes()).hexdigest(),
            "responseSha256": sha256(response_path.read_bytes()).hexdigest() if response_path.exists() else None,
        })

    sessions = [row.get("sessionReference") for row in ledger if row.get("sessionReference")]
    if len(sessions) != len(set(sessions)) or len(sessions) > 87:
        raise ValueError("Duplicate session reference or scope exceeded")

    fields = ["input_tokens", "cached_input_tokens", "output_tokens", "reasoning_output_tokens"]
    usage: dict[str, object] = {}
    for field in fields:
        values = [row["observedCliUsage"].get(field) if isinstance(row.get("observedCliUsage"), dict) else None for row in ledger]
        known = [value for value in values if isinstance(value, int) and not isinstance(value, bool)]
        usage[field] = {"knownSubtotal": sum(known), "coveredSessions": len(known), "scheduledSessions": 87, "completeTotal": sum(known) if len(known) == 87 else None}

    submissions = {"schemaVersion": "eval-02-codex-submissions-v1", "provenance": "OBSERVED_OUTPUTS", "submissions": rows}
    summary = {
        "schemaVersion": "eval-02b-codex-session-ledger-v1",
        "recordedAt": datetime.now(timezone.utc).isoformat(),
        "scheduledScoreableTasks": 87, "actualStartedSessions": len(sessions),
        "scoredPendingStrictImport": sum(row["status"] == "SCORED" for row in rows),
        "failedSessions": sum(row["status"] == "FAILED" for row in rows),
        "unknownSessions": sum(row["status"] == "UNKNOWN" for row in rows),
        "notExecutedTasks": sum(row["status"] == "NOT_EXECUTED" for row in rows) - in_flight,
        "inFlightTasks": in_flight, "operatorRetries": 0, "modelFallback": False,
        "underlyingModelCalls": None, "observedCliUsage": usage, "costUsd": None,
        "usageNote": "CLI turn usage retained separately; cached input is a subset of input. Incomplete totals remain null. Importer session usage stays null under the existing schema. No API-token pricing applied to Codex credits.",
        "sessions": ledger, "finalCalibrationApproved": False,
    }
    return submissions, summary


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--write", type=Path)
    args = parser.parse_args()
    submissions, summary = collect()
    if args.write:
        if summary["inFlightTasks"]:
            raise ValueError("Do not finalize while sessions are still in flight")
        with args.write.open("x", encoding="utf-8") as stream:
            json.dump(submissions, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
        args.write.chmod(0o600)
        ledger_path = args.write.with_name(args.write.stem + "-session-ledger.json")
        with ledger_path.open("x", encoding="utf-8") as stream:
            json.dump(summary, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
        ledger_path.chmod(0o600)
    print(json.dumps({key: value for key, value in summary.items() if key != "sessions"}, ensure_ascii=False))


if __name__ == "__main__":
    main()
