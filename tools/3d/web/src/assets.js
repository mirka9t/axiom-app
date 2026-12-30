/* AXIOM 3D — loading: .axm meshes (meshopt streams, gzip) and textures */
import * as THREE from 'three';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';
import { MeshoptDecoder } from 'meshoptimizer/decoder';
import { MeshoptDecoder as RefDecoder } from './meshopt_ref.js';

let base = '', dec = null, onBytes = null;
export function setBase(u) { base = u } export function url(p) { return base + p } export function setProgress(f) { onBytes = f }
async function decoder() { if (dec) return dec; try { await MeshoptDecoder.ready; dec = MeshoptDecoder.supported ? MeshoptDecoder : RefDecoder } catch (e) { dec = RefDecoder } return dec }
async function gunzip(buf) { const u = new Uint8Array(buf); if (u[0] !== 0x1f || u[1] !== 0x8b) return buf;
  if (typeof DecompressionStream !== 'undefined') { const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip')); return await new Response(s).arrayBuffer() }
  const o = gunzipSync(u); return o.buffer.slice(o.byteOffset, o.byteOffset + o.byteLength) } /* older Safari */
export async function fetchBuf(p) { const r = await fetch(url(p)); if (!r.ok) throw new Error(p + ' ' + r.status); const b = await r.arrayBuffer(); if (onBytes) onBytes(p, b.byteLength); return b }

/* returns {name: BufferGeometry, scales:[..]} — positions are unpacked by a matrix stored in geometry.userData */
export async function loadAxm(p) {
  const [raw, D] = await Promise.all([fetchBuf(p).then(gunzip), decoder()]);
  const dv = new DataView(raw), jl = dv.getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 8, jl))), o0 = 8 + jl, out = { scales: H.scales, geo: {} };
  const get = (n, st, [o, l]) => { const t = new Uint8Array(n * st); D.decodeVertexBuffer(t, n, st, new Uint8Array(raw, o0 + o, l)); return t };
  for (const m of H.meshes) { const g = new THREE.BufferGeometry(), n = m.n, a = m.a;
    const pq = new Uint16Array(get(n, 8, a.p).buffer), pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = pq[i * 4 + k] / 65535 * m.ext[k] + m.min[k];
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    if (a.u) g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(get(n, 4, a.u).buffer), 2, true));
    if (a.c) g.setAttribute('color', new THREE.BufferAttribute(get(n, 4, a.c), 4, true));
    if (a.n) g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(get(n, 4, a.n).buffer), 4, true));
    if (a.j) { g.setAttribute('skinIndex', new THREE.BufferAttribute(get(n, 4, a.j), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(get(n, 4, a.w), 4, true)) }
    const it = new Uint8Array(m.i * 4); D.decodeIndexBuffer(it, m.i, 4, new Uint8Array(raw, o0 + m.I[0], m.I[1])); let ix = new Uint32Array(it.buffer); if (n < 65536) ix = Uint16Array.from(ix);
    g.setIndex(new THREE.BufferAttribute(ix, 1)); g.boundingBox = new THREE.Box3(new THREE.Vector3(...m.min), new THREE.Vector3(m.min[0] + m.ext[0], m.min[1] + m.ext[1], m.min[2] + m.ext[2])); g.boundingSphere = new THREE.Sphere(); g.boundingBox.getBoundingSphere(g.boundingSphere);
    out.geo[m.name] = g }
  return out }

export async function loadTex(p, o = {}) {
  const buf = await fetchBuf(p), type = /\.webp$/.test(p) ? 'image/webp' : /\.png$/.test(p) ? 'image/png' : 'image/jpeg'; const blob = new Blob([buf], { type }); let img;
  try { img = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) }
  catch (e) { img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(blob) }) }
  const t = new THREE.Texture(img); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = o.mip !== false; t.minFilter = o.mip === false ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = o.aniso || 4;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (o.wrapS) t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; return t }
