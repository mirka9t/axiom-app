/* AXIOM 3D — the public face: window.X3. The app talks to the universe only through this object. */
import * as THREE from 'three';
import { Core, guessTier } from './core.js';
import * as M from './materials.js';
import { setBase, setProgress } from './assets.js';
import { Universe, FOCUS, MOODS } from './world.js';
import { Director, FILMS } from './film.js';
import { Trail, Warp } from './fx.js';
import { Flight } from './fly.js';
import { Portrait } from './portrait.js';
import { Score } from './score.js';
import { SKINS } from './axi.js';

const H = {}, emit = (e, ...a) => (H[e] || []).forEach(f => { try { f(...a) } catch (x) { console.error(x) } });
let core, uni, dir, trail, warp, fly, port, score = null, mode = 'home', dimT = 0, calm = false, stopT = 0, started = false, lost = false;
const X3 = window.X3 = { v: '1.0', ok: false, ready: false, FILMS, FOCUS, SKINS, on(e, f) { (H[e] = H[e] || []).push(f); return X3 },
  /* can this device draw it? */
  can() { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; const ok = !!g.getExtension('EXT_color_buffer_float') || !!g.getExtension('EXT_color_buffer_half_float'); const l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return ok } catch (e) { return false } },
  async init(canvas, o = {}) {
    setBase(o.base || 'assets3d/'); core = X3.core = new Core(canvas, { tier: o.tier, adapt: o.adapt, preserve: o.preserve }); X3.ok = true; core.resize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight); uni = X3.uni = new Universe(core); uni.dressAs = o.dress; const W = { sky: 1, axi: 8, clouds: 12, forerock: 24, citadel: 100 }, tot = Object.values(W).reduce((a, b) => a + b); let done = 0; await uni.load(n => { done += W[n] || 0; o.progress && o.progress(done / tot) });
    trail = uni.trail = new Trail(core); warp = X3.warp = new Warp(core); dir = X3.dir = new Director(uni, trail, warp); fly = X3.flight = new Flight(uni, trail, warp); port = new Portrait(core, uni.axiGeo);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; core.stop(); emit('lost') }); canvas.addEventListener('webglcontextrestored', () => { location.reload() });
    uni.onLayout = () => emit('layout'); core.onInner = () => uni.starMat && uni.galMat && uni.dots(); uni.onFly = (k, d) => emit('fly', k, d); uni.onArrive = k => emit('arrive', k);
    const q = { x: 0, y: 0, z: 0 }; uni.onLabels = L => { if (H.labels) emit('labels', L.map(a => { uni.project(a.p, q); return { id: a.id, x: q.x, y: q.y, ok: q.z < 1 } })) };
    core.onFrame.push((dt, t) => { uni.update(dt, t); if (!uni.trailOff) trail.update(dt); warp.update(dt); const L = core.look; L.dim += (dimT - L.dim) * Math.min(1, dt * 4); if (uni.fl && uni.fl.far) warp.k = .75 * Math.sin(Math.PI * Math.min(1, uni.fl.t)); else if (!uni.film) warp.k *= Math.max(0, 1 - dt * 6); if (stopT && t > stopT && !uni.fl && !uni.tw && !uni.film) { stopT = 0; core.stop() } });
    addEventListener('resize', () => { clearTimeout(X3._rz); X3._rz = setTimeout(X3.resize, 120) }); X3.ready = true; return X3 },
  resize() { if (!core) return; const c = core.canvas; core.resize(c.clientWidth || innerWidth, c.clientHeight || innerHeight); uni.layout(); if (!lost) core.again() },
  /* before anything is shown: every shader is built and every texture sent to the graphics card, so nothing stops for it later; then a few frames are timed and the inner picture gets the size this device can really keep at 60 frames a second */
  async warm() { if (!core || lost) return; const all = []; core.scene.traverse(o => { all.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false }); try { await core.r.compileAsync(core.scene, core.cam) } catch (e) { } core.render(); core.sync(); all.forEach(([o, v, f]) => { o.visible = v; o.frustumCulled = f }); uni.layout(); return X3.bench() },
  bench() { if (!core || lost || X3.noAdapt) return 0; core.render(); core.sync(); const a = [], T0 = performance.now(); while (a.length < 14) { const t = performance.now(); core.render(); core.sync(); const d = performance.now() - t; a.push(d); if (d > 120 || performance.now() - T0 > 260) break } a.sort((x, y) => x - y); /* the quicker frames show what the chip can do once it is awake */ const ms = X3.ms = a[a.length >> 2], want = 11.5; if (ms > want) { core.k = Math.max(.55, Math.min(1, Math.sqrt(want / ms))); if (ms > 34) core.lighter(); else core.inner() } return ms },
  more(step) { return X3._more || (X3._more = uni.loadMore(step).then(() => emit('more'))) },
  isle(k) { return uni.isle(k) }, inset(l) { core && core.inset(l) },
  start() { if (lost || !core) return; started = true; core.start() }, stop() { core && core.stop() },
  /* home, film and flight are live. Behind a page the picture settles and then stands still at full sharpness: no work for the graphics, a cool and quiet laptop */
  mode(m) { if (!core) return; mode = m; const live = m === 'home' || m === 'film'; dimT = { page: .26, hero: .08, read: .46, off: .5 }[m] || 0; core.fpsCap = 0; core.adapt = live && !X3.noAdapt; core.settle(1200); stopT = 0; if (!live || calm) stopT = M.G.uTime.value + (m === 'home' && calm ? 4 : 1.5); if (m !== 'off') core.start() },
  /* the app calls this while it loads or opens something heavy */
  settle(ms) { core && core.settle(ms || 1500) },
  calm(v) { calm = !!v; uni && (uni.sway = v ? 0 : 1) },
  wake(sec = 2) { if (!core || lost) return; if (!core.running) core.start(); if (stopT || calm || mode === 'read') stopT = M.G.uTime.value + sec },
  jump(place, focus) { X3.wake(1.6); if (warp) warp.k = 0; return uni.jump(place, focus).then(() => X3.wake(1.2)) },
  view(place, focus, o) { X3.wake(3.4); return uni.view(place, focus, o) }, get place() { return uni ? uni.place : 'home' }, get busy() { return !uni || !!uni.fl || !!uni.film },
  /* films */
  async film(id, h = {}) { if (!uni) return false; if (fly.on) fly.stop(); X3.mode('film'); if (h.sound !== false) { try { score = new Score(h.vol === undefined ? .7 : h.vol); await Promise.race([score.resume(), new Promise(r => setTimeout(r, 300))]) } catch (e) { score = null } } emit('film', id, true); const ok = await dir.play(id, { caption: h.caption, marks: h.marks, time: h.time, cue: (n, a) => { if (score) score.cue(n, a); h.cue && h.cue(n, a) }, end: i => { const s = score; score = null; if (s) s.fade(1.6); emit('film', i, false); h.end && h.end(i) } }); return ok }, skipFilm() { dir && dir.film && dir.stop() }, pauseFilm(v) { if (dir) dir.paused = v; if (score && score.c) v ? score.c.suspend() : score.c.resume() }, muteFilm(v) { if (score) score.mute(v) }, get filming() { return !!(dir && dir.film) }, seekFilm(t) { dir.seek(t) },
  /* flight */
  flyStart(h) { X3.mode('home'); return fly.start(h) }, flyStop(l) { fly.stop(l) }, flyInput(x, y, b) { fly.inp.x = x; fly.inp.y = y; if (b !== undefined) fly.inp.b = b }, flyKey(k, v) { fly.keys[k] = v }, flyGate(id) { return fly.through(id) }, get flying() { return !!(fly && fly.on) },
  /* Axilotti */
  axi(a, ...r) { if (!uni || !uni.axi) return; const x = uni.axi; X3.wake(2.2); if (a === 'mood') x.setMood(r[0]); else if (a === 'play') x.play(r[0]); else if (a === 'talk') x.talk(r[0]); else if (a === 'look') { x.look(r[0], r[1]); clearTimeout(X3._lk); X3._lk = setTimeout(() => x.free(), 2600) } else if (a === 'dress') { uni.dressAs = r[0]; uni.dress() } else if (a === 'burst') trail.burst(x.group.position.clone().add(new THREE.Vector3(0, 1.8, 0)), r[0] || 50, 6, 1) },
  trailColor(h) { trail && trail.setColor(h) },
  axiAt() { const g = uni.axi.group, a = {}, b = {}; uni.project(g.position.clone().add(new THREE.Vector3(0, 2.2 * g.scale.x, 0)), a); uni.project(g.position.clone().add(new THREE.Vector3(0, 3.4 * g.scale.x, 0)), b); return { x: a.x, y: a.y, top: b.y, r: Math.abs(a.y - b.y) * 1.25 } },
  Score, portrait(o) { return port ? port.url(o) : Promise.reject(new Error('no 3d')) }, portraitCanvas(o) { return port.draw(o) },
  /* the citadel shows progress: 0 = only the gate, 1 = every window */
  lit(v) { X3._lit = v; M.G.uLit.value = v }, beam(v) { M.G.uBeamP.value = v },
  /* gestures on an element: drag to look around, wheel or pinch to move closer, tap */
  gestures(el, h = {}) { const P = new Map(); let sx = 0, sy = 0, ox = 0, oy = 0, moved = 0, pd = 0, pz = 1, t0 = 0; const O = () => uni.orb; const dn = e => { if (h.ignore && h.ignore(e)) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { sx = e.clientX; sy = e.clientY; ox = O().tx; oy = O().ty; moved = 0; t0 = performance.now(); try { el.setPointerCapture(e.pointerId) } catch (x) { } } else if (P.size === 2) { const [a, b] = [...P.values()]; pd = Math.hypot(a[0] - b[0], a[1] - b[1]); pz = O().tz; moved = 99 } X3.wake(3) }, mv = e => { if (e.pointerType !== 'touch') { uni.ptr.tx = e.clientX / innerWidth * 2 - 1; uni.ptr.ty = e.clientY / innerHeight * 2 - 1 } if (!P.has(e.pointerId)) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [a, b] = [...P.values()]; O().tz = Math.min(1.25, Math.max(.55, pz * pd / Math.max(20, Math.hypot(a[0] - b[0], a[1] - b[1])))); return } const dx = e.clientX - sx, dy = e.clientY - sy; moved = Math.max(moved, Math.hypot(dx, dy)); if (moved > 6) { O().tx = Math.max(-1.25, Math.min(1.25, ox - dx / innerWidth * 1.9)); O().ty = Math.max(-.10, Math.min(.52, oy + dy / innerHeight * 1.1)) } X3.wake(3) }, up = e => { if (!P.has(e.pointerId)) return; P.delete(e.pointerId); const dx = e.clientX - sx, dy = e.clientY - sy, dt = performance.now() - t0; if (P.size) return; if (moved < 8 && dt < 500) { const a = X3.axiAt(); h.tap && h.tap(e, Math.hypot(e.clientX - a.x, e.clientY - a.y) < Math.max(34, a.r * 1.5)) } else if (h.swipe && dt < 420 && Math.abs(dx) > 70 && Math.abs(dy) < 70) h.swipe(dx < 0 ? 1 : -1) }; el.addEventListener('pointerdown', dn); el.addEventListener('pointermove', mv, { passive: true }); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('wheel', e => { O().tz = Math.min(1.25, Math.max(.55, O().tz * Math.exp(e.deltaY * .0009))); X3.wake(3); e.preventDefault() }, { passive: false }) },
  tilt(x, y) { if (uni) { uni.ptr.tx = x; uni.ptr.ty = y } }, recenter() { const o = uni.orb; o.tx = o.ty = 0; o.tz = 1 },
  quality(q) { if (q === undefined) return core && core.tierName; X3.noAdapt = q !== 'auto'; core.adapt = q === 'auto'; core.setTier(q === 'auto' ? guessTier() : q); uni.layout() },
  /* a still picture of any view (used for cards, sharing and tests) */
  still(w, h, place, focus) { const ow = core.w, oh = core.h, op = core.px; core.px = w * h; core.resize(w, h, true); uni.layout(); const B = focus ? uni.focusPose(focus) : uni.poseOf(place || uni.place); const c = core.cam; c.position.copy(B.pos); c.fov = B.fov; c.up.set(0, 1, 0); c.lookAt(B.look); c.updateProjectionMatrix(); core.render(); const d = core.canvas.toDataURL('image/webp', .86); core.px = op; core.resize(ow, oh, true); uni.layout(); core.again(); return d }
};
export default X3;
