"""Assemble assigned chapters while copying other DOCX parts unchanged."""

from hashlib import sha256
from pathlib import Path
import json
import re
from zipfile import ZipFile, ZIP_DEFLATED

from lxml import etree as ET


HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
BASELINE = REPO / "docs/Andrian_41522120004_TA_Draft.docx"
SOURCE = HERE / "BAB_III-V.md"
OUTPUT = HERE / "Andrian_41522120004_TA_DOC-01_Draft.docx"

W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
NS = {"w": W, "r": R}


def elem(tag, **attributes):
    node = ET.Element("{" + W + "}" + tag)

    for key, value in attributes.items():
        node.set("{" + W + "}" + key, str(value))

    return node


def text_run(text, size=24, bold=False):
    run = elem("r")

    prop = elem("rPr")
    prop.append(elem("rFonts", ascii="Times New Roman", hAnsi="Times New Roman", eastAsia="MS Mincho"))
    prop.append(elem("sz", val=size))
    if bold:
        prop.append(elem("b"))
    run.append(prop)

    value = elem("t")
    value.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
    value.text = text
    run.append(value)

    return run


def paragraph(text="", style=None, size=24, center=False, compact=False):
    p = elem("p")

    pr = elem("pPr")
    if style:
        pr.append(elem("pStyle", val=style))
        pr.append(elem("keepNext"))
    pr.append(elem("numPr"))
    pr[-1].append(elem("numId", val=0))
    pr.append(elem("spacing", after=80 if compact else 120, line=240 if compact else 360, lineRule="auto"))
    pr.append(elem("ind", firstLine=0 if style or compact else 567))
    pr.append(elem("jc", val="center" if center else "both"))
    if style:
        pr.append(elem("outlineLvl", val={"Heading1": 0, "Heading2": 1, "Heading3": 2}.get(style, 9)))
    p.append(pr)

    if text:
        p.append(text_run(text, size, bool(style and style.startswith("Heading"))))

    return p


def caption(text):
    match = re.match(r"(Tabel|Gambar) (\d+)\.(\d+) (.+)", text)
    if not match:
        return paragraph(text, "Caption", size=20, center=True, compact=True)

    label, chapter, number, title = match.groups()
    p = paragraph(style="Caption", compact=True)
    p.append(text_run(f"{label} {chapter}.", 20))

    sequence = elem("fldSimple", instr=f' SEQ {"Table" if label == "Tabel" else "Figure"} \\r {number} ')
    sequence.append(text_run(number, 20))
    p.append(sequence)
    p.append(text_run(" " + title, 20))

    return p


def table(lines):
    rows = [[cell.strip() for cell in line.strip().strip("|").split("|")] for line in lines]
    rows = [row for row in rows if not all(re.fullmatch(r"[: -]+", cell) for cell in row)]

    t = elem("tbl")

    prop = elem("tblPr")
    prop.append(elem("tblW", w=7900, type="dxa"))

    borders = elem("tblBorders")
    for side in ["top", "left", "bottom", "right", "insideH", "insideV"]:
        borders.append(elem(side, val="single", sz=4, color="808080"))
    prop.append(borders)
    prop.append(elem("tblLayout", type="fixed"))
    t.append(prop)

    weights = [max(min(max(len(row[i]) for row in rows), 75), 18) for i in range(len(rows[0]))]
    widths = [int(7900 * weight / sum(weights)) for weight in weights]
    widths[-1] += 7900 - sum(widths)

    grid = elem("tblGrid")
    for width in widths:
        grid.append(elem("gridCol", w=width))
    t.append(grid)

    for index, values in enumerate(rows):
        row = elem("tr")

        rp = elem("trPr")
        rp.append(elem("cantSplit"))
        if index == 0:
            rp.append(elem("tblHeader"))
        row.append(rp)

        for value, width in zip(values, widths):
            cell = elem("tc")

            cp = elem("tcPr")
            cp.append(elem("tcW", w=width, type="dxa"))
            if index == 0:
                cp.append(elem("shd", fill="E8EFED"))
            cell.append(cp)

            p = paragraph(value, size=20, compact=True)
            p.find("w:pPr/w:jc", NS).set("{" + W + "}val", "left")
            if index == 0:
                p.find("w:r/w:rPr", NS).append(elem("b"))
            cell.append(p)
            row.append(cell)

        t.append(row)

    return t


def picture():
    # Only this new media relationship is introduced into the existing package.
    xml = '''<w:p xmlns:w="%s" xmlns:r="%s"><w:pPr><w:jc w:val="center"/><w:keepNext/></w:pPr><w:r><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="4907280" cy="3694893"/><wp:docPr id="99001" name="DOC01 Pipeline" descr="Tiga mode dengan retrieval awal bersama, FAST dan DEEP dua tahap; rewrite OFF"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="99002" name="pipeline.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdDOC01Pipeline"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="4907280" cy="3694893"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>''' % (W, R)

    return ET.fromstring(xml.encode())


def parse_markdown():
    lines = SOURCE.read_text().splitlines()
    result, headings, captions = [], [], []
    i = 0

    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue

        if line.startswith("#"):
            _, text = line.split(" ", 1)
            level = 1 if text.startswith("BAB ") else 2 if re.match(r"\d+\.\d+ ", text) else 3
            headings.append((level, text))
            result.append(paragraph(text, f"Heading{level}", center=level == 1))
        elif line.startswith("|"):
            block = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                block.append(lines[i])
                i += 1

            result.append(table(block))
            continue
        elif line.startswith("!["):
            result.append(picture())
        elif re.match(r"(?:Tabel|Gambar) \d+\.\d+ ", line):
            captions.append(line)
            result.append(caption(line))
        else:
            result.append(paragraph(line, size=20 if line.startswith("Sumber:") else 24, compact=line.startswith("Sumber:")))
        i += 1

    return result, headings, captions


def refresh_cache(control, entries, instruction):
    content = control.find("w:sdtContent", NS)
    for child in list(content):
        content.remove(child)

    p = paragraph(compact=True)

    begin = elem("r")
    begin.append(elem("fldChar", fldCharType="begin", dirty="true"))
    p.append(begin)

    run = elem("r")
    code = elem("instrText")
    code.text = " " + instruction + " "
    run.append(code)
    p.append(run)

    separator = elem("r")
    separator.append(elem("fldChar", fldCharType="separate"))
    p.append(separator)
    p.append(text_run("Nomor halaman diperbarui melalui Update Field sebelum pencetakan.", 20))
    content.append(p)

    for text in entries:
        content.append(paragraph(text, size=20, compact=True))

    end = paragraph(compact=True)
    run = elem("r")
    run.append(elem("fldChar", fldCharType="end"))
    end.append(run)
    content.append(end)


def canon(node):
    return ET.tostring(node, method="c14n")


with ZipFile(BASELINE) as archive:
    original = {item.filename: archive.read(item.filename) for item in archive.infolist()}

tree = ET.fromstring(original["word/document.xml"])
body = tree.find("w:body", NS)
old_nodes = list(body)

start = next(i for i, node in enumerate(body) if "".join(node.xpath(".//w:t/text()", namespaces=NS)) == "BAB III METODE PENELITIAN")
stop = next(i for i, node in enumerate(body) if "".join(node.xpath(".//w:t/text()", namespaces=NS)) == "DAFTAR PUSTAKA")

new_nodes, headings, captions = parse_markdown()

for child in old_nodes[start:stop]:
    body.remove(child)
for index, child in enumerate(new_nodes, start):
    body.insert(index, child)

# Preserve chapter I-II, administrative pages and bibliography. Only derived
# front-matter lists are rebuilt; their pagination remains a word-processor field.
controls = [node for node in old_nodes[:start] if node.tag == "{" + W + "}sdt"]
assert len(controls) == 5

old_toc = ["".join(p.xpath(".//w:t/text()", namespaces=NS)) for p in controls[0].findall(".//w:p", NS)]
toc_prefix = []
for line in old_toc:
    if "BAB III" in line:
        break
    if line.strip():
        toc_prefix.append(re.sub(r"\d+$", "", line).rstrip())

refresh_cache(controls[0], toc_prefix + [text for _, text in headings] + ["DAFTAR PUSTAKA"], 'TOC \\o "1-3" \\h \\z \\u')
refresh_cache(controls[1], ["Tabel 2.1 Penelitian Terkait"] + [x for x in captions if x.startswith("Tabel")], 'TOC \\h \\z \\c "Table"')
refresh_cache(controls[2], [x for x in captions if x.startswith("Gambar")], 'TOC \\h \\z \\c "Figure"')
refresh_cache(controls[3], [], 'TOC \\h \\z \\c "DOC01Unused"')
refresh_cache(controls[4], ["Lampiran 1 Kartu Asistensi"], 'TOC \\h \\z \\c "Lampiran"')

changes = {"word/document.xml": ET.tostring(tree, xml_declaration=True, encoding="UTF-8", standalone=True)}

relationship_ns = "http://schemas.openxmlformats.org/package/2006/relationships"
rels = ET.fromstring(original["word/_rels/document.xml.rels"])
ET.SubElement(rels, "{" + relationship_ns + "}Relationship", Id="rIdDOC01Pipeline", Type=R + "/image", Target="media/doc01-pipeline.png")
changes["word/_rels/document.xml.rels"] = ET.tostring(rels, xml_declaration=True, encoding="UTF-8", standalone=True)

settings = ET.fromstring(original["word/settings.xml"])
update = settings.find("w:updateFields", NS)
if update is None:
    update = elem("updateFields", val="true")
    settings.append(update)
else:
    update.set("{" + W + "}val", "true")
changes["word/settings.xml"] = ET.tostring(settings, xml_declaration=True, encoding="UTF-8", standalone=True)

ct = ET.fromstring(original["[Content_Types].xml"])
if not any(node.get("Extension") == "png" for node in ct):
    ET.SubElement(ct, "{" + ct.nsmap[None] + "}Default", Extension="png", ContentType="image/png")
    changes["[Content_Types].xml"] = ET.tostring(ct, xml_declaration=True, encoding="UTF-8", standalone=True)

changes["word/media/doc01-pipeline.png"] = (HERE / "figures/pipeline.png").read_bytes()

with ZipFile(OUTPUT, "w", ZIP_DEFLATED) as archive:
    for name, data in original.items():
        archive.writestr(name, changes.pop(name, data))
    for name, data in changes.items():
        archive.writestr(name, data)

with ZipFile(OUTPUT) as archive:
    assert archive.testzip() is None

    for name in archive.namelist():
        if name.endswith(".xml") or name.endswith(".rels"):
            ET.fromstring(archive.read(name))

    final = ET.fromstring(archive.read("word/document.xml")).find("w:body", NS)
    preserved_prefix = [i for i in range(start) if old_nodes[i] not in controls]
    assert all(canon(old_nodes[i]) == canon(final[i]) for i in preserved_prefix)

    new_stop = start + len(new_nodes)
    assert all(canon(a) == canon(b) for a, b in zip(old_nodes[stop:], list(final)[new_stop:]))
    assert len(old_nodes[stop:]) == len(list(final)[new_stop:])

    unchanged_parts = [name for name, data in original.items() if archive.read(name) == data]

report = {
    "baseline": str(BASELINE.relative_to(REPO)),
    "baselineSha256": sha256(BASELINE.read_bytes()).hexdigest(),
    "sourceSha256": sha256(SOURCE.read_bytes()).hexdigest(),
    "outputSha256": sha256(OUTPUT.read_bytes()).hexdigest(),
    "oldBodyRangeReplaced": [start, stop],
    "newBodyNodeCount": len(new_nodes),
    "preservedPrefixBodyNodes": len(preserved_prefix),
    "preservedBibliographyAndSuffixBodyNodes": len(old_nodes[stop:]),
    "frontMatterControlsRefreshed": len(controls),
    "originalPackageParts": len(original),
    "unchangedOriginalParts": len(unchanged_parts),
    "headings": [text for _, text in headings],
    "tables": sum(node.tag.endswith("}tbl") for node in new_nodes),
    "figures": 1,
    "xmlAndZipValid": True,
    "baselineChapterIAndIIAndFrontMatterExceptListsPreserved": True,
    "baselineBibliographyAndAppendicesPreserved": True,
    "visualRenderingPerformed": False,
    "paginationAndWordFieldsNeedRefresh": True,
}

(HERE / "assembly-verification.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")

print(json.dumps({k: report[k] for k in ["tables", "figures", "newBodyNodeCount", "unchangedOriginalParts", "xmlAndZipValid"]}))
print(OUTPUT)
