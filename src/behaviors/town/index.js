// Draws the town behind the opening story and moves the camera with the scroll.
import {T, C, cl, mix, seg, io, initEnv, allMats} from './kit.js';
import {buildTown, GLASS} from './town.js';

import {$, $$} from '../tools.js';
const stage = $('#stage'), scene = $('.scene'), view = $('#view') || scene, canvas = $('#town') || scene.appendChild(Object.assign(document.createElement('canvas'), {id: 'town', ariaHidden: 'true'})), acts = $$('#stage article'), jump = $$('#jump a'), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const D2 = Math.PI / 180;

/* camera at each stop: turn, tilt, distance, aim (distance from centre, height) */
const STOPS = [
  {az: -14, el: 25, d: 86, r: 0, y: 1.2},
  {az: 9, el: 15, d: 23, r: 13, y: 1.7},
  {az: 65, el: 11, d: 19.5, r: 10.9, y: 1.75},
  {az: 125, el: 11, d: 19.5, r: 11.1, y: 2.0},
  {az: 184, el: 11, d: 19.5, r: 10.7, y: 1.75},
  {az: 244, el: 15.5, d: 20, r: 10.7, y: 1.9},
  {az: 305, el: 11, d: 20, r: 10.7, y: 1.8}];

/* where the page is, as a number: 0 is the opening, 1 to 6 are the places */
let mids = [], vh = innerHeight;
const host = view, pin = stage ? null : +scene.dataset.stop;                      // the box holding the town, and a fixed stop on program pages
const measure = () => {
  vh = innerHeight; if (!stage) return;
  mids = acts.map(a => { const b = a.getBoundingClientRect(); return b.top + scrollY + b.height / 2; });
  mids[0] = vh / 2;
};
const where = () => {
  if (pin !== null) return pin;
  const y = scrollY + vh / 2;
  if (y <= mids[0]) return 0;
  for (let i = 0; i < mids.length - 1; i++) if (y < mids[i + 1]) return i + io(seg((y - mids[i]) / (mids[i + 1] - mids[i]), .16, .84));
  return mids.length - 1;
};
measure();

/* page chrome follows the story even where the 3D scene cannot run */
function chrome(s) {
  if (!stage) return;
  const n = Math.round(s), g = $('#ground'), on = scrollY + vh * .4 > stage.offsetTop + g.offsetTop + g.offsetHeight && scrollY + vh * .75 < stage.offsetTop + stage.offsetHeight;
  root.classList.toggle('night', s > 5.5 && scrollY < stage.offsetTop + stage.offsetHeight - 40);
  root.classList.toggle('in-town', on && s > .5);
  jump.forEach((a, i) => i + 1 === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (view.dataset.still) view.dataset.still = n;
}
addEventListener('resize', () => { measure(); chrome(where()); });
addEventListener('load', measure);
document.fonts.ready.then(measure);
addEventListener('scroll', () => chrome(where()), {passive: true});

async function start() {
  await Promise.all([500, 600, 700].map(w => document.fonts.load(`${w} 40px "Instrument Sans"`)));
  const R = new T.WebGLRenderer({canvas, antialias: true, powerPreference: 'high-performance'});
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.NoToneMapping; initEnv(R);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 1, 240), town = buildTown(); S.add(town);
  const sky = new T.HemisphereLight('#ffffff', '#dfe8f6', 1.85), sun = new T.DirectionalLight('#ffffff', 1.5);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 4; sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; S.add(sky, sun, sun.target);
  const lamp = new T.PointLight('#e6f0ff', 0, 14, 1.4), glow = new T.PointLight('#e6f0ff', 0, 12, 1.6), la0 = 5 * Math.PI / 3;
  lamp.position.set(Math.sin(la0) * 10.1, 3.0, Math.cos(la0) * 10.1); glow.position.set(Math.sin(la0) * 14.5, 3.4, Math.cos(la0) * 14.5); S.add(lamp, glow);
  const mats = allMats().filter(m => 'envMapIntensity' in m).map(m => [m, m.envMapIntensity, m.emissive.r ? m.emissiveIntensity : 0]); GLASS.emissive = new T.Color('#d8e8ff');
  const day = new T.Color(C.bg), dusk = new T.Color(C.navy), bg = new T.Color(), sunDay = new T.Color('#ffffff'), sunDusk = new T.Color('#6f97e6');
  S.background = bg;

  let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), lastE = -1, lastSpan = 0;
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || w === W && h === H) return; W = w; H = h; R.setPixelRatio(dpr); R.setSize(W, H, false); cam.aspect = W / H; };

  function frame(s, t, mid = !stage, sway = 0) {
    size();
    const i = Math.min(STOPS.length - 1, Math.floor(s)), f = s - i, A = STOPS[i], B = STOPS[Math.min(STOPS.length - 1, i + 1)], m = k => mix(A[k], B[k], f);
    const tall = W < 820, hero = cl(1 - s), arc = i > 0 ? Math.sin(f * Math.PI) : 0;
    const az = (m('az') + sway) * D2, el = (m('el') + arc * 4) * D2;
    const fit = mid ? Math.max(.92, 1.14 / cam.aspect) : tall ? mix(1.0, 1.24, hero) * Math.max(1, .62 / cam.aspect) * mix(W > 600 ? 1.2 : 1, 1, hero) : Math.max(1, 1.5 / cam.aspect), d = (m('d') + arc * 9) * fit;
    const aim = m('r'), slot = i === 0 ? 0 : mix(i - 1, i, f) * Math.PI / 3;
    const tx = Math.sin(slot) * aim, tz = Math.cos(slot) * aim, ty = m('y');
    cam.position.set(tx + Math.sin(az) * Math.cos(el) * d, ty + Math.sin(el) * d, tz + Math.cos(az) * Math.cos(el) * d); cam.lookAt(tx, ty, tz);
    /* leave clear room for the words: to the left on wide screens, below on phones */
    const sx = mid || tall ? 0 : mix(.155, .275, hero), sy = mid ? 0 : tall ? mix(.2, -.2, hero) : mix(0, -.085, hero);
    cam.setViewOffset(W, H, -sx * W, sy * H, W, H);
    /* the sun turns with the visitor, then sets */
    const e = seg(s, 5.25, 5.9), la = az - 38 * D2 + s * .05, span = mix(26, 13, cl(s));
    sun.position.set(tx + Math.sin(la) * 26, mix(34, 26, cl(s)), tz + Math.cos(la) * 26); sun.target.position.set(tx, 0, tz);
    if (lastSpan !== span) { lastSpan = span; Object.assign(sun.shadow.camera, {left: -span, right: span, top: span, bottom: -span, near: 1, far: 90}); sun.shadow.camera.updateProjectionMatrix(); }
    if (e !== lastE) {
      lastE = e; bg.copy(day).lerp(dusk, e); sky.intensity = mix(1.85, .3, e); sun.intensity = mix(1.5, .42, e); sun.color.copy(sunDay).lerp(sunDusk, e);
      lamp.intensity = e * 11; glow.intensity = e * 5; GLASS.emissiveIntensity = e * .8; for (const [q, v, u] of mats) { q.envMapIntensity = v * mix(1, .22, e); if (u) q.emissiveIntensity = u * mix(1, .35, e); }
    }
    /* doors, and the clinic driving in */
    town.places.forEach((p, k) => p.open(seg(1 - Math.abs(s - (k + 1)), .42, .96)));
    const roll = 1 - io(seg(s, 0, .72)); town.arm.rotation.y = -roll * 58 * D2; town.clinic.position.z = mix(14.5, 18.7, io(seg(roll, 0, .35))); town.clinic.position.y = mix(.02, -.04, seg(roll, 0, .35));
    { const v = cam.position, l = Math.hypot(v.x, v.y - 3.3, v.z); town.beacon.face.position.set(v.x / l * .5, .95 + (v.y - 3.3) / l * .5, v.z / l * .5); }
    town.walk(t); R.render(S, cam);
  }

  let px = 0, gx = 0, s = where(), last = performance.now(), run = 0, slow = 0, seen = true, raf = 0;
  const loop = now => {
    raf = 0; const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now; const goal = where();
    px += (gx - px) * (1 - Math.exp(-dt * 4));
    if (calm.matches) s = Math.round(goal); else { s += (goal - s) * (1 - Math.exp(-dt * (pin === null ? 7 : 2.2))); if (Math.abs(goal - s) < .0004) s = goal; run += dt; }
    chrome(s); frame(s, 6 + run, undefined, calm.matches ? 0 : px);
    if (dt > .034 && dpr > 1) { if (++slow > 24) { dpr = Math.max(1, dpr - .5); slow = 0; W = 0; } } else slow = Math.max(0, slow - .5);
    if (seen && !calm.matches) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const eye = new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; wake(); });
  addEventListener('pointermove', e => { gx = pin === null ? 0 : (e.clientX / innerWidth - .5) * -9; }, {passive: true});
  if (canvas.parentNode.firstChild !== canvas) host.prepend(canvas);
  s = stage ? where() : calm.matches ? pin : pin - .6; host.classList.add('live'); frame(s, 6 + run); chrome(s); eye.observe(host); wake();
  addEventListener('scroll', wake, {passive: true}); addEventListener('resize', wake); calm.addEventListener('change', wake);
}
chrome(where());
start().catch(e => console.warn('3D town not available, showing pictures instead.', e));
