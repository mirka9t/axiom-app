import sys, importlib; from look import *; from kit import *
mod, fn, cams = sys.argv[1], sys.argv[2], eval(sys.argv[3]); m = importlib.import_module(mod)
clear(); b = getattr(m, fn)(); o = build(b, 'x')
mt = bpy.data.materials.new('chk'); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); out = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); g = nt.nodes.new('ShaderNodeNewGeometry'); mx = nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'
mx.inputs[6].default_value = (.5,.5,.55,1); mx.inputs[7].default_value = (1,.05,.05,1); nt.links.new(g.outputs['Backfacing'], mx.inputs[0]); 
dp = nt.nodes.new('ShaderNodeVectorMath'); dp.operation='DOT_PRODUCT'; nt.links.new(g.outputs['Normal'], dp.inputs[0]); nt.links.new(g.outputs['Incoming'], dp.inputs[1]); mul = nt.nodes.new('ShaderNodeMath'); mul.operation='MULTIPLY_ADD'; nt.links.new(dp.outputs['Value'], mul.inputs[0]); mul.inputs[1].default_value=.8; mul.inputs[2].default_value=.2
nt.links.new(mx.outputs[2], e.inputs[0]); nt.links.new(mul.outputs[0], e.inputs[1]); nt.links.new(e.outputs[0], out.inputs[0])
tot=0
for k, x in o.items(): x.data.materials.clear(); x.data.materials.append(mt); t=tris(x); tot+=t; print(k, t)
print('TOTAL', tot)
world((0,0,0),0)
for i,(l,t,f) in enumerate(cams): cam(l,t,f); render(f'/home/claude/axiom3d/render/nc_{fn}_{i}.png', 1000, 760, 4)
