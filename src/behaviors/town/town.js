// SozoRock town: six places around one ring road. Each place opens its doors when the page reaches it.
import {T, M, lam, flatM, RB, mesh, G, cyl, cv, C, font, rr, mark, markTex, decal, screen, ext, roundShape, poly, bubble, pin, person, provider, wheels, pose, CLOTHES, SKIN, HAIR, LEGS, bake, cl, mix, seg, io, rnd, BGU} from './kit.js';
import {clinic} from './clinic.js';

const STEP = Math.PI / 3, F = 11.9;                 // slot angle, distance of every front wall from the centre
const WH = lam('#ffffff'), IN = lam('#eef4fd'), WALL = lam('#eef4fd', {emissive: '#ffffff', emissiveIntensity: .26}), PANEL = lam('#fafcff', {emissive: '#ffffff', emissiveIntensity: .14}), BL = M(C.blue, {roughness: .5}), NV = lam('#24508f'), SOFT = lam('#5f84bd'), ICE = lam('#dceaff'), STEEL = M('#cfd8e6', {metalness: .6, roughness: .4}), DARK = M('#141a24', {roughness: .8}), GRASS = lam('#a8cba6'), LEAF = lam('#7fae83'), WOOD = lam('#b9c8de');
export const GLASS = M('#8db4ec', {roughness: .12, envMapIntensity: .6});   // lights up in the evening
const text = (w, h, f) => cv(w, h, f);

const signTex = (s, fg = '#fff', px = 104) => text(1400, 170, c => { c.fillStyle = fg; c.font = font(px, 600); c.letterSpacing = '-3px'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 700, 92); });

/* A building whose front is two leaves on hinges. Local +z faces the visitor. */
function building(town, slot, {w = 7.6, d = 4.8, h = 3.1, band = .85, sign, roof, leaf = PANEL, trim = BL}) {
  const o = G(town, 0, .12, 0); o.rotation.y = slot * STEP;
  const b = G(o, 0, 0, F), H = h + band, t = .16;
  mesh(RB(w + .5, .12, d + .9, .04), ICE, 0, .06, -d / 2 + .1, b);
  mesh(RB(w - .1, .06, d - .1, .01, 1), IN, 0, .14, -d / 2, b);
  mesh(RB(w, H, t, .03), WH, 0, .12 + H / 2, -d, b);
  for (const s of [-1, 1]) mesh(RB(t, H, d, .03), WH, s * (w / 2 - t / 2), .12 + H / 2, -d / 2, b);
  mesh(RB(w - .3, H - .1, .04, .01, 1), WALL, 0, .15 + H / 2, -d + .1, b);
  for (const s of [-1, 1]) mesh(RB(.04, H - .1, d - .3, .01, 1), WALL, s * (w / 2 - t - .02), .15 + H / 2, -d / 2, b);
  mesh(RB(w, band, .22, .04), trim, 0, .12 + h + band / 2, -.06, b);
  const sg = decal(signTex(sign, trim === BL ? '#fff' : C.blue), 6.2, .753); sg.position.set(0, .12 + h + band / 2, .058); b.add(sg);
  mesh(RB(w - .1, .1, d - .1, .02), IN, 0, .12 + H - .05, -d / 2, b);
  roof(b, w, d, .12 + H);
  /* leaves */
  const lw = w / 2 - .02, L = [-1, 1].map(s => {
    const p = G(b, s * w / 2, .15, -.04), sh = poly([[0, 0], [lw, 0], [lw, h - .04], [0, h - .04]]);
    const hole = (x, y, a, c) => { const q = new T.Path(); q.moveTo(x, y); q.lineTo(x, y + c); q.lineTo(x + a, y + c); q.lineTo(x + a, y); sh.holes.push(q); };
    const ww = lw - 1.75; hole(.42, .85, ww, 1.35);
    const g = ext(sh, .1, .012); if (s > 0) g.rotateY(Math.PI), 0;
    mesh(g, leaf, 0, 0, 0, p);
    const X = x => -s * x;                             // measured from the hinge towards the middle
    mesh(RB(ww, 1.35, .03, .01, 1), GLASS, X(.42 + ww / 2), .85 + .675, 0, p);
    mesh(RB(.05, 1.35, .07, .01, 1), leaf, X(.42 + ww / 2), .85 + .675, 0, p);
    mesh(RB(ww + .2, .09, .2, .02, 1), trim === BL ? ICE : BL, X(.42 + ww / 2), .8, .06, p);
    mesh(RB(.94, 2.2, .06, .02, 1), BL, X(lw - .49), 1.12, .06, p);
    mesh(RB(.56, 1.0, .02, .01, 1), GLASS, X(lw - .49), 1.5, .1, p);
    mesh(cyl(.028, .028, .5, 10), STEEL, X(lw - .14), 1.05, .15, p);
    p.s = s; return p;
  });
  o.leaves = L; o.room = G(b, 0, .17, -d / 2); o.b = b;
  o.open = k => { for (const p of L) p.rotation.y = p.s * io(k) * 1.98; };
  return o;
}
const flatRoof = extra => (b, w, d, y) => { mesh(RB(w + .24, .2, d + .24, .04), WH, 0, y + .08, -d / 2, b); mesh(RB(w - .2, .08, d - .2, .02, 1), ICE, 0, y + .18, -d / 2, b); if (extra) extra(b, w, d, y + .2); };
const gable = (m, dir = 0, rise = 1.7) => (b, w, d, y) => { const s = dir ? d : w, l = dir ? w : d, g = ext(poly([[-s / 2 - .35, 0], [0, rise], [s / 2 + .35, 0]]), l + .5, .04); if (dir) g.rotateY(Math.PI / 2); mesh(g, m, 0, y, -d / 2, b); };

/* furniture */
const table = (p, x, z, w, d, h = .74, m = WH) => { const g = G(p, x, 0, z); mesh(RB(w, .07, d, .02, 1), m, 0, h, 0, g); for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(RB(.06, h, .06, .01, 1), WOOD, a * (w / 2 - .1), h / 2, b * (d / 2 - .1), g); return g; };
const chair = (p, x, z, r = 0, m = BL) => { const g = G(p, x, 0, z); g.rotation.y = r; mesh(RB(.5, .08, .46, .03, 1), m, 0, .36, 0, g); mesh(RB(.5, .5, .07, .03, 1), m, 0, .66, .22, g); for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(RB(.04, .34, .04, .01, 1), WOOD, a * .19, .17, b * .17, g); return g; };
const sit = (p, x, z, r = 0) => { const q = person(p, x, .3, z, 1.2); q.rotation.y = r; return q; };
const laptop = (p, x, y, z, r, draw) => { const g = G(p, x, y, z); g.rotation.y = r; mesh(RB(.5, .025, .34, .01, 1), STEEL, 0, .015, 0, g); const s = G(g, 0, .02, -.17); s.rotation.x = -.3; mesh(RB(.5, .34, .02, .01, 1), DARK, 0, .17, 0, s); const m = screen(draw, .46, .3); m.position.set(0, .17, .012); s.add(m); return g; };
const monitor = (p, x, y, z, w, tex, r = 0) => { const g = G(p, x, y, z); g.rotation.y = r; mesh(RB(w, w * .6, .05, .02), DARK, 0, .16 + w * .3, 0, g); const m = screen(tex, w - .07, w * .6 - .07); m.position.set(0, .16 + w * .3, .028); g.add(m); mesh(RB(.07, .2, .05, .01, 1), STEEL, 0, .08, -.02, g); mesh(RB(.34, .02, .2, .01, 1), STEEL, 0, .01, 0, g); return g; };

// The SozoRock secure tablet on its stand.
const tablet = (p, x, y, z, w, tex, r = 0) => { const g = G(p, x, y, z), h = w * .7; g.rotation.y = r; const s = G(g, 0, h / 2 * .98, 0); s.rotation.x = -.2; mesh(ext(roundShape(w, h, w * .08), .04, .015), NV, 0, 0, 0, s); tex.repeat.x = .9; tex.offset.x = .1; const m = screen(tex, w * .91, w * .61); m.position.set(0, 0, .037); s.add(m); const b = decal(markTex('#fff', C.blue), w * .1, w * .1); b.position.set(-w * .37, w * .22, .041); s.add(b); mesh(RB(w * .26, h * .8, .03, .01, 1), WH, 0, -h * .1, -.16, s).rotation.x = .35; return g; };
const rug = (p, x, z, r, m = ICE) => { const g = mesh(cyl(r, r, .02, 40), m, x, .015, z, p); g.castShadow = false; return g; };

/* screens */
const providerCall = () => text(960, 600, c => { c.fillStyle = '#cfe0fa'; c.fillRect(0, 0, 960, 600); c.fillStyle = '#e9f1fe'; c.fillRect(0, 430, 960, 170); c.fillStyle = '#fff'; rr(c, 90, 70, 190, 240, 14); c.fill(); c.fillStyle = C.mid; for (let i = 0; i < 3; i++) { rr(c, 118, 104 + i * 62, [130, 100, 118][i], 22, 11); c.fill(); }
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(330, 600); c.bezierCurveTo(335, 380, 420, 340, 540, 340); c.bezierCurveTo(660, 340, 745, 380, 750, 600); c.fill(); c.fillStyle = '#8a5a3c'; c.beginPath(); c.arc(540, 215, 128, 0, 7); c.fill();
  c.strokeStyle = C.blue; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(455, 352); c.bezierCurveTo(470, 480, 600, 480, 628, 352); c.stroke(); c.fillStyle = C.blue; c.beginPath(); c.arc(541, 462, 24, 0, 7); c.fill();
  c.fillStyle = C.navy; rr(c, 700, 40, 220, 66, 33); c.fill(); c.fillStyle = '#fff'; c.font = font(32, 600); c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillText('Connected', 810, 75); });
const codeTex = k => text(640, 400, c => { c.fillStyle = C.navy; c.fillRect(0, 0, 640, 400); const col = ['#6E9BDF', '#ffffff', '#3f7bea', '#a9c4f0']; for (let i = 0; i < 8; i++) { let x = 40 + ((i * 3 + k) % 3) * 34; for (let j = 0; j < 3; j++) { const w = 50 + ((i * 7 + j * 5 + k * 3) % 6) * 22; c.fillStyle = col[(i + j + k) % 4]; rr(c, x, 36 + i * 43, w, 17, 8); c.fill(); x += w + 16; if (x > 500) break; } } });
const projectTex = () => text(1200, 620, c => { c.fillStyle = C.navy; c.fillRect(0, 0, 1200, 620); c.fillStyle = '#fff'; c.font = font(58, 600); c.letterSpacing = '-1.5px'; c.fillText('A real project', 70, 118);
  ['The need, agreed', 'The work, reviewed', 'The result, delivered'].forEach((s, i) => { const y = 218 + i * 122; c.fillStyle = '#0d2c58'; rr(c, 70, y, 700, 94, 22); c.fill(); c.fillStyle = C.mid; c.beginPath(); c.arc(124, y + 47, 24, 0, 7); c.fill(); c.strokeStyle = C.navy; c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(113, y + 48); c.lineTo(121, y + 57); c.lineTo(136, y + 38); c.stroke(); c.fillStyle = '#fff'; c.font = font(42, 500); c.fillText(s, 172, y + 62); });
  c.fillStyle = '#1f62e0'; c.beginPath(); c.arc(975, 360, 160, 0, 7); c.fill(); mark(c, 885, 270, 180, {bg: null}); });
const promptTex = () => text(1400, 700, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 1400, 700); c.fillStyle = C.ink; c.font = font(112, 700); c.letterSpacing = '-4px'; c.fillText('Ask it anything.', 90, 200); c.fillStyle = C.ice; rr(c, 90, 280, 1220, 150, 75); c.fill(); c.fillStyle = C.navy; c.font = font(56, 500); c.letterSpacing = '-1px'; c.fillText('Build me a sign-up page', 160, 374); c.fillStyle = C.blue; c.beginPath(); c.arc(1236, 355, 54, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 11; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(1236, 380); c.lineTo(1236, 330); c.moveTo(1214, 351); c.lineTo(1236, 329); c.lineTo(1258, 351); c.stroke(); c.fillStyle = '#c5d6f2'; [980, 1100, 640].forEach((w, i) => { rr(c, 90, 490 + i * 56, w, 26, 13); c.fill(); }); });
const lapTex = k => text(460, 300, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 460, 300); c.fillStyle = C.ice; rr(c, 34, 34, 250, 66, 26); c.fill(); c.fillStyle = C.blue; rr(c, 170, 122, 256, 66, 26); c.fill(); c.fillStyle = C.ice; rr(c, 34, 210, [300, 220, 270][k % 3], 56, 26); c.fill(); });
const yearTex = () => text(900, 640, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 900, 640); c.fillStyle = C.blue; c.fillRect(0, 0, 900, 150); c.fillStyle = '#fff'; c.font = font(88, 700); c.letterSpacing = '-3px'; c.fillText('2027', 56, 106); for (let i = 0; i < 12; i++) { const x = 130 + (i % 4) * 213, y = 246 + (i / 4 | 0) * 144; c.fillStyle = C.ice; c.beginPath(); c.arc(x, y, 52, 0, 7); c.fill(); c.strokeStyle = C.blue; c.lineWidth = 11; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - 20, y + 2); c.lineTo(x - 5, y + 18); c.lineTo(x + 23, y - 17); c.stroke(); } });

export function buildTown() {
  const o = new T.Group(), P = [];
  /* the plate */
  const disc = (r, h, m, y) => { const g = mesh(cyl(r, r - .12, h, 128), m, 0, y - h / 2, 0, o); g.castShadow = h > .5; return g; };
  disc(24.5, 1.1, lam('#dfe7f3'), 0); disc(24.1, .1, GRASS, .05); disc(22.1, .1, lam('#c5cfde'), .07); disc(17.4, .12, lam('#d6deeb'), .12); disc(6.0, .1, GRASS, .17);
  const dash = new T.InstancedMesh((() => { const g = new T.PlaneGeometry(1.1, .12); g.rotateX(-Math.PI / 2); return g; })(), flatM('#ffffff'), 44), dm = new T.Object3D();
  for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2; dm.position.set(Math.sin(a) * 19.75, .085, Math.cos(a) * 19.75); dm.rotation.set(0, a, 0); dm.updateMatrix(); dash.setMatrixAt(i, dm.matrix); } o.add(dash);
  const zeb = []; for (let s = 0; s < 6; s++) for (let i = 0; i < 6; i++) zeb.push([(s + .5) * STEP, 17.95 + i * .72]);
  const zm = new T.InstancedMesh((() => { const g = new T.PlaneGeometry(1.5, .36); g.rotateX(-Math.PI / 2); return g; })(), flatM('#ffffff'), zeb.length); zeb.forEach(([a, r], i) => { dm.position.set(Math.sin(a) * r, .086, Math.cos(a) * r); dm.rotation.set(0, a, 0); dm.updateMatrix(); zm.setMatrixAt(i, dm.matrix); }); o.add(zm);
  const beacon = pin(3.3); beacon.position.y = .2; o.add(beacon); mesh(cyl(1.5, 1.6, .3, 48), WH, 0, .3, 0, o);

  /* trees */
  { const cg = BGU.mergeGeometries([[0, 1.55, 0, .82], [.42, 1.2, .2, .6], [-.38, 1.25, -.22, .62], [.05, 1.15, -.45, .55]].map(([x, y, z, r]) => { const g = new T.IcosahedronGeometry(r, 3); g.translate(x, y, z); return g; })), tg = cyl(.09, .13, 1, 8); tg.translate(0, .5, 0);
    const Q = []; for (let s = 0; s < 6; s++) { const a = (s + .5) * STEP; Q.push([a, 12.4, .95], [a - .02, 14.9, 1.12]); } for (let i = 0; i < 9; i++) Q.push([i * .7 + .2, 3.7 + (i % 3) * .6, .85 + (i % 2) * .25]);
    const n = Q.length, ci = new T.InstancedMesh(cg, lam('#fffffe'), n), ti = new T.InstancedMesh(tg, lam('#8b7a6c'), n), col = new T.Color();
    Q.forEach(([a, r, s], i) => { dm.position.set(Math.sin(a) * r, .15, Math.cos(a) * r); dm.rotation.set(0, i * 1.7, 0); dm.scale.setScalar(s); dm.updateMatrix(); ci.setMatrixAt(i, dm.matrix); ti.setMatrixAt(i, dm.matrix); ci.setColorAt(i, col.setHSL(.34 + rnd() * .03, .24 + rnd() * .07, .42 + rnd() * .08)); });
    dm.scale.setScalar(1); ci.castShadow = ci.receiveShadow = ti.castShadow = true; o.add(ci, ti); }

  /* 0 Health Access Day: the mobile clinic outside a community center */
  { const s = G(o, 0, .12, 0), g = G(s, 0, 0, 8.9);
    mesh(RB(8.6, 3.0, 3.4, .06), WH, 0, 1.5, -1.7, g); gable(NV, 1, 1.5)(g, 8.6, 3.4, 3.0);
    for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) mesh(RB(1.0, 1.2, .06, .03, 1), GLASS, -3.5 + i * 1.4, 1.6, .03, g); mesh(RB(1.7, 2.0, .08, .03, 1), BL, 0, 1.0, .03, g);
    mesh(RB(4.7, .62, .08, .04), BL, 0, 2.55, .06, g); const d = decal(signTex('Community Center'), 4.7, .57); d.position.set(0, 2.55, .11); g.add(d);
    const tent = (x, z, r, w, c1, c2, label) => { const t = G(s, x, 0, z); t.rotation.y = r; for (const p of [-1, 1]) for (const q of [-1, 1]) mesh(cyl(.045, .045, 2.1, 10), STEEL, p * (w / 2 - .1), 1.05, q * (w / 2 - .1), t); const cn = mesh(new T.ConeGeometry(w * .735, .9, 4), M(c1, {roughness: .65}), 0, 2.68, 0, t); cn.rotation.y = Math.PI / 4; mesh(RB(w + .06, .34, w + .06, .03), M(c1, {roughness: .65}), 0, 2.1, 0, t); const dd = decal(signTex(label, c2, 128), w * .98, w * .119); dd.position.set(0, 2.1, w / 2 + .036); t.add(dd); return t; };
    const t1 = tent(-5.9, 13.7, -.42, 2.5, C.blue, '#ffffff', 'Welcome'), t2 = tent(6.1, 13.5, .44, 2.7, '#ffffff', C.blue, 'Health education');
    mesh(RB(1.7, .74, .5, .04), WH, 0, .37, .2, t1); mesh(RB(1.8, .06, .6, .02), BL, 0, .77, .2, t1); provider(t1, -.3, 0, -.5); person(t1, .2, 0, 1.2).rotation.y = Math.PI;
    for (let i = 0; i < 3; i++) { chair(t2, (i - 1) * .7, .45); sit(t2, (i - 1) * .7, .45); } const ht = screen(text(900, 600, x => { x.fillStyle = '#fff'; x.fillRect(0, 0, 900, 600); x.fillStyle = C.blue; x.font = font(104, 700); x.letterSpacing = '-4px'; x.fillText('Your health,', 60, 160); x.fillStyle = C.ink; x.fillText('in plain words.', 60, 278); x.fillStyle = C.ice; for (let i = 0; i < 3; i++) { rr(x, 60, 350 + i * 74, [640, 720, 500][i], 34, 17); x.fill(); } }), 1.5, 1.0); ht.position.set(0, 1.2, -.86); t2.add(ht); mesh(RB(1.62, 1.12, .06, .03), BL, 0, 1.2, -.9, t2); provider(t2, -1.0, 0, -.55);
    const cl0 = clinic(), ar = G(o, 0, .1, 0); cl0.position.z = 14.5; ar.add(cl0); o.arm = ar; o.clinic = cl0;
    const pr = provider(cl0.inside, -.95, .0, .15); pr.rotation.y = -1.2; const pt = person(cl0.inside, -1.9, .56, -.1, 1.1); pt.rotation.y = 1.2; provider(cl0.inside, .7, 0, -.25);
    const line = G(s, 0, 0, 0); [[-1.4, 16.7], [-.7, 17.0], [.5, 16.8], [1.25, 16.95], [2.6, 16.7]].forEach(([x, z], i) => { (i === 2 ? wheels : person)(line, x, 0, z).rotation.y = Math.PI + (i % 2 ? .5 : -.4); }); o.line = line;
    P.push({open: k => { cl0.wall(io(seg(k, .15, 1))); cl0.awn(0); cl0.steps(io(seg(k, 0, .4))); line.visible = k > .02; line.scale.setScalar(Math.max(.01, io(seg(k, .1, .6)))); line.position.y = 0; }}); }

  /* 1 Library with a Health Equity Hub */
  { const s = building(o, 1, {sign: 'Public Library', roof: flatRoof((b, w, d, y) => { mesh(RB(3.2, .7, 2.4, .05), WH, 0, y + .3, -d / 2, b); mesh(RB(2.8, .4, .06, .02, 1), GLASS, 0, y + .32, -d / 2 + 1.2, b); })}), r = s.room;
    const cols = [C.blue, C.mid, '#ffffff', '#2f6fdc', C.navy, '#b9d0f4'];
    for (let u = 0; u < 2; u++) { const g = G(r, -2.75 + u * 1.75, 0, -1.95); mesh(RB(1.7, 2.7, .4, .02), WOOD, 0, 1.35, -.02, g); for (let j = 0; j < 4; j++) { mesh(RB(1.56, .56, .1, .01, 1), lam('#8fa5c6'), 0, .42 + j * .64, .2, g); let x = -.72; let q = 0; while (x < .66) { const w = .09 + rnd() * .07, h = .36 + rnd() * .14; mesh(RB(w - .01, h, .3, .008, 1), lam(cols[(rnd() * 6) | 0]), x + w / 2, .15 + j * .64 + h / 2, .2, g); x += w; if (++q === 8 && j % 2) x += .12; } } }
    rug(r, -1.7, .3, 1.25); table(r, -1.7, .3, 1.3, .8, .66); chair(r, -2.35, .55, -.5); sit(r, -2.35, .5, .9); chair(r, -1.0, .1, 1.0); sit(r, -1.0, .1, -1.2); for (const [x, z, k] of [[-1.9, .3, .2], [-1.45, .4, -.3]]) { const bk = mesh(RB(.36, .05, .26, .01, 1), BL, x, .73, z, r); bk.rotation.y = k; }
    /* the private room */
    const h = G(r, 1.75, 0, -.35), gw = M('#bcd6fb', {roughness: .1, transparent: true, opacity: .34, envMapIntensity: .7});
    rug(h, 0, .2, 1.3); for (const x of [-1.45, 1.45]) mesh(RB(.07, 2.35, 3.0, .02, 1), gw, x, 1.2, -.1, h).castShadow = false; mesh(RB(3.0, .34, 3.1, .05), BL, 0, 2.5, -.1, h); const hs = decal(signTex('Health Equity Hub', '#fff', 118), 2.7, .328); hs.position.set(0, 2.5, 1.456); h.add(hs);
    table(h, 0, -.75, 1.7, .62, .7); tablet(h, 0, .74, -.72, 1.42, providerCall()); chair(h, -.55, .35, .35, lam('#2f6fdc')); const p = sit(h, -.62, .3, Math.PI - .35);
    P.push(s); }

  /* 2 A home: the Primary Care Access Program */
  { const s = building(o, 2, {w: 6.8, band: .7, sign: 'A year of primary care', trim: WH, roof: (b, w, d, y) => { gable(NV, 0, 1.8)(b, w, d, y); mesh(RB(.6, 1.5, .6, .04), WH, 2.1, y + 1.0, -d / 2 - 1, b); mesh(RB(.9, .7, .06, .03, 1), GLASS, 0, y + .65, .3, b); }}), r = s.room;
    rug(r, -.3, .5, 1.5); const so = G(r, -.9, 0, -.7), sm = M('#2f6fdc', {roughness: .75}); mesh(RB(2.5, .42, .95, .1), sm, 0, .32, 0, so); mesh(RB(2.5, .7, .28, .1), sm, 0, .75, -.42, so); for (const x of [-1, 1]) mesh(RB(.28, .6, .95, .1), sm, x * 1.2, .42, 0, so); mesh(RB(.46, .4, .16, .07), WH, -.75, .72, -.2, so).rotation.z = .2;
    const a = person(so, -.35, .44, .05, 1.2); a.rotation.y = .5; person(so, .5, .44, .05, 1.2).rotation.y = .5;
    const wall = screen(yearTex(), 1.65, 1.17); wall.position.set(-1.0, 1.95, -2.24); r.add(wall); mesh(RB(1.75, 1.27, .06, .02), BL, -1.0, 1.95, -2.29, r);
    table(r, -.6, .75, 1.2, .6, .42); laptop(r, -.6, .46, .75, -.2, lapTex(1));
    const lamp = G(r, 1.0, 0, -1.5); mesh(cyl(.2, .22, .05), STEEL, 0, .03, 0, lamp); mesh(cyl(.025, .025, 1.7, 8), STEEL, 0, .88, 0, lamp); mesh(new T.CylinderGeometry(.2, .36, .42, 24), ICE, 0, 1.85, 0, lamp);
    const tv = G(r, 2.35, 0, .1); tv.rotation.y = -.9; mesh(RB(1.7, .5, .5, .04), WH, 0, .28, 0, tv); monitor(tv, 0, .52, 0, 1.6, providerCall());
    /* a ride waiting outside */
    const c = G(s, 4.6, 0, 16); c.rotation.y = -Math.PI / 2 + .22; car(c, '#ffffff'); mesh(RB(.5, .16, .24, .05), BL, 0, 1.36, .1, c);
    P.push(s); }

  /* 3 Workforce Capacity */
  { const s = building(o, 3, {w: 8, sign: 'Workforce Capacity', roof: flatRoof((b, w, d, y) => { for (let i = 0; i < 5; i++) { const p = mesh(RB(1.1, .05, 2.2, .01, 1), M('#1c3c74', {roughness: .7, envMapIntensity: .15}), -2.8 + i * 1.35, y + .32, -d / 2, b); p.rotation.x = .28; } })}), r = s.room;
    const sc = screen(projectTex(), 3.4, 1.757); sc.position.set(-.15, 1.72, -2.24); r.add(sc); mesh(RB(3.52, 1.88, .07, .03), DARK, -.15, 1.72, -2.29, r);
    for (let i = 0; i < 3; i++) { const k = G(r, 2.45 + (i - .5) * .62 - .1, 0, -1.75); mesh(RB(.58, 2.3, .8, .03), DARK, 0, 1.15, 0, k); for (let j = 0; j < 9; j++) { mesh(RB(.48, .15, .03, .01, 1), lam('#22304a'), 0, .3 + j * .22, .41, k); mesh(RB(.05, .05, .02, .005, 1), flatM(j % 3 ? '#4b93ff' : '#ffffff'), .17, .3 + j * .22, .432, k); mesh(RB(.05, .05, .02, .005, 1), flatM('#8cc0ff'), .09, .3 + j * .22, .432, k); } }
    [[-2.35, .35], [-.1, .75], [2.15, .35]].forEach(([x, z], i) => { const g = G(r, x, 0, z); g.rotation.y = [.5, 0, -.5][i]; table(g, 0, -.3, 1.6, .7, .72); monitor(g, -.05, .755, -.42, 1.0, codeTex(i)); chair(g, -.2, .5, 0); sit(g, -.2, .5, Math.PI); });
    person(r, -3.0, 0, -1.3).rotation.y = .8; const pv = person(r, 1.0, 0, -1.2); pv.rotation.y = -.4;
    P.push(s); }

  /* 4 AI & Society: a Who Decides? forum */
  { const s = building(o, 4, {w: 8, h: 3.1, band: .8, sign: 'Who Decides? Forum', roof: (b, w, d, y) => { mesh(RB(w + .3, .16, d + .5, .04), WH, 0, y + .05, -d / 2 + .1, b); gable(WH, 0, 1.5)(b, w - .2, d - .1, y + .1); const g = ext(poly([[-3.1, .1], [0, 1.12], [3.1, .1]]), .06, .01); mesh(g, BL, 0, y + .16, .26, b); const m = decal(markTex(C.blue, '#fff'), .56, .56); m.position.set(0, y + .6, .31); b.add(m); }}), r = s.room;
    rug(r, 0, .1, 2.15); mesh(cyl(1.15, 1.15, .1, 48), WH, 0, .74, .1, r); mesh(cyl(.22, .5, .7, 24), BL, 0, .37, .1, r); mesh(cyl(.42, .42, .03, 32), BL, 0, .805, .1, r);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + .26, x = Math.sin(a) * 1.72, z = .1 + Math.cos(a) * 1.6; const c = mesh(cyl(.21, .21, .36, 18), BL, x, .18, z, r); const p = person(r, x, .32, z, 1.08); p.rotation.y = a + Math.PI; }
    const B = [['Who decides?', 2.35, -1, C.blue, '#fff', -1.35, 2.0, -.9, .12], ['We do.', 1.5, 1, '#ffffff', C.blue, 1.35, 2.1, -.9, -.12], ['At work', 1.6, 1, C.navy, '#fff', 2.75, 1.5, -.5, -.3], ['In care', 1.5, -1, C.mid, '#fff', -2.95, 1.4, -.3, .35]].map(([t, w, sd, bg, fg, x, y, z, ry]) => { const b = bubble(t, w, sd, bg, fg); b.position.set(x, y, z); b.rotation.y = ry; b.scale.setScalar(.86); r.add(b); return b; });
    s.moving = B; const op = s.open; s.open = k => { op(k); B.forEach((b, i) => b.scale.setScalar(Math.max(.001, .86 * back(seg(k, .35 + i * .12, .75 + i * .08))))); };
    P.push(s); }

  /* 5 SozoRock AI Lab, Tuesday evening */
  { const s = building(o, 5, {w: 7.8, sign: 'SozoRock AI Lab', roof: (b, w, d, y) => { mesh(RB(w + .24, .16, d + .24, .04), WH, 0, y + .06, -d / 2, b); for (let i = 0; i < 3; i++) { const g = ext(poly([[-1.25, 0], [-1.25, .25], [1.15, 1.05], [1.25, 0]]), d - .2, .02); mesh(g, SOFT, -2.55 + i * 2.55, y + .14, -d / 2, b); mesh(RB(.05, .7, d - .8, .01, 1), GLASS, -2.55 + i * 2.55 + 1.25, y + .6, -d / 2, b); } }}), r = s.room;
    const sc = screen(promptTex(), 3.7, 1.85); sc.position.set(.2, 1.6, -2.24); r.add(sc); mesh(RB(3.82, 1.97, .07, .03), DARK, .2, 1.6, -2.29, r); const tch = person(r, -2.35, 0, -1.5, 1.35); tch.rotation.y = .5;
    const ck = decal(text(256, 256, c => { c.fillStyle = '#fff'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.lineWidth = 16; c.strokeStyle = C.blue; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.stroke(); c.lineCap = 'round'; c.strokeStyle = C.navy; c.beginPath(); c.moveTo(128, 128); const h = 6.5 / 12 * Math.PI * 2; c.lineTo(128 + Math.sin(h) * 54, 128 - Math.cos(h) * 54); c.moveTo(128, 128); c.lineTo(128, 206); c.stroke(); }), .72, .72); ck.position.set(-2.5, 1.9, -2.24); r.add(ck);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const x = (i - 1) * 2.1 + (j ? .3 : 0), z = -.35 + j * 1.45; table(r, x, z - .3, 1.45, .5, .66, WH); laptop(r, x, .7, z - .32, Math.PI * 0 + .1, lapTex(i + j)); chair(r, x, z + .32, 0); sit(r, x, z + .3, Math.PI); }
    P.push(s); }

  /* cars and people on the move */
  o.cars = ['#ffffff', '#2f6fdc', '#24344f'].map((c, i) => { const a = G(o, 0, .07, 0), k = G(a, 0, 0, 20.9); k.rotation.y = -Math.PI / 2; car(k, c); a.v = .055; a.a0 = i * 2.1 + 1.2; return a; });
  const n = 34, wk = pose('walk'), im = (g, r = .62) => { const m = new T.InstancedMesh(g, M('#fffffd', {roughness: r, envMapIntensity: .28}), n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; o.add(m); return m; };
  const parts = [[im(wk.top), CLOTHES, 5], [im(wk.legs), LEGS, 1], [im(wk.skin), SKIN, 4], [im(wk.shoes), ['#0c1a30'], 1], [im(wk.hair[0], .8), HAIR, 4]];
  const W = []; for (let i = 0; i < n; i++) { W.push({a: i / n * 6.283 + rnd() * .12, r: 16.4 + (i % 3) * .3, v: (i % 2 ? 1 : -1) * (.018 + rnd() * .014), s: 1.12 + rnd() * .22}); parts.forEach(([m, c, q]) => m.setColorAt(i, new T.Color(c[(i * q + (i / c.length | 0)) % c.length]))); }
  // Walkers step aside at the clinic, where a line has formed.
  o.walk = t => { W.forEach((w, i) => { const a = w.a + w.v * t; let q = Math.abs(((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI); const near = seg(q, .5, .38); dm.position.set(Math.sin(a) * w.r, .12 + Math.abs(Math.sin(t * 5 + i)) * .045, Math.cos(a) * w.r); dm.rotation.set(0, a + (w.v > 0 ? Math.PI / 2 : -Math.PI / 2), Math.sin(t * 5 + i) * .06); dm.scale.setScalar(Math.max(.001, near > .4 ? .001 : w.s)); dm.updateMatrix(); for (const [m] of parts) m.setMatrixAt(i, dm.matrix); }); for (const [m] of parts) m.instanceMatrix.needsUpdate = true; for (const c of o.cars) c.rotation.y = c.a0 + c.v * t; };

  /* join still parts */
  const leaves = P.flatMap(p => p.leaves || []), bub = P.flatMap(p => p.moving || []), cm = o.clinic.moving;
  leaves.forEach(l => bake(l)); bub.forEach(l => bake(l)); bake(cm[0], [cm[1]]); [cm[1], cm[2], cm[3]].forEach(l => bake(l)); bake(o.clinic, cm); bake(o.line); o.cars.forEach(l => bake(l));
  bake(o, [...leaves, ...bub, o.arm, o.line, beacon, ...o.cars]);
  o.places = P; o.beacon = beacon; return o;
}
const back = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2 * Math.pow(x - 1, 3) + Math.pow(x - 1, 2);
function car(p, c) { const m = M(c, {roughness: .3, clearcoat: .6}); mesh(RB(1.25, .5, 2.6, .18), m, 0, .5, 0, p); mesh(RB(1.05, .5, 1.45, .17), M('#13233c', {roughness: .1, clearcoat: 1}), 0, .95, .1, p); mesh(RB(1.0, .08, 1.2, .04), m, 0, 1.2, .1, p); for (const s of [-1, 1]) for (const q of [-.8, .8]) { const w = mesh(cyl(.25, .25, .16, 18), DARK, s * .58, .25, q, p); w.rotation.z = Math.PI / 2; } }
