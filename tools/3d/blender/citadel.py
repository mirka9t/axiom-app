import math, random, sys
from kit import *
random.seed(7)

def facade_arch(b):
    """the great gate: nested arches, glowing portal, emblem tympanum"""
    W, H = 11.4, 14.6
    # main gable body
    outer = arch(W, H, spring=8.6, seg=22); poly = [(x, z) for x, z in outer][::-1]
    b.extrude(poly, -8.2, -2.5, col=(1, 1, 1))
    # nested archivolts, each one further forward
    prev = arch(W, H, spring=8.6, seg=22)
    for i, (d, y, c) in enumerate([(0.0, -8.75, 1.0), (.62, -8.45, .93), (1.12, -8.95, 1.03), (1.62, -8.6, .9)]):
        a = arch(W - 2 * d, H - d, spring=8.6, seg=22); q = arch(W - 2 * d - .8, H - d - .4, spring=8.6, seg=22)
        b.band(q, a, y, -8.1, col=(c, c, c))
    # inner recess panel (tympanum ground)
    p = arch(W - 4.2, H - 2.1, spring=8.6, seg=22); b.add('stone', [(x, -8.3, z) for x, z in p], [tuple(range(len(p)))[::-1]], col=(.82, .82, .9))
    # tracery ribs in the tympanum
    for k in range(-3, 4):
        x = k * .92; z1 = 8.6 + math.sqrt(max(0, 1 - (x / 3.6) ** 2)) * 3.7
        b.box(x - .05, x + .05, -8.42, -8.28, 8.9, z1, col=(.9, .9, .95))
    b.rings([(1.72, 0), (1.9, .12), (2.05, .12), (2.05, 0)], 28, 0, cap=False) if False else None
    # emblem ring (stone) around the glowing A
    n = 32; ri, ro, cz = 1.62, 1.86, 10.75; v = []; f = []
    for i in range(n):
        a = TAU * i / n
        for r, y in ((ri, -8.62), (ro, -8.62), (ri, -8.25), (ro, -8.25)): v.append((math.cos(a) * r, y, cz + math.sin(a) * r))
    for i in range(n):
        j = (i + 1) % n; o, q = i * 4, j * 4
        f += [(o, o + 1, q + 1, q), (o + 1, o + 3, q + 3, q + 1), (o + 2, o, q, q + 2)]
    b.add('metal', v, f)
    # portal: nested frames then light
    PW, PH = 4.9, 7.9
    for d, y, c in [(1.25, -9.05, 1), (.86, -8.8, .94), (.46, -9.0, 1.02), (.12, -8.7, .9)]:
        a = arch(PW + 2 * d, PH + d, spring=5.0, seg=20); q = arch(PW + 2 * d - .62, PH + d - .31, spring=5.0, seg=20); b.band(q, a, y, -8.2, col=(c, c, c))
    p = arch(PW - .1, PH - .05, spring=5.0, seg=20)
    b.add('portal', [(x, -8.4, z) for x, z in p], [tuple(range(len(p)))[::-1]], uvs=[((x + PW / 2) / PW, z / PH) for x, z in p])
    # portal tracery (dark ribs in front of the light)
    for x in (-1.25, 0, 1.25):
        zt = 5.0 + math.sqrt(max(0, 1 - (x / 2.45) ** 2)) * 2.8; b.box(x - .06, x + .06, -8.62, -8.42, 2.6, zt, col=(.95, .9, .85))
    b.box(-2.4, 2.4, -8.62, -8.42, 2.55, 2.72, col=(.95, .9, .85)); b.box(-2.4, 2.4, -8.62, -8.42, 4.95, 5.1, col=(.95, .9, .85))
    # side piers with blind arches and lamps
    for s in (-1, 1):
        b.box(s * 4.9 - .55, s * 4.9 + .55, -9.35, -8.2, 0, 9.2); b.box(s * 4.9 - .7, s * 4.9 + .7, -9.5, -8.2, 0, 1.1); b.box(s * 4.9 - .68, s * 4.9 + .68, -9.48, -8.2, 8.9, 9.35)
        window(b, s * 4.9, -9.36, 3.2, .5, 3.6, 0, depth=.1, fr=.08); window(b, s * 4.9, -9.36, 1.5, .34, .9, 0, depth=.1, fr=.06)
        pinnacle(b, s * 4.9, -8.75, 9.3, .42, 2.2, 3.4, 8)
        pinnacle(b, s * 6.55, -8.0, 0, 1.12, 14.2, 6.4, 8, wins=8)
        for k in range(3): window(b, s * 6.55, -8.0 - 1.02, 3 + k * 3.4, .42, 1.5, 0, depth=.1, fr=.07)
        pinnacle(b, s * 7.9, -7.0, 0, .62, 10.4, 4.6, 8)
    # crest on the gable
    pinnacle(b, 0, -8.2, 14.45, .4, 1.6, 3.4, 8)
    for k in range(1, 9):
        a = math.pi * k / 9
        if abs(a - math.pi / 2) < .12: continue
        x, z = math.cos(a) * (W / 2 + .05), 8.6 + math.sin(a) * 6.05; pinnacle(b, x, -8.2, z - .1, .15, .5, 1.0, 6, tip=False, band=False)

def drum(b, r, z0, z1, n=16, floors=2, win_w=None, col=(1, 1, 1), wh=.62, pil=True, skip_back=True):
    b.rings([(r * 1.05, z0), (r * 1.05, z0 + .5), (r, z0 + .62), (r, z1 - .5), (r * 1.06, z1 - .32), (r * 1.09, z1)], n, math.pi / n, col=col)
    fh = (z1 - z0 - 1.2) / floors; w = win_w or 2 * r * math.tan(math.pi / n) * .56
    for f in range(floors):
        zb = z0 + .85 + f * fh
        if f: b.rings([(r * 1.0, zb - .34), (r * 1.045, zb - .26), (r * 1.045, zb - .14), (r, zb - .06)], n, math.pi / n, cap=False, col=col)
        for i in range(n):
            a = TAU * i / n
            window(b, math.sin(a) * r * math.cos(math.pi / n), -math.cos(a) * r * math.cos(math.pi / n), zb, w, fh * wh, a, depth=.13, fr=.09, seg=6)
    if pil:
        for i in range(n):
            a = TAU * (i + .5) / n
            with b.at(math.sin(a) * r, -math.cos(a) * r, 0, a): b.box(-.11, .11, -.16, .1, z0, z1 - .3, col=col)

def rotunda(b, x, y, r, z0, z1, floors, n=16, dome_h=.92, pins=8):
    with b.at(x, y, 0):
        drum(b, r, z0, z1, n, floors)
        b.rings([(r * 1.12, z1), (r * 1.12, z1 + .22), (r * .99, z1 + .24)], n, math.pi / n, cap=False)
        for i in range(pins):
            a = TAU * (i + .5) / pins; pinnacle(b, math.sin(a) * r * 1.08, -math.cos(a) * r * 1.08, z1 - .1, .2, .9, 1.5, 6, band=False)
        b.rings([(r * .97, z1 + .2), (r * .97, z1 + .85), (r * 1.0, z1 + .95)], 24, 0, cap=False)
        lattice_dome(b, r * .95, r * dome_h, 24, 6, z1 + .92, rib=.055 * r / 3.5)

def block(b, x0, x1, y0, y1, z0, z1, nx, floors, sides=True, pin=.34, col=(1, 1, 1), roof=True, corner_h=1.6, cren=True, buttress=True, ww=.55, rear=False):
    b.box(x0, x1, y0, y1, z0, z1, col=col); b.box(x0 - .18, x1 + .18, y0 - .18, y1 + .18, z0, z0 + .55, col=col); b.box(x0 - .2, x1 + .2, y0 - .2, y1 + .2, z1 - .3, z1 + .02, col=col)
    fh = (z1 - z0 - 1.1) / floors; dx = (x1 - x0) / nx
    for f in range(floors):
        zb = z0 + .85 + f * fh
        for i in range(nx): window(b, x0 + dx * (i + .5), y0, zb, dx * ww, fh * .66, 0, seg=6)
        if rear:
            for i in range(nx): window(b, x0 + dx * (i + .5), y1, zb, dx * ww, fh * .66, math.pi, seg=5)
        if f: b.box(x0 - .08, x1 + .08, y0 - .1, y1 + .08, zb - .32, zb - .14, col=col)
        if sides:
            ny = max(1, round((y1 - y0) / dx)); dy = (y1 - y0) / ny
            for i in range(ny):
                window(b, x0, y0 + dy * (i + .5), zb, dy * ww, fh * .66, -math.pi / 2, seg=6); window(b, x1, y0 + dy * (i + .5), zb, dy * ww, fh * .66, math.pi / 2, seg=6)
    if buttress:
        for i in range(nx + 1):
            x = x0 + dx * i; b.box(x - .13, x + .13, y0 - .34, y0, z0, z1 - .7, col=col); pinnacle(b, x, y0 - .17, z1 - .75, .15, .9, 1.0, 6, band=False, tip=False)
    if cren: crenels(b, x0, x1, y0 - .18, z1, .36, .32, .26, .22)
    for cx in (x0, x1):
        for cy in (y0, y1): pinnacle(b, cx, cy, z1 - 1.2, pin, corner_h + 1.2, corner_h * 1.5, 8)

def citadel():
    b = B()
    # ---- terrace
    tp = [(-24, -6), (-22, -9.2), (-9.5, -9.8), (-8.2, -11.2), (8.2, -11.2), (9.5, -9.8), (25, -9.4), (27.5, -6), (27.5, 8), (22, 12.5), (-18, 12.5), (-24, 7)]
    def slab(off, z0, z1, col=(1, 1, 1)):
        c = Vector((1.5, 1, 0)); v = []
        for x, y in tp:
            d = Vector((x, y, 0)) - c; d *= 1 + off / d.length; q = c + d; v.append((q.x, q.y))
        n = len(v); vv = [(x, y, z0) for x, y in v] + [(x, y, z1) for x, y in v]; f = [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)] + [tuple(range(n, 2 * n))]
        b.add('stone', vv, f, col=col)
    slab(.35, -.35, 0); slab(-.1, -1.5, -.3, (.95, .95, .95)); slab(.25, -1.75, -1.4)
    # balustrade
    for i in range(len(tp)):
        (x0, y0), (x1, y1) = tp[i], tp[(i + 1) % len(tp)]
        if y0 > 6 and y1 > 6: continue
        if (x0, y0) == (-8.2, -11.2): segs = [(0, .27), (.73, 1)]
        else: segs = [(0, 1)]
        L = math.hypot(x1 - x0, y1 - y0); ang = math.atan2(y1 - y0, x1 - x0)
        for s0, s1 in segs:
            with b.at(x0 + (x1 - x0) * s0, y0 + (y1 - y0) * s0, 0, ang):
                l = L * (s1 - s0); b.box(0, l, .1, .3, .62, .76); b.box(0, l, .08, .32, 0, .1); k = 0
                while k * .42 < l: b.box(k * .42, k * .42 + .13, .13, .27, .1, .62); k += 1
                nn = max(1, round(l / 4))
                for q in range(nn + 1): b.box(l * q / nn - .16, l * q / nn + .16, .02, .36, 0, .95); 
    # grand stair with light
    for k in range(9): b.box(-3.4 - k * .16, 3.4 + k * .16, -11.2 - (k + 1) * .62, -11.2 - k * .62 + .02, -3.4, -.04 - k * .27, col=(1.02, 1.0, 1.0))
    for s in (-1, 1):
        for k in range(3):
            x = s * (4.3 + k * .32); y1 = -11.15 - k * 1.75; b.box(x - .42, x + .42, y1 - 1.8, y1, -3.6, .1 - k * .74); b.box(x - .52, x + .52, y1 - 1.86, y1, .02 - k * .74, .2 - k * .74)
            pinnacle(b, x, y1 - 1.35, .18 - k * .74, .24, .8, 1.1, 6, band=False)
    # ---- centre
    facade_arch(b)
    block(b, -10.2, 10.2, -5.2, 9.5, 0, 11.2, 9, 3, pin=.55, corner_h=3.2, rear=True)
    for s in (-1, 1):
        for k in range(3): pinnacle(b, s * (8.8 - k * 1.35), -5.6, 0, .38 + .06 * k, 12.4 + k * 1.5, 4.4 + k * .4, 8)
    with b.at(0, 2.6, 0):
        # stacked octagonal keep
        for r, z0, z1, n, fl in [(7.6, 10.8, 16.6, 16, 2), (5.7, 16.4, 21.6, 16, 1), (4.0, 21.4, 26.6, 12, 1), (2.6, 26.4, 31.2, 8, 1)]:
            drum(b, r, z0, z1, n, fl, col=(1.02, 1.02, 1.05)); ring_crenels(b, r * 1.07, z1, n * 2, .36, .34, .24)
        # crowns of pinnacles rising to the centre
        for r, z0, hh, cone, rad, n, ph in [(8.3, 9.8, 6.8, 5.4, .62, 12, 0), (7.4, 15.4, 3.6, 3.8, .34, 16, .5), (6.2, 16.0, 6.4, 5.4, .5, 10, .5), (4.55, 20.6, 6.6, 5.8, .44, 8, 0), (3.2, 25.6, 6.6, 6.2, .36, 8, .5), (2.1, 30.4, 4.4, 5.8, .28, 6, 0)]:
            for i in range(n):
                a = TAU * (i + ph) / n; q = 1 + .12 * math.sin(i * 2.4 + r); pinnacle(b, math.sin(a) * r, -math.cos(a) * r, z0, rad, hh * q, cone * q, 8, wins=4 if rad > .42 else 0)
        # flying ribs
        for i in range(8):
            a = TAU * (i + .5) / 8
            for (r0, za), (r1, zb) in [((8.0, 14.8), (5.5, 19.4)), ((5.9, 20.4), (3.9, 24.6))]:
                with b.at(0, 0, 0, a):
                    pts = [(r0 + (r1 - r0) * t, za + (zb - za) * (1 - (1 - t) ** 2)) for t in [k / 5 for k in range(6)]]
                    v = []; f = []
                    for r, z in pts: v += [(-.09, -r, z), (.09, -r, z), (.09, -r, z - .5), (-.09, -r, z - .5)]
                    for k in range(5):
                        o = k * 4; f += [(o, o + 1, o + 5, o + 4), (o + 1, o + 2, o + 6, o + 5), (o + 3, o, o + 4, o + 7), (o + 2, o + 3, o + 7, o + 6)]
                    b.add('stone', v, f)
        # crystal heart: the glowing spire
        b.rings([(1.5, 31.0), (1.62, 31.5), (1.25, 32.2)], 8, 0)
        for k, (r, h, tw) in enumerate([(1.0, 13.8, 0), (.62, 9.4, .4), (.52, 8.2, 1.3)]):
            x, y = (0, 0) if k == 0 else ((.75, .2) if k == 1 else (-.7, -.15))
            with b.at(x, y, 31.6, tw): b.rings([(r * .72, 0), (r, h * .22), (r * .62, h * .62), (0, h)], 6, 0, mat='crystal', cap=False)
    # ---- left wing
    rotunda(b, -14.2, -.6, 4.5, 0, 9.4, 3, 18)
    block(b, -21.8, -10.4, -7.6, -3.6, 0, 4.7, 7, 2, pin=.36, corner_h=1.5)
    block(b, -22.4, -17.6, -4.6, 5, 0, 6.6, 3, 2, pin=.4, corner_h=2.0, rear=True)
    rotunda(b, -20.6, -6.2, 1.9, 0, 5.9, 2, 12, pins=6)
    for x, y, r, h, c in [(-23.2, -2.2, .95, 9.6, 4.6), (-18.7, 1.6, .85, 12.4, 5.2), (-10.6, -4.4, .8, 13.4, 5.4), (-9.4, 2, 1.05, 16.2, 6.4), (-16.8, 5.2, 1.0, 13.0, 5.4), (-12, 6.4, 1.1, 15.4, 6.2), (-23.8, 3.6, .7, 7.4, 3.6)]: pinnacle(b, x, y, 0, r, h, c, 8, wins=8)
    # ---- right wing
    rotunda(b, 13.4, 1.6, 4.0, 0, 10.8, 3, 16)
    block(b, 9.6, 21.8, -7.4, -3.2, 0, 5.3, 7, 2, pin=.38, corner_h=1.6)
    block(b, 16.6, 23.6, -4.4, 5.6, 0, 7.4, 4, 2, pin=.42, corner_h=2.2, rear=True)
    rotunda(b, 22.4, -5.4, 2.15, 0, 5.3, 2, 12, pins=6)
    rotunda(b, 19.6, 2.6, 2.6, 7.2, 10.2, 1, 12, pins=6)
    for x, y, r, h, c in [(16.9, -1.8, 1.25, 15.6, 7.0), (10.4, -4.3, .85, 13.2, 5.4), (9.6, 3, 1.05, 16.8, 6.6), (24.9, .8, .9, 9.2, 4.6), (14.6, 7, 1.0, 14.4, 6), (26.0, -3.6, .6, 5.6, 3.0), (21.2, 6.6, .8, 11, 4.8)]: pinnacle(b, x, y, 0, r, h, c, 8, wins=8)
    # ---- retaining wall / aqueduct under the terrace
    def wall(x0, x1, y, n, zb, lit):
        dx = (x1 - x0) / n
        b.box(x0, x1, y + .9, y + 2.2, zb, -1.6, col=(.9, .9, .92)); b.box(x0, x1, y - .1, y + 2.2, -2.5, -1.7)
        for i in range(n + 1):
            x = x0 + dx * i; b.box(x - .5, x + .5, y - .35, y + 1, zb, -2.4); b.box(x - .62, x + .62, y - .5, y + 1, -3.3, -2.9); b.box(x - .36, x + .36, y - .6, y, zb, -5.2, taper=.1)
        for i in range(n):
            x = x0 + dx * (i + .5); w = dx - 1.0; H = -2.7 - zb
            o = arch(w + .5, H, spring=H - w / 2 - .1, seg=14); q = arch(w - .1, H - .3, spring=H - w / 2 - .1, seg=14); o2 = [(px, pz) for px, pz in o]; q2 = [(px, pz) for px, pz in q]
            with b.at(x, 0, zb):
                b.band(q2, o2, y + .1, y + 1, col=(1.02, 1, 1)); b.box(-dx / 2 + .45, dx / 2 - .45, y + .25, y + .92, H - .35, H + .35)
                q3 = arch(w - .9, H - .9, spring=H - w / 2 - .5, seg=12); b.band(q3, arch(w - .3, H - .6, spring=H - w / 2 - .5, seg=12), y + .5, y + .95, col=(.95, .95, .95))
                if i in lit: b.add('window', [(px, y + .84, pz) for px, pz in q3], [tuple(range(len(q3)))[::-1]], uvs=[((px + w / 2) / w, pz / H) for px, pz in q3], col=(.05 + .02 * i, .5, 1))
    wall(4.6, 27.2, -9.9, 5, -12.5, {1, 2, 4})
    wall(-22.5, -4.6, -9.7, 4, -9.5, {2})
    # ---- the rock it stands on
    with b.at(1.8, 1.0, -1.8): rock_island(b, 26.5, 12.5, 30, seed=3, n=110, m=40, top_noise=.35)
    with b.at(-15, -7.5, -3.2): rock_island(b, 9.5, 5.2, 15, seed=8, n=56, m=22, top_noise=.6)
    with b.at(13, -8.6, -11.5): rock_island(b, 15.5, 4.8, 17, seed=12, n=64, m=22, top_noise=.6)
    with b.at(.4, -14.6, -2.75): rock_island(b, 9.6, 6.4, 17, seed=21, n=72, m=26, top_noise=.22)
    return b

if __name__ == '__main__':
    clear(); b = citadel(); o = build(b, 'cit'); 
    for k, v in o.items(): print(k, tris(v))
    print('total', sum(tris(v) for v in o.values()))
    bpy.ops.wm.save_as_mainfile(filepath='/home/claude/axiom3d/out/citadel_raw.blend')
LIGHT = {'citadel': dict(sky=.34, suns=[((-.88, .16, -.40), 2.3, .22), ((.62, -.55, -.35), .8, .3)],
  points=[('G', (0, -11.2, 3.2), 900, 1.2), ('G', (0, -15.5, 1.5), 420, 1.0), ('B', (0, 2.6, 47), 5200, 1.5), ('B', (0, -3.5, 34), 700, 1.0)])}
