"""Reconcile sealed EXP-03 evidence offline without choosing a score source."""

from collections import Counter, defaultdict
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path
import argparse
import hashlib
import json
import subprocess


ROOT = Path(__file__).resolve().parents[2]
COHORT = ROOT / "research/experiments/exp-03-main-v1"
PRIMARY = COHORT / "primary-retry-v1-20261218"
IMPUTATION = COHORT / "cost-imputation-v1-20261218"
RETURN = COHORT / "human-review-return-20261219"
LATEST = RETURN / "judge-batch-24-orbit-20261220"
FROZEN = ROOT / "research/experiments/exp-02-v1/frozen-20261216"
POSITIONS = {201, 229, 247, 1887, 2171, 2177, 2247, 2248, 2250}
MODES = ("LLM_ONLY", "SINGLE_STAGE", "ADAPTIVE")
HISTORICAL_DOC_REVISION = "cd491eab9488bd39534a72b05d4fa89fc44795e7"
STATUS_DOCUMENTS = {"PRD.md", "ARCHITECTURE.md", "TASK_BREAKDOWN.md"}


def require(condition: bool, message: str) -> None:
    if not condition:
        raise ValueError(message)


def load(path: Path) -> dict | list:
    return json.loads(path.read_text(encoding="utf-8"))


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def unique(values: list, label: str) -> None:
    require(len(set(values)) == len(values), f"Duplicate {label}")


def identity(row: dict) -> tuple:
    return row["caseId"], row["mode"], row["repetition"], row["operation"]


def execution_id(row: dict) -> str:
    return row["result"]["body"]["response"]["executionId"]


def verify_bindings(bindings: dict, base: Path) -> int:
    for name, expected in bindings.items():
        path = (base / name).resolve()
        require(path.is_relative_to(ROOT), f"Binding outside repository: {name}")
        require(sha256(path) == expected, f"Changed binding: {name}")

    return len(bindings)


def verify_frozen(bindings: dict) -> tuple[dict, dict]:
    current = {name: value for name, value in bindings.items() if name not in STATUS_DOCUMENTS}
    verified = verify_bindings(current, ROOT)
    documents = {}
    snapshots = {}
    for name in sorted(STATUS_DOCUMENTS):
        snapshot = subprocess.run(
            ["git", "show", f"{HISTORICAL_DOC_REVISION}:{name}"],
            cwd=ROOT, check=True, capture_output=True,
        ).stdout
        expected = bindings[name]
        require(hashlib.sha256(snapshot).hexdigest() == expected, f"Historical document mismatch: {name}")
        snapshots[name] = snapshot
        documents[name] = {
            "frozenSha256": expected, "historicalGitRevision": HISTORICAL_DOC_REVISION,
            "liveSha256AtReconciliation": sha256(ROOT / name),
            "interpretation": "LIVE_PROGRESS_DOCUMENT; frozen content verified separately",
        }

    return {"currentBindingsVerified": verified, "historicalStatusDocuments": documents}, snapshots


def reconcile_operations(report: dict, cases: list) -> dict:
    primary = report["primary"]["operations"]
    original = report["originalPrimary"]["operations"]
    selections = report["primarySelections"]
    historical = report["historicalSecondaryRetries"]
    case_ids = [row["case_id"] for row in cases]
    unique(case_ids, "case IDs")
    require(len(cases) == 120, "Expected 120 main cases")

    expected = {
        (row["case_id"], mode, repetition, operation)
        for row in cases
        for mode in MODES
        for repetition in range(1, 6)
        for operation in row["evaluation"]["required_operations"]
    }
    require(len(expected) == 2400, "Dataset schedule is not 2400 operations")

    for label, rows in (("original", original), ("primary", primary)):
        unique([identity(row) for row in rows], f"{label} operations")
        unique([row["requestId"] for row in rows], f"{label} request IDs")
        require({identity(row) for row in rows} == expected, f"Incomplete {label} schedule")
        require(all(row["parentId"] == f'{row["caseId"]}:{row["mode"]}:{row["repetition"]}'
                    for row in rows), f"Invalid {label} parent identity")

    unique([row["position"] for row in selections], "retry positions")
    require({row["position"] for row in selections} == POSITIONS, "Unauthorized retry positions")
    require(len(historical) == 2 and {row["position"] for row in historical} == {229, 1887},
            "Historical retries missing")
    by_position = {row["position"]: row for row in selections}

    for position, (old, new) in enumerate(zip(original, primary, strict=True), 1):
        require(identity(old) == identity(new), f"Schedule reordered at {position}")
        require(new["scheduledRequestId"] == old["requestId"], "Scheduled request ID changed")
        if position in by_position:
            selected = by_position[position]
            require(selected["originalResult"] == old["result"], "Original result changed")
            require(new["result"] == selected["result"] and new["requestId"] == selected["requestId"],
                    "Selected result differs from authorized terminal attempt")
            require(new["selectedAttempt"] == "PRIMARY_RETRY_V1", "Retry source missing")
        else:
            require(new["result"] == old["result"] and new["requestId"] == old["requestId"],
                    "Unapproved primary replacement")
            require(new["selectedAttempt"] == "ORIGINAL", "Unexpected attempt source")

    executions = [execution_id(row) for row in original + selections + historical]
    unique(executions, "operation execution IDs")
    accounting = report["combinedAccounting"]["input"]["executions"]
    unique([row["executionId"] for row in accounting], "accounting execution IDs")
    require({row["executionId"] for row in accounting} == set(executions),
            "Accounting lost or added operation executions")
    require(all(row["closed"] and row["traceComplete"] for row in accounting), "Open execution")

    children = defaultdict(list)
    for row in primary:
        children[row["parentId"]].append(row)
    parents = report["primary"]["parents"]
    unique([row["parentId"] for row in parents], "parent IDs")
    require(len(parents) == 1800 and {row["parentId"] for row in parents} == set(children),
            "Incomplete parent schedule")
    for parent in parents:
        rows = children[parent["parentId"]]
        status = "DOMAIN_VALID_SUCCESS" if all(row["status"] == "DOMAIN_VALID_SUCCESS"
                                               for row in rows) else "FAILED"
        require(parent["status"] == status, "Parent outcome disagrees with children")
        require(set(parent["requestIds"]) == {row["requestId"] for row in rows},
                "Parent request references disagree")

    require(Counter(row["status"] for row in primary) ==
            {"DOMAIN_VALID_SUCCESS": 2333, "FAILED": 67}, "Unexpected primary outcomes")
    require(all(row["errorCode"] == "POST_VALIDATION_FAILED"
                for row in primary if row["status"] == "FAILED"), "Unexpected failure code")

    return {
        "cases": len(cases), "scheduledParents": len(parents), "scheduledOperations": len(primary),
        "originalOperationOutcomes": dict(Counter(row["status"] for row in original)),
        "originalParentOutcomes": dict(Counter(row["status"] for row in report["originalPrimary"]["parents"])),
        "amendedOperationOutcomes": dict(Counter(row["status"] for row in primary)),
        "amendedParentOutcomes": dict(Counter(row["status"] for row in parents)),
        "actualOperationExecutions": len(executions), "newPrimaryRetries": len(selections),
        "historicalSecondaryRetries": len(historical), "selectedPositions": sorted(POSITIONS),
        "selectionPolicy": "NEW_TERMINAL_UNCONDITIONAL",
        "postMainPrimarySelectionAmendment": True,
    }


def reconcile_costs(report: dict, imputation: dict) -> dict:
    inventory = report["combinedAccounting"]["input"]
    calls = inventory["calls"]
    unique([row["accounting"]["attemptId"] for row in calls], "model-call attempt IDs")
    execution_ids = {row["executionId"] for row in inventory["executions"]}
    require(all(row["executionId"] in execution_ids for row in calls), "Orphan model call")
    openai = [row["accounting"] for row in calls
              if row["accounting"]["provider"] == "openai" and row["accounting"]["phase"] == "ONLINE"]
    known = [row for row in openai if row["cost"]["totalUsd"] is not None]
    unknown = [row for row in openai if row["cost"]["totalUsd"] is None]
    known_sum = sum((Decimal(row["cost"]["totalUsd"]) for row in known), Decimal(0))
    require((len(openai), len(known), len(unknown)) == (2405, 2402, 3), "OpenAI coverage changed")
    require(known_sum == Decimal("14.21979872"), "OpenAI subtotal changed")
    recorded = report["combinedOpenai"]["cost"]
    require(recorded["totalUsd"] is None and Decimal(recorded["knownSubtotalUsd"]) == known_sum,
            "Unknown recorded cost replaced or subtotal inconsistent")

    replacements = imputation["imputations"]
    unique([row["attemptId"] for row in replacements], "imputed attempt IDs")
    require({row["attemptId"] for row in replacements} == {row["attemptId"] for row in unknown},
            "Imputation does not cover exactly the unknown calls")
    require(all(row["recordedCostUsd"] is None for row in replacements), "Imputed cost presented as observed")
    estimated = known_sum + sum((Decimal(row["imputedCostUsd"]) for row in replacements), Decimal(0))
    require(estimated == Decimal(imputation["openaiCost"]["totalUsd"]) == Decimal("14.302339702814"),
            "Imputed total inconsistent")
    require(imputation["usageImputed"] is False and imputation["hfCostsImputed"] is False,
            "Unapproved usage/HF imputation")

    provider_coverage = {}
    for provider in sorted({row["accounting"]["provider"] for row in calls}):
        subset = [row["accounting"] for row in calls if row["accounting"]["provider"] == provider]
        provider_coverage[provider] = {
            "calls": len(subset),
            "knownCostCalls": sum(row["cost"]["totalUsd"] is not None for row in subset),
            "unknownCostCalls": sum(row["cost"]["totalUsd"] is None for row in subset),
        }

    return {
        "uniqueModelCalls": len(calls), "providerCoverage": provider_coverage,
        "researchEndpoint": "OPENAI_LLM_ONLINE_INFERENCE_ONLY",
        "recordedOpenaiTotalUsd": None, "knownOpenaiSubtotalUsd": str(known_sum),
        "estimatedOpenaiTotalUsd": str(estimated), "estimateStatus": "ESTIMATED_WITH_IMPUTATION",
        "imputedCallCount": len(replacements), "actualUnknownOpenaiCallCount": len(unknown),
        "judgeCostUsd": None, "hostingCostUsd": None, "allInclusiveResearchCostUsd": None,
        "allInclusiveBudgetComplianceVerified": False,
    }


def reconcile_judge(rows: list, primary: list, audit: dict, populations: dict) -> dict:
    unique([identity(row) for row in rows], "judge import operations")
    require(len(rows) == len(primary) == 2400, "Judge mapping length changed")
    for position, (row, operation) in enumerate(zip(rows, primary, strict=True), 1):
        require(row["position"] == position and identity(row) == identity(operation), "Judge mapping changed")
        require(row["outcome"] == operation["status"] and row["selectedAttempt"] == operation["selectedAttempt"],
                "Judge mapping uses wrong primary attempt")
        available = operation["status"] == "DOMAIN_VALID_SUCCESS"
        require(bool(row["taskId"]) == available, "Judge task availability inconsistent")
        require(row["status"] in ({"SCORED", "FAILED"} if available else {"OUTPUT_UNAVAILABLE"}),
                "Nonterminal judge task or unavailable output scored")

    expected_sample = {
        (row["caseId"], row["mode"], row["repetition"], operation)
        for row in populations["reviewUnits"] for operation in row["operations"]
    }
    sample = [row for row in rows if row["sampledForHumanAudit"]]
    require({identity(row) for row in sample} == expected_sample and len(sample) == 480,
            "Human sample differs from frozen schedule")
    statuses = dict(Counter(row["status"] for row in rows))
    require(statuses == audit["statuses"] == {"SCORED": 2325, "FAILED": 8, "OUTPUT_UNAVAILABLE": 67},
            "Judge status counts changed")
    require(dict(Counter(row["status"] for row in sample)) == audit["sampleStatusCounts"],
            "Sample status counts inconsistent")

    tasks = [row for row in rows if row["taskId"]]
    sessions = [row["sessionReference"] for row in tasks]
    require(all(sessions), "Missing selected judge session ID")
    preserved = audit["recovery"]["preservedPriorFailedAttempts"]
    for row in preserved:
        require(sha256(Path(row["path"])) == row["sha256"], "Historical failed result changed")
    sessions.extend(row["sessionReference"] for row in preserved)
    unique(sessions, "actual judge session IDs")
    require(len(sessions) == 2346 and len(preserved) == 13, "Actual judge attempt coverage changed")

    coverage = []
    pairs = []
    for operation in ("generate", "evaluate", "normalize", "recommend"):
        required = sum(row["operation"] == operation and row["outcome"] == "DOMAIN_VALID_SUCCESS" for row in rows)
        covered = sum(row["operation"] == operation and row["outcome"] == "DOMAIN_VALID_SUCCESS" for row in sample)
        coverage.append({"operation": operation, "requiredOutputs": required,
                         "humanRatedOutputs": covered, "additionalFullManualOutputs": required - covered})
        for cohort in sorted(audit["judgeCohorts"]):
            subset = [row for row in sample if row["operation"] == operation
                      and row["judgeCohortId"] == cohort and row["status"] == "SCORED"]
            pairs.append({"operation": operation, "judgeCohortId": cohort, "pairedOutputs": len(subset),
                          "distinctCases": len({row["caseId"] for row in subset}),
                          "byMode": dict(Counter(row["mode"] for row in subset))})

    return {
        "selectedOutcomes": len(tasks), "selectedStatuses": statuses,
        "actualSessionAttempts": len(sessions), "retainedFailedOutcomes": 8,
        "preservedRecoveredFailures": len(preserved), "actualFailedAttempts": 8 + len(preserved),
        "selectedCohorts": dict(Counter(row["judgeCohortId"] for row in tasks)),
        "sampleTerminalChildren": len(sample), "sampleStatuses": audit["sampleStatusCounts"],
        "manualCoverage": coverage, "existingPairsByOperationAndProvider": pairs,
        "pairCountsDoNotEstablishCalibration": True,
        "sourcePolicyDecisions": dict(Counter(row["decision"]["source"] for row in audit["groups"])),
        "compositeDecisions": audit["compositeDecisions"],
        "auditStatus": audit["status"], "cohortReadiness": audit["judgeCohortReadiness"],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("replayed_audit", type=Path, help="Output of the existing offline scoring audit")
    parser.add_argument("output", type=Path, help="New directory; existing outputs are never overwritten")
    args = parser.parse_args()
    require(not args.output.exists(), "Output already exists")

    verified = {}
    inputs = {}
    frozen, snapshots = verify_frozen(load(FROZEN / "manifest.json")["bindings"])
    verified["frozen"] = frozen
    inputs[str((FROZEN / "manifest.json").relative_to(ROOT))] = sha256(FROZEN / "manifest.json")
    for path, fields in (
        (PRIMARY / "evidence-manifest.json", (("files", PRIMARY), ("externalBindings", ROOT))),
        (PRIMARY / "manifest.json", (("protectedBindings", ROOT),)),
        (IMPUTATION / "evidence-manifest.json", (("files", IMPUTATION), ("externalBindings", ROOT))),
        (LATEST / "completion-evidence-manifest.json", (("files", ROOT),)),
    ):
        manifest = load(path)
        inputs[str(path.relative_to(ROOT))] = sha256(path)
        for field, base in fields:
            verified[f"{path.parent.name}/{field}"] = verify_bindings(manifest[field], base)

    replay = {}
    for name in ("analysis.json", "judge-import.json", "paired-units.json"):
        original = load(LATEST / "audit" / name)
        replayed = load(args.replayed_audit / name)
        if name == "analysis.json":
            original.pop("recordedAt")
            replayed.pop("recordedAt")
        require(original == replayed, f"Offline replay differs: {name}")
        inputs[str((LATEST / "audit" / name).relative_to(ROOT))] = sha256(LATEST / "audit" / name)
        replay[name] = {
            "originalSha256": sha256(LATEST / "audit" / name),
            "replayedSha256": sha256(args.replayed_audit / name),
            "payloadIdentical": True,
            "ignoredFields": ["recordedAt"] if name == "analysis.json" else [],
        }

    report = load(PRIMARY / "report.json")
    original_report = COHORT / "batch-24-20261218/report.json"
    require(report["originalPrimary"] == load(original_report)["primary"], "Original primary changed")
    require(report["primaryAnalysisVersion"] == "exp-03-amended-primary-v1"
            and report["unreconciled"] == [], "Unexpected primary version or unresolved executions")
    inputs[str(original_report.relative_to(ROOT))] = sha256(original_report)
    audit = load(LATEST / "audit/analysis.json")
    verified["judge/sessionFiles"] = verify_bindings(audit["bindings"]["sessionFiles"], ROOT)
    rows = load(LATEST / "audit/judge-import.json")
    operations = reconcile_operations(report, load(ROOT / "research/datasets/ds-02-v2/main.json")["cases"])
    costs = reconcile_costs(report, load(IMPUTATION / "summary.json"))
    judge = reconcile_judge(rows, report["primary"]["operations"], audit, load(FROZEN / "populations.json"))

    queue = load(RETURN / "queue-state.json")
    require(queue["completedBatches"] == 24 and queue["remainingSessions"] == 0
            and queue["remainingBatches"] == 0 and queue["nextBatch"] is None
            and queue["automaticDispatch"] is False, "Queue not terminal")
    inputs[str((RETURN / "queue-state.json").relative_to(ROOT))] = sha256(RETURN / "queue-state.json")
    batch_by_task = {}
    for number in range(1, 25):
        path = RETURN / f"judge-batches/batch-{number:02}.json"
        batch = load(path)
        for task in batch["tasks"]:
            require(task["taskId"] not in batch_by_task, "Task scheduled in multiple batches")
            batch_by_task[task["taskId"]] = number
    require(set(batch_by_task) == {row["taskId"] for row in rows if row["taskId"]}, "Batch task inventory differs")
    failures = [{key: row[key] for key in ("position", "taskId", "operation", "sampledForHumanAudit",
                 "sessionReference", "judgeCohortId", "validationError")} | {"batch": batch_by_task[row["taskId"]]}
                for row in rows if row["status"] == "FAILED"]

    result = {
        "schemaVersion": "exp-03-closure-reconciliation-v1",
        "recordedAt": datetime.now(timezone.utc).isoformat(), "status": "RECONCILED_SOURCE_DECISION_PENDING",
        "primaryAnalysisVersion": report["primaryAnalysisVersion"],
        "operations": operations, "costs": costs, "judge": judge,
        "retainedJudgeFailures": sorted(failures, key=lambda row: row["batch"]),
        "verifiedBindingInventories": verified, "offlineAuditReplayIdentical": True,
        "originalPrimaryMatchesFirstAttemptArchive": True,
        "replayedAudit": replay,
        "sourceScoreDecisionMadeByReconciler": False, "providerCalls": 0, "exp03Complete": False,
        "reviewBasis": "Agent utama; review independen subagent tidak terlaksana karena alat filesystem/terminal tidak tersedia.",
        "inputs": inputs,
        "toolSha256": sha256(Path(__file__)),
    }
    args.output.mkdir(parents=True)
    (args.output / "frozen-documents").mkdir()
    for name, snapshot in snapshots.items():
        with (args.output / "frozen-documents" / name).open("xb") as stream:
            stream.write(snapshot)

    with (args.output / "reconciliation.json").open("x", encoding="utf-8") as stream:
        json.dump(result, stream, ensure_ascii=False, indent=2)
        stream.write("\n")

    print(json.dumps({"status": result["status"], "output": str(args.output), "providerCalls": 0}))


if __name__ == "__main__":
    main()
