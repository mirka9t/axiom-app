# Axilotti: signed-distance sculpt -> clean mesh -> skin weights -> GLB  (Y up, faces +Z, feet at y=0)
import numpy as np, json, struct, sys, math
from skimage.measure import marching_cubes
OUT = '/home/claude/axiom3d/out/'
def L(p): return np.sqrt((p * p).sum(-1))
def ell(p, c, r):
    c, r = np.array(c), np.array(r); q = (p - c) / r; k0 = L(q); k1 = L(q / r); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def cap(p, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); ba = b - a; t = np.clip(((p - a) @ ba) / (ba @ ba), 0, 1); return L(p - a - t[..., None] * ba) - (ra + (rb - ra) * t)
def su(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def ss(a, b, k): h = np.clip(.5 - .5 * (b + a) / k, 0, 1); return a * (1 - h) - b * h + k * h * (1 - h)   # a minus b
def rot(p, c, ax, ang):
    c = np.array(c); q = p - c; ca, sa = math.cos(ang), math.sin(ang); i, j = [(1, 2), (2, 0), (0, 1)][ax]; o = q.copy(); o[..., i] = q[..., i] * ca + q[..., j] * sa; o[..., j] = -q[..., i] * sa + q[..., j] * ca; return o + c

HC = (0, 2.12, .04)
def head(p):
    d = ell(p, (0, 2.24, -.02), (1.06, .80, .93)); d = su(d, ell(p, (0, 1.96, .06), (1.17, .64, .97)), .34)          # skull + jowls
    d = su(d, ell(p, (.62, 1.86, .42), (.46, .40, .46)), .22); d = su(d, ell(p, (-.62, 1.86, .42), (.46, .40, .46)), .22)  # cheeks
    d = su(d, ell(p, (0, 1.98, .74), (.42, .26, .30)), .24)                                                              # muzzle
    return d
TAIL = [(0, .62, -.34, .40), (0, .50, -.80, .335), (0, .47, -1.26, .265), (0, .60, -1.70, .195), (0, .90, -2.04, .125), (0, 1.26, -2.22, .06)]
def body(p):
    d = ell(p, (0, .72, .0), (.70, .60, .62)); d = su(d, ell(p, (0, 1.20, .0), (.52, .46, .48)), .30)
    for s in (-1, 1):
        d = su(d, ell(p, (s * .37, .27, .06), (.30, .30, .36)), .14); d = su(d, ell(p, (s * .39, .13, .20), (.29, .17, .36)), .10)     # legs, feet
        a = cap(p, (s * .50, 1.22, .05), (s * .80, .74, .20), .165, .185); d = su(d, a, .11)                                                # arms
    t = None
    for (x0, y0, z0, r0), (x1, y1, z1, r1) in zip(TAIL[:-1], TAIL[1:]):
        c = cap(p * np.array([1.0, 1, 1]), (x0, y0, z0), (x1, y1, z1), r0, r1); t = c if t is None else su(t, c, .06)
    d = su(d, t, .20)
    # soft crest along the back and tail
    for k in range(9):
        u = k / 8; q = u * (len(TAIL) - 1.4) + .15; i = int(q); f = q - i; a, b = np.array(TAIL[i]), np.array(TAIL[min(i + 1, len(TAIL) - 1)]); c = a + (b - a) * f; dr = (b - a)[:3]; dr = dr / np.linalg.norm(dr); up = np.array([0, -dr[2], dr[1]]) if -dr[2] > 0 else np.array([0, dr[2], -dr[1]])
        s = .17 * (1 - .45 * u); cc = c[:3] + up * (c[3] * .92 + s * .25); d = su(d, ell(p, cc, (s * .42, s * .95, s * .95)), .07)
    flat = -(p[..., 1] - .005); return -ss(-d, -flat, .05) if False else np.maximum(d, flat)
GL = .98
def gill(p):  # along +X from the origin, a soft leaf
    x = p[..., 0]; u = np.clip(x / GL, 0, 1); r = .168 * np.sin(np.pi * np.clip(u * .78 + .16, 0, 1)) ** .85 + .034
    c = np.stack([np.clip(x, 0, GL), .16 * np.sin(u * 1.9) * u, 0 * x], -1); q = (p - c) / np.array([1, 1, .62]); return (L(q) - r) * .8

def mesh(f, lo, hi, h):
    ax = [np.arange(a, b + h, h) for a, b in zip(lo, hi)]; P = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype(np.float64); D = f(P); v, t, _, _ = marching_cubes(D, 0, spacing=(h, h, h)); v = v + np.array(lo); return v, t[:, ::-1]
def grad(f, v, e=1e-3):
    g = np.stack([f(v + np.eye(3)[i] * e) - f(v - np.eye(3)[i] * e) for i in range(3)], -1); return g / np.maximum(L(g)[:, None], 1e-9)
def relax(f, v, t, it=14, k=.55):
    n = len(v); E = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); E = np.unique(np.sort(E, 1), axis=0); deg = np.zeros(n); np.add.at(deg, E[:, 0], 1); np.add.at(deg, E[:, 1], 1)
    for _ in range(it):
        s = np.zeros_like(v); np.add.at(s, E[:, 0], v[E[:, 1]]); np.add.at(s, E[:, 1], v[E[:, 0]]); m = s / deg[:, None]; g = grad(f, v); d = m - v; d -= (d * g).sum(-1, keepdims=True) * g; v = v + d * k; v = v - f(v)[:, None] * grad(f, v) * .9
    return v
def ao(fs, v, n):
    o = np.zeros(len(v)); w = 0
    for i, r in enumerate([.05, .12, .25, .45]):
        q = v + n * r; d = np.min([f(q) for f in fs], 0); k = .5 ** i; o += np.clip((r - d) / r, 0, 1) * k; w += k
    return np.clip(1 - o / w * 1.15, 0, 1)

def decim(v, t, target):
    import bpy
    me = bpy.data.meshes.new('d'); me.from_pydata(v.tolist(), [], t.tolist()); o = bpy.data.objects.new('d', me); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, target / len(t)); m.use_symmetry = True; m.symmetry_axis = 'X'; dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg).to_mesh(); V = np.array([x.co[:] for x in e.vertices]); T = np.array([p.vertices[:] for p in e.polygons]); bpy.data.objects.remove(o); return V, T

BONES = {'hips': ((0, .55, 0), (0, .95, 0)), 'chest': ((0, .95, 0), (0, 1.5, 0)), 'armL': ((.52, 1.20, .05), (.80, .74, .20)), 'armR': ((-.52, 1.20, .05), (-.80, .74, .20)), 'legL': ((.37, .42, .04), (.39, .06, .22)), 'legR': ((-.37, .42, .04), (-.39, .06, .22)),
 't1': ((0, .60, -.42), (0, .50, -.86)), 't2': ((0, .50, -.86), (0, .47, -1.30)), 't3': ((0, .47, -1.30), (0, .62, -1.72)), 't4': ((0, .62, -1.72), (0, 1.26, -2.22))}
def weights(v):
    names = list(BONES); D = []
    sig = dict(hips=.36, chest=.32, armL=.13, armR=.13, legL=.17, legR=.17, t1=.22, t2=.17, t3=.15, t4=.15)
    for n in names:
        a, b = map(np.array, BONES[n]); ba = b - a; t = np.clip(((v - a) @ ba) / (ba @ ba), 0, 1); D.append(L(v - a - t[:, None] * ba) / sig[n])
    D = np.stack(D, 1); W = np.exp(-D ** 2 * .9) + 1e-9
    for n in ('t1', 't2', 't3', 't4'): W[:, names.index(n)] *= np.clip((-.18 - v[:, 2]) * 5, 0, 1)
    for n, s in (('armL', 1), ('armR', -1)): W[:, names.index(n)] *= np.clip((v[:, 0] * s - .40) * 7, 0, 1) * np.clip((v[:, 1] - .5) * 6, 0, 1)
    for n, s in (('legL', 1), ('legR', -1)): W[:, names.index(n)] *= np.clip((.62 - v[:, 1]) * 5, 0, 1) * np.clip(v[:, 0] * s * 8 + .5, 0, 1)
    idx = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, idx, 1); w /= w.sum(1, keepdims=True); return idx, w

def glb(path, meshes):
    """tiny GLB writer: list of dict(name,pos,nrm,idx,col?,joints?,weights?)"""
    bufs = []; views = []; acc = []; ms = []; nodes = []; off = 0
    def add(a, comp, typ, target):
        nonlocal off
        b = a.tobytes(); pad = (4 - len(b) % 4) % 4; views.append(dict(buffer=0, byteOffset=off, byteLength=len(b), target=target)); bufs.append(b + b'\0' * pad); off += len(b) + pad
        d = dict(bufferView=len(views) - 1, componentType=comp, count=len(a) if a.ndim > 1 else a.size, type=typ)
        if typ == 'VEC3' and comp == 5126: d['min'] = a.min(0).tolist(); d['max'] = a.max(0).tolist()
        acc.append(d); return len(acc) - 1
    for m in meshes:
        at = dict(POSITION=add(m['pos'].astype(np.float32), 5126, 'VEC3', 34962), NORMAL=add(m['nrm'].astype(np.float32), 5126, 'VEC3', 34962))
        if 'col' in m: at['COLOR_0'] = add(m['col'].astype(np.float32), 5126, 'VEC4', 34962)
        if 'uv' in m: at['TEXCOORD_0'] = add(m['uv'].astype(np.float32), 5126, 'VEC2', 34962)
        if 'j' in m: at['JOINTS_0'] = add(m['j'].astype(np.uint8), 5121, 'VEC4', 34962); at['WEIGHTS_0'] = add(m['w'].astype(np.float32), 5126, 'VEC4', 34962)
        ms.append(dict(name=m['name'], primitives=[dict(attributes=at, indices=add(m['idx'].astype(np.uint32).ravel(), 5125, 'SCALAR', 34963))])); nodes.append(dict(name=m['name'], mesh=len(ms) - 1))
    js = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=ms, buffers=[dict(byteLength=off)], bufferViews=views, accessors=acc)).encode(); js += b' ' * ((4 - len(js) % 4) % 4); bb = b''.join(bufs)
    open(path, 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bb)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(bb), 0x004E4942) + bb)

def patch(f, cx, cy, w, h, nx, ny, off):
    u, v = np.meshgrid(np.linspace(-1, 1, nx), np.linspace(-1, 1, ny)); x = cx + u.ravel() * w / 2; y = cy + v.ravel() * h / 2; lo = np.full_like(x, .1); hi = np.full_like(x, 2.0)
    for _ in range(40): m = (lo + hi) / 2; ins = f(np.stack([x, y, m], -1)) < 0; lo = np.where(ins, m, lo); hi = np.where(ins, hi, m)
    p = np.stack([x, y, hi], -1); n = grad(f, p); p = p + n * off; t = []
    for j in range(ny - 1):
        for i in range(nx - 1): a = j * nx + i; t += [(a, a + 1, a + nx + 1), (a, a + nx + 1, a + nx)]
    return p, n, np.array(t), np.stack([u.ravel() * .5 + .5, v.ravel() * .5 + .5], -1)

if __name__ == '__main__':
    parts = []
    for name, f, lo, hi, h, tgt in [('head', head, (-1.5, 1.1, -1.2), (1.5, 3.3, 1.4), .05, 5200), ('body', body, (-1.3, -.1, -2.6), (1.3, 1.9, 1.0), .042, 6400), ('gill', gill, (-.3, -.4, -.3), (1.4, .6, .3), .04, 620)]:
        v, t = mesh(f, lo, hi, h); v = relax(f, v, t, 10)
        v, t = decim(v, t, tgt); v = relax(f, v, t, 8, .4); n = grad(f, v)
        # orientation
        fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); flip = (fn * n[t[:, 0]]).sum(-1).mean() < 0
        if flip: t = t[:, ::-1]
        o = ao([head, body] if name != 'gill' else [gill], v, n); col = np.stack([o, o, o, np.ones(len(v))], -1); d = dict(name=name, pos=v, nrm=n, idx=t, col=col)
        if name == 'body': d['j'], d['w'] = weights(v)
        parts.append(d); print(name, len(v), len(t), 'ao', o.min().round(2), o.mean().round(2), flush=True)
    for nm, cx, cy, w, h, nx, ny in [('mouth', 0, 1.80, .78, .56, 22, 16), ('eyeL', .45, 2.17, .62, .62, 14, 14), ('eyeR', -.45, 2.17, .62, .62, 14, 14)]:
        p, n, t, uv = patch(head, cx, cy, w, h, nx, ny, .008); parts.append(dict(name=nm, pos=p, nrm=n, idx=t, uv=uv))
    glb(OUT + 'axi_raw.glb', parts); json.dump(dict(bones={k: [list(a), list(b)] for k, (a, b) in BONES.items()}), open(OUT + 'axi_bones.json', 'w'))
    # surface distances for face features (front of the head along +Z)
    for x, y in [(.44, 2.16), (.0, 1.9), (.76, 1.84), (0, 1.0)]:
        f = body if y < 1.4 else head; zs = np.linspace(2, 0, 4001); p = np.stack([np.full_like(zs, x), np.full_like(zs, y), zs], -1); d = f(p); i = np.argmax(d < 0); print('front', x, y, round(float(zs[i]), 3), grad(f, p[i:i + 1])[0].round(3))
