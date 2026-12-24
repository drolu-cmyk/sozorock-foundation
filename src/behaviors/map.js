// New York in relief: a real height map, one region lifted at a time, and a camera that travels between them.
import * as T from 'three';
import EDGE from './edge.js';
import {file} from './tools.js';
const RATIO = .7872, WIDE = 10, DEEP = WIDE * RATIO, TALL = .5, UP = .16, BASE = -.2;
// Real towns in each region, as positions on the map (0 to 1 across, 0 to 1 down). The first one is where the route arrives.
const TOWNS = [[['Buffalo', .122, .481], ['Jamestown', .0781, .6483], ['Wellsville', .2364, .6431]], [['Rochester', .2782, .4233], ['Albion', .2063, .404, 1], ['Penn Yan', .3465, .529]], [['Binghamton', .4862, .648], ['Elmira', .3767, .6498], ['Delhi', .6094, .6101]], [['Syracuse', .458, .4465], ['Auburn', .4065, .4714], ['Oswego', .4133, .3591]], [['Utica', .5705, .4352], ['Gloversville', .6798, .4455], ['Cobleskill', .6624, .5254]], [['Watertown', .4871, .2468], ['Plattsburgh', .7894, .0885], ['Malone', .6858, .0557]], [['Albany', .7521, .5308], ['Glens Falls', .7659, .3905], ['Hudson', .7478, .6155]], [['Poughkeepsie', .7318, .7316], ['Monticello', .6373, .741], ['New City', .7234, .8468]], [['The Bronx', .7387, .9095, 1], ['Queens', .7473, .9335], ['Staten Island', .7036, .9642]], [['Hempstead', .769, .9381], ['Riverhead', .8867, .8946], ['Montauk', .9737, .8699, 1]]];
// Middle and size of each region.
const BOX = [[.142, .57, .22, .263], [.273, .473, .203, .163], [.459, .6, .367, .15], [.459, .44, .146, .239], [.62, .46, .185, .3], [.647, .2, .324, .333], [.755, .5, .119, .34], [.702, .75, .172, .24], [.735, .92, .12, .1], [.85, .905, .24, .12]];
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const at = (u, v, y = 0) => new T.Vector3((u - .5) * WIDE, y, (v - .5) * DEEP);

export async function open({canvas, pins, small, calm, pick}) {
  const gl = new T.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'low-power'});
  gl.setClearColor(0, 0);
  const load = (u, fix) => new Promise((ok, no) => new T.TextureLoader().load(u, t => { t.colorSpace = T.NoColorSpace; if (fix) { t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; } else t.anisotropy = 8; ok(t); }, undefined, no));
  const [land, high, reg] = await Promise.all([load(file(`img/ny-land${small ? '-m' : ''}.webp`)), load(file('img/ny-high.webp')), load(file('img/ny-reg.png'), true)]);
  const read = t => { const c = document.createElement('canvas'), w = c.width = t.image.width, h = c.height = t.image.height, x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(t.image, 0, 0); const d = x.getImageData(0, 0, w, h).data; return (u, v) => u < 0 || v < 0 || u >= 1 || v >= 1 ? 0 : d[((v * h | 0) * w + (u * w | 0)) * 4]; };
  const H = read(high), G = read(reg), who = (u, v) => Math.round(G(u, v) / 20) - 1, height = (u, v) => { const k = H(u, v) / 255; return k * k * TALL; };

  const N = small ? 300 : 520, geo = new T.PlaneGeometry(WIDE, DEEP, N, Math.round(N * RATIO)); geo.rotateX(-Math.PI / 2);
  const scene = new T.Scene(), px = new T.Vector2(1 / 1480, 1 / 1165), hub = {value: new T.Vector3(0, 0, 99)}, over = {value: 0};
  const GLSL = `uniform sampler2D land,high,reg;uniform vec2 px;uniform vec3 hub;uniform float k,s,over;varying vec2 q;varying vec3 w;
    const vec3 deep=vec3(.0275,.1137,.2314);
    float at(vec2 c,float n){float v=texture2D(reg,(c+.5)*px).r*255./20.;return n<.5?step(.5,v):1.-step(.5,abs(v-n));}
    float cover(vec2 p,float n){vec2 g=p/px-.5,i=floor(g),f=g-i;return mix(mix(at(i,n),at(i+vec2(1,0),n),f.x),mix(at(i+vec2(0,1),n),at(i+vec2(1,1),n),f.x),f.y);}
    float far(){return smoothstep(hub.z*.6,hub.z,distance(w.xz,hub.xy));}
    void done(vec3 c,float a){gl_FragColor=vec4(mix(c,deep,far()),a);}`;
  const top = `varying vec2 q;varying vec3 w;uniform sampler2D high;uniform float s;void main(){q=uv;float h=texture2D(high,uv).r;w=vec3(position.x,h*h*${TALL}+s*${UP},position.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  const paint = (k, vertexShader, main, more) => new T.ShaderMaterial({uniforms: {land: {value: land}, high: {value: high}, reg: {value: reg}, px: {value: px}, hub, over, k: {value: k}, s: {value: 0}}, vertexShader, fragmentShader: GLSL + main, transparent: true, ...more});
  const flat0 = paint(0, top, `void main(){float c=cover(q,0.);if(c<.35)discard;float g=texture2D(land,q).r,wet=1.-smoothstep(.03,.12,g);g=clamp((g-.47)*1.7+.5,0.,1.);
    vec3 col=mix(vec3(.035,.15,.34),vec3(.27,.46,.77),g);col=mix(col,vec3(.02,.09,.2),wet);
    float n=floor(texture2D(reg,q).r*255./20.+.5),e=0.;for(int i=0;i<4;i++){vec2 d=(i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1))*px;float m=floor(texture2D(reg,q+d).r*255./20.+.5);if(m>.5&&m!=n)e+=.25;}
    col=mix(col,vec3(.52,.7,1.),e*.7);if(over>.5&&abs(over-n)<.5)col=mix(col,vec3(.5,.72,1.),.3);done(col,smoothstep(.35,.65,c));}`);
  scene.add(new T.Mesh(geo, flat0));

  /* the sides: the state stands on a base, and the chosen region stands on the state */
  const wall = (rings, low) => { const pos = [], up = [], idx = []; for (const r of rings) { let x = 0, y = 0; const o = pos.length / 3, n = r.length / 2; for (let i = 0; i <= n; i++) { if (i < n) { x += r[i * 2]; y += r[i * 2 + 1]; } else { x = r[0]; y = r[1]; } const u = x / 4096, v = y / 4096; for (const t of [0, 1]) { pos.push((u - .5) * WIDE, height(u, v), (v - .5) * DEEP); up.push(t); } if (i < n) { const a = o + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('up', new T.Float32BufferAttribute(up, 1)); g.setIndex(idx); return g; };
  const side = low => `attribute float up;varying vec2 q;varying vec3 w;uniform float s;void main(){q=vec2(up,0.);w=vec3(position.x,mix(${low},position.y+s*${UP},up),position.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  scene.add(new T.Mesh(wall(EDGE[0]), paint(0, side(BASE.toFixed(3)), `void main(){done(vec3(.045,.19,.44),1.);}`, {side: T.DoubleSide})));
  const litMain = `void main(){float c=cover(q,k);if(c<.35)discard;float g=texture2D(land,q).r,wet=1.-smoothstep(.03,.12,g);g=clamp((g-.47)*1.8+.52,0.,1.);
    vec3 lit=g<.5?mix(vec3(.02,.17,.5),vec3(.33,.58,.98),g*2.):mix(vec3(.33,.58,.98),vec3(.97,.99,1.),g*2.-1.);lit=mix(lit,vec3(.02,.2,.5),wet);
    vec3 rest=mix(vec3(.035,.15,.34),vec3(.27,.46,.77),g);float rim=1.-smoothstep(.55,1.,c);lit=mix(lit,vec3(1.),rim*.9);
    gl_FragColor=vec4(mix(rest,lit,s),smoothstep(.35,.65,c));}`;
  const raise = () => { const a = new T.Mesh(geo, paint(1, top, litMain)), b = new T.Mesh(new T.BufferGeometry(), paint(1, side('position.y'), `void main(){gl_FragColor=vec4(vec3(.13,.39,.86),smoothstep(0.,.15,s));}`, {side: T.DoubleSide})); scene.add(b, a); a.renderOrder = 2; b.renderOrder = 1; return {set(k) { a.visible = b.visible = k >= 0; if (k < 0) return; a.material.uniforms.k.value = k + 1; b.geometry = walls[k] ||= wall(EDGE[k + 1]); }, s(v) { a.material.uniforms.s.value = b.material.uniforms.s.value = v; if (v <= 0) a.visible = b.visible = false; }}; }, walls = [];
  let here = raise(), gone = raise(); here.set(-1); gone.set(-1);
  const cam = new T.PerspectiveCamera(30, 1, .1, 60);

  /* the route from the last region to this one */
  const line = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({color: 0xffffff})); scene.add(line);
  let count = 0;
  const route = (a, b) => { line.geometry.dispose(); if (a < 0 || a === b) { line.visible = false; return; } const p = TOWNS[a][0], q = TOWNS[b][0], A = at(p[1], p[2], height(p[1], p[2]) + .02), B = at(q[1], q[2], height(q[1], q[2]) + UP + .02), m = A.clone().lerp(B, .5); m.y += A.distanceTo(B) * .34 + .12; line.geometry = new T.TubeGeometry(new T.QuadraticBezierCurve3(A, m, B), 90, .013, 8); count = line.geometry.index.count; line.geometry.setDrawRange(0, 0); line.visible = true; };

  /* the names of real towns, written over the map */
  const tags = TOWNS.map((ts, k) => ts.map(([n, u, v, left], i) => { const e = document.createElement('i'); e.className = 'pin' + (i ? '' : ' lead') + (left ? ' left' : ''); e.innerHTML = `<b>${n}</b>`; e.dataset.r = k; pins.append(e); return {e, k, u, v, p: at(u, v, height(u, v))}; })).flat();

  let W = 0, Hh = 0, now = -1, from = null, to = null, t0 = 0, span = 0, busy = false, seen = false, mx = 0, my = 0, tx = 0, ty = 0;
  const view = k => { // the whole state, or one region
    const asp = W / Hh, [u, v, w, h] = k < 0 ? [.5, .49, 1, 1] : BOX[k], pad = k < 0 ? 1.14 : asp < 1.1 ? 1.4 : 1.6, a = Math.tan(15 * Math.PI / 180) * 2;
    const d = Math.max(w * WIDE * pad / (a * asp), h * DEEP * pad / a, k < 0 ? 0 : asp < 1.1 ? 3.7 : 4.4);
    return {u, v, d, f: k < 0 ? 40 : d * a * asp * .52, tilt: k < 0 ? 58 : 47, turn: k < 0 ? 0 : (.5 - u) * 26};
  };
  const place = (s, dx = 0, dy = 0) => { const c = at(s.u, s.v, .1), e = (s.tilt + dy * 5) * Math.PI / 180, z = (s.turn + dx * 9) * Math.PI / 180; cam.position.set(c.x + Math.sin(z) * Math.cos(e) * s.d, c.y + Math.sin(e) * s.d, c.z + Math.cos(z) * Math.cos(e) * s.d); cam.lookAt(c); };
  const mixv = (a, b, t) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * t; o.d += Math.sin(t * Math.PI) * Math.min(4, Math.hypot(a.u - b.u, (a.v - b.v) * RATIO) * 6); return o; };
  let cur = null, was = 0;
  const v3 = new T.Vector3();
  const draw = ms => {
    busy = false; if (!seen || !cur) return;
    const t = span ? Math.min(1, (ms - t0) / span) : 1, e = ease(t);
    if (to) cur = mixv(from, to, e);
    const rise = ease(Math.min(1, Math.max(0, (t - .25) / .75))); here.s(rise); if (now >= 0 && rise > 0) here.set(now); gone.s(was * (1 - ease(Math.min(1, t * 2))));
    { const c = at(cur.u, cur.v); hub.value.set(c.x, c.z, cur.f); }
    if (line.visible) line.geometry.setDrawRange(0, Math.floor(count * Math.min(1, Math.max(0, (t - .1) / .8)) / 3) * 3);
    mx += (tx - mx) * .08; my += (ty - my) * .08; place(cur, mx, my); gl.render(scene, cam);
    for (const g of tags) { const on = g.k === now && t > .7; g.e.classList.toggle('on', on); if (g.k !== now) continue; v3.copy(g.p); v3.y += rise * UP; v3.project(cam); g.e.style.transform = `translate(${((v3.x + 1) / 2 * W).toFixed(1)}px,${((1 - v3.y) / 2 * Hh).toFixed(1)}px)`; }
    canvas.parentNode.classList.add('live');
    if (t < 1 || Math.abs(tx - mx) + Math.abs(ty - my) > .004) kick();
  };
  const kick = () => { if (!busy) { busy = true; requestAnimationFrame(draw); } };
  const size = () => { const r = canvas.parentNode.getBoundingClientRect(); if (!r.width) return; W = r.width; Hh = r.height; gl.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); gl.setSize(W, Hh, false); cam.aspect = W / Hh; cam.updateProjectionMatrix(); cur = to = view(now); from = cur; span = 0; kick(); };
  new ResizeObserver(size).observe(canvas.parentNode);
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) kick(); }).observe(canvas);

  /* point at a region to light it, press to open it */
  const ray = new T.Raycaster(), flat = new T.Plane(new T.Vector3(0, 1, 0), -.12), hit = e => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); const p = ray.ray.intersectPlane(flat, v3); return p ? who(p.x / WIDE + .5, p.z / DEEP + .5) : -1; };
  canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = canvas.getBoundingClientRect(); if (!calm) { tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; } const k = hit(e); over.value = k + 1; canvas.style.cursor = k < 0 ? '' : 'pointer'; kick(); });
  canvas.addEventListener('pointerleave', () => { tx = ty = 0; over.value = 0; kick(); });
  canvas.addEventListener('click', e => { const k = hit(e); if (k >= 0) pick(k); });

  size();
  return {go(k) { if (k === now) return; route(now, k); [here, gone] = [gone, here]; gone.set(now); was = now < 0 ? 0 : 1; now = k; here.set(k); here.s(0); from = cur || view(-1); to = view(k); t0 = performance.now(); span = calm ? 0 : 1900; tags.forEach(g => g.e.classList.remove('on')); kick(); }};
}
