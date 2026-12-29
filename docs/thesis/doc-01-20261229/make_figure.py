"""Export the same editable schematic to SVG and PNG; no model calls."""

from pathlib import Path
from html import escape

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent / "figures"
ROOT.mkdir(exist_ok=True)

WIDTH, HEIGHT = 1700, 1280
im = Image.new("RGB", (WIDTH, HEIGHT), "white")
draw = ImageDraw.Draw(im)

font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
font = ImageFont.truetype(font_path, 27)
small = ImageFont.truetype(font_path, 25)

svg = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" height="{HEIGHT}" viewBox="0 0 {WIDTH} {HEIGHT}">', '<rect width="100%" height="100%" fill="white"/>']


def box(bounds, lines, fill="#f1f6f5"):
    left, top, right, bottom = bounds

    draw.rounded_rectangle(bounds, radius=10, fill=fill, outline="#25413b", width=3)
    svg.append(f'<rect x="{left}" y="{top}" width="{right-left}" height="{bottom-top}" rx="10" fill="{fill}" stroke="#25413b" stroke-width="3"/>')

    center = (left + right) / 2
    start = (top + bottom) / 2 - (len(lines) - 1) * 18

    for index, line in enumerate(lines):
        y = start + index * 36
        draw.text((center, y), line, font=font, fill="#162923", anchor="mm")
        svg.append(f'<text x="{center}" y="{y}" dominant-baseline="central" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="27" fill="#162923">{escape(line)}</text>')


def arrow(points, label=None):
    draw.line(points, fill="#25413b", width=4)

    x, y = points[-1]
    px, py = points[-2]

    if x == px:
        tip = [(x, y), (x - 9, y - 15), (x + 9, y - 15)]
    else:
        direction = 1 if x > px else -1
        tip = [(x, y), (x - direction * 15, y - 9), (x - direction * 15, y + 9)]

    draw.polygon(tip, fill="#25413b")
    svg.append('<polyline points="' + ' '.join(f'{a},{b}' for a, b in points) + '" fill="none" stroke="#25413b" stroke-width="4"/>')
    svg.append('<polygon points="' + ' '.join(f'{a},{b}' for a, b in tip) + '" fill="#25413b"/>')

    if label:
        lx, ly, text = label
        draw.text((lx, ly), text, font=small, fill="#162923", anchor="mm")
        svg.append(f'<text x="{lx}" y="{ly}" dominant-baseline="central" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="25">{escape(text)}</text>')


box((40, 30, 1660, 125), ["Masukan operasi + profil/progres sintetis + batas materi"])

for x, name in [(290, "LLM_ONLY"), (850, "SINGLE_STAGE"), (1410, "ADAPTIVE")]:
    arrow([(x, 125), (x, 180)])
    box((x - 230, 180, x + 230, 250), [name])

box((60, 335, 520, 430), ["Tanpa pencarian", "semantik korpus"])
arrow([(290, 250), (290, 335)])

box((620, 335, 1640, 430), ["Retrieval awal bersama: DENSE BGE-M3", "Qdrant; filter wajib; candidate 20; top-k 5"])
arrow([(850, 250), (850, 335)])
arrow([(1410, 250), (1410, 335)])

box((1180, 485, 1640, 580), ["Router deterministik", "sinyal input + bukti"])
arrow([(1410, 430), (1410, 485)])

box((1180, 660, 1640, 800), ["Retrieval tahap kedua", "merge / dedup", "BGE rerank; pool 10"])
arrow([(1490, 580), (1490, 660)], (1565, 620, "DEEP"))

box((620, 900, 1640, 1010), ["Gate bukti akhir + context builder bersama", "evidence cap 8.192 unit utf8-bytes-v1"])
arrow([(1410, 800), (1410, 900)])
arrow([(1260, 580), (1100, 580), (1100, 900)], (1060, 650, "FAST"))
arrow([(850, 430), (850, 900)])

box((60, 1090, 1640, 1190), ["Pembangkit + schema / validator bersama menurut operasi", "Terminal sukses atau gagal + pencatatan semua actual attempt"])
arrow([(290, 430), (290, 1090)])
arrow([(1130, 1010), (1130, 1090)])

note = "Maksimal dua tahap retrieval; rewrite OFF; tanpa fallback provider otomatis."
draw.text((850, 1240), note, font=small, fill="#162923", anchor="mm")
svg.append(f'<text x="850" y="1240" dominant-baseline="central" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="25">{note}</text>')

svg.append("</svg>")

(ROOT / "pipeline.svg").write_text("\n".join(svg), encoding="utf-8")
im.save(ROOT / "pipeline.png", dpi=(300, 300))

print(ROOT / "pipeline.png")
