"""Independently verify sealed EXP-04 inputs, aggregation, sign flips and CIs."""

from __future__ import annotations

from collections import defaultdict
import hashlib
from itertools import product
import json
import math
from pathlib import Path
import sys

import numpy as np


ROOT = Path(__file__).resolve().parents[2]
COHORT = ROOT / "research/experiments/exp-03-main-v1"


def load(path: Path) -> object:
    return json.loads(path.read_text(encoding="utf-8"))


def close(a: float | None, b: float | None) -> None:
    if a is None or b is None:
        if a != b:
            raise ValueError(f"Null mismatch: {a} != {b}")
    elif not math.isclose(a, b, abs_tol=1e-10, rel_tol=1e-10):
        raise ValueError(f"Numeric mismatch: {a} != {b}")


def random_numbers(seed: str):
    state = 2166136261
    for character in seed:
        state = ((state ^ ord(character)) * 16777619) & 0xFFFFFFFF

    while True:
        state = (state + 0x6D2B79F5) & 0xFFFFFFFF
        value = ((state ^ (state >> 15)) * (state | 1)) & 0xFFFFFFFF
        value ^= (value + (((value ^ (value >> 7)) * (value | 61)) & 0xFFFFFFFF)) & 0xFFFFFFFF
        yield ((value ^ (value >> 14)) & 0xFFFFFFFF) / 4294967296


def verify_means(parents: list[dict], means: list[dict]) -> None:
    grouped = defaultdict(list)
    for row in parents:
        grouped[(row["caseId"], row["mode"])].append(row["score"]["value"])

    if len(means) != 360 or len(grouped) != 360:
        raise ValueError("Expected exactly 360 case/mode aggregates")

    for row in means:
        values = grouped[(row["caseId"], row["mode"])]
        if len(values) != 5:
            raise ValueError("Every case requires five scheduled repetitions")
        known = [value for value in values if value is not None]
        close(row["mean"], sum(known) / 5 if len(known) == 5 else None)
        close(row["lowerBound"], sum(known) / 5)
        close(row["upperBound"], (sum(known) + 5 - len(known)) / 5)


def verify_endpoint(endpoint: dict, means: list[dict]) -> None:
    index = {(row["caseId"], row["mode"]): row for row in means}
    for comparison in endpoint["comparisons"]:
        left, right = comparison["comparison"].split("-")
        groups = defaultdict(list)
        differences = []
        lower_bounds = []
        upper_bounds = []
        for row in sorted(means, key=lambda item: item["caseId"]):
            if row["endpoint"] != endpoint["endpoint"] or row["mode"] != left:
                continue
            other = index[(row["caseId"], right)]
            lower_bounds.append(row["lowerBound"] - other["upperBound"])
            upper_bounds.append(row["upperBound"] - other["lowerBound"])
            if row["mean"] is None or other["mean"] is None:
                continue

            delta = row["mean"] - other["mean"]
            differences.append(delta)
            groups[row["component"]].append(delta)

        if len(differences) != comparison["completeCases"]:
            raise ValueError("Complete-pair denominator mismatch")
        close(float(np.mean(differences)), comparison["meanDelta"])
        close(float(np.mean(differences) / np.std(differences, ddof=1)), comparison["dz"]["value"])
        close(float(np.mean(lower_bounds)), comparison["allScheduledMissingBounds"]["lower"])
        close(float(np.mean(upper_bounds)), comparison["allScheduledMissingBounds"]["upper"])

        ordered = [groups[key] for key in sorted(groups)]
        sensitivity = comparison["conditionalCompletePairSensitivity"]
        if endpoint["endpoint"] == "Q4":
            sums = [sum(group) for group in ordered]
            observed = abs(sum(sums))
            tolerance = 8 * sys.float_info.epsilon * len(sums) * sum(abs(value) for value in sums)
            extreme = sum(
                abs(sum(sign * value for sign, value in zip(signs, sums, strict=True))) + tolerance >= observed
                for signs in product((-1, 1), repeat=len(sums))
            )
            close(extreme / 2**len(sums), sensitivity["signFlip"]["pValue"]["value"])
        elif sensitivity["signFlip"] is not None:
            raise ValueError("Q3 must not have p values")

        random = random_numbers(sensitivity["ci"]["seed"])
        draws = []
        effects = []
        for _ in range(10000):
            sampled = [value for _ in ordered for value in ordered[int(next(random) * len(ordered))]]
            draws.append(sum(sampled) / len(sampled))
            sd = float(np.std(sampled, ddof=1))
            if sd > 1e-15:
                effects.append(draws[-1] / sd)

        for actual, expected in zip(np.quantile(draws, [0.025, 0.975], method="linear"), sensitivity["ci"]["meanDelta"]["interval"], strict=True):
            close(float(actual), expected)
        reported = sensitivity["ci"]["dz"]
        if len(effects) == 10000:
            for actual, expected in zip(np.quantile(effects, [0.025, 0.975], method="linear"), reported["interval"], strict=True):
                close(float(actual), expected)
        elif reported["interval"] is not None or reported["undefinedReplicates"] != 10000 - len(effects):
            raise ValueError("Undefined bootstrap effects must withhold CI")

    if endpoint["endpoint"] == "Q4":
        if endpoint["holm"]["status"] != "NOT_EVALUABLE":
            raise ValueError("Actual Holm family must remain NE")
        ordered_p = sorted(endpoint["hypotheticalHolmSensitivity"]["comparisons"], key=lambda row: row["rawP"]["value"])
        previous = 0
        for rank, row in enumerate(ordered_p):
            previous = min(1, max(previous, (3-rank) * row["rawP"]["value"]))
            close(previous, row["adjustedP"]["value"])


def verify(directory: Path) -> dict[str, object]:
    manifest = load(directory / "manifest.json")
    for category in ("inputs", "implementation", "outputs"):
        for name, expected in manifest[category].items():
            path = directory / name if category == "outputs" else ROOT / name
            if hashlib.sha256(path.read_bytes()).hexdigest() != expected:
                raise ValueError(f"Changed {category}: {name}")

    means = load(directory / "case-means.json")
    parents = load(COHORT / "closure-20261221/quality-parents.json")
    verify_means(parents, means)
    original = load(directory / "original-case-means.json")
    report = load(COHORT / "primary-retry-v1-20261218/report.json")
    unavailable = {row["parentId"] for row in report["originalPrimary"]["operations"] if row["status"] != "DOMAIN_VALID_SUCCESS"}
    original_parents = [{**row, "score": {"value": None}} if row["parentId"] in unavailable else row for row in parents]
    verify_means(original_parents, original)

    analysis = load(directory / "analysis.json")
    for endpoint in (analysis["q4"], analysis["q3"]):
        verify_endpoint(endpoint, means)
    for endpoint in analysis["originalPrimarySensitivity"].values():
        if isinstance(endpoint, dict):
            verify_endpoint(endpoint, original)

    return {"status": "PASSED", "caseMeansVerified": 720, "endpointComparisonsVerified": 12, "bootstrapDrawsPerComparison": 10000, "inputsOutputsImplementationHashesVerified": True, "independentHumanValidation": False}


if __name__ == "__main__":
    print(json.dumps(verify(Path(sys.argv[1])), indent=2, allow_nan=False))
