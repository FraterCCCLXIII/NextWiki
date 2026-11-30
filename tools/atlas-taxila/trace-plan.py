#!/usr/bin/env python3
"""
Trace the black wall linework of a scanned plan into polygons.

Written for Marshall's 1918 "A Guide to Taxila" plate XI (Plan of Sirkap's
palace), a public-domain survey plate. The plate's own scale bar gives the
pixel scale, so the output is in metres and keeps the plan's orientation.

    python3 tools/atlas-taxila/trace-plan.py plate.jpg out.json \
        --px-per-metre 15.03 --crop 140,650,1150,1810 --epsilon 1.1

The script prints the component count, the plan's extent in metres and writes
`<out>.png` next to the JSON so the trace can be compared with the scan.
"""

import argparse
import json
import math
import sys
from collections import deque

from PIL import Image, ImageFilter

DARK = 120


def binarize(img, threshold=DARK):
    g = img.convert("L")
    return g.point(lambda v: 255 if v < threshold else 0, mode="L")


def thin_strokes_gone(img, size=3):
    """Erode, so the plate's lettering drops out and only wall thickness stays."""
    return img.filter(ImageFilter.MinFilter(size))


def components(mask, min_area):
    w, h = mask.size
    px = mask.load()
    seen = bytearray(w * h)
    out = []
    for y in range(h):
        for x in range(w):
            i = y * w + x
            if seen[i] or px[x, y] == 0:
                continue
            q = deque([(x, y)])
            seen[i] = 1
            pts = []
            while q:
                cx, cy = q.popleft()
                pts.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        j = ny * w + nx
                        if not seen[j] and px[nx, ny] != 0:
                            seen[j] = 1
                            q.append((nx, ny))
            if len(pts) >= min_area:
                out.append(pts)
    return out


def boundary(mask, comp):
    """Outer contour of a component: Moore-neighbour walk, starting at its
    top-left pixel (guaranteed on the boundary)."""
    px = mask.load()
    w, h = mask.size
    start = min(comp, key=lambda p: (p[1], p[0]))
    dirs = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]
    contour = [start]
    prev_dir = 6  # came from above
    cur = start
    for _ in range(len(comp) * 8 + 8):
        found = False
        for k in range(8):
            d = (prev_dir + 6 + k) % 8
            nx, ny = cur[0] + dirs[d][0], cur[1] + dirs[d][1]
            if 0 <= nx < w and 0 <= ny < h and px[nx, ny] != 0:
                cur = (nx, ny)
                prev_dir = d
                contour.append(cur)
                found = True
                break
        if not found:
            break
        if cur == start and len(contour) > 2:
            break
    return contour


def rdp(points, eps):
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy)
    best, idx = -1.0, 0
    for i in range(1, len(points) - 1):
        px, py = points[i]
        if norm == 0:
            d = math.hypot(px - x1, py - y1)
        else:
            d = abs(dy * px - dx * py + x2 * y1 - y2 * x1) / norm
        if d > best:
            best, idx = d, i
    if best <= eps:
        return [points[0], points[-1]]
    left = rdp(points[: idx + 1], eps)
    right = rdp(points[idx:], eps)
    return left[:-1] + right


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("out")
    ap.add_argument("--px-per-metre", type=float, required=True)
    ap.add_argument("--crop", default=None, help="x0,y0,x1,y1 in pixels")
    ap.add_argument("--epsilon", type=float, default=1.1)
    ap.add_argument("--min-area", type=int, default=120)
    ap.add_argument("--erode", type=int, default=3)
    args = ap.parse_args()

    img = Image.open(args.image).convert("L")
    if args.crop:
        img = img.crop(tuple(int(v) for v in args.crop.split(",")))

    mask = thin_strokes_gone(binarize(img), args.erode)
    comps = components(mask, args.min_area)
    if not comps:
        sys.exit("no linework found - check --crop and --min-area")

    ppm = args.px_per_metre
    polys = []
    for comp in comps:
        pts = rdp(boundary(mask, comp), args.epsilon)
        if len(pts) < 3:
            continue
        polys.append(pts)

    xs = [p[0] for poly in polys for p in poly]
    ys = [p[1] for poly in polys for p in poly]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2

    out_polys = [
        [[round((x - cx) / ppm, 1), round((cy - y) / ppm, 1)] for x, y in poly]
        for poly in polys
    ]

    width = round((max(xs) - min(xs)) / ppm, 1)
    height = round((max(ys) - min(ys)) / ppm, 1)
    payload = {
        "source": "Marshall, A Guide to Taxila (Calcutta, 1918), plate XI, public domain",
        "pxPerMetre": ppm,
        "planMetres": {"width": width, "height": height},
        "polygons": out_polys,
    }
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, separators=(",", ":"))

    # sanity render: polygons filled back into an image, to compare with the scan
    from PIL import ImageDraw

    preview = Image.new("L", (max(xs) - min(xs) + 20, max(ys) - min(ys) + 20), 255)
    d = ImageDraw.Draw(preview)
    for poly in polys:
        d.polygon([(x - min(xs) + 10, y - min(ys) + 10) for x, y in poly], fill=0)
    preview.save(args.out.rsplit(".", 1)[0] + ".png")

    print(
        f"{len(out_polys)} polygons from {len(comps)} components; "
        f"plan {width} x {height} m at {ppm} px/m"
    )


if __name__ == "__main__":
    main()
