# Download every picture an illustrated book needs that is not cached yet (sequential, patient retries).
import os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from books import B
from convert import fetch, MIRROR, IMGC, RAW
miss = []
for slug, pg, cat, o in B:
    if not o.get("img"): continue
    p = os.path.join(RAW, "%d.html" % pg)
    if not os.path.exists(p): continue
    h = open(p, encoding="utf-8", errors="replace").read()
    for t in re.findall(r"<img[^>]*>", h):
        if "data-tex" in t: continue
        m = re.search(r'src="([^"]+)"', t)
        if not m: continue
        src = m.group(1)
        if src.startswith("data:") or "cover" in src.lower(): continue
        path = os.path.join(IMGC, str(pg), src.replace("/", "_"))
        if not (os.path.exists(path) and os.path.getsize(path) > 0):
            miss.append((slug, pg, src, path))
print("missing", len(miss), flush=True)
bad = []
for slug, pg, src, path in miss:
    try:
        fetch(MIRROR % pg + src, path, tries=5)
    except Exception as e:
        bad.append((slug, src, str(e)))
print("still missing", len(bad), flush=True)
for b in bad[:40]: print(" ", *b, flush=True)
