import bpy, math
from mathutils import Vector
def mat(name, col=(.6,.6,.7), rough=.75, metal=0, emit=None, strength=0, vcol=True):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; p = nt.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*col, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    if emit: p.inputs['Emission Color'].default_value = (*emit, 1); p.inputs['Emission Strength'].default_value = strength
    if vcol and not emit:
        a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs[0].default_value = 1
        mix.inputs[6].default_value = (*col, 1); nt.links.new(a.outputs['Color'], mix.inputs[7]); nt.links.new(mix.outputs[2], p.inputs['Base Color'])
    return m
PAL = dict(
 stone=dict(col=(.50,.47,.60)), roof=dict(col=(.22,.19,.36), rough=.5), gold=dict(col=(.9,.6,.25), rough=.3, metal=1), metal=dict(col=(.42,.40,.56), rough=.4, metal=.2), rock=dict(col=(.20,.17,.30), rough=.9),
 window=dict(emit=(1,.62,.28), strength=7), portal=dict(emit=(1,.72,.42), strength=16), crystal=dict(emit=(1,.62,.95), strength=9), dome=dict(emit=(.75,.62,1), strength=1.1))
def assign(objs, pal=PAL):
    for k, o in objs.items(): o.data.materials.clear(); o.data.materials.append(mat(k, **pal.get(k, dict())))
def world(col=(.10,.075,.24), s=1.0):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (*col, 1); bg.inputs[1].default_value = s
def sun(dirv, col, s, ang=.05):
    l = bpy.data.lights.new('sun', 'SUN'); l.color = col; l.energy = s; l.angle = ang; o = bpy.data.objects.new('sun', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = Vector(dirv).to_track_quat('-Z', 'Y').to_euler(); return o
def cam(loc, look, fov=35):
    c = bpy.data.cameras.new('c'); c.angle = math.radians(fov); o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.camera = o; c.clip_end = 2000; return o
def render(path, w=900, h=700, spp=48):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = spp; s.cycles.use_denoising = True; s.cycles.max_bounces = 5; s.render.resolution_x = w; s.render.resolution_y = h; s.render.filepath = path; s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except Exception as e: print(e)
    bpy.ops.render.render(write_still=True)
