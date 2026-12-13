"""Bounded operator launcher for the already approved EVAL-02B Codex packets.

This support script never supplies human scores or the private mode mapping.
Default invocation is read-only planning. --execute starts at most one process
per remaining packet; an existing checkpoint is never dispatched again.
"""
from __future__ import annotations

import argparse
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
from datetime import datetime, timezone
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import signal
import subprocess
import tempfile
from typing import cast


ROOT = Path(__file__).resolve().parents[4]
EXPORT = ROOT / "artifacts/eval-02/eval02b-codex-tasks-20261212"
OUTPUT = ROOT / "artifacts/eval-02/eval02b-codex-sessions-20261212"
CONSENT = ROOT / "research/evaluation/eval-02b-v1/codex-execution-consent-20261212.json"
BINARY = Path("/tmp/eval02b-codex-client-0.177.3/node_modules/.bin/codex")
MODEL = "gpt-6.1-sol"


def now() -> str:
    return datetime.now(timezone.utc).isoformat()


def read_object(path: Path) -> dict[str, object]:
    raw: object = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(raw, dict):
        raise ValueError(f"Expected object: {path}")
    return cast(dict[str, object], raw)


def digest(path: Path) -> str:
    return sha256(path.read_bytes()).hexdigest()


def exclusive_json(path: Path, value: object) -> None:
    with path.open("x", encoding="utf-8") as stream:
        json.dump(value, stream, ensure_ascii=False, indent=2)
        stream.write("\n")
    path.chmod(0o600)


def tasks() -> list[dict[str, str]]:
    consent = read_object(CONSENT)
    manifest = read_object(EXPORT / "manifest.json")
    if (
        consent.get("codexTaskManifestSha256") != digest(EXPORT / "manifest.json")
        or consent.get("model") != MODEL
        or consent.get("reasoningEffort") != "medium"
        or consent.get("maximumSessions") != 87
        or consent.get("operatorRetries") != 0
    ):
        raise ValueError("Consent does not match the exact exported scope")

    files = manifest.get("files")
    if not isinstance(files, dict):
        raise ValueError("Missing exported file inventory")
    for name, expected in files.items():
        if not isinstance(name, str) or not isinstance(expected, str):
            raise ValueError("Malformed exported binding")
        relative = Path(name)
        if relative.is_absolute() or ".." in relative.parts or digest(EXPORT / relative) != expected:
            raise ValueError("Exported file binding changed")

    raw = manifest.get("tasks")
    if not isinstance(raw, list) or len(raw) != 87:
        raise ValueError("Expected the original 87 tasks")

    result: list[dict[str, str]] = []
    for item in raw:
        if not isinstance(item, dict):
            raise ValueError("Malformed task")
        task_id, request_hash = item.get("taskId"), item.get("requestSha256")
        if not isinstance(task_id, str) or not re.fullmatch(
            r"[a-f0-9]{64}-(generate|evaluate|normalize|recommend)", task_id
        ) or not isinstance(request_hash, str) or not re.fullmatch(r"[a-f0-9]{64}", request_hash):
            raise ValueError("Malformed task identity")
        result.append({"taskId": task_id, "requestSha256": request_hash})

    if len({item["taskId"] for item in result}) != 87:
        raise ValueError("Duplicate task")

    # The first task failed with the old client. The second has already been
    # scored in its own gated session. Neither is re-dispatched here.
    first = read_object(OUTPUT / "second-launch-result.json")
    second = read_object(OUTPUT / "second-task-result.json")
    if first.get("taskId") != result[0]["taskId"] or first.get("exitCode") != 1:
        raise ValueError("Original failed task must remain failed")
    if second.get("taskId") != result[1]["taskId"] or second.get("exitCode") != 0:
        raise ValueError("Gated second task has not completed")

    return result


def inspect_events(path: Path) -> dict[str, object]:
    events = []
    with path.open(encoding="utf-8") as stream:
        for line in stream:
            if line.strip():
                value: object = json.loads(line)
                if not isinstance(value, dict):
                    raise ValueError("Malformed JSONL event")
                events.append(value)

    threads = [event.get("thread_id") for event in events if event.get("type") == "thread.started"]
    items = [event.get("item") for event in events if str(event.get("type")).startswith("item.")]
    tools = [item for item in items if isinstance(item, dict) and item.get("type") not in {"agent_message", "reasoning"}]
    completed = [event for event in events if event.get("type") == "turn.completed"]
    errors = [event for event in events if event.get("type") in {"error", "turn.failed"}]
    return {
        "sessionReference": threads[0] if len(threads) == 1 else None,
        "threadCount": len(threads),
        "externalToolEvents": len(tools),
        "completedTurns": len(completed),
        "errors": errors,
        "observedCliUsage": completed[-1].get("usage") if completed else None,
    }


def run_task(task: dict[str, str]) -> dict[str, object]:
    task_id = task["taskId"]
    checkpoint = OUTPUT / f"{task_id}.plan.json"
    result_path = OUTPUT / f"{task_id}.result.json"
    if checkpoint.exists():
        if result_path.exists():
            return read_object(result_path)
        raise ValueError(f"Unfinished checkpoint; do not retry: {task_id}")

    prompt = EXPORT / task_id / "prompt.txt"
    request = read_object(EXPORT / task_id / "request.json")
    if request.get("requestSha256") != task["requestSha256"]:
        raise ValueError("Request binding changed")

    working = Path(tempfile.mkdtemp(prefix="eval02b-judge-"))
    response = OUTPUT / f"{task_id}.response.json"
    arguments = [str(BINARY), "exec", "--ignore-user-config", "--ignore-rules", "--ephemeral", "--skip-git-repo-check", "--sandbox", "read-only", "--model", MODEL, "--cd", str(working), "--json", "--output-last-message", str(response)]
    settings: dict[str, object] = {
        "model_reasoning_effort": "medium", "project_doc_max_bytes": 0,
        "skills.include_instructions": False, "skills.bundled.enabled": False,
        "features.shell_tool": False, "features.unified_exec": False,
        "features.multi_agent": False, "agents.enabled": False,
        "features.plugins": False, "features.memories": False,
        "memories.use_memories": False, "memories.generate_memories": False,
        "features.apps": False, "features.hooks": False, "web_search": "disabled",
        "log_dir": str(working / "logs"), "sqlite_home": str(working / "state"),
    }
    for key, value in settings.items():
        arguments.extend(["-c", f"{key}={json.dumps(value)}"])
    arguments.append("-")

    plan = {
        **task, "startedAt": now(), "arguments": arguments, "cwd": str(working),
        "inputSha256": digest(prompt), "clientVersion": "0.177.3",
        "consentSha256": digest(CONSENT), "launcherSha256": digest(Path(__file__)),
        "retry": False, "status": "CHECKPOINT_BEFORE_DISPATCH",
    }
    exclusive_json(checkpoint, plan)
    event_path, stderr_path = OUTPUT / f"{task_id}.events.jsonl", OUTPUT / f"{task_id}.stderr.log"
    timed_out = False
    with prompt.open("rb") as input_stream, event_path.open("xb") as event_stream, stderr_path.open("xb") as error_stream:
        process = subprocess.Popen(arguments, stdin=input_stream, stdout=event_stream, stderr=error_stream, start_new_session=True)
        try:
            code = process.wait(timeout=900)
        except subprocess.TimeoutExpired:
            timed_out = True
            os.killpg(process.pid, signal.SIGTERM)
            try:
                code = process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                os.killpg(process.pid, signal.SIGKILL)
                code = process.wait()

    audit = inspect_events(event_path)
    raw_object = False
    if response.exists():
        try:
            raw_object = isinstance(json.loads(response.read_text(encoding="utf-8")), dict)
        except json.JSONDecodeError:
            raw_object = False

    safe = code == 0 and not timed_out and audit["threadCount"] == 1 and audit["externalToolEvents"] == 0 and audit["completedTurns"] == 1 and not audit["errors"]
    result = {
        **plan, **audit, "finishedAt": now(), "exitCode": code,
        "timedOut": timed_out, "rawResponseIsJsonObject": raw_object,
        "status": "SCORED_PENDING_STRICT_IMPORT" if safe and raw_object else "UNKNOWN" if timed_out else "FAILED",
        "contextIsolationAttestation": "NO_RESEARCH_REPOSITORY_HISTORY_HUMAN_RATINGS_OR_PRIVATE_MAPPING; STANDARD_CLIENT_INSTRUCTIONS_REMAIN",
        "eventLogSha256": digest(event_path), "stderrSha256": digest(stderr_path),
        "responseSha256": digest(response) if response.exists() else None,
        "costUsd": None, "underlyingModelCalls": None,
    }
    exclusive_json(result_path, result)
    print(json.dumps({"taskId": task_id, "status": result["status"], "completedAt": result["finishedAt"]}), flush=True)
    return result


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--execute", action="store_true")
    parser.add_argument("--jobs", type=int, choices=[1, 2, 3], default=3)
    arguments = parser.parse_args()
    remaining = tasks()[2:]

    if not arguments.execute:
        print(json.dumps({"status": "PLAN_ONLY_NO_INFERENCE", "tasks": len(remaining), "maximumConcurrent": arguments.jobs, "maximumTotalSessionsIncludingOriginalFailure": 87, "retries": 0}))
        return

    if os.environ.get("OPENAI_API_KEY") or os.environ.get("CODEX_API_KEY"):
        raise ValueError("Only the explicitly approved ChatGPT login is allowed")
    auth = read_object(Path("/home/user/.codex/auth.json"))
    if auth.get("auth_mode") != "chatgpt":
        raise ValueError("The approved ChatGPT login is not active")

    # Submit only a bounded window, stopping new launches on any process/tool
    # failure. Raw assessment schema failures are retained by the strict importer.
    iterator = iter(remaining)
    with ThreadPoolExecutor(max_workers=arguments.jobs) as executor:
        active = {executor.submit(run_task, task) for task in [next(iterator, None) for _ in range(arguments.jobs)] if task is not None}
        stop = False
        while active:
            finished, active = wait(active, return_when=FIRST_COMPLETED)
            results = [future.result() for future in finished]
            stop = stop or any(result.get("status") != "SCORED_PENDING_STRICT_IMPORT" for result in results)
            if not stop:
                for _ in finished:
                    task = next(iterator, None)
                    if task is not None:
                        active.add(executor.submit(run_task, task))
        if stop:
            raise RuntimeError("Cohort stopped after a failed/unknown process or tool-use violation; no automatic retry")


if __name__ == "__main__":
    main()
