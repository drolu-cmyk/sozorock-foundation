// Ten regions: a map in relief that travels, and a story for each stop.
import {$, $$, calm} from './tools.js';

export default function start() {

  const atlas = $('#day-regions .atlas'), stage = $('.stage3', atlas), tabs = $$('.picks button', atlas), tales = $$('.tales>div', atlas), play = $('.play', atlas), strip = $('.picks', atlas), slug = tales.map(a => a.id);
  let k = 0, map = null, tour = 0;
  const show = (n, focus) => { k = (n + tabs.length) % tabs.length; tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; }); tales.forEach((a, i) => { a.hidden = i !== k; }); const next = $('img', tales[(k + 1) % tabs.length]); next.loading = 'eager'; const b = tabs[k]; if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'instant' : 'smooth'}); if (focus) b.focus({preventScroll: true}); map?.go(k); };
  const stop = () => { clearInterval(tour); tour = 0; play.setAttribute('aria-pressed', 'false'); play.textContent = 'Tour the regions'; strip.classList.remove('run'); };
  const user = (n, focus) => { stop(); show(n, focus); };
  tabs.forEach((b, i) => b.addEventListener('click', () => user(i)));
  strip.addEventListener('keydown', e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); user(k + d, true); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); user(e.key === 'Home' ? 0 : tabs.length - 1, true); } });
  $$('[data-go]', atlas).forEach(b => b.addEventListener('click', () => user(k + +b.dataset.go)));
  play.addEventListener('click', () => { if (tour) return stop(); let left = tabs.length; play.setAttribute('aria-pressed', 'true'); play.textContent = 'Pause the tour'; strip.classList.add('run'); tour = setInterval(() => { if (--left < 1 || atlas.offsetParent === null) return stop(); show(k + 1); }, 6500); show(k + (map ? 1 : 0)); });
  // Swipe sideways on a phone to travel.
  { let x = null, y = 0; for (const z of [stage, $('.tales', atlas)]) { z.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, {passive: true}); z.addEventListener('touchend', e => { if (x === null) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null; if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) user(k + (dx < 0 ? 1 : -1)); }, {passive: true}); } }
  for (const a of $$('[data-region]')) a.addEventListener('click', () => { const f = $('#day-form [name=place], #day [name=place]'); if (f) f.value = a.dataset.region; });
  // The map is fetched only when a visitor gets near it.
  const io = new IntersectionObserver(async es => { if (!es.some(e => e.isIntersecting)) return; io.disconnect(); try { const m = await import('./map.js'); map = await m.open({canvas: $('#ny-map'), pins: $('.pins', stage), small: matchMedia('(max-width: 819px)').matches, calm, pick: user}); const start = new IntersectionObserver(q => { if (q[0].isIntersecting) { start.disconnect(); map.go(k); } }, {threshold: .45}); start.observe(stage); } catch (e) { stage.classList.add('flat'); } }, {rootMargin: '500px'});
  io.observe(stage);
  // An address such as #region-finger-lakes opens the map at that region.
  const byName = () => { const n = slug.indexOf(location.hash.slice(1)); if (n < 0) return; user(n); for (const t of [60, 400]) setTimeout(() => atlas.scrollIntoView({behavior: 'instant'}), t); };
  addEventListener('hashchange', () => { stop(); byName(); }); show(0); byName();
}
