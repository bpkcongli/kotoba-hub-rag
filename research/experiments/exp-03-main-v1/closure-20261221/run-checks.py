"""Capture the offline closure checks and their real exit codes."""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
import hashlib
import json
import subprocess


ROOT = Path(__file__).resolve().parents[4]
OUTPUT = Path(__file__).resolve().parent
NODE = "/home/user/.nvm/versions/node/v24.22.3/bin/node"
CHECKS = [
    ("pooling-tests", [NODE, "--import", "tsx", "tools/exp-03-closure/pooled-audit.test.ts"], 6),
    ("handoff-tests", [NODE, "--import", "tsx", "tools/exp-03-closure/handoff.test.ts"], 4),
    ("reconciliation-tests", ["python3", "-m", "unittest", "discover", "-s", "tools/exp-03-closure", "-p", "test_*.py", "-v"], 10),
    ("icc-kernel-tests", [NODE, "--import", "tsx", "tests/unit/evaluation/calibration.test.ts"], 15),
    ("q3-kernel-tests", [NODE, "--import", "tsx", "tools/exp-02/q3-agreement.test.ts"], 6),
    ("closure-typecheck", ["node_modules/.bin/tsc", "--noEmit", "-p", "tools/exp-03-closure/tsconfig.json"], 0),
    ("project-typecheck", ["npm", "run", "typecheck"], 0),
    ("closure-lint", ["node_modules/.bin/eslint", "-c", "tools/exp-03-closure/eslint.config.mjs",
                      "tools/exp-03-closure/pooled-audit.ts", "tools/exp-03-closure/pooled-audit.test.ts",
                      "tools/exp-03-closure/handoff.ts", "tools/exp-03-closure/handoff.test.ts"], 0),
    ("project-lint", ["npm", "run", "lint"], 0),
    ("format", ["npm", "run", "format:check"], 0),
    ("independent-numerics", ["python3", str(OUTPUT / "verify-numerics.py")], 0),
    ("diff", ["git", "diff", "--check"], 0),
]


def run(check: tuple[str, list[str], int]) -> dict:
    name, arguments, expected_tests = check
    completed = subprocess.run(arguments, cwd=ROOT, capture_output=True, text=True)
    log = OUTPUT / f"{name}.log"
    with log.open("x", encoding="utf-8") as stream:
        stream.write(completed.stdout)
        stream.write(completed.stderr)

    return {"name": name, "arguments": arguments, "exitCode": completed.returncode,
            "testsExpected": expected_tests, "log": log.name,
            "logSha256": hashlib.sha256(log.read_bytes()).hexdigest()}


def main() -> None:
    with ThreadPoolExecutor(max_workers=3) as executor:
        checks = list(executor.map(run, CHECKS))

    failed = [check["name"] for check in checks if check["exitCode"] != 0]
    report = {"recordedAt": datetime.now(timezone.utc).isoformat(),
              "status": "FAIL" if failed else "PASS", "checks": checks,
              "testsPassed": None if failed else sum(check["testsExpected"] for check in checks),
              "failedChecks": failed, "providerCalls": 0}
    with (OUTPUT / "checks.json").open("x", encoding="utf-8") as stream:
        json.dump(report, stream, indent=2)
        stream.write("\n")

    print(json.dumps({key: report[key] for key in ("status", "testsPassed", "failedChecks")}))
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
