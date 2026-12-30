# Build every AXIOM Library book: PG HTML -> books/<slug>.json.gz (+ built.json stats)
import os, sys, json, gzip, time, traceback
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from books import B
from meta import load
from convert import convert, RAW
OUT = os.path.join(os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")), "books")
STATS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "built.json")
META = load()

def one(row):
    slug, pg, cat, opts = row
    dst = os.path.join(OUT, slug + ".json.gz")
    o = dict(opts); m = META[slug]
    o.setdefault("title", m["t"]); o.setdefault("author", m["a"])
    t0 = time.time()
    try:
        r = convert(pg, slug, o)
    except Exception as e:
        return slug, {"err": repr(e), "tb": traceback.format_exc()[-600:]}
    s = json.dumps(r, ensure_ascii=False, separators=(",", ":")).encode()
    gz = gzip.compress(s, 9, mtime=0)
    open(dst, "wb").write(gz)
    st = dict(r["stats"]); st.update(words=r["words"], raw=len(s), gz=len(gz), start=r.get("start"), sec=round(time.time() - t0, 1),
              toc0=[t[0] for t in r["toc"][:4]], notes=len(r.get("notes", {})))
    return slug, st

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    want = set(sys.argv[1:])
    force = "--force" in want; want.discard("--force")
    done = json.load(open(STATS)) if os.path.exists(STATS) else {}
    rows = []
    for b in B:
        if want and b[0] not in want: continue
        if not os.path.exists(os.path.join(RAW, "%d.html" % b[1])): continue
        if not want and not force and b[0] in done and "err" not in done[b[0]] and os.path.exists(os.path.join(OUT, b[0] + ".json.gz")): continue
        rows.append(b)
    print("building", len(rows), flush=True)
    with Pool(6) as p:
        for slug, st in p.imap_unordered(one, rows):
            done[slug] = st
            if "err" in st: print("ERR", slug, st["err"], flush=True)
            else: print("%-42s %7d w %4d KB gz  sec %3d  img %3d  %4.0fs" % (slug, st["words"], st["gz"] // 1024, st["secs"], st["imgs"], st["sec"]), flush=True)
            json.dump(done, open(STATS, "w"), ensure_ascii=False, indent=0)
    tot = sum(v.get("gz", 0) for v in done.values())
    print("TOTAL", len(done), "books", tot // 1024 // 1024, "MB", flush=True)
