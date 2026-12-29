"""Bind the writing package and its sources; no experiment artifacts are edited."""

from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
import json
import platform
from importlib.metadata import version


HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
TARGET = HERE / "artifact-manifest.json"

evidence = json.loads((HERE / "evidence-map.json").read_text())
verification = json.loads((HERE / "verification.json").read_text())

files = [p for p in HERE.rglob("*") if p.is_file() and p != TARGET and "__pycache__" not in p.parts]
files.extend(REPO / path for path in ["README.md", "PRD.md", "ARCHITECTURE.md", "TASK_BREAKDOWN.md"])

payload = {
    "schemaVersion": "doc-01-writing-manifest-v1",
    "task": "DOC-01",
    "createdAt": datetime.now(timezone.utc).isoformat(),
    "status": "DRAFT_READY_FOR_RESEARCHER_REVIEW",
    "researcherValidation": "PENDING",
    "baseline": evidence["sources"][0],
    "evidenceInputs": evidence["sources"],
    "artifacts": [
        {"path": str(p.relative_to(REPO)), "bytes": p.stat().st_size, "sha256": sha256(p.read_bytes()).hexdigest()}
        for p in sorted(files)
    ],
    "selfHashExcluded": True,
    "verification": {
        "numericalTranscriptionsMatched": verification["numericalTranscriptionsMatched"],
        "protectedPreexistingFiles": verification["protectedPreexistingFiles"],
        "fullDocxVisuallyRendered": False,
        "diagramPngInspected": True,
    },
    "assemblyEnvironment": {"python": platform.python_version(), "lxml": version("lxml"), "python-docx": version("python-docx")},
    "observedFigureEnvironment": {"python": "3.14.4", "Pillow": "12.1.1"},
    "providerCalls": 0,
    "newHumanRatings": 0,
    "newStatisticalAnalysis": False,
}

for entry in payload["evidenceInputs"] + payload["artifacts"]:
    assert sha256((REPO / entry["path"]).read_bytes()).hexdigest() == entry["sha256"]

TARGET.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n")

print(f"Manifest: {len(payload['artifacts'])} artifacts and {len(payload['evidenceInputs'])} evidence inputs")
