# Writes js/axl-cat.js from books.py + meta + built.json + the PG catalogue (translators).
import os, sys, json, csv, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from books import B
from meta import load
M = load()
HERE = os.path.dirname(os.path.abspath(__file__))
built = json.load(open(os.path.join(HERE, "built.json")))
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
OUT = os.path.join(ROOT, "js", "axl-cat.js")
BOOKS = os.path.join(ROOT, "books")
pgc = {}
CAT = os.path.join(HERE, "pg_catalog.csv")
if not os.path.exists(CAT):  # Project Gutenberg's own catalogue (about 20 MB), used for translator/illustrator names
    import urllib.request
    req = urllib.request.Request("https://www.gutenberg.org/cache/epub/feeds/pg_catalog.csv", headers={"User-Agent": "axiom-library-builder/1.0"})
    open(CAT, "wb").write(urllib.request.urlopen(req, timeout=120).read())
with open(CAT, encoding="utf-8") as f:
    for r in csv.DictReader(f): pgc[r["Text#"]] = r
def people(pg, role):
    a = pgc.get(str(pg), {}).get("Authors", "")
    out = []
    for p in a.split(";"):
        p = p.strip()
        if "[" + role + "]" not in p: continue
        p = re.sub(r"\s*\[.*?\]", "", p); p = re.sub(r",\s*-?\d{3,4}\??-?\d{0,4}\??\s*$", "", p)
        p = re.sub(r"\s*\(.*?\)", "", p)
        if "," in p:
            last, first = p.split(",", 1); first = re.sub(r",.*", "", first).strip()
            p = (first + " " + last).strip()
        out.append(p)
    return ", ".join(out)
CATS = [
 ("novels", "Great novels", "Великие романы", "Buyuk romanlar", 18),
 ("russian", "Russian classics", "Русская классика", "Rus klassikasi", 352),
 ("adventure", "Adventure & mystery", "Приключения и детективы", "Sarguzasht va detektiv", 200),
 ("young", "Children & young readers", "Детям и юношеству", "Bolalar va oʻsmirlar uchun", 140),
 ("poetry", "Poetry & drama", "Поэзия и драма", "Sheʼriyat va drama", 300),
 ("philosophy", "Philosophy", "Философия", "Falsafa", 262),
 ("psychology", "Psychology", "Психология", "Psixologiya", 285),
 ("biology", "Biology & nature", "Биология и природа", "Biologiya va tabiat", 150),
 ("chemistry", "Chemistry", "Химия", "Kimyo", 172),
 ("physics", "Physics & astronomy", "Физика и астрономия", "Fizika va astronomiya", 222),
 ("math", "Mathematics & logic", "Математика и логика", "Matematika va mantiq", 238),
 ("history", "History & travel", "История и путешествия", "Tarix va sayohatlar", 32),
 ("society", "Society & economics", "Общество и экономика", "Jamiyat va iqtisod", 4),
 ("life", "Life & skills", "Жизнь и навыки", "Hayot va koʻnikmalar", 48),
]
COLS = [
 ("silk", "Central Asia & the Silk Road", "Средняя Азия и Шёлковый путь", "Oʻrta Osiyo va Buyuk ipak yoʻli",
  "Travellers who crossed our region, and the Persian poets loved from Bukhara to Shiraz.",
  "Путешественники, пересекавшие наш край, и персидские поэты, которых любят от Бухары до Шираза.",
  "Yurtimizni kesib oʻtgan sayyohlar va Buxorodan Sherozgacha sevilgan fors shoirlari.", 32,
  ["travels-in-central-asia", "travels-into-bokhara-1", "travels-into-bokhara-2", "travels-into-bokhara-3", "travels-of-marco-polo-1", "travels-of-marco-polo-2", "persian-literature", "the-rubaiyat", "the-divan-of-hafiz", "the-arabian-nights"]),
 ("science", "Science that changed the world", "Наука, изменившая мир", "Dunyoni oʻzgartirgan fan",
  "Read the discoveries in the discoverers' own words.", "Великие открытия словами самих первооткрывателей.", "Buyuk kashfiyotlar kashfiyotchilarning oʻz soʻzlari bilan.", 205,
  ["the-sidereal-messenger", "the-motion-of-the-heart", "the-sceptical-chymist", "newtons-principia", "opticks", "elements-of-chemistry", "on-the-origin-of-species", "the-chemical-history-of-a-candle", "principles-of-chemistry-1", "radio-active-substances", "relativity", "space-time-and-gravitation"]),
 ("english", "Great for English learners", "Для изучающих английский", "Ingliz tilini oʻrganuvchilar uchun",
  "Clear language, gripping stories and not too long. Good IELTS reading practice.", "Ясный язык, захватывающий сюжет и небольшой объём. Хорошая практика чтения для IELTS.", "Tushunarli til, qiziqarli syujet va uncha katta boʻlmagan hajm. IELTS reading uchun yaxshi mashq.", 160,
  ["the-happy-prince", "a-christmas-carol", "alice-in-wonderland", "the-time-machine", "jekyll-and-hyde", "a-study-in-scarlet", "the-call-of-the-wild", "around-the-world-in-80-days", "peter-pan", "adventures-of-sherlock-holmes", "the-elements-of-style", "how-to-live-on-24-hours-a-day"]),
 ("calm", "A calm, clear mind", "Ясный и спокойный ум", "Sokin va tiniq aql",
  "Ancient advice on worry, anger and what really matters.", "Древние советы о тревоге, гневе и о том, что действительно важно.", "Tashvish, gʻazab va haqiqatan muhim narsalar haqida qadimiy maslahatlar.", 262,
  ["meditations", "enchiridion", "seneca-morals", "the-consolation-of-philosophy", "tao-te-ching", "the-analects", "the-prophet", "as-a-man-thinketh", "walden"]),
 ("mind", "Inside the human mind", "Внутри человеческого разума", "Inson ongi ichida",
  "The books that founded psychology, from William James to Freud.", "Книги, с которых началась психология, — от Уильяма Джеймса до Фрейда.", "Psixologiyaga asos solgan kitoblar — Uilyam Jeymsdan Freydgacha.", 285,
  ["principles-of-psychology-1", "talks-to-teachers", "the-interpretation-of-dreams", "psychopathology-of-everyday-life", "the-crowd", "how-we-think", "the-expression-of-the-emotions", "notes-from-underground"]),
]
books = []
missing = []
for slug, pg, cat, o in B:
    st = built.get(slug)
    if not st or "err" in st or st.get("words", 0) < 800 or not os.path.exists(os.path.join(BOOKS, slug + ".json.gz")):
        missing.append(slug); continue
    m = M[slug]
    e = {"id": slug, "pg": pg, "c": cat, "t": m["t"], "a": m["a"], "y": m["y"], "w": st["words"], "kb": round(st["gz"] / 1024)}
    if st.get("imgs"): e["img"] = st["imgs"]
    tr = people(pg, "Translator")
    if tr: e["tr"] = tr
    il = people(pg, "Illustrator")
    if il: e["il"] = il
    e["ru"] = m["ru"]; e["uz"] = m["uz"]; e["bl"] = [m["en"], m["rub"], m["uzb"]]
    books.append(e)
ids = {b["id"] for b in books}
cats = [{"id": c[0], "n": {"en": c[1], "ru": c[2], "uz": c[3]}, "h": c[4]} for c in CATS]
cols = [{"id": c[0], "n": {"en": c[1], "ru": c[2], "uz": c[3]}, "d": {"en": c[4], "ru": c[5], "uz": c[6]}, "h": c[7], "b": [x for x in c[8] if x in ids]} for c in COLS]
js = ("/* AXIOM Library catalogue — generated by the library build (do not edit by hand).\n"
      "   %d complete public-domain books from Project Gutenberg (gutenberg.org).\n"
      "   Rule: public domain in the US, and every author and translator died before 1956.\n"
      "   Fields: id, pg (Gutenberg eBook #), c (shelf), t/a/y (title, author, year), w (words),\n"
      "   kb (download size), img (pictures), tr/il (translator, illustrator), ru/uz (titles), bl (EN/RU/UZ blurbs). */\n" % len(books))
js += "(function(){var A=window.AXL=window.AXL||{};\nA.cats=" + json.dumps(cats, ensure_ascii=False, separators=(",", ":")) + ";\n"
js += "A.cols=" + json.dumps(cols, ensure_ascii=False, separators=(",", ":")) + ";\nA.books=[\n"
js += ",\n".join(json.dumps(b, ensure_ascii=False, separators=(",", ":")) for b in books) + "];\n})();\n"
open(OUT, "w", encoding="utf-8").write(js)
print(len(books), "books in catalogue;", len(js) // 1024, "KB; missing:", len(missing), missing[:60])
