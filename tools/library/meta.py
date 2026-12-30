import re
from meta1 import M1
from meta2 import M2
from meta3 import M3
from meta4 import M4
CYR = re.compile(r"[Ѐ-ӿ]")
def uzfix(s):
    s = re.sub(r"([oOgG])[‘'`’ʼ]", lambda m: m.group(1) + "ʻ", s)
    s = re.sub(r"(?<![dD])[’'`‘](?=[a-zA-Z])", "ʼ", s)
    return s
def load():
    out = {}
    for blob in (M1, M2, M3, M4):
        for ln in blob.strip().split("\n"):
            f = ln.split("|")
            assert len(f) == 9, (len(f), ln[:80])
            slug, t, a, y, ru, uz, en, rub, uzb = [x.strip() for x in f]
            uz, uzb = uzfix(uz), uzfix(uzb)
            for x in (uz, uzb):
                assert not CYR.search(x), (slug, x)
            assert slug not in out, slug
            out[slug] = dict(t=t, a=a, y=y, ru=ru, uz=uz, en=en, rub=rub, uzb=uzb)
    return out
if __name__ == "__main__":
    from books import B
    m = load(); slugs = [b[0] for b in B]
    print(len(m), "meta;", "missing:", [s for s in slugs if s not in m], "extra:", [s for s in m if s not in slugs])
