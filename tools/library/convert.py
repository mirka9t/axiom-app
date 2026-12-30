# Convert a Project Gutenberg "-images.html" file into an AXIOM book.
# Output: {v, id, pg, title, author, sec:[html], toc:[[title, sec, block, depth]], notes:{id:html}, words}
# Every top-level element of a section string is one "block" (paginator unit).
import re, sys, json, os, io, base64, html as H, urllib.request, time
from bs4 import BeautifulSoup, NavigableString, Tag, Comment

MIRROR = "https://gutenberg.pglaf.org/cache/epub/%d/"
RAW = os.path.join(os.path.dirname(__file__), "raw")
IMGC = os.path.join(os.path.dirname(__file__), "imgcache")

def _is_grey(im):
    """True when an RGB picture has (almost) no colour."""
    sm = im.resize((min(im.width, 120), max(1, round(im.height * min(im.width, 120) / im.width))))
    for r, g, b in sm.getdata():
        if abs(r - g) > 12 or abs(g - b) > 12 or abs(r - b) > 12:
            return False
    return True

def fetch(url, path, tries=3):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return open(path, "rb").read()
    for t in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "axiom-library-builder/1.0"})
            data = urllib.request.urlopen(req, timeout=60).read()
            os.makedirs(os.path.dirname(path), exist_ok=True)
            open(path, "wb").write(data)
            time.sleep(0.4)
            return data
        except Exception as e:
            err = e
            time.sleep(2 + 3 * t)
    raise err

INLINE_KEEP = {"i", "b", "sup", "sub", "br", "span", "math", "small"}
RENAME = {"em": "i", "strong": "b", "cite": "i", "dfn": "i", "var": "i", "u": "i", "tt": "span", "code": "span", "abbr": "span", "big": "span", "font": "span", "ins": "span", "del": "span", "s": "span", "strike": "span", "q": "span", "bdi": "span", "label": "span", "acronym": "span"}
BLOCKS = {"p", "div", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "table", "ul", "ol", "dl", "pre", "hr", "figure", "section", "article", "header", "footer", "center", "address", "aside", "main", "nav", "img", "dd", "dt", "li", "body"}
MATH_TAGS = None

def is_caps(t):
    letters = [c for c in t if c.isalpha()]
    return len(letters) > 3 and all(not c.islower() for c in letters)

SMALL = {"a", "an", "and", "the", "of", "in", "on", "to", "for", "or", "at", "by", "with", "from", "as", "into"}
ROMAN = re.compile(r"^(?=[MDCLXVI])M*(C[MD]|D?C{0,3})(X[CL]|L?X{0,3})(I[XV]|V?I{0,3})[.:]?$")
def titlecase(t):
    out = []
    for i, w in enumerate(t.split(" ")):
        core = w.strip(".,;:!?—-()'\"“”‘’")
        if ROMAN.match(core.upper()) and core.upper() == core and len(core) > 0:
            out.append(w)
        elif i > 0 and w.lower() in SMALL:
            out.append(w.lower())
        else:
            lw = w.lower()
            # capitalise the first letter (after any opening punctuation)
            m = re.search(r"[a-zà-ÿ]", lw)
            out.append(lw[:m.start()] + lw[m.start()].upper() + lw[m.start() + 1:] if m else lw)
    return " ".join(out)

def latex_to_mathml(tex):
    import latex2mathml.converter as c
    disp = "inline"
    s = tex.strip()
    if s.startswith("\\[") and s.endswith("\\]"):
        disp = "block"; s = s[2:-2]
    elif s.startswith("\\(") and s.endswith("\\)"):
        s = s[2:-2]
    elif s.startswith("$$") and s.endswith("$$"):
        disp = "block"; s = s[2:-2]
    elif s.startswith("$") and s.endswith("$"):
        s = s[1:-1]
    s = s.replace("\\dfrac", "\\frac").replace("\\tfrac", "\\frac").replace("\\displaystyle", "").replace("\\textstyle", "")
    m = c.convert(s, display=disp)
    m = m.replace(' xmlns="http://www.w3.org/1998/Math/MathML"', "")
    m = re.sub(r"<mrow>(<m[ion][^>]*>[^<]*</m[ion]>)</mrow>", r"\1", m)
    return m, disp

class Conv:
    def __init__(self, pg, opts):
        self.pg = pg; self.o = opts
        self.notes = {}; self.fnmap = {}; self.imgs = 0; self.img_bytes = 0
        self.keep_img = opts.get("img", 0)
        self.max_img = opts.get("maxImg", 400)

    # ---------- images ----------
    def image(self, src, w=None, h=None):
        if not self.keep_img or self.imgs >= self.max_img:
            return None
        if not src or src.startswith("data:") or "cover" in src.lower():
            return None
        url = MIRROR % self.pg + src
        path = os.path.join(IMGC, str(self.pg), src.replace("/", "_"))
        try:
            data = fetch(url, path)
        except Exception as e:
            print("   ! image failed", src, e, file=sys.stderr); return None
        from PIL import Image
        if src.lower().endswith(".svg"):
            b64 = base64.b64encode(data).decode()
            self.imgs += 1; self.img_bytes += len(b64)
            return ("data:image/svg+xml;base64," + b64, w, h)
        try:
            im = Image.open(io.BytesIO(data))
            im.load()
        except Exception as e:
            print("   ! image unreadable", src, e, file=sys.stderr); return None
        if im.width < 40 or im.height < 20:
            return None
        maxw = self.o.get("imgW", 820)
        if im.width > maxw:
            im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
        few = im.mode in ("P", "1", "L", "LA")
        if im.mode in ("P", "LA", "1", "L") or (im.mode == "RGBA"):
            im = im.convert("RGBA") if "A" in im.mode or im.mode == "P" else im.convert("RGB")
        if im.mode == "RGBA" and im.getchannel("A").getextrema()[0] == 255:
            im = im.convert("RGB")
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=self.o.get("q", 70), method=6)
        best = buf.getvalue()
        if few:
            # line drawings and diagrams: lossless (in greyscale when there is no colour) is usually far smaller
            cand = im
            if im.mode == "RGB" and _is_grey(im):
                cand = im.convert("L")
            b2 = io.BytesIO()
            cand.save(b2, "WEBP", lossless=True, method=6)
            if len(b2.getvalue()) < len(best):
                best = b2.getvalue()
        b64 = base64.b64encode(best).decode()
        self.imgs += 1; self.img_bytes += len(b64)
        return ("data:image/webp;base64," + b64, im.width, im.height)

    # ---------- inline ----------
    def inline(self, node):
        """Return cleaned inline HTML for the children of node."""
        out = []
        for ch in node.children:
            out.append(self.inl(ch))
        s = "".join(out)
        s = re.sub(r"[ \t\r\n]+", " ", s)
        return s

    def inl(self, ch):
        if isinstance(ch, Comment):
            return ""
        if isinstance(ch, NavigableString):
            return H.escape(str(ch), quote=False)
        if not isinstance(ch, Tag):
            return ""
        n = ch.name
        cls = " ".join(ch.get("class", [])).lower()
        if n in ("script", "style"):
            return ""
        if "pagenum" in cls or "pageno" in cls or "linenum" in cls or "pgnum" in cls or cls == "page" or "tnote" in cls:
            return ""
        if n == "math":
            return self.mathml(ch)
        if n == "img":
            tex = ch.get("data-tex")
            if getattr(self, "in_h", False) and not tex:
                return ""
            if tex:
                try:
                    m, d = latex_to_mathml(tex)
                    return m
                except Exception as e:
                    return H.escape(ch.get("alt", ""))
            r = self.image(ch.get("src"), ch.get("width"), ch.get("height"))
            if r:
                return '<img class="il" src="%s" width="%s" height="%s" alt="%s">' % (r[0], r[1] or "", r[2] or "", H.escape(ch.get("alt", ""), quote=True))
            alt = (ch.get("alt", "") or "").strip()
            if not alt or alt.lower() in ("decorative", "image", "illustration", "[image]", "[illustration]"):
                return ""
            # a formula drawn as a small picture: keep its text (any length); a long description of a big picture is dropped
            cls_ = " ".join(ch.get("class") or [])
            return H.escape(alt) if len(alt) < 40 or re.search(r"math|sqrt|frac|tex|eq", cls_) else ""
        if n == "a":
            href = ch.get("href", "")
            txt = ch.get_text()
            if href.startswith("#") and not re.match(r"#(page|pg|p\d|Page|pag)", href) and ("fnanchor" in cls or "noteref" in cls or re.match(r"#(fn|foot|note|FNanchor|Footnote|FN|endnote|r?fnote)", href, re.I)):
                tid = href[1:]
                label = re.sub(r"[\[\]\s]", "", txt) or "*"
                if len(label) <= 4:
                    return '<sup class="fn" data-n="%s">%s</sup>' % (H.escape(tid, quote=True), H.escape(label))
            return self.inline(ch)
        if n == "sup" and ch.find("a") and len(ch.get_text(strip=True)) <= 5:
            a = ch.find("a")
            href = a.get("href", "")
            if href.startswith("#") and re.match(r"#(fn|foot|note|FNanchor|Footnote|FN|endnote|r?fnote)", href, re.I):
                return '<sup class="fn" data-n="%s">%s</sup>' % (H.escape(href[1:], quote=True), H.escape(re.sub(r"[\[\]\s]", "", a.get_text()) or "*"))
        n = RENAME.get(n, n)
        if n in BLOCKS:
            # block inside inline context (e.g. div in p) – flatten
            inner = self.inline(ch)
            return (" " + inner + " ") if inner.strip() else ""
        if n == "span":
            if "smcap" in cls or "small-caps" in cls or "smallcaps" in cls or "sc" == cls or "caps" in cls:
                return '<span class="sc">' + self.inline(ch) + "</span>"
            if "gesperrt" in cls or "spaced" in cls:
                return "<i>" + self.inline(ch) + "</i>"
            if "u" == cls or "under" in cls:
                return "<i>" + self.inline(ch) + "</i>"
            return self.inline(ch)
        if n == "br":
            return "<br>"
        if n in ("i", "b", "sup", "sub", "small"):
            inner = self.inline(ch)
            if not inner.strip():
                return inner
            return "<%s>%s</%s>" % (n, inner, n)
        return self.inline(ch)

    def mathml(self, el):
        # keep MathML, drop most attributes
        el = BeautifulSoup(str(el), "lxml").find("math")
        for t in el.find_all(True):
            for a in list(t.attrs):
                if a not in ("display", "mathvariant", "stretchy", "fence", "separator", "accent", "columnalign", "lspace", "rspace", "linethickness", "open", "close"):
                    del t.attrs[a]
        for a in list(el.attrs):
            if a != "display":
                del el.attrs[a]
        for t in el.find_all("annotation"):
            t.decompose()
        return str(el)

    # ---------- blocks ----------
    def walk(self, node, blocks, ctx=None):
        ctx = ctx or {}
        pend = []  # inline content collected directly under a container
        def flush():
            if pend:
                s = "".join(pend).strip()
                pend.clear()
                if re.sub(r"<[^>]+>|&nbsp;|\s", "", s):
                    blocks.append(("p", s, ctx.get("q", False), ""))
        for ch in list(node.children):
            if isinstance(ch, Comment):
                continue
            if isinstance(ch, NavigableString):
                if str(ch).strip():
                    pend.append(H.escape(str(ch), quote=False))
                continue
            if not isinstance(ch, Tag):
                continue
            n = ch.name
            cls = " ".join(ch.get("class", [])).lower()
            cid = ch.get("id", "")
            if n in ("script", "style", "head", "title", "meta", "link", "nav"):
                continue
            if "pagenum" in cls or "pageno" in cls or "pgnum" in cls or "tnote" in cls or "transnote" in cls or "pg-boilerplate" in cls or cid in ("pg-header", "pg-footer"):
                continue
            if n in ("h1", "h2", "h3", "h4", "h5", "h6"):
                flush()
                for cap in ch.find_all(class_=re.compile("caption|illus|figcenter", re.I)):
                    cap.decompose()
                self.in_h = True
                t = self.inline(ch).strip()
                self.in_h = False
                t = re.sub(r"^(\s*<br>\s*)+|(\s*<br>\s*)+$", "", t)
                t = re.sub(r"\s*<br>\s*", " ", t)
                plain = re.sub(r"<[^>]+>", "", t).strip()
                if not plain:
                    alts = " ".join((im.get("alt") or "").strip() for im in ch.find_all("img")).strip()
                    if alts and len(alts) < 120:
                        t = H.escape(alts, quote=False); plain = alts
                if plain:
                    blocks.append(("h", t, int(n[1]), cid))
                continue
            if n == "hr":
                flush()
                if not ("pb" in cls or "page" in cls or "chap" in cls):
                    blocks.append(("hr", "", 0, ""))
                continue
            if n == "img":
                flush()
                self.figure(ch, blocks, None)
                continue
            if n in ("figure",) or ("fig" in cls and n == "div") or "illus" in cls or "image" == cls:
                flush()
                img = ch.find("img")
                if img and not img.get("data-tex"):
                    cap = ch.find(["figcaption"]) or ch.find(class_=re.compile("caption", re.I))
                    capt = self.inline(cap).strip() if cap else ""
                    if not capt:
                        ps = [p for p in ch.find_all("p") if p.get_text(strip=True)]
                        if ps:
                            capt = self.inline(ps[0]).strip()
                    self.figure(img, blocks, capt)
                    continue
            if n == "table":
                flush()
                self.table(ch, blocks)
                continue
            if n in ("ul", "ol"):
                flush()
                k = 0
                for li in ch.find_all("li", recursive=False):
                    k += 1
                    sub = li.find(["ul", "ol", "p", "div"])
                    if sub and sub.name in ("p", "div") and li.find_all("p"):
                        inner = " ".join(self.inline(p) for p in li.find_all("p"))
                    else:
                        inner = self.inline(li)
                    if re.sub(r"<[^>]+>|\s", "", inner):
                        blocks.append(("li", inner.strip(), ctx.get("q", False), str(k) + "." if n == "ol" else "•"))
                continue
            if n == "dl":
                flush()
                for d in ch.find_all(["dt", "dd"], recursive=False):
                    inner = self.inline(d).strip()
                    if inner:
                        blocks.append(("p", ("<b>%s</b>" % inner) if d.name == "dt" else inner, True if d.name == "dd" else ctx.get("q", False), ""))
                continue
            if n == "pre":
                flush()
                txt = ch.get_text().replace("\r", "")
                lines = txt.split("\n")
                while lines and not lines[0].strip(): lines.pop(0)
                while lines and not lines[-1].strip(): lines.pop()
                if lines:
                    base = min(len(l) - len(l.lstrip(" ")) for l in lines if l.strip())
                    gap = False; first = True
                    for l in lines:
                        if not l.strip():
                            gap = True; continue
                        ind = (len(l) - len(l.lstrip(" ")) - base) // 2
                        blocks.append(("v", H.escape(l.strip(), quote=False), min(max(ind, 0), 8), "vs" if (gap or first) and not first else ("vs1" if first else "")))
                        gap = False; first = False
                continue
            if "poem" in cls or "poetry" in cls or "verse" in cls or "stanza" in cls or cls in ("lg", "linegroup") or "song" in cls:
                flush()
                self.poem(ch, blocks)
                continue
            if n == "blockquote":
                flush()
                self.walk(ch, blocks, dict(ctx, q=True))
                continue
            if n == "p":
                flush()
                inner = self.inline(ch).strip()
                if re.sub(r"<[^>]+>|&nbsp;|\s", "", inner) or "<img" in inner or "<math" in inner:
                    cl = ""
                    if "center" in cls or "titlepage" in cls or (ch.get("style", "").replace(" ", "").find("text-align:center") >= 0):
                        cl = "c"
                    elif "right" in cls or "sig" in cls:
                        cl = "r"
                    blocks.append(("p", inner, ctx.get("q", False), cl))
                if cid and cid in self.fnmap.values():
                    pass
                continue
            if n in BLOCKS or n in ("div", "section"):
                # generic container: does it contain block children?
                if ch.find(lambda t: isinstance(t, Tag) and t.name in BLOCKS and t.name not in ("br",), recursive=False) is None and n not in ("ul", "ol"):
                    # treat as paragraph
                    flush()
                    inner = self.inline(ch).strip()
                    if re.sub(r"<[^>]+>|&nbsp;|\s", "", inner):
                        cl = "c" if ("center" in cls or "title" in cls) else ""
                        blocks.append(("p", inner, ctx.get("q", False), cl))
                    continue
                flush()
                q = ctx.get("q", False) or ("blockquot" in cls or "quote" in cls or "letter" in cls)
                self.walk(ch, blocks, dict(ctx, q=q))
                continue
            # inline element at block level
            pend.append(self.inl(ch))
        flush()

    def figure(self, img, blocks, cap):
        if img.get("data-tex"):
            try:
                m, d = latex_to_mathml(img["data-tex"])
                blocks.append(("p", m, False, "m"))
            except Exception:
                pass
            return
        alt = (img.get("alt") or "").strip()
        if alt.lower() in ("decorative", "ornament") and not cap:
            return
        r = self.image(img.get("src"), img.get("width"), img.get("height"))
        if r:
            blocks.append(("fig", r, cap or "", alt))

    def table(self, t, blocks):
        rows = t.find_all("tr")
        links = t.find_all("a", href=re.compile("^#"))
        txt = t.get_text(" ", strip=True)
        ltxt = " ".join(a.get_text(" ", strip=True) for a in links)
        if len(links) >= 3 and len(ltxt) > 0.35 * max(1, len(txt)):
            return  # table of contents
        out = ["<table>"]
        for tr in rows:
            out.append("<tr>")
            for td in tr.find_all(["td", "th"], recursive=False):
                tag = "th" if td.name == "th" else "td"
                span = ""
                if td.get("colspan"): span += ' colspan="%s"' % td.get("colspan")
                if td.get("rowspan"): span += ' rowspan="%s"' % td.get("rowspan")
                al = ""
                st = (td.get("style", "") + " " + " ".join(td.get("class", []))).lower()
                if "right" in st or "tdr" in st: al = ' class="r"'
                elif "center" in st or "tdc" in st: al = ' class="c"'
                out.append("<%s%s%s>%s</%s>" % (tag, span, al, self.inline(td).strip(), tag))
            out.append("</tr>")
        out.append("</table>")
        s = "".join(out)
        if len(txt) < 2 and "<img" not in s and "<math" not in s:
            return
        blocks.append(("table", s, 0, ""))

    def poem(self, el, blocks):
        stanzas = el.find_all(class_=re.compile(r"stanza|^lg$|linegroup", re.I))
        if not stanzas:
            stanzas = [el]
        first_stanza = True
        for st in stanzas:
            lines = []
            # lines are span/div children or text separated by <br>
            kids = [k for k in st.children if isinstance(k, Tag) or (isinstance(k, NavigableString) and str(k).strip())]
            if any(isinstance(k, Tag) and k.name in ("span", "div", "p") for k in kids):
                for k in kids:
                    if isinstance(k, Tag) and k.name in ("span", "div", "p"):
                        if k.name == "div" and k.find(class_=re.compile("stanza")):
                            continue
                        kc = " ".join(k.get("class", []))
                        ind = re.search(r"\bi(\d+)\b|indent(\d+)", kc)
                        lvl = int(ind.group(1) or ind.group(2)) if ind else 0
                        t = self.inline(k).strip()
                        t = re.sub(r"^(<br>\s*)+|(\s*<br>)+$", "", t)
                        for part in re.split(r"\s*<br>\s*", t):
                            if re.sub(r"<[^>]+>|\s", "", part):
                                lines.append((part, lvl))
                    elif isinstance(k, Tag) and k.name == "br":
                        continue
                    else:
                        t = self.inl(k).strip()
                        if re.sub(r"<[^>]+>|\s", "", t):
                            lines.append((t, 0))
            else:
                t = self.inline(st).strip()
                for part in re.split(r"\s*<br>\s*", t):
                    if re.sub(r"<[^>]+>|\s", "", part):
                        lines.append((part, 0))
            for i, (ln, lvl) in enumerate(lines):
                blocks.append(("v", ln, min(lvl, 8), "vs" if (i == 0 and not first_stanza) else ""))
            if lines:
                first_stanza = False

def render(b):
    k = b[0]
    if k == "p":
        cls = []
        if b[2]: cls.append("q")
        if b[3]: cls.append(b[3])
        return "<p%s>%s</p>" % ((' class="%s"' % " ".join(cls)) if cls else "", b[1])
    if k == "li":
        return '<p class="li%s"><span class="lm">%s</span>%s</p>' % (" q" if b[2] else "", H.escape(b[3]), b[1])
    if k == "v":
        cls = "v" + ((" i%d" % b[2]) if b[2] else "") + ((" " + b[3]) if b[3] else "")
        return '<p class="%s">%s</p>' % (cls, b[1])
    if k == "h":
        lvl = 2 if b[2] <= 2 else 3
        return "<h%d>%s</h%d>" % (lvl, b[1], lvl)
    if k == "hr":
        return '<hr>'
    if k == "pre":
        return "<pre>%s</pre>" % b[1]
    if k == "table":
        return '<div class="tb">%s</div>' % b[1]
    if k == "fig":
        src, w, h = b[1]
        cap = ('<figcaption>%s</figcaption>' % b[2]) if b[2] else ""
        return '<figure><img src="%s" width="%s" height="%s" alt="%s">%s</figure>' % (src, w, h, H.escape(b[3] or re.sub(r"<[^>]+>", "", b[2] or ""), quote=True), cap)
    return ""

def plain(s):
    return H.unescape(re.sub(r"<[^>]+>", " ", s))

def convert(pg, slug, opts):
    path = os.path.join(RAW, "%d.html" % pg)
    data = fetch((MIRROR % pg) + "pg%d-images.html" % pg, path)
    soup = BeautifulSoup(data, "lxml")
    body = soup.body
    for sel in ["#pg-header", "#pg-footer", ".pg-boilerplate", "#pg-machine-header", "#pg-start-separator", "#pg-end-separator"]:
        for e in body.select(sel):
            e.decompose()
    # old-style boilerplate inside <pre>
    for pre in body.find_all("pre"):
        t = pre.get_text()
        if "Project Gutenberg" in t and ("START OF" in t or "END OF" in t or "License" in t):
            pre.decompose()
    # remove the book's own table of contents blocks
    for e in body.find_all(["p", "div", "ul", "ol", "dl"]):
        if e.decomposed if hasattr(e, "decomposed") else False:
            continue
        links = e.find_all("a", href=re.compile("^#"))
        if len(links) >= 4:
            txt = e.get_text(" ", strip=True); lt = " ".join(a.get_text(" ", strip=True) for a in links)
            if len(lt) > 0.5 * max(1, len(txt)) and not e.find_parent(class_=re.compile("footnote", re.I)):
                e.decompose()
    for e in body.find_all(class_=re.compile(r"^(toc|contents)$", re.I)):
        e.decompose()
    for sel in opts.get("drop", []):
        for e in body.select(sel):
            e.decompose()
    c = Conv(pg, opts)
    blocks = []
    c.walk(body, blocks)

    # ---- trim front/back matter by markers ----
    if opts.get("start"):
        rx = re.compile(opts["start"], re.I)
        for i, b in enumerate(blocks):
            if b[0] in ("h", "p") and rx.search(plain(b[1])):
                blocks = blocks[i:]; break
    if opts.get("end"):
        rx = re.compile(opts["end"], re.I)
        for i in range(len(blocks) - 1, -1, -1):
            b = blocks[i]
            if b[0] in ("h", "p") and rx.search(plain(b[1])):
                blocks = blocks[:i]; break
    # cut a stretch from one heading up to (not including) a later heading —
    # used to remove introductions or notes by people who died too recently
    for a, z in opts.get("cut", []):
        ra, rz = re.compile(a, re.I), re.compile(z, re.I)
        i = next((k for k, b in enumerate(blocks) if b[0] == "h" and ra.search(plain(b[1]).strip())), None)
        j = None if i is None else next((k for k in range(i + 1, len(blocks)) if blocks[k][0] == "h" and rz.search(plain(blocks[k][1]).strip())), None)
        if i is None or j is None:
            raise ValueError("cut not found: %r -> %r (%s)" % (a, z, "start" if i is None else "end"))
        print("   cut %d blocks: %s" % (j - i, plain(blocks[i][1])[:60]), file=sys.stderr)
        blocks = blocks[:i] + blocks[j:]
    # drop leading blocks before the first heading if they are only title-page lines
    first_h = next((i for i, b in enumerate(blocks) if b[0] == "h"), None)
    if first_h and not opts.get("keepFront"):
        front = blocks[:first_h]
        ftxt = sum(len(plain(b[1])) for b in front if b[0] in ("p", "v", "li"))
        if ftxt < opts.get("frontMin", 700):
            blocks = blocks[first_h:]
    # drop headings that only repeat the book title at the very start
    tl = re.sub(r"\W+", "", opts.get("title", "").lower())
    while blocks and blocks[0][0] == "h" and tl and re.sub(r"\W+", "", plain(blocks[0][1]).lower()) in (tl, "by" + re.sub(r"\W+", "", opts.get("author", "").lower())):
        blocks = blocks[1:]
    # headings: ALL CAPS -> Title Case
    nb = []
    for b in blocks:
        if b[0] == "h":
            t = b[1]
            if is_caps(plain(t)) and "<" not in t:
                t = titlecase(t)
            elif is_caps(plain(t)):
                t = re.sub(r">([^<]+)<", lambda m: ">" + (titlecase(m.group(1)) if is_caps(m.group(1)) else m.group(1)) + "<", ">" + t + "<")[1:-1]
            b = ("h", t, b[2], b[3])
        nb.append(b)
    blocks = nb
    # leading run of headings: drop title / author / contents headings
    au = re.sub(r"\W+", "", opts.get("author", "").lower())
    def junk_head(t):
        p = plain(t).strip(); pl = re.sub(r"\W+", "", p.lower())
        if re.match(r"^(by|translated|rendered|edited|with an? |illustrated|contents|table of contents|list of|illustrations|the project gutenberg)", p, re.I): return True
        if tl and (pl == tl or (len(pl) > 6 and (pl in tl or tl in pl))): return True
        if au and au in pl and len(pl) < len(au) + 12: return True
        return False
    i = 0
    while i < len(blocks):
        b = blocks[i]
        if b[0] != "h":
            break
        if junk_head(b[1]):
            blocks.pop(i); continue
        i += 1
    # small front matter left before the first heading after that cleanup
    first_h = next((i for i, b in enumerate(blocks) if b[0] == "h"), None)
    if first_h and not opts.get("keepFront"):
        ftxt = sum(len(plain(b[1])) for b in blocks[:first_h] if b[0] in ("p", "v", "li"))
        if ftxt < opts.get("frontMin", 700):
            blocks = blocks[first_h:]
    # drop whole sections such as "List of Illustrations", "Contents", "Index"
    DROP = re.compile(opts.get("dropHead", r"^(list of illustrations|illustrations|list of plates|list of figures|contents|table of contents|index|general index|index of names|transcriber.?s? notes?|footnotes?:?|advertisements?)\.?$"), re.I)
    nb = []; skipping = False; skip_lv = 0; skip_ix = False
    for b in blocks:
        if b[0] == "h":
            if DROP.match(plain(b[1]).strip()):
                skipping = True; skip_lv = b[2]; skip_ix = bool(re.match(r"^(general )?index", plain(b[1]).strip(), re.I)); continue
            # an index keeps its letter sub-headings; any other dropped section ends at the next heading
            if skipping and (b[2] <= skip_lv or not skip_ix):
                skipping = False
        elif skipping and not skip_ix and b[0] == "p" and len(plain(b[1])) > 280 and "<a " not in b[1]:
            skipping = False   # a real paragraph of prose: the list is over
        if not skipping:
            nb.append(b)
    blocks = nb
    # transcriber's notes / printer colophon at the end
    for i in range(len(blocks) - 1, max(-1, len(blocks) - 40), -1):
        b = blocks[i]
        if b[0] in ("p", "h") and re.match(r"^\s*transcriber.?s? notes?", plain(b[1]), re.I):
            blocks = blocks[:i]; break
    while blocks and blocks[-1][0] in ("p", "li") and len(plain(blocks[-1][1])) < 260 and re.search(r"\b(press|printed|printers|printing|bungay|chiswick|riverside|edinburgh:|london:|cover art|public domain|project gutenberg)\b", plain(blocks[-1][1]), re.I):
        blocks.pop()
    # remove empty trailing junk / consecutive hrs
    nb = []
    for b in blocks:
        if b[0] == "hr" and (not nb or nb[-1][0] in ("hr", "h")):
            continue
        nb.append(b)
    while nb and nb[-1][0] in ("hr",):
        nb.pop()
    blocks = nb

    # ---- sections ----
    lv = [b[2] for b in blocks if b[0] == "h"]
    split_max = opts.get("split", 3)
    minlv = min(lv) if lv else 2
    secs = []; cur = []; toc = []
    def push():
        if cur:
            secs.append(list(cur)); cur.clear()
    for b in blocks:
        if b[0] == "h" and b[2] <= split_max:
            # start a new section unless current section has no text yet
            has_text = any(x[0] in ("p", "v", "li", "fig", "table", "pre") for x in cur)
            if has_text:
                push()
        if b[0] == "h":
            toc.append([plain(b[1]).strip(), len(secs), len(cur), max(0, b[2] - minlv)])
        cur.append(b)
    push()
    # merge tiny sections into the following one
    MIN = opts.get("minSec", 1400)
    merged = []; tocmap = {}
    i = 0
    while i < len(secs):
        s = secs[i]; idxs = [i]
        while sum(len(plain(x[1])) if x[0] != "fig" else 400 for x in s) < MIN and i + 1 < len(secs):
            i += 1; s = s + secs[i]; idxs.append(i)
        off = 0
        for j in idxs:
            tocmap[j] = (len(merged), off); off += len(secs[j])
        merged.append(s); i += 1
    # split very large sections at paragraph boundaries
    MAXC = opts.get("maxSec", 90000)
    final = []; fmap = {}
    for si, s in enumerate(merged):
        parts = [[]]; size = 0
        for bi, b in enumerate(s):
            l = len(plain(b[1])) if b[0] != "fig" else 2000
            if size + l > MAXC and parts[-1] and b[0] in ("p", "h", "hr", "fig"):
                parts.append([]); size = 0
            fmap[(si, bi)] = (len(final) + len(parts) - 1, len(parts[-1]))
            parts[-1].append(b); size += l
        final.extend(parts)
    ntoc = []
    for t in toc:
        ms, moff = tocmap[t[1]]
        fs, fb = fmap[(ms, moff + t[2])]
        if t[0]:
            ntoc.append([t[0][:140], fs, fb, t[3]])
    # dedupe TOC depth: normalise so min depth is 0
    if ntoc:
        md = min(t[3] for t in ntoc)
        for t in ntoc: t[3] = min(2, t[3] - md)
    sec_html = ["".join(render(b) for b in s) for s in final]
    words = sum(len(plain(h).split()) for h in sec_html)
    out = {"v": 1, "id": slug, "pg": pg, "sec": sec_html, "toc": ntoc, "words": words}
    st = None
    if opts.get("startAt"):
        rx = re.compile(opts["startAt"], re.I)
        st = next((t for t in ntoc if rx.search(t[0])), None)
    if st is None:
        rx = re.compile(r"^(chapter|book|part|canto|act|letter|stave|section|lecture|essay|first|the first|scene)\b[ .:]*(1|i|one|first|the first)?\b", re.I)
        st = next((t for t in ntoc if re.match(r"^(chapter|book|part|canto|act|letter|stave|lecture)\s+(1|i|one|the first)\b\.?", t[0], re.I) or re.match(r"^(chapter|book) (the )?first\b", t[0], re.I)), None)
    if st and (st[1] > 0 or st[2] > 0):
        out["start"] = [st[1], st[2]]
    # footnotes: collect bodies by id (best effort)
    if "fn" in "".join(sec_html[:1]) or 'class="fn"' in "".join(sec_html):
        ids = set(re.findall(r'class="fn" data-n="([^"]+)"', "".join(sec_html)))
        notes = {}
        for tid in ids:
            tgt = soup.find(id=tid) or soup.find(attrs={"name": tid})
            if not tgt:
                continue
            box = tgt.find_parent(class_=re.compile("footnote|fnote|note", re.I)) or tgt.find_parent(["p", "div", "li", "td"]) or tgt
            if box.name in ("body", "html"):
                continue
            t = c.inline(box).strip()
            t = re.sub(r'<sup class="fn"[^>]*>[^<]*</sup>', "", t, count=1)
            t = re.sub(r"^\s*\[?[0-9A-Za-z*†‡§]{1,4}\]?\s*", "", t)
            if len(plain(t).strip()) > 1:
                notes[tid] = t[:4000]
        out["notes"] = notes
        # drop fn markers that have no note text
        for i in range(len(out["sec"])):
            out["sec"][i] = re.sub(r'<sup class="fn" data-n="([^"]+)">([^<]*)</sup>', lambda m: m.group(0) if m.group(1) in notes else "", out["sec"][i])
    out["stats"] = {"secs": len(sec_html), "toc": len(ntoc), "imgs": c.imgs, "imgKB": c.img_bytes // 1024}
    return out

if __name__ == "__main__":
    pg = int(sys.argv[1]); slug = sys.argv[2]
    opts = json.loads(sys.argv[3]) if len(sys.argv) > 3 else {}
    o = convert(pg, slug, opts)
    os.makedirs("out", exist_ok=True)
    s = json.dumps(o, ensure_ascii=False, separators=(",", ":"))
    open("out/%s.json" % slug, "w", encoding="utf-8").write(s)
    print(slug, "words", o["words"], o["stats"], "KB", len(s.encode()) // 1024)
