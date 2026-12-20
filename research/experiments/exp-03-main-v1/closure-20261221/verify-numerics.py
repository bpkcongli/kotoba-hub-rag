"""Independently check EXP-03 ICC arithmetic and full-output score assembly."""

from collections import Counter
from pathlib import Path
import json
import math


ROOT = Path(__file__).resolve().parents[4]
OUTPUT = Path(__file__).resolve().parent
COMPONENTS = ("faithfulness", "answer_correctness", "target_skill_adherence", "difficulty_fit")


def load(path: Path) -> dict | list:
    return json.loads(path.read_text(encoding="utf-8"))


def require(condition: bool, message: str) -> None:
    if not condition:
        raise ValueError(message)


def close(actual: float | None, expected: float | None, label: str) -> None:
    require((actual is None and expected is None) or (
        actual is not None and expected is not None
        and math.isclose(actual, expected, abs_tol=1e-12, rel_tol=1e-12)
    ), f"Numeric mismatch: {label}: {actual} != {expected}")


def independent_icc(rows: list) -> float | None:
    pairs = [(row["human"]["value"], row["judge"]["value"]) for row in rows
             if row["human"]["status"] == row["judge"]["status"] == "OK"]
    n = len(pairs)
    if n < 2:
        return None

    human_mean = sum(row[0] for row in pairs) / n
    judge_mean = sum(row[1] for row in pairs) / n
    grand = (human_mean + judge_mean) / 2
    row_means = [(human + judge) / 2 for human, judge in pairs]
    rows_ms = 2 * sum((value - grand) ** 2 for value in row_means) / (n - 1)
    columns_ms = n * ((human_mean - grand) ** 2 + (judge_mean - grand) ** 2)
    errors_ms = sum((human - row_mean - human_mean + grand) ** 2
                    + (judge - row_mean - judge_mean + grand) ** 2
                    for (human, judge), row_mean in zip(pairs, row_means, strict=True)) / (n - 1)
    denominator = rows_ms + errors_ms + 2 / n * (columns_ms - errors_ms)
    constant = all(human == pairs[0][0] for human, _ in pairs) and all(
        judge == pairs[0][1] for _, judge in pairs)

    return None if constant or denominator <= 0 else (rows_ms - errors_ms) / denominator


def main() -> None:
    audit = load(OUTPUT / "pooled-audit/analysis.json")
    instrument = load(OUTPUT / "pooled-audit/instrument-analysis.json")
    for group in instrument["groups"]:
        close(independent_icc(group["rows"]), group["agreement"]["point"]["value"],
              f'{group["operation"]}/{group["metric"]}')

    q4_rows = [row for row in instrument["parentQ"]["rows"] if not row["stratum"].startswith("ONBOARDING/")]
    q3_rows = audit["Q3_ONBOARDING"]["parent"]["rows"]
    close(independent_icc(q4_rows), audit["Q4"]["point"]["value"], "Q4")
    close(independent_icc(q3_rows), audit["Q3_ONBOARDING"]["parent"]["agreement"]["point"]["value"], "Q3")

    children = load(OUTPUT / "quality-children.json")
    parents = load(OUTPUT / "quality-parents.json")
    raw = load(ROOT / "research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220/audit/judge-import.json")
    require(len(children) == len(raw) == 2400 and len(parents) == 1800, "Incomplete handoff schedule")
    policies = {(group["operation"], group["component"]): group["decision"] for group in audit["groups"]}
    by_parent = {}
    for row, source in zip(children, raw, strict=True):
        require(row["position"] == source["position"] and row["parentId"] == source["parentId"], "Reordered handoff")
        required = COMPONENTS if row["endpoint"] == "Q4" else COMPONENTS[:3]
        scores = [source["ratings"][name] for name in required]
        eligible = source["outcome"] == "DOMAIN_VALID_SUCCESS" and all(value["status"] == "OK" for value in scores)
        expected = sum(value["value"] for value in scores) / len(scores) if eligible else None
        close(row["composite"]["value"], expected, f'child {row["position"]}')
        require((row["composite"]["status"] == "OK") == eligible, "Child availability mismatch")

        for name, component in row["components"].items():
            policy = policies[(row["operation"], name)]
            require(component["source"] == policy["source"], "Component source changed")
            if source["outcome"] != "DOMAIN_VALID_SUCCESS" or policy["source"] != "JUDGE_V2":
                require(component["score"]["value"] is None, "Unqualified component scored")
            else:
                require(component["score"] == source["ratings"][name], "Qualified judge rating changed")
        by_parent.setdefault(row["parentId"], []).append(row)

    failure_breakdown = Counter()
    for parent in parents:
        rows = by_parent[parent["parentId"]]
        values = [row["composite"]["value"] for row in rows]
        expected = sum(values) / len(values) if all(value is not None for value in values) else None
        close(parent["score"]["value"], expected, parent["parentId"])
        if expected is None:
            category = "MAIN_OPERATION_FAILED" if any(row["operationalOutcome"] != "DOMAIN_VALID_SUCCESS" for row in rows) else (
                "JUDGE_FAILED" if any(row["judgeStatus"] == "FAILED" for row in rows)
                else "REQUIRED_RAW_JUDGE_COMPONENT_NOT_EVALUABLE")
            failure_breakdown[(parent["endpoint"], category)] += 1

    require(all(decision["source"] == "JUDGE_V2" for decision in audit["compositeDecisions"].values()), "Unexpected composite gate")
    print(json.dumps({
        "status": "PASS", "independentlyRecomputedIccGroups": 28,
        "independentlyRecomputedCompositeIcc": 2,
        "childScoresVerified": len(children), "parentScoresVerified": len(parents),
        "parentMissingBreakdown": [{"endpoint": endpoint, "reason": reason, "count": count}
                                   for (endpoint, reason), count in sorted(failure_breakdown.items())],
        "providerCalls": 0,
    }, indent=2))


if __name__ == "__main__":
    main()
