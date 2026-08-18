#!/usr/bin/env python3
"""
Build the brand PNG assets from brand/Mud&Brush_LOGO.pdf.

    python3 scripts/build-brand-assets.py

Superseded: the supplied SVGs are installed by scripts/normalize-logo-svgs.py
from logo-source/. This script is kept only as a fallback for deriving raster
lockups from the logo PDF, and needs brand/Mud&Brush_LOGO.pdf, which is not
tracked in the repository. See BRAND-STATUS.md.

Why it is written this way: the machine has no poppler/qpdf/ghostscript, so the
only renderer available is macOS Quick Look, which renders page 1 of a PDF at a
requested pixel size onto an opaque white ground. To get one tight, transparent
asset per lockup, the script:

  1. splits the source into one PDF per page (the PDF has a plain xref table
     and no object streams, so objects can be copied verbatim),
  2. renders each page small to locate the artwork,
  3. rewrites that page's MediaBox/CropBox to the artwork's bounds, so the
     re-render spends all its pixels on the mark instead of the margins,
  4. renders again at full size,
  5. flood-fills the white ground from the corners and turns just that region
     transparent — a global white-to-alpha would punch holes in the white
     vessel bodies and the counters of the letterforms,
  6. crops to the alpha bounds and writes an optimised PNG.

Known limitation: enclosed white areas — the counters inside D, O, B, and the
gaps fully surrounded by artwork — are not reachable from the border, so they
stay opaque white. On the brand's white and oat grounds that is invisible. It
is one more reason the real SVGs should replace these.
"""
from __future__ import annotations

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'brand' / 'Mud&Brush_LOGO.pdf'
OUT_DIR = ROOT / 'assets'

# Page order in the source file, established by rendering and reading them.
# Page 7 is a colour-swatch reference sheet, not artwork, so it is skipped.
LOCKUPS: dict[int, str] = {
    1: 'logo-primary',
    2: 'logo-horizontal',
    3: 'logo-wordmark-tagline',
    4: 'logo-wordmark',
    5: 'logo-monogram',
    6: 'logo-ampersand',
    8: 'motif-vessels',
}

PROBE_PX = 700      # cheap pass, just to find the artwork
RENDER_PX = 1600    # long edge of the cropped render
MARGIN_PT = 2.0     # a hair of PDF-space margin so the crop never clips a stroke
WHITE_THRESH = 236  # >= this on every channel counts as paper
FLOOD_TOLERANCE = 20


# ─── PDF splitting ──────────────────────────────────────────────────────────

def parse_objects(data: bytes) -> dict[int, tuple[int, bytes]]:
    """num -> (gen, body). Bodies run to the next object header, which avoids
    tripping over an 'endobj' inside a binary stream."""
    starts = [
        (m.start(), int(m.group(1)), int(m.group(2)))
        for m in re.finditer(rb'(?:^|[\r\n])(\d+)\s+(\d+)\s+obj\b', data)
    ]
    if not starts:
        sys.exit('no PDF objects found')

    tail = len(data)
    for marker in (b'\nxref', b'\rxref', b'\ntrailer', b'startxref'):
        i = data.rfind(marker)
        if i != -1:
            tail = min(tail, i)

    objects: dict[int, tuple[int, bytes]] = {}
    for idx, (off, num, gen) in enumerate(starts):
        end = starts[idx + 1][0] if idx + 1 < len(starts) else tail
        body = data[off:end].lstrip(b'\r\n')
        eo = body.rfind(b'endobj')
        if eo != -1:
            body = body[: eo + len(b'endobj')]
        objects[num] = (gen, body)
    return objects


def strip_header(body: bytes) -> bytes:
    b = re.sub(rb'^\d+\s+\d+\s+obj\b', b'', body, count=1)
    return re.sub(rb'endobj\s*$', b'', b).strip()


def find_root(data: bytes, objects: dict) -> int:
    m = re.search(rb'/Root\s+(\d+)\s+\d+\s+R', data)
    if m:
        return int(m.group(1))
    for num, (_gen, body) in objects.items():
        if b'/Catalog' in body:
            return num
    sys.exit('no /Catalog found')


def resolve_pages(objects: dict, root: int) -> tuple[int, list[int]]:
    m = re.search(rb'/Pages\s+(\d+)\s+\d+\s+R', strip_header(objects[root][1]))
    if not m:
        sys.exit('catalog has no /Pages')
    pages_num = int(m.group(1))

    order: list[int] = []

    def walk(num: int, depth: int = 0) -> None:
        if depth > 32:
            return
        body = strip_header(objects[num][1])
        if re.search(rb'/Type\s*/Page\b(?!s)', body):
            order.append(num)
            return
        kids = re.search(rb'/Kids\s*\[(.*?)\]', body, re.S)
        if not kids:
            return
        for kid in re.finditer(rb'(\d+)\s+\d+\s+R', kids.group(1)):
            walk(int(kid.group(1)), depth + 1)

    walk(pages_num)
    return pages_num, order


def media_box(objects: dict) -> tuple[float, float, float, float]:
    for _num, (_gen, body) in objects.items():
        m = re.search(rb'/MediaBox\s*\[\s*([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)', body)
        if m:
            return tuple(float(g) for g in m.groups())  # type: ignore[return-value]
    sys.exit('no /MediaBox found')


def build_page_pdf(
    objects: dict,
    root: int,
    pages_num: int,
    page_num: int,
    box: tuple[float, float, float, float] | None = None,
) -> bytes:
    """A one-page PDF with every object copied verbatim, /Pages rewritten to a
    single kid, and optionally a replacement MediaBox/CropBox."""
    out = bytearray(b'%PDF-1.4\n%\xc4\xe5\xf2\xe5\xeb\xa7\xf3\xa0\xd0\xc4\n')
    offsets: dict[int, int] = {}

    pages_body = strip_header(objects[pages_num][1])
    pages_body = re.sub(rb'/Kids\s*\[.*?\]', b'/Kids [%d 0 R]' % page_num, pages_body, count=1, flags=re.S)
    pages_body = re.sub(rb'/Count\s+\d+', b'/Count 1', pages_body, count=1)

    max_num = max(objects)
    for num in sorted(objects):
        gen, body = objects[num]
        if num == pages_num:
            body = b'%d %d obj\n%s\nendobj' % (num, gen, pages_body)
        if box is not None:
            new_box = b'[%.3f %.3f %.3f %.3f]' % box
            body = re.sub(rb'/MediaBox\s*\[[^\]]*\]', b'/MediaBox ' + new_box, body)
            body = re.sub(rb'/CropBox\s*\[[^\]]*\]', b'/CropBox ' + new_box, body)
            # Pages nodes carrying a MediaBox also need a matching CropBox, or
            # the viewer falls back to the MediaBox of the whole sheet.
            if b'/MediaBox' in body and b'/CropBox' not in body:
                body = body.replace(b'/MediaBox ' + new_box, b'/MediaBox ' + new_box + b' /CropBox ' + new_box)
        offsets[num] = len(out)
        out += body
        if not body.endswith(b'\n'):
            out += b'\n'

    xref_at = len(out)
    out += b'xref\n0 %d\n0000000000 65535 f \n' % (max_num + 1)
    for num in range(1, max_num + 1):
        if num in offsets:
            out += b'%010d %05d n \n' % (offsets[num], objects[num][0])
        else:
            out += b'0000000000 65535 f \n'
    out += b'trailer\n<< /Size %d /Root %d 0 R >>\nstartxref\n%d\n%%%%EOF\n' % (
        max_num + 1, root, xref_at,
    )
    return bytes(out)


# ─── Rendering ──────────────────────────────────────────────────────────────

def render(pdf: Path, size: int, work: Path) -> Image.Image:
    out = work / f'r{size}'
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    subprocess.run(
        ['qlmanage', '-t', '-s', str(size), '-o', str(out), str(pdf)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False,
    )
    pngs = list(out.glob('*.png'))
    if not pngs:
        sys.exit(f'Quick Look produced no thumbnail for {pdf.name}')
    return Image.open(pngs[0]).convert('RGB')


def content_bbox(im: Image.Image) -> tuple[int, int, int, int] | None:
    """Bounding box of everything that is not paper."""
    grey = im.convert('L').point(lambda v: 0 if v >= WHITE_THRESH else 255)
    return grey.getbbox()


def paper_to_alpha(im: Image.Image) -> Image.Image:
    """Flood the paper from the corners and make just that region transparent."""
    KEY = (255, 0, 255)
    flat = im.convert('RGB')
    w, h = flat.size
    for seed in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        r, g, b = flat.getpixel(seed)
        if r >= WHITE_THRESH and g >= WHITE_THRESH and b >= WHITE_THRESH:
            ImageDraw.floodfill(flat, seed, KEY, thresh=FLOOD_TOLERANCE)

    rgba = flat.convert('RGBA')
    px = rgba.load()
    for y in range(h):
        for x in range(w):
            if px[x, y][:3] == KEY:
                px[x, y] = (255, 255, 255, 0)
    return rgba


# ─── Main ───────────────────────────────────────────────────────────────────

def main() -> None:
    if not SOURCE.exists():
        sys.exit(f'missing {SOURCE.relative_to(ROOT)}')
    if sys.platform != 'darwin':
        sys.exit('this script needs macOS Quick Look (qlmanage) to render PDFs')

    data = SOURCE.read_bytes()
    if b'/ObjStm' in data or b'/XRef' in data:
        sys.exit('the source PDF uses compressed xref/object streams; this splitter cannot read it')

    objects = parse_objects(data)
    root = find_root(data, objects)
    pages_num, order = resolve_pages(objects, root)
    mx0, my0, mx1, my1 = media_box(objects)
    page_w, page_h = mx1 - mx0, my1 - my0

    OUT_DIR.mkdir(exist_ok=True)
    work = Path(tempfile.mkdtemp(prefix='mb-assets-'))
    written = []

    try:
        for index, page_obj in enumerate(order, start=1):
            name = LOCKUPS.get(index)
            if not name:
                continue

            single = work / f'page-{index:02d}.pdf'
            single.write_bytes(build_page_pdf(objects, root, pages_num, page_obj))

            # 1. Locate the artwork on the sheet.
            probe = render(single, PROBE_PX, work)
            bbox = content_bbox(probe)
            if not bbox:
                print(f'  ! page {index} ({name}) looks blank — skipped')
                continue
            px0, py0, px1, py1 = bbox
            sw, sh = probe.size

            # 2. Map pixels to PDF space. PDF y runs bottom-up.
            x0 = mx0 + px0 / sw * page_w - MARGIN_PT
            x1 = mx0 + px1 / sw * page_w + MARGIN_PT
            y0 = my0 + (sh - py1) / sh * page_h - MARGIN_PT
            y1 = my0 + (sh - py0) / sh * page_h + MARGIN_PT
            x0, y0 = max(mx0, x0), max(my0, y0)
            x1, y1 = min(mx1, x1), min(my1, y1)

            # 3. Re-render with the page cropped to the artwork.
            cropped = work / f'page-{index:02d}-crop.pdf'
            cropped.write_bytes(
                build_page_pdf(objects, root, pages_num, page_obj, box=(x0, y0, x1, y1))
            )
            art = render(cropped, RENDER_PX, work)

            # 4. Paper to alpha, then trim to the real bounds.
            rgba = paper_to_alpha(art)
            trim = rgba.getbbox()
            if trim:
                rgba = rgba.crop(trim)

            dest = OUT_DIR / f'{name}.png'
            rgba.save(dest, optimize=True)
            written.append((dest, rgba.size))
            print(f'  {name}.png  {rgba.size[0]}x{rgba.size[1]}  {dest.stat().st_size // 1024} KB')
    finally:
        shutil.rmtree(work, ignore_errors=True)

    print(f'\n{len(written)} assets written to {OUT_DIR.relative_to(ROOT)}/')


if __name__ == '__main__':
    main()
