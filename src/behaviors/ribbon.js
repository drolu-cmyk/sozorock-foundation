// The ribbon of regions: point at one to open it. It sweeps across once, so people see it moves.
import {$$, calm} from './tools.js';

export default function start() {
  $$('.ribbon').forEach(r => { const li = [...r.children], open = i => li.forEach((l, j) => l.classList.toggle('on', i === j)); let t = []; const stop = () => { t.forEach(clearTimeout); t = []; };
    li.forEach((l, i) => { l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { stop(); open(i); } }); l.addEventListener('focusin', () => { stop(); open(i); }); });
    if (calm || !matchMedia('(min-width: 820px)').matches) return; const see = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; see.disconnect(); [3, 6, 9, 5].forEach((k, i) => t.push(setTimeout(() => open(k), 700 + i * 950))); }, {threshold: .6}); see.observe(r); });
}
