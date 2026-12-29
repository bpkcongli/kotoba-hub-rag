"""Verify documentary transcription and package preservation, not statistics."""

from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import json
import re
import sys

from lxml import etree as ET
from docx import Document


HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
MD = HERE / "BAB_III-V.md"
OUT = HERE / "Andrian_41522120004_TA_DOC-01_Draft.docx"
BASE = REPO / "docs/Andrian_41522120004_TA_Draft.docx"
ANALYSIS = "research/experiments/exp-04-v1/analysis-20261221/analysis.json"
AMENDMENT = "research/experiments/exp-04-v2/retry-1887-20261221/analysis.json"

W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
NS = {"w": W}

source = MD.read_text()
a = json.loads((REPO / ANALYSIS).read_text())
b = json.loads((REPO / AMENDMENT).read_text())

facts = []


def fact(pointer, value, places=6, path=ANALYSIS, rendered=None):
    if rendered is None:
        rendered = f"{value:.{places}f}".replace(".", ",")

    assert rendered in source, (pointer, rendered)

    facts.append({"path": path, "pointer": pointer, "value": value, "rendered": rendered})


for endpoint in ["q4", "q3"]:
    for index, mode in enumerate(a[endpoint]["byMode"]):
        fact(f"/{endpoint}/byMode/{index}/meanOnCompleteCases", mode["meanOnCompleteCases"])
        fact(f"/{endpoint}/byMode/{index}/completeCases", mode["completeCases"], rendered=f'{mode["completeCases"]}/{mode["eligibleCases"]}')

    for index, comp in enumerate(a[endpoint]["comparisons"]):
        fact(f"/{endpoint}/comparisons/{index}/meanDelta", comp["meanDelta"])

        if endpoint == "q4":
            fact(f"/{endpoint}/comparisons/{index}/dz/value", comp["dz"]["value"])
            for number in comp["conditionalCompletePairSensitivity"]["ci"]["meanDelta"]["interval"]:
                fact(f"/{endpoint}/comparisons/{index}/conditionalCompletePairSensitivity/ci/meanDelta/interval", number)

        if endpoint == "q4":
            assert comp["actualInference"]["pValue"]["value"] is None
        else:
            assert comp["actualInference"]["status"] == "NOT_APPLICABLE"
            assert comp["actualInference"]["pValue"] is None
        assert comp["actualCI"]["meanDelta"]["interval"] is None

for index, mode in enumerate(a["operational"]["byMode"]):
    for key in ["mean", "p50", "p95"]:
        value = mode["latencyMs"]["allActualAttemptsSummedPerParent"][key]
        fact(f"/operational/byMode/{index}/latencyMs/allActualAttemptsSummedPerParent/{key}", value, rendered=f"{value/1000:.3f}".replace(".", ","))

    fact(f"/operational/byMode/{index}/tokens/totalTokens/knownSubtotal", mode["tokens"]["totalTokens"]["knownSubtotal"], rendered=f'{mode["tokens"]["totalTokens"]["knownSubtotal"]:,}'.replace(",", "."))
    fact(f"/operational/byMode/{index}/cost/knownSubtotalUsd", mode["cost"]["knownSubtotalUsd"], places=8)

fact("/routing/macroF1/value", a["routing"]["macroF1"]["value"])
fact("/routing/accuracy/value", a["routing"]["accuracy"]["value"])
fact("/routing/deepF1/value", a["routing"]["deepF1"]["value"])
fact("/routing/classes/DEEP/recall/value", a["routing"]["classes"]["DEEP"]["recall"]["value"])

fact("/hardRetrieval/meanDelta", a["hardRetrieval"]["meanDelta"])

fact("/operational/adaptiveVsSingle/p95LatencyRatio", a["operational"]["adaptiveVsSingle"]["p95LatencyRatio"])
fact("/operational/adaptiveVsSingle/estimatedOpenaiCostRatioWithImputation", a["operational"]["adaptiveVsSingle"]["estimatedOpenaiCostRatioWithImputation"])

assert a["operational"]["adaptiveVsSingle"]["meanLlmTokenRatio"] is None
assert a["operational"]["adaptiveVsSingle"]["meanOpenaiCostRatio"] is None

for index, criterion in enumerate(b["criteria"]):
    fact(f"/criteria/{index}/value", criterion["value"], places=12, path=AMENDMENT)

    assert criterion["status"] == "MET"

for index in [1, 2]:
    mode = b["amended"][index]

    fact(f"/amended/{index}/tokens/meanPerScheduledParent", mode["tokens"]["meanPerScheduledParent"], path=AMENDMENT, rendered=f'{mode["tokens"]["meanPerScheduledParent"]:,.6f}'.replace(",", "_").replace(".", ",").replace("_", "."))
    fact(f"/amended/{index}/cost/meanPerScheduledParent", mode["cost"]["meanPerScheduledParent"], places=12, path=AMENDMENT)

assert a["overallCriteria"]["status"] == "NOT_MET"
assert "NOT_MET" in b["overallCriteria"]

outline = (REPO / "docs/research/DOC-01-outline.md").read_text().split("## Catatan pelaksanaan")[0]
expected = [re.sub(r"^#+ ", "", line) for line in outline.splitlines() if re.match(r"^#{2,4} (?:BAB|[345]\.)", line)]
actual = [re.sub(r"^#+ ", "", line) for line in source.splitlines() if line.startswith("#")]

assert actual == expected, (actual, expected)
assert len(actual) == 23

with ZipFile(BASE) as archive:
    original_parts = {name: archive.read(name) for name in archive.namelist()}
    original = ET.fromstring(original_parts["word/document.xml"]).find("w:body", NS)

with ZipFile(OUT) as archive:
    assert archive.testzip() is None

    output_parts = {name: archive.read(name) for name in archive.namelist()}
    final = ET.fromstring(output_parts["word/document.xml"]).find("w:body", NS)

    for name, value in output_parts.items():
        if name.endswith((".xml", ".rels")):
            ET.fromstring(value)

    changed_parts = [name for name in original_parts if original_parts[name] != output_parts[name]]
    assert set(changed_parts) <= {"word/document.xml", "word/settings.xml", "word/_rels/document.xml.rels", "[Content_Types].xml"}
    assert set(output_parts) - set(original_parts) == {"word/media/doc01-pipeline.png"}


def content(node):
    return "".join(node.xpath(".//w:t/text()", namespaces=NS))


def canonical(node):
    return ET.tostring(node, method="c14n")


start_old = next(i for i, node in enumerate(original) if content(node) == expected[0])
stop_old = next(i for i, node in enumerate(original) if content(node) == "DAFTAR PUSTAKA")
start_new = next(i for i, node in enumerate(final) if content(node) == expected[0])
stop_new = next(i for i, node in enumerate(final) if content(node) == "DAFTAR PUSTAKA")

assert start_new == start_old
assert all(canonical(original[i]) == canonical(final[i]) for i in range(start_old) if original[i].tag != f"{{{W}}}sdt")
assert [canonical(node) for node in list(original)[stop_old:]] == [canonical(node) for node in list(final)[stop_new:]]

chapters = list(final)[start_new:stop_new]
docx_headings = [content(node) for node in chapters if node.find("w:pPr/w:pStyle", NS) is not None and node.find("w:pPr/w:pStyle", NS).get(f"{{{W}}}val").startswith("Heading")]

assert docx_headings == expected
assert "HASIL YANG DIHARAPKAN" not in " ".join(content(node) for node in final)
assert sum(node.tag == f"{{{W}}}tbl" for node in chapters) == 13

# python-docx is a second package consumer, not a page renderer.
reopened = Document(OUT)

assert len(reopened.inline_shapes) >= 1
assert len(reopened.tables) >= 13

goals = [content(original[i]) for i in [203, 204]]
evidence_files = [
    str(BASE.relative_to(REPO)), ANALYSIS, AMENDMENT,
    "docs/research/DOC-01-outline.md", "docs/research/EXP-04-statistical-analysis.md",
    "docs/research/EXP-04-retry-1887-accounting-amendment.md",
    "docs/research/EXP-03-closure.md", "docs/research/EXP-02-final-decisions.md",
    "research/experiments/exp-02-v1/analysis-plan-final-20261216.json",
    "research/experiments/exp-02-v1/frozen-20261216/manifest.json",
    "research/experiments/exp-02-v1/main-config-approved-20261216.json",
    "research/experiments/exp-04-v1/analysis-20261221/component-coverage.json",
    "research/experiments/exp-04-v1/analysis-20261221/support-diagnostics.json",
    "docs/research/DS-02-closure.md", "docs/research/EXP-01-F4-v3-calibration.md",
    "docs/data/DATA-02-chunking.md", "docs/data/syllabus-refresh-20261129.md",
    "docs/retrieval/RAG-02-context.md", "docs/retrieval/RAG-03-single-stage.md",
    "docs/adaptive/ADP-02-deep-path.md", "docs/generation/BASE-01-baseline.md",
    "docs/research/RES-01-protocol.md", "docs/research/RES-03-exp-02-amendment.md",
]
sources = [{"path": path, "sha256": sha256((REPO / path).read_bytes()).hexdigest()} for path in evidence_files]

(HERE / "evidence-map.json").write_text(json.dumps({
    "task": "DOC-01", "date": "2026-12-29", "purpose": "Keterlacakan penulisan, tanpa reanalisis",
    "baselineSection1_3Goals": goals, "sources": sources, "transcribedFacts": facts,
    "sectionMappingCompanion": "README.md", "externalReferencesAdded": [],
    "baselineBibliographyExternallyReverified": False,
}, indent=2, ensure_ascii=False) + "\n")

protected_check = {"performed": False, "reason": "Provide a snapshot path to compare pre-existing files"}
if len(sys.argv) == 2:
    protected = json.loads(Path(sys.argv[1]).read_text())
    changed = [path for path, digest in protected.items() if not (REPO / path).is_file() or sha256((REPO / path).read_bytes()).hexdigest() != digest]

    assert not changed, changed

    protected_check = {"performed": True, "files": len(protected), "changed": changed}

report = {
    "task": "DOC-01", "date": "2026-12-29", "status": "DRAFT_READY_FOR_RESEARCHER_REVIEW",
    "numericalTranscriptionsMatched": len(facts), "newStatisticalAnalysis": False,
    "numberedSubsectionsMatched": len(expected) - 3, "chaptersMatched": 3,
    "tables": 13, "figures": 1, "newChapterWordCount": len(source.split()),
    "baselineChapterI_IIAndSection1_3Preserved": True,
    "baselineAdministrativePagesAndAbstractsPreserved": True,
    "baselineBibliographyAndAppendicesPreserved": True,
    "originalPackagePartsChanged": changed_parts,
    "zipXmlAndPythonDocxReopen": "PASS",
    "protectedPreexistingFiles": protected_check,
    "diagramPngVisuallyInspectedByParent": True,
    "fullDocxVisuallyRendered": False, "wordPaginationNeedsRefresh": True,
    "researcherValidation": "PENDING", "providerCalls": 0, "newHumanRatings": 0,
}

(HERE / "verification.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")

print(json.dumps(report, ensure_ascii=False))
