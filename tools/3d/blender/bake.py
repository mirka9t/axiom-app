# usage: python3 bake.py <module> <func> <name> [size] [spp] [scale]
import sys, os, time, json, importlib, math
import numpy as np
from kit import *; from look import *
OUT = '/home/claude/axiom3d/out/'
ALB = dict(stone=(.52,.48,.63,0), roof=(.235,.20,.40,.35), gold=(.95,.66,.30,1), metal=(.46,.43,.62,.6), rock=(.25,.21,.36,0), tile=(.13,.42,.62,.7), leaf=(.35,.30,.62,0), glassy=(.4,.45,.8,1), dark=(.13,.11,.22,.3), moss=(.40,.42,.40,0), white=(.80,.78,.88,.2), brick=(.60,.47,.42,0))
OPAQUE = set(ALB)

def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = name; o.data.name = name; return o

def tint(o, rgba):
    a = o.data.color_attributes['Col']; n = len(a.data); buf = np.zeros(n * 4, np.float32); a.data.foreach_get('color', buf); buf = buf.reshape(-1, 4)
    buf[:, :3] *= np.array(rgba[:3], np.float32); buf[:, 3] = rgba[3]; a.data.foreach_set('color', buf.ravel())

def lightmap_uv(o, size, back=.5):
    me = o.data; uv = me.uv_layers.new(name='LM'); me.uv_layers.active = uv
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.average_islands_scale(); 
    bpy.ops.object.mode_set(mode='OBJECT')
    # shrink islands nobody looks at: rear faces and undersides
    bm = bmesh.new(); bm.from_mesh(me); L = bm.loops.layers.uv['LM']; bm.faces.ensure_lookup_table(); seen = [False] * len(bm.faces)
    for f0 in bm.faces:
        if seen[f0.index]: continue
        st = [f0]; seen[f0.index] = True; isl = []
        while st:
            f = st.pop(); isl.append(f)
            for l in f.loops:
                for l2 in l.edge.link_loops:
                    g = l2.face
                    if seen[g.index]: continue
                    if (l[L].uv - l2.link_loop_next[L].uv).length < 1e-5 and (l.link_loop_next[L].uv - l2[L].uv).length < 1e-5: seen[g.index] = True; st.append(g)
        A = sum(f.calc_area() for f in isl) or 1e-9; n = sum((f.normal * f.calc_area() for f in isl), Vector()) / A; c = sum((f.calc_center_median() * f.calc_area() for f in isl), Vector()) / A
        k = 1.0
        if n.y > .35: k = back
        if c.z < -8: k *= .6
        if c.z < -16: k *= .6
        if n.z < -.6: k *= .6
        if k != 1:
            m = sum((l[L].uv for f in isl for l in f.loops), Vector((0, 0))) / sum(len(f.loops) for f in isl)
            for f in isl:
                for l in f.loops: l[L].uv = m + (l[L].uv - m) * k
    bm.to_mesh(me); bm.free()
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=1.6 / size, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')

def denoise(arr):
    """OpenImageDenoise through Blender's compositor (arr: HxWx3 float)"""
    h, w, _ = arr.shape; img = bpy.data.images.new('dn_in', w, h, float_buffer=True); buf = np.ones((h, w, 4), np.float32); buf[..., :3] = arr; img.pixels.foreach_set(buf.ravel()); img.update()
    p = OUT + '_dn.exr'; img.filepath_raw = p; img.file_format = 'OPEN_EXR'; img.save()
    sc = bpy.data.scenes.new('dn'); sc.render.resolution_x = w; sc.render.resolution_y = h; sc.render.resolution_percentage = 100
    ng = bpy.data.node_groups.new('dnc', 'CompositorNodeTree'); sc.compositing_node_group = ng
    ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    i = ng.nodes.new('CompositorNodeImage'); i.image = bpy.data.images.load(p); d = ng.nodes.new('CompositorNodeDenoise'); o = ng.nodes.new('NodeGroupOutput'); ng.links.new(i.outputs[0], d.inputs[0]); ng.links.new(d.outputs[0], o.inputs[0])
    sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.filepath = OUT + '_dn_out.exr'; sc.view_settings.view_transform = 'Raw'
    cam = bpy.data.objects.new('dc', bpy.data.cameras.new('dc')); sc.collection.objects.link(cam); sc.camera = cam; sc.render.engine = 'BLENDER_WORKBENCH' if False else 'CYCLES'; sc.cycles.samples = 1
    bpy.ops.render.render(write_still=True, scene=sc.name); r = bpy.data.images.load(OUT + '_dn_out.exr'); out = np.zeros(w * h * 4, np.float32); r.pixels.foreach_get(out); bpy.data.scenes.remove(sc); return out.reshape(h, w, 4)[..., :3]

def bake_channel(o, size, spp):
    img = bpy.data.images.new('bk', size, size, float_buffer=True); 
    for m in o.data.materials:
        nt = m.node_tree; t = nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage'); t.name = 'BK'; t.image = img; nt.nodes.active = t; t.select = True
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = spp; s.cycles.max_bounces = 4; s.cycles.diffuse_bounces = 3; s.cycles.use_adaptive_sampling = False; s.cycles.sample_clamp_indirect = 6; s.cycles.sample_clamp_direct = 0; s.cycles.device = 'CPU'
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    s.render.bake.margin = 5; s.render.bake.margin_type = 'EXTEND'
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, use_clear=True, margin=5)
    a = np.zeros(size * size * 4, np.float32); img.pixels.foreach_get(a); return a.reshape(size, size, 4)[..., :3]

def prepare(mod, fn, name, size):
    """model + lightmap UVs, saved once so single light channels can be baked again later"""
    t0 = time.time(); m = importlib.import_module(mod); clear(); b = getattr(m, fn)(); objs = build(b, name); cfg = getattr(m, 'LIGHT', {}).get(fn, {})
    print('built', round(time.time() - t0, 1), {k: tris(v) for k, v in objs.items()}, flush=True); ops = [o for k, o in objs.items() if k in ALB]
    for k, o in objs.items():
        if k in ALB: tint(o, ALB[k])
    base = join(ops, 'base'); lightmap_uv(base, size, cfg.get('back', .5)); base.data.materials.clear(); base.data.materials.append(mat('base', (1, 1, 1), .85))
    for p in base.data.polygons: p.material_index = 0
    EM = {k: o for k, o in objs.items() if k not in ALB}
    for k, o in EM.items(): o.data.materials.clear(); o.data.materials.append(mat('e_' + k, emit=(1, 1, 1), strength=0)); o.name = k
    bpy.ops.wm.save_as_mainfile(filepath=OUT + name + '_lm.blend'); json.dump({k: tris(o) for k, o in [('base', base), *EM.items()]}, open(OUT + name + '_tris.json', 'w'))
    # export: uv0 = lightmap for the base, own uv for the glow meshes
    base.data.uv_layers.remove(base.data.uv_layers['UVw'])
    for o in bpy.data.objects:
        if o.type == 'MESH': o.data.materials.clear()
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in bpy.data.objects if o.type == 'MESH']
    bpy.ops.export_scene.gltf(filepath=OUT + name + '_raw.glb', use_selection=True, export_normals=False, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_yup=True, export_texcoords=True, export_animations=False)

def bake_all(mod, fn, name, size, spp, chs='RGB'):
    t0 = time.time(); cfg = getattr(importlib.import_module(mod), 'LIGHT', {}).get(fn, {}); bpy.ops.wm.open_mainfile(filepath=OUT + name + '_lm.blend'); base = bpy.data.objects['base']; mats = {m.name[2:]: m for m in bpy.data.materials if m.name.startswith('e_')}
    def setE(d):
        for k, mm in mats.items(): mm.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = d.get(k, 0)
    world((1, 1, 1), 0); bg = bpy.context.scene.world.node_tree.nodes['Background']; SU = cfg.get('suns', [((-.55, .75, -.5), 2.2, .3)]); suns = [sun(d, (1, 1, 1), 0, a) for d, st, a in SU]; pts = {'G': [], 'B': []}
    for ch, loc, e, rad in cfg.get('points', []): l = bpy.data.lights.new('p', 'POINT'); l.energy = 0; l.shadow_soft_size = rad; q = bpy.data.objects.new('p', l); q.location = loc; bpy.context.scene.collection.objects.link(q); pts[ch].append((l, e))
    warm = cfg.get('warm', dict(window=7, portal=18, dome=.7)); beam = cfg.get('beam', dict(crystal=16))
    for ci, ch in enumerate('RGB'):
        if ch not in chs: continue
        bg.inputs[1].default_value = cfg.get('sky', .5) if ch == 'R' else 0
        for o, (d, st, a) in zip(suns, SU): o.data.energy = st if ch == 'R' else 0
        for c2 in pts:
            for l, e in pts[c2]: l.energy = e if c2 == ch else 0
        setE({} if ch == 'R' else warm if ch == 'G' else beam); a = bake_channel(base, size, spp[ci]); m0 = float(a.mean()); a = denoise(a).mean(axis=2); np.save(OUT + name + '_' + ch + '.npy', a.astype(np.float16)); print(' baked', name, ch, round(time.time() - t0, 1), 'mean', round(m0, 3), flush=True)

def compose(name):
    from PIL import Image; chans = [np.load(OUT + name + '_' + c + '.npy').astype(np.float32) for c in 'RGB']; scales = [float(max(1e-3, np.percentile(c[c > 1e-4], 99.6) if (c > 1e-4).any() else 1)) for c in chans]
    im = np.stack([np.sqrt(np.clip(c / s, 0, 1)) for c, s in zip(chans, scales)], -1); Image.fromarray((im[::-1] * 255 + .5).astype(np.uint8)).save(OUT + name + '_lm.png'); json.dump(dict(scales=scales, tris=json.load(open(OUT + name + '_tris.json'))), open(OUT + name + '.json', 'w')); print('done', name, [round(s, 2) for s in scales], flush=True)

if __name__ == '__main__':
    # python3 bake.py <module> <func> <size> <spp r,g,b> [channels] [keep]
    a = sys.argv; mod, fn, size = a[1], a[2], int(a[3]); sp = tuple(int(x) for x in a[4].split(',')); chs = a[5] if len(a) > 5 else 'RGB'
    if not (len(a) > 6 and a[6] == 'keep'): prepare(mod, fn, fn, size)
    bake_all(mod, fn, fn, size, sp, chs); compose(fn)
