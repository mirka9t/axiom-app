import math, random
from kit import *
random.seed(21)
def fr(p, s=1.0, o=0, oct=5): return noise.fractal(Vector(p) * s + Vector((o * 13.7, o * 5.1, o * 9.3)), 1.0, 2.05, oct)
def rdg(p, s=1.0, o=0, oct=5):
    v = 0; a = .5; q = Vector(p) * s + Vector((o * 7.7, o * 3.1, o * 11.3)); n = 0; w = 1
    for _ in range(oct):
        k = 1 - abs(noise.noise(q)) * 1.7; k = max(0, k); k *= k * w; w = min(1, max(0, k * 1.6)); v += a * k; n += a; a *= .52; q = q * 2.13
    return v / n

def boulder(b, c, r, seed, n=48, m=26, amp=.30, flat=None, mat='rock', col=(1, 1, 1), yaw=0):
    """a chiselled boulder: ellipsoid pushed by ridges and planar cuts; 'flat' = height of a level top"""
    R = random.Random(seed); cuts = []
    for _ in range(11):
        a, e = R.random() * TAU, R.uniform(-.3, 1.0); d = Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))).normalized(); cuts.append((d, R.uniform(.72, .95)))
    v = []; f = []; rx, ry, rz = r; cy, sy = math.cos(yaw), math.sin(yaw)
    for j in range(m + 1):
        t = math.pi * j / m
        for i in range(n):
            a = TAU * i / n; d = Vector((math.sin(t) * math.cos(a), math.sin(t) * math.sin(a), math.cos(t))); k = 1.0
            for cd, ck in cuts:
                q = d.dot(cd)
                if q > ck: k = min(k, ck / q)
            p = d * (k * (1 + amp * .5 * fr(d * 1.6, 1, seed, 4) + amp * .30 * (rdg(d * 2.6, 1, seed, 4) - .5))); x, y, z = p.x * rx, p.y * ry, p.z * rz
            crack = rdg((x * .35, y * .35, z * .8), 1.0, seed + 4, 3); s = 1 - .055 * max(0, crack - .55) * 4; x *= s; y *= s
            if flat is not None and z > flat: z = flat + (z - flat) * .16 + .10 * fr((x, y, 0), .55, seed, 3)
            v.append((c[0] + x * cy - y * sy, c[1] + x * sy + y * cy, c[2] + z))
    for j in range(m):
        for i in range(n):
            i2 = (i + 1) % n; a, b1, c1, d1 = j * n + i, j * n + i2, (j + 1) * n + i2, (j + 1) * n + i
            f.append((a, d1, c1) if j == 0 else (a, d1, b1) if j == m - 1 else (a, d1, c1, b1))
    b.add(mat, v, f, col=col)

def crystals(b, x, y, z, n, s, seed, mat='crystal'):
    R = random.Random(seed)
    for i in range(n):
        a = R.random() * TAU; d = R.random() * s * .8; h = s * R.uniform(.5, 1.5); r = h * .16; tilt = R.uniform(0, .5)
        M = Matrix.Translation((x + math.cos(a) * d, y + math.sin(a) * d, z - h * .12)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'Y'); b.push(M); b.rings([(r * .7, 0), (r, h * .3), (r * .75, h * .72), (0, h)], 6, R.random(), mat=mat, cap=False); b.pop()

def forerock():
    b = B()  # Axi stands at (0,0,0); the camera is towards -Y
    boulder(b, (.6, 1.2, -2.7), (5.6, 4.3, 2.75), 5, 72, 34, .34, flat=2.70, yaw=.15)
    boulder(b, (-5.6, .4, -3.3), (4.4, 3.6, 2.5), 9, 44, 24, .4, yaw=.5); boulder(b, (4.9, -.6, -4.3), (4.0, 3.3, 2.7), 13, 44, 24, .42, yaw=-.35)
    boulder(b, (-2.2, -3.4, -4.4), (5.2, 3.0, 2.6), 17, 44, 24, .42, yaw=.1); boulder(b, (-9.6, -1.6, -4.0), (4.2, 3.2, 3.2), 23, 36, 20, .4); boulder(b, (2.6, -4.4, -6.2), (6.5, 3.6, 3.0), 29, 38, 20, .4)
    boulder(b, (-10.5, 4.4, -2.9), (5.0, 3.6, 2.8), 31, 36, 20, .4); boulder(b, (-1, 6, -5), (9, 5, 4), 37, 36, 20, .35)
    for x, y, z, r, s in [(-2.7, -1.6, -.42, .34, 43), (-3.3, -.9, -.72, .5, 44), (-7.0, -1.7, -1.7, .55, 46)]: boulder(b, (x, y, z), (r, r * .85, r * .7), s, 18, 12, .5)
    crystals(b, -4.6, -1.9, -1.15, 7, .55, 3); crystals(b, -7.6, -.6, -1.15, 6, .7, 4); crystals(b, 4.2, .5, -1.5, 6, .5, 5); crystals(b, -10.6, 2.0, -.6, 5, .8, 6)
    return b

def observatory():
    b = B()  # dome centre at (0,0), terrace at z=0, slit looks to -Y and up
    R = 4.5; n = 48; m = 14; z0 = 3.1
    b.rings([(5.5, -.2), (5.5, .35), (5.1, .45), (5.1, .7), (4.8, .8), (4.8, 2.35), (5.05, 2.5), (5.05, 2.85), (4.75, 2.95), (4.75, 3.1), (4.2, 3.12)], 32, 0, cap=False)
    for i in range(32):
        a = TAU * (i + .5) / 32
        with b.at(math.sin(a) * 4.8, -math.cos(a) * 4.8, 0, a): b.box(-.13, .13, -.15, .1, .8, 2.4)
        if i % 2 == 0: window(b, math.sin(a - TAU / 64) * 4.76, -math.cos(a - TAU / 64) * 4.76, 1.0, .46, 1.05, a - TAU / 64, depth=.1, fr=.07, seg=5)
    # dome shell with an open slit (outer + inner wall)
    hw = .86
    for inner in (0, 1):
        r = R - .16 * inner; v = []; f = []
        for j in range(m + 1):
            t = math.pi / 2 * j / m
            for i in range(n + 1): a = TAU * i / n; v.append((math.sin(a) * r * math.cos(t), -math.cos(a) * r * math.cos(t), z0 + r * math.sin(t)))
        for j in range(m):
            for i in range(n):
                q = [j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i]; cx = sum(v[k][0] for k in q) / 4; cy = sum(v[k][1] for k in q) / 4; cz = sum(v[k][2] for k in q) / 4
                if abs(cx) < hw and (cy < .5) and cz > z0 + .5: continue
                f.append(tuple(q[::-1]) if inner else tuple(q))
        b.add('metal', v, f, smooth=True, col=(1.15, 1.15, 1.2) if not inner else (.9, .7, .5))
    for i in range(24):  # ribs
        a = TAU * i / 24
        if abs(math.sin(a)) * R < hw + .1 and math.cos(a) > 0: continue
        with b.at(0, 0, z0, a):
            v = []; f = []
            for j in range(m + 1):
                t = math.pi / 2 * j / m; c, s = math.cos(t), math.sin(t); 
                for x, e in ((-.05, 0), (.05, 0), (0, .09)): v.append((x, -(R + e) * c, (R + e) * s))
            for j in range(m): o = j * 3; f += [(o + 2, o + 5, o + 3, o), (o + 1, o + 4, o + 5, o + 2)]
            b.add('metal', v, f)
    for s in (-1, 1):  # slit frame
        v = []; f = []
        for j in range(17):
            t = .12 + (math.pi / 2 + .12 - .12) * j / 16; c, si = math.cos(t), math.sin(t); y = lambda r: -math.sqrt(max(0, r * r - hw * hw)) * c
            for x, r in ((hw * s, R - .22), (hw * s, R + .24), ((hw + .2) * s, R + .24), ((hw + .2) * s, R - .05)): v.append((x, y(r), z0 + math.sqrt(max(0, r * r - hw * hw)) * si))
        for j in range(16):
            o = j * 4; q = [(o, o + 1, o + 5, o + 4), (o + 1, o + 2, o + 6, o + 5), (o + 2, o + 3, o + 7, o + 6)]; f += q if s > 0 else [k[::-1] for k in q]
        b.add('metal', v, f, col=(1.2, 1.2, 1.25))
    for k in range(5): # glowing inner floor and shelves
        pass
    p = [(math.cos(TAU * i / 24) * 4.2, math.sin(TAU * i / 24) * 4.2, 2.6) for i in range(24)]; b.add('window', p, [tuple(range(24))], uvs=[(.5, .5)] * 24, col=(.02, .5, 1))
    # telescope
    M = Matrix.Translation((0, .2, 4.1)) @ Matrix.Rotation(math.radians(-48), 4, 'X') @ Matrix.Rotation(math.pi, 4, 'Z'); b.push(Matrix.Translation((0, .3, 4.0)) @ Matrix.Rotation(math.radians(42), 4, 'X'))
    b.rings([(.50, -1.6), (.55, -1.5), (.55, .4), (.64, .5), (.64, .8), (.48, .9), (.48, 3.0), (.62, 3.1), (.62, 4.0), (.55, 4.05)], 20, 0, mat='metal', cap=True, col=(1.3, 1.3, 1.4)); b.rings([(.66, .55), (.70, .6), (.66, .7)], 20, 0, mat='gold', cap=False); b.rings([(.64, 3.5), (.68, 3.55), (.64, 3.65)], 20, 0, mat='gold', cap=False); b.pop()
    # terraces, steps and annexes
    b.box(-7.2, 7.4, -6.4, 6, -1.3, -.2); b.box(-7.4, 7.6, -6.6, 6.2, -.5, -.18); b.box(-9.6, 5.4, -8.2, 5, -3.0, -1.3); b.box(-9.8, 5.6, -8.4, 5.2, -1.6, -1.28)
    for k in range(6): b.box(-1.4, 1.4, -6.6 - k * .36, -6.2 - k * .36, -1.6, -.2 - k * .19)
    for (x0, x1, y0, y1, z0_, z1, nx, fl) in [(-9.2, -5.6, -7.6, -3.4, -1.3, 1.5, 3, 1), (5.9, 9.6, -5.0, 2.4, -1.3, 1.0, 3, 1)]:
        b.box(x0, x1, y0, y1, z0_, z1); b.box(x0 - .15, x1 + .15, y0 - .15, y1 + .15, z1 - .2, z1 + .08); dx = (x1 - x0) / nx
        for i in range(nx): window(b, x0 + dx * (i + .5), y0, z0_ + .7, dx * .5, (z1 - z0_) * .55, 0, depth=.1, fr=.08, seg=5)
    lattice_dome(b, 1.5, 1.3, 14, 4, 1.55, rib=.03, lantern=False) if False else None
    for x in [-7, -5.2, -3.4, 3.2, 5, 6.8]: b.box(x - .1, x + .1, -6.5, -6.3, -.2, .55); 
    b.box(-7.1, -1.6, -6.47, -6.33, .45, .58); b.box(1.6, 7.1, -6.47, -6.33, .45, .58)
    pinnacle(b, -7.0, -4.2, 1.5, .28, 1.6, 1.7, 8); pinnacle(b, 8.9, 1.6, .9, .3, 2.4, 2.0, 8); pinnacle(b, 6.6, 1.8, .9, .22, 1.4, 1.4, 8)
    b.rings([(.05, 3.0), (.05, 7.2)], 6, 0, mat='metal') if False else None
    # blocky cliff
    R2 = random.Random(5)
    for i in range(120):
        a = R2.random() * TAU; rr = R2.uniform(6, 10.5); x, y = math.cos(a) * rr * 1.05, math.sin(a) * rr * .85; w, d, h = R2.uniform(.8, 2.6), R2.uniform(.8, 2.4), R2.uniform(1.5, 7); zt = -1.4 - R2.random() * 6 - max(0, rr - 8) * 1.4
        with b.at(x, y, 0, R2.uniform(-.12, .12)): b.box(-w / 2, w / 2, -d / 2, d / 2, zt - h, zt, mat='rock', col=tuple([R2.uniform(.9, 1.35)] * 3))
    with b.at(0, 0, -2.4): rock_island(b, 11.5, 9.6, 34, seed=33, n=88, m=40, top_noise=.3, waist=.42, amp=.9)
    return b

def mountains():
    b = B(); NX, NY = 190, 96; X0, X1, Y0, Y1 = -330, 330, -46, 300; v = []; f = []
    peaks = [(-60, -4, 34, 24), (-96, 26, 62, 38), (34, -22, 24, 19), (70, 8, 40, 30), (-30, 74, 40, 36), (118, 60, 78, 50), (-150, 70, 92, 60), (52, 120, 66, 50), (-84, 150, 84, 60), (190, 120, 104, 70), (-230, 150, 120, 80), (0, 210, 80, 70), (120, 220, 110, 80), (-140, 250, 120, 80), (260, 40, 84, 60), (-280, 60, 96, 60)]
    for j in range(NY + 1):
        for i in range(NX + 1):
            u, w = i / NX, j / NY; x = X0 + (X1 - X0) * u; y = Y0 + (Y1 - Y0) * w ** 1.25; h = -58
            for px, py, ph, pr in peaks:
                d = math.hypot(x - px, (y - py) * 1.1) / pr
                if d < 1.6: k = max(0, 1 - d / 1.45); h = max(h, -58 + (ph + 20) * k ** 1.08 * 1.25)
            r = rdg((x, y, 0), .017, 3, 6); n2 = fr((x, y, 0), .03, 5, 5); e = max(0, min(1, (h + 58) / 40)); h += (r - .42) * 40 * (.25 + .75 * e) + n2 * 4
            cen = math.exp(-((x / 34) ** 2 + ((y - 4) / 22) ** 2)); h = h * (1 - cen) - 62 * cen; edge = min(1, w * 9); v.append((x + n2 * 1.5, y, h * edge - 70 * (1 - edge)))
    for j in range(NY):
        for i in range(NX): a = j * (NX + 1) + i; f.append((a, a + 1, a + NX + 2, a + NX + 1))
    b.add('rock', v, f, col=(1.1, 1.1, 1.2)); return b

LIGHT = {'forerock': dict(sky=.30, back=.8, suns=[((-.80, -.42, -.30), 1.8, .2), ((.5, -.8, -.25), .5, .4)], points=[('G', (10, 16, 4), 2600, 3), ('B', (13, 3, -7), 2600, 2.5)], beam=dict(crystal=0), warm=dict(crystal=9)),
 'observatory': dict(sky=.32, suns=[((-.86, .20, -.42), 2.2, .22), ((.62, -.5, -.35), .7, .3)], points=[('G', (0, -.4, 5.4), 420, .5), ('G', (0, -7.5, .6), 60, .4), ('B', (-14, -10, 14), 2600, 3)], warm=dict(window=6), beam=dict()),
 'mountains': dict(sky=.30, back=.9, suns=[((-.80, -.10, -.42), 2.2, .15), ((.7, -.4, -.3), .5, .3)], points=[('G', (0, -8, 6), 90000, 8), ('B', (0, 0, 70), 260000, 10)], warm=dict(), beam=dict())}
