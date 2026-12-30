# AXIOM Library — the book list.
# (slug, pg, category, opts)  ·  rule: public domain in the US and author died before 1956.
B = []
def add(cat, rows):
    for r in rows:
        slug, pg = r[0], r[1]
        o = r[2] if len(r) > 2 else {}
        B.append((slug, pg, cat, o))

IMG = {"img": 1}
KID = {"img": 1, "maxImg": 70, "imgW": 700, "q": 66}

add("novels", [
 ("pride-and-prejudice", 1342), ("emma", 158), ("sense-and-sensibility", 161), ("persuasion", 105),
 ("jane-eyre", 1260), ("wuthering-heights", 768), ("great-expectations", 1400), ("a-tale-of-two-cities", 98),
 ("oliver-twist", 730), ("david-copperfield", 766), ("a-christmas-carol", 46), ("moby-dick", 2701),
 ("the-scarlet-letter", 33), ("huckleberry-finn", 76), ("tom-sawyer", 74), ("frankenstein", 84),
 ("dracula", 345), ("the-picture-of-dorian-gray", 174), ("les-miserables", 135), ("notre-dame-de-paris", 2610),
 ("the-count-of-monte-cristo", 1184), ("the-three-musketeers", 1257), ("madame-bovary", 2413), ("don-quixote", 996),
 ("dubliners", 2814), ("a-portrait-of-the-artist", 4217), ("the-great-gatsby", 64317), ("mrs-dalloway", 71865),
 ("heart-of-darkness", 219), ("middlemarch", 145), ("tess-of-the-durbervilles", 110), ("gullivers-travels", 829),
 ("robinson-crusoe", 521), ("uncle-toms-cabin", 203), ("the-age-of-innocence", 541), ("candide", 19942),
 ("little-women", 514), ("vanity-fair", 599), ("the-awakening", 160), ("ethan-frome", 4517),
 ("the-turn-of-the-screw", 209), ("the-yellow-wallpaper", 1952),
])
add("russian", [
 ("crime-and-punishment", 2554), ("the-brothers-karamazov", 28054), ("notes-from-underground", 600), ("the-idiot", 2638),
 ("white-nights", 36034), ("war-and-peace", 2600), ("anna-karenina", 1399), ("fathers-and-sons", 47935),
 ("first-love", 56878), ("dead-souls", 1081, {"cut": [(r"^Introduction By John Cournos", r"^Preparer.s Note"), (r"^Introduction$", r"^Author.s Preface")]}), ("taras-bulba", 1197, {"cut": [(r"^Introduction by John Cournos", r"^Taras Bulba$")]}), ("the-inspector-general", 3735),
 ("a-hero-of-our-time", 913), ("pushkin-prose-tales", 55219), ("the-lady-with-the-dog", 13415), ("chekhov-plays", 7986, {"startAt": r"^On the High Road"}),
 ("mother", 3783),
])
add("adventure", [
 ("treasure-island", 120), ("jekyll-and-hyde", 43), ("adventures-of-sherlock-holmes", 1661), ("the-hound-of-the-baskervilles", 2852),
 ("a-study-in-scarlet", 244), ("the-lost-world", 139), ("the-time-machine", 35), ("the-war-of-the-worlds", 36),
 ("the-invisible-man", 5230), ("the-island-of-doctor-moreau", 159), ("twenty-thousand-leagues", 164), ("around-the-world-in-80-days", 103),
 ("journey-to-the-centre-of-the-earth", 18857), ("the-call-of-the-wild", 215), ("white-fang", 910), ("king-solomons-mines", 2166),
 ("the-thirty-nine-steps", 558), ("poe-tales", 2148), ("the-arabian-nights", 128),
])
add("young", [
 ("alice-in-wonderland", 11, KID), ("through-the-looking-glass", 12, KID), ("peter-pan", 16), ("the-wonderful-wizard-of-oz", 55),
 ("anne-of-green-gables", 45), ("the-secret-garden", 113), ("a-little-princess", 146), ("black-beauty", 271),
 ("the-jungle-book", 236), ("just-so-stories", 2781, KID), ("the-wind-in-the-willows", 289), ("the-railway-children", 1874),
 ("heidi", 1448), ("the-velveteen-rabbit", 11757, dict(KID, start=r"^\s*HERE was once")), ("the-happy-prince", 902),
 ("grimms-fairy-tales", 2591), ("andersens-fairy-tales", 1597), ("aesops-fables", 11339),
])
add("poetry", [
 ("hamlet", 1524), ("macbeth", 1533), ("romeo-and-juliet", 1513), ("othello", 1531), ("king-lear", 1532),
 ("a-midsummer-nights-dream", 1514), ("the-tempest", 1540), ("julius-caesar", 1522), ("shakespeares-sonnets", 1041),
 ("the-importance-of-being-earnest", 844), ("a-dolls-house", 2542), ("faust", 14591), ("the-odyssey", 1727),
 ("the-iliad", 2199), ("the-divine-comedy", 8800), ("paradise-lost", 26), ("beowulf", 16328),
 ("the-rubaiyat", 246), ("persian-literature", 10315), ("the-divan-of-hafiz", 74883), ("gitanjali", 7164),
 ("the-prophet", 58585), ("leaves-of-grass", 1322), ("emily-dickinson-poems", 12242), ("the-raven", 1065),
])
add("philosophy", [
 ("the-republic", 1497), ("apology", 1656), ("crito", 1657), ("phaedo", 1658), ("symposium", 1600),
 ("nicomachean-ethics", 8438), ("politics", 6762), ("poetics", 1974), ("meditations", 15877),
 ("enchiridion", 45109, {"cut": [(r"^Note on the Text", r"^The Enchiridion$")], "end": r"^The Library of Liberal Arts"}), ("seneca-morals", 56075), ("the-consolation-of-philosophy", 14328), ("utopia", 2130),
 ("the-prince", 1232), ("discourse-on-method", 59), ("ethics-spinoza", 3800), ("leviathan", 3207),
 ("second-treatise-of-government", 7370), ("an-enquiry-concerning-human-understanding", 9662, {"startAt": r"^Section 1\.?$"}), ("the-critique-of-pure-reason", 4280, {"startAt": r"^Preface to the First Edition"}),
 ("groundwork-metaphysic-of-morals", 5682), ("on-liberty", 34901), ("utilitarianism", 11224),
 ("beyond-good-and-evil", 4363), ("thus-spake-zarathustra", 1998, {"end": r"^Appendix\.?$", "startAt": r"^Zarathustra.s Prologue"}), ("pragmatism", 5116), ("walden", 205),
 ("emerson-essays", 2944), ("montaigne-essays", 3600), ("tao-te-ching", 216), ("the-analects", 3330),
 ("the-art-of-war", 44024), ("bhagavad-gita", 2388),
])
add("psychology", [
 ("principles-of-psychology-1", 57628), ("principles-of-psychology-2", 57634), ("talks-to-teachers", 16287),
 ("the-varieties-of-religious-experience", 621), ("the-interpretation-of-dreams", 66048), ("dream-psychology", 15489),
 ("introduction-to-psychoanalysis", 38219), ("psychopathology-of-everyday-life", 67332), ("the-crowd", 445),
 ("how-we-think", 37423), ("human-nature-and-conduct", 41386), ("the-expression-of-the-emotions", 1227, IMG),
 ("animal-intelligence", 69904, IMG), ("montessori-own-handbook", 29635, {"img": 1, "maxImg": 50}), ("psychology-and-industrial-efficiency", 15154),
 ("the-psychology-of-arithmetic", 39300, IMG),
])
add("biology", [
 ("on-the-origin-of-species", 1228, IMG), ("the-descent-of-man", 2300), ("the-voyage-of-the-beagle", 944),
 ("mans-place-in-nature", 2931, IMG), ("the-malay-archipelago", 2530), ("the-life-of-the-spider", 1887),
 ("the-life-of-the-fly", 3422), ("social-life-in-the-insect-world", 18350), ("the-formation-of-vegetable-mould", 2355, IMG),
 ("the-motion-of-the-heart", 67065, IMG), ("notes-on-nursing", 12439), ("mutual-aid", 4341), ("the-life-of-pasteur", 60956),
 ("the-outline-of-science", 20417, {"img": 1, "maxImg": 60}),
])
add("chemistry", [
 ("the-chemical-history-of-a-candle", 14474, IMG), ("elements-of-chemistry", 30775, IMG), ("the-sceptical-chymist", 22914),
 ("principles-of-chemistry-1", 51326, IMG), ("radio-active-substances", 60564, IMG),
 ("creative-chemistry", 17149, {"img": 1, "maxImg": 40}), ("history-of-chemistry-1", 55630),
])
add("physics", [
 
 ("opticks", 33504, IMG), ("newtons-principia", 76404, IMG), ("the-sidereal-messenger", 46036, IMG),
 ("the-foundations-of-science", 39713), ("the-forces-of-nature", 52293, IMG),
 ("the-story-of-the-heavens", 27378, {"img": 1, "maxImg": 50}), ("astronomy-for-amateurs", 25267, {"img": 1, "maxImg": 60}),
])
add("math", [
 ("calculus-made-easy", 33283, IMG), ("euclids-elements", 21076, IMG), ("first-lessons-in-geometry", 54300, IMG),
 ("projective-geometry", 17001, IMG), ("elements-of-arithmetic", 68662, IMG), ("flatland", 201, IMG),
 ("amusements-in-mathematics", 16713, {"img": 1, "maxImg": 600}), ("the-canterbury-puzzles", 27635, IMG), ("symbolic-logic", 28696, IMG),
 ("a-tangled-tale", 29042, IMG),
])
add("history", [
 ("the-histories-herodotus-1", 2707), ("the-peloponnesian-war", 7142), ("decline-and-fall-1", 731), ("plutarchs-lives-1", 14033),
 ("travels-of-marco-polo-1", 10636), ("travels-of-marco-polo-2", 12410, {"startAt": r"^The Book of Marco Polo"}), ("travels-in-central-asia", 41751),
 ("travels-into-bokhara-1", 58074), ("travels-into-bokhara-2", 64247, {"startAt": r"^Chapter XII\b"}), ("travels-into-bokhara-3", 66386),
 ("the-golden-bough", 3623),
])
add("society", [
 ("the-wealth-of-nations", 3300), ("the-communist-manifesto", 61), ("democracy-in-america-1", 815), ("the-federalist-papers", 1404),
 ("narrative-of-frederick-douglass", 23), ("up-from-slavery", 2376), ("a-vindication-of-the-rights-of-woman", 3420),
 ("the-subjection-of-women", 27083), ("common-sense", 147), ("the-economic-consequences-of-the-peace", 15776),
 ("the-theory-of-the-leisure-class", 833), ("an-essay-on-population", 4239),
])
add("life", [
 ("autobiography-of-benjamin-franklin", 20203), ("the-elements-of-style", 37134), ("the-art-of-public-speaking", 16317),
 ("how-to-live-on-24-hours-a-day", 2274), ("as-a-man-thinketh", 4507), ("self-help", 935),
])

if __name__ == "__main__":
    import collections
    c = collections.Counter(b[2] for b in B)
    print(len(B), dict(c))
    slugs = [b[0] for b in B]; assert len(set(slugs)) == len(slugs), "dup slug"
    pgs = [b[1] for b in B]; assert len(set(pgs)) == len(pgs), "dup pg"
