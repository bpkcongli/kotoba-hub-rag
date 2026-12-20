"""Run frozen, assumption-gated case diagnostics and cross-check paired arithmetic."""

from __future__ import annotations

import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import platform


ROOT = Path(__file__).resolve().parents[2]


def run(directory: Path) -> dict[str, object]:
    spec = importlib.util.spec_from_file_location(
        "exp02_support", ROOT / "tools/exp-02/support_statistics.py"
    )
    if spec is None or spec.loader is None:
        raise ValueError("Frozen support module unavailable")

    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    if module.np.__version__ != "2.3.5" or module.scipy.__version__ != "1.16.3":
        raise ValueError("Requires frozen NumPy 2.3.5 / SciPy 1.16.3")

    manifest = json.loads((directory / "manifest.json").read_text(encoding="utf-8"))
    for name, expected in manifest["outputs"].items():
        if hashlib.sha256((directory / name).read_bytes()).hexdigest() != expected:
            raise ValueError(f"Changed analysis output: {name}")

    inputs = json.loads((directory / "support-input.json").read_text(encoding="utf-8"))
    if inputs["caseIndependenceDefensible"] is not False:
        raise ValueError("Case independence is not established by this dataset")

    comparisons = [
        {
            "comparison": row["comparison"],
            "diagnostics": module.paired_case_support(
                row["differences"], independence_defensible=False
            ),
        }
        for row in inputs["comparisons"]
    ]
    omnibus = module.omnibus_support(
        [row["values"] for row in inputs["commonCompleteCases"]],
        independence_defensible=False,
        parametric_assumptions_defensible=False,
    )
    analysis = json.loads((directory / "analysis.json").read_text(encoding="utf-8"))
    for diagnostic, comparison in zip(
        comparisons, analysis["q4"]["comparisons"], strict=True
    ):
        result = diagnostic["diagnostics"]
        if abs(result["meanDelta"] - comparison["meanDelta"]) > 1e-12:
            raise ValueError("Independent Python delta disagrees with TypeScript")
        if abs(result["dz"] - comparison["dz"]["value"]) > 1e-12:
            raise ValueError("Independent Python dz disagrees with TypeScript")

    return {
        "schemaVersion": "exp-04-support-diagnostics-v1",
        "python": platform.python_version(),
        "numpy": module.np.__version__,
        "scipy": module.scipy.__version__,
        "comparisons": comparisons,
        "omnibus": omnibus,
        "caseTestsReplacePrimary": False,
        "posthocFamilyExecuted": False,
        "primaryArithmeticCrosscheck": "PASSED",
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    result = run(args.directory)
    with (args.directory / "support-diagnostics.json").open("x", encoding="utf-8") as output:
        json.dump(result, output, indent=2, allow_nan=False)
        output.write("\n")
    print(json.dumps(result, indent=2, allow_nan=False))
