from citadel import *; from look import *; import time
clear(); b = citadel(); o = build(b, 'cit'); assign(o); world()
sun((-.55,.75,-.5), (.72,.6,1), 2.2); sun((.6,.7,-.25), (.45,.5,1), .7)
cam((-14,-88,9), (1,0,12), 36); t=time.time(); render('/home/claude/axiom3d/render/cit1.png', 900, 760, 40); print('t', time.time()-t)
