// Shared pieces for the SozoRock town: colours, materials, drawing helpers.
import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as BGU from 'three/addons/utils/BufferGeometryUtils.js';
export {T, BGU};

export const C = {bg: '#F4F6FA', ink: '#0A1C36', navy: '#071D3B', blue: '#0644AD', mid: '#6E9BDF', ice: '#DCEAFF', grey: '#5A6A80'};
const SP = 'M44.8 19.1c-3.4-2-7.5-3-11.8-3-9.2 0-15.6 4.8-15.6 11.8 0 5.8 4.1 9.2 12.4 10.5 4.6.8 6.4 1.8 6.4 3.4 0 1.8-2 2.8-5.3 2.8-4.5 0-9-1.4-12.5-3.8l-4 7.8c4.4 3.1 10 4.8 16.2 4.8 9.7 0 16.2-4.9 16.2-12.2 0-5.9-4-9.1-12.8-10.7-4.4-.8-6.1-1.7-6.1-3.2 0-1.7 1.9-2.6 5.1-2.6 3.6 0 7.1 1 10 2.7l1.8-8.3Z';
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
export const seg = (t, a, b) => cl((t - a) / (b - a)), io = x => x * x * (3 - 2 * x);
let sd = 11; export const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

let env = null;
export const initEnv = R => { env = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .03).texture; };

// Materials are cached so that parts sharing one can be merged into a single draw call.
const cache = new Map();
const cached = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
export const M = (color, o = {}) => cached('m' + color + JSON.stringify(o), () => new T.MeshPhysicalMaterial({color, roughness: .5, envMap: env, envMapIntensity: .32, ...o}));
export const lam = (color, o = {}) => cached('l' + color + JSON.stringify(o), () => new T.MeshStandardMaterial({color, roughness: .85, envMap: env, envMapIntensity: .18, ...o}));
export const flatM = color => cached('f' + color, () => new T.MeshBasicMaterial({color}));
export const allMats = () => [...cache.values()];

export const RB = (w, h, d, r = .05, s = 2) => new RoundedBoxGeometry(w, h, d, s, r);
export const mesh = (geo, mat, x = 0, y = 0, z = 0, p) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (p) p.add(m); return m; };
export const G = (p, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
export const cyl = (r1, r2, h, n = 24) => new T.CylinderGeometry(r1, r2, h, n);

export const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); f(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
export const font = (s, w = 600) => `${w} ${s}px "Instrument Sans"`;
export const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
export function mark(x, px, py, s, {bg = C.blue, fg = '#fff', r = 13} = {}) { x.save(); x.translate(px, py); x.scale(s / 64, s / 64); if (bg) { x.fillStyle = bg; rr(x, 0, 0, 64, 64, r); x.fill(); } x.fillStyle = fg; x.fill(new Path2D(SP)); x.restore(); }
function word(x, px, py, s, c, c2) { x.save(); x.textBaseline = 'alphabetic'; x.font = font(s, 700); x.letterSpacing = -.035 * s + 'px'; const a = x.measureText('SozoRock').width; x.font = font(s, 500); const b = x.measureText('Health').width, X = px - (a + s * .24 + b) / 2; x.fillStyle = c; x.font = font(s, 700); x.fillText('SozoRock', X, py); x.font = font(s, 500); x.fillStyle = c2 || c; x.fillText('Health', X + a + s * .24, py); x.restore(); }
export const markTex = (fg, bg, sz = 256) => cv(sz, sz, x => mark(x, 0, 0, sz, {bg, fg}));
export const wordTex = (c, c2) => cv(1024, 200, x => word(x, 512, 138, 128, c, c2));
export const decal = (tex, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map: tex, transparent: true, roughness: .5, envMap: env, envMapIntensity: .25, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2})); m.receiveShadow = true; return m; };
// A lit screen: keeps its own brightness when evening comes.
export const screen = (tex, w, h) => new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map: tex}));
export const ext = (s, d, b = .02, o = {}) => { const g = new T.ExtrudeGeometry(s, {depth: d, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 14, ...o}); g.translate(0, 0, -d / 2); return g; };
export const roundShape = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
export const poly = pts => { const s = new T.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return s; };

export function bubble(str, w, side, bg, fg) {
  const h = .78, r = .3, s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  if (side > 0) { s.lineTo(x + w - r - .34, y); s.lineTo(x + w - r + .02, y - .26); s.lineTo(x + w - r - .02, y); } else { s.lineTo(x + r + .02, y); s.lineTo(x + r - .02, y - .26); s.lineTo(x + r + .34, y); }
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  const o = new T.Group(); mesh(ext(s, .14, .05), M(bg, {roughness: .28, clearcoat: .6, clearcoatRoughness: .2, envMapIntensity: .45}), 0, 0, 0, o);
  const t = cv(1024, 256, c => { c.fillStyle = fg; c.font = font(140, 700); c.letterSpacing = '-4px'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(str, 512, 136); });
  const d = decal(t, 2.48, .62); d.position.z = .123; o.add(d); return o;
}
export function pin(s = 1) {
  const o = new T.Group(), a = [...new T.SplineCurve([[0, 0], [.05, .06], [.16, .34], [.36, .66], [.43, .92]].map(p => new T.Vector2(...p))).getPoints(24)];
  for (let i = 1; i <= 24; i++) { const t = Math.max(0, i / 24 * Math.PI * .5 - .05); a.push(new T.Vector2(.43 * Math.cos(t), .94 + .43 * Math.sin(t))); }
  mesh(new T.LatheGeometry(a, 40), M(C.blue, {roughness: .22, clearcoat: .8, envMapIntensity: .55}), 0, 0, 0, o);
  const f = new T.Sprite(new T.SpriteMaterial({map: cv(256, 256, x => { x.fillStyle = '#fff'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); mark(x, 34, 34, 188, {bg: null, fg: C.blue}); }), transparent: true}));
  f.position.set(0, .95, 0); f.scale.setScalar(.54); o.add(f); o.face = f; o.scale.setScalar(s); return o;
}

// People: jointed figures with clothes, hands and hair. They stand, sit or walk, and face +z.
const cap = (r, a, b, n = 10) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), g = new T.CapsuleGeometry(r, d.length(), 4, n); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())); const m = A.add(B).multiplyScalar(.5); return g.translate(m.x, m.y, m.z); };
const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, n = 16) => new T.SphereGeometry(r, n, n * .7 | 0).scale(sx, sy, sz).translate(x, y, z);
const join = l => BGU.mergeGeometries(l.map(g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }));
function limbs(pose) {
  const sit = pose === 'sit', walk = pose === 'walk', H = sit ? .12 : .42, s = .06, top = [], legs = [], skin = [], shoes = [];
  const t = new T.LatheGeometry([[0, -.03], [.092, -.02], [.1, .05], [.098, .14], [.118, .25], [.112, .3], [.07, .335], [.036, .35], [0, .35]].map(q => new T.Vector2(...q)), 18); t.scale(1.12, 1, .74).translate(0, H, 0); top.push(t);
  legs.push(ball(.098, 0, H + .01, 0, 1.12, .72, .82, 14));
  for (const k of [-1, 1]) {
    const x = k * s, f = walk ? k * .11 : 0, sh = [k * .13, H + .275, 0];
    if (sit) { legs.push(cap(.053, [x, H, 0], [x * 1.15, H + .005, .235]), cap(.043, [x * 1.15, H, .235], [x * 1.15, H - .29, .25])); shoes.push(ball(.05, x * 1.15, H - .335, .28, .85, .6, 1.5, 10)); }
    else { legs.push(cap(.055, [x, H, 0], [x, .23, f * .55]), cap(.043, [x, .23, f * .55], [x, .07, f])); shoes.push(ball(.05, x, .03, f + .03, .85, .62, 1.5, 10)); }
    const el = sit ? [k * .155, H + .11, .05] : [k * .168, H + .13, walk ? -k * .05 : -.01], ha = sit ? [k * .085, H + .075, .2] : [k * .15, H - .01, walk ? -k * .02 + .06 : .05];
    top.push(cap(.036, sh, el, 8), cap(.031, el, ha.map((v, i) => el[i] + (v - el[i]) * .72), 8)); skin.push(ball(.033, ...ha, 1, 1, 1, 10));
  }
  skin.push(cap(.034, [0, H + .32, 0], [0, H + .4, 0]), ball(.094, 0, H + .475, .004, .92, 1.08, .98, 18));
  const h = H + .475, over = (r, th, tilt) => { const g = new T.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, th); g.scale(.96, 1.07, 1.02).rotateX(tilt).translate(0, h + .006, -.004); return g; };
  const hair = [[over(.103, 1.72, -.55)], [over(.106, 1.72, -.55), ball(.098, 0, h - .05, -.036, .98, 1.1, .62)], [over(.103, 1.7, -.55), ball(.046, 0, h + .09, -.085)], [over(.104, 1.6, -.48), ball(.115, 0, h + .035, -.022, 1.02, .95, .95)],
    [over(.112, 1.78, -.5), ball(.112, 0, h - .06, -.03, .98, 1.12, .78), ball(.1, 0, H + .345, .004, 1.12, .62, .9)]].map(join); // the last one is a headscarf
  return {top: join(top), legs: join(legs), skin: join(skin), shoes: join(shoes), hair, h, H};
}
const POSE = {}; export const pose = k => POSE[k] ||= limbs(k);
// Who lives here: skin, hair (0 short, 1 long, 2 tied up, 3 full, 4 headscarf) and hair colour. Neighbours in a row differ in all three.
const LOOK = [['#e8c3a0', 1, '#6b4226'], ['#5a3a28', 3, '#15110f'], ['#c68f68', 0, '#1d1614'], ['#f3d7bf', 0, '#d5d9e0'], ['#d6a57e', 4, '#2f6fdc'], ['#eac7a4', 1, '#15110f'], ['#7a4e34', 0, '#aab1bd'], ['#f3d7bf', 2, '#a4552b'], ['#b07a55', 1, '#2b1c16'], ['#3f2a20', 2, '#15110f'], ['#d9a57c', 1, '#cfd4dc'], ['#f0d2b6', 0, '#8a6238']];
export const CLOTHES = [C.blue, '#6E9BDF', '#f4f7fc', '#2f6fdc', '#b9d0f4', '#123a7d', '#8fb3ea'], SKIN = LOOK.map(l => l[0]), HAIR = LOOK.map(l => l[1] === 4 ? '#2f6fdc' : l[2]), LEGS = ['#1b2c4a', '#33435f', '#0f2143', '#4c5b75'];
const PO = {roughness: .62, envMapIntensity: .28}, SK = {roughness: .5, envMapIntensity: .3};
let pn = 0; export const cast = n => { pn = n; }; // start the row at a chosen neighbour
function figure(p, x, y, z, s, o1, coat) {
  const i = pn++, k = pose(o1 || (y > .2 ? 'sit' : 'stand')), o = G(p, x, y, z), a = i % LOOK.length, [tone, cut, dye] = LOOK[a];
  mesh(k.top, M(coat || CLOTHES[(i * 5 + (i / 7 | 0)) % 7], PO), 0, 0, 0, o); mesh(k.legs, M(LEGS[i % 4], PO), 0, 0, 0, o); mesh(k.skin, M(tone, SK), 0, 0, 0, o); mesh(k.shoes, M('#0c1a30', PO), 0, 0, 0, o); mesh(k.hair[cut], M(dye, {roughness: .8, envMapIntensity: .2}), 0, 0, 0, o);
  o.scale.setScalar(s * .98); return [o, k];
}
export const person = (p, x, y, z, s = 1.25, how) => figure(p, x, y, z, s, how)[0];
// A person who uses a wheelchair.
export function wheels(p, x, y, z, s = 1.25) {
  const o = G(p, x, y, z), q = figure(o, 0, .37, -.02, 1, 'sit')[0], F = M('#24344f', {roughness: .35}), B = M(C.blue, PO); o.scale.setScalar(s); q.scale.setScalar(.98);
  mesh(RB(.3, .05, .3, .02), B, 0, .42, .03, o); mesh(RB(.3, .34, .04, .02), B, 0, .6, -.12, o); mesh(RB(.24, .025, .13, .01), F, 0, .09, .33, o);
  for (const k of [-1, 1]) { const w = mesh(new T.TorusGeometry(.25, .02, 10, 36), F, k * .19, .27, -.03, o); w.rotation.y = Math.PI / 2; const h = mesh(new T.CylinderGeometry(.03, .03, .04, 14), F, k * .19, .27, -.03, o); h.rotation.z = Math.PI / 2; for (let i = 0; i < 4; i++) { const r = mesh(new T.CylinderGeometry(.005, .005, .5, 6), F, k * .19, .27, -.03, o); r.rotation.x = i * Math.PI / 4; } const c = mesh(new T.TorusGeometry(.055, .014, 8, 18), F, k * .13, .07, .25, o); c.rotation.y = Math.PI / 2; mesh(RB(.03, .22, .03, .01, 1), F, k * .14, .24, .24, o); }
  return o;
}
export function provider(p, x, y, z, s = 1.25) {
  const [o, k] = figure(p, x, y, z, s, '', '#ffffff'), wh = M('#ffffff', PO), H = k.H;
  mesh(new T.CylinderGeometry(.108, .135, .3, 18).scale(1.1, 1, .8), wh, 0, H - .06, 0, o); mesh(RB(.05, .2, .02, .008, 1), M(C.blue, PO), 0, H + .2, .078, o);
  const r = mesh(new T.TorusGeometry(.062, .011, 8, 22), M(C.navy, {roughness: .3}), 0, H + .33, .012, o); r.rotation.x = 1.15; mesh(new T.SphereGeometry(.02, 10, 8), M('#cfd8e6', {metalness: .8, roughness: .2}), .05, H + .16, .098, o);
  return o;
}

// Merge every still mesh under a group by material. Groups in `skip` keep moving, so they are merged on their own.
export function bake(root, skip = []) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), by = new Map(), gone = [];
  const walk = o => { for (const c of o.children) { if (skip.includes(c)) continue; if (c.isMesh && !c.isInstancedMesh && !c.material.map) { const k = c.material.uuid + c.castShadow; if (!by.has(k)) by.set(k, []); by.get(k).push(c); gone.push(c); } walk(c); } };
  walk(root);
  for (const list of by.values()) {
    const gs = list.map(m => { let g = m.geometry; g = g.index ? g.toNonIndexed() : g.clone(); for (const n of Object.keys(g.attributes)) if (!['position', 'normal'].includes(n)) g.deleteAttribute(n); return g.applyMatrix4(inv.clone().multiply(m.matrixWorld)); });
    const m = new T.Mesh(BGU.mergeGeometries(gs), list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = true; root.add(m);
  }
  gone.forEach(m => { if (!m.children.length) m.removeFromParent(); });
}
