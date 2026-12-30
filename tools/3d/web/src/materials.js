/* AXIOM 3D — materials. Everything static is lit by light baked in Blender (three channels: R sky + moon,
   G golden windows, B the beam), so phones only pay for one texture read; the channels can be dimmed live. */
import * as THREE from 'three';
import { NOISE, SKY, VERT_WORLD } from './glsl.js';
const V3 = (a, b, c) => new THREE.Vector3(a, b, c), C = (h, k = 1) => { const c = new THREE.Color(h); return V3(c.r * k, c.g * k, c.b * k) };
export { C as lin };

/* 64 x 64 x 64 random values; the sampler blends between them */
function noiseTex() { const n = 64, d = new Uint8Array(n * n * n); let a = 0x2545F491; for (let i = 0; i < d.length; i++) { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; d[i] = a >>> 24 } const t = new THREE.Data3DTexture(d, n, n, n); t.format = THREE.RedFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t }
/* uniforms shared by reference: change once, every material follows */
export const G = {
  uTime: { value: 0 }, uCam: { value: V3(0, 0, 0) },
  uSkyTop: { value: C('#04030f') }, uSkyMid: { value: C('#120b36') }, uSkyLow: { value: C('#3c2a86') }, uSkyFloor: { value: C('#170e42') },
  uGlowCol: { value: C('#a07cff', .22) }, uGlowDir: { value: V3(0, .05, -1).normalize() },
  uFogD: { value: .0016 }, uFogH: { value: -10 }, uFogA: { value: .95 },
  uCool: { value: C('#8f86ff', 1.0) }, uWarm: { value: C('#ffab5e', 1.0) }, uBeam: { value: C('#ff9cf0', 1.0) },
  uWin: { value: 1 }, uBeamP: { value: 1 }, uRim: { value: C('#9d7bff', .55) }, uLit: { value: 1 },
  uN3: { value: noiseTex() }, uSpark: { value: new THREE.Vector4(0, 0, 0, 0) }, uSparkC: { value: C('#ffd0f0') }
};
const use = (extra) => Object.assign({}, G, extra);

export function baked(tex, scales, o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: o.side || THREE.FrontSide, uniforms: use({ uLM: { value: tex }, uS: { value: V3(...(scales || [1, 1, 1])) }, uGain: { value: o.gain || 1 }, uDet: { value: o.detail === undefined ? .5 : o.detail }, uAlb: { value: C(o.tint || '#ffffff') }, uWarmK: { value: o.warm === undefined ? 1 : o.warm }, uRimK: { value: o.rim === undefined ? 1 : o.rim }, uBK: { value: o.beamK === undefined ? 1 : o.beamK }, uRock: { value: o.rock ? 1 : 0 }, uNear: { value: o.near ? 1 : 0 }, uFoot: { value: new THREE.Vector2(...(o.foot || [-9999, -9998])) } }),
    vertexShader: VERT_WORLD, fragmentShader: /* glsl */`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;
uniform sampler2D uLM;uniform float uRock,uNear,uBK;uniform vec3 uS,uCool,uWarm,uBeam,uRim,uAlb,uSparkC;uniform vec4 uSpark;uniform float uWin,uBeamP,uGain,uDet,uWarmK,uRimK;uniform vec2 uFoot;${NOISE}${SKY}
void main(){vec3 L=texture(uLM,vUv).rgb;L=L*L*uS;vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.));vec3 v=normalize(uCam-vW);float dist=length(uCam-vW);
  vec3 alb=max(vC.rgb,vec3(0.))*uAlb;
  /* stone courses and grain, fading out with distance */
  float k=uDet*exp(-dist*.012)*smoothstep(.27,.37,dot(vC.rgb,vec3(.34)));if(k>.02){vec3 a=abs(n);vec2 q=a.y>.7?vW.xz:(a.x>a.z?vW.zy:vW.xy);q*=1.15;float row=floor(q.y);vec2 b=vec2(q.x*.55+mod(row,2.)*.5,q.y);vec2 f=fract(b);vec2 w=fwidth(b)*1.2+.02;float line=smoothstep(0.,w.y+.05,f.y)*smoothstep(0.,w.x+.03,f.x);
    float g=h21(floor(b)+7.)*.16-.08+(vnoise2(q*6.)-.5)*.12;alb*=1.+k*(g+(line-1.)*.32*(1.-smoothstep(.25,.7,max(w.x,w.y))));}
  if(uRock>.5){ /* chiselled rock: thin cracks, broad facets and grain */ float s=uNear>.5?1.:.07;vec3 q=vW*s;float w1=vnoise(q*.75+vnoise(q*2.1)*.5),w2=vnoise(q*1.9+7.);float cr=min(abs(w1-.5)*3.2,abs(w2-.5)*4.5);float ck=smoothstep(0.,.16,cr);float g2=uNear>.5?(vnoise(q*9.)-.5)*.5+(vnoise(q*23.)-.5)*.4:(vnoise(q*7.)-.5)*.35;float f=(vnoise(q*.55+3.)-.5);
    float k2=uNear>.5?1.:.55;alb*=1.+k2*(g2*.45+f*.6);L.r*=mix(1.,.74+.26*ck,k2)*(1.+k2*(f*.7+g2*.35));}
  vec3 light=uCool*L.r+uWarm*(L.g*uWin*uWarmK)+uBeam*(L.b*uBeamP*uBK);
  vec3 sp=uSpark.xyz-vW;float sd=dot(sp,sp);light+=uSparkC*uSpark.w*max(dot(n,normalize(sp)),0.)/(1.+sd*.12);
  float fr=spow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 col=alb*light*uGain+uRim*fr*(.06+L.r*.55)*(.35+.65*clamp(n.y*.5+.6,0.,1.))*uRimK;
  /* polished bits (gold, slate, glazed tiles) */
  if(vC.a>.05){vec3 h=normalize(v+normalize(vec3(.55,.55,-.35)));float s=spow(max(dot(n,h),0.),mix(12.,46.,vC.a));col+=(uCool*.5+vec3(.2))*s*vC.a*(.3+L.r*1.6)*(.5+vC.rgb);col+=skyGrad(reflect(-v,n))*vC.a*.22*(.3+fr);}
  /* the foot melts into exactly the sky behind it, so the end of the land is never seen */
  col=applyFog(col,vW);float ft=smoothstep(uFoot.x,uFoot.y,vW.y);if(ft<1.)col=mix(skyGrad(-v),col,ft);o=vec4(col,1.);}` }) }

/* windows: gold light, lead lines, a little life; vC.r = random id, lit when id < uLit */
export function windows(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: use({ uA: { value: C(o.a || '#ffb45e', o.k || 3.2) }, uB: { value: C(o.b || '#ff7a3c', (o.k || 3.2) * .55) }, uDim: { value: o.dim === undefined ? .16 : o.dim } }),
    vertexShader: VERT_WORLD, fragmentShader: /* glsl */`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform vec3 uA,uB;uniform float uLit,uWin,uDim;${NOISE}${SKY}
void main(){float id=vC.r;vec2 u=vUv;float dist=length(uCam-vW);
  float t=uTime*.35+id*40.;float fl=.86+.14*sin(t)+.05*sin(t*3.7);
  float on=smoothstep(id-.02,id+.02,uLit*1.05);
  vec2 g=abs(fract(u*vec2(2.,4.))-.5);float w=.06+dist*.0009;float lead=smoothstep(0.,w,.5-max(g.x,g.y));lead=mix(1.,lead,exp(-dist*.02)*.8);
  float grad=.55+.75*smoothstep(1.,.0,u.y)+.25*exp(-spow((u.x-.5)*2.6,2.));
  vec3 c=mix(uB,uA,clamp(grad,0.,1.3)*(.75+.25*id))*grad*fl*lead*mix(uDim,1.,on)*(.35+.65*uWin);
  o=vec4(applyFog(c,vW),1.);}` }) }

export function portal(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: use({ uK: { value: o.k || 1 } }), vertexShader: VERT_WORLD, fragmentShader: /* glsl */`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform float uK,uWin;${NOISE}${SKY}
void main(){vec2 u=vUv;float x=(u.x-.5)*2.;float r=length(vec2(x*.9,(u.y-.38)*1.5));float n=fbm(vec3(u*vec2(3.,2.)-vec2(0.,uTime*.08),uTime*.06),4);
  float rays=.75+.25*sin(x*18.+n*5.)*exp(-u.y*1.5);vec3 c=mix(vec3(1.,.88,.66)*4.6,vec3(1.,.50,.20)*2.2,smoothstep(.0,1.05,r+n*.25-.12))*rays;
  o=vec4(applyFog(c*uK*uWin,vW),1.);}` }) }

export function crystal(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: use({ uA: { value: C(o.a || '#ffd9ff', o.k || 3.4) }, uB: { value: C(o.b || '#b06bff', (o.k || 3.4) * .6) } }), vertexShader: VERT_WORLD, fragmentShader: /* glsl */`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform vec3 uA,uB;uniform float uBeamP;${NOISE}${SKY}
void main(){vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.)),v=normalize(uCam-vW);float f=spow(1.-abs(dot(n,v)),1.6);float s=.5+.5*sin(vW.y*1.6-uTime*2.2);
  vec3 c=mix(uB,uA,clamp(f+.35+.25*s*s,0.,1.))*(.45+.65*uBeamP);o=vec4(applyFog(c,vW),1.);}` }) }

export function domeGlass(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: use({ uA: { value: C(o.a || '#8f86ff') }, uW: { value: C(o.w || '#ffc27a', 1.4) } }), vertexShader: VERT_WORLD, fragmentShader: /* glsl */`precision highp float;in vec3 vW;in vec2 vUv;in vec4 vC;out vec4 o;uniform vec3 uA,uW;uniform float uWin;${NOISE}${SKY}
void main(){vec3 n=snorm(cross(dFdx(vW),dFdy(vW)),vec3(0.,1.,0.)),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float f=spow(1.-abs(dot(n,v)),2.2);
  vec3 r=skyGrad(reflect(-v,n))*1.5;float gl=spow(max(dot(reflect(-v,n),normalize(vec3(.5,.7,-.2))),0.),18.);
  float warm=(.25+.75*vC.r)*(.55+.45*(1.-vUv.y))*(vC.b>.5?1.:.6);
  vec3 c=uA*(.10+.18*vC.g)+uW*warm*.42*uWin+r*(.35+.9*f)+uA*gl*1.4+uA*f*.35;o=vec4(applyFog(c,vW),1.);}` }) }

/* ---------- sky dome: gradient, baked nebula masks, sharp stars ---------- */
export function skyDome(neb) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: use({ uNeb: { value: neb }, uNA: { value: C('#6a46ff', .55) }, uNB: { value: C('#ff6fd8', .30) }, uNC: { value: C('#5fb4ff', .30) }, uStarK: { value: 1 }, uNebK: { value: 1 } }),
    vertexShader: /* glsl */`out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader: /* glsl */`precision highp float;in vec3 vD;out vec4 o;uniform sampler2D uNeb;uniform vec3 uNA,uNB,uNC;uniform float uStarK,uNebK;${NOISE}${SKY}
void main(){vec3 d=normalize(vD);vec3 c=skyGrad(d);vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);
  vec4 n=textureLod(uNeb,uv,0.);/* no mip choice across the seam behind you */float up=smoothstep(-.12,.2,d.y);
  c+=(uNA*n.r+uNB*n.g*n.g+uNC*n.b*n.b)*uNebK*up;c*=1.-.35*n.a*up;
  o=vec4(c,1.);}` }) }

/* nebula masks: R violet cloud, G rose cloud, B blue band, A dust — painted once into a texture */
export function bakeNebula(renderer, w = 1024) {
  const rt = new THREE.WebGLRenderTarget(w, w / 2, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); rt.texture.wrapS = THREE.RepeatWrapping;
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, uniforms: { uN3: G.uN3 }, vertexShader: `out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: /* glsl */`precision highp float;in vec2 vU;out vec4 o;${NOISE}
void main(){float a=(vU.x-.5)*6.2831853,e=(vU.y-.5)*3.14159265;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));
  vec3 q=d*2.2+vec3(3.1);float w1=fbm(q*1.3,5);vec3 p=q+vec3(w1*1.6,w1*1.1,-w1);
  float A=smoothstep(.42,.85,fbm(p*1.25,6)),B=smoothstep(.45,.9,fbm(p*1.7+9.,6));
  /* a milky way: a tilted great circle */
  vec3 ax=normalize(vec3(.62,.60,-.30));float band=exp(-spow(dot(d,ax)*3.2+(fbm(q*2.,4)-.5)*.9,2.));
  float Cc=band*(.35+.9*fbm(p*2.6,6));float dust=smoothstep(.5,.78,fbm(p*3.1+4.,6))*band;
  o=vec4(A*.9+band*.25,B,Cc,dust);}` });
  const cam = new THREE.Camera(), sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.add(q); const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(sc, cam); renderer.setRenderTarget(old); m.dispose(); return rt.texture }

/* ---------- planets ---------- */
export const LOOKS = { mauve: 0, ocean: 1, gas: 2, ice: 3, desert: 4, lava: 5, jungle: 6, tech: 7, neural: 8, toxic: 9, gold: 10, moon: 11, nebula: 12, forest: 13 };
const SURF = /* glsl */`
vec3 surf(vec3 d,int k,vec3 A,vec3 B,vec3 Cc,out float em){em=0.;float n=fbm(d*2.4+uSeed,6),c=fbm(d*4.2+n*1.6+uSeed*1.7,6),r=ridged(d*3.1+uSeed,6),la=abs(d.y);vec3 o;
  if(k==1){float l=smoothstep(.52,.56,n);o=mix(mix(vec3(.02,.09,.30),vec3(.05,.28,.55),smoothstep(.3,.52,n)),mix(vec3(.10,.32,.20),vec3(.46,.42,.26),smoothstep(.56,.72,n)),l);o=mix(o,vec3(.9,.95,1.),smoothstep(.55,.78,c)*.85);o=mix(o,vec3(.9,.95,1.),smoothstep(.82,.93,la+n*.1));}
  else if(k==2){float b=sin(d.y*17.+n*5.+fbm(vec3(d.x*2.,d.y*9.,d.z*2.)+uSeed,5)*6.);o=mix(A,B,b*.5+.5);o=mix(o,Cc,smoothstep(.55,.85,c)*.6);vec3 s=d-normalize(vec3(.55,-.28,.75));float sp=length(s*vec3(1.,2.1,1.));o=mix(o,vec3(1.,.55,.38),(1.-smoothstep(.12,.3,sp))*.75);}
  else if(k==3){o=mix(vec3(.72,.86,1.),A,n*.6);o=mix(o,vec3(.16,.34,.62),(1.-smoothstep(0.,.05,abs(r-.62)))*.8);o=mix(o,vec3(1.),smoothstep(.7,.9,la));}
  else if(k==4){float b=sin(d.y*9.+n*7.);o=mix(vec3(.86,.56,.30),vec3(.52,.24,.12),b*.5+.5);o=mix(o,vec3(.98,.82,.55),smoothstep(.6,.8,r));}
  else if(k==5){o=mix(vec3(.06,.02,.03),vec3(.22,.08,.07),n);float cr=1.-smoothstep(0.,.07,abs(n-.5));em=cr*(.6+.8*c);o+=vec3(1.,.34,.06)*cr;}
  else if(k==6||k==13){o=mix(vec3(.03,.18,.10),vec3(.30,.62,.26),smoothstep(.35,.7,n));if(k==13)o=mix(vec3(.02,.20,.18),vec3(.20,.66,.50),smoothstep(.35,.7,n));o=mix(o,vec3(.95,1.,.95),smoothstep(.56,.8,c)*.75);}
  else if(k==7){vec3 g=abs(fract(d*7.)-.5);float l=smoothstep(.45,.495,max(max(g.x,g.y),g.z));o=mix(vec3(.02,.05,.14),vec3(.05,.14,.32),n);em=l*(.35+.65*step(.55,h31(floor(d*7.)+uSeed)));o=mix(o,A,l*.6);}
  else if(k==8){o=mix(vec3(.09,.02,.16),mix(A,B,.5)*.7,smoothstep(.35,.75,n));float f=1.-smoothstep(0.,.045,abs(c-.5));em=f*.9;o=mix(o,vec3(1.,.62,.9),f*.85);}
  else if(k==9){float b=sin(d.y*11.+n*9.);o=mix(vec3(.10,.42,.24),vec3(.56,.95,.40),b*.5+.5);o=mix(o,vec3(.85,1.,.6),smoothstep(.58,.78,c)*.6);}
  else if(k==10){float b=sin(d.y*13.+n*6.);o=mix(vec3(.98,.78,.36),vec3(.56,.32,.08),b*.5+.5);o=mix(o,vec3(1.,.95,.75),smoothstep(.62,.82,c)*.6);}
  else if(k==11){o=mix(vec3(.34,.32,.44),vec3(.72,.70,.82),n);o*=.75+.45*smoothstep(.3,.7,r);}
  else if(k==12){o=mix(A,B,smoothstep(.3,.7,n));o=mix(o,Cc,smoothstep(.5,.8,c)*.7);}
  else{o=mix(vec3(.20,.10,.40),vec3(.62,.40,.78),smoothstep(.25,.75,n));o=mix(o,vec3(.95,.62,.62),smoothstep(.5,.85,c)*.5);o*=.72+.5*smoothstep(.25,.75,r);}
  return o;}`;
export function bakePlanet(renderer, look, o = {}) {
  const w = o.size || 512, rt = new THREE.WebGLRenderTarget(w * 2, w, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); rt.texture.wrapS = THREE.RepeatWrapping; rt.texture.anisotropy = 4;
  const m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, uniforms: { uN3: G.uN3, uSeed: { value: o.seed || 1 }, uK: { value: LOOKS[look] || 0 }, uA: { value: C(o.c1 || '#7f9cff') }, uB: { value: C(o.c2 || '#c58bff') }, uC: { value: C(o.c3 || '#1b2a5a') } }, vertexShader: `out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: /* glsl */`precision highp float;in vec2 vU;out vec4 o;uniform float uSeed;uniform int uK;uniform vec3 uA,uB,uC;${NOISE}${SURF}
void main(){float a=vU.x*6.2831853,e=(vU.y-.5)*3.14159265;vec3 d=vec3(cos(a)*cos(e),sin(e),-sin(a)*cos(e));float em;vec3 c=surf(d,uK,uA,uB,uC,em);o=vec4(sqrt(clamp(c,0.,1.)),em);}` });
  const cam = new THREE.Camera(), sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.add(q); const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(sc, cam); renderer.setRenderTarget(old); m.dispose(); q.geometry.dispose(); return rt.texture }

const PV = /* glsl */`out vec3 vN,vW;out vec2 vUv;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
export function planetMat(tex, o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: use({ uT: { value: tex }, uSun: { value: V3(...(o.sun || [-.6, .1, .5])).normalize() }, uSunC: { value: C(o.sunC || '#ffd9f0', o.sunK || 1.5) }, uAmb: { value: C(o.amb || '#4a35a8', .35) }, uAtm: { value: C(o.atm || '#b79bff', o.atmK || 1.6) }, uFogK: { value: o.fog || 0 }, uSpin: { value: 0 } }), vertexShader: PV, fragmentShader: /* glsl */`precision highp float;in vec3 vN,vW;in vec2 vUv;out vec4 o;uniform sampler2D uT;uniform vec3 uSun,uSunC,uAmb,uAtm;uniform float uFogK,uSpin;${NOISE}${SKY}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);vec4 t=texture(uT,vUv+vec2(uSpin,0.));vec3 a=t.rgb*t.rgb;float ndl=dot(n,uSun);float li=smoothstep(-.18,.85,ndl);float f=1.-max(dot(n,v),0.);
  vec3 c=a*(uSunC*li*1.25+uAmb)+a*t.a*2.2;c+=uAtm*spow(f,2.6)*(smoothstep(-.35,.6,ndl)*1.15+.05);c+=uAtm*spow(f,7.)*smoothstep(-.1,.8,ndl)*2.;
  c=mix(c,skyGrad(-v),uFogK);o=vec4(c,1.);}` }) }
/* the thin shell of light around a planet */
export function atmoMat(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: use({ uSun: { value: V3(...(o.sun || [-.6, .1, .5])).normalize() }, uAtm: { value: C(o.atm || '#b79bff', o.k || 1.2) }, uPow: { value: o.pow || 3.2 } }), vertexShader: PV, fragmentShader: /* glsl */`precision highp float;in vec3 vN,vW;in vec2 vUv;out vec4 o;uniform vec3 uSun,uAtm;uniform float uPow;${NOISE}${SKY}
void main(){vec3 n=normalize(vN),v=normalize(uCam-vW);float f=max(-dot(n,v),0.);float a=spow(clamp(f*1.55,0.,1.),uPow)*(smoothstep(-.5,.7,dot(n,uSun))*.95+.05);o=vec4(uAtm*a,a);}` }) }
export function ringMat(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: use({ uA: { value: C(o.a || '#cbb4ff', o.k || 1.2) }, uB: { value: C(o.b || '#6f55d8', o.k || 1.2) }, uIn: { value: o.inner || .55 }, uC0: { value: V3(0, 0, 0) }, uPR: { value: 1 }, uSun: { value: V3(...(o.sun || [-.6, .1, .5])).normalize() } }), vertexShader: /* glsl */`out vec2 vP;out vec3 vW;void main(){vP=position.xy;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: /* glsl */`precision highp float;in vec2 vP;in vec3 vW;out vec4 o;uniform vec3 uA,uB,uC0,uSun;uniform float uIn,uPR;${NOISE}
void main(){float r=length(vP),t=(r-uIn)/(1.-uIn);if(t<0.||t>1.)discard;float b=vnoise2(vec2(t*46.,3.))*.55+vnoise2(vec2(t*150.,9.))*.45;float gap=smoothstep(.0,.03,abs(t-.62)-.022);float a=smoothstep(0.,.08,t)*smoothstep(1.,.86,t)*gap*(.28+.72*b);
  vec3 q=vW-uC0;float s=dot(q,uSun);float d=length(q-uSun*s);float sh=s<0.?smoothstep(uPR*.92,uPR*1.06,d):1.;vec3 c=mix(uB,uA,b)*(.18+.82*sh);o=vec4(c*a,a*.9);}`, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }) }

/* ---------- light shapes ---------- */
export function glowMat(o = {}) { /* soft round glow on a camera-facing quad */
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, depthTest: o.depthTest !== false, blending: THREE.AdditiveBlending, uniforms: { uC: { value: C(o.c || '#ffc78a', o.k || 1) }, uA: { value: o.a === undefined ? 1 : o.a }, uP: { value: o.p || 2.2 }, uTime: G.uTime, uFl: { value: o.flicker || 0 }, uStar: { value: o.star || 0 } },
    vertexShader: /* glsl */`out vec2 vU;void main(){vU=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec2 s=vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));c.xy+=position.xy*s;gl_Position=projectionMatrix*c;}`,
    fragmentShader: /* glsl */`precision highp float;in vec2 vU;out vec4 o;uniform vec3 uC;uniform float uA,uP,uTime,uFl,uStar;void main(){float r=length(vU);float a=pow(max(max(1.-r,0.),1e-5),uP);if(uStar>0.){float s=max(0.,1.-abs(vU.x)*14.*(1.+abs(vU.y)*2.))*max(0.,1.-abs(vU.y))+max(0.,1.-abs(vU.y)*14.*(1.+abs(vU.x)*2.))*max(0.,1.-abs(vU.x));a+=s*uStar*pow(max(max(1.-r,0.),1e-5),1.2);}a*=uA*(1.-uFl*.5+uFl*.5*sin(uTime*2.3));o=vec4(uC*a,a);}` }) }
export function beamMat(o = {}) { /* a column of light: an open cylinder, bright in the middle */
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: use({ uC: { value: C(o.c || '#ffc4ff', o.k || 1) }, uA: { value: 1 }, uSoft: { value: o.soft || 1.5 } }), vertexShader: /* glsl */`out vec3 vN,vW;out vec2 vU;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: /* glsl */`precision highp float;in vec3 vN,vW;in vec2 vU;out vec4 o;uniform vec3 uC;uniform float uA,uBeamP,uSoft;${NOISE}${SKY}
void main(){vec3 v=normalize(uCam-vW);v.y=0.;v=normalize(v);float f=spow(abs(dot(normalize(vec3(vN.x,0.,vN.z)),v)),uSoft);float h=vU.y;float n=.7+.3*vnoise(vec3(vU.x*10.,h*9.-uTime*.7,uTime*.2));float a=f*spow(1.-h,1.6)*smoothstep(0.,.02,h)*n*uA*uBeamP;o=vec4(uC*a,a);}` }) }
/* orbit lines: thin tubes of light with a pulse travelling along them */
export function lineMat(o = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, depthTest: o.depthTest !== false, blending: THREE.AdditiveBlending, uniforms: use({ uC: { value: C(o.c || '#c6a8ff', o.k || 1.3) }, uA: { value: o.a === undefined ? 1 : o.a }, uDraw: { value: 1 }, uSp: { value: o.speed || .05 }, uN: { value: o.pulses || 2 } }), vertexShader: /* glsl */`out vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: /* glsl */`precision highp float;in vec2 vU;out vec4 o;uniform vec3 uC;uniform float uA,uDraw,uSp,uN,uTime;void main(){float x=vU.x;if(x>uDraw)discard;float p=fract(x*uN-uTime*uSp);float pulse=pow(max(p,1e-5),26.)*3.5+pow(max(p,1e-5),4.)*.35;float a=(.42+pulse)*uA*(smoothstep(0.,.03,x)*smoothstep(1.,.97,x)*.6+.4);o=vec4(uC*a,a);}` }) }
