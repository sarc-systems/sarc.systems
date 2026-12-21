#!/usr/bin/env python3
"""Generate the Library root's miniature relationship-map preview.

Reads a Collection's BUILT JSON index (public/library/<id>/index.json — the
same data assets/js/library-map.js draws the live Map from) and writes
data/library/map_preview/<id>.json: a small, static, deterministic node/edge
layout that layouts/partials/library-map-preview.html renders as an inline
SVG over that Collection's solid Colorplan cover on /library/.

Only EXPLICIT editorial relationships become edges — creators[].ref and
related[].ref between two published members of the Collection, exactly the
edges the live Map draws. Nothing is inferred from subjects/tags; no node or
edge is invented. Isolated entries are kept as nodes (they are part of the
Map's real character).

Layout: a plain force-directed pass (pairwise repulsion, edge springs, weak
centering) seeded per node from a hash of its stable library.id — never
random — so the same graph always produces the same file. Positions are
rounded to integers in a 0..1000 square, so output is byte-identical across
runs and machines.

Usage:
  python3 scripts/generate-library-map-preview.py [--collection references]
      [--index public/library/references/index.json] [--check]

  --check   exit 1 (writing nothing) if the committed file is out of date
            relative to the index; used by `make check` as a warning.

`make library-map-preview` builds the site first, then runs this. No network
access, no third-party dependencies.
"""
import argparse
import hashlib
import json
import math
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIZE = 1000          # output coordinate square
PAD = 70             # inset so dots never touch the cover edge
ITERATIONS = 420


def seed_xy(node_id):
    h = hashlib.sha256(node_id.encode("utf-8")).digest()
    a = int.from_bytes(h[0:4], "big") / 2**32
    b = int.from_bytes(h[4:8], "big") / 2**32
    # Uniform in a disc, so the initial cloud has no square corners.
    r = math.sqrt(a)
    t = 2 * math.pi * b
    return r * math.cos(t), r * math.sin(t)


def build_graph(index):
    entries = index["entries"]
    ids = sorted(e["library_id"] for e in entries)
    present = set(ids)
    pairs = set()
    for e in entries:
        src = e["library_id"]
        refs = [c.get("ref") for c in e.get("creators") or []]
        refs += [r.get("ref") for r in e.get("related") or []]
        for ref in refs:
            if ref and ref in present and ref != src:
                pairs.add(tuple(sorted((src, ref))))
    return ids, sorted(pairs)


def layout(ids, pairs):
    n = len(ids)
    pos = {i: list(seed_xy(i)) for i in ids}
    deg = {i: 0 for i in ids}
    for a, b in pairs:
        deg[a] += 1
        deg[b] += 1
    k = 1.0 / math.sqrt(max(n, 1))          # ideal spacing in a unit disc
    temp = 0.12
    cool = temp / ITERATIONS
    for _ in range(ITERATIONS):
        disp = {i: [0.0, 0.0] for i in ids}
        for x in range(n):
            ia = ids[x]
            pa = pos[ia]
            for y in range(x + 1, n):
                ib = ids[y]
                pb = pos[ib]
                dx = pa[0] - pb[0]
                dy = pa[1] - pb[1]
                d2 = dx * dx + dy * dy + 1e-9
                f = (k * k) / d2              # repulsion / distance
                disp[ia][0] += dx * f
                disp[ia][1] += dy * f
                disp[ib][0] -= dx * f
                disp[ib][1] -= dy * f
        for a, b in pairs:
            pa, pb = pos[a], pos[b]
            dx = pa[0] - pb[0]
            dy = pa[1] - pb[1]
            d = math.sqrt(dx * dx + dy * dy) + 1e-9
            f = d / k                          # spring attraction
            disp[a][0] -= dx * f
            disp[a][1] -= dy * f
            disp[b][0] += dx * f
            disp[b][1] += dy * f
        for i in ids:
            p = pos[i]
            # Weak gravity keeps isolated entries orbiting the graph rather
            # than flying off to the corners.
            disp[i][0] -= p[0] * 0.9
            disp[i][1] -= p[1] * 0.9
            dx, dy = disp[i]
            d = math.sqrt(dx * dx + dy * dy) + 1e-9
            step = min(d, temp)
            p[0] += dx / d * step
            p[1] += dy / d * step
        temp = max(temp - cool, 0.002)
    # Fit to the output square, preserving aspect.
    xs = [p[0] for p in pos.values()]
    ys = [p[1] for p in pos.values()]
    span = max(max(xs) - min(xs), max(ys) - min(ys)) or 1.0
    cx = (max(xs) + min(xs)) / 2
    cy = (max(ys) + min(ys)) / 2
    scale = (SIZE - 2 * PAD) / span
    out = {}
    for i, p in pos.items():
        out[i] = (int(round(SIZE / 2 + (p[0] - cx) * scale)),
                  int(round(SIZE / 2 + (p[1] - cy) * scale)))
    return out, deg


def render(collection, index_path):
    with open(index_path, encoding="utf-8") as fh:
        index = json.load(fh)
    got = (index.get("collection") or {}).get("id")
    if got != collection:
        sys.exit(f"error: {index_path} is Collection {got!r}, expected {collection!r}")
    ids, pairs = build_graph(index)
    if not ids:
        sys.exit(f"error: {index_path} has no entries")
    xy, deg = layout(ids, pairs)
    order = {i: n for n, i in enumerate(ids)}
    fingerprint = hashlib.sha256(
        json.dumps([ids, pairs], separators=(",", ":")).encode("utf-8")).hexdigest()[:16]
    doc = {
        "_generated": "GENERATED by scripts/generate-library-map-preview.py "
                      "(make library-map-preview) - do not edit by hand.",
        "collection": collection,
        "source": f"/library/{collection}/index.json",
        "fingerprint": fingerprint,
        "size": SIZE,
        "node_count": len(ids),
        "edge_count": len(pairs),
        # [x, y, degree] in library.id order
        "nodes": [[xy[i][0], xy[i][1], deg[i]] for i in ids],
        # index pairs into nodes
        "edges": [[order[a], order[b]] for a, b in pairs],
    }
    return json.dumps(doc, indent=None, separators=(",", ":")) + "\n", fingerprint


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--collection", default="references")
    ap.add_argument("--index")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    index_path = args.index or os.path.join(ROOT, "public", "library", args.collection, "index.json")
    out_path = os.path.join(ROOT, "data", "library", "map_preview", f"{args.collection}.json")

    if args.check:
        # Cheap staleness test: compare graph fingerprints, skip the layout.
        with open(index_path, encoding="utf-8") as fh:
            ids, pairs = build_graph(json.load(fh))
        fp = hashlib.sha256(json.dumps([ids, pairs], separators=(",", ":")).encode("utf-8")).hexdigest()[:16]
        try:
            with open(out_path, encoding="utf-8") as fh:
                cur = json.load(fh).get("fingerprint")
        except FileNotFoundError:
            cur = None
        if cur != fp:
            print(f"map preview for {args.collection!r} is out of date "
                  f"({len(ids)} entries, {len(pairs)} relationships) - run: make library-map-preview")
            sys.exit(1)
        print(f"OK: map preview for {args.collection!r} matches the index")
        return

    text, fp = render(args.collection, index_path)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as fh:
        fh.write(text)
    doc = json.loads(text)
    print(f"wrote {os.path.relpath(out_path, ROOT)}: {doc['node_count']} entries, "
          f"{doc['edge_count']} relationships (fingerprint {fp})")


if __name__ == "__main__":
    main()
