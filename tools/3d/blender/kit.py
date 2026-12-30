# Procedural architecture kit (Blender 5.x, Z up, front = -Y)
import math, random
import bpy, bmesh
from mathutils import Vector, Matrix, noise

TAU = math.tau

class B:
    """Collects geometry per material, then makes Blender meshes."""
    def __init__(s): s.m = {}; s.stack = [Matrix.Identity(4)]
    def _g(s, mat): return s.m.setdefault(mat, dict(v=[], f=[], uv=[], col=[], sm=[]))
    # --- transforms
    def push(s, M): s.stack.append(s.stack[-1] @ M)
    def pop(s): s.stack.pop()
    def at(s, x=0, y=0, z=0, rot=0, sc=1.0):
        M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Scale(sc, 4)
        b = s
        class _C:
            def __enter__(c): b.push(M)
            def __exit__(c, *a): b.pop()
        return _C()
    def add(s, mat, verts, faces, uvs=None, col=(1, 1, 1), smooth=False):
        g = s._g(mat); o = len(g['v']); M = s.stack[-1]
        g['v'] += [tuple(M @ Vector(p)) for p in verts]
        for k, f in enumerate(faces):
            g['f'].append(tuple(i + o for i in f)); g['sm'].append(smooth)
            g['uv'].append([uvs[i] for i in f] if uvs else [(0, 0)] * len(f)); g['col'].append(col)
    # --- solids
    def box(s, x0, x1, y0, y1, z0, z1, mat='stone', col=(1, 1, 1), bottom=False, taper=0.0):
        t = taper
        v = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0 + t, y0 + t, z1), (x1 - t, y0 + t, z1), (x1 - t, y1 - t, z1), (x0 + t, y1 - t, z1)]
        f = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7)]
        if bottom: f.append((3, 2, 1, 0))
        s.add(mat, v, f, col=col)
    def rings(s, prof, n=8, rot=0.0, mat='stone', col=(1, 1, 1), smooth=False, cap=True, sx=1.0, sy=1.0):
        """lathe: prof = [(r,z),...] bottom to top"""
        v = []; f = []
        for r, z in prof:
            for i in range(n):
                a = rot + TAU * i / n; v.append((math.cos(a) * r * sx, math.sin(a) * r * sy, z))
        for k in range(len(prof) - 1):
            for i in range(n):
                j = (i + 1) % n; a, b, c, d = k * n + i, k * n + j, (k + 1) * n + j, (k + 1) * n + i
                if prof[k + 1][0] < 1e-4: f.append((a, b, c))
                elif prof[k][0] < 1e-4: f.append((a, c, d))
                else: f.append((a, b, c, d))
        if cap and prof[-1][0] > 1e-4: f.append(tuple((len(prof) - 1) * n + i for i in range(n)))
        s.add(mat, v, f, col=col, smooth=smooth)
    def extrude(s, poly, y0, y1, mat='stone', col=(1, 1, 1), back=False, front=True):
        """poly = [(x,z)..] counter-clockwise seen from the front (-Y); extruded along Y"""
        n = len(poly); v = [(x, y0, z) for x, z in poly] + [(x, y1, z) for x, z in poly]; f = []
        if front: f.append(tuple(range(n)))
        if back: f.append(tuple(range(2 * n - 1, n - 1, -1)))
        for i in range(n):
            j = (i + 1) % n; f.append((i, i + n, j + n, j))
        s.add(mat, v, f, col=col)
    def band(s, inner, outer, y0, y1, mat='stone', col=(1, 1, 1)):
        """open strip between two polylines (same length), front face at y0 plus sides back to y1"""
        n = len(inner); v = [(x, y0, z) for x, z in inner] + [(x, y0, z) for x, z in outer] + [(x, y1, z) for x, z in inner] + [(x, y1, z) for x, z in outer]; f = []
        for i in range(n - 1):
            f.append((i, i + 1, n + i + 1, n + i))
            f.append((2 * n + i, 2 * n + i + 1, i + 1, i))
            f.append((n + i, n + i + 1, 3 * n + i + 1, 3 * n + i))
        s.add(mat, v, f, col=col)

def surround(b, inner, outer, y0, y1, mat='stone', col=(1, 1, 1)):
    """window surround: chamfer from the inner front edge out to the wall, plus the reveal"""
    n = len(inner); v = [(x, y0, z) for x, z in inner] + [(x, y1, z) for x, z in outer] + [(x, y1, z) for x, z in inner]; f = []
    for i in range(n - 1):
        f.append((i, i + 1, n + i + 1, n + i)); f.append((2 * n + i, 2 * n + i + 1, i + 1, i))
    b.add(mat, v, f, col=col)

def arch(w, h, spring=None, seg=10, point=0.0):
    """open arch polyline, left foot -> top -> right foot; point>0 makes it pointed"""
    r = w / 2; spring = h - r * (1 + point) if spring is None else spring; rise = h - spring; pts = [(-r, 0)]
    if point > 0:
        # two circular arcs (gothic)
        R = (r * r + rise * rise) / (2 * r); cx = -r + R; a0 = math.pi; a1 = math.pi - math.asin(min(1, rise / R))
        for i in range(seg // 2 + 1):
            a = a0 + (a1 - a0) * i / (seg // 2); pts.append((cx + math.cos(a) * R, spring + math.sin(a) * R))
        for (x, z) in list(reversed(pts[1:-1])): pts.append((-x, z))
    else:
        for i in range(seg + 1):
            a = math.pi - math.pi * i / seg; pts.append((math.cos(a) * r, spring + math.sin(a) * rise))
    pts.append((r, 0)); return pts

def offset_arch(w, h, d, **k):
    return arch(w + 2 * d, h + d, **k)

def window(b, x, y, z, w, h, ang=0.0, depth=.16, fr=.12, point=.35, seg=6, wid=None, mat='window', frame=True, sill=True, col=(1, 1, 1)):
    """arched window on a wall whose outward normal is ang (0 = facing -Y)"""
    with b.at(x, y, z, ang):
        p = arch(w, h, seg=seg, point=point); n = len(p)
        c = b.stack[-1]
        v = [(px, -.03, pz) for px, pz in p]; uv = [((px + w / 2) / w, pz / h) for px, pz in p]
        r = random.random() if wid is None else wid
        b.add(mat, v, [tuple(range(n))[::-1]], uvs=uv, col=(r, random.random(), 0))
        if frame:
            o = offset_arch(w, h, fr * 1.25, seg=seg, point=point); surround(b, p, o, -depth, .02, col=col)
        if sill: b.box(-w / 2 - fr * 1.6, w / 2 + fr * 1.6, -depth * 1.5, .02, -fr * 1.1, 0, col=col, bottom=True)

def pinnacle(b, x, y, z, r, h, cone, n=8, col=(1, 1, 1), tip=True, band=True, wins=0, glow=False, rot=None):
    """slender gothic tower: shaft, collar, tall cone, finial"""
    rot = math.pi / n if rot is None else rot
    with b.at(x, y, z):
        pr = [(r * 1.18, 0), (r * 1.18, h * .05), (r, h * .07)]
        if band and h > 2: pr += [(r, h * .52), (r * 1.1, h * .53), (r * 1.1, h * .56), (r * .96, h * .57)]
        pr += [(r * .94, h * .93), (r * 1.22, h * .97), (r * 1.22, h)]
        b.rings(pr, n, rot, col=col, cap=False)
        b.rings([(r * 1.22, h), (r * .98, h + .02), (r * .55, h + cone * .42), (r * .22, h + cone * .8), (.0, h + cone)], n, rot, mat='roof', col=col, cap=False)
        if tip:
            b.rings([(0, h + cone * .96), (r * .16 + .02, h + cone * 1.0), (0, h + cone * 1.05)], 6, 0, mat='gold')
            b.rings([(r * .05 + .012, h + cone * 1.0), (0, h + cone * 1.22)], 4, 0, mat='gold', cap=False)
        for k in range(wins):
            a = rot + TAU * (k + .5) / wins
            window(b, math.sin(a) * r * .97 * math.cos(math.pi / n), -math.cos(a) * r * .97 * math.cos(math.pi / n), h * .62, r * .5, h * .2, a, depth=.06, fr=.05, sill=False, seg=4)

def crenels(b, x0, x1, y, z, h=.45, w=.42, gap=.34, d=.3, col=(1, 1, 1)):
    x = x0
    while x + w <= x1 + 1e-3:
        b.box(x, x + w, y, y + d, z, z + h, col=col); x += w + gap

def ring_crenels(b, r, z, n, h=.4, w=.4, d=.28, col=(1, 1, 1)):
    for i in range(n):
        a = TAU * i / n
        with b.at(math.sin(a) * r, -math.cos(a) * r, z, a): b.box(-w / 2, w / 2, 0, d, 0, h, col=col)

def lattice_dome(b, r, h, n=20, rings=5, z=0, rib=.07, glass='dome', lantern=True):
    """glazed dome: glowing glass panes under a stone/metal lattice"""
    prof = [(r * math.cos(t), z + h * math.sin(t)) for t in [math.pi / 2 * i / (rings) for i in range(rings + 1)]]
    prof[-1] = (r * .12, prof[-1][1])
    # glass with per-pane colour
    for k in range(rings):
        r0, z0 = prof[k]; r1, z1 = prof[k + 1]
        for i in range(n):
            a0, a1 = TAU * i / n, TAU * (i + 1) / n; q = random.random()
            v = [(math.cos(a0) * r0, math.sin(a0) * r0, z0), (math.cos(a1) * r0, math.sin(a1) * r0, z0), (math.cos(a1) * r1, math.sin(a1) * r1, z1), (math.cos(a0) * r1, math.sin(a0) * r1, z1)]
            b.add(glass, v, [(0, 1, 2, 3)], uvs=[(0, 0), (1, 0), (1, 1), (0, 1)], col=(q, random.random(), 1))
    # ribs
    for i in range(n):
        a = TAU * i / n; ca, sa = math.cos(a), math.sin(a); v = []; f = []
        w = rib * (1.5 if i % 4 == 0 else .8); e = rib * (1.6 if i % 4 == 0 else 1)
        for k, (rr, zz) in enumerate(prof):
            nx, nz = math.cos(math.pi / 2 * k / rings), math.sin(math.pi / 2 * k / rings)
            for sgn in (-1, 1): v.append((ca * rr - sa * w * sgn, sa * rr + ca * w * sgn, zz)); 
            v.append((ca * (rr + nx * e), sa * (rr + nx * e), zz + nz * e))
        for k in range(rings):
            o = k * 3; f += [(o + 2, o + 5, o + 3, o), (o + 1, o + 4, o + 5, o + 2)]
        b.add('metal', v, f)
    for k in range(1, rings):
        rr, zz = prof[k]; e = rib * .9
        b.rings([(rr, zz - e * .7), (rr + e, zz), (rr, zz + e * .7)], n, 0, mat='metal', cap=False)
    if lantern:
        b.rings([(r * .2, z + h * .97), (r * .2, z + h * 1.06), (r * .13, z + h * 1.08), (r * .13, z + h * 1.26), (r * .19, z + h * 1.28), (0, z + h * 1.62)], 8, 0, mat='metal')
        b.rings([(r * .02, z + h * 1.55), (0, z + h * 2.0)], 5, 0, mat='gold', cap=False)

def solid_dome(b, r, h, n=20, rings=7, z=0, mat='roof', ribs=8, onion=0.0, finial=True, col=(1, 1, 1)):
    prof = []
    for i in range(rings + 1):
        t = math.pi / 2 * i / rings; rr = r * math.cos(t) * (1 + onion * math.sin(2 * t)); prof.append((max(rr, 0 if i == rings else .02), z + h * math.sin(t) * (1 + onion * .3 * t)))
    b.rings(prof, n, 0, mat=mat, smooth=True, col=col)
    for i in range(ribs):
        a = TAU * i / ribs; ca, sa = math.cos(a), math.sin(a); v = []; f = []; w = r * .03
        for k, (rr, zz) in enumerate(prof):
            for sgn in (-1, 1): v.append((ca * rr - sa * w * sgn, sa * rr + ca * w * sgn, zz + .01))
            v.append((ca * (rr + r * .045), sa * (rr + r * .045), zz + r * .03))
        for k in range(rings): o = k * 3; f += [(o + 2, o + 5, o + 3, o), (o + 1, o + 4, o + 5, o + 2)]
        b.add('metal', v, f)
    if finial:
        top = prof[-1][1]; b.rings([(r * .1, top - r * .03), (r * .12, top + r * .06), (r * .04, top + r * .12), (r * .09, top + r * .2), (r * .02, top + r * .3), (0, top + r * .75)], 8, 0, mat='gold')

def rock_island(b, rx, ry, depth, seed=0, n=96, m=34, z=0, mat='rock', top_noise=.5, waist=.62, amp=1.0, col=(1, 1, 1), flat=0.0):
    """floating rock: a displaced closed surface with a craggy underside"""
    v = []; f = []; off = Vector((seed * 17.3, seed * 7.1, seed * 3.7))
    for j in range(m + 1):
        t = j / m
        if t < .16:  # top cap
            k = t / .16; rr = k; zz = 0
        else:
            k = (t - .16) / .84; rr = (1 - k) ** waist * (1 + .10 * math.sin(k * 9)); zz = -depth * k ** 1.18
        for i in range(n):
            a = TAU * i / n; p = Vector((math.cos(a) * rx * rr, math.sin(a) * ry * rr, zz))
            if t >= .13:
                q = p * .09 + off; big = noise.fractal(q, 1.0, 2.1, 5); rid = 1 - abs(noise.noise(Vector((p.x * .22, p.y * .22, p.z * .07)) + off)) * 2
                d = (big * 3.2 + rid * 1.5) * amp * min(1, (t - .13) * 8 + .25); out = Vector((math.cos(a), math.sin(a), 0)); p += out * d
                p.z += noise.noise(p * .3 + off) * 1.4 * amp * min(1, (t - .13) * 6)
                # strata
                p += out * (.35 * math.sin(p.z * 1.7 + big * 3)) * amp * min(1, max(0, (t - .16) * 5))
            else: p.z += noise.fractal(p * .2 + off, 1.0, 2.0, 4) * top_noise * (0.2 + k * .8)
            v.append((p.x, p.y, p.z + z))
    for j in range(m):
        for i in range(n):
            i2 = (i + 1) % n; a, b1, c, d = j * n + i, j * n + i2, (j + 1) * n + i2, (j + 1) * n + i
            if j == 0: f.append((a, c, d)) if False else f.append((a, d, c, b1))
            else: f.append((a, d, c, b1))
    b.add(mat, v, f, smooth=False, col=col)

def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def build(b, name='obj', merge=1e-4):
    """make one Blender object per material; returns dict mat->object"""
    out = {}
    for mat, g in b.m.items():
        me = bpy.data.meshes.new(name + '_' + mat); me.from_pydata(g['v'], [], g['f']); 
        uv = me.uv_layers.new(name='UVw'); col = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER'); li = 0
        for p, poly in enumerate(me.polygons):
            poly.use_smooth = g['sm'][p]; c = g['col'][p]
            for k in range(poly.loop_total):
                uv.data[li].uv = g['uv'][p][k]; col.data[li].color = (*c, 1); li += 1
        me.validate(); me.update()
        o = bpy.data.objects.new(name + '_' + mat, me); bpy.context.scene.collection.objects.link(o); out[mat] = o
    return out

def tris(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
