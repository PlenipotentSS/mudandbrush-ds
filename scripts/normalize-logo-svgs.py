#!/usr/bin/env python3
"""
Install the logo SVGs from logo-source/ into assets/, cropping each viewBox to
the artwork's own bounds.

    python3 scripts/normalize-logo-svgs.py

Why: the supplied files are Illustrator artboard exports and the art sits inside
a lot of empty canvas — the inline lockup fills 65% of its width and 37% of its
height, the wordmark 29% of its height, the monogram under a third of its box.
The margins differ per file, so they are an export artifact, not a clear-space
spec. Left alone, `width={260}` on the inline lockup draws a 169px mark inside a
260x118 box, which reads as a small logo adrift in dead space.

Cropping the viewBox alters no artwork — it removes empty margin only, so
`width` means what it says and every lockup reads at a consistent size. The
guide's clear space is applied by `<Logo clearSpace>`, where it is proportional.

`logo-source/` holds the artwork exactly as supplied and is never modified; it
stays the untouched source of truth. (The brand PDFs live in `brand/`, which is
kept out of the repository.)

Bounds come from the path data itself, flattened, with no renderer involved.
An earlier version of this script measured by rendering through Quick Look and
got it wrong twice: Quick Look sizes an SVG with no width/height to its content
bounds, and pads thumbnails to a square with white. Both corrupt a pixel-derived
bounding box. Geometry is the only reliable source here.
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'logo-source'
OUT = ROOT / 'assets'

# Supplied file -> installed name. Installed names follow the brand guide's own
# labels so the `lockup` prop reads the same as the guide.
#
# A reversed file inherits its counterpart's crop box, so the mark cannot change
# shape when it moves onto a dark ground.
LOCKUPS: list[tuple[str, str, str | None]] = [
    ('stacked.svg', 'logo-primary.svg', None),
    ('inline.svg', 'logo-horizontal.svg', None),
    ('wordmark-tagline.svg', 'logo-wordmark-tagline.svg', None),
    ('wordmark.svg', 'logo-wordmark.svg', None),
    ('lettermark.svg', 'logo-monogram.svg', None),
    ('ampersand.svg', 'logo-ampersand.svg', None),
    ('white-stacked.svg', 'logo-primary-reversed.svg', 'logo-primary.svg'),
    ('white-inline.svg', 'logo-horizontal-reversed.svg', 'logo-horizontal.svg'),
]

PAD_FRACTION = 0.002    # a hair of slack so a stroke edge is never clipped
CROP_THRESHOLD = 0.97   # leave alone anything already this tight on both axes
BEZIER_STEPS = 12       # flattening resolution; ample for bounding a letterform

TOKEN = re.compile(r'[MmLlHhVvCcSsQqTtAaZz]|-?\d*\.?\d+(?:[eE][-+]?\d+)?')


def cubic(p0, p1, p2, p3, steps=BEZIER_STEPS):
    """Sample a cubic segment, so curve extrema are bounded without solving."""
    out = []
    for k in range(steps + 1):
        t = k / steps
        u = 1 - t
        out.append((
            u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
            u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
        ))
    return out


def quad(p0, p1, p2, steps=BEZIER_STEPS):
    out = []
    for k in range(steps + 1):
        t = k / steps
        u = 1 - t
        out.append((
            u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
            u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
        ))
    return out


def path_points(d: str) -> list[tuple[float, float]]:
    """Every point on a path, absolute, with curves flattened."""
    pts: list[tuple[float, float]] = []
    tokens = TOKEN.findall(d)
    x = y = sx = sy = 0.0
    prev_ctrl: tuple[float, float] | None = None
    cmd = None
    i = 0

    while i < len(tokens):
        t = tokens[i]
        if t.isalpha():
            cmd = t
            i += 1
            if cmd in 'Zz':
                x, y = sx, sy
                pts.append((x, y))
                cmd = None
            continue
        if cmd is None:
            i += 1
            continue

        rel = cmd.islower()
        c = cmd.upper()

        def take(n: int) -> list[float]:
            nonlocal i
            vals = [float(v) for v in tokens[i:i + n]]
            i += n
            return vals

        if c == 'M':
            dx, dy = take(2)
            x, y = (x + dx, y + dy) if rel else (dx, dy)
            sx, sy = x, y
            pts.append((x, y))
            prev_ctrl = None
            cmd = 'l' if rel else 'L'   # subsequent pairs are implicit lineto
        elif c == 'L':
            dx, dy = take(2)
            x, y = (x + dx, y + dy) if rel else (dx, dy)
            pts.append((x, y))
            prev_ctrl = None
        elif c == 'H':
            (dx,) = take(1)
            x = x + dx if rel else dx
            pts.append((x, y))
            prev_ctrl = None
        elif c == 'V':
            (dy,) = take(1)
            y = y + dy if rel else dy
            pts.append((x, y))
            prev_ctrl = None
        elif c == 'C':
            v = take(6)
            p1 = (x + v[0], y + v[1]) if rel else (v[0], v[1])
            p2 = (x + v[2], y + v[3]) if rel else (v[2], v[3])
            p3 = (x + v[4], y + v[5]) if rel else (v[4], v[5])
            pts += cubic((x, y), p1, p2, p3)
            prev_ctrl = p2
            x, y = p3
        elif c == 'S':
            v = take(4)
            p2 = (x + v[0], y + v[1]) if rel else (v[0], v[1])
            p3 = (x + v[2], y + v[3]) if rel else (v[2], v[3])
            p1 = (2 * x - prev_ctrl[0], 2 * y - prev_ctrl[1]) if prev_ctrl else (x, y)
            pts += cubic((x, y), p1, p2, p3)
            prev_ctrl = p2
            x, y = p3
        elif c == 'Q':
            v = take(4)
            p1 = (x + v[0], y + v[1]) if rel else (v[0], v[1])
            p2 = (x + v[2], y + v[3]) if rel else (v[2], v[3])
            pts += quad((x, y), p1, p2)
            prev_ctrl = p1
            x, y = p2
        elif c == 'T':
            v = take(2)
            p2 = (x + v[0], y + v[1]) if rel else (v[0], v[1])
            p1 = (2 * x - prev_ctrl[0], 2 * y - prev_ctrl[1]) if prev_ctrl else (x, y)
            pts += quad((x, y), p1, p2)
            prev_ctrl = p1
            x, y = p2
        elif c == 'A':
            # Endpoint only. These exports use arcs sparingly if at all, and an
            # arc's endpoints sit within the union of the surrounding geometry.
            v = take(7)
            x, y = (x + v[5], y + v[6]) if rel else (v[5], v[6])
            pts.append((x, y))
            prev_ctrl = None
        else:
            i += 1

    return pts


def artwork_box(svg: str) -> tuple[float, float, float, float] | None:
    pts: list[tuple[float, float]] = []
    for d in re.findall(r'\sd="([^"]+)"', svg):
        pts += path_points(d)
    # <rect> would count too, but these exports contain none.
    if not pts:
        return None
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)


def view_box(svg: str):
    m = re.search(r'viewBox="\s*([\d.-]+)\s+([\d.-]+)\s+([\d.]+)\s+([\d.]+)\s*"', svg)
    return tuple(float(g) for g in m.groups()) if m else None


def main() -> None:
    OUT.mkdir(exist_ok=True)
    boxes: dict[str, tuple[float, float, float, float]] = {}

    for source, dest, inherit in LOCKUPS:
        src = SOURCE / source
        if not src.exists():
            print(f'  ! {source} not found — skipped')
            continue

        svg = src.read_text()
        vb = view_box(svg)
        if not vb:
            print(f'  ! {dest} has no viewBox — copied unchanged')
            (OUT / dest).write_text(svg)
            continue
        vx, vy, vw, vh = vb

        if inherit and inherit in boxes:
            nx, ny, nw, nh = boxes[inherit]
            note = f'box shared with {inherit}'
        else:
            box = artwork_box(svg)
            if not box:
                print(f'  ! {dest} has no path data — copied unchanged')
                (OUT / dest).write_text(svg)
                continue
            x0, y0, x1, y1 = box
            bw, bh = x1 - x0, y1 - y0
            if bw / vw >= CROP_THRESHOLD and bh / vh >= CROP_THRESHOLD:
                (OUT / dest).write_text(svg)
                boxes[dest] = (vx, vy, vw, vh)
                print(f'  {dest:<32} already tight — copied as supplied')
                continue
            pad = max(bw, bh) * PAD_FRACTION
            nx, ny = x0 - pad, y0 - pad
            nw, nh = bw + pad * 2, bh + pad * 2
            note = f'was {vw:.0f}x{vh:.0f}, art filled {bw / vw * 100:.0f}%x{bh / vh * 100:.0f}%'

        new_vb = f'viewBox="{nx:.3f} {ny:.3f} {nw:.3f} {nh:.3f}"'
        m = re.search(r'viewBox="[^"]*"', svg)
        out = svg[:m.start()] + new_vb + svg[m.end():]
        out = re.sub(r'\s(?:width|height)="[\d.]+(?:px)?"', '', out, count=2)
        (OUT / dest).write_text(out)

        boxes[dest] = (nx, ny, nw, nh)
        print(f'  {dest:<32} -> {nw:7.2f}x{nh:<7.2f} ratio {nw / nh:6.3f}   {note}')

    print('\nRATIO map for src/components/Logo/Logo.tsx:')
    for name, key in [
        ('logo-primary.svg', 'primary'),
        ('logo-horizontal.svg', 'horizontal'),
        ('logo-wordmark-tagline.svg', "'wordmark-tagline'"),
        ('logo-wordmark.svg', 'wordmark'),
        ('logo-monogram.svg', 'monogram'),
        ('logo-ampersand.svg', 'ampersand'),
    ]:
        if name in boxes:
            _, _, w, h = boxes[name]
            print(f'  {key}: {w:.3f} / {h:.3f},')


if __name__ == '__main__':
    main()
