# The three far islands: Math (a Registan of numbers), Science (a living laboratory), Technology (a neural city)
import math, random
from kit import *
from scenery import boulder, crystals, fr, rdg
random.seed(33)
GOLD, TEAL, ROSE, SKY_, LIME, VIO, WHITE = (1, .62, .25), (.2, .95, .85), (1, .35, .65), (.35, .6, 1), (.55, 1, .45), (.65, .4, 1), (1, .95, .9)
def glow_box(b, x0, x1, y0, y1, z0, z1, c): b.box(x0, x1, y0, y1, z0, z1, mat='glow', col=c, bottom=True)
def orb(b, x, y, z, r, mat='glow', col=WHITE, n=16, m=10, sq=1.0):
    v = []; f = []
    for j in range(m + 1):
        t = math.pi * j / m
        for i in range(n): a = TAU * i / n; v.append((x + math.sin(t) * math.cos(a) * r, y + math.sin(t) * math.sin(a) * r, z + math.cos(t) * r * sq))
    for j in range(m):
        for i in range(n):
            i2 = (i + 1) % n; a, b1, c, d = j * n + i, j * n + i2, (j + 1) * n + i2, (j + 1) * n + i; f.append((a, d, c) if j == 0 else (a, d, b1) if j == m - 1 else (a, d, c, b1))
    b.add(mat, v, f, col=col, smooth=True)
def tube(b, pts, r, n=8, mat='stone', col=(1, 1, 1), r1=None, close=False):
    """pipe along points, with a frame carried from ring to ring so it never twists"""
    v = []; f = []; N = len(pts); P = [Vector(p) for p in pts]; s = None
    for k, p in enumerate(P):
        d = (P[(k + 1) % N if close else min(k + 1, N - 1)] - P[(k - 1) % N if close else max(k - 1, 0)]).normalized()
        if s is None: s = d.cross(Vector((0, 0, 1))); s = s if s.length > .05 else d.cross(Vector((0, 1, 0)))
        s = (s - d * s.dot(d)).normalized(); u = s.cross(d); rr = r if r1 is None else r + (r1 - r) * k / (N - 1)
        for i in range(n): a = TAU * i / n; q = p + (s * math.cos(a) + u * math.sin(a)) * rr; v.append(q[:])
    for k in range(N if close else N - 1):
        for i in range(n): i2 = (i + 1) % n; o, q = k * n, ((k + 1) % N) * n; f.append((o + i, q + i, q + i2, o + i2))
    if not close: f.append(tuple((N - 1) * n + i for i in range(n))[::-1])
    b.add(mat, v, f, col=col, smooth=True)
def girih(b, r, z, n=8, rings=3, col=(1.1, 1.05, 1.1)):
    """paved star court with glowing joints"""
    b.rings([(r * 1.03, z - .5), (r * 1.03, z - .06), (r, z)], n * 2, 0, col=col)
    for k in range(n):
        a = TAU * k / n
        with b.at(0, 0, z, a):
            for q in range(rings): rr = r * (.32 + .24 * q); w = r * .13; b.add('tile', [(0, -rr - w, .03), (w * .7, -rr, .03), (0, -rr + w, .03), (-w * .7, -rr, .03)], [(0, 1, 2, 3)], col=(1, 1, 1) if q % 2 else (1.8, 1.0, .8))
            glow_box(b, -.03, .03, -r * .97, -r * .18, .0, .035, (.55, .42, 1.0))

def minaret(b, x, y, h, r=.9, z=0, gal=2):
    with b.at(x, y, z):
        b.rings([(r * 1.35, 0), (r * 1.35, .8), (r * 1.1, 1.0), (r * 1.08, 1.2), (r * .74, h * .86), (r * .74, h * .87)], 16, 0, mat='brick', smooth=False, cap=False)
        for k in range(5): zz = 1.6 + (h * .86 - 2) * k / 5; q = r * (1.08 - .34 * (zz / (h * .86))); b.rings([(q + .02, zz), (q + .07, zz + .05), (q + .05, zz + .55), (q, zz + .6)], 16, 0, mat='tile', cap=False, col=(1, 1, 1) if k % 2 else (.75, .85, 1.3))
        for k in range(gal): zz = h * (.62 + .25 * k); b.rings([(r * .8, zz - .5), (r * 1.15, zz), (r * 1.2, zz + .14), (r * .8, zz + .16)], 16, 0, col=(1.1, 1.05, 1.05), cap=False)
        b.rings([(r * .62, h * .87), (r * .62, h * .95), (r * .78, h * .955)], 12, 0, mat='brick', cap=False)
        for k in range(6): a = TAU * k / 6; window(b, math.sin(a) * r * .61, -math.cos(a) * r * .61, h * .885, r * .34, h * .05, a, depth=.04, fr=.03, sill=False, seg=4)
        solid_dome(b, r * .74, r * 1.15, 14, 6, h * .955, mat='tile', ribs=8, onion=.16)

def pishtaq(b, w, h, d=1.6, iw=.52, tiles=True, z=0, lit=True):
    """Timurid portal: a framed iwan with tile bands (front at y=0)"""
    b.box(-w / 2, w / 2, 0, d, z, z + h, mat='brick'); b.box(-w / 2 - .15, w / 2 + .15, -.1, d + .1, z + h, z + h + .28, col=(1.1, 1.05, 1.1)); fw = w * .10
    for x0, x1 in ((-w / 2 + .12, -w / 2 + .12 + fw), (w / 2 - .12 - fw, w / 2 - .12)): b.box(x0, x1, -.10, .02, z + .5, z + h - .2, mat='tile'); [b.box(x0 + fw * .2, x1 - fw * .2, -.15, -.08, z + .9 + k * (h - 1.6) / 6, z + .9 + (k + .62) * (h - 1.6) / 6, mat='tile', col=(2.4, 1.5, .7) if k % 2 else (.8, .8, 1.5)) for k in range(6)]
    b.box(-w / 2 + .12 + fw * 1.2, w / 2 - .12 - fw * 1.2, -.12, .02, z + h - .2 - fw * 1.1, z + h - .2, mat='tile', col=(.8, .75, 1.6))
    for k in range(9): x = (-4 + k) * (w * .66 / 9); b.box(x - w * .022, x + w * .022, -.17, -.10, z + h - .2 - fw * .85, z + h - .2 - fw * .25, mat='white')
    W, H = w * iw, h * .74; o = arch(W + .7, H + .45, seg=14, point=.30); p = arch(W, H, seg=14, point=.30); b.band(p, o, -.16, .02, mat='tile', col=(1.5, 1.2, 1.0)); q = arch(W * .80, H * .90, seg=14, point=.30)
    # vaulted recess: reveal then glowing hall
    n = len(p); v = [(x, -.16, zz + z) for x, zz in p] + [(x, 1.25, zz + z) for x, zz in q]; b.add('tile', v, [(i + 1, i, n + i, n + i + 1) for i in range(n - 1)], col=(.62, .72, 1.15))
    if lit: b.add('portal', [(x, 1.22, zz + z) for x, zz in q], [tuple(range(n))[::-1]], uvs=[((x + W / 2) / W, zz / H) for x, zz in q])
    for s in (-1, 1):
        for k in range(2): 
            x = s * (W / 2 + (w / 2 - W / 2 - .12 - fw) * .5 + .05); a = arch((w - W) * .17, h * .22, seg=8, point=.3); a2 = arch((w - W) * .17 + .24, h * .22 + .16, seg=8, point=.3)
            with b.at(x, 0, z + .9 + k * h * .36): b.band(a, a2, -.12, .02, mat='tile'); b.add('window', [(px, -.03, pz) for px, pz in a], [tuple(range(len(a)))[::-1]], uvs=[(px / ((w - W) * .17) + .5, pz / (h * .22)) for px, pz in a], col=(random.random(), .5, 0))

def gur(b, x, y, r, z0, dr, ribs=28, col=(1, 1, 1)):
    """the ribbed turquoise dome of Samarkand on its tall drum"""
    with b.at(x, y, 0):
        b.rings([(r * 1.10, z0), (r * 1.10, z0 + .4), (r, z0 + .5), (r, z0 + dr - .5), (r * 1.07, z0 + dr - .3), (r * 1.10, z0 + dr)], 24, 0, mat='brick', cap=False)
        for k in range(3): zz = z0 + .9 + k * (dr - 1.6) / 3; b.rings([(r + .03, zz), (r + .06, zz + .08), (r + .06, zz + (dr - 1.6) / 3 - .3), (r + .03, zz + (dr - 1.6) / 3 - .22)], 24, 0, mat='tile', cap=False, col=[(1, 1, 1), (.75, .75, 1.6), (2.0, 1.4, .8)][k])
        for i in range(12): a = TAU * i / 12; window(b, math.sin(a) * r * 1.02, -math.cos(a) * r * 1.02, z0 + dr * .34, r * .16, dr * .36, a, depth=.09, fr=.06, sill=False, seg=5)
        m = 12; n = ribs * 4; v = []; f = []
        for j in range(m + 1):
            t = j / m; prof = [(0, 1.0), (.10, 1.09), (.22, 1.13), (.36, 1.08), (.52, .93), (.66, .73), (.80, .48), (.92, .20), (1, .02)]; k = 0
            while t > prof[k + 1][0] and k < len(prof) - 2: k += 1
            (t0, r0), (t1, r1) = prof[k], prof[k + 1]; q = (t - t0) / (t1 - t0); q = q * q * (3 - 2 * q); rr = (r0 + (r1 - r0) * q) * r
            for i in range(n): a = TAU * i / n; e = 1 + .055 * abs(math.sin(a * ribs / 2)) * min(1, (1 - t) * 4); v.append((math.cos(a) * rr * e, math.sin(a) * rr * e, z0 + dr + t * r * 1.62))
        for j in range(m):
            for i in range(n): i2 = (i + 1) % n; f.append((j * n + i, j * n + i2, (j + 1) * n + i2, (j + 1) * n + i))
        b.add('tile', v, f, smooth=True, col=col); zt = z0 + dr + r * 1.60; b.rings([(.10 * r, zt), (.14 * r, zt + .12 * r), (.05 * r, zt + .2 * r), (.10 * r, zt + .3 * r), (.02 * r, zt + .42 * r), (0, zt + .85 * r)], 10, 0, mat='gold')

def math_isle():
    b = B(); 
    with b.at(0, 0, -.55): rock_island(b, 27, 19, 30, seed=5, n=100, m=34, top_noise=.35)
    with b.at(0, -3.5, 0): girih(b, 11.5, .12, 8, 3)
    # madrasa
    with b.at(0, 6.2, 0):
        pishtaq(b, 10.5, 12.5, 2.2); 
        for s in (-1, 1):
            b.box(s * 9.2 - 4, s * 9.2 + 4, .8, 7.5, 0, 6.4, mat='brick'); b.box(s * 9.2 - 4.1, s * 9.2 + 4.1, .7, 7.6, 6.2, 6.5, col=(1.1, 1.05, 1.1)); b.box(s * 9.2 - 4.02, s * 9.2 + 4.02, .72, .82, 5.5, 6.1, mat='tile')
            for k in range(3):
                for q in range(2): 
                    with b.at(s * 9.2 - 2.6 + k * 2.6, .8, .5 + q * 2.7): a = arch(1.5, 2.1, seg=8, point=.3); b.band(a, arch(1.9, 2.35, seg=8, point=.3), -.14, .02, mat='tile'); b.add('window', [(px, -.03, pz) for px, pz in a], [tuple(range(len(a)))[::-1]], uvs=[(px / 1.5 + .5, pz / 2.1) for px, pz in a], col=(random.random(), .5, 0))
            minaret(b, s * 14.2, .9, 15.5, .95)
        b.box(-5, 5, 2.2, 11.5, 0, 8.0, mat='brick'); gur(b, 0, 6.6, 4.0, 8.0, 4.2)
        for s in (-1, 1): gur(b, s * 9.2, 4.2, 2.1, 6.4, 1.9, 16)
    # the Arena: a ring of arches (mental maths)
    with b.at(-15.2, -6.2, 0):
        for lv, (r, z0, h) in enumerate([(4.6, 0, 2.0), (4.35, 2.0, 1.7)]):
            b.rings([(r + .12, z0 + h - .2), (r + .2, z0 + h - .1), (r + .2, z0 + h), (r - .7, z0 + h), (r - .7, z0 + h - .3)], 20, 0, cap=False)
            for i in range(20):
                a = TAU * i / 20
                with b.at(math.sin(a) * r, -math.cos(a) * r, z0, a): b.box(-.2, .2, -.1, .7, 0, h - .1); 
                a2 = a + TAU / 40
                with b.at(math.sin(a2) * r * .99, -math.cos(a2) * r * .99, z0, a2): w = 2 * r * math.tan(TAU / 40) - .38; p = arch(w, h - .35, seg=6); b.band(p, arch(w + .3, h - .15, seg=6), -.06, .5, col=(1.05, 1, 1.05))
        b.rings([(3.7, .02), (3.7, .3), (3.1, .32), (3.1, .12), (.01, .12)], 24, 0, mat='tile', cap=False, col=(.8, .8, 1.5)); b.rings([(.7, .1), (.6, .8), (.8, .9), (.8, 1.0)], 12, 0); orb(b, 0, 0, 1.75, .62, col=GOLD)
    # the maze (reasoning)
    with b.at(15.4, -6.6, 0):
        b.rings([(4.9, -.2), (4.9, .12)], 28, 0, col=(1.05, 1, 1.1)); R = random.Random(4)
        for k, r in enumerate([4.5, 3.5, 2.5, 1.5]):
            n = 28; gap = {R.randrange(n), R.randrange(n)}
            for i in range(n):
                if i in gap or (i + 1) % n in gap: continue
                a0 = TAU * i / n; a = a0 + TAU / n / 2; w = r * TAU / n * .52
                with b.at(math.sin(a) * r, -math.cos(a) * r, .12, a): b.box(-w, w, -.13, .13, 0, .95, mat='leaf', col=(1, 1.15, 1.3)); b.box(-w, w, -.03, .03, .95, 1.0, mat='glow', col=(.5, .35, 1.0))
            for i in range(3): 
                a = TAU * (i / 3 + k * .17)
                with b.at(0, 0, .12, a): b.box(-.13, .13, -r, -r + 1, 0, .95, mat='leaf', col=(1, 1.15, 1.3))
        b.rings([(.7, .1), (.5, .5), (.42, 1.5), (.7, 1.6)], 8, 0); orb(b, 0, 0, 2.2, .5, col=VIO)
    # glass lab (concepts) and the surface plinth (graphs)
    with b.at(-8.6, -12.2, 0): drum(b, 2.5); lattice_dome(b, 2.45, 2.2, 18, 5, 1.9, rib=.04)
    with b.at(9.2, -12.4, 0):
        b.box(-2.7, 2.7, -2.7, 2.7, -.2, .5); b.box(-2.9, 2.9, -2.9, 2.9, -.2, .15); b.box(-2.72, 2.72, -2.72, 2.72, .38, .46, mat='gold'); 
        for sx in (-1, 1):
            for sy in (-1, 1): pinnacle(b, sx * 2.8, sy * 2.8, .1, .2, 1.3, 1.1, 8)
    # stairs down, lamps, stones
    for k in range(5): b.box(-2.6 - k * .1, 2.6 + k * .1, -15.4 - k * .55, -14.9 - k * .55, -2, -.12 - k * .22)
    for x, y in [(-5, -14), (5, -14), (-11.6, -1), (11.6, -1), (-6.4, 3.6), (6.4, 3.6)]: lamp(b, x, y)
    for i in range(14): a = TAU * i / 14 + .2; boulder(b, (math.cos(a) * 24.5, math.sin(a) * 17, -.2), (1.4, 1.2, 1.1), 60 + i, 14, 9, .5)
    crystals(b, -21, 3, 0, 6, 1.4, 3); crystals(b, 21.5, 2, 0, 7, 1.5, 9); crystals(b, 19, -1.4, 0, 4, .8, 12); crystals(b, -20, -1.6, 0, 4, .8, 14)
    return b
def drum(b, r, h=1.9, n=18):
    b.rings([(r * 1.12, 0), (r * 1.12, .3), (r, .4), (r, h - .3), (r * 1.08, h - .2), (r * 1.08, h)], n, 0)
    for i in range(n // 2): a = TAU * i / (n // 2); window(b, math.sin(a) * r * .99, -math.cos(a) * r * .99, .6, r * .3, h * .44, a, depth=.08, fr=.06, sill=False, seg=5)
def lamp(b, x, y, c=GOLD, z=0): 
    with b.at(x, y, z): b.rings([(.22, 0), (.22, .2), (.08, .3), (.07, 1.5), (.18, 1.6), (.18, 1.66)], 8, 0); orb(b, 0, 0, 1.9, .2, col=c, n=10, m=7)

def tree(b, x, y, h, r, seed=1, helix=False):
    R = random.Random(seed)
    with b.at(x, y, 0):
        for k in range(9):  # roots
            a = TAU * k / 9 + R.random() * .4; L = r * R.uniform(2.6, 4.2); tube(b, [(math.cos(a) * r * .5, math.sin(a) * r * .5, h * .10), (math.cos(a) * r * 1.2, math.sin(a) * r * 1.2, h * .035), (math.cos(a + .2) * L * .7, math.sin(a + .2) * L * .7, .1), (math.cos(a + .35) * L, math.sin(a + .35) * L, -.4)], r * .34, 7, 'dark', (2.0, 1.5, 1.7), r1=.05)
        for s in range(4):  # twisted trunk
            pts = []
            for k in range(15): t = k / 14; a = TAU * (s / 4) + t * 3.6; q = r * (.62 - .30 * t + .25 * t * t); pts.append((math.cos(a) * q, math.sin(a) * q, t * h * .62))
            tube(b, pts, r * .56, 9, 'dark', (2.2, 1.6, 1.9), r1=r * .28)
        br = []
        for k in range(13):
            a = TAU * k / 13 * 2.4 + R.random(); t0 = R.uniform(.42, .62); L = h * R.uniform(.30, .52); e = R.uniform(.15, .75); p0 = Vector((math.cos(a) * r * .3, math.sin(a) * r * .3, h * t0)); p3 = p0 + Vector((math.cos(a) * L * math.cos(e), math.sin(a) * L * math.cos(e), L * math.sin(e))); p1 = p0.lerp(p3, .4) + Vector((0, 0, -L * .08)); tube(b, [p0, p1, p0.lerp(p3, .75) + Vector((0, 0, L * .05)), p3], r * .26, 6, 'dark', (2.0, 1.5, 1.8), r1=.05); br.append(p3)
        br.append(Vector((0, 0, h * .78)))
        for i, p in enumerate(br):
            for q in range(3): 
                c = p + Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-.3, .9))) * h * .10; rr = h * R.uniform(.10, .17); boulder(b, c[:], (rr * 1.15, rr * 1.15, rr * .8), 200 + i * 5 + q + seed, 14, 9, .55, mat='leaf', col=(R.uniform(.85, 1.5), R.uniform(1.2, 1.9), R.uniform(1.0, 1.5)))
            for q in range(5): d = Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, .5))).normalized(); c = p + d * h * .17; orb(b, *c[:], h * .012, col=TEAL if q % 2 else (.8, 1, .5), n=6, m=5)

def science_isle():
    b = B(); 
    with b.at(0, 0, -.5): rock_island(b, 27, 19, 30, seed=15, n=100, m=34, top_noise=.7)
    tree(b, -1.5, 7.5, 21, 1.9, 3)                                              # Biology: the tree of life
    # Chemistry: the alchemy tower
    with b.at(-15.8, 1.2, 0):
        b.rings([(3.2, 0), (3.2, .5), (2.8, .7), (2.35, 6.4), (2.9, 7.2), (3.1, 7.4), (3.1, 7.8), (2.5, 7.9), (2.4, 10.4), (2.9, 11.0), (2.9, 11.3)], 14, 0, cap=False); b.rings([(3.25, 11.3), (2.3, 13.0), (1.0, 16.0), (.35, 18.2), (0, 19.6)], 14, 0, mat='roof', cap=False); b.rings([(0, 19.4), (.18, 19.8), (0, 20.3)], 6, 0, mat='gold')
        for f in range(3):
            for i in range(7): a = TAU * i / 7 + f * .3; rr = [2.72, 2.52, 2.42][f]; window(b, math.sin(a) * rr, -math.cos(a) * rr, [1.4, 4.0, 8.5][f], .7, 1.5, a, seg=5)
        for (x, y, z, r, c) in [(3.4, -2.6, 1.7, 1.35, (.2, 1, .7)), (-3.2, -3.0, 1.35, 1.05, (1, .35, .7)), (.4, -4.3, 1.05, .8, (.4, .6, 1))]:  # great flasks
            b.rings([(r * .95, 0), (r * .8, .25), (r * .5, .32)], 12, 0, mat='metal'); 
            with b.at(x, y, 0): b.rings([(r * .75, 0), (r * .62, z - r * .82)], 10, 0, mat='gold', cap=False); orb(b, 0, 0, z, r, 'liquid', c, 20, 14); b.rings([(r * .30, z + r * .92), (r * .24, z + r * 1.3), (r * .22, z + r * 1.9), (r * .34, z + r * 2.0)], 12, 0, mat='metal', cap=False)
            tube(b, [(x, y, z + r * 1.95), (x * .95, y * .95, z + r * 2.6), (x * .8, y * .8, z + r * 3.0), (x * .55, y * .55, z + r * 3.0)], .09, 7, 'gold')
        tube(b, [(-2.5, -.6, 9.4), (-4.3, -1, 9.6), (-4.6, -1.1, 8.4), (-4.4, -1.4, 7.0)], .16, 8, 'gold'); orb(b, -4.4, -1.4, 6.2, .8, 'liquid', (1, .7, .2), 16, 10)
    # Physics: the quantum forge, a domed hall that carries the atom (its rings turn live)
    with b.at(15.6, 1.5, 0):
        b.rings([(5.0, 0), (5.0, .5), (4.6, .7), (4.6, 1.0), (4.1, 1.1), (4.1, 4.0), (4.5, 4.3), (4.5, 4.7)], 20, 0); solid_dome(b, 4.1, 3.0, 24, 8, 4.7, mat='roof', ribs=12, finial=False); b.rings([(1.2, 7.3), (1.2, 7.9), (.8, 8.1), (.8, 8.5), (1.1, 8.7)], 12, 0, mat='metal')
        for i in range(10): a = TAU * i / 10; window(b, math.sin(a) * 4.06, -math.cos(a) * 4.06, 1.5, 1.0, 2.0, a, seg=6)
        for i in range(5):
            a = TAU * (i + .5) / 5 + .3; x, y = math.sin(a) * 6.3, -math.cos(a) * 6.3
            with b.at(x, y, 0): b.rings([(.6, 0), (.6, .4), (.34, .6), (.30, 4.4)], 8, 0, mat='metal'); [b.rings([(.36, 1.0 + k * .55), (.50, 1.1 + k * .55), (.36, 1.2 + k * .55)], 10, 0, mat='gold', cap=False) for k in range(6)]; orb(b, 0, 0, 4.75, .45, col=SKY_, n=12, m=8)
    # Psychology: the lotus of the mind on a pond
    with b.at(-7.8, -9.8, 0):
        b.rings([(5.0, -.3), (5.0, .22), (4.6, .3), (4.55, .12)], 32, 0, cap=False); b.add('liquid', [(math.cos(TAU * i / 32) * 4.6, math.sin(TAU * i / 32) * 4.6, .13) for i in range(32)], [tuple(range(32))], col=(.10, .22, .5))
        for lay, (n, L, w, e, z) in enumerate([(10, 3.1, 1.15, .32, .3), (9, 2.6, 1.0, .80, .45), (7, 2.0, .85, 1.18, .55)]):
            for i in range(n):
                a = TAU * (i + .5 * lay) / n; v = []; f = []
                for j in range(7):
                    t = j / 6; ww = w * math.sin(math.pi * min(1, t * .86 + .08)) ** .8; rr = .35 + L * math.cos(e) * t; zz = z + L * math.sin(e) * t + .5 * t * t * (1 if lay else .4)
                    for s in (-1, 0, 1): v.append((s * ww * .5, -rr, zz + (.16 * ww if s else 0)))
                for j in range(6): o = j * 3; f += [(o + 3, o + 4, o + 1, o), (o + 4, o + 5, o + 2, o + 1)]
                with b.at(0, 0, 0, a): b.add('petal', v, f, smooth=True, col=[(1.0, .45, .80), (.95, .55, 1.0), (.80, .60, 1.0)][lay])
        orb(b, 0, 0, 2.2, .85, col=(1, .75, .95), n=18, m=12)
        for k in range(6): a = 2.2 + k * .16; b.rings([(.5, .1), (.5, .3)], 9, 0) if False else None
    # Biochemistry: helix columns and the hex greenhouse
    with b.at(8.6, -10.2, 0):
        b.rings([(4.3, -.2), (4.3, .35), (4.0, .45)], 6, math.pi / 6, col=(1.1, 1.05, 1.15)); lattice_dome(b, 3.4, 3.2, 12, 4, .45, rib=.07, lantern=False)
        for s in (0, 1):
            pts = [(math.cos(t * 9 + s * math.pi) * .95, math.sin(t * 9 + s * math.pi) * .95, 3.4 + t * 7.2) for t in [k / 44 for k in range(45)]]; tube(b, pts, .15, 7, 'white', (1.0, .7, 1.1) if s else (.7, .9, 1.2))
        for k in range(17): t = k / 16.5 + .02; c, s = math.cos(t * 9), math.sin(t * 9); z = 3.4 + t * 7.2; tube(b, [(c * .95, s * .95, z), (0, 0, z)], .07, 6, 'glow', [ROSE, LIME, SKY_, GOLD][k % 4]); tube(b, [(0, 0, z), (-c * .95, -s * .95, z)], .07, 6, 'glow', [TEAL, GOLD, ROSE, VIO][k % 4])
        for i in range(6): a = TAU * i / 6; lamp(b, math.sin(a) * 4.0, -math.cos(a) * 4.0, TEAL, .4)
    # path, mushrooms, stones
    for k in range(13): t = k / 12; x = math.sin(t * 4.2) * 2.2; y = -15.5 + t * 17; boulder(b, (x, y, -.12), (.95, .75, .34), 80 + k, 12, 7, .3, flat=.2, mat='stone')
    R = random.Random(2)
    for i in range(30):
        a = R.random() * TAU; rr = R.uniform(.5, .92); x, y = math.cos(a) * 25 * rr, math.sin(a) * 17 * rr
        if min(math.hypot(x + 15.8, y - 1.2), math.hypot(x - 15.6, y - 1.5), math.hypot(x + 7.8, y + 9.8), math.hypot(x - 8.6, y + 10.2)) < 6.4 or math.hypot(x + 1.5, y - 7.5) < 4: continue
        h = R.uniform(.5, 1.6)
        with b.at(x, y, -.1): b.rings([(h * .12, 0), (h * .09, h)], 7, 0, mat='white', cap=False); b.rings([(h * .12, h * .92), (h * .42, h * .98), (h * .36, h * 1.16), (h * .18, h * 1.3), (0, h * 1.34)], 10, 0, mat='glow', col=[TEAL, ROSE, VIO][i % 3], smooth=True)
    for i in range(12): a = TAU * i / 12 + .1; boulder(b, (math.cos(a) * 24.5, math.sin(a) * 17, -.3), (1.6, 1.4, 1.3), 90 + i, 14, 9, .5)
    crystals(b, 21.5, -6, 0, 7, 1.7, 3); crystals(b, -21, -5.4, 0, 6, 1.5, 9)
    return b

def tech_isle():
    b = B(); R = random.Random(9)
    with b.at(0, 0, -1.4): rock_island(b, 25, 17.5, 30, seed=25, n=96, m=34, top_noise=.3)
    def hexa(x, y, r, z0, z1, mat='dark', col=(1.6, 1.4, 1.8), edge=None):
        with b.at(x, y, 0):
            b.rings([(r * .96, z0), (r, z0 + .1), (r, z1 - .08), (r * .94, z1)], 6, 0, mat=mat, col=col)
            if edge: b.rings([(r * 1.004, z1 - .16), (r * 1.012, z1 - .13), (r * 1.004, z1 - .10)], 6, 0, mat='glow', col=edge, cap=False)
    s3 = math.sqrt(3); r = 2.15
    for q in range(-7, 8):
        for p in range(-7, 8):
            x = r * 1.5 * q; y = r * s3 * (p + q / 2); e = (x / 25) ** 2 + (y / 17.5) ** 2
            if e > 1.02: continue
            h = -.1 + R.random() * .22 - max(0, e - .7) * 2.2; hexa(x, y, r * .97, -2.6, h, edge=[(.25, .55, 1), (.75, .3, 1), (.15, .9, 1)][R.randrange(3)] if R.random() < .62 else None)
    def tower(x, y, r, h, n=6, c=(.3, .7, 1), top=True, tw=0):
        with b.at(x, y, 0, R.random()):
            b.rings([(r * 1.12, -.2), (r * 1.12, .5), (r, .6), (r * .96, h * .72), (r * .72, h * .76), (r * .70, h * .95), (r * .5, h)], n, 0, mat='dark', col=(1.5, 1.35, 2.0)); w = 2 * r * math.sin(math.pi / n)
            for i in range(n):
                a = TAU * (i + .5) / n; d = r * math.cos(math.pi / n)
                with b.at(math.cos(a) * d * .985, math.sin(a) * d * .985, 0, a + math.pi / 2):
                    for k in range(int(h * .66 / .62)):
                        if R.random() < .20: continue
                        zz = .95 + k * .62; ww = w * R.choice([.30, .62, .62, .46]); x0 = R.uniform(-w * .36, w * .36 - ww) if ww < w * .6 else -ww / 2; b.add('window', [(x0, -.05, zz), (x0 + ww, -.05, zz), (x0 + ww, -.05, zz + .3), (x0, -.05, zz + .3)], [(0, 1, 2, 3)], uvs=[(0, .5), (1, .5), (1, .7), (0, .7)], col=(R.random(), R.random(), 0))
                    b.box(-.035, .035, -.09, 0, .6, h * .74, mat='glow', col=c) if i % 2 == 0 else None
            if top: b.rings([(r * .10, h), (r * .06, h * 1.18), (0, h * 1.32)], 5, 0, mat='metal', cap=False); orb(b, 0, 0, h * 1.33, .14, col=ROSE, n=8, m=6)
    # skyline behind the core
    for x, y, r_, h, n in [(-6.6, 9.4, 1.7, 14.5, 6), (6.2, 10, 1.9, 17.5, 8), (-11.4, 7.4, 1.4, 11, 6), (11.4, 7.6, 1.5, 12.5, 6), (0, 12.2, 2.1, 21.5, 8), (-3.4, 12.8, 1.2, 16, 6), (3.6, 13, 1.1, 14.6, 6), (15.6, 4.6, 1.15, 8.6, 6), (-15.8, 4.2, 1.2, 9.2, 8), (8.9, 12.4, 1.0, 10, 6), (-9, 12, 1.1, 10.6, 6)]: tower(x, y, r_, h, n, [(.25, .6, 1), (1, .3, .8), (.5, .4, 1)][R.randrange(3)])
    # the core plinth (the AI sphere floats above it, live)
    with b.at(0, 1.6, 0):
        b.rings([(5.2, 0), (5.2, .4), (4.7, .5), (4.7, .8), (3.8, .9), (3.8, 1.3), (3.0, 1.4), (2.0, 2.3), (1.7, 2.6)], 24, 0, mat='metal'); b.rings([(4.72, .55), (4.78, .6), (4.72, .7)], 24, 0, mat='glow', col=(.4, .6, 1), cap=False); b.rings([(3.02, 1.42), (3.0, 1.5), (2.9, 1.5)], 24, 0, mat='glow', col=(1, .4, .85), cap=False)
        for i in range(4):
            a = TAU * (i + .5) / 4
            with b.at(0, 0, 0, a): tube(b, [(0, -4.9, .6), (0, -6.0, 2.8), (0, -5.9, 5.2), (0, -4.6, 7.3), (0, -3.5, 8.2)], .42, 8, 'metal', (1.1, 1.1, 1.3), r1=.12); tube(b, [(0, -5.3, .8), (0, -6.38, 2.8), (0, -6.25, 5.2), (0, -4.85, 7.5), (0, -3.6, 8.36)], .06, 5, 'glow', (.5, .7, 1)); orb(b, 0, -3.4, 8.25, .24, col=(1, .5, .9), n=10, m=7)
    # Python: the coiled code tower
    with b.at(-14.2, -5.4, 0):
        b.rings([(2.5, 0), (2.5, .5), (2.2, .6)], 8, 0, mat='metal'); b.rings([(.9, .5), (.75, 8.6), (.95, 8.8), (.95, 9.1)], 8, 0, mat='dark', col=(1.7, 1.5, 2.2))
        for s, c in ((0, (.25, .55, 1)), (1, (1, .78, .2))): tube(b, [(math.cos(t * 13 + s * math.pi) * (1.75 - .6 * t), math.sin(t * 13 + s * math.pi) * (1.75 - .6 * t), .8 + t * 7.9) for t in [k / 60 for k in range(61)]], .30, 8, 'metal', (.9, 1.1, 1.6) if not s else (1.7, 1.4, .8), r1=.18); tube(b, [(math.cos(t * 13 + s * math.pi) * (2.06 - .6 * t), math.sin(t * 13 + s * math.pi) * (2.06 - .6 * t), .8 + t * 7.9) for t in [k / 60 for k in range(61)]], .05, 5, 'glow', c)
        for k in range(5): b.box(-1.5 + k * .1, -1.1 + k * .2 + R.random(), -2.6, -2.5, 1.0 + k * .3, 1.12 + k * .3, mat='glow', col=[TEAL, GOLD, ROSE, SKY_, LIME][k])
        orb(b, 0, 0, 9.9, .7, col=(.45, .7, 1))
    # Digital safety: the keep under its shield
    with b.at(14.4, -5.0, 0):
        b.rings([(3.4, -.1), (3.4, .4), (3.1, .5)], 6, 0, mat='metal'); b.box(-1.7, 1.7, -1.5, 1.7, .4, 3.4, mat='dark', col=(1.7, 1.5, 2.1)); crenels(b, -1.7, 1.7, -1.6, 3.4, .4, .4, .3, .25)
        for sx in (-1, 1):
            for sy in (-1, 1): b.rings([(.62, .4), (.55, 4.4), (.72, 4.6), (.72, 5.0)], 8, 0) if False else None; pinnacle(b, sx * 1.75, sy * 1.6 + .1, .4, .5, 3.9, 1.5, 8, wins=4)
        a = arch(1.15, 1.9, seg=8); b.add('portal', [(x, -1.56, z + .45) for x, z in a], [tuple(range(len(a)))[::-1]], uvs=[(x / 1.15 + .5, z / 1.9) for x, z in a]); b.band(a, arch(1.6, 2.15, seg=8), -1.66, -1.5, mat='metal') if False else None
        for i in range(6): a = TAU * i / 6; lamp(b, math.cos(a) * 3.0, math.sin(a) * 3.0, TEAL, .4)
    # Axi's lab: the glass studio, and data pylons
    with b.at(7.2, -10.4, 0): b.rings([(2.9, -.1), (2.9, .45), (2.6, .55)], 20, 0, mat='metal'); b.rings([(2.62, .47), (2.68, .5), (2.62, .55)], 20, 0, mat='glow', col=(1, .45, .8), cap=False); lattice_dome(b, 2.4, 2.1, 16, 5, .55, rib=.035, lantern=False); orb(b, 0, 0, 1.6, .55, col=(1, .6, .85))
    for x, y in [(-7.6, -10.6), (-4.2, -12.6), (0, -13.4), (3.8, -13.0), (-10.8, -9.6)]: hexa(x, y, .34, -.2, 1.5 + R.random(), 'metal', (1, 1, 1.2)); orb(b, x, y, 2.9 + R.random() * .4, .22, col=[SKY_, ROSE, TEAL][R.randrange(3)], n=10, m=7)
    for k in range(9): glow_box(b, -.05, .05, -13 + k * 1.3, -12.3 + k * 1.3, .14, .18, (.5, .5, 1))
    crystals(b, 20.5, -1, -.4, 6, 1.6, 3); crystals(b, -21, -.5, -.4, 6, 1.5, 7)
    return b

_S = [((-.84, .24, -.44), 2.2, .22), ((.62, -.5, -.35), .7, .3)]
LIGHT = {'math_isle': dict(sky=.36, suns=_S, points=[('G', (0, 3.5, 4), 800, 1), ('G', (0, -5, 3), 160, 1.5), ('B', (0, 13, 24), 1500, 2), ('B', (-12, -14, 9), 420, 2)], warm=dict(window=6, portal=15, glow=5, dome=1), beam=dict(crystal=10)),
 'science_isle': dict(sky=.36, suns=_S, points=[('B', (15.6, 1.5, 11.5), 1700, 1.5), ('G', (-1.5, 5, 13), 900, 4), ('G', (-7.8, -9.8, 4), 260, 1)], warm=dict(window=6, glow=7, liquid=2.6, petal=.8, dome=1.2), beam=dict(crystal=10)),
 'tech_isle': dict(sky=.34, suns=_S, points=[('B', (0, 1.6, 5.6), 2600, 1.6), ('G', (0, -10, 5), 260, 3)], warm=dict(window=5, glow=6, portal=10, dome=1.2), beam=dict(crystal=9))}
