/* AXIOM 3D — renderer, bloom, steady quality, camera rig.
   The canvas has one size and keeps it. The scene is drawn into an inner picture with a fixed budget of pixels and
   sharpened up to the screen, so a Retina display costs no more than a normal one. When a computer cannot keep up for
   several seconds, only the inner picture gets smaller, inside the same frame: nothing ever flashes. */
import * as THREE from 'three';
import { G } from './materials.js';
import { NOISE } from './glsl.js';

/* dpr: sharpness of the canvas · px: pixels of the inner picture */
const TIERS = { hi: { dpr: 2, px: 3.3e6, msaa: 4, bloom: 6, clouds: 1, stars: 1 }, mid: { dpr: 2, px: 1.8e6, msaa: 4, bloom: 5, clouds: .8, stars: .75 }, lo: { dpr: 1.5, px: .9e6, msaa: 0, bloom: 4, clouds: .5, stars: .5 } };
const MAXPX = 8.4e6;
export function guessTier() {
  const mob = matchMedia('(pointer:coarse)').matches || innerWidth < 760, mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
  if (mem <= 2 || cores <= 2) return 'lo'; if (mob) return mem >= 6 && cores >= 8 ? 'hi' : 'mid'; return 'hi' }

const FS = `out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
/* broken pixels (NaN, infinity) become 0: read from the bits, because fast shader compilers skip isnan() */
const SAFE = `vec3 ok(vec3 c){uvec3 b=floatBitsToUint(c)&0x7f800000u;return vec3(b.x==0x7f800000u?0.:c.x,b.y==0x7f800000u?0.:c.y,b.z==0x7f800000u?0.:c.z);}`;
class Pass { constructor(frag, uniforms) { this.m = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, vertexShader: FS, fragmentShader: 'precision highp float;in vec2 vU;out vec4 o;' + frag, uniforms }); this.q = new THREE.Mesh(Pass.g || (Pass.g = new THREE.PlaneGeometry(2, 2)), this.m); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q) }
  draw(r, t) { r.setRenderTarget(t); r.render(this.s, Pass.c || (Pass.c = new THREE.Camera())) } }

export class Core {
  constructor(canvas, o = {}) {
    this.canvas = canvas; const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.preserve, failIfMajorPerformanceCaveat: false });
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.autoClear = false; r.setClearColor(0x05040f, 1); r.info.autoReset = false;
    this.tierName = o.tier || guessTier(); this.T = TIERS[this.tierName]; this.k = 1; this.w = 1; this.h = 1; this.px = o.px || 0;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, .5, 4000);
    this.look = { exp: 1.0, bloom: .85, vig: .34, sat: 1.06, tint: new THREE.Vector3(1, 1, 1), fade: 0, fadeC: new THREE.Vector3(.012, .008, .035), bars: 0, ab: 0, flash: 0, dim: 0 };
    const U = this.cU = { tS: { value: null }, tB: { value: null }, uExp: { value: 1 }, uBl: { value: 1 }, uVig: { value: .4 }, uSat: { value: 1 }, uTint: { value: this.look.tint }, uFade: { value: 0 }, uFC: { value: this.look.fadeC }, uBars: { value: 0 }, uT: G.uTime, uAsp: { value: 1 }, uAb: { value: 0 }, uFlash: { value: 0 }, uDim: { value: 0 }, uPx: { value: new THREE.Vector4() }, uUp: { value: 0 } };
    this.comp = new Pass(/* glsl */`uniform sampler2D tS,tB;uniform vec4 uPx;uniform float uExp,uBl,uVig,uSat,uFade,uBars,uT,uAsp,uAb,uFlash,uDim,uUp;uniform vec3 uTint,uFC;${NOISE}${SAFE}
vec3 tone(vec3 x){x*=uExp;float l=dot(x,vec3(.2126,.7152,.0722));vec3 a=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);float k=l*(2.51*l+.03)/(l*(2.43*l+.59)+.14);vec3 b=x*(k/max(l,1e-4));return clamp(mix(a,mix(b,vec3(1.),smoothstep(.75,2.6,l)),.45),0.,1.);}
vec3 S(vec2 u){return ok(texture(tS,u).rgb);}
/* enlarging with a sharp curve (Catmull-Rom in five reads), kept inside its neighbours so edges do not ring */
vec3 up(vec2 u){vec2 p=u*uPx.zw,c=floor(p-.5)+.5,f=p-c;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2;vec2 a=(c-1.)*uPx.xy,m=(c+w2/w)*uPx.xy,b=(c+2.)*uPx.xy;
  vec3 M=S(m),n=S(vec2(m.x,a.y)),l=S(vec2(a.x,m.y)),r=S(vec2(b.x,m.y)),s=S(vec2(m.x,b.y));float wm=w.x*w.y,wn=w.x*w0.y,wl=w0.x*w.y,wr=w3.x*w.y,ws=w.x*w3.y;vec3 q=(M*wm+n*wn+l*wl+r*wr+s*ws)/(wm+wn+wl+wr+ws);vec3 lo=min(M,min(min(n,s),min(l,r))),hi=max(M,max(max(n,s),max(l,r)));return clamp(q,lo,hi);}
void main(){vec2 u=vU;vec2 d=u-.5;vec3 c;if(uAb>.001){vec2 k=d*uAb*.03;c=vec3(S(u+k).r,S(u).g,S(u-k).b);}else c=uUp>.5?up(u):S(u);
  c+=ok(texture(tB,u).rgb)*uBl;c*=uTint;float r=length(d*vec2(min(uAsp,1.)*.35+.65,1.));c*=1.-uVig*smoothstep(.34,1.02,r);c+=uFlash*vec3(.92,.72,1.35);c=tone(c);float g=dot(c,vec3(.299,.587,.114));c=mix(vec3(g),c,uSat);c=mix(c,uFC,uFade);c*=1.-uDim;
  c=pow(max(c,vec3(1e-6)),vec3(1./2.2));c+=(h21(u*vec2(1733.,1291.)+fract(uT)*17.)-.5)/200.;float b=step(uBars*.5,u.y)*step(u.y,1.-uBars*.5);o=vec4(c*b,1.);}`, U);
    this.bright = new Pass(`uniform sampler2D tS;uniform vec2 uPx;${SAFE}void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec3 s=clamp(ok(texture(tS,vU+(vec2(float(i),float(j))-.5)*2.*uPx).rgb),vec3(0.),vec3(24.));float l=max(s.r,max(s.g,s.b));float k=1./(1.+l);c+=s*k;w+=k;}c/=w;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.6,l);o=vec4(c,1.);}`, { tS: { value: null }, uPx: { value: new THREE.Vector2() } });
    this.down = new Pass(`uniform sampler2D tS;uniform vec2 uPx;void main(){vec3 c=texture(tS,vU).rgb*4.;c+=texture(tS,vU+vec2(-1.,-1.)*uPx).rgb;c+=texture(tS,vU+vec2(1.,-1.)*uPx).rgb;c+=texture(tS,vU+vec2(-1.,1.)*uPx).rgb;c+=texture(tS,vU+vec2(1.,1.)*uPx).rgb;o=vec4(c/8.,1.);}`, { tS: { value: null }, uPx: { value: new THREE.Vector2() } });
    this.up = new Pass(`uniform sampler2D tS,tP;uniform vec2 uPx;uniform float uK;void main(){vec3 c=vec3(0.);c+=texture(tS,vU+vec2(-2.,0.)*uPx).rgb+texture(tS,vU+vec2(2.,0.)*uPx).rgb+texture(tS,vU+vec2(0.,-2.)*uPx).rgb+texture(tS,vU+vec2(0.,2.)*uPx).rgb;c+=2.*(texture(tS,vU+vec2(-1.,1.)*uPx).rgb+texture(tS,vU+vec2(1.,1.)*uPx).rgb+texture(tS,vU+vec2(-1.,-1.)*uPx).rgb+texture(tS,vU+vec2(1.,-1.)*uPx).rgb);o=vec4(texture(tP,vU).rgb+c/12.*uK,1.);}`, { tS: { value: null }, tP: { value: null }, uPx: { value: new THREE.Vector2() }, uK: { value: 1 } });
    this.onFrame = []; this.raf = 0; this.running = false; this.last = 0; this.fpsCap = 0; this.adapt = o.adapt !== false; this.frames = 0; this.W = this.H = 0; this.q = { a: new Float32Array(120), n: 0, slow: 0, base: 17, quiet: performance.now() + 4000 } }
  setTier(n) { if (!TIERS[n]) return; this.tierName = n; this.T = TIERS[n]; this.k = 1; this.resize(this.w, this.h, true); this.again() }
  /* draw at once after a size change, so the emptied canvas is never seen */
  again() { if (this.frames) this.render() }
  /* px covered by the interface on the left: the picture is centred in what remains */
  inset(l) { this.insL = l || 0; this.offset() }
  offset() { const l = this.insL || 0; if (l) this.cam.setViewOffset(this.w, this.h, -l / 2, 0, this.w, this.h); else this.cam.clearViewOffset() }
  resize(w, h, force) { this.w = w; this.h = h; const dpr = Math.min(devicePixelRatio || 1, this.T.dpr, Math.sqrt(MAXPX / (w * h))), W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (W !== this.W || H !== this.H) { this.W = W; this.H = H; this.r.setPixelRatio(1); this.r.setSize(W, H, false); force = true } else if (!force && this.rt) return;
    if (this.insL) this.offset(); this.inner(); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.cU.uAsp.value = w / h; if (this.onResize) this.onResize(w, h) }
  /* the inner picture; its size may change at any time without touching the canvas */
  inner() { const s = Math.min(1, Math.sqrt((this.px || this.T.px) / (this.W * this.H))) * this.k, w = Math.max(2, Math.round(this.W * s)), h = Math.max(2, Math.round(this.H * s)), op = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false };
    [this.rt, ...(this.ch || []), ...(this.ub || [])].forEach(t => t && t.dispose()); this.rt = new THREE.WebGLRenderTarget(w, h, { ...op, samples: this.T.msaa, depthBuffer: true, stencilBuffer: false }); this.ch = []; this.ub = []; let a = w >> 1, b = h >> 1; for (let i = 0; i < this.T.bloom; i++) { a = Math.max(2, a >> (i ? 1 : 0)); b = Math.max(2, b >> (i ? 1 : 0)); this.ch.push(new THREE.WebGLRenderTarget(a, b, { ...op, depthBuffer: false })); this.ub.push(new THREE.WebGLRenderTarget(a, b, { ...op, depthBuffer: false })) } this.iw = w; this.ih = h; this.cU.uPx.value.set(1 / w, 1 / h, w, h); this.cU.uUp.value = s < .999 ? 1 : 0; if (this.onInner) this.onInner() }
  render(scene = this.scene, cam = this.cam, target = null) {
    const r = this.r, L = this.look, U = this.cU; r.info.reset(); cam.updateMatrixWorld(); G.uCam.value.setFromMatrixPosition(cam.matrixWorld); r.setRenderTarget(this.rt); r.clear(true, true, false); r.render(scene, cam); this.calls = r.info.render.calls; this.tris = r.info.render.triangles;
    let src = this.rt, n = this.ch.length; this.bright.m.uniforms.tS.value = src.texture; this.bright.m.uniforms.uPx.value.set(1 / src.width, 1 / src.height); this.bright.draw(r, this.ch[0]);
    for (let i = 1; i < n; i++) { this.down.m.uniforms.tS.value = this.ch[i - 1].texture; this.down.m.uniforms.uPx.value.set(1 / this.ch[i - 1].width, 1 / this.ch[i - 1].height); this.down.draw(r, this.ch[i]) }
    let up = this.ch[n - 1]; for (let i = n - 2; i >= 0; i--) { const u = this.up.m.uniforms; u.tS.value = up.texture; u.tP.value = this.ch[i].texture; u.uPx.value.set(1 / up.width, 1 / up.height); u.uK.value = 1.15; this.up.draw(r, this.ub[i]); up = this.ub[i] }
    U.tS.value = this.rt.texture; U.tB.value = up.texture; U.uExp.value = L.exp; U.uBl.value = L.bloom * .30 * 5 / n; U.uVig.value = L.vig; U.uSat.value = L.sat; U.uFade.value = L.fade; U.uBars.value = L.bars; U.uAb.value = L.ab; U.uFlash.value = L.flash; U.uDim.value = L.dim; this.comp.draw(r, target); r.setRenderTarget(null) }
  start() { if (this.running) return; this.running = true; this.last = performance.now(); this.q.n = 0; const f = now => { if (!this.running) return; this.raf = requestAnimationFrame(f); if (document.hidden) { this.last = now; this.q.n = 0; return } const cap = this.fpsCap || 60, gap = now - this.last; if (gap < 1000 / cap - 4) return; const dt = Math.min(.1, gap / 1000); this.last = now; this.watch(gap, now); this.tick(dt, now) }; this.raf = requestAnimationFrame(f) }
  /* wait until the graphics card has really finished */
  sync() { const g = this.r.getContext(); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, this.px4 || (this.px4 = new Uint8Array(4))) }
  lighter() { this.cut = 1; this.T = { ...this.T, msaa: this.T.msaa > 2 ? 2 : 0, bloom: Math.min(4, this.T.bloom) }; this.inner() }
  stop() { this.running = false; cancelAnimationFrame(this.raf) }
  tick(dt) { G.uTime.value += dt; for (const f of this.onFrame) f(dt, G.uTime.value); this.render(); this.frames++ }
  /* loading, opening a page and single hiccups say nothing about the graphics: wait, and start counting again */
  settle(ms) { this.q.quiet = Math.max(this.q.quiet, performance.now() + ms); this.q.n = this.q.slow = 0 }
  watch(gap, now) { const q = this.q; if (!this.adapt || this.fpsCap || now < q.quiet) return; if (gap > 95) { q.n = 0; return } q.a[q.n++] = gap; if (q.n < 120) return; q.n = 0; const s = Array.from(q.a).sort((a, b) => a - b), mid = s[60]; if (mid > 22.5 && s[24] > 19) q.slow++; else q.slow = 0; if (q.slow < 2) return; q.slow = 0; q.quiet = now + 1500;
    if (this.k > .7) { this.k *= .86; this.inner() } else if (this.T.msaa && !this.cut) this.lighter(); else if (this.k > .5) { this.k *= .86; this.inner() } else this.fpsCap0 = 1 }
}
